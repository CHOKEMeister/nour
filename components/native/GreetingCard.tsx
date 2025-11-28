import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { useData } from '../../context/DataContext';
import type { View as AppView } from '../../types';
import { Sun, Moon, Sunrise, Star } from 'lucide-react-native';

interface GreetingCardProps {
    onNavigate: (view: AppView) => void;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ onNavigate }) => {
    const { currentUser } = useData();

    // Determine time of day for dynamic greeting
    // Determine time of day for dynamic greeting
    const hour = new Date().getHours();
    let greeting = "Salam";
    let subText = "Que la paix soit sur vous.";
    let bgImage = require('../../assets/images/greeting_day.png');
    let IconComponent = Sun;

    if (hour < 5) {
        greeting = "Bonne nuit";
        subText = "Le repos est aussi une adoration.";
        bgImage = require('../../assets/images/greeting_night.png');
        IconComponent = Moon;
    } else if (hour < 12) {
        greeting = "Sabah el Kheir";
        subText = "Un nouveau jour de baraka.";
        bgImage = require('../../assets/images/greeting_morning.png');
        IconComponent = Sunrise;
    } else if (hour < 18) {
        greeting = "Bonjour";
        subText = "Gardez le souvenir d'Allah.";
        bgImage = require('../../assets/images/greeting_day.png');
        IconComponent = Sun;
    } else {
        greeting = "Masa el Kheir";
        subText = "Apaisez votre cœur ce soir.";
        bgImage = require('../../assets/images/greeting_evening.png');
        IconComponent = Star;
    }

    const dateStr = new Date().toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    return (
        <TouchableOpacity
            onPress={() => onNavigate('gamification')}
            activeOpacity={0.9}
            style={styles.container}
        >
            <ImageBackground source={bgImage} style={styles.backgroundImage} imageStyle={styles.backgroundImageStyle}>
                <View style={styles.overlay}>
                    <View style={styles.content}>
                        <View style={styles.textContainer}>
                            <View style={styles.dateContainer}>
                                <IconComponent size={20} color="white" />
                                <Text style={styles.dateText}>{dateStr}</Text>
                            </View>
                            <Text style={styles.greetingText}>
                                {greeting},{'\n'}
                                <Text style={styles.nameText}>{currentUser.displayName}</Text>
                            </Text>
                            <Text style={styles.subText}>{subText}</Text>
                        </View>

                        <View style={styles.statusContainer}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>EN LIGNE</Text>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 10,
        marginBottom: 20,
    },
    backgroundImage: {
        width: '100%',
        minHeight: 200,
    },
    backgroundImageStyle: {
        resizeMode: 'cover',
    },
    overlay: {
        padding: 24,
        backgroundColor: 'rgba(0,0,0,0.3)', // Add overlay for text readability
        minHeight: 200,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    textContainer: {
        flex: 1,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    dateText: {
        color: 'rgba(255,255,255,0.95)',
        fontSize: 14,
        fontWeight: '500',
        textTransform: 'capitalize',
    },
    greetingText: {
        color: 'white',
        fontSize: 30,
        fontWeight: '800',
        lineHeight: 38,
        marginBottom: 8,
    },
    nameText: {
        opacity: 0.95,
    },
    subText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 20,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4ADE80',
        marginRight: 6,
    },
    statusText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});

export default GreetingCard;
