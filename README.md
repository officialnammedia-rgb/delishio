# DELISHIO — Official Website

> **"Food, without the extra."**  
> *Honest prices for diners. Fair margins for kitchens.*

Official web presence for **Delishio** (`Delishio Technologies Pvt. Ltd.`), launching its pilot in **West Delhi** before expanding across **Delhi NCR, Noida, and Bengaluru**.

---

## Brand & Color System

- **Deep Plum (`#230C33`):** Primary typography, dark UI surfaces, Hero tint, and Founding Pass cards.
- **Electric Coral (`#FF4D3D`):** Primary CTAs, active switcher pills, `delishio` star mark, and route/takeaway highlights.
- **Electric Lime (`#B9F527`):** Strictly reserved for `₹0 Platform Fee`, `Exact Menu Price`, `₹0 Onboarding`, and savings badges.
- **Warm Alabaster Cream (`#FAF7F2`) & Linen (`#F1EBE0`):** Light-on-the-mind reading canvas.

---

## Architecture

1. **Floating Navigation (`Navbar.tsx`):** Symmetrical 3-column layout with transparent `DelishioLogo`, floating glass pill navigation, tactile sound toggle, Diner Waitlist, and Pre-Register CTA.
2. **Centered Cinematic Hero (`Hero.tsx`):** Live-action 1080p culinary montage under a Deep Plum tint, centered `delishio` logo, kinetic headline animation, and dual pill CTAs.
3. **The Bill Test (`ProblemSection.tsx`):** Interactive **Delishio Bill-O-Matic 01** vending machine comparing `Other Apps` (`₹684`) vs. `Delishio` (`₹602` — `₹0.00` platform fee, `₹82 SAVED!`).
4. **One Balanced Loop (`EcosystemSection.tsx`):** Toggle between **For Kitchens & Cafes** (with interactive `Delishio TableOS` QR demo) and **For Diners** (app card preview + 4-step strip).
5. **Delhi Pilot Rollout (`RolloutSection.tsx`):** Phased rollout roadmap (`West Delhi Pilot` → `Delhi NCR & Noida` → `Bengaluru & Tier 1`).
6. **Final CTA & Footer (`FinalCTA.tsx`, `Footer.tsx`):** High-contrast Deep Plum finale card and streamlined footer.
7. **Interactive Pass Modals (`PartnerModal.tsx`, `EarlyAccessModal.tsx`):** Smooth 3-step Kitchen Pre-Registration and Diner Waitlist with Indian phone/email validation, confetti burst, and copyable Founding Pass IDs.

---

## Environment Setup (Analytics & Live Forms)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Add your **Google Analytics 4** ID (`VITE_GA_MEASUREMENT_ID=G-...`).
3. Add your **Web3Forms** key (`VITE_WEB3FORMS_KEY=...`) or **Formspree** endpoint URLs (`VITE_FORMSPREE_PARTNER_URL`, `VITE_FORMSPREE_WAITLIST_URL`).

---

## Build & Hostinger Deployment

```bash
# Install dependencies
npm install

# Run local dev server (also accessible on mobile via LAN IP)
npm run dev

# Build optimized production bundle into dist/
npm run build
```

Upload the entire contents of `dist/` (including hidden `.htaccess`, `robots.txt`, `sitemap.xml`, `og-image.jpg`, `images/`, and `videos/`) to your domain or subdomain root folder (`public_html/`) in Hostinger File Manager.
