// Ejecuta las pruebas de interfaz contra snack/App.js (el archivo único que se importa en Expo Snack),
// para comprobar que la versión generada para Snack se comporta igual que movil/.
const base = require('./package.json').jest
module.exports = {
  ...base,
  rootDir: __dirname,
  roots: ['<rootDir>', '<rootDir>/../snack'],
  moduleDirectories: ['node_modules', '<rootDir>/node_modules'],
  moduleNameMapper: { '^\\.\\./App$': '<rootDir>/../snack/App.js' },
  testMatch: ['**/__tests__/(humo|interfaz|movimiento|pulido|snack).test.js'],
}
