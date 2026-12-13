import { NextRequest, NextResponse } from 'next/server';

interface PartnerLeadPayload {
  kitchenName: string;
  phone: string;
  monthlySales: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<PartnerLeadPayload>;
    const kitchenName = typeof body.kitchenName === 'string' ? body.kitchenName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const digitsOnly = phone.replace(/\D/g, '');

    if (kitchenName.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid kitchen or restaurant name.' },
        { status: 400 }
      );
    }

    if (digitsOnly.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid 10-digit WhatsApp or phone number.' },
        { status: 400 }
      );
    }

    const monthlySales =
      typeof body.monthlySales === 'number' && body.monthlySales > 0 ? body.monthlySales : 350000;
    const partnerRefId = `PTR-${Math.floor(1000 + Math.random() * 8999)}`;

    return NextResponse.json(
      {
        ok: true,
        partnerRefId,
        kitchenName,
        estimatedMonthlyExtraProfit: Math.round(monthlySales * 0.24),
        submittedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to submit partner application.' },
      { status: 400 }
    );
  }
}
