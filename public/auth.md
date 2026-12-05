# auth.md — Evminov Spine Systems Agent Authentication & Commerce API Guide

This document describes authentication, registration, and public commerce API access for AI shopping agents, clinical assistants, MCP clients, and automated workflows interacting with `https://evminovusa.com` (USA / USD), `https://evminovcanada.com` (Canada / CAD), `https://evminov.shop` (Europe / EUR), and `https://evminovsboard.kyiv.ua` (Ukraine / UAH).

## 1. Audience & Access Overview
- **Target Audience**: Autonomous commerce agents, MCP tool runners, A2A agents, and buyer-authorized personal agents.
- **Public Read, Search, Sizing & Checkout Quote Endpoints (No Authentication Required)**:
  - `GET /.well-known/search?q={query}&lang={en|es|fr|de|pl|nl|uk|ru}` — One-shot Markdown site & product search (`Accept-Query: q`)
  - `GET /api/ask?q={query}&lang={en|es|fr|de|pl|nl|uk|ru}` — NLWeb structured board/width/clinical guide recommendation
  - `POST /api/chat` — Multilingual AI Spine Concierge (text + wall-photo mounting analysis)
  - `POST /api/mcp` — JSON-RPC 2.0 Model Context Protocol (`initialize`, `tools/list`, `tools/call` including `create_evminov_checkout_session`)
  - `GET /api/acp/checkout_sessions` & `POST /api/acp/checkout_sessions` — ACP catalog (2 folding boards + 8 official accessories) & pre-filled order session URLs
  - `POST /api/submit-order` — Submit a buyer-confirmed board reservation, VIP price-lock, or itemized HSA/FSA receipt request
  - `GET /api/health` — API, courier notification, and Workers AI availability status

## 2. Agent & Customer Registration / Authentication Flows
When a buyer-authorized agent manages saved shipping profiles, views past orders, or claims an order in the Patient Portal, the service provides HTTP+JSON account endpoints and OAuth 2.0 discovery:

- **Authorization Server Metadata (RFC 8414 / OIDC)**: https://evminovusa.com/.well-known/oauth-authorization-server
- **Protected Resource Metadata (RFC 9728)**: https://evminovusa.com/.well-known/oauth-protected-resource
- **JSON Web Key Set (JWKS)**: https://evminovusa.com/.well-known/jwks.json
- **Register Account**: `POST https://evminovusa.com/api/auth/register` with JSON `{ "email", "password", "name", "phone", "locale" }` (sets HttpOnly `evminov_session` cookie and returns JSON user profile).
- **Email/Password Sign-In**: `POST https://evminovusa.com/api/auth/login` with JSON `{ "email", "password" }`.
- **Google OAuth 2.0 Flow**: `GET https://evminovusa.com/api/auth/google` (user consent via browser).
- **Current Session Check / Revocation**: `GET https://evminovusa.com/api/auth/me` and `POST https://evminovusa.com/api/auth/logout`.

## 3. Credential Usage on Protected Portal Endpoints
- **Protected Routes**: `GET /api/orders/my`, `POST /api/orders/claim`, `GET/PATCH /api/account/profile`, `POST /api/orders/message`.
- **Supported Credential Methods**:
  - `Cookie: evminov_session=<session_token>`
  - `Authorization: Bearer <session_token>`

## 4. Direct Merchant & Wholesale Contacts
- **Classification**: General Wellness & Spine Conditioning Equipment (`HTS 9506.91.0030`); HSA/FSA reimbursement (~25–35% pre-tax estimate) requires a healthcare provider Letter of Medical Necessity (LMN) and plan approval.
- **B2B Clinics & Pilates Studios (5%–15% Multi-Station Tiers)**: `https://evminovusa.com/clinics/`
- **Support (WhatsApp & Telegram Primary)**: `+1 (747) 306-0140` (`https://wa.me/17473060140`) • `@evminovusa` (`https://t.me/evminovusa`) • `support@evminovusa.com` / `orders@evminovusa.com` • `4525 San Fernando Rd, Unit H, Glendale, CA 91204, USA`.
