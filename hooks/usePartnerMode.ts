import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export interface PartnerInfo {
    id: string;
    fullName: string;
    email: string;
    isOnline: boolean;
}

export interface SharedDhikrState {
    id: string;
    phraseIndex: number;
    count: number;
    updatedAt: string;
    updatedBy: string;
}

export interface PartnershipInfo {
    id: string;
    status: 'pending' | 'active';
    partnerId: string;
    partner: PartnerInfo | null;
}

export function usePartnerMode() {
    const authUser = useAuthStore(state => state.user);
    const [partnership, setPartnership] = useState<PartnershipInfo | null>(null);
    const [sharedDhikr, setSharedDhikr] = useState<SharedDhikrState | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load partnership and partner details
    useEffect(() => {
        const loadPartnership = async () => {
            if (!authUser) {
                setIsLoading(false);
                return;
            }

            try {
                const { data: partnershipData, error: partnershipError } = await supabase
                    .from('partnerships')
                    .select('id, status, user_id_1, user_id_2')
                    .or(`user_id_1.eq.${authUser.id},user_id_2.eq.${authUser.id}`)
                    .eq('status', 'active')
                    .single();

                if (partnershipError || !partnershipData) {
                    setPartnership(null);
                    setIsLoading(false);
                    return;
                }

                const partnerId = partnershipData.user_id_1 === authUser.id
                    ? partnershipData.user_id_2
                    : partnershipData.user_id_1;

                // Load partner profile
                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('id, full_name, email')
                    .eq('id', partnerId)
                    .single();

                // Load partner presence
                const { data: presenceData } = await supabase
                    .from('user_presence')
                    .select('is_online')
                    .eq('user_id', partnerId)
                    .single();

                const partnerInfo: PartnerInfo = {
                    id: partnerId,
                    fullName: profileData?.full_name || 'Partenaire',
                    email: profileData?.email || '',
                    isOnline: presenceData?.is_online || false
                };

                setPartnership({
                    id: partnershipData.id,
                    status: partnershipData.status,
                    partnerId,
                    partner: partnerInfo
                });

            } catch (error) {
                console.error('Error loading partnership:', error);
                setPartnership(null);
            } finally {
                setIsLoading(false);
            }
        };

        loadPartnership();
    }, [authUser]);

    // Load shared dhikr when partnership is available
    useEffect(() => {
        const loadSharedDhikr = async () => {
            if (!partnership?.id) return;

            try {
                const { data } = await supabase
                    .from('shared_dhikr')
                    .select('*')
                    .eq('partnership_id', partnership.id)
                    .single();

                if (data) {
                    setSharedDhikr({
                        id: data.id,
                        phraseIndex: data.phrase_index,
                        count: data.count,
                        updatedAt: data.updated_at,
                        updatedBy: data.updated_by
                    });
                }
            } catch (error) {
                console.log('SharedDhikr not found, will be created on first use');
            }
        };

        loadSharedDhikr();
    }, [partnership?.id]);

    // Real-time subscriptions
    useEffect(() => {
        if (!partnership) return;

        const channels: any[] = [];

        // Subscribe to partner presence changes
        const presenceChannel = supabase
            .channel(`presence:${partnership.partnerId}`)
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'user_presence', filter: `user_id=eq.${partnership.partnerId}` },
                (payload) => {
                    if (payload.new && typeof payload.new === 'object' && 'is_online' in payload.new) {
                        const newData = payload.new as { is_online: boolean };
                        setPartnership(prev => prev ? {
                            ...prev,
                            partner: prev.partner ? {
                                ...prev.partner,
                                isOnline: !!newData.is_online
                            } : null
                        } : null);
                    }
                }
            )
            .subscribe();
        channels.push(presenceChannel);

        // Subscribe to shared dhikr changes
        const dhikrChannel = supabase
            .channel(`shared_dhikr:${partnership.id}`)
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'shared_dhikr', filter: `partnership_id=eq.${partnership.id}` },
                (payload) => {
                    if (payload.new && typeof payload.new === 'object') {
                        const newData = payload.new as any;
                        setSharedDhikr({
                            id: newData.id,
                            phraseIndex: newData.phrase_index,
                            count: newData.count,
                            updatedAt: newData.updated_at,
                            updatedBy: newData.updated_by
                        });
                    }
                }
            )
            .subscribe();
        channels.push(dhikrChannel);

        return () => {
            channels.forEach(channel => supabase.removeChannel(channel));
        };
    }, [partnership?.id, partnership?.partnerId]);

    // Presence heartbeat
    useEffect(() => {
        if (!authUser) return;

        const updatePresence = async (isOnline: boolean) => {
            try {
                await supabase
                    .from('user_presence')
                    .upsert({
                        user_id: authUser.id,
                        is_online: isOnline,
                        last_seen: new Date().toISOString()
                    }, {
                        onConflict: 'user_id'
                    });
            } catch (error) {
                console.error('Error updating presence:', error);
            }
        };

        updatePresence(true);
        const interval = setInterval(() => updatePresence(true), 30000);

        return () => {
            clearInterval(interval);
            updatePresence(false);
        };
    }, [authUser]);

    // Shared dhikr functions
    const incrementSharedDhikr = useCallback(async () => {
        if (!partnership?.id || !authUser || !sharedDhikr) return;

        const newCount = sharedDhikr.count + 1;

        // Optimistic update
        setSharedDhikr(prev => prev ? { ...prev, count: newCount } : null);

        try {
            const { error } = await supabase
                .from('shared_dhikr')
                .upsert({
                    partnership_id: partnership.id,
                    phrase_index: sharedDhikr.phraseIndex,
                    count: newCount,
                    updated_at: new Date().toISOString(),
                    updated_by: authUser.id
                }, {
                    onConflict: 'partnership_id'
                });

            if (error) throw error;
        } catch (error) {
            console.error('Error incrementing shared dhikr:', error);
            // Rollback
            setSharedDhikr(prev => prev ? { ...prev, count: prev.count - 1 } : null);
        }
    }, [partnership?.id, authUser, sharedDhikr]);

    const changeSharedDhikrPhrase = useCallback(async (direction: 'next' | 'prev') => {
        if (!partnership?.id || !authUser || !sharedDhikr) return;

        const TOTAL_DHIKRS = 6;
        let newIndex = sharedDhikr.phraseIndex;

        if (direction === 'next') {
            newIndex = (newIndex + 1) % TOTAL_DHIKRS;
        } else {
            newIndex = (newIndex - 1 + TOTAL_DHIKRS) % TOTAL_DHIKRS;
        }

        // Optimistic update
        const oldIndex = sharedDhikr.phraseIndex;
        setSharedDhikr(prev => prev ? { ...prev, phraseIndex: newIndex, count: 0 } : null);

        try {
            const { error } = await supabase
                .from('shared_dhikr')
                .upsert({
                    partnership_id: partnership.id,
                    phrase_index: newIndex,
                    count: 0,
                    updated_at: new Date().toISOString(),
                    updated_by: authUser.id
                }, {
                    onConflict: 'partnership_id'
                });

            if (error) throw error;
        } catch (error) {
            console.error('Error changing shared dhikr:', error);
            // Rollback
            setSharedDhikr(prev => prev ? { ...prev, phraseIndex: oldIndex } : null);
        }
    }, [partnership?.id, authUser, sharedDhikr]);

    const resetSharedDhikr = useCallback(async () => {
        if (!partnership?.id || !authUser || !sharedDhikr) return;

        // Optimistic update
        setSharedDhikr(prev => prev ? { ...prev, count: 0 } : null);

        try {
            const { error } = await supabase
                .from('shared_dhikr')
                .upsert({
                    partnership_id: partnership.id,
                    phrase_index: sharedDhikr.phraseIndex,
                    count: 0,
                    updated_at: new Date().toISOString(),
                    updated_by: authUser.id
                }, {
                    onConflict: 'partnership_id'
                });

            if (error) throw error;
        } catch (error) {
            console.error('Error resetting shared dhikr:', error);
        }
    }, [partnership?.id, authUser, sharedDhikr]);

    return {
        partnership,
        sharedDhikr,
        isLoading,
        incrementSharedDhikr,
        changeSharedDhikrPhrase,
        resetSharedDhikr
    };
}
