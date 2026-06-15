# Haul — Project Context

## What is Haul?
A storefront website for a vintage reseller who sells at weekend markets and through Instagram DMs. Everything is photographed on a phone the morning of the market. The site needs to cope with messy real-world inventory — imperfect photos, items selling out mid-day, no time for a traditional database setup.

**Target audience:** Young, trendy, college-aged shoppers.

---

## Constraints
- **Free to build and host** — no paid tools or services
- **No complex database setup** — data layer must feel lightweight and fast to operate
- **Mobile-first for the seller** — uploading happens on a phone, under time pressure
- **Phone photos only** — no professional photography

---

## Key Decisions

### Buy flow
DM to buy (not buy-now). Clicking an item:
- Copies item details to clipboard
- Opens seller's Instagram profile
- User pastes details into DM manually
*(Instagram doesn't support pre-filled DM text via URL)*

### Sold items
Stay visible on the site, marked as sold — creates FOMO, communicates that stock moves fast.

### Aesthetic
Raw and lo-fi. Phone photos, slightly chaotic energy. Background removal applied to items so photos feel intentional without being polished.
- **Background removal is the seller's responsibility pre-upload** using iPhone's built-in "Copy Subject" feature (long-press photo in Photos app). Free, no extra tooling needed.

### Data layer
**Airtable (free tier)** — feels like a spreadsheet, mobile app available, clean API for the site to read from.

Item fields (kept minimal intentionally):
- Photo (attachment)
- Price
- Size
- Short description
- Sold (checkbox)

Free tier limits: 1,000 records, 1GB attachments — sufficient for this use case.

### Hosting & framework
- **Next.js** (free, open source)
- **Vercel** (free tier hosting, pairs naturally with Next.js)

---

## Seller Upload Flow (North Star)
Goal: photo live on site in under 5 taps from the phone.

1. Remove background on iPhone (long-press in Photos → Copy Subject, or use built-in tool)
2. Open Airtable mobile app
3. New record → attach photo, fill price + size + optional description
4. Save → item appears on site automatically

*To mark as sold mid-market: open Airtable → find item → check "Sold" box.*

---

## Site Structure
Single page — just the grid. No other pages needed.

## Browsing Experience
- **Layout:** Grid of items, newest first
- **No filters** — inventory is small and limited-drop, filtering would be overkill
- **Item interaction:** Tap/click opens a modal with full photo, price, size, description, and DM button
- **Sold items:** Remain visible in the grid, greyed out, with a red "SOLD" chip in the text area
- **Aesthetic direction:** Cool, clean, hip — lo-fi phone photo energy but with intentional design. Claude has creative latitude on typography, spacing, and color within this direction.

---

## Workshop Context
Part of a workshop exploring experimental AI-assisted design + build projects. Eventually moving to Claude Code to build. This doc is a living reference to carry context across sessions.
