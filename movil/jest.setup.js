// Dobles oficiales de AsyncStorage y NetInfo para Jest.
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'))
jest.mock('@react-native-community/netinfo', () => require('@react-native-community/netinfo/jest/netinfo-mock.js'))
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(() => Promise.resolve()), ImpactFeedbackStyle: { Light: 'light' } }))
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default)

// Las pruebas no dependen de la configuración desplegada (src/config.js tiene las URL reales de Netlify):
// por defecto usan el modo demostración local, sin red. ia.test.js define su propio servidor de prueba.
jest.mock('./src/config.js', () => ({ ...jest.requireActual('./src/config.js'), API_URL: '' }))
jest.mock('../snack/config.js', () => ({ ...jest.requireActual('../snack/config.js'), API_URL: '' }))
