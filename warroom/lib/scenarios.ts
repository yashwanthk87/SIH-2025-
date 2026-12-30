// Scenario definitions for ANTIGRAVITY simulation

import { interpolate, easing, type Keyframe } from './interpolation';

export type StakeholderType = 'PM' | 'FM' | 'HM' | 'Farmers' | 'Workers' | 'Tech' | 'Youth';
export type EventType = 'debate' | 'comment' | 'metric_shift' | 'stakeholder_flip' | 'wordcloud_update' | 'final';
export type SentimentType = 'positive' | 'negative' | 'neutral';

export interface ScenarioEvent {
    time: number; // 0-100 percentage
    type: EventType;
    stakeholder?: StakeholderType;
    message?: string;
    text?: string;
    sentiment?: SentimentType;
    rage?: number;
    metric?: string;
    from?: number;
    to?: number;
    words?: string[];
    position?: 'support' | 'oppose';
    outcome?: string;
}

export interface MetricCurve {
    keyframes: Keyframe[];
    easing: keyof typeof easing;
}

export interface Scenario {
    id: string;
    name: string;
    description: string;
    duration: number; // seconds
    metrics: {
        consensus: MetricCurve;
        avgRage: MetricCurve;
        criticalPercent: MetricCurve;
        femaleVoices: MetricCurve;
        ruralPercent: MetricCurve;
        econmlWin: MetricCurve;
        commentsPerMin: MetricCurve;
    };
    events: ScenarioEvent[];
}

// ============================================================================
// SCENARIO 1: Agriculture Subsidy Reform
// ============================================================================

export const agricultureScenario: Scenario = {
    id: 'agriculture',
    name: 'Agriculture Subsidy Reform Act 2026',
    description: 'Direct cash transfer vs equipment subsidy debate',
    duration: 120, // 2 minutes

    metrics: {
        consensus: {
            keyframes: [
                { time: 0, value: 32 },
                { time: 15, value: 35 },
                { time: 30, value: 42 },
                { time: 50, value: 58 },
                { time: 70, value: 68 },
                { time: 90, value: 76 },
                { time: 100, value: 78 }
            ],
            easing: 'sigmoid'
        },
        avgRage: {
            keyframes: [
                { time: 0, value: 87 },
                { time: 20, value: 85 },
                { time: 40, value: 72 },
                { time: 60, value: 58 },
                { time: 80, value: 42 },
                { time: 100, value: 35 }
            ],
            easing: 'easeOut'
        },
        criticalPercent: {
            keyframes: [
                { time: 0, value: 89 },
                { time: 30, value: 82 },
                { time: 60, value: 68 },
                { time: 100, value: 42 }
            ],
            easing: 'easeOut'
        },
        femaleVoices: {
            keyframes: [
                { time: 0, value: 38 },
                { time: 50, value: 41 },
                { time: 100, value: 44 }
            ],
            easing: 'linear'
        },
        ruralPercent: {
            keyframes: [
                { time: 0, value: 63 },
                { time: 50, value: 65 },
                { time: 100, value: 67 }
            ],
            easing: 'linear'
        },
        econmlWin: {
            keyframes: [
                { time: 0, value: 72 },
                { time: 20, value: 79 },
                { time: 40, value: 84 },
                { time: 100, value: 88 }
            ],
            easing: 'easeIn'
        },
        commentsPerMin: {
            keyframes: [
                { time: 0, value: 25 },
                { time: 20, value: 48 },
                { time: 50, value: 62 },
                { time: 70, value: 52 },
                { time: 100, value: 28 }
            ],
            easing: 'bell'
        }
    },

    events: [
        // Opening Phase (0-15%)
        {
            time: 2, type: 'debate', stakeholder: 'PM',
            message: 'We propose direct cash transfer replacing equipment subsidies for transparency'
        },
        {
            time: 5, type: 'comment',
            text: 'equipment subsidy worked for my village',
            sentiment: 'negative', rage: 85
        },
        {
            time: 8, type: 'debate', stakeholder: 'Farmers',
            message: 'Cash won\'t help if equipment dealers raise prices unchecked'
        },
        {
            time: 12, type: 'comment',
            text: 'no farmer protection in this bill',
            sentiment: 'negative', rage: 88
        },

        // Data Presentation Phase (15-35%)
        {
            time: 18, type: 'debate', stakeholder: 'FM',
            message: 'EconML analysis shows 84% win probability with direct transfers'
        },
        {
            time: 22, type: 'wordcloud_update',
            words: ['transparency', 'direct', 'cash', 'monitoring']
        },
        {
            time: 25, type: 'comment',
            text: 'show us the economic model data',
            sentiment: 'neutral', rage: 72
        },
        {
            time: 30, type: 'debate', stakeholder: 'Tech',
            message: 'Digital payment infrastructure is ready nationwide'
        },

        // Debate Phase (35-65%)
        {
            time: 38, type: 'debate', stakeholder: 'Farmers',
            message: 'What about market regulation? Dealers will exploit this'
        },
        {
            time: 42, type: 'comment',
            text: 'need price monitoring clause',
            sentiment: 'neutral', rage: 65
        },
        {
            time: 48, type: 'debate', stakeholder: 'HM',
            message: 'States are concerned about implementation timeline'
        },
        { time: 52, type: 'stakeholder_flip', stakeholder: 'Workers', position: 'support' },
        {
            time: 55, type: 'comment',
            text: 'if we add price caps this could work',
            sentiment: 'positive', rage: 52
        },
        {
            time: 60, type: 'debate', stakeholder: 'Youth',
            message: 'Digital literacy programs needed for rural farmers'
        },

        // Consensus Building Phase (65-100%)
        {
            time: 68, type: 'debate', stakeholder: 'PM',
            message: 'Agreed. We\'ll add mandatory price monitoring and caps clause'
        },
        {
            time: 72, type: 'wordcloud_update',
            words: ['compromise', 'monitoring', 'caps', 'support']
        },
        { time: 75, type: 'stakeholder_flip', stakeholder: 'Farmers', position: 'support' },
        {
            time: 78, type: 'comment',
            text: 'with safeguards this protects farmers',
            sentiment: 'positive', rage: 38
        },
        {
            time: 82, type: 'debate', stakeholder: 'FM',
            message: 'Finance Ministry commits to quarterly price audits'
        },
        {
            time: 88, type: 'comment',
            text: 'finally a balanced approach',
            sentiment: 'positive', rage: 28
        },
        {
            time: 92, type: 'debate', stakeholder: 'Farmers',
            message: 'We can support this with the amendments'
        },
        { time: 100, type: 'final', outcome: 'APPROVED - 78% CONSENSUS' }
    ]
};

// ============================================================================
// SCENARIO 2: Healthcare Equipment Mandate
// ============================================================================

export const healthcareScenario: Scenario = {
    id: 'healthcare',
    name: 'Healthcare Equipment Mandate 2026',
    description: 'No equipment = no license policy debate',
    duration: 150, // 2.5 minutes

    metrics: {
        consensus: {
            keyframes: [
                { time: 0, value: 68 },
                { time: 20, value: 58 },
                { time: 40, value: 52 },
                { time: 60, value: 58 },
                { time: 80, value: 63 },
                { time: 100, value: 67 }
            ],
            easing: 'sigmoid'
        },
        avgRage: {
            keyframes: [
                { time: 0, value: 42 },
                { time: 30, value: 68 },
                { time: 60, value: 58 },
                { time: 100, value: 45 }
            ],
            easing: 'easeInOut'
        },
        criticalPercent: {
            keyframes: [
                { time: 0, value: 52 },
                { time: 30, value: 72 },
                { time: 70, value: 58 },
                { time: 100, value: 48 }
            ],
            easing: 'easeInOut'
        },
        femaleVoices: {
            keyframes: [
                { time: 0, value: 52 },
                { time: 100, value: 56 }
            ],
            easing: 'linear'
        },
        ruralPercent: {
            keyframes: [
                { time: 0, value: 48 },
                { time: 100, value: 51 }
            ],
            easing: 'linear'
        },
        econmlWin: {
            keyframes: [
                { time: 0, value: 76 },
                { time: 50, value: 68 },
                { time: 100, value: 72 }
            ],
            easing: 'easeInOut'
        },
        commentsPerMin: {
            keyframes: [
                { time: 0, value: 38 },
                { time: 30, value: 58 },
                { time: 50, value: 48 },
                { time: 100, value: 32 }
            ],
            easing: 'bell'
        }
    },

    events: [
        {
            time: 3, type: 'debate', stakeholder: 'HM',
            message: 'No equipment means immediate license suspension until compliance'
        },
        {
            time: 8, type: 'comment',
            text: 'health centers need basic equipment minimum',
            sentiment: 'positive', rage: 38
        },
        {
            time: 15, type: 'debate', stakeholder: 'Workers',
            message: 'Strongly support this. Patient safety is paramount'
        },
        {
            time: 22, type: 'comment',
            text: 'what about rural areas with supply issues',
            sentiment: 'negative', rage: 65
        },
        {
            time: 28, type: 'debate', stakeholder: 'FM',
            message: 'State governments concerned about enforcement logistics'
        },
        {
            time: 35, type: 'debate', stakeholder: 'Tech',
            message: 'We can provide subsidized equipment packages'
        },
        {
            time: 42, type: 'wordcloud_update',
            words: ['equipment', 'safety', 'enforcement', 'rural']
        },
        {
            time: 50, type: 'debate', stakeholder: 'PM',
            message: 'Proposal: 6-month grace period with government assistance'
        },
        { time: 58, type: 'stakeholder_flip', stakeholder: 'Farmers', position: 'support' },
        {
            time: 65, type: 'comment',
            text: 'grace period helps rural implementation',
            sentiment: 'positive', rage: 42
        },
        {
            time: 72, type: 'debate', stakeholder: 'HM',
            message: 'Agreed. Equipment subsidy fund will support transition'
        },
        {
            time: 80, type: 'comment',
            text: 'this balances safety with practicality',
            sentiment: 'positive', rage: 35
        },
        {
            time: 88, type: 'debate', stakeholder: 'Workers',
            message: 'Critical infrastructure cannot wait. We support this timeline'
        },
        { time: 100, type: 'final', outcome: 'APPROVED - 67% CONSENSUS' }
    ]
};

// ============================================================================
// SCENARIO 3: Digital Education Infrastructure
// ============================================================================

export const educationScenario: Scenario = {
    id: 'education',
    name: 'Digital Education Infrastructure Act 2026',
    description: 'Mandatory broadband in rural schools',
    duration: 135, // 2.25 minutes

    metrics: {
        consensus: {
            keyframes: [
                { time: 0, value: 58 },
                { time: 25, value: 48 },
                { time: 50, value: 62 },
                { time: 75, value: 76 },
                { time: 100, value: 82 }
            ],
            easing: 'sigmoid'
        },
        avgRage: {
            keyframes: [
                { time: 0, value: 52 },
                { time: 30, value: 72 },
                { time: 60, value: 48 },
                { time: 100, value: 32 }
            ],
            easing: 'easeOut'
        },
        criticalPercent: {
            keyframes: [
                { time: 0, value: 58 },
                { time: 35, value: 78 },
                { time: 70, value: 52 },
                { time: 100, value: 38 }
            ],
            easing: 'easeInOut'
        },
        femaleVoices: {
            keyframes: [
                { time: 0, value: 44 },
                { time: 100, value: 48 }
            ],
            easing: 'linear'
        },
        ruralPercent: {
            keyframes: [
                { time: 0, value: 71 },
                { time: 100, value: 73 }
            ],
            easing: 'linear'
        },
        econmlWin: {
            keyframes: [
                { time: 0, value: 68 },
                { time: 50, value: 78 },
                { time: 100, value: 86 }
            ],
            easing: 'easeIn'
        },
        commentsPerMin: {
            keyframes: [
                { time: 0, value: 32 },
                { time: 35, value: 55 },
                { time: 65, value: 48 },
                { time: 100, value: 26 }
            ],
            easing: 'bell'
        }
    },

    events: [
        {
            time: 5, type: 'debate', stakeholder: 'Tech',
            message: 'India needs digital infrastructure in every school now'
        },
        {
            time: 10, type: 'comment',
            text: 'broadband connectivity is the future',
            sentiment: 'positive', rage: 42
        },
        {
            time: 18, type: 'debate', stakeholder: 'Farmers',
            message: 'Rural areas lack basic electricity. How will broadband work?'
        },
        {
            time: 25, type: 'comment',
            text: 'no power grid in my village school',
            sentiment: 'negative', rage: 78
        },
        {
            time: 32, type: 'debate', stakeholder: 'Youth',
            message: 'Students are being left behind without digital access'
        },
        {
            time: 40, type: 'debate', stakeholder: 'PM',
            message: 'Proposal: Phased rollout starting with pilot in 500 schools'
        },
        {
            time: 48, type: 'wordcloud_update',
            words: ['pilot', 'digital', 'rural', 'education', 'future']
        },
        {
            time: 55, type: 'comment',
            text: 'pilot program makes sense for testing',
            sentiment: 'positive', rage: 45
        },
        { time: 62, type: 'stakeholder_flip', stakeholder: 'Farmers', position: 'support' },
        {
            time: 68, type: 'debate', stakeholder: 'FM',
            message: 'Budget allocated for solar+broadband package in 5000 schools year 1'
        },
        {
            time: 75, type: 'comment',
            text: 'solar power solves electricity issue',
            sentiment: 'positive', rage: 35
        },
        {
            time: 82, type: 'debate', stakeholder: 'Tech',
            message: 'Industry commits to subsidized hardware and training'
        },
        {
            time: 88, type: 'comment',
            text: 'comprehensive solution with local support',
            sentiment: 'positive', rage: 28
        },
        {
            time: 94, type: 'debate', stakeholder: 'Youth',
            message: 'This will transform rural education. Strong support'
        },
        { time: 100, type: 'final', outcome: 'APPROVED - 82% CONSENSUS' }
    ]
};

// Export all scenarios
export const scenarios: Scenario[] = [
    agricultureScenario,
    healthcareScenario,
    educationScenario
];

export function getScenarioById(id: string): Scenario | undefined {
    return scenarios.find(s => s.id === id);
}
