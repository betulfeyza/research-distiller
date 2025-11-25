"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Article } from "@/lib/mockData";

type Persona = "5yo" | "entrepreneur";

export default function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const resolvedParams = use(params);
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [persona, setPersona] = useState<Persona>("entrepreneur");
    const { language, t } = useLanguage();

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                // The ID from arXiv might be a URL or contain slashes, we need to encode it properly if passing as path param
                // However, Next.js dynamic routes handle this, but we should be careful.
                const res = await fetch(`/api/articles/${encodeURIComponent(resolvedParams.id)}`);
                if (res.ok) {
                    const data = await res.json();
                    setArticle(data);
                } else {
                    // Handle 404 or other errors
                    console.error("Article not found");
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div style={{ minHeight: "100vh", background: "var(--color-cream-50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: "1.2rem", color: "var(--color-text-muted)" }}>Distilling research...</div>
            </div>
        );
    }

    if (!article) {
        return (
            <div style={{ minHeight: "100vh", background: "var(--color-cream-50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: "1.2rem", color: "var(--color-text-muted)" }}>Article not found.</div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: "100vh", background: "var(--color-cream-50)" }}>
            {/* Navigation */}
            <nav style={{ padding: "1.5rem 2rem", maxWidth: "1000px", margin: "0 auto" }}>
                <Link href="/dashboard" style={{
                    display: "inline-flex",
                    alignItems: "center",
                    color: "var(--color-text-muted)",
                    fontWeight: "600",
                    fontSize: "0.9rem"
                }}>
                    ← {t("article.back")}
                </Link>
            </nav>

            <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 2rem 4rem" }}>
                {/* Header */}
                <header style={{ marginBottom: "3rem" }}>
                    <div style={{
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-coral-600)",
                        fontWeight: "bold",
                        marginBottom: "1rem"
                    }}>
                        {article.journal} • {article.date}
                    </div>
                    <h1 style={{
                        fontSize: "2.5rem",
                        color: "var(--color-indigo-900)",
                        marginBottom: "1.5rem",
                        lineHeight: "1.2"
                    }}>
                        {article.title[language]}
                    </h1>

                    {/* Persona Toggle */}
                    <div style={{
                        display: "inline-flex",
                        background: "var(--color-indigo-100)",
                        padding: "0.25rem",
                        borderRadius: "12px"
                    }}>
                        <button
                            onClick={() => setPersona("5yo")}
                            style={{
                                padding: "0.75rem 1.5rem",
                                borderRadius: "10px",
                                border: "none",
                                background: persona === "5yo" ? "white" : "transparent",
                                color: persona === "5yo" ? "var(--color-indigo-900)" : "var(--color-indigo-800)",
                                fontWeight: "600",
                                cursor: "pointer",
                                boxShadow: persona === "5yo" ? "0 2px 8px rgba(0,0,0,0.1)" : "none",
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
                                color: persona === "entrepreneur" ? "var(--color-indigo-900)" : "var(--color-indigo-800)",
                                fontWeight: "600",
                                cursor: "pointer",
                                boxShadow: persona === "entrepreneur" ? "0 2px 8px rgba(0,0,0,0.1)" : "none",
                                transition: "all 0.2s ease"
                            }}
                        >
                            {t("article.explainEntrepreneur")}
                        </button>
                    </div>
                </header>

                {/* Content Card */}
                <div style={{
                    background: "white",
                    borderRadius: "24px",
                    padding: "3rem",
                    boxShadow: "var(--glass-shadow)",
                    border: "1px solid var(--glass-border)"
                }}>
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
                            {persona === "5yo" ? article.summary_5yo[language] : article.summary_entrepreneur[language]}
                        </p>
                    </div>

                    {persona === "entrepreneur" && (
                        <div style={{
                            background: "var(--color-cream-100)",
                            padding: "2rem",
                            borderRadius: "16px",
                            border: "1px solid rgba(0,0,0,0.05)"
                        }}>
                            <h3 style={{
                                fontSize: "1.25rem",
                                marginBottom: "1.5rem",
                                color: "var(--color-coral-600)"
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
                                            background: "var(--color-coral-500)",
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
                                        <span style={{ fontSize: "1.1rem" }}>{item[language]}</span>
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
