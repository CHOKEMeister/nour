import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export const storage = {
    getItem: async (key: string): Promise<string | null> => {
        if (Platform.OS === 'web') {
            try {
                return window.localStorage.getItem(key);
            } catch (e) {
                console.error('Error reading from localStorage', e);
                return null;
            }
        } else {
            try {
                return await AsyncStorage.getItem(key);
            } catch (e) {
                console.error('Error reading from AsyncStorage', e);
                return null;
            }
        }
    },

    setItem: async (key: string, value: string): Promise<void> => {
        if (Platform.OS === 'web') {
            try {
                window.localStorage.setItem(key, value);
            } catch (e) {
                console.error('Error writing to localStorage', e);
            }
        } else {
            try {
                await AsyncStorage.setItem(key, value);
            } catch (e) {
                console.error('Error writing to AsyncStorage', e);
            }
        }
    },

    removeItem: async (key: string): Promise<void> => {
        if (Platform.OS === 'web') {
            try {
                window.localStorage.removeItem(key);
            } catch (e) {
                console.error('Error removing from localStorage', e);
            }
        } else {
            try {
                await AsyncStorage.removeItem(key);
            } catch (e) {
                console.error('Error removing from AsyncStorage', e);
            }
        }
    }
};
