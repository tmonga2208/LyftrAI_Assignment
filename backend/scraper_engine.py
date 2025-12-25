import httpx
from playwright.async_api import async_playwright
from parser import HTMLContentParser
from models import ScrapeResponse, Section
import logging

logger = logging.getLogger(__name__)

class ScraperEngine:
    async def scrape(self, url: str) -> ScrapeResponse:
        # 1. Try Static
        html = await self.static_scrape(url)
        method = "static"
        
        # 2. Check Heuristics
        if self.needs_js(html):
            logger.info(f"JS fallback triggered for {url}")
            try:
                html = await self.dynamic_scrape(url)
                method = "dynamic"
            except Exception as e:
                logger.error(f"Dynamic scrape failed: {e}. Falling back to static content.")
                method = "static-fallback (dynamic failed)"
        
        # 3. Parse
        parser = HTMLContentParser(html)
        sections = parser.parse()
        
        return ScrapeResponse(
            url=url,
            status="success",
            truncated=False, # Implement truncation logic if needed
            sections=sections,
            metadata={"method": method}
        )

    async def static_scrape(self, url: str) -> str:
        headers = {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
        async with httpx.AsyncClient(follow_redirects=True) as client:
            resp = await client.get(url, headers=headers)
            return resp.text

    def needs_js(self, html: str) -> bool:
        """Heuristics to detect if JS is required."""
        if not html or len(html) < 500:
            return True
        if "<noscript>" in html or "enable javascript" in html.lower():
            return True
        # Check if output is dangerously empty of content tags
        parser = HTMLContentParser(html)
        if len(parser.tree.css("p, h1, h2, li")) < 5:
            return True
        return False

    async def dynamic_scrape(self, url: str) -> str:
        async with async_playwright() as p:
            browser = await p.chromium.launch(
                headless=True,
                args=["--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage"]
            )
            page = await browser.new_page()
            await page.goto(url, wait_until="networkidle")
            
            # Simple Scroll to simulate user
            await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            await page.wait_for_timeout(1000) # Wait for lazy load
            
            # Click 'load more' if found (simple implementation)
            try:
                # Naive selector for load more buttons
                await page.click("text=/load more/i", timeout=2000)
                await page.wait_for_timeout(1000)
            except:
                pass

            content = await page.content()
            await browser.close()
            return content
