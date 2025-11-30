export interface LocalizedString {
    en: string;
    es: string;
    tr: string;
}

export interface Article {
    id: string;
    title: LocalizedString;
    journal: string;
    date: string;
    topic: string;
    readTime: string;
    summary_5yo: LocalizedString;
    summary_entrepreneur: LocalizedString;
    action_items: LocalizedString[];
}

export const MOCK_ARTICLES: Article[] = [
    {
        id: "1",
        title: {
            en: "CRISPR-Cas9 Gene Editing in Sustainable Agriculture: A Review",
            es: "Edición Genética CRISPR-Cas9 en Agricultura Sostenible: Una Revisión",
            tr: "Sürdürülebilir Tarımda CRISPR-Cas9 Gen Düzenleme: Bir İnceleme"
        },
        journal: "Nature Biotechnology",
        date: "Nov 15, 2024",
        topic: "agri",
        readTime: "5 min",
        summary_5yo: {
            en: "Imagine plants are like Lego sets. Scientists found a special pair of scissors called CRISPR that can take out a Lego piece that makes the plant get sick easily, and put in a new piece that makes it strong! This helps farmers grow more food without using yucky sprays.",
            es: "Imagina que las plantas son como sets de Lego. Los científicos encontraron unas tijeras especiales llamadas CRISPR que pueden quitar una pieza de Lego que hace que la planta se enferme, ¡y poner una nueva que la hace fuerte! Esto ayuda a los granjeros a cultivar más comida sin usar sprays feos.",
            tr: "Bitkilerin Lego setleri gibi olduğunu hayal et. Bilim insanları, bitkinin kolayca hastalanmasına neden olan bir Lego parçasını çıkarıp yerine onu güçlü yapan yeni bir parça koyabilen CRISPR adında özel bir makas buldular! Bu, çiftçilerin kötü spreyler kullanmadan daha fazla yiyecek yetiştirmesine yardımcı olur."
        },
        summary_entrepreneur: {
            en: "CRISPR-Cas9 technology is reaching maturity for agricultural applications, offering a scalable solution to crop resilience. Key opportunity: developing proprietary seed variants that require 40% less pesticide, directly impacting the $60B global crop protection market. Regulatory hurdles are lowering in key markets.",
            es: "La tecnología CRISPR-Cas9 está madurando para aplicaciones agrícolas, ofreciendo una solución escalable para la resiliencia de cultivos. Oportunidad clave: desarrollar variantes de semillas propietarias que requieren 40% menos pesticidas, impactando el mercado global de protección de cultivos de $60B.",
            tr: "CRISPR-Cas9 teknolojisi tarımsal uygulamalar için olgunluğa ulaşıyor ve mahsul dayanıklılığına ölçeklenebilir bir çözüm sunuyor. Temel fırsat: %40 daha az pestisit gerektiren tescilli tohum varyantları geliştirmek, 60 milyar dolarlık küresel mahsul koruma pazarını doğrudan etkiliyor. Kilit pazarlarda düzenleyici engeller azalıyor."
        },
        action_items: [
            {
                en: "Investigate startups focusing on CRISPR-modified drought-resistant crops.",
                es: "Investigar startups enfocadas en cultivos resistentes a la sequía modificados con CRISPR.",
                tr: "CRISPR ile değiştirilmiş kuraklığa dayanıklı mahsullere odaklanan girişimleri araştırın."
            },
            {
                en: "Monitor EU regulatory changes regarding gene-edited vs. GMO classification.",
                es: "Monitorear cambios regulatorios en la UE sobre la clasificación de edición genética vs. OGM.",
                tr: "Gen düzenlenmiş ve GDO sınıflandırmasıyla ilgili AB düzenleyici değişikliklerini izleyin."
            },
            {
                en: "Look for supply chain partnerships with seed distributors.",
                es: "Buscar alianzas de cadena de suministro con distribuidores de semillas.",
                tr: "Tohum dağıtıcılarıyla tedarik zinciri ortaklıkları arayın."
            }
        ]
    },
    {
        id: "2",
        title: {
            en: "Quantum Entanglement Networking: The Future of Secure Comms",
            es: "Redes de Entrelazamiento Cuántico: El Futuro de las Comunicaciones Seguras",
            tr: "Kuantum Dolanıklık Ağları: Güvenli İletişimin Geleceği"
        },
        journal: "Science",
        date: "Nov 20, 2024",
        topic: "quantum",
        readTime: "7 min",
        summary_5yo: {
            en: "Quantum entanglement is like having two magic dice. If you roll a 6 on one, the other one shows a 6 too, instantly, even if it's on the moon! Scientists are using this to send secret messages that no bad guys can ever peek at.",
            es: "El entrelazamiento cuántico es como tener dos dados mágicos. Si sacas un 6 en uno, el otro muestra un 6 también, ¡al instante, aunque esté en la luna! Los científicos usan esto para enviar mensajes secretos que los malos nunca pueden ver.",
            tr: "Kuantum dolanıklığı iki sihirli zara sahip olmak gibidir. Birinde 6 atarsan, diğeri de anında 6 gösterir, ayda olsa bile! Bilim insanları bunu, kötü adamların asla göremeyeceği gizli mesajlar göndermek için kullanıyor."
        },
        summary_entrepreneur: {
            en: "Quantum networking has achieved a new stability milestone, making unhackable communication networks theoretically viable for enterprise use within 5-7 years. Early adopters will be in fintech and defense. Hardware infrastructure for quantum repeaters is the immediate investment frontier.",
            es: "Las redes cuánticas han alcanzado un hito de estabilidad, haciendo viables las redes de comunicación inhackeables para uso empresarial en 5-7 años. Los primeros adoptantes estarán en fintech y defensa. La infraestructura de hardware es la frontera de inversión inmediata.",
            tr: "Kuantum ağları yeni bir kararlılık kilometre taşına ulaştı ve hacklenemez iletişim ağlarını 5-7 yıl içinde kurumsal kullanım için teorik olarak uygulanabilir hale getirdi. İlk benimseyenler fintech ve savunma alanında olacak. Kuantum tekrarlayıcılar için donanım altyapısı acil yatırım sınırıdır."
        },
        action_items: [
            {
                en: "Assess current cybersecurity infrastructure for post-quantum readiness.",
                es: "Evaluar la infraestructura actual de ciberseguridad para la preparación post-cuántica.",
                tr: "Mevcut siber güvenlik altyapısını kuantum sonrası hazırlık açısından değerlendirin."
            },
            {
                en: "Explore partnerships with quantum hardware providers for pilot secure networks.",
                es: "Explorar alianzas con proveedores de hardware cuántico para redes piloto seguras.",
                tr: "Pilot güvenli ağlar için kuantum donanım sağlayıcılarıyla ortaklıkları araştırın."
            },
            {
                en: "Watch for government grants in quantum communication infrastructure.",
                es: "Buscar subvenciones gubernamentales en infraestructura de comunicación cuántica.",
                tr: "Kuantum iletişim altyapısındaki devlet hibelerini izleyin."
            }
        ]
    },
    {
        id: "3",
        title: {
            en: "Neuroplasticity and Adult Learning: New Mechanisms",
            es: "Neuroplasticidad y Aprendizaje Adulto: Nuevos Mecanismos",
            tr: "Nöroplastisite ve Yetişkin Öğrenimi: Yeni Mekanizmalar"
        },
        journal: "Journal of Neuroscience",
        date: "Nov 10, 2024",
        topic: "neuro",
        readTime: "4 min",
        summary_5yo: {
            en: "Your brain is like a forest. When you learn something new, you make a new path. This study shows that even when you are a grown-up, you can make wide, strong paths just as fast as kids if you practice in a special way!",
            es: "Tu cerebro es como un bosque. Cuando aprendes algo nuevo, haces un nuevo camino. ¡Este estudio muestra que incluso cuando eres adulto, puedes hacer caminos anchos y fuertes tan rápido como los niños si practicas de una manera especial!",
            tr: "Beynin bir orman gibidir. Yeni bir şey öğrendiğinde yeni bir yol açarsın. Bu çalışma, yetişkin olduğunda bile, özel bir şekilde pratik yaparsan çocuklar kadar hızlı geniş ve güçlü yollar yapabileceğini gösteriyor!"
        },
        summary_entrepreneur: {
            en: "Adult neuroplasticity is more robust than previously thought, driven by specific high-intensity learning intervals. This validates the 'bootcamp' model for corporate upskilling. There is a market gap for ed-tech platforms that utilize these specific timing protocols to accelerate employee training.",
            es: "La neuroplasticidad adulta es más robusta de lo pensado, impulsada por intervalos de aprendizaje de alta intensidad. Esto valida el modelo 'bootcamp' para capacitación corporativa. Hay un hueco en el mercado para plataformas ed-tech que utilicen estos protocolos.",
            tr: "Yetişkin nöroplastisitesi, belirli yüksek yoğunluklu öğrenme aralıklarıyla yönlendirilen, önceden düşünülenden daha sağlamdır. Bu, kurumsal beceri geliştirme için 'bootcamp' modelini doğrular. Çalışan eğitimini hızlandırmak için bu özel zamanlama protokollerini kullanan eğitim teknolojisi platformları için bir pazar boşluğu vardır."
        },
        action_items: [
            {
                en: "Revise internal training programs to use spaced repetition and high-intensity intervals.",
                es: "Revisar programas internos de capacitación para usar repetición espaciada e intervalos de alta intensidad.",
                tr: "Aralıklı tekrar ve yüksek yoğunluklu aralıklar kullanmak için dahili eğitim programlarını revize edin."
            },
            {
                en: "Invest in or develop L&D platforms that track 'cognitive load' metrics.",
                es: "Invertir o desarrollar plataformas de L&D que rastreen métricas de 'carga cognitiva'.",
                tr: "'Bilişsel yük' metriklerini izleyen L&D platformlarına yatırım yapın veya geliştirin."
            },
            {
                en: "Pitch 'rapid upskilling' as a core competitive advantage.",
                es: "Presentar el 'upskilling rápido' como una ventaja competitiva central.",
                tr: "'Hızlı beceri kazanımını' temel bir rekabet avantajı olarak sunun."
            }
        ]
    }
];
