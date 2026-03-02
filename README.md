# Coinbase Homepage Clone

A pixel-faithful recreation of the [Coinbase](https://coinbase.com) homepage built with React, JavaScript, and Tailwind CSS — complete with live cryptocurrency market data powered by the CoinGecko API.

> ⚠️ This project is for educational and portfolio purposes only. Stocks and prediction markets may not be available in all jurisdictions.

---

## Screenshots

> _Add screenshots or a GIF demo here once the UI is complete._

---

## Tech Stack

| Tool           | Purpose                         |
| -------------- | ------------------------------- |
| React 19       | UI components                   |
| JavaScript     | JSX files, no TypeScript        |
| Tailwind CSS 4 | Styling                         |
| Vite 7         | Dev server & bundler            |
| Heroicons 2    | Icons                           |
| Axios          | HTTP requests & API layer       |
| CoinGecko API  | Live cryptocurrency market data |
| pnpm           | Package manager                 |

---

## Features

### Navbar

- Hover-activated dropdowns for **Individuals**, **Business**, **Institutions**, **Developers**, and **Company**
- Debounced hover logic (100ms delay) to prevent flicker when moving between nav items and dropdown panels
- Blurred backdrop overlay when a dropdown is open
- **Sign In** and **Sign Up** buttons
- Search and globe/language icons

### Dropdowns

| Dropdown     | Contents                                            |
| ------------ | --------------------------------------------------- |
| Individuals  | 2-column grid of product links                      |
| Business     | Coinbase Developer Platform + company solutions     |
| Institutions | Prime + Markets two-column layout                   |
| Developers   | Developer Platform + tools                          |
| Company      | About, Affiliates, Blog, Careers, Support, Security |

### Page Sections

| Section                   | Description                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Hero Section**          | Headline, subtext, email sign-up input, and hero image                                                                                                       |
| **Crypto Ticker Section** | Live tabbed crypto explorer — Tradable, Top Gainers, New on Coinbase — powered by CoinGecko API                                                              |
| **Grid Section**          | Three feature highlight blocks: Advanced Trading, Coinbase One (zero fees), and Base App                                                                     |
| **Learn More Section**    | Educational article cards with images covering USDC, crypto vs. banking, and investment timing                                                               |
| **Home Sign Up Section**  | Final call-to-action with email sign-up input and legal disclaimer                                                                                           |
| **Footer**                | Full site-map with Company, Individuals, Businesses, Institutions, Developers, Support, Asset Prices, and Stock Prices — plus social icons and copyright bar |

### Data & API

- **CoinGecko API** — fetches live market data for Tradable, Top Gainers, and New listings tabs
- **`useCrypto` hook** — reusable custom hook for fetching and managing crypto data state (written in plain JS)
- **`src/lib/api.ts`** — Axios instance pre-configured with base URL, timeout, and error interceptor for the Coinbase API
- **`src/types/market.ts`** — legacy TypeScript interface file; not referenced anywhere and safe to delete if you prefer a cleaner repo

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) v10+

### Install & Run

```bash
# Clone the repo
git clone https://github.com/Drco-code/coinebase-homepage-clone.git
cd coinbase-homepage

# Install dependencies
pnpm install

# Start the dev server
pnpm dev
```

### Other Commands

```bash
pnpm build    # Type-check and build for production
pnpm preview  # Preview the production build
pnpm lint     # Run the linter
```

---

## Project Structure

```
coinbase-homepage/
├── public/
├── src/
│   ├── assets/
│   │   ├── coinbaseLogoNavigation-4.svg
│   │   ├── Hero__4_.png
│   │   ├── Advanced.png
│   │   ├── CB_LOLP__1_.png
│   │   ├── Learn_Illustration_Ultimate_Guide_Bitcoin.png
│   │   ├── Replace_Bank.png
│   │   ├── usdc.png
│   │   ├── zero_fees_us.png
│   │   └── image.png
│   ├── components/
│   │   ├── navBarSections/
│   │   │   ├── BusinessDropDown.jsx
│   │   │   ├── CompanyDropdown.jsx
│   │   │   ├── DeveloperDropDown.jsx
│   │   │   ├── IndividualsDropdown.jsx
│   │   │   └── InstitutionsDropdown.jsx
│   │   ├── CryptoList.jsx
│   │   ├── CryptoTickerSection.jsx
│   │   ├── CryptoTrackerNavSection.jsx
│   │   ├── Footer.jsx
│   │   ├── GridSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HomeSignUpSection.jsx
│   │   ├── LearnMoreSection.jsx
│   │   └── NavBar.jsx
│   ├── hooks/
│   │   └── useCrypto.js
│   ├── lib/
│   │   └── api.ts
│   ├── types/
│   │   └── market.ts  # unused
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tsconfig.json  # left over from earlier TS experiments
├── eslint.config.js
└── package.json
```

---

## Known Issues / Roadmap

- [ ] Add routing for individual pages (e.g. `/learn`, `/prices`)
- [ ] Add mobile responsive layout
- [ ] Add dark mode support
- [ ] Replace placeholder screenshots in README
- [ ] Fully integrate `CryptoList.jsx` and `CryptoTrackerNavSection.jsx`

---

## License

This project is for educational and portfolio purposes only. All Coinbase branding, logos, and design belong to [Coinbase, Inc.](https://coinbase.com)

---

## Author

**Cheryl Abena Kwakye*

Built as a frontend portfolio project recreating the Coinbase homepage with live crypto data integration.
