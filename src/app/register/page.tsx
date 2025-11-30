"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import PasswordInput from "@/components/PasswordInput";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { register } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register(name, email, password);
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
                }}>Create Account</h1>
                <p style={{
                    textAlign: "center",
                    color: "var(--color-text-muted)",
                    marginBottom: "2rem"
                }}>Join Research Distiller today.</p>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="John Doe"
                            autoComplete="name"
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "12px",
                                border: "1px solid var(--color-border)",
                                fontSize: "1rem",
                                outline: "none",
                                background: "var(--color-bg-main)"
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="you@example.com"
                            autoComplete="username"
                            style={{
                                width: "100%",
                                padding: "0.75rem",
                                borderRadius: "12px",
                                border: "1px solid var(--color-border)",
                                fontSize: "1rem",
                                outline: "none",
                                background: "var(--color-bg-main)"
                            }}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "600" }}>Password</label>
                        <PasswordInput
                            value={password}
                            onChange={setPassword}
                            autoComplete="new-password"
                            showStrength={true}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
                        Get Started
                    </button>
                </form>

                <div style={{ marginTop: "2rem", textAlign: "center", color: "var(--color-text-muted)" }}>
                    Already have an account? <Link href="/login" style={{ color: "var(--color-primary)", fontWeight: "600" }}>Sign in</Link>
                </div>
            </div>
        </div>
    );
}
