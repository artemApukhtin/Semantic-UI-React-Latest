import path from 'node:path'
import { fileURLToPath } from 'node:url'

import babel from '@babel/core'
import { mergeConfig } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// Library source uses syntax that Vite does not support (`export x from './x'`) and relies on
// `babel-plugin-transform-react-handled-props` to generate `handledProps`. Same setup as in
// `vitest.config.mjs`.
const babelPlugin = () => ({
  name: 'sui-babel',
  enforce: 'pre',
  async transform(code, id) {
    const [file] = id.split('?')

    if (!/\.js$/.test(file) || file.includes('node_modules')) return null
    if (!file.startsWith(path.join(root, 'src'))) return null

    const result = await babel.transformAsync(code, {
      babelrc: false,
      configFile: false,
      filename: file,
      sourceMaps: true,
      presets: ['@babel/preset-react'],
      plugins: [
        '@babel/plugin-proposal-export-default-from',
        'babel-plugin-transform-react-handled-props',
      ],
    })

    return { code: result.code, map: result.map }
  },
})

/** @type {import('@storybook/react-vite').StorybookConfig} */
export default {
  stories: ['../stories/**/*.stories.jsx'],
  addons: [],
  framework: '@storybook/react-vite',
  typescript: {
    // Infers controls (name, type, options, description) from the components' `propTypes`
    reactDocgen: 'react-docgen',
  },
  viteFinal: (config) =>
    mergeConfig(config, {
      plugins: [babelPlugin()],
      build: {
        // Semantic UI CSS contains `:after .header` selectors that lightningcss rejects
        cssMinify: false,
      },
      optimizeDeps: {
        // The dependency scanner parses `src` too (it fails on `export x from './x'`), so it needs
        // the same transform
        rolldownOptions: { plugins: [babelPlugin()] },
        // Library sources use default imports from CJS packages (`import React from 'react'`),
        // these have to be pre-bundled to get the ESM interop
        include: ['react', 'react-dom', 'react-is', 'lodash', 'prop-types', 'shallowequal'],
      },
      resolve: {
        alias: [{ find: /^semantic-ui-react$/, replacement: path.join(root, 'src/index.js') }],
      },
    }),
}
