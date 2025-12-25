from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class ScrapeRequest(BaseModel):
    url: str

class Section(BaseModel):
    type: str = Field(..., description="hero, nav, section, footer, list, grid, faq, pricing")
    title: Optional[str] = None
    content: Optional[str] = None
    links: Optional[List[Dict[str, str]]] = None
    items: Optional[List[str]] = None
    metadata: Optional[Dict[str, Any]] = None

class ScrapeResponse(BaseModel):
    url: str
    status: str
    truncated: bool = False
    sections: List[Section]
    metadata: Dict[str, Any] = Field(default_factory=dict)
