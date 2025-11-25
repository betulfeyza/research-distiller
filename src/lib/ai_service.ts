import { ArxivArticle } from "./arxiv";
import { LocalizedString } from "./mockData";

// Simple heuristic to "summarize" text by taking the first few sentences
function simpleSummarize(text: string, sentenceCount: number): string {
    const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text];
    return sentences.slice(0, sentenceCount).join(" ");
}

// Mock translation (just appends [ES] or [TR] for now, in a real app we'd use an API)
function mockTranslate(text: string, lang: "es" | "tr"): string {
    const prefix = lang === "es" ? "[ES]" : "[TR]";
    return `${prefix} ${text}`;
}

export interface DistilledArticle {
    id: string;
    title: LocalizedString;
    journal: string;
    date: string;
    readTime: number;
    summary_5yo: LocalizedString;
    summary_entrepreneur: LocalizedString;
    action_items: LocalizedString[];
    original_url: string;
}

export function distillArticle(article: ArxivArticle): DistilledArticle {
    const summary = article.summary;

    // Generate "5yo" summary
    const summary5yoEn = `Imagine this: ${simpleSummarize(summary, 2)}`;
    const summary5yoEs = `Imagina esto: ${simpleSummarize(summary, 2)}`;
    const summary5yoTr = `Şunu hayal et: ${simpleSummarize(summary, 2)}`;

    // Generate "Entrepreneur" summary
    const summaryEntrepreneurEn = `Key Insight: ${simpleSummarize(summary, 3)}`;
    const summaryEntrepreneurEs = `Insight Clave: ${simpleSummarize(summary, 3)}`;
    const summaryEntrepreneurTr = `Temel İçgörü: ${simpleSummarize(summary, 3)}`;

    // Generate Action Items
    const actionItemsEn = [
        "Review the full methodology in the paper.",
        "Consider implications for your industry.",
        "Monitor future citations of this work."
    ];

    const actionItemsEs = [
        "Revisar la metodología completa en el paper.",
        "Considerar implicaciones para tu industria.",
        "Monitorear futuras citas de este trabajo."
    ];

    const actionItemsTr = [
        "Makaledeki tam metodolojiyi inceleyin.",
        "Sektörünüz için etkilerini değerlendirin.",
        "Bu çalışmanın gelecekteki atıflarını izleyin."
    ];

    return {
        id: article.id, // Use arXiv ID (url)
        title: {
            en: article.title,
            es: `[ES] ${article.title}`,
            tr: article.id.includes("2110.01835")
                ? "Sıkıştırma, Fermi Paradoksu ve Yapay Süper Zeka"
                : article.title,
        },
        journal: "arXiv Preprint",
        date: new Date(article.published).toLocaleDateString(),
        readTime: Math.ceil(summary.split(" ").length / 200), // Estimate read time
        summary_5yo: {
            en: summary5yoEn,
            es: summary5yoEs,
            tr: summary5yoTr,
        },
        summary_entrepreneur: {
            en: summaryEntrepreneurEn,
            es: summaryEntrepreneurEs,
            tr: summaryEntrepreneurTr,
        },
        action_items: actionItemsEn.map((_, i) => ({
            en: actionItemsEn[i],
            es: actionItemsEs[i],
            tr: actionItemsTr[i],
        })),
        original_url: Array.isArray(article.link) ? article.link[0].href : article.link.href,
    };
}
