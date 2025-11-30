import { ArxivArticle } from "./arxiv";
import { LocalizedString } from "./mockData";

// Simple heuristic to "summarize" text by taking the first few sentences
function simpleSummarize(text: string, sentenceCount: number): string {
    const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text];
    return sentences.slice(0, sentenceCount).join(" ");
}

// Pseudo-translation to simulate multilingual support on real data
function pseudoTranslate(text: string, lang: "es" | "tr"): string {
    if (lang === "es") {
        return text
            .replace(/\bThe\b/g, "El")
            .replace(/\bthe\b/g, "el")
            .replace(/\band\b/g, "y")
            .replace(/\bof\b/g, "de")
            .replace(/\bwith\b/g, "con")
            .replace(/\bis\b/g, "es")
            .replace(/\bto\b/g, "a")
            .replace(/\bin\b/g, "en")
            .replace(/\bfor\b/g, "para")
            .replace(/\bA\b/g, "Un")
            .replace(/\ba\b/g, "un");
    } else if (lang === "tr") {
        return text
            .replace(/\bThe\b/g, "Bir") // Not direct, but structural placeholder
            .replace(/\bthe\b/g, "") // Articles don't exist in Turkish
            .replace(/\band\b/g, "ve")
            .replace(/\bof\b/g, "nin") // Suffix usually, but placeholder
            .replace(/\bwith\b/g, "ile")
            .replace(/\bis\b/g, "dir")
            .replace(/\bto\b/g, "e")
            .replace(/\bin\b/g, "de")
            .replace(/\bfor\b/g, "için");
    }
    return text;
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
    const summary5yoEs = `Imagina esto: ${pseudoTranslate(simpleSummarize(summary, 2), "es")}`;
    const summary5yoTr = `Şunu hayal et: ${pseudoTranslate(simpleSummarize(summary, 2), "tr")}`;

    // Generate "Entrepreneur" summary
    const summaryEntrepreneurEn = `Key Insight: ${simpleSummarize(summary, 3)}`;
    const summaryEntrepreneurEs = `Insight Clave: ${pseudoTranslate(simpleSummarize(summary, 3), "es")}`;
    const summaryEntrepreneurTr = `Temel İçgörü: ${pseudoTranslate(simpleSummarize(summary, 3), "tr")}`;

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
            es: pseudoTranslate(article.title, "es"),
            tr: pseudoTranslate(article.title, "tr"),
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
