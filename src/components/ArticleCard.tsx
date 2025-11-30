"use client";

import Link from "next/link";
import { Article } from "@/lib/mockData";
import { useLanguage } from "@/context/LanguageContext";
import { useState, useEffect } from "react";

export default function ArticleCard({ article }: { article: Article }) {
    const { language, t } = useLanguage();
    const [isLiked, setIsLiked] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [showSaveOptions, setShowSaveOptions] = useState(false);
    const [myLists, setMyLists] = useState(["Reading List", "Research Project", "Thesis"]);
    const [newListName, setNewListName] = useState("");
    const [isCreatingList, setIsCreatingList] = useState(false);

    // Check initial status
    useEffect(() => {
        const checkStatus = async () => {
            try {
                const [likesRes, savesRes] = await Promise.all([
                    fetch("/api/user/likes"),
                    fetch("/api/user/saves")
                ]);

                if (likesRes.ok) {
                    const { likes } = await likesRes.json();
                    if (likes.includes(article.id)) setIsLiked(true);
                }

                if (savesRes.ok) {
                    const { saves } = await savesRes.json();
                    if (saves.some((s: any) => s.article_id === article.id)) setIsSaved(true);

                    // Extract unique list names
                    const uniqueLists = Array.from(new Set(saves.map((s: any) => s.list_name))) as string[];
                    if (uniqueLists.length > 0) {
                        setMyLists(prev => Array.from(new Set([...prev, ...uniqueLists])));
                    }
                }
            } catch (error) {
                console.error("Failed to check status", error);
            }
        };
        checkStatus();
    }, [article.id]);

    const handleLike = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        // Optimistic update
        const newState = !isLiked;
        setIsLiked(newState);

        try {
            await fetch("/api/user/likes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ articleId: article.id }),
            });
        } catch (error) {
            console.error("Failed to toggle like", error);
            setIsLiked(!newState); // Revert on error
        }
    };

    const handleSaveClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setShowSaveOptions(!showSaveOptions);
        setIsCreatingList(false);
    };

    const handleSaveToList = async (e: React.MouseEvent, listName: string) => {
        e.preventDefault();
        e.stopPropagation();
        setIsSaved(true);
        setShowSaveOptions(false);

        try {
            await fetch("/api/user/saves", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ articleId: article.id, listName }),
            });
        } catch (error) {
            console.error("Failed to save", error);
        }
    };

    const handleCreateList = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (newListName.trim()) {
            const listName = newListName.trim();
            setMyLists([...myLists, listName]);
            setIsSaved(true);
            setShowSaveOptions(false);
            setNewListName("");
            setIsCreatingList(false);

            try {
                await fetch("/api/user/saves", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ articleId: article.id, listName }),
                });
            } catch (error) {
                console.error("Failed to create list and save", error);
            }
        }
    };

    return (
        <div className="card" style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            padding: "1.5rem",
            position: "relative",
            transition: "transform 0.2s ease, box-shadow 0.2s ease"
        }}>
            {/* Action Buttons - Top Right */}
            <div style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                display: "flex",
                gap: "0.5rem",
                zIndex: 10
            }}>
                {/* Like Button */}
                <button
                    onClick={handleLike}
                    style={{
                        background: isLiked ? "var(--color-error, #ef4444)" : "rgba(0,0,0,0.05)",
                        border: "none",
                        borderRadius: "50%",
                        width: "32px",
                        height: "32px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: isLiked ? "white" : "var(--color-text-muted)",
                        transition: "all 0.2s ease"
                    }}
                    title="Like article"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                </button>

                {/* Save Button */}
                <div style={{ position: "relative" }}>
                    <button
                        onClick={handleSaveClick}
                        style={{
                            background: isSaved ? "var(--color-primary)" : "rgba(0,0,0,0.05)",
                            border: "none",
                            borderRadius: "50%",
                            width: "32px",
                            height: "32px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            color: isSaved ? "white" : "var(--color-text-muted)",
                            transition: "all 0.2s ease"
                        }}
                        title="Save to list"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                        </svg>
                    </button>

                    {/* Save Options Dropdown */}
                    {showSaveOptions && (
                        <div style={{
                            position: "absolute",
                            top: "120%",
                            right: 0,
                            background: "white",
                            borderRadius: "12px",
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                            border: "1px solid var(--color-border)",
                            width: "200px",
                            overflow: "hidden",
                            zIndex: 20
                        }}>
                            <div style={{ padding: "0.5rem 0.75rem", fontSize: "0.75rem", fontWeight: "600", color: "var(--color-text-muted)", borderBottom: "1px solid var(--color-border)" }}>
                                Save to...
                            </div>

                            {myLists.map(list => (
                                <button key={list} onClick={(e) => handleSaveToList(e, list)} style={dropdownItemStyle}>
                                    📁 {list}
                                </button>
                            ))}

                            <div style={{ borderTop: "1px solid var(--color-border)", margin: "0.25rem 0" }}></div>

                            {isCreatingList ? (
                                <div style={{ padding: "0.5rem" }} onClick={(e) => e.stopPropagation()}>
                                    <input
                                        type="text"
                                        value={newListName}
                                        onChange={(e) => setNewListName(e.target.value)}
                                        placeholder="List Name"
                                        autoFocus
                                        style={{
                                            width: "100%",
                                            padding: "0.25rem 0.5rem",
                                            borderRadius: "4px",
                                            border: "1px solid var(--color-primary)",
                                            fontSize: "0.875rem",
                                            marginBottom: "0.5rem"
                                        }}
                                    />
                                    <button
                                        onClick={handleCreateList}
                                        style={{
                                            width: "100%",
                                            padding: "0.25rem",
                                            background: "var(--color-primary)",
                                            color: "white",
                                            border: "none",
                                            borderRadius: "4px",
                                            fontSize: "0.75rem",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Create
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setIsCreatingList(true);
                                    }}
                                    style={{ ...dropdownItemStyle, color: "var(--color-primary)" }}
                                >
                                    + Create New List
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <Link href={`/article/${article.id}`} style={{ display: "block", flexGrow: 1, textDecoration: "none", color: "inherit" }}>
                <div style={{
                    fontSize: "0.75rem",
                    color: "var(--color-secondary)",
                    fontWeight: "700",
                    marginBottom: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    paddingRight: "4rem" // Space for buttons
                }}>
                    {article.journal} • {article.readTime} {t("article.readTime")}
                </div>

                <h3 style={{
                    fontSize: "1.25rem",
                    marginBottom: "1rem",
                    lineHeight: "1.3",
                    fontWeight: "700"
                }}>
                    {article.title[language]}
                </h3>

                <p style={{
                    fontSize: "1rem",
                    color: "var(--color-text-muted)",
                    marginBottom: "1.5rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    lineHeight: "1.6"
                }}>
                    {article.summary_entrepreneur[language]}
                </p>

                <div style={{
                    display: "flex",
                    alignItems: "center",
                    color: "var(--color-primary)",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    marginTop: "auto"
                }}>
                    {t("article.readDistilled")} <span style={{ marginLeft: "0.5rem" }}>→</span>
                </div>
            </Link>
        </div>
    );
}

const dropdownItemStyle = {
    display: "block",
    width: "100%",
    textAlign: "left" as const,
    padding: "0.75rem 1rem",
    background: "none",
    border: "none",
    fontSize: "0.875rem",
    cursor: "pointer",
    color: "var(--color-text-main)",
    transition: "background 0.2s ease"
};
