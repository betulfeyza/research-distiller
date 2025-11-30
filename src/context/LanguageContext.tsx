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
        "article.explainEntrepreneur": "Structured Insights 💡",
        "article.simpleStory": "The Simple Story",
        "article.execSummary": "Executive Summary",
        "article.actionItems": "Action Items",
        "home.badge": "✨ Making Science Accessible to Everyone",
        "home.title.prefix": "Complex Research,",
        "home.title.suffix": "Simply Explained.",
        "home.subtitle": "We use advanced AI to distill dense academic papers into simple stories or clear, structured summaries for everyone.",
        "home.cta.start": "Start Distilling Free",
        "home.cta.how": "See How It Works",
        "home.trusted": "Trusted by researchers from",
        "home.feature.5yo.title": "5-Year-Old Mode",
        "home.feature.5yo.desc": "Turn complex jargon into simple, engaging stories that anyone can understand. Perfect for curious minds.",
        "home.feature.structured.title": "Structured Insights",
        "home.feature.structured.desc": "Extract key findings, methodologies, and core concepts directly from research without the jargon.",
        "home.feature.universal.title": "Universal Access",
        "home.feature.universal.desc": "We believe scientific knowledge belongs to everyone. Our platform breaks down barriers to make research accessible to all.",
        "home.how.title": "How It Works",
        "home.how.subtitle": "From complex paper to clear insight in three simple steps.",
        "home.how.step1.title": "Upload Paper",
        "home.how.step1.desc": "Paste a URL or upload a PDF of any academic research paper.",
        "home.how.step2.title": "Choose Mode",
        "home.how.step2.desc": "Select \"5-Year-Old\" for simplicity or \"Structured Insights\" for a deeper understanding.",
        "home.how.step3.title": "Get Distilled",
        "home.how.step3.desc": "Read your personalized summary in seconds, in your preferred language.",
        "footer.rights": "Research Distiller. All rights reserved.",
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
        "article.explainEntrepreneur": "Perspectivas Estructuradas 💡",
        "article.simpleStory": "La Historia Simple",
        "article.execSummary": "Resumen Ejecutivo",
        "article.actionItems": "Puntos de Acción",
        "home.badge": "✨ Haciendo la ciencia accesible para todos",
        "home.title.prefix": "Investigación compleja,",
        "home.title.suffix": "Explicada simplemente.",
        "home.subtitle": "Usamos IA avanzada para destilar documentos académicos densos en historias simples o resúmenes claros y estructurados para todos.",
        "home.cta.start": "Empieza a Destilar Gratis",
        "home.cta.how": "Mira cómo funciona",
        "home.trusted": "Con la confianza de investigadores de",
        "home.feature.5yo.title": "Modo 5 Años",
        "home.feature.5yo.desc": "Convierte la jerga compleja en historias simples y atractivas que cualquiera puede entender. Perfecto para mentes curiosas.",
        "home.feature.structured.title": "Perspectivas Estructuradas",
        "home.feature.structured.desc": "Extrae hallazgos clave, metodologías y conceptos centrales directamente de la investigación sin la jerga.",
        "home.feature.universal.title": "Acceso Universal",
        "home.feature.universal.desc": "Creemos que el conocimiento científico pertenece a todos. Nuestra plataforma rompe barreras para hacer la investigación accesible a todos.",
        "home.how.title": "Cómo funciona",
        "home.how.subtitle": "De un documento complejo a una idea clara en tres pasos simples.",
        "home.how.step1.title": "Sube el documento",
        "home.how.step1.desc": "Pega una URL o sube un PDF de cualquier documento de investigación académica.",
        "home.how.step2.title": "Elige el modo",
        "home.how.step2.desc": "Selecciona \"5 Años\" para simplicidad o \"Perspectivas Estructuradas\" para una comprensión más profunda.",
        "home.how.step3.title": "Obtén el destilado",
        "home.how.step3.desc": "Lee tu resumen personalizado en segundos, en tu idioma preferido.",
        "footer.rights": "Research Distiller. Todos los derechos reservados.",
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
        "article.explainEntrepreneur": "Yapılandırılmış İçgörüler 💡",
        "article.simpleStory": "Basit Hikaye",
        "article.execSummary": "Yönetici Özeti",
        "article.actionItems": "Aksiyon Maddeleri",
        "home.badge": "✨ Bilimi Herkes İçin Erişilebilir Kılıyoruz",
        "home.title.prefix": "Karmaşık Araştırmalar,",
        "home.title.suffix": "Basitçe Açıklandı.",
        "home.subtitle": "Yoğun akademik makaleleri herkes için basit hikayelere veya net, yapılandırılmış özetlere dönüştürmek için gelişmiş yapay zeka kullanıyoruz.",
        "home.cta.start": "Ücretsiz Damıtmaya Başla",
        "home.cta.how": "Nasıl Çalıştığını Gör",
        "home.trusted": "Şu kurumların araştırmacıları tarafından güvenilmektedir:",
        "home.feature.5yo.title": "5 Yaş Modu",
        "home.feature.5yo.desc": "Karmaşık jargonu herkesin anlayabileceği basit, ilgi çekici hikayelere dönüştürün. Meraklı zihinler için mükemmel.",
        "home.feature.structured.title": "Yapılandırılmış İçgörüler",
        "home.feature.structured.desc": "Araştırmadan temel bulguları, metodolojileri ve ana kavramları jargon olmadan doğrudan çıkarın.",
        "home.feature.universal.title": "Evrensel Erişim",
        "home.feature.universal.desc": "Bilimsel bilginin herkese ait olduğuna inanıyoruz. Platformumuz, araştırmayı herkes için erişilebilir kılmak adına engelleri yıkıyor.",
        "home.how.title": "Nasıl Çalışır",
        "home.how.subtitle": "Karmaşık makaleden net içgörüye üç basit adımda.",
        "home.how.step1.title": "Makale Yükle",
        "home.how.step1.desc": "Herhangi bir akademik araştırma makalesinin URL'sini yapıştırın veya PDF'ini yükleyin.",
        "home.how.step2.title": "Mod Seç",
        "home.how.step2.desc": "Basitlik için \"5 Yaş\"ı veya daha derin bir anlayış için \"Yapılandırılmış İçgörüler\"i seçin.",
        "home.how.step3.title": "Damıtılmışı Al",
        "home.how.step3.desc": "Kişiselleştirilmiş özetinizi saniyeler içinde, tercih ettiğiniz dilde okuyun.",
        "footer.rights": "Research Distiller. Tüm hakları saklıdır.",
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
