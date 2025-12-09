# Investor Calculator Frontend

A Next.js frontend for the Investment Calculator application.

## UI Overview (for reuse)

- **Look & Feel**: Dark, glassy surfaces with teal/amber accents and soft glows. Background uses layered radial gradients on a deep navy base. Typography is Space Grotesk for a bold, editorial feel.
- **Hero**: At `/calculator` the hero stacks badges, a large headline, and supporting copy. Subtext highlights live market data, DCA, and shadcn UI.
- **Calculator Form**: Main card titled “Build your plan” with quick ticker chips, curated presets, gradient primary CTA, and inline ticker validation. Inputs cover ticker, cadence (day), initial and monthly amounts, and date range.
- **Presets**: Buttons for “Balanced growth”, “Index core”, and “Tech momentum” prefill ticker/amount/day values. Active preset is visually highlighted.
- **Validation States**: Ticker validation shows live name/price/status with color-coded feedback; quick status chip in an adjacent “Insights” card reiterates readiness.
- **Insights Card**: Pre-calculation view summarizing ticker status, monthly cadence, date range, initial amount, and which preset is active. Uses small stat blocks and badge chips.
- **Performance Snapshot**: After calculation, four stat tiles show total invested, current value, total return $, and return %. Colors swap for gain/loss.
- **Chart**: Recharts area chart comparing cumulative value vs contributions over time with a custom tooltip (value, invested, price). Responsive container, cyan/amber fills, grid, labeled axes.
- **Monthly History**: Scrollable table listing each contribution (date, investment, price, shares, total invested) with hover states and borders.
- **Login Page**: Styled “coming soon” Google OAuth card with gradient disabled CTA and messaging about JWT/OAuth.
- **Dashboard Page**: Informational “in progress” view with three feature cards (portfolios, performance views, exports) and a “Notify me” CTA.

## Features

- Investment calculator with dollar-cost averaging
- Real-time stock ticker validation
- Investment results visualization
- Responsive design with Tailwind CSS and Shadcn UI

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:8000)
