# The Money Mart

Modern light-mode web application for **The Money Mart** (`https://www.themoneymart.in/`), an AMFI Registered Mutual Fund & SIF Distributor and APMI Registered PMS Distributor based in Mumbai.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** (light-mode palette anchored on brand magenta `#EC268F` and slate `#606062`)
- **React Router** for multi-page navigation
- **Lucide React** icons
- **Vitest** for financial calculator verification

## Features

- **Home, About Us, Team, Services, Investor Awareness, Contact & Regulatory Compliance Pages** (`Disclosures`, `Disclaimer`, `Privacy Policy`, `Terms & Conditions`)
- **4 Native Interactive Financial Calculators**:
  - **SIP Calculator** (`/calculators/sip`) — projected corpus, wealth multiplier, donut split, growth trajectory chart, and expandable year-by-year schedule
  - **SIP Delay Calculator** (`/calculators/sip-delay`) — cost of delay breakdown (missed principal + lost compounding) with divergence chart
  - **Retirement Calculator** (`/calculators/retirement`) — inflation-adjusted retirement expenses, target corpus, shortfall/surplus analysis, and required additional monthly SIP
  - **Education Calculator** (`/calculators/education`) — inflation-adjusted annual college cost table, corpus needed at college entry, and SIP / lump-sum plan

## Development

```bash
npm install
npm run dev
```

## Testing & Production Build

```bash
npm test
npm run build
```
