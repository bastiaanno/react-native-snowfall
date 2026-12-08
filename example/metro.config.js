// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Let Metro read the module's files in the parent folder, so the example can
// consume `react-native-snowfall` straight from the workspace.
config.watchFolders = [path.resolve(__dirname, '..')];

module.exports = config;
