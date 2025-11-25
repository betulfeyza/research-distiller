"use client";

import { useSearchParams, useRouter } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Article } from "@/lib/mockData";

const TOPICS = [
    "Artificial Intelligence",
    "Machine Learning",
    "Quantum Computing",
    "Space Exploration",
    "Biotechnology",
    "Neuroscience",
    "Climate Change",
    "Robotics",
    "Blockchain"
];

function Feed() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const topic = searchParams.get("topic") || "Artificial Intelligence";
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticles = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/articles?topic=${encodeURIComponent(topic)}`);
                const data = await res.json();
                setArticles(data);
            } catch (error) {
                console.error("Failed to fetch articles", error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, [topic]);

    const handleTopicClick = (newTopic: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("topic", newTopic);
        router.push(`/dashboard?${params.toString()}`);
    };

    return (
        <div>
            {/* Topic Selector */}
            <div className="topic-scroll-container" style={{
                display: "flex",
                gap: "0.75rem",
                overflowX: "auto",
                paddingBottom: "1rem",
                marginBottom: "2rem",
                maskImage: "linear-gradient(to right, black 95%, transparent 100%)"
            }}>
                {TOPICS.map((t) => {
                    const isActive = topic === t;
                    return (
                        <button
                            key={t}
                            onClick={() => handleTopicClick(t)}
                            className="topic-pill"
                            style={{
                                padding: "0.5rem 1rem",
                                borderRadius: "100px",
                                border: isActive ? "none" : "1px solid var(--color-indigo-100)",
                                background: isActive ? "var(--color-indigo-900)" : "white",
                                color: isActive ? "white" : "var(--color-indigo-800)",
                                cursor: "pointer",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                boxShadow: isActive ? "0 4px 12px rgba(30, 27, 75, 0.2)" : "none"
                            }}
                        >
                            {t}
                        </button>
                    );
                })}
            </div>

            {loading ? (
                <div style={{
                    textAlign: "center",
                    padding: "4rem 2rem",
                    color: "var(--color-text-muted)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "1rem"
                }}>
                    <div style={{
                        width: "24px",
                        height: "24px",
                        border: "3px solid var(--color-indigo-100)",
                        borderTopColor: "var(--color-indigo-900)",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite"
                    }} />
                    <span>Distilling knowledge...</span>
                    <style jsx>{`
                        @keyframes spin {
                            to { transform: rotate(360deg); }
                        }
                    `}</style>
                </div>
            ) : articles.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--color-text-muted)" }}>
                    No articles found for "{topic}". Try selecting another topic.
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                    gap: "2rem"
                }}>
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Dashboard() {
    const { language, setLanguage, t } = useLanguage();
    const { user, logout } = useAuth();

    return (
        <div style={{ minHeight: "100vh", background: "var(--color-cream-50)" }}>
            {/* Header */}
            <header style={{
                background: "rgba(255, 255, 255, 0.8)",
                borderBottom: "1px solid var(--glass-border)",
                padding: "1rem 0",
                position: "sticky",
                top: 0,
                zIndex: 50,
                backdropFilter: "blur(12px)",
            }}>
                <div style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "0 2rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}>
                    <Link href="/" style={{
                        fontFamily: "var(--font-serif)",
                        fontWeight: "900",
                        fontSize: "1.5rem",
                        color: "var(--color-indigo-900)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem"
                    }}>
                        <span style={{ fontSize: "1.75rem" }}>⚗️</span>
                        Research Distiller
                    </Link>
                    <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
                        {/* Language Selector */}
                        <div style={{
                            display: "flex",
                            background: "var(--color-cream-100)",
                            borderRadius: "12px",
                            padding: "4px",
                            border: "1px solid var(--color-indigo-100)"
                        }}>
                            {["en", "es", "tr"].map((lang) => (
                                <button
                                    key={lang}
                                    onClick={() => setLanguage(lang as any)}
                                    style={{
                                        padding: "0.35rem 0.85rem",
                                        borderRadius: "8px",
                                        border: "none",
                                        background: language === lang ? "white" : "transparent",
                                        color: language === lang ? "var(--color-indigo-900)" : "var(--color-text-muted)",
                                        cursor: "pointer",
                                        fontWeight: "600",
                                        fontSize: "0.875rem",
                                        boxShadow: language === lang ? "0 2px 4px rgba(0,0,0,0.05)" : "none",
                                        transition: "all 0.2s ease"
                                    }}
                                >
                                    {lang.toUpperCase()}
                                </button>
                            ))}
                        </div>

                        <div style={{ width: "1px", height: "24px", background: "var(--color-indigo-100)" }} />

                        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                            {user ? (
                                <>
                                    <span style={{ fontWeight: "600", color: "var(--color-indigo-900)" }}>
                                        Hi, {user.name.split(" ")[0]}
                                    </span>
                                    <button
                                        onClick={logout}
                                        style={{
                                            padding: "0.5rem 1rem",
                                            borderRadius: "8px",
                                            border: "1px solid var(--color-indigo-200)",
                                            background: "white",
                                            color: "var(--color-indigo-900)",
                                            cursor: "pointer",
                                            fontWeight: "600",
                                            fontSize: "0.875rem",
                                            transition: "all 0.2s ease"
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = "var(--color-cream-50)"}
                                        onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link href="/login" style={{
                                    padding: "0.6rem 1.25rem",
                                    borderRadius: "10px",
                                    background: "var(--color-indigo-900)",
                                    color: "white",
                                    textDecoration: "none",
                                    fontWeight: "600",
                                    fontSize: "0.875rem",
                                    boxShadow: "0 4px 12px rgba(30, 27, 75, 0.2)"
                                }}>
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 2rem" }}>
                <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
                    <h1 style={{
                        fontSize: "2.5rem",
                        marginBottom: "1rem",
                        background: "linear-gradient(135deg, var(--color-indigo-900), var(--color-indigo-800))",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}>
                        {t("feed.title")}
                    </h1>
                    <p style={{
                        color: "var(--color-text-muted)",
                        fontSize: "1.125rem",
                        maxWidth: "600px",
                        margin: "0 auto"
                    }}>
                        {t("feed.subtitle")}
                    </p>
                </div>

                <Suspense fallback={<div>Loading feed...</div>}>
                    <Feed />
                </Suspense>
            </main>
        </div>
    );
}
