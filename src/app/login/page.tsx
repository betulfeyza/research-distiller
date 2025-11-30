"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import PasswordInput from "@/components/PasswordInput";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, password);
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--color-bg-main)",
            padding: "2rem"
        }}>
            <div className="card" style={{
                width: "100%",
                maxWidth: "400px",
                padding: "3rem"
            }}>
                <h1 style={{
                    fontSize: "2rem",
                    fontWeight: "bold",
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
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>Email</label>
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
                                border: "1px solid var(--color-border)",
                                fontSize: "1rem",
                                outline: "none",
                                background: "var(--color-bg-main)"
                            }}
                            autoComplete="username"
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>Password</label>
                        <PasswordInput
                            value={password}
                            onChange={setPassword}
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
                        Sign In
                    </button>
                </form>

                <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--color-text-muted)" }}>
                    Don't have an account? <Link href="/register" style={{ color: "var(--color-primary)", fontWeight: "600" }}>Sign up</Link>
                </div>
            </div>
        </div>
    );
}
