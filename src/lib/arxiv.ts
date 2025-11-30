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

export async function searchArxiv(query: string, maxResults: number = 10, ids?: string[]): Promise<ArxivArticle[]> {
    try {
        let url = `${BASE_URL}?start=0&max_results=${maxResults}`;

        if (ids && ids.length > 0) {
            url += `&id_list=${ids.join(",")}`;
        } else {
            url += `&search_query=all:${encodeURIComponent(query)}`;
        }

        const response = await fetch(url);
        const xmlData = await response.text();

        const parser = new XMLParser({
            ignoreAttributes: false,
            attributeNamePrefix: "",
        });
        const jsonObj = parser.parse(xmlData);

        // arXiv API returns 'feed' with 'entry'. 
        // If no results, 'entry' might be undefined.
        if (!jsonObj.feed || !jsonObj.feed.entry) {
            return [];
        }

        const entries = jsonObj.feed.entry;

        // Handle single entry vs array of entries
        const articles = Array.isArray(entries) ? entries : [entries];

        return articles.map((entry: any) => ({
            id: typeof entry.id === 'string' ? (entry.id.split("/").pop() || entry.id) : entry.id,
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
