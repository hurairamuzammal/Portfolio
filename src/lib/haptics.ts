import { useRef } from 'react';
import { useMotionValueEvent, type MotionValue } from 'framer-motion';

export function haptic(pattern: number | number[]) {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    navigator.vibrate(pattern);
}

export const HAPTIC = {
    tick: 12,
    hatch: [18, 40, 18],
    ignition: [30, 40, 90, 40, 140],
    rumble: [16, 24, 16, 24, 16, 24, 180],
    frame: 8
} as const;

export function useScrollBeats(
    progress: MotionValue<number>,
    beats: { at: number; pattern: number | number[] }[]
) {
    const last = useRef(0);

    useMotionValueEvent(progress, 'change', (value) => {
        const prev = last.current;
        last.current = value;
        for (const beat of beats) {
            const crossedUp = prev < beat.at && value >= beat.at;
            const crossedDown = prev > beat.at && value <= beat.at;
            if (crossedUp || crossedDown) haptic(beat.pattern);
        }
    });
}
