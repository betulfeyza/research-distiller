"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "es" | "tr";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS = {
    en: {
        "nav.start": "Start Distilling",
        "nav.learn": "Learn More",
        "topics.title": "What interests you?",
        "topics.subtitle": "Select topics to personalize your research feed.",
        "topics.continue": "Continue to Feed",
        "feed.title": "Your Feed",
        "feed.subtitle": "Curated insights based on your interests.",
        "article.readTime": "read",
        "article.readDistilled": "Read Distilled Version",
        "article.back": "Back to Feed",
        "article.explain5yo": "Explain to a 5-year-old 🧸",
        "article.explainEntrepreneur": "Explain to Entrepreneur 💼",
        "article.simpleStory": "The Simple Story",
        "article.execSummary": "Executive Summary",
        "article.actionItems": "Action Items",
    },
    es: {
        "nav.start": "Empezar a Destilar",
        "nav.learn": "Saber Más",
        "topics.title": "¿Qué te interesa?",
        "topics.subtitle": "Selecciona temas para personalizar tu feed.",
        "topics.continue": "Continuar al Feed",
        "feed.title": "Tu Feed",
        "feed.subtitle": "Insights curados basados en tus intereses.",
        "article.readTime": "lectura",
        "article.readDistilled": "Leer Versión Destilada",
        "article.back": "Volver al Feed",
        "article.explain5yo": "Explicar a un niño de 5 años 🧸",
        "article.explainEntrepreneur": "Explicar a Emprendedor 💼",
        "article.simpleStory": "La Historia Simple",
        "article.execSummary": "Resumen Ejecutivo",
        "article.actionItems": "Puntos de Acción",
    },
    tr: {
        "nav.start": "Damıtmaya Başla",
        "nav.learn": "Daha Fazla Bilgi",
        "topics.title": "Neler ilgini çekiyor?",
        "topics.subtitle": "Araştırma akışını kişiselleştirmek için konular seç.",
        "topics.continue": "Akışa Devam Et",
        "feed.title": "Akışın",
        "feed.subtitle": "İlgi alanlarına göre seçilmiş içgörüler.",
        "article.readTime": "okuma",
        "article.readDistilled": "Damıtılmış Versiyonu Oku",
        "article.back": "Akışa Dön",
        "article.explain5yo": "5 yaşındaki birine anlat 🧸",
        "article.explainEntrepreneur": "Girişimciye anlat 💼",
        "article.simpleStory": "Basit Hikaye",
        "article.execSummary": "Yönetici Özeti",
        "article.actionItems": "Aksiyon Maddeleri",
    },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");

    const t = (key: string) => {
        return TRANSLATIONS[language][key as keyof typeof TRANSLATIONS["en"]] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
