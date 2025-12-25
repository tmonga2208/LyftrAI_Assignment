const API_URL = "http://localhost:8000";

export interface ScrapeRequest {
    url: string;
}

export interface Section {
    type: string;
    title?: string;
    content?: string;
    links?: { text: string; href: string }[];
    items?: string[];
    metadata?: Record<string, any>;
}

export interface ScrapeResponse {
    url: string;
    status: string;
    truncated: boolean;
    sections: Section[];
    metadata: Record<string, any>;
}

export async function scrapeUrl(url: string): Promise<ScrapeResponse> {
    const response = await fetch(`${API_URL}/scrape`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
    });

    if (!response.ok) {
        const errorDetails = await response.text();
        throw new Error(`Failed to scrape: ${response.statusText} - ${errorDetails}`);
    }

    return response.json();
}
