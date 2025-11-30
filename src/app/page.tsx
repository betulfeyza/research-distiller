"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSelector from "@/components/LanguageSelector";
import UserProfileSection from "@/components/UserProfileSection";
import Header from "@/components/Header";
import FileUploadSection from "@/components/FileUploadSection";

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      {/* Hero Section */}
      <main style={{ flex: 1 }}>
        <section style={{ padding: "8rem 0 6rem", textAlign: "center" }}>
          <div className="container">
            <div style={{
              display: "inline-block",
              padding: "0.5rem 1rem",
              background: "var(--color-indigo-100)",
              color: "var(--color-primary)",
              borderRadius: "100px",
              fontWeight: "600",
              fontSize: "0.875rem",
              marginBottom: "2rem",
              border: "1px solid rgba(37, 99, 235, 0.1)"
            }}>
              {t("home.badge")}
            </div>

            <h1 style={{ fontSize: "clamp(3rem, 6vw, 5rem)", marginBottom: "1.5rem", letterSpacing: "-0.04em" }}>
              {t("home.title.prefix")}<br />
              <span className="gradient-text">{t("home.title.suffix")}</span>
            </h1>

            <p style={{ fontSize: "1.25rem", color: "var(--color-text-muted)", maxWidth: "600px", margin: "0 auto 3rem" }}>
              {t("home.subtitle")}
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <Link href="/register" className="btn btn-primary" style={{ padding: "1rem 2rem", fontSize: "1.125rem" }}>
                {t("home.cta.start")}
              </Link>
              <Link href="#how-it-works" className="btn btn-ghost" style={{ padding: "1rem 2rem", fontSize: "1.125rem" }}>
                {t("home.cta.how")}
              </Link>
            </div>
          </div>
        </section>

        {/* Trusted By Section */}
        <section style={{ padding: "2rem 0", borderBottom: "1px solid var(--color-border)", background: "white" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)", marginBottom: "1.5rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {t("home.trusted")}
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap", opacity: 0.6, filter: "grayscale(100%)" }}>
              {/* Placeholder Logos */}
              <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>MIT</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>Stanford</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>Harvard</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>Oxford</span>
              <span style={{ fontSize: "1.5rem", fontWeight: "700" }}>Cambridge</span>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section style={{ padding: "4rem 0 8rem", background: "var(--color-bg-main)" }}>
          <div className="container">
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2rem"
            }}>
              <div className="card">
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "var(--color-bg-main)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem"
                }}>🧸</div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>{t("home.feature.5yo.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  {t("home.feature.5yo.desc")}
                </p>
              </div>

              <div className="card">
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "var(--color-bg-main)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem"
                }}>💡</div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>{t("home.feature.structured.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  {t("home.feature.structured.desc")}
                </p>
              </div>

              <div className="card">
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "var(--color-bg-main)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem"
                }}>🌍</div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>{t("home.feature.universal.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  {t("home.feature.universal.desc")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" style={{ padding: "6rem 0", background: "white" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{t("home.how.title")}</h2>
              <p style={{ color: "var(--color-text-muted)", fontSize: "1.125rem" }}>
                {t("home.how.subtitle")}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "3rem", textAlign: "center" }}>
              <div>
                <div style={{
                  width: "64px", height: "64px", background: "var(--color-indigo-100)", color: "var(--color-primary)",
                  borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem", fontWeight: "bold", margin: "0 auto 1.5rem"
                }}>1</div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t("home.how.step1.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>{t("home.how.step1.desc")}</p>
              </div>
              <div>
                <div style={{
                  width: "64px", height: "64px", background: "var(--color-indigo-100)", color: "var(--color-primary)",
                  borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem", fontWeight: "bold", margin: "0 auto 1.5rem"
                }}>2</div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t("home.how.step2.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>{t("home.how.step2.desc")}</p>
              </div>
              <div>
                <div style={{
                  width: "64px", height: "64px", background: "var(--color-indigo-100)", color: "var(--color-primary)",
                  borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.5rem", fontWeight: "bold", margin: "0 auto 1.5rem"
                }}>3</div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t("home.how.step3.title")}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>{t("home.how.step3.desc")}</p>
              </div>
            </div>

            <FileUploadSection />
          </div>
        </section>


      </main>

      <footer style={{ borderTop: "1px solid var(--color-border)", padding: "2rem 0", textAlign: "center", color: "var(--color-text-muted)" }}>
        <div className="container">
          © {new Date().getFullYear()} {t("footer.rights")}
        </div>
      </footer>
    </div>
  );
}
