"use client";

import { useSearchParams, useRouter } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Article } from "@/lib/mockData";
import Header from "@/components/Header";
import FileUploadSection from "@/components/FileUploadSection";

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
            <div style={{
                display: "flex",
                gap: "0.75rem",
                overflowX: "auto",
                paddingBottom: "1rem",
                marginBottom: "2rem",
                scrollbarWidth: "none",
                msOverflowStyle: "none"
            }}>
                {TOPICS.map((t) => {
                    const isActive = topic === t;
                    return (
                        <button
                            key={t}
                            onClick={() => handleTopicClick(t)}
                            style={{
                                padding: "0.5rem 1rem",
                                borderRadius: "100px",
                                border: isActive ? "none" : "1px solid var(--color-border)",
                                background: isActive ? "var(--color-primary)" : "white",
                                color: isActive ? "white" : "var(--color-text-muted)",
                                cursor: "pointer",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                whiteSpace: "nowrap",
                                transition: "all 0.2s ease"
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
                        border: "3px solid var(--color-border)",
                        borderTopColor: "var(--color-primary)",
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
    const { t } = useLanguage();

    return (
        <div style={{ minHeight: "100vh", background: "var(--color-bg-main)" }}>
            <Header />

            {/* Main Content */}
            <main className="container" style={{ padding: "3rem 2rem" }}>
                <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
                    <h1 style={{
                        fontSize: "2.5rem",
                        marginBottom: "1rem",
                        letterSpacing: "-0.03em"
                    }}>
                        <span className="gradient-text">{t("feed.title")}</span>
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

                <div style={{ marginBottom: "4rem" }}>
                    <FileUploadSection />
                </div>

                <Suspense fallback={<div>Loading feed...</div>}>
                    <Feed />
                </Suspense>
            </main>
        </div>
    );
}
