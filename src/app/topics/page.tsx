import TopicSelector from "@/components/TopicSelector";

export default function TopicsPage() {
    return (
        <main style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "4rem 2rem",
            background: "var(--color-bg-main)"
        }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", letterSpacing: "-0.03em" }}>
                    What interests you?
                </h1>
                <p style={{ fontSize: "1.2rem", color: "var(--color-text-muted)" }}>
                    Select topics to personalize your research feed.
                </p>
            </div>

            <TopicSelector />
        </main>
    );
}
