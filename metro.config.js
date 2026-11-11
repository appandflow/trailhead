const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const { sourceExts } = defaultConfig.resolver;

// src/data/trails.ts sits next to trails.json; Metro tries sourceExts in order,
// so json goes last for `../data/trails` to resolve to the module, not the data.
const config = {
  resolver: {
    sourceExts: [...sourceExts.filter((ext) => ext !== 'json'), 'json'],
  },
};

module.exports = mergeConfig(defaultConfig, config);
