"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const { register } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register(name, email);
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
                }}>Create Account</h1>
                <p style={{
                    textAlign: "center",
                    color: "var(--color-text-muted)",
                    marginBottom: "2rem"
                }}>Join Research Distiller today.</p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600", color: "var(--color-indigo-900)" }}>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="John Doe"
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
                                outline: "none"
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
                        background: "var(--color-coral-500)",
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        border: "none",
                        cursor: "pointer",
                        marginTop: "1rem",
                        boxShadow: "0 4px 12px rgba(255, 107, 107, 0.3)"
                    }}>
                        Get Started
                    </button>
                </form>

                <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--color-text-muted)" }}>
                    Already have an account? <Link href="/login" style={{ color: "var(--color-indigo-900)", fontWeight: "600" }}>Sign in</Link>
                </div>
            </div>
        </div>
    );
}
