// Import polyfill for URL.canParse (Node.js <18.17.0 compatibility)
require('./polyfills.js');

// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === 'node:sea') {
        return {
            type: 'empty',
        };
    }
    // Ensure we use the default resolver for everything else
    return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
