"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

// Reuse the interface locally or import if shared
interface LocalizedString {
    en: string;
    es: string;
    tr: string;
}

interface Article {
    id: string;
    title: string | LocalizedString; // Handle both simple string (from upload) or localized
    journal: string;
    date: string;
    readTime: string | number;
    summary_5yo: LocalizedString;
    summary_entrepreneur: LocalizedString;
    action_items: LocalizedString[];
}

type Persona = "5yo" | "entrepreneur";

export default function AnalyzePage() {
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [persona, setPersona] = useState<Persona>("entrepreneur");
    const { language, t } = useLanguage();
    const router = useRouter();

    useEffect(() => {
        // Retrieve the analyzed article from session storage
        const storedData = sessionStorage.getItem("current_analysis");
        if (storedData) {
            try {
                const parsedArticle = JSON.parse(storedData);
                setArticle(parsedArticle);
            } catch (e) {
                console.error("Failed to parse article data", e);
            }
        } else {
            // If no data, redirect to home
            router.push("/");
        }
        setLoading(false);
    }, [router]);

    const getLocalizedContent = (content: string | LocalizedString | undefined) => {
        if (!content) return "";
        if (typeof content === "string") return content;
        return content[language] || content["en"];
    };

    if (loading) {
        return (
            <div style={{ minHeight: "100vh", background: "var(--color-bg-main)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: "1.2rem", color: "var(--color-text-muted)" }}>Loading analysis...</div>
            </div>
        );
    }

    if (!article) {
        return null; // Will redirect
    }

    return (
        <div style={{ minHeight: "100vh", background: "var(--color-bg-main)" }}>
            {/* Navigation */}
            <nav className="container" style={{ padding: "1.5rem 2rem" }}>
                <Link href="/" className="btn btn-ghost" style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    paddingLeft: 0
                }}>
                    ← {t("article.back")}
                </Link>
            </nav>

            <main className="container" style={{ padding: "0 2rem 4rem", maxWidth: "1000px" }}>
                {/* Header */}
                <header style={{ marginBottom: "3rem" }}>
                    <div style={{
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-secondary)",
                        fontWeight: "700",
                        marginBottom: "1rem",
                        fontSize: "0.875rem"
                    }}>
                        {article.journal} • {article.date}
                    </div>
                    <h1 style={{
                        fontSize: "clamp(2rem, 4vw, 3rem)",
                        marginBottom: "1.5rem",
                        lineHeight: "1.1",
                        letterSpacing: "-0.02em"
                    }}>
                        {getLocalizedContent(article.title)}
                    </h1>

                    {/* Persona Toggle */}
                    <div style={{
                        display: "inline-flex",
                        background: "var(--color-border)",
                        padding: "4px",
                        borderRadius: "14px"
                    }}>
                        <button
                            onClick={() => setPersona("5yo")}
                            style={{
                                padding: "0.75rem 1.5rem",
                                borderRadius: "10px",
                                border: "none",
                                background: persona === "5yo" ? "white" : "transparent",
                                color: persona === "5yo" ? "var(--color-text-main)" : "var(--color-text-muted)",
                                fontWeight: "600",
                                cursor: "pointer",
                                boxShadow: persona === "5yo" ? "var(--shadow-sm)" : "none",
                                transition: "all 0.2s ease"
                            }}
                        >
                            {t("article.explain5yo")}
                        </button>
                        <button
                            onClick={() => setPersona("entrepreneur")}
                            style={{
                                padding: "0.75rem 1.5rem",
                                borderRadius: "10px",
                                border: "none",
                                background: persona === "entrepreneur" ? "white" : "transparent",
                                color: persona === "entrepreneur" ? "var(--color-text-main)" : "var(--color-text-muted)",
                                fontWeight: "600",
                                cursor: "pointer",
                                boxShadow: persona === "entrepreneur" ? "var(--shadow-sm)" : "none",
                                transition: "all 0.2s ease"
                            }}
                        >
                            {t("article.explainEntrepreneur")}
                        </button>
                    </div>
                </header>

                {/* Content Card */}
                <div className="card" style={{ padding: "3rem" }}>
                    <div style={{ marginBottom: "3rem" }}>
                        <h2 style={{
                            fontSize: "1.5rem",
                            marginBottom: "1.5rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem"
                        }}>
                            {persona === "5yo" ? t("article.simpleStory") : t("article.execSummary")}
                        </h2>
                        <p style={{
                            fontSize: "1.25rem",
                            lineHeight: "1.8",
                            color: "var(--color-text-main)"
                        }}>
                            {getLocalizedContent(persona === "5yo" ? article.summary_5yo : article.summary_entrepreneur)}
                        </p>
                    </div>

                    {persona === "entrepreneur" && (
                        <div style={{
                            background: "var(--color-bg-main)",
                            padding: "2rem",
                            borderRadius: "16px",
                            border: "1px solid var(--color-border)"
                        }}>
                            <h3 style={{
                                fontSize: "1.25rem",
                                marginBottom: "1.5rem",
                                color: "var(--color-secondary)",
                                fontWeight: "700"
                            }}>
                                {t("article.actionItems")}
                            </h3>
                            <ul style={{
                                listStyle: "none",
                                display: "flex",
                                flexDirection: "column",
                                gap: "1rem"
                            }}>
                                {article.action_items.map((item, i) => (
                                    <li key={i} style={{
                                        display: "flex",
                                        gap: "1rem",
                                        alignItems: "start"
                                    }}>
                                        <span style={{
                                            background: "var(--color-secondary)",
                                            color: "white",
                                            width: "24px",
                                            height: "24px",
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: "0.8rem",
                                            fontWeight: "bold",
                                            flexShrink: 0,
                                            marginTop: "0.2rem"
                                        }}>
                                            {i + 1}
                                        </span>
                                        <span style={{ fontSize: "1.1rem" }}>{getLocalizedContent(item)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
