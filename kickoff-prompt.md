# Haul — Claude Code Kick-off Prompt

## How to start
Open the Code tab in the Claude desktop app and select the `haul/` folder as your project folder. Then paste the prompt below.

---

Read CLAUDE.md first for full project context.

Build a Next.js website called **Haul** for a vintage reseller. Here's what to build:

**Tech stack**
- Next.js (App Router)
- Airtable as the data source (free tier) — fetch items via the Airtable REST API using an API key stored in `.env.local`
- No database, no auth, no cart

**Airtable base structure**
Create the project assuming an Airtable base with a table called `Items` and these fields:
- `Photo` (attachment)
- `Price` (number)
- `Size` (single line text)
- `Description` (single line text)
- `Sold` (checkbox)
- `Created` (created time — for sort order)

Use environment variables `AIRTABLE_API_KEY` and `AIRTABLE_BASE_ID`. Add a `.env.local.example` file with placeholder values.

**What to build**
1. A single-page grid of all items, sorted newest first
2. Sold items stay in the grid but are visually greyed out with a red "SOLD" chip
3. Clicking any item opens a modal showing the full photo, price, size, description, and a CTA button
4. The CTA button copies item details to the clipboard and opens `https://instagram.com/[handle]` in a new tab — use a placeholder handle for now, make it easy to swap out
5. Revalidate data every 60 seconds so sold status updates without a full redeploy

**Design direction**
Cool, clean, hip. This is for young trendy shoppers — think editorial fashion meets flea market. Lo-fi phone photo energy but with intentional typography and layout. Item photos may have transparent backgrounds (PNG). Dark or neutral palette preferred. Give it real creative personality — don't make it look like a generic e-commerce template.

Start by scaffolding the project, then confirm the Airtable field names before wiring up the data layer.
