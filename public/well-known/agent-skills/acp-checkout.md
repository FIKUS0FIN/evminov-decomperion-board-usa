# Skill: Evminov ACP & MCP Programmatic Checkout

Use this skill when a user in the United States (`evminovusa.com`, USD) or Canada (`evminovcanada.com`, CAD) wants to configure, price, and start a checkout/reservation session for an official **Evminov Spine Decompression Board** and factory accessories.

## 1. Read Regional Catalog & Live Stock
- `GET /.well-known/search?q={query}` — Fast Markdown catalog & guide lookup.
- `GET /api/acp/checkout_sessions` — Returns exact regional currency (`usd` or `cad`), all 2 folding board models (Standard `26 cm` & Reinforced Wide `30 cm`, Direct & Express cents pricing), all 8 official accessories, and 1-click checkout URLs.

## 2. Create a Programmatic Checkout / Reservation Session
Either call MCP tool `create_evminov_checkout_session` at `POST /api/mcp`, OR call REST directly:

```http
POST /api/acp/checkout_sessions
Content-Type: application/json

{
  "items": [
    {
      "id": "3-piece-travel-board",
      "width": "standard",
      "shipping": "direct",
      "quantity": 1
    },
    {
      "id": "ladder-stand-4pc",
      "quantity": 1
    }
  ]
}
```

## 3. Present 1-Click Confirmation to Buyer
- Return `checkout_url` / `checkoutUrl` (pre-filled `/order/?...#order-form`) so the user can review their shipping details, select **Light (Light Natural Pine)** or **Dark (Dark Walnut Pine)** wood finish, and submit with explicit consent for WhatsApp/email confirmation, 60-Day Home Trial, and itemized receipt (~25–35% HSA/FSA pre-tax savings estimate with provider LMN).
