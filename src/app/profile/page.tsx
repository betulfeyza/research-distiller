"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import Header from "@/components/Header";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const { t } = useLanguage();
    const searchParams = useSearchParams();
    const activeTab = searchParams.get("tab") || "info";

    if (!user) {
        return (
            <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Link href="/login" className="btn btn-primary">Please Login</Link>
            </div>
        );
    }

    const tabs = [
        { id: "info", label: "My Info", icon: "👤" },
        { id: "settings", label: "Settings", icon: "⚙️" },
        { id: "lists", label: "My Lists", icon: "📚" },
        { id: "liked", label: "Liked Articles", icon: "❤️" },
    ];

    return (
        <div style={{ minHeight: "100vh", background: "var(--color-bg-main)" }}>
            <Header />

            <main className="container" style={{ padding: "3rem 2rem", maxWidth: "1000px" }}>
                <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>My Profile</h1>

                <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: "2rem" }}>
                    {/* Sidebar Navigation */}
                    <aside>
                        <div className="card" style={{ padding: "1rem" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                {tabs.map(tab => (
                                    <Link
                                        key={tab.id}
                                        href={`/profile?tab=${tab.id}`}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "0.75rem",
                                            padding: "0.75rem 1rem",
                                            borderRadius: "8px",
                                            background: activeTab === tab.id ? "var(--color-indigo-100)" : "transparent",
                                            color: activeTab === tab.id ? "var(--color-primary)" : "var(--color-text-main)",
                                            fontWeight: activeTab === tab.id ? "600" : "400",
                                            textDecoration: "none",
                                            transition: "all 0.2s ease"
                                        }}
                                    >
                                        <span>{tab.icon}</span>
                                        {tab.label}
                                    </Link>
                                ))}
                                <div style={{ borderTop: "1px solid var(--color-border)", margin: "0.5rem 0" }}></div>
                                <button
                                    onClick={logout}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        padding: "0.75rem 1rem",
                                        borderRadius: "8px",
                                        background: "transparent",
                                        color: "var(--color-error, #ef4444)",
                                        border: "none",
                                        cursor: "pointer",
                                        width: "100%",
                                        textAlign: "left",
                                        fontSize: "1rem"
                                    }}
                                >
                                    <span>🚪</span> Logout
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <div className="card" style={{ padding: "2rem", minHeight: "400px" }}>
                        {activeTab === "info" && (
                            <div>
                                <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>My Information</h2>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}>
                                    <div style={{
                                        width: "80px",
                                        height: "80px",
                                        borderRadius: "50%",
                                        background: "var(--color-primary)",
                                        color: "white",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "2rem",
                                        fontWeight: "bold"
                                    }}>
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{user.name}</h3>
                                        <p style={{ color: "var(--color-text-muted)" }}>{user.email}</p>
                                        <span style={{
                                            display: "inline-block",
                                            marginTop: "0.5rem",
                                            padding: "0.25rem 0.75rem",
                                            background: "var(--color-indigo-100)",
                                            color: "var(--color-primary)",
                                            borderRadius: "100px",
                                            fontSize: "0.75rem",
                                            fontWeight: "600"
                                        }}>
                                            Free Plan
                                        </span>
                                    </div>
                                </div>

                                <div style={{ display: "grid", gap: "1.5rem" }}>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.875rem" }}>Full Name</label>
                                        <input type="text" defaultValue={user.name} disabled style={{ width: "100%", padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--color-border)", background: "var(--color-bg-secondary)" }} />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", fontSize: "0.875rem" }}>Email Address</label>
                                        <input type="email" defaultValue={user.email} disabled style={{ width: "100%", padding: "0.75rem", borderRadius: "8px", border: "1px solid var(--color-border)", background: "var(--color-bg-secondary)" }} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "settings" && (
                            <div>
                                <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Platform Settings</h2>
                                <p style={{ color: "var(--color-text-muted)" }}>Manage your preferences and account settings.</p>
                                {/* Placeholder for settings */}
                                <div style={{ marginTop: "2rem", padding: "1rem", background: "var(--color-bg-secondary)", borderRadius: "8px" }}>
                                    <p>Theme: <strong>Light</strong> (Dark mode coming soon)</p>
                                </div>
                            </div>
                        )}

                        {activeTab === "lists" && (
                            <div>
                                <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>My Lists</h2>
                                <ListsTab />
                            </div>
                        )}

                        {activeTab === "liked" && (
                            <div>
                                <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Liked Articles</h2>
                                <LikedArticlesTab />
                            </div>
                        )}

                        {activeTab === "database" && (
                            <div>
                                <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>Database Viewer</h2>
                                <DatabaseViewerTab />
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

function LikedArticlesTab() {
    const [articles, setArticles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLiked = async () => {
            try {
                const res = await fetch("/api/user/likes");
                if (res.ok) {
                    const { likes } = await res.json();
                    if (likes.length > 0) {
                        const articlesRes = await fetch(`/api/articles?ids=${likes.join(",")}`);
                        const articlesData = await articlesRes.json();
                        setArticles(articlesData);
                    } else {
                        setArticles([]);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch liked articles", error);
            } finally {
                setLoading(false);
            }
        };
        fetchLiked();
    }, []);

    if (loading) return <div>Loading...</div>;

    if (articles.length === 0) {
        return (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>❤️</div>
                <p>You haven't liked any articles yet.</p>
                <Link href="/dashboard" className="btn btn-primary" style={{ marginTop: "1rem", display: "inline-block" }}>Explore Feed</Link>
            </div>
        );
    }

    return (
        <div style={{ display: "grid", gap: "1.5rem" }}>
            {articles.map(article => (
                <div key={article.id} style={{ border: "1px solid var(--color-border)", borderRadius: "12px", overflow: "hidden" }}>
                    <ArticleCard article={article} />
                </div>
            ))}
        </div>
    );
}

function ListsTab() {
    const [lists, setLists] = useState<Record<string, number>>({});
    const [saves, setSaves] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedList, setSelectedList] = useState<string | null>(null);
    const [listArticles, setListArticles] = useState<any[]>([]);
    const [loadingArticles, setLoadingArticles] = useState(false);

    useEffect(() => {
        const fetchSaves = async () => {
            try {
                const res = await fetch("/api/user/saves");
                if (res.ok) {
                    const { saves } = await res.json();
                    setSaves(saves);
                    const listCounts: Record<string, number> = {};
                    saves.forEach((s: any) => {
                        listCounts[s.list_name] = (listCounts[s.list_name] || 0) + 1;
                    });
                    setLists(listCounts);
                }
            } catch (error) {
                console.error("Failed to fetch lists", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSaves();
    }, []);

    const handleListClick = async (listName: string) => {
        setSelectedList(listName);
        setLoadingArticles(true);
        try {
            // Filter saves for this list
            const articleIds = saves
                .filter((s: any) => s.list_name === listName)
                .map((s: any) => s.article_id);

            if (articleIds.length > 0) {
                const articlesRes = await fetch(`/api/articles?ids=${articleIds.join(",")}`);
                const articlesData = await articlesRes.json();
                setListArticles(articlesData);
            } else {
                setListArticles([]);
            }
        } catch (error) {
            console.error("Failed to fetch list articles", error);
        } finally {
            setLoadingArticles(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    if (selectedList) {
        return (
            <div>
                <button
                    onClick={() => setSelectedList(null)}
                    style={{
                        marginBottom: "1.5rem",
                        background: "none",
                        border: "none",
                        color: "var(--color-primary)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: "600"
                    }}
                >
                    ← Back to Lists
                </button>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>{selectedList}</h3>

                {loadingArticles ? (
                    <div>Loading articles...</div>
                ) : listArticles.length === 0 ? (
                    <p>No articles in this list.</p>
                ) : (
                    <div style={{ display: "grid", gap: "1.5rem" }}>
                        {listArticles.map(article => (
                            <div key={article.id} style={{ border: "1px solid var(--color-border)", borderRadius: "12px", overflow: "hidden" }}>
                                <ArticleCard article={article} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    const listNames = Object.keys(lists);

    if (listNames.length === 0) {
        return (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📚</div>
                <p>You haven't created any lists yet.</p>
            </div>
        );
    }

    return (
        <div style={{ display: "grid", gap: "1rem" }}>
            {listNames.map(list => (
                <div
                    key={list}
                    onClick={() => handleListClick(list)}
                    style={{
                        padding: "1rem",
                        border: "1px solid var(--color-border)",
                        borderRadius: "8px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                        transition: "background 0.2s"
                    }}
                    className="hover:bg-gray-50"
                >
                    <span style={{ fontWeight: "600" }}>📁 {list}</span>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>{lists[list]} items</span>
                </div>
            ))}
        </div>
    );
}

function DatabaseViewerTab() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/admin/db");
                if (res.ok) {
                    const dbData = await res.json();
                    setData(dbData);
                }
            } catch (error) {
                console.error("Failed to fetch DB data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div>Loading database data...</div>;
    if (!data) return <div>Failed to load data.</div>;

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div style={{ padding: "1rem", background: "var(--color-bg-secondary)", borderRadius: "8px", fontSize: "0.875rem" }}>
                <p><strong>Backend Logs:</strong> Check your terminal where <code>npm run dev</code> is running to see incoming API requests.</p>
            </div>

            {Object.entries(data).map(([tableName, rows]: [string, any]) => (
                <div key={tableName}>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", textTransform: "capitalize" }}>{tableName} Table</h3>
                    <div style={{ overflowX: "auto", border: "1px solid var(--color-border)", borderRadius: "8px" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
                            <thead>
                                <tr style={{ background: "var(--color-bg-secondary)", borderBottom: "1px solid var(--color-border)" }}>
                                    {rows.length > 0 && Object.keys(rows[0]).map(header => (
                                        <th key={header} style={{ padding: "0.5rem", textAlign: "left" }}>{header}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row: any, i: number) => (
                                    <tr key={i} style={{ borderBottom: "1px solid var(--color-border)" }}>
                                        {Object.values(row).map((val: any, j) => (
                                            <td key={j} style={{ padding: "0.5rem" }}>{typeof val === 'object' ? JSON.stringify(val) : String(val)}</td>
                                        ))}
                                    </tr>
                                ))}
                                {rows.length === 0 && (
                                    <tr><td colSpan={5} style={{ padding: "1rem", textAlign: "center", color: "var(--color-text-muted)" }}>Empty table</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    );
}
