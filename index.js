if (__DEV__) console.info('[stim:readiness] pending');

const { AppRegistry } = require('react-native');
const { name } = require('./app.json');
const RootLayout = require('./app/_layout').default;

AppRegistry.registerComponent(name, () => RootLayout);
