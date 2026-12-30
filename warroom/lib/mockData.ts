// Mock data generator for ANTIGRAVITY war-room
export interface Comment {
    id: string;
    stakeholder: string;
    text: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    policy_id: number;
    timestamp: string;
    rage_score: number;
}

export interface MiniTileData {
    title: string;
    value: string | number;
    unit?: string;
    trend: 'up' | 'down' | 'stable';
    sparkline: number[];
    color: string;
}

export interface DebateState {
    round: number;
    total_rounds: number;
    consensus: number;
    transcript: Array<{
        stakeholder: string;
        message: string;
        timestamp: string;
    }>;
}

export interface PolicyHeatmapData {
    policy_id: number;
    intensity: number;
    comments_count: number;
    name: string;
}

const STAKEHOLDERS = ['PM', 'FM', 'HM', 'Farmers', 'Workers', 'Tech', 'Youth'];
const SENTIMENTS: Array<'positive' | 'negative' | 'neutral'> = ['positive', 'negative', 'neutral'];

const SAMPLE_PHRASES = [
    'no equipment at health centers',
    'ration card linkage broken',
    'farmer subsidies delayed',
    'digital infrastructure failing',
    'education quality declining',
    'employment opportunities scarce',
    'rural connectivity poor',
    'pension disbursement issues',
];

const DEBATE_MESSAGES = [
    'We need stronger enforcement mechanisms',
    'Economic impact assessment is critical',
    'Rural implementation will face challenges',
    'Technology readiness must be verified',
    'Stakeholder consultation is incomplete',
    'Funding allocation needs revision',
    'Timeline appears unrealistic',
];

// Generate random number in range
const random = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

// Generate sparkline data
export const generateSparkline = (length: number = 20): number[] => {
    const data: number[] = [];
    let value = random(40, 60);

    for (let i = 0; i < length; i++) {
        value += random(-5, 5);
        value = Math.max(0, Math.min(100, value));
        data.push(value);
    }

    return data;
};

// Generate random comment
export const generateComment = (): Comment => ({
    id: Math.random().toString(36).substr(2, 9),
    stakeholder: STAKEHOLDERS[random(0, STAKEHOLDERS.length - 1)],
    text: SAMPLE_PHRASES[random(0, SAMPLE_PHRASES.length - 1)],
    sentiment: SENTIMENTS[random(0, SENTIMENTS.length - 1)],
    policy_id: random(1, 108),
    timestamp: new Date().toISOString(),
    rage_score: random(50, 99),
});

// Generate mini-tiles data
export const generateMiniTilesData = (): MiniTileData[] => {
    const baseVoices = 12847 + random(-100, 100);

    return [
        {
            title: 'Total Voices',
            value: baseVoices.toLocaleString(),
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'cyan',
        },
        {
            title: 'Critical %',
            value: random(80, 95),
            unit: '%',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'red',
        },
        {
            title: 'Avg Rage',
            value: (random(850, 950) / 10).toFixed(1),
            trend: 'down',
            sparkline: generateSparkline(),
            color: 'orange',
        },
        {
            title: 'Top Clause',
            value: `C${random(1, 9)}${String.fromCharCode(65 + random(0, 3))}`,
            trend: 'stable',
            sparkline: generateSparkline(),
            color: 'yellow',
        },
        {
            title: 'Hottest Phrase',
            value: 'no equipment',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'magenta',
        },
        {
            title: 'Peak Hour',
            value: '02:14 AM',
            trend: 'stable',
            sparkline: generateSparkline(),
            color: 'cyan',
        },
        {
            title: 'Female Voices',
            value: random(38, 45),
            unit: '%',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'magenta',
        },
        {
            title: 'Rural %',
            value: random(60, 68),
            unit: '%',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'teal',
        },
        {
            title: 'EconML Win',
            value: random(82, 88),
            unit: '%',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'teal',
        },
        {
            title: 'Consensus',
            value: random(75, 85),
            unit: '%',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'teal',
        },
        {
            title: 'Comments/min',
            value: random(38, 48),
            unit: '/min',
            trend: 'stable',
            sparkline: generateSparkline(),
            color: 'cyan',
        },
        {
            title: 'Voices/hr',
            value: random(2700, 2900).toLocaleString(),
            unit: '/hr',
            trend: 'up',
            sparkline: generateSparkline(),
            color: 'cyan',
        },
    ];
};

// Generate debate state
export const generateDebateState = (): DebateState => {
    const transcript = [];
    for (let i = 0; i < 8; i++) {
        transcript.push({
            stakeholder: STAKEHOLDERS[random(0, STAKEHOLDERS.length - 1)],
            message: DEBATE_MESSAGES[random(0, DEBATE_MESSAGES.length - 1)],
            timestamp: new Date(Date.now() - random(0, 300000)).toISOString(),
        });
    }

    return {
        round: random(3, 7),
        total_rounds: 10,
        consensus: random(70, 85),
        transcript: transcript.sort((a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        ),
    };
};

// Generate policy heatmap data (108 policies)
export const generatePolicyHeatmap = (): PolicyHeatmapData[] => {
    const policies: PolicyHeatmapData[] = [];

    for (let i = 1; i <= 108; i++) {
        policies.push({
            policy_id: i,
            intensity: random(0, 100),
            comments_count: random(50, 500),
            name: `Policy ${i.toString().padStart(3, '0')}`,
        });
    }

    return policies;
};

// Generate word cloud data
export interface WordCloudData {
    words: Array<{ text: string; value: number; sentiment: 'positive' | 'negative' | 'neutral' }>;
    summary: string[];
}

export const generateWordCloud = (): WordCloudData => {
    const words = [
        { text: 'equipment', value: 147, sentiment: 'negative' as const },
        { text: 'health', value: 128, sentiment: 'neutral' as const },
        { text: 'subsidy', value: 112, sentiment: 'negative' as const },
        { text: 'infrastructure', value: 98, sentiment: 'negative' as const },
        { text: 'digital', value: 89, sentiment: 'neutral' as const },
        { text: 'farmer', value: 87, sentiment: 'neutral' as const },
        { text: 'delay', value: 76, sentiment: 'negative' as const },
        { text: 'quality', value: 72, sentiment: 'negative' as const },
        { text: 'employment', value: 68, sentiment: 'neutral' as const },
        { text: 'rural', value: 64, sentiment: 'neutral' as const },
        { text: 'pension', value: 58, sentiment: 'negative' as const },
        { text: 'connectivity', value: 54, sentiment: 'negative' as const },
        { text: 'allocation', value: 48, sentiment: 'neutral' as const },
        { text: 'implementation', value: 45, sentiment: 'neutral' as const },
        { text: 'funding', value: 42, sentiment: 'neutral' as const },
    ];

    const summaries = [
        '🔥 Health equipment shortage dominating 34% of critical feedback',
        '⚡ Farmer subsidy delays triggering 87% rage scores in rural clusters',
        '💡 Digital infrastructure concerns rising 24% hour-over-hour',
    ];

    return { words, summary: summaries };
};
