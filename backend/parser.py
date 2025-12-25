from selectolax.parser import HTMLParser as SHTMLParser
from typing import List, Dict, Any
from models import Section
import re

class HTMLContentParser:
    def __init__(self, html: str):
        self.tree = SHTMLParser(html)
        self.remove_noise()

    def remove_noise(self):
        # Noise selectors
        noise_selectors = [
            "script", "style", "noscript", 
            "#onetrust-banner-sdk", ".cookie-banner", 
            "[aria-label='cookie consent']", "div[class*='popup']",
            "iframe", "svg"
        ]
        for selector in noise_selectors:
            for node in self.tree.css(selector):
                node.decompose()

    def parse(self) -> List[Section]:
        sections = []
        
        # 1. Nav
        nav_nodes = self.tree.css("nav, header")
        for nav in nav_nodes:
            links = []
            for a in nav.css("a"):
                href = a.attributes.get("href")
                text = a.text(strip=True)
                if href and text:
                    links.append({"text": text, "href": href})
            if links:
                sections.append(Section(type="nav", links=links, metadata={"count": len(links)}))

        # 2. Hero (Heuristic: first section/header with H1 or large image)
        hero_node = self.tree.css_first("section, header, div.hero")
        if hero_node:
            h1 = hero_node.css_first("h1")
            text = hero_node.text(strip=True)[:200]
            if h1:
                sections.append(Section(type="hero", title=h1.text(strip=True), content=text, metadata={"has_h1": True}))

        # 3. Content Sections (Generic)
        content_nodes = self.tree.css("section, article, div.content, main")
        for node in content_nodes:
            # Simple heuristic to avoid empty sections
            text = node.text(strip=True)
            if len(text) > 50:
                 # Try to detect specific types
                section_type = "section"
                lower_text = text.lower()
                
                if "pricing" in lower_text or "$" in text:
                    section_type = "pricing"
                elif "faq" in lower_text or "frequently asked" in lower_text:
                    section_type = "faq"
                
                title = None
                h_tag = node.css_first("h2, h3, h4")
                if h_tag:
                    title = h_tag.text(strip=True)

                sections.append(Section(type=section_type, title=title, content=text[:500] + "...", metadata={"length": len(text)}))

        # 4. Footer
        footer = self.tree.css_first("footer")
        if footer:
            sections.append(Section(type="footer", content=footer.text(strip=True)[:200], metadata={"has_footer": True}))

        return sections
