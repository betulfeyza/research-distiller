import { XMLParser } from "fast-xml-parser";

const BASE_URL = "http://export.arxiv.org/api/query";

export interface ArxivArticle {
    id: string;
    title: string;
    summary: string;
    published: string;
    author: { name: string } | { name: string }[];
    link: { href: string } | { href: string }[];
    category: { term: string } | { term: string }[];
}

export async function searchArxiv(query: string, maxResults: number = 10): Promise<ArxivArticle[]> {
    try {
        const response = await fetch(
            `${BASE_URL}?search_query=all:${encodeURIComponent(query)}&start=0&max_results=${maxResults}`
        );
        const xmlData = await response.text();

        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: "",
        });
        const jsonObj = parser.parse(xmlData);

        const entries = jsonObj.feed.entry;

        if (!entries) {
            return [];
        }

        // Handle single entry vs array of entries
        const articles = Array.isArray(entries) ? entries : [entries];

        return articles.map((entry: ArxivArticle) => ({
            id: entry.id.split("/").pop() || entry.id,
            title: String(entry.title).replace(/\n/g, " ").trim(),
            summary: String(entry.summary).replace(/\n/g, " ").trim(),
            published: entry.published,
            author: entry.author,
            link: entry.link,
            category: entry.category,
        }));
    } catch (error) {
        console.error("Error fetching from arXiv:", error);
        return [];
    }
}
