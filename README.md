# Universal Website Scraper (MVP)

A dual-engine scraper (Static + Dynamic) with a React UI.

## Features
- **Smart Fallback**: Tries fast static scraping first, falls back to Playwright if needed.
- **Visual Viewer**: React-based UI to inspect scraped data.
- **Section Parsing**: Automatically categorizes Hero, Pricing, FAQ, etc.

## Setup & Run

Prerequisites:
- Python 3.10+
- Node.js 18+

Run the all-in-one script:
```bash
chmod +x run.sh
./run.sh
```
This will:
1. Setup Python venv and install dependencies.
2. Install Playwright browsers.
3. Install Frontend dependencies.
4. Start Backend (port 8000) and Frontend.

## Test URLs
1. **Static**: `https://example.com`
2. **Dynamic**: `https://react.dev` (or similar SPA)
3. **Complex**: `https://stripe.com` (for section parsing)
