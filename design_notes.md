# Design Notes

## Architecture
Hybrid scraping approach:
1.  **Attempt Static**: Fast, low resource.
2.  **Heuristic Check**: Analyze static HTML.
    - If substantial content found (e.g., > 10 distinct generic tags, or specific expected tags), succeed.
    - If signs of JS-wall (e.g., `<noscript>`, "enable javascript", empty `<body>`), trigger dynamic.
3.  **Fallback Dynamic**: Slower, accurate. Launches headless browser.

## Wait Strategy (Dynamic)
- `networkidle`: Wait for network to settle.
- Explicit waits for specific selectors if heuristic implies "Loading..." state.

## Scroll & Click Logic
- **Scroll**: Scroll to bottom in increments (simulating user) to trigger lazy loads.
- **Clicks**: Identify "Load More" buttons via common text patterns (regex: `/load more|show more/i`) and click if safe. Max depth 3 interactions.

## Noise Filtering
- CSS Selectors to remove:
    - `#onetrust-banner-sdk`
    - `.cookie-banner`
    - `[aria-label="cookie consent"]`
    - `div[class*="popup"]`
- Content filtering: Remove elements with very low text density vs tag density if not structural.

## Section-Aware Parsing
- **Hero**: First significant `<header>` or `section` with H1/Img.
- **Nav**: `<nav>` or `header` links.
- **Footer**: `<footer>`.
- **FAQ**: search for `dl`, `.faq`, `details`.
- **Pricing**: search for `$`, `/month`, `.pricing`.
