from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import ScrapeRequest, ScrapeResponse
from scraper_engine import ScraperEngine
import logging

# Logging setup
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("scraper")

app = FastAPI(title="Universal Scraper API")

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = ScraperEngine()

@app.get("/healthz")
async def healthz():
    return {"status": "ok"}

@app.post("/scrape", response_model=ScrapeResponse)
async def scrape_url(request: ScrapeRequest):
    logger.info(f"Scraping URL: {request.url}")
    try:
        data = await engine.scrape(request.url)
        return data
    except Exception as e:
        logger.error(f"Scrape failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
