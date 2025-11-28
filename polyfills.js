// Polyfill for URL.canParse (Node.js <18.17.0)
// This adds support for URL.canParse which is used by Metro bundler in Expo
if (typeof URL !== 'undefined' && !URL.canParse) {
    URL.canParse = function (url, base) {
        try {
            if (base !== undefined) {
                new URL(url, base);
            } else {
                new URL(url);
            }
            return true;
        } catch {
            return false;
        }
    };
}

module.exports = {};
