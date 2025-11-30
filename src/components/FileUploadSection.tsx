"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function FileUploadSection() {
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = async (file: File) => {
        setIsProcessing(true);

        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Create a "distilled" version of the uploaded file
        // In a real app, this would be sent to a backend for PDF parsing and LLM analysis
        const uploadedArticle = {
            id: "uploaded-" + Date.now(),
            title: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
            journal: "Uploaded Document",
            date: new Date().toLocaleDateString(),
            readTime: "5 min", // Estimated
            summary_5yo: {
                en: "We read your file! Imagine it's a big puzzle. We found the most important pieces so you don't have to look at all of them.",
                es: "¡Leímos tu archivo! Imagina que es un gran rompecabezas. Encontramos las piezas más importantes para que no tengas que mirarlas todas.",
                tr: "Dosyanızı okuduk! Büyük bir yapboz olduğunu hayal edin. En önemli parçaları bulduk, böylece hepsine bakmak zorunda kalmazsınız."
            },
            summary_entrepreneur: {
                en: `Analysis of ${file.name}. The document appears to contain valuable insights. Key takeaway: This is a user-uploaded document processed for quick consumption.`,
                es: `Análisis de ${file.name}. El documento parece contener información valiosa. Punto clave: Este es un documento subido por el usuario procesado para consumo rápido.`,
                tr: `${file.name} analizi. Belge değerli bilgiler içeriyor gibi görünüyor. Temel çıkarım: Bu, hızlı tüketim için işlenen, kullanıcı tarafından yüklenen bir belgedir.`
            },
            action_items: [
                {
                    en: "Review the original document for specific details.",
                    es: "Revisar el documento original para detalles específicos.",
                    tr: "Belirli ayrıntılar için orijinal belgeyi inceleyin."
                },
                {
                    en: "Verify the extracted insights against your specific context.",
                    es: "Verificar los insights extraídos contra tu contexto específico.",
                    tr: "Çıkarılan içgörüleri kendi bağlamınıza göre doğrulayın."
                }
            ]
        };

        // Store in sessionStorage to be retrieved by the /analyze page
        sessionStorage.setItem("current_analysis", JSON.stringify(uploadedArticle));
        router.push("/analyze");
    };

    return (
        <div style={{ marginTop: "4rem", textAlign: "center" }}>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Have your own paper?</h3>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "2rem" }}>
                Upload a PDF or text file to get an instant distilled summary.
            </p>

            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                style={{
                    border: `2px dashed ${isDragging ? "var(--color-primary)" : "var(--color-border)"}`,
                    borderRadius: "16px",
                    padding: "3rem",
                    background: isDragging ? "var(--color-indigo-100)" : "var(--color-bg-main)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    maxWidth: "600px",
                    margin: "0 auto",
                    position: "relative"
                }}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    style={{ display: "none" }}
                    accept=".pdf,.txt,.md,.doc,.docx"
                />

                {isProcessing ? (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                        <div style={{
                            width: "32px",
                            height: "32px",
                            border: "3px solid var(--color-border)",
                            borderTopColor: "var(--color-primary)",
                            borderRadius: "50%",
                            animation: "spin 1s linear infinite"
                        }} />
                        <span style={{ fontWeight: "600", color: "var(--color-primary)" }}>Processing your document...</span>
                        <style jsx>{`
                            @keyframes spin {
                                to { transform: rotate(360deg); }
                            }
                        `}</style>
                    </div>
                ) : (
                    <>
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📄</div>
                        <p style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                            Click to upload or drag and drop
                        </p>
                        <p style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
                            PDF, TXT, MD (max 10MB)
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
