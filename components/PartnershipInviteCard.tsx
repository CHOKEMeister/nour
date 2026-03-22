import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
import { Copy, Share2, RefreshCw } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';
import { supabase } from '@/lib/supabase';

interface PartnershipInviteCardProps {
    code: string;
    expiresAt: string;
    onRefresh?: () => void;
    isDark?: boolean;
}

export default function PartnershipInviteCard({
    code,
    expiresAt,
    onRefresh,
    isDark = false
}: PartnershipInviteCardProps) {
    const [copied, setCopied] = useState(false);

    const link = `https://deen-connect.app/join/${code}`;
    const deepLink = `nour://join/${code}`;

    const handleCopyLink = async () => {
        await Clipboard.setStringAsync(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Rejoins-moi sur Nour - Compagnon Spirituel ! 🤲\n\nUtilise ce code: ${code}\nOu clique ici: ${link}`,
                url: link,
                title: 'Invitation Partenariat Nour'
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    const getTimeRemaining = () => {
        const now = new Date();
        const expiry = new Date(expiresAt);
        const diff = expiry.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        if (diff <= 0) return 'Expiré';
        if (hours > 0) return `Expire dans ${hours}h ${minutes}m`;
        return `Expire dans ${minutes}m`;
    };

    return (
        <View style={[
            styles.card,
            {
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                borderColor: isDark ? '#334155' : '#E2E8F0'
            }
        ]}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.title, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                    Code d'invitation
                </Text>
                {onRefresh && (
                    <TouchableOpacity onPress={onRefresh} style={styles.refreshButton}>
                        <RefreshCw size={20} color={isDark ? '#94A3B8' : '#64748B'} />
                    </TouchableOpacity>
                )}
            </View>

            {/* Code Display */}
            <View style={[styles.codeContainer, { backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={[styles.code, { color: isDark ? '#34D399' : '#10B981' }]}>
                    {code}
                </Text>
            </View>

            {/* Link */}
            <Text style={[styles.link, { color: isDark ? '#94A3B8' : '#64748B' }]} numberOfLines={1}>
                {link}
            </Text>

            {/* Expiration */}
            <Text style={[styles.expiry, { color: isDark ? '#F59E0B' : '#D97706' }]}>
                {getTimeRemaining()}
            </Text>

            {/* Actions */}
            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: isDark ? '#334155' : '#F1F5F9' }]}
                    onPress={handleCopyLink}
                >
                    <Copy size={20} color={isDark ? '#F3F4F6' : '#1F2937'} />
                    <Text style={[styles.actionText, { color: isDark ? '#F3F4F6' : '#1F2937' }]}>
                        {copied ? 'Copié !' : 'Copier'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.primaryAction]}
                    onPress={handleShare}
                >
                    <Share2 size={20} color="#FFFFFF" />
                    <Text style={styles.primaryActionText}>
                        Partager
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Note */}
            <Text style={[styles.note, { color: isDark ? '#64748B' : '#94A3B8' }]}>
                Partagez ce code avec la personne que vous souhaitez inviter. Le code expire dans 24h.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        gap: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: 'Outfit',
    },
    refreshButton: {
        padding: 8,
    },
    codeContainer: {
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    code: {
        fontSize: 36,
        fontWeight: 'bold',
        letterSpacing: 6,
        fontFamily: 'monospace',
    },
    link: {
        fontSize: 12,
        fontFamily: 'Plus Jakarta Sans',
        textAlign: 'center',
    },
    expiry: {
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
        fontFamily: 'Plus Jakarta Sans',
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        gap: 8,
    },
    primaryAction: {
        backgroundColor: '#10B981',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        fontFamily: 'Outfit',
    },
    primaryActionText: {
        fontSize: 14,
        fontWeight: '600',
        fontFamily: 'Outfit',
        color: '#FFFFFF',
    },
    note: {
        fontSize: 12,
        textAlign: 'center',
        fontFamily: 'Plus Jakarta Sans',
        lineHeight: 18,
    },
});
