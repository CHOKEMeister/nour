/**
 * 📡 Nour - Offline Support Utility
 * Queue-based offline sync for prayer logs and user actions
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { supabase } from '../supabase';

const QUEUE_KEY = '@nour_offline_queue';

interface QueueItem {
    id: string;
    table: string;
    action: 'upsert' | 'insert' | 'update' | 'delete';
    data: any;
    timestamp: number;
    retries: number;
}

/**
 * Add an action to the offline queue
 */
export async function enqueueAction(table: string, action: QueueItem['action'], data: any): Promise<void> {
    try {
        const queue = await getQueue();
        const item: QueueItem = {
            id: `${Date.now()}_${Math.random().toString(36).slice(2)}`,
            table,
            action,
            data,
            timestamp: Date.now(),
            retries: 0,
        };
        queue.push(item);
        await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    } catch (e) {
        console.error('[Offline] Failed to enqueue action:', e);
    }
}

/**
 * Get all queued actions
 */
async function getQueue(): Promise<QueueItem[]> {
    try {
        const raw = await AsyncStorage.getItem(QUEUE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

/**
 * Process the offline queue when connectivity is restored
 */
export async function processQueue(): Promise<{ processed: number; failed: number }> {
    const queue = await getQueue();
    if (queue.length === 0) return { processed: 0, failed: 0 };

    let processed = 0;
    let failed = 0;
    const remainingItems: QueueItem[] = [];

    for (const item of queue) {
        try {
            let error: any = null;

            switch (item.action) {
                case 'upsert':
                    ({ error } = await supabase.from(item.table).upsert(item.data));
                    break;
                case 'insert':
                    ({ error } = await supabase.from(item.table).insert(item.data));
                    break;
                case 'update':
                    if (item.data._id) {
                        const { _id, ...updateData } = item.data;
                        ({ error } = await supabase.from(item.table).update(updateData).eq('id', _id));
                    }
                    break;
                case 'delete':
                    if (item.data.id) {
                        ({ error } = await supabase.from(item.table).delete().eq('id', item.data.id));
                    }
                    break;
            }

            if (error) {
                throw error;
            }

            processed++;
        } catch (e) {
            item.retries++;
            if (item.retries < 5) {
                remainingItems.push(item);
            }
            failed++;
            console.warn(`[Offline] Failed to process item ${item.id}:`, e);
        }
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(remainingItems));
    return { processed, failed };
}

/**
 * Check if we're online
 */
export async function isOnline(): Promise<boolean> {
    try {
        const state = await NetInfo.fetch();
        return state.isConnected === true;
    } catch {
        return false;
    }
}

/**
 * Setup auto-sync when connectivity is restored
 */
export function setupAutoSync(onSync?: (result: { processed: number; failed: number }) => void) {
    return NetInfo.addEventListener(async state => {
        if (state.isConnected) {
            const queue = await getQueue();
            if (queue.length > 0) {
                console.log(`[Offline] Connection restored. Processing ${queue.length} queued items...`);
                const result = await processQueue();
                onSync?.(result);
            }
        }
    });
}

/**
 * Get the number of pending items
 */
export async function getPendingCount(): Promise<number> {
    const queue = await getQueue();
    return queue.length;
}

/**
 * Clear the entire queue (use with caution)
 */
export async function clearQueue(): Promise<void> {
    await AsyncStorage.removeItem(QUEUE_KEY);
}
