"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState, useRef, useEffect } from "react";

export default function LanguageSelector({ variant = "default" }: { variant?: "default" | "compact" }) {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: "en", name: "English", flag: "🇺🇸" },
        { code: "es", name: "Español", flag: "🇪🇸" },
        { code: "tr", name: "Türkçe", flag: "🇹🇷" },
    ] as const;

    const currentLang = languages.find(l => l.code === language) || languages[0];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (variant === "compact") {
        return (
            <div className="language-selector-compact" ref={dropdownRef} style={{ position: "relative" }}>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "0.5rem",
                        border: "1px solid var(--color-border, #cbd5e1)",
                        background: "white",
                        cursor: "pointer",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "var(--color-text-main)",
                        minWidth: "120px",
                        justifyContent: "space-between"
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span>{currentLang.flag}</span>
                        <span>{currentLang.name}</span>
                    </div>
                    <span style={{ fontSize: "0.75rem", opacity: 0.5 }}>▼</span>
                </button>

                {isOpen && (
                    <div style={{
                        position: "absolute",
                        top: "100%",
                        right: 0,
                        marginTop: "0.5rem",
                        background: "white",
                        border: "1px solid var(--color-border, #e2e8f0)",
                        borderRadius: "0.5rem",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                        zIndex: 50,
                        minWidth: "150px",
                        overflow: "hidden"
                    }}>
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    width: "100%",
                                    padding: "0.75rem 1rem",
                                    border: "none",
                                    background: language === lang.code ? "var(--color-bg-secondary, #f8fafc)" : "white",
                                    color: language === lang.code ? "var(--color-primary)" : "var(--color-text-main)",
                                    cursor: "pointer",
                                    textAlign: "left",
                                    fontSize: "0.875rem",
                                    transition: "background 0.2s"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = "var(--color-bg-secondary, #f8fafc)"}
                                onMouseLeave={(e) => e.currentTarget.style.background = language === lang.code ? "var(--color-bg-secondary, #f8fafc)" : "white"}
                            >
                                <span>{lang.flag}</span>
                                <span>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Default "section" style but with dropdown functionality if preferred, 
    // or we can keep the buttons for the section and use dropdown for compact.
    // The user asked for "traditional method" (dropdown) so let's use dropdown here too but styled larger.

    return (
        <div className="language-selector-section" style={{
            padding: "2rem",
            background: "var(--color-bg-secondary, #f8fafc)",
            borderRadius: "1rem",
            border: "1px solid var(--color-border, #e2e8f0)",
            marginTop: "2rem"
        }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600" }}>
                Language Preferences
            </h3>
            <div style={{ position: "relative", maxWidth: "300px" }} ref={dropdownRef}>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "1rem",
                        borderRadius: "0.5rem",
                        border: "1px solid var(--color-border, #cbd5e1)",
                        background: "white",
                        cursor: "pointer",
                        fontSize: "1rem",
                        textAlign: "left"
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span style={{ fontSize: "1.5rem" }}>{currentLang.flag}</span>
                        <span style={{ fontWeight: "500" }}>{currentLang.name}</span>
                    </div>
                    <span>▼</span>
                </button>

                {isOpen && (
                    <div style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        width: "100%",
                        marginTop: "0.5rem",
                        background: "white",
                        border: "1px solid var(--color-border, #e2e8f0)",
                        borderRadius: "0.5rem",
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        zIndex: 10
                    }}>
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    width: "100%",
                                    padding: "1rem",
                                    border: "none",
                                    borderBottom: "1px solid var(--color-border, #f1f5f9)",
                                    background: language === lang.code ? "var(--color-bg-secondary, #f8fafc)" : "white",
                                    color: language === lang.code ? "var(--color-primary)" : "var(--color-text-main)",
                                    cursor: "pointer",
                                    textAlign: "left",
                                    fontSize: "1rem"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = "var(--color-bg-secondary, #f8fafc)"}
                                onMouseLeave={(e) => e.currentTarget.style.background = language === lang.code ? "var(--color-bg-secondary, #f8fafc)" : "white"}
                            >
                                <span style={{ fontSize: "1.5rem" }}>{lang.flag}</span>
                                <span>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
