module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'nativewind/babel',
      // Temporarily disabled due to react-native-worklets dependency issue
      // 'react-native-reanimated/plugin',
    ],
  };
};