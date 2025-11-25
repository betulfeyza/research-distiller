"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FFF5F2 0%, #FFF0F5 100%)",
      color: "var(--color-indigo-900)",
      fontFamily: "var(--font-outfit), sans-serif"
    }}>
      {/* Navigation */}
      <nav style={{
        padding: "2rem",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--color-coral-600)" }}>
          Research Distiller
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/login" style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "12px",
            fontWeight: "600",
            color: "var(--color-indigo-900)",
            textDecoration: "none"
          }}>
            Login
          </Link>
          <Link href="/register" style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "12px",
            background: "var(--color-coral-500)",
            color: "white",
            fontWeight: "600",
            textDecoration: "none",
            boxShadow: "0 4px 12px rgba(255, 107, 107, 0.3)"
          }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "4rem 2rem",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "4rem",
          fontWeight: "800",
          lineHeight: "1.1",
          marginBottom: "1.5rem",
          background: "linear-gradient(to right, var(--color-indigo-900), var(--color-coral-600))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Complex Research,<br />Simply Explained.
        </h1>
        <p style={{
          fontSize: "1.5rem",
          color: "var(--color-text-muted)",
          maxWidth: "700px",
          margin: "0 auto 3rem",
          lineHeight: "1.6"
        }}>
          We use AI to distill dense academic papers into simple stories for kids or actionable insights for entrepreneurs.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "5rem" }}>
          <Link href="/register" style={{
            padding: "1rem 2.5rem",
            fontSize: "1.2rem",
            borderRadius: "16px",
            background: "var(--color-indigo-900)",
            color: "white",
            fontWeight: "bold",
            textDecoration: "none",
            boxShadow: "0 10px 25px rgba(30, 27, 75, 0.2)",
            transition: "transform 0.2s"
          }}>
            Start Distilling Free
          </Link>
        </div>

        {/* Features Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
          textAlign: "left"
        }}>
          <div style={{
            background: "white",
            padding: "2rem",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🧸</div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", fontWeight: "bold" }}>5-Year-Old Mode</h3>
            <p style={{ color: "var(--color-text-muted)", lineHeight: "1.6" }}>
              Turn complex jargon into simple, engaging stories that anyone can understand.
            </p>
          </div>
          <div style={{
            background: "white",
            padding: "2rem",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>💼</div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", fontWeight: "bold" }}>Entrepreneur Mode</h3>
            <p style={{ color: "var(--color-text-muted)", lineHeight: "1.6" }}>
              Extract key insights, market opportunities, and actionable steps for your business.
            </p>
          </div>
          <div style={{
            background: "white",
            padding: "2rem",
            borderRadius: "24px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🌍</div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "0.5rem", fontWeight: "bold" }}>Multilingual</h3>
            <p style={{ color: "var(--color-text-muted)", lineHeight: "1.6" }}>
              Read summaries in English, Spanish, or Turkish with our instant translation engine.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
