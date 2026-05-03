# Project Blueprint: Crypthor

## 🌟 The North Star
"Crypthor" — A premium cryptocurrency portfolio tracker and exchange dashboard. 
**Aesthetic:** Bloomberg terminal meets modern SaaS. Dark fintech, data-heavy, visually stunning.

## 🚶 User Journey
1. **Authentication:** User logs in/signs up via Supabase (Email/Password).
2. **Dashboard:** Landing page showing wallet balance, top movers, and asset performance chart.
3. **Market:** Browse and filter coins with live-simulated price ticks.
4. **Exchange:** Execute token swaps (simulated).
5. **Logout:** Clear session and return to /login.

## 📊 Data Model (Static Mock)
- **Auth:** Supabase Auth (User ID, Email).
- **Portfolio:** Hardcoded JSON array of assets { symbol, amount, avgPrice }.
- **Market Data:** Hardcoded JSON list of coins { id, name, symbol, price, change24h, sparkline }.
- **Transactions:** Local state array for swap history.

## 🎨 Design System (Glaido Identity)
- **Theme:** Dark Fintech (Pure Black / Zinc-950).
- **Primary Accent:** Lime Green (#BFF549) — "The Glaido Spark".
- **Success/Gains:** Lime Green (#BFF549).
- **Danger/Losses:** Crimson Red (#ef4444).
- **Typography:** Inter Display (Headings), Inter (Body), JetBrains Mono (Prices).
- **Icons:** Lucide React (Thin stroke).
- **Corner Radius:** 10px (Balanced).

## ⚙️ Phase 3: Architecture (The 3-Layer Build)

### Layer 1: Data (Auth & Mocks)
- **Supabase:** Auth only (`supabaseClient.js`).
- **Mocks:** Centralized `mockData.js` for coins, portfolio, and history.
- **Hooks:** `useAuth` for session guards.

### Layer 2: Logic (State)
- **Store:** `useCryptoStore` (Zustand).
- **Heartbeat:** `setInterval` in a global effect to simulate market ticks.
- **Form Handling:** Standard React state for the Exchange/Swap form.

### Layer 3: Components (Atomic)
- **Atoms:** Buttons, Inputs, PriceTicks (with motion).
- **Molecules:** Sidebar Items, Coin Cards, Stat Widgets.
- **Organisms:** Sidebar (Persistent), Market Table, Exchange Panel.

## 📂 Phase 4: Composition (The Build Order)
1. **Shell Construction:** Responsive Sidebar + Layout Wrapper.
2. **Auth Views:** /login and /signup (Styled).
3. **Core Pages:**
   - **Dashboard:** Balance + Charts.
   - **Market:** Filterable Coin Table.
   - **Exchange:** Swap Interface.

