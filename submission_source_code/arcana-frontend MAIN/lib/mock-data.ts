
export interface Submission {
    id: string;
    source: string;
    stakeholderType: string;
    text: string; // Enhanced/AI-processed comment
    originalSubmission: string; // Original raw submission text
    summary: string; // AI-generated summary
    sentiment: 'positive' | 'negative' | 'neutral';
    riskRate: 'low' | 'medium' | 'high' | 'critical';
    status: 'complete' | 'flagged' | 'pending';
    clusterId: string;
    timestamp: string;
    impactScore: number;
    tags: string[];
    language: 'en' | 'hi';
}

export const CLUSTERS = {
    timeline: "Compliance Timeline Concerns",
    penalties: "Penalty Structure Objections",
    directors: "Director Liability Concerns",
    reporting: "Reporting Requirements",
    consumer: "Consumer Protection Provisions",
    digital: "Digital Compliance",
    appeals: "Appeals Process"
};

const STAKEHOLDERS = [
    "Gig Workers Union", "Platform Alliance", "Labor Ministry", "Independent Economist",
    "Civil Society NGO", "Legal Expert Group", "Small Business Association",
    "Federation of Indian Industry", "Consumer Rights Forum", "Rural Workers Collective"
];

// English text templates
const TEXT_TEMPLATES_EN = {
    negative: {
        enhanced: [
            "This creates an impossible burden for small operators.",
            "The timeline is unrealistic and will lead to mass non-compliance.",
            "Draconian penalties will stifle innovation completely.",
            "This violates fundamental rights of workers.",
            "We are concerned about the implementation costs.",
            "Clarification needed on section 14(2).",
            "Reporting frequency is too high.",
            "Ambiguity in definitions remains a problem."
        ],
        original: [
            "To the Secretary, MCA: We strongly object to the proposed 90-day timeline. Our members have expressed that compliance within this period is fundamentally impossible for enterprises with complex structures.",
            "Dear Sir/Madam, We write with grave concern regarding the implementation provisions. The proposed penalties are disproportionate and will effectively shut down small businesses across the country.",
            "Subject: Objection to Draft Bill - The reporting requirements under Section 8 are excessive and will create unnecessary administrative burden without meaningful compliance benefits.",
            "Respected Authority, We hereby submit our concerns regarding the Director Liability framework which places unreasonable personal liability on board members."
        ],
        summary: [
            "Major concerns raised about implementation timeline being too short for large enterprises.",
            "Strong objection to penalty structure; risk of business closures highlighted.",
            "Reporting requirements deemed excessive and administratively burdensome.",
            "Director liability provisions criticized as placing unreasonable personal risk."
        ]
    },
    neutral: {
        enhanced: [
            "The intent is good but execution details are missing.",
            "We suggest a phased approach.",
            "Requires further consultation with affected parties.",
            "Standard procedure aligned with global norms."
        ],
        original: [
            "To the Ministry: We appreciate the intent behind the proposed legislation but note that certain implementation details require further clarification before we can provide full support.",
            "Dear Secretary, Our association suggests a phased implementation approach to allow businesses of different sizes to adapt at appropriate timelines.",
            "Subject: Feedback on Draft - We recommend additional stakeholder consultations before finalizing the provisions related to consumer protection.",
            "Respected Sir, The proposed framework appears to be aligned with international best practices. We suggest minor modifications for Indian context."
        ],
        summary: [
            "Supportive of intent but requests clarification on implementation details.",
            "Recommends phased approach for different business sizes.",
            "Suggests additional stakeholder consultation before finalization.",
            "Notes alignment with global standards; suggests minor localization."
        ]
    },
    positive: {
        enhanced: [
            "A welcome step for worker reform.",
            "We support the digital-first approach.",
            "Updates to the consumer protection framework are long overdue.",
            "Balances growth with equity effectively."
        ],
        original: [
            "To the Hon'ble Ministry: We wholeheartedly welcome this progressive legislation that finally addresses the long-pending concerns of gig workers and informal sector employees.",
            "Dear Sir/Madam, Our organization fully supports the digital compliance initiative which will bring transparency and efficiency to the compliance process.",
            "Subject: Support for Draft Bill - The consumer protection provisions are comprehensive and will significantly enhance consumer rights in the digital economy.",
            "Respected Authority, We commend the balanced approach that promotes economic growth while ensuring equitable treatment of all stakeholders."
        ],
        summary: [
            "Strong support for worker welfare provisions; considers it a progressive step.",
            "Endorses digital-first compliance approach for transparency benefits.",
            "Welcomes comprehensive consumer protection framework.",
            "Appreciates balanced approach between growth and equity."
        ]
    }
};

// Hindi text templates
const TEXT_TEMPLATES_HI = {
    negative: {
        enhanced: [
            "यह छोटे व्यापारियों पर असंभव बोझ डालता है।",
            "समयसीमा अवास्तविक है और बड़े पैमाने पर गैर-अनुपालन की ओर ले जाएगी।",
            "कठोर दंड पूरी तरह से नवाचार को दबा देंगे।",
            "यह श्रमिकों के मौलिक अधिकारों का उल्लंघन करता है।",
            "हम कार्यान्वयन लागत को लेकर चिंतित हैं।",
            "धारा 14(2) पर स्पष्टीकरण की आवश्यकता है।",
            "रिपोर्टिंग की आवृत्ति बहुत अधिक है।",
            "परिभाषाओं में अस्पष्टता एक समस्या बनी हुई है।"
        ],
        original: [
            "सचिव महोदय, हम प्रस्तावित 90 दिन की समयसीमा पर कड़ी आपत्ति जताते हैं। हमारे सदस्यों ने व्यक्त किया है कि जटिल संरचना वाले उद्यमों के लिए इस अवधि में अनुपालन मूल रूप से असंभव है।",
            "महोदय/महोदया, हम कार्यान्वयन प्रावधानों के संबंध में गंभीर चिंता के साथ लिख रहे हैं। प्रस्तावित दंड अनुपातहीन हैं और देश भर में छोटे व्यवसायों को प्रभावी रूप से बंद कर देंगे।",
            "विषय: मसौदा विधेयक पर आपत्ति - धारा 8 के तहत रिपोर्टिंग आवश्यकताएं अत्यधिक हैं और बिना सार्थक अनुपालन लाभों के अनावश्यक प्रशासनिक बोझ पैदा करेंगी।",
            "माननीय प्राधिकारी, हम निदेशक दायित्व ढांचे के संबंध में अपनी चिंताएं प्रस्तुत करते हैं जो बोर्ड सदस्यों पर अनुचित व्यक्तिगत दायित्व डालता है।"
        ],
        summary: [
            "बड़े उद्यमों के लिए कार्यान्वयन समयसीमा बहुत कम होने को लेकर प्रमुख चिंताएं।",
            "दंड संरचना पर कड़ी आपत्ति; व्यापार बंद होने का जोखिम उजागर।",
            "रिपोर्टिंग आवश्यकताओं को अत्यधिक और प्रशासनिक रूप से बोझिल माना गया।",
            "निदेशक दायित्व प्रावधानों की अनुचित व्यक्तिगत जोखिम डालने के लिए आलोचना।"
        ]
    },
    neutral: {
        enhanced: [
            "इरादा अच्छा है लेकिन निष्पादन विवरण गायब हैं।",
            "हम चरणबद्ध दृष्टिकोण का सुझाव देते हैं।",
            "प्रभावित पक्षों के साथ आगे परामर्श की आवश्यकता है।",
            "वैश्विक मानदंडों के अनुरूप मानक प्रक्रिया।"
        ],
        original: [
            "मंत्रालय को: हम प्रस्तावित कानून के पीछे के इरादे की सराहना करते हैं लेकिन ध्यान दें कि पूर्ण समर्थन प्रदान करने से पहले कुछ कार्यान्वयन विवरणों को और स्पष्टीकरण की आवश्यकता है।",
            "प्रिय सचिव, हमारा संघ विभिन्न आकारों के व्यवसायों को उचित समयसीमा पर अनुकूलित करने की अनुमति देने के लिए चरणबद्ध कार्यान्वयन दृष्टिकोण का सुझाव देता है।",
            "विषय: मसौदे पर प्रतिक्रिया - हम उपभोक्ता संरक्षण से संबंधित प्रावधानों को अंतिम रूप देने से पहले अतिरिक्त हितधारक परामर्श की सिफारिश करते हैं।",
            "माननीय महोदय, प्रस्तावित ढांचा अंतरराष्ट्रीय सर्वोत्तम प्रथाओं के अनुरूप प्रतीत होता है। हम भारतीय संदर्भ के लिए मामूली संशोधनों का सुझाव देते हैं।"
        ],
        summary: [
            "इरादे का समर्थन लेकिन कार्यान्वयन विवरण पर स्पष्टीकरण का अनुरोध।",
            "विभिन्न व्यवसाय आकारों के लिए चरणबद्ध दृष्टिकोण की सिफारिश।",
            "अंतिम रूप देने से पहले अतिरिक्त हितधारक परामर्श का सुझाव।",
            "वैश्विक मानकों के साथ संरेखण नोट; मामूली स्थानीयकरण का सुझाव।"
        ]
    },
    positive: {
        enhanced: [
            "श्रमिक सुधार के लिए एक स्वागत योग्य कदम।",
            "हम डिजिटल-प्रथम दृष्टिकोण का समर्थन करते हैं।",
            "उपभोक्ता संरक्षण ढांचे में अपडेट बहुत पहले से अपेक्षित थे।",
            "विकास और समानता को प्रभावी ढंग से संतुलित करता है।"
        ],
        original: [
            "माननीय मंत्रालय को: हम इस प्रगतिशील कानून का पूरे दिल से स्वागत करते हैं जो अंततः गिग वर्कर्स और अनौपचारिक क्षेत्र के कर्मचारियों की लंबे समय से लंबित चिंताओं को संबोधित करता है।",
            "महोदय/महोदया, हमारा संगठन डिजिटल अनुपालन पहल का पूर्ण समर्थन करता है जो अनुपालन प्रक्रिया में पारदर्शिता और दक्षता लाएगी।",
            "विषय: मसौदा विधेयक के लिए समर्थन - उपभोक्ता संरक्षण प्रावधान व्यापक हैं और डिजिटल अर्थव्यवस्था में उपभोक्ता अधिकारों को महत्वपूर्ण रूप से बढ़ाएंगे।",
            "माननीय प्राधिकारी, हम उस संतुलित दृष्टिकोण की सराहना करते हैं जो सभी हितधारकों के साथ न्यायसंगत व्यवहार सुनिश्चित करते हुए आर्थिक विकास को बढ़ावा देता है।"
        ],
        summary: [
            "श्रमिक कल्याण प्रावधानों के लिए मजबूत समर्थन; इसे प्रगतिशील कदम मानता है।",
            "पारदर्शिता लाभों के लिए डिजिटल-प्रथम अनुपालन दृष्टिकोण का समर्थन।",
            "व्यापक उपभोक्ता संरक्षण ढांचे का स्वागत।",
            "विकास और समानता के बीच संतुलित दृष्टिकोण की सराहना।"
        ]
    }
};

// Deterministic random for consistent SSR
let seed = 1234;
function random() {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
}

function getRiskRate(sentiment: Submission['sentiment'], impactScore: number): Submission['riskRate'] {
    if (impactScore > 90) return 'critical';
    if (impactScore > 70 && sentiment === 'negative') return 'high';
    if (impactScore > 50) return 'medium';
    return 'low';
}

export function generateSubmissions(count: number = 500): Submission[] {
    const submissions: Submission[] = [];
    const clusterKeys = Object.keys(CLUSTERS);

    for (let i = 0; i < count; i++) {
        const sentimentRand = random();
        let sentiment: Submission['sentiment'];
        if (sentimentRand < 0.4) sentiment = 'negative';
        else if (sentimentRand < 0.7) sentiment = 'positive';
        else sentiment = 'neutral';

        const statusRand = random();
        let status: Submission['status'];
        if (statusRand < 0.6) status = 'complete';
        else if (statusRand < 0.8) status = 'flagged';
        else status = 'pending';

        // Randomly choose language (50% Hindi, 50% English)
        const language: 'en' | 'hi' = random() > 0.5 ? 'hi' : 'en';
        const templates = language === 'hi' ? TEXT_TEMPLATES_HI : TEXT_TEMPLATES_EN;

        const clusterId = clusterKeys[Math.floor(random() * clusterKeys.length)];
        const stakeholder = STAKEHOLDERS[Math.floor(random() * STAKEHOLDERS.length)];
        const impactScore = Math.floor(random() * 100);

        // Generate text content
        const sentimentTemplates = templates[sentiment];
        const enhancedIdx = Math.floor(random() * sentimentTemplates.enhanced.length);
        const originalIdx = Math.floor(random() * sentimentTemplates.original.length);
        const summaryIdx = Math.floor(random() * sentimentTemplates.summary.length);

        const clusterName = CLUSTERS[clusterId as keyof typeof CLUSTERS];
        const text = `${sentimentTemplates.enhanced[enhancedIdx]} ${language === 'en' ? 'Specifically regarding' : 'विशेष रूप से संबंधित'} ${clusterName}.`;

        submissions.push({
            id: `SUB-${10000 + i}`,
            source: random() > 0.5 ? "Web Portal" : "Email",
            stakeholderType: stakeholder,
            text,
            originalSubmission: sentimentTemplates.original[originalIdx],
            summary: sentimentTemplates.summary[summaryIdx],
            sentiment,
            riskRate: getRiskRate(sentiment, impactScore),
            status,
            clusterId,
            timestamp: new Date(2025, 11, 1 + Math.floor(random() * 8)).toISOString(),
            impactScore,
            tags: [clusterId, sentiment, status, language],
            language
        });
    }
    return submissions;
}

export const ALL_SUBMISSIONS = generateSubmissions(500);

// ============================================
// Dataset-driven comments (from arcana_5k_dataset.json)
// ============================================

import datasetJson from "@/data/arcana_5k_dataset.json";

interface DatasetComment {
    comment_id: string;
    policy_id: string;
    policy_name: string;
    region: string;
    year: number;
    section_reference: string;
    comment_text: string;
    stakeholder_type: string;
    sentiment: "positive" | "negative" | "neutral";
    rage_level: "low" | "medium" | "high" | "critical";
    rage_phrases: string[];
    risk_score: number;
    aspect: string;
    language: string;
    submitted_at: string;
    word_count: number;
    synthetic: boolean;
}

const datasetComments: DatasetComment[] = datasetJson as DatasetComment[];

/**
 * Convert dataset comments to Submission format for dashboard compatibility
 */
export function getDatasetSubmissions(limit: number = 500): Submission[] {
    const aspectToCluster: Record<string, string> = {
        "Compliance Timeline": "timeline",
        "Penalty Provisions": "penalties",
        "Director Liability": "directors",
        "Reporting Requirements": "reporting",
        "Consumer Protection": "consumer",
        "Digital Infrastructure": "digital",
        "Data Privacy": "digital",
        "Appeals Process": "appeals",
        "Exemptions": "reporting",
        "Implementation": "timeline",
        "Enforcement": "penalties",
        "Grievance Redressal": "consumer",
        "Transparency": "reporting",
    };

    return datasetComments.slice(0, limit).map((c, i) => ({
        id: c.comment_id,
        source: c.language === "en" ? "Web Portal" : "Email",
        stakeholderType: c.stakeholder_type,
        text: c.comment_text,
        originalSubmission: c.comment_text, // Same as text for dataset
        summary: `${c.stakeholder_type} comment on ${c.aspect} - ${c.sentiment} sentiment, ${c.rage_level} risk.`,
        sentiment: c.sentiment,
        riskRate: c.rage_level,
        status: c.rage_level === "critical" ? "flagged" : c.rage_level === "high" ? "pending" : "complete",
        clusterId: aspectToCluster[c.aspect] || "timeline",
        timestamp: c.submitted_at,
        impactScore: c.risk_score,
        tags: [c.aspect, c.sentiment, c.rage_level, c.language, c.region],
        language: c.language as "en" | "hi",
    }));
}

/**
 * Get all dataset comments (raw format)
 */
export function getRawDatasetComments(): DatasetComment[] {
    return datasetComments;
}

/**
 * Get dataset stats
 */
export function getDatasetStats() {
    const sentiments = { positive: 0, negative: 0, neutral: 0 };
    const rageLevels = { low: 0, medium: 0, high: 0, critical: 0 };
    const languages: Record<string, number> = {};

    for (const c of datasetComments) {
        sentiments[c.sentiment]++;
        rageLevels[c.rage_level]++;
        languages[c.language] = (languages[c.language] || 0) + 1;
    }

    return {
        total: datasetComments.length,
        sentiments,
        rageLevels,
        languages,
    };
}
