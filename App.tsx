// NOTE: This App.tsx file is now deprecated in favor of Expo Router
// It's kept for reference but the app now uses the /app directory structure
// The main entry point is now /app/_layout.tsx

import React from 'react';
import { Text, View } from 'react-native';

const App = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>This app should use Expo Router</Text>
            <Text>Please check /app directory for the main app structure</Text>
        </View>
    );
};

export default App;
