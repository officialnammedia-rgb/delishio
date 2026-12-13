import { NextRequest, NextResponse } from 'next/server';
import { COUPON_OFFERS, MARKETPLACE_MENU } from '@/data/marketplaceData';

interface OrderItemPayload {
  dishId: string;
  quantity: number;
  selectedAddonIds?: string[];
}

interface CreateOrderPayload {
  items: OrderItemPayload[];
  couponCode?: string;
  location: string;
  paymentMethod: string;
  deliveryInstruction?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<CreateOrderPayload>;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Cart must contain at least one dish.' },
        { status: 400 }
      );
    }

    if (!body.location || typeof body.location !== 'string') {
      return NextResponse.json(
        { ok: false, error: 'Delivery location is required.' },
        { status: 400 }
      );
    }

    let serverSubtotal = 0;
    let serverFeeAndMarkupSaved = 0;

    for (const entry of body.items) {
      const dish = MARKETPLACE_MENU.find((d) => d.id === entry.dishId);
      if (!dish || typeof entry.quantity !== 'number' || entry.quantity < 1 || entry.quantity > 25) {
        return NextResponse.json(
          { ok: false, error: 'Invalid dish or quantity in order.' },
          { status: 400 }
        );
      }

      const addonIds = Array.isArray(entry.selectedAddonIds) ? entry.selectedAddonIds : [];
      const addonsUnit = addonIds.reduce((sum, id) => {
        const found = dish.addons.find((a) => a.id === id);
        return sum + (found ? found.price : 0);
      }, 0);

      serverSubtotal += (dish.price + addonsUnit) * entry.quantity;
      serverFeeAndMarkupSaved += dish.legacyExtra * entry.quantity;
    }

    let appliedCouponCode: string | undefined;
    let serverCouponDiscount = 0;

    if (body.couponCode && typeof body.couponCode === 'string') {
      const offer = COUPON_OFFERS.find(
        (c) => c.code === body.couponCode!.trim().toUpperCase()
      );
      if (offer && serverSubtotal >= offer.minOrder) {
        appliedCouponCode = offer.code;
        serverCouponDiscount =
          offer.type === 'flat'
            ? Math.min(offer.value, serverSubtotal)
            : Math.min(
                Math.round((serverSubtotal * offer.value) / 100),
                offer.maxDiscount ?? 80
              );
      }
    }

    const totalPayable = Math.max(0, serverSubtotal - serverCouponDiscount);
    const totalSaved = serverFeeAndMarkupSaved + serverCouponDiscount;
    const orderId = `DL-${Math.floor(1000 + Math.random() * 8999)}`;

    return NextResponse.json(
      {
        ok: true,
        orderId,
        receipt: {
          subtotal: serverSubtotal,
          couponCode: appliedCouponCode,
          couponDiscount: serverCouponDiscount,
          platformFee: 0,
          packagingFee: 0,
          totalPayable,
          feeAndMarkupSaved: serverFeeAndMarkupSaved,
          totalSaved,
        },
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed order payload.' },
      { status: 400 }
    );
  }
}
