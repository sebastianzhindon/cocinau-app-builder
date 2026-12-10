// Configuración estándar de Expo (Expo Snack la ignora y usa la suya).
module.exports = function (api) {
  api.cache(true)
  return { presets: ['babel-preset-expo'] }
}
