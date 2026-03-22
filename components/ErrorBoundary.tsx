import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { darkTheme, spacing, radius, fontSize, fontWeight, shadows } from '../constants/theme';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
            errorInfo: null,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        this.setState({
            error,
            errorInfo,
        });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <View style={styles.container}>
                    <View style={styles.content}>
                        {/* Decorative Islamic Pattern */}
                        <View style={styles.patternContainer}>
                            <Text style={styles.patternEmoji}>🌙</Text>
                        </View>

                        <Text style={styles.title}>
                            Astaghfirullah...
                        </Text>
                        <Text style={styles.subtitle}>
                            Une erreur inattendue s'est produite
                        </Text>

                        <View style={styles.errorCard}>
                            <Text style={styles.errorLabel}>Détail :</Text>
                            <Text style={styles.errorMessage}>
                                {this.state.error?.message || 'Erreur inconnue'}
                            </Text>
                        </View>

                        {__DEV__ && this.state.errorInfo && (
                            <ScrollView style={styles.devDetails} nestedScrollEnabled>
                                <Text style={styles.devTitle}>🔧 Stack trace (dev only)</Text>
                                <Text style={styles.devText}>
                                    {this.state.error?.stack?.substring(0, 500)}
                                </Text>
                            </ScrollView>
                        )}

                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={this.handleReset}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.primaryButtonText}>
                                🔄 Réessayer
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.duaText}>
                            "Ô Allah, facilite-nous et ne nous rends pas les choses difficiles"
                        </Text>
                    </View>
                </View>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: darkTheme.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing['2xl'],
    },
    content: {
        maxWidth: 400,
        width: '100%',
        alignItems: 'center',
    },
    patternContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing['2xl'],
        borderWidth: 2,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    patternEmoji: {
        fontSize: 48,
    },
    title: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: darkTheme.text,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        fontSize: fontSize.base,
        color: darkTheme.textMuted,
        textAlign: 'center',
        marginBottom: spacing['2xl'],
    },
    errorCard: {
        width: '100%',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: radius.lg,
        padding: spacing.lg,
        marginBottom: spacing.xl,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    errorLabel: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        color: '#F87171',
        marginBottom: spacing.xs,
    },
    errorMessage: {
        fontSize: fontSize.md,
        color: '#FECACA',
        lineHeight: 20,
    },
    devDetails: {
        width: '100%',
        backgroundColor: darkTheme.surface,
        borderRadius: radius.md,
        padding: spacing.lg,
        marginBottom: spacing.xl,
        maxHeight: 200,
        borderWidth: 1,
        borderColor: darkTheme.border,
    },
    devTitle: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
        color: darkTheme.textSecondary,
        marginBottom: spacing.sm,
    },
    devText: {
        fontSize: 11,
        color: darkTheme.textDim,
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
        lineHeight: 16,
    },
    primaryButton: {
        width: '100%',
        backgroundColor: darkTheme.primary,
        borderRadius: radius.lg,
        paddingVertical: spacing.lg,
        alignItems: 'center',
        marginBottom: spacing['2xl'],
        ...shadows.glow('#10B981'),
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: fontSize.base,
        fontWeight: fontWeight.bold,
    },
    duaText: {
        fontSize: fontSize.sm,
        color: darkTheme.textDim,
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 20,
        paddingHorizontal: spacing.lg,
    },
});

