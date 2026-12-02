// Used by babel-jest only. The library build uses tsc; Storybook uses Vite.
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript',
  ],
  // Legacy decorators (e.g. @withRouter), matching tsconfig experimentalDecorators
  plugins: [['@babel/plugin-proposal-decorators', { legacy: true }]],
}
