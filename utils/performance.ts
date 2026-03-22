/**
 * ⚡ Nour - Performance Utilities
 * Memoization, debouncing, and lazy loading helpers
 */

import { useCallback, useMemo, useRef, useEffect, useState } from 'react';
import { InteractionManager } from 'react-native';

/**
 * Debounce hook — delays execution until user stops triggering
 * Useful for search inputs, scroll handlers
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

/**
 * Debounced callback — wraps a function to only call after delay
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
    callback: T,
    delay: number = 300
): T {
    const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    return useCallback(
        (...args: any[]) => {
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => callback(...args), delay);
        },
        [callback, delay]
    ) as T;
}

/**
 * Run heavy computation after animations complete
 * Prevents jank during screen transitions
 */
export function useAfterInteraction(callback: () => void, deps: any[] = []) {
    useEffect(() => {
        const task = InteractionManager.runAfterInteractions(() => {
            callback();
        });
        return () => task.cancel();
    }, deps);
}

/**
 * Lazy load state — delays initial rendering of heavy components
 * Shows nothing for `delay` ms, then renders
 */
export function useLazyMount(delay: number = 100): boolean {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), delay);
        return () => clearTimeout(timer);
    }, [delay]);

    return mounted;
}

/**
 * Previous value hook — useful for comparisons and animations
 */
export function usePrevious<T>(value: T): T | undefined {
    const ref = useRef<T | undefined>(undefined);
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}

/**
 * Throttle hook — limits execution to once per interval
 */
export function useThrottle<T>(value: T, interval: number = 500): T {
    const [throttledValue, setThrottledValue] = useState<T>(value);
    const lastUpdated = useRef<number>(Date.now());

    useEffect(() => {
        const now = Date.now();
        if (now >= lastUpdated.current + interval) {
            lastUpdated.current = now;
            setThrottledValue(value);
        } else {
            const timer = setTimeout(() => {
                lastUpdated.current = Date.now();
                setThrottledValue(value);
            }, interval - (now - lastUpdated.current));
            return () => clearTimeout(timer);
        }
    }, [value, interval]);

    return throttledValue;
}

/**
 * Memoized list filter — avoids re-filtering on every render
 */
export function useMemoizedFilter<T>(
    items: T[],
    filterFn: (item: T) => boolean,
    deps: any[]
): T[] {
    return useMemo(() => items.filter(filterFn), [items, ...deps]);
}

/**
 * Format number with abbreviation (e.g., 1.2K, 3.4M)
 */
export function formatNumber(num: number): string {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toString();
}

/**
 * Simple in-memory cache with TTL
 */
export class SimpleCache<T> {
    private cache = new Map<string, { data: T; expires: number }>();

    set(key: string, data: T, ttlMs: number = 5 * 60 * 1000): void {
        this.cache.set(key, { data, expires: Date.now() + ttlMs });
    }

    get(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry || Date.now() > entry.expires) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }

    clear(): void {
        this.cache.clear();
    }
}

// Shared caches
export const prayerTimesCache = new SimpleCache<any>();
export const surahCache = new SimpleCache<any>();
