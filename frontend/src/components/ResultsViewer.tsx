import { type ScrapeResponse } from "@/lib/api"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface ResultsViewerProps {
    data: ScrapeResponse;
}

export function ResultsViewer({ data }: ResultsViewerProps) {
    const downloadJson = () => {
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `scrape-${new Date().getTime()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Results</h2>
                <Button variant="outline" size="sm" onClick={downloadJson}>
                    <Download className="mr-2 h-4 w-4" />
                    Download JSON
                </Button>
            </div>

            <div className="flex gap-2 text-sm text-muted-foreground">
                <Badge variant={data.status === "success" ? "default" : "destructive"}>
                    {data.status}
                </Badge>
                <Badge variant="outline">
                    Method: {data.metadata?.method || "unknown"}
                </Badge>
                <span>Sections: {data.sections.length}</span>
            </div>

            <Accordion type="single" collapsible className="w-full">
                {data.sections.map((section, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`}>
                        <AccordionTrigger className="hover:no-underline">
                            <span className="flex items-center gap-2">
                                <Badge variant="secondary" className="uppercase text-[10px] w-16 justify-center">
                                    {section.type}
                                </Badge>
                                <span className="truncate max-w-[300px] text-left">
                                    {section.title || (section.content ? section.content.slice(0, 50) + "..." : "No Title")}
                                </span>
                            </span>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="space-y-2">
                                {section.content && (
                                    <div className="text-muted-foreground border-l-2 pl-2 italic">
                                        {section.content}
                                    </div>
                                )}
                                {section.links && section.links.length > 0 && (
                                    <div className="mt-2">
                                        <p className="font-semibold mb-1">Links:</p>
                                        <ul className="list-disc pl-5">
                                            {section.links.slice(0, 10).map((l, i) => (
                                                <li key={i}>
                                                    <a href={l.href} target="_blank" className="text-blue-500 hover:underline">{l.text || l.href}</a>
                                                </li>
                                            ))}
                                            {section.links.length > 10 && <li>...and {section.links.length - 10} more</li>}
                                        </ul>
                                    </div>
                                )}
                                <div className="mt-4">
                                    <p className="text-xs font-mono mb-1 text-muted-foreground">Raw JSON:</p>
                                    <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                                        <pre className="text-xs">{JSON.stringify(section, null, 2)}</pre>
                                    </ScrollArea>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}
