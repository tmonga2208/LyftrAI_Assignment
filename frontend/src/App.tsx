import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScraperForm } from '@/components/ScraperForm'
import { ResultsViewer } from '@/components/ResultsViewer'
import { scrapeUrl, type ScrapeResponse } from '@/lib/api'
import { AlertCircle } from 'lucide-react'

function App() {
  const [data, setData] = useState<ScrapeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleScrape = async (url: string) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await scrapeUrl(url);
      setData(result);
    } catch (err: any) {
      setError(err.message || "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-8 flex justify-center">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Universal Scraper
          </h1>
          <p className="text-muted-foreground">
            Static & Dynamic scraping with section-aware parsing.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Start Scraping</CardTitle>
            <CardDescription>Enter a URL to analyze its content structure.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScraperForm onScrape={handleScrape} isLoading={loading} />
          </CardContent>
        </Card>

        {error && (
          <div className="bg-destructive/15 text-destructive p-4 rounded-md flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        {data && <ResultsViewer data={data} />}
      </div>
    </div>
  )
}

export default App
