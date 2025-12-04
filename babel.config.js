module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './',
            '@components': './components',
            '@screens': './app/screens',
            '@hooks': './hooks',
            '@services': './services',
            '@types': './types',
            '@utils': './utils',
            '@constants': './constants',
          },
        },
      ],
    ],
  };
};