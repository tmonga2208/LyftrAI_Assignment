import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

interface ScraperFormProps {
    onScrape: (url: string) => void;
    isLoading: boolean;
}

export function ScraperForm({ onScrape, isLoading }: ScraperFormProps) {
    const [url, setUrl] = useState("https://example.com");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (url) onScrape(url);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="flex-1"
            />
            <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Scraping...
                    </>
                ) : (
                    "Scrape"
                )}
            </Button>
        </form>
    )
}
