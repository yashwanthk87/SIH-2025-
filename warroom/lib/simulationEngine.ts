// Core simulation engine for ANTIGRAVITY war-room

import { interpolate, easing as easingFns } from './interpolation';
import type { Scenario, ScenarioEvent, StakeholderType, SentimentType } from './scenarios';
import type { Comment, MiniTileData, DebateState, PolicyHeatmapData } from './mockData';

export type SimulationStatus = 'idle' | 'playing' | 'paused' | 'finished';

export interface SimulationState {
    // Core state
    status: SimulationStatus;
    currentTime: number; // 0-100 percentage
    speed: number; // 1x, 2x, 5x, 10x
    scenario: Scenario;

    // Current metrics
    metrics: {
        totalVoices: number;
        consensus: number;
        avgRage: number;
        criticalPercent: number;
        femaleVoices: number;
        ruralPercent: number;
        econmlWin: number;
        commentsPerMin: number;
    };

    // UI data
    comments: Comment[];
    debateTranscript: Array<{
        stakeholder: string;
        message: string;
        timestamp: string;
    }>;
    wordCloudWords: string[];

    // Event tracking
    processedEventIds: Set<number>;
}

export class SimulationEngine {
    private state: SimulationState;
    private startTimestamp: number = 0;
    private lastTickTime: number = 0;
    private animationFrameId: number | null = null;
    private listeners: Set<(state: SimulationState) => void> = new Set();

    constructor(scenario: Scenario) {
        this.state = this.createInitialState(scenario);
    }

    private createInitialState(scenario: Scenario): SimulationState {
        return {
            status: 'idle',
            currentTime: 0,
            speed: 1,
            scenario,
            metrics: {
                totalVoices: 0,
                consensus: this.getMetricValue(scenario, 'consensus', 0),
                avgRage: this.getMetricValue(scenario, 'avgRage', 0),
                criticalPercent: this.getMetricValue(scenario, 'criticalPercent', 0),
                femaleVoices: this.getMetricValue(scenario, 'femaleVoices', 0),
                ruralPercent: this.getMetricValue(scenario, 'ruralPercent', 0),
                econmlWin: this.getMetricValue(scenario, 'econmlWin', 0),
                commentsPerMin: this.getMetricValue(scenario, 'commentsPerMin', 0),
            },
            comments: [],
            debateTranscript: [],
            wordCloudWords: [],
            processedEventIds: new Set(),
        };
    }

    private getMetricValue(scenario: Scenario, metric: keyof Scenario['metrics'], time: number): number {
        const metricDef = scenario.metrics[metric];
        return interpolate(time, metricDef.keyframes, easingFns[metricDef.easing]);
    }

    // Public API

    play(): void {
        if (this.state.status === 'playing') return;

        if (this.state.currentTime >= 100) {
            this.reset();
        }

        this.state.status = 'playing';
        this.startTimestamp = Date.now();
        this.lastTickTime = this.startTimestamp;
        this.tick();
        this.notifyListeners();
    }

    pause(): void {
        if (this.state.status !== 'playing') return;

        this.state.status = 'paused';
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        this.notifyListeners();
    }

    reset(): void {
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }

        this.state = this.createInitialState(this.state.scenario);
        this.notifyListeners();
    }

    setSpeed(speed: number): void {
        this.state.speed = speed;
        this.notifyListeners();
    }

    setScenario(scenario: Scenario): void {
        const wasPlaying = this.state.status === 'playing';
        this.reset();
        this.state.scenario = scenario;
        this.state = this.createInitialState(scenario);
        if (wasPlaying) {
            this.play();
        }
        this.notifyListeners();
    }

    seekTo(time: number): void {
        const wasPlaying = this.state.status === 'playing';
        this.pause();

        // Reset state and replay events up to target time
        const scenario = this.state.scenario;
        this.state = this.createInitialState(scenario);
        this.state.currentTime = Math.max(0, Math.min(100, time));

        // Process all events up to this time
        this.processEventsUpTo(this.state.currentTime);

        // Update metrics
        this.updateMetrics(this.state.currentTime);

        if (wasPlaying) {
            this.play();
        }

        this.notifyListeners();
    }

    subscribe(listener: (state: SimulationState) => void): () => void {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    getState(): SimulationState {
        return { ...this.state };
    }

    // Private simulation logic

    private tick = (): void => {
        if (this.state.status !== 'playing') return;

        const now = Date.now();
        const deltaMs = (now - this.lastTickTime) * this.state.speed;
        this.lastTickTime = now;

        // Convert ms to percentage progress
        const durationMs = this.state.scenario.duration * 1000;
        const deltaPercent = (deltaMs / durationMs) * 100;

        this.state.currentTime = Math.min(100, this.state.currentTime + deltaPercent);

        // Update metrics
        this.updateMetrics(this.state.currentTime);

        // Process events at current time
        this.processEventsAt(this.state.currentTime);

        // Check if finished
        if (this.state.currentTime >= 100) {
            this.state.status = 'finished';
            this.notifyListeners();
            return;
        }

        this.notifyListeners();
        this.animationFrameId = requestAnimationFrame(this.tick);
    };

    private updateMetrics(time: number): void {
        const scenario = this.state.scenario;

        this.state.metrics.consensus = this.getMetricValue(scenario, 'consensus', time);
        this.state.metrics.avgRage = this.getMetricValue(scenario, 'avgRage', time);
        this.state.metrics.criticalPercent = this.getMetricValue(scenario, 'criticalPercent', time);
        this.state.metrics.femaleVoices = this.getMetricValue(scenario, 'femaleVoices', time);
        this.state.metrics.ruralPercent = this.getMetricValue(scenario, 'ruralPercent', time);
        this.state.metrics.econmlWin = this.getMetricValue(scenario, 'econmlWin', time);
        this.state.metrics.commentsPerMin = this.getMetricValue(scenario, 'commentsPerMin', time);

        // Total voices increases over time
        this.state.metrics.totalVoices = Math.floor(12847 + (time / 100) * 547);
    }

    private processEventsAt(time: number): void {
        const events = this.state.scenario.events;

        events.forEach((event, index) => {
            if (this.state.processedEventIds.has(index)) return;
            if (event.time > time) return;

            this.processEvent(event);
            this.state.processedEventIds.add(index);
        });
    }

    private processEventsUpTo(time: number): void {
        const events = this.state.scenario.events;

        events.forEach((event, index) => {
            if (event.time > time) return;
            this.processEvent(event);
            this.state.processedEventIds.add(index);
        });
    }

    private processEvent(event: ScenarioEvent): void {
        switch (event.type) {
            case 'debate':
                if (event.stakeholder && event.message) {
                    this.addDebateMessage(event.stakeholder, event.message);
                }
                break;

            case 'comment':
                if (event.text) {
                    this.addComment(event.text, event.sentiment || 'neutral', event.rage || 50);
                }
                break;

            case 'wordcloud_update':
                if (event.words) {
                    this.state.wordCloudWords = event.words;
                }
                break;

            // Other event types handled by metric interpolation
            case 'metric_shift':
            case 'stakeholder_flip':
            case 'final':
                break;
        }
    }

    private addDebateMessage(stakeholder: StakeholderType, message: string): void {
        this.state.debateTranscript.unshift({
            stakeholder,
            message,
            timestamp: new Date().toISOString(),
        });

        // Keep only last 10 messages
        if (this.state.debateTranscript.length > 10) {
            this.state.debateTranscript = this.state.debateTranscript.slice(0, 10);
        }
    }

    private addComment(text: string, sentiment: SentimentType, rage: number): void {
        const comment: Comment = {
            id: Math.random().toString(36).substr(2, 9),
            stakeholder: this.getRandomStakeholder(),
            text,
            sentiment,
            policy_id: Math.floor(Math.random() * 108) + 1,
            timestamp: new Date().toISOString(),
            rage_score: rage,
        };

        this.state.comments.unshift(comment);

        // Keep only last 10 comments
        if (this.state.comments.length > 10) {
            this.state.comments = this.state.comments.slice(0, 10);
        }
    }

    private getRandomStakeholder(): StakeholderType {
        const stakeholders: StakeholderType[] = ['PM', 'FM', 'HM', 'Farmers', 'Workers', 'Tech', 'Youth'];
        return stakeholders[Math.floor(Math.random() * stakeholders.length)];
    }

    private notifyListeners(): void {
        this.listeners.forEach(listener => listener(this.getState()));
    }
}
