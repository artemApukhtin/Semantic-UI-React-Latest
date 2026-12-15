import path from 'node:path'
import { fileURLToPath } from 'node:url'

import babel from '@babel/core'
import { defineConfig } from 'vitest/config'

const root = path.dirname(fileURLToPath(import.meta.url))

// Source and tests use syntax that esbuild does not support (`export x from './x'`), and
// components rely on `babel-plugin-transform-react-handled-props` to generate `handledProps`.
const babelPlugin = () => ({
  name: 'sui-babel',
  enforce: 'pre',
  async transform(code, id) {
    const [file] = id.split('?')

    if (!/\.js$/.test(file) || file.includes('node_modules')) return null
    if (!file.startsWith(path.join(root, 'src')) && !file.startsWith(path.join(root, 'test'))) {
      return null
    }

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

export default defineConfig({
  plugins: [babelPlugin()],
  resolve: {
    alias: [
      { find: /^src\//, replacement: `${path.join(root, 'src')}/` },
      { find: /^test\//, replacement: `${path.join(root, 'test')}/` },
      { find: /^semantic-ui-react$/, replacement: path.join(root, 'src/index.js') },
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['test/specs/**/*-test.js'],
    // Common test helpers declare `describe` blocks that are empty for some components, Mocha
    // allowed that while Vitest treats empty suites as failures unless this option is set
    passWithNoTests: true,
    setupFiles: ['test/setup.js'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      reporter: ['lcov', 'text-summary'],
      reportsDirectory: 'coverage',
    },
  },
})
