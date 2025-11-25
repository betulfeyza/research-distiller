"use client";

import Link from "next/link";
import { Article } from "@/lib/mockData";
import { useLanguage } from "@/context/LanguageContext";

export default function ArticleCard({ article }: { article: Article }) {
    const { language, t } = useLanguage();

    return (
        <Link href={`/article/${article.id}`} style={{ display: "block" }}>
            <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "1.5rem",
                border: "1px solid var(--color-cream-100)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer"
            }}
                className="article-card"
            >
                <div style={{
                    fontSize: "0.875rem",
                    color: "var(--color-coral-600)",
                    fontWeight: "600",
                    marginBottom: "0.5rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                }}>
                    {article.journal} • {article.readTime} {t("article.readTime")}
                </div>

                <h3 style={{
                    fontSize: "1.25rem",
                    marginBottom: "1rem",
                    color: "var(--color-indigo-900)",
                    lineHeight: "1.4"
                }}>
                    {article.title[language]}
                </h3>

                <p style={{
                    fontSize: "1rem",
                    color: "var(--color-text-muted)",
                    marginBottom: "1.5rem",
                    flexGrow: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden"
                }}>
                    {article.summary_entrepreneur[language]}
                </p>

                <div style={{
                    display: "flex",
                    alignItems: "center",
                    color: "var(--color-indigo-800)",
                    fontWeight: "600",
                    fontSize: "0.9rem"
                }}>
                    {t("article.readDistilled")} <span style={{ marginLeft: "0.5rem" }}>→</span>
                </div>
            </div>
        </Link>
    );
}
