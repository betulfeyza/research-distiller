"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email);
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--color-cream-50)",
            padding: "2rem"
        }}>
            <div style={{
                background: "white",
                padding: "3rem",
                borderRadius: "24px",
                width: "100%",
                maxWidth: "400px",
                boxShadow: "var(--glass-shadow)",
                border: "1px solid var(--glass-border)"
            }}>
                <h1 style={{
                    fontSize: "2rem",
                    fontWeight: "bold",
                    color: "var(--color-indigo-900)",
                    marginBottom: "0.5rem",
                    textAlign: "center"
                }}>Welcome Back</h1>
                <p style={{
                    textAlign: "center",
                    color: "var(--color-text-muted)",
                    marginBottom: "2rem"
                }}>Enter your details to access your research.</p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "var(--color-indigo-900)" }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="you@example.com"
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "12px",
                                border: "1px solid #e2e8f0",
                                fontSize: "1rem",
                                outline: "none",
                                transition: "border-color 0.2s"
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "var(--color-indigo-900)" }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "12px",
                                border: "1px solid #e2e8f0",
                                fontSize: "1rem",
                                outline: "none"
                            }}
                        />
                    </div>

                    <button type="submit" style={{
                        padding: "1rem",
                        borderRadius: "12px",
                        background: "var(--color-indigo-900)",
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        border: "none",
                        cursor: "pointer",
                        marginTop: "1rem"
                    }}>
                        Sign In
                    </button>
                </form>

                <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--color-text-muted)" }}>
                    Don't have an account? <Link href="/register" style={{ color: "var(--color-coral-600)", fontWeight: "600" }}>Sign up</Link>
                </div>
            </div>
        </div>
    );
}
