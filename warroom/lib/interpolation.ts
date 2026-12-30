// Interpolation utilities for smooth data transitions

export type EasingFunction = (t: number) => number;

// Standard easing functions
export const easing = {
    linear: (t: number) => t,

    easeInOut: (t: number) => {
        return t < 0.5
            ? 2 * t * t
            : -1 + (4 - 2 * t) * t;
    },

    easeOut: (t: number) => {
        return t * (2 - t);
    },

    easeIn: (t: number) => {
        return t * t;
    },

    sigmoid: (t: number) => {
        return 1 / (1 + Math.exp(-10 * (t - 0.5)));
    },

    // Bell curve peaking at 0.5
    bell: (t: number) => {
        return Math.exp(-Math.pow((t - 0.5) * 6, 2));
    }
};

export interface Keyframe {
    time: number; // 0-100
    value: number;
}

/**
 * Interpolate value at given time based on keyframes
 */
export function interpolate(
    time: number,
    keyframes: Keyframe[],
    easingFn: EasingFunction = easing.easeInOut
): number {
    // Sort keyframes by time
    const sorted = [...keyframes].sort((a, b) => a.time - b.time);

    // Handle edge cases
    if (time <= sorted[0].time) return sorted[0].value;
    if (time >= sorted[sorted.length - 1].time) return sorted[sorted.length - 1].value;

    // Find surrounding keyframes
    let startIdx = 0;
    for (let i = 0; i < sorted.length - 1; i++) {
        if (time >= sorted[i].time && time <= sorted[i + 1].time) {
            startIdx = i;
            break;
        }
    }

    const start = sorted[startIdx];
    const end = sorted[startIdx + 1];

    // Calculate normalized time between keyframes
    const localTime = (time - start.time) / (end.time - start.time);
    const easedTime = easingFn(localTime);

    // Interpolate value
    return start.value + (end.value - start.value) * easedTime;
}

/**
 * Interpolate array of values (for sparklines)
 */
export function interpolateArray(
    time: number,
    keyframes: Array<{ time: number; values: number[] }>,
    easingFn: EasingFunction = easing.linear
): number[] {
    const sorted = [...keyframes].sort((a, b) => a.time - b.time);

    if (time <= sorted[0].time) return sorted[0].values;
    if (time >= sorted[sorted.length - 1].time) return sorted[sorted.length - 1].values;

    let startIdx = 0;
    for (let i = 0; i < sorted.length - 1; i++) {
        if (time >= sorted[i].time && time <= sorted[i + 1].time) {
            startIdx = i;
            break;
        }
    }

    const start = sorted[startIdx];
    const end = sorted[startIdx + 1];
    const localTime = (time - start.time) / (end.time - start.time);
    const easedTime = easingFn(localTime);

    return start.values.map((startVal, idx) => {
        const endVal = end.values[idx];
        return startVal + (endVal - startVal) * easedTime;
    });
}
