import path from 'path'
import { fileURLToPath } from 'url'
import type { StorybookConfig } from '@storybook/react-vite'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    config.resolve = config.resolve || {}
    const existing = Array.isArray(config.resolve.alias) ? config.resolve.alias : []
    config.resolve.alias = [
      ...existing,
      // Mock header portals in Storybook (matches any import path ending in elements/header/portals)
      {
        find: /^.*\/elements\/header\/portals$/,
        replacement: path.resolve(dirname, './mocks/header-portals.jsx'),
      },
      // Support absolute "src/..." imports (tsconfig baseUrl is the repo root)
      { find: /^src\//, replacement: `${path.resolve(dirname, '../src')}/` },
    ]
    return config
  },
}

export default config
