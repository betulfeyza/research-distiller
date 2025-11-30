"use client";

import { useState, useEffect } from "react";

interface PasswordInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    autoComplete?: string;
    showStrength?: boolean;
}

export default function PasswordInput({ value, onChange, placeholder = "••••••••", autoComplete, showStrength = false }: PasswordInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [strength, setStrength] = useState(0);

    useEffect(() => {
        if (!showStrength) return;

        let score = 0;
        if (value.length > 8) score++;
        if (value.length > 12) score++;
        if (/[A-Z]/.test(value)) score++;
        if (/[0-9]/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;
        setStrength(score);
    }, [value, showStrength]);

    const generatePassword = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
        let newPassword = "";
        for (let i = 0; i < 16; i++) {
            newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        onChange(newPassword);
        setShowPassword(true); // Show it so they can see/copy it
    };

    const getStrengthColor = () => {
        if (strength <= 2) return "var(--color-error, #ef4444)";
        if (strength <= 4) return "var(--color-warning, #f59e0b)";
        return "var(--color-success, #10b981)";
    };

    const getStrengthLabel = () => {
        if (strength <= 2) return "Weak";
        if (strength <= 4) return "Medium";
        return "Strong";
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ position: "relative" }}>
                <input
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    style={{
                        width: "100%",
                        padding: "0.75rem",
                        paddingRight: "2.5rem", // Space for eye icon
                        borderRadius: "12px",
                        border: "1px solid var(--color-border)",
                        fontSize: "1rem",
                        outline: "none",
                        background: "var(--color-bg-main)",
                        fontFamily: showPassword ? "inherit" : "monospace" // Monospace for password dots/text alignment
                    }}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                        position: "absolute",
                        right: "0.75rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "1.25rem",
                        color: "var(--color-text-muted)",
                        padding: 0,
                        display: "flex",
                        alignItems: "center"
                    }}
                    title={showPassword ? "Hide password" : "Show password"}
                >
                    {showPassword ? "👁️" : "🙈"}
                </button>
            </div>

            {showStrength && (
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.875rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                        <div style={{
                            width: "80px",
                            height: "4px",
                            background: "#e2e8f0",
                            borderRadius: "2px",
                            overflow: "hidden"
                        }}>
                            <div style={{
                                width: `${(strength / 5) * 100}%`,
                                height: "100%",
                                background: getStrengthColor(),
                                transition: "all 0.3s ease"
                            }} />
                        </div>
                        <span style={{ color: getStrengthColor(), fontWeight: "600" }}>{value ? getStrengthLabel() : ""}</span>
                    </div>

                    {value.length > 0 && strength < 3 && (
                        <button
                            type="button"
                            onClick={generatePassword}
                            style={{
                                background: "none",
                                border: "none",
                                color: "var(--color-primary)",
                                fontSize: "0.875rem",
                                fontWeight: "600",
                                cursor: "pointer",
                                textDecoration: "underline"
                            }}
                        >
                            Suggest Strong Password
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
