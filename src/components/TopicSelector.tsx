"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

const TOPICS = [
    { id: "agri", label: "Sustainable Agriculture", icon: "🌱" },
    { id: "ai", label: "Artificial Intelligence", icon: "🤖" },
    { id: "bio", label: "Biotechnology", icon: "🧬" },
    { id: "space", label: "Space Exploration", icon: "🚀" },
    { id: "climate", label: "Climate Change", icon: "🌍" },
    { id: "neuro", label: "Neuroscience", icon: "🧠" },
    { id: "quantum", label: "Quantum Computing", icon: "⚛️" },
    { id: "energy", label: "Renewable Energy", icon: "⚡" },
];

export default function TopicSelector() {
    const router = useRouter();
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const { t } = useLanguage();

    const toggleTopic = (id: string) => {
        setSelectedTopics((prev) =>
            prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
        );
    };

    const handleContinue = () => {
        // In a real app, we'd save this to user context/db
        // For now, we'll just pass it via query params or just navigate
        router.push(`/dashboard?topics=${selectedTopics.join(",")}`);
    };

    return (
        <div style={{ width: "100%", maxWidth: "800px" }}>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "1.5rem",
                marginBottom: "3rem"
            }}>
                {TOPICS.map((topic) => (
                    <button
                        key={topic.id}
                        onClick={() => toggleTopic(topic.id)}
                        className="card"
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "2rem",
                            background: selectedTopics.includes(topic.id)
                                ? "var(--color-primary)"
                                : "var(--color-bg-card)",
                            color: selectedTopics.includes(topic.id)
                                ? "white"
                                : "var(--color-text-main)",
                            border: selectedTopics.includes(topic.id)
                                ? "1px solid var(--color-primary)"
                                : "1px solid var(--color-border)",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            boxShadow: selectedTopics.includes(topic.id)
                                ? "var(--shadow-lg)"
                                : "var(--shadow-sm)",
                            transform: selectedTopics.includes(topic.id) ? "translateY(-4px)" : "translateY(0)",
                        }}
                    >
                        <span style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{topic.icon}</span>
                        <span style={{ fontWeight: "600", fontSize: "1rem" }}>{topic.label}</span>
                    </button>
                ))}
            </div>

            <div style={{ textAlign: "center" }}>
                <button
                    onClick={handleContinue}
                    disabled={selectedTopics.length === 0}
                    className="btn btn-primary"
                    style={{
                        padding: "1rem 3rem",
                        fontSize: "1.1rem",
                        opacity: selectedTopics.length > 0 ? 1 : 0.5,
                        cursor: selectedTopics.length > 0 ? "pointer" : "not-allowed",
                    }}
                >
                    {t("topics.continue")}
                </button>
            </div>
        </div>
    );
}
