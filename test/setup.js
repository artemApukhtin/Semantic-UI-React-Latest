/**
 * Setup
 * This is the bootstrap code that is run before any tests, utils, mocks.
 */
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'

// Load the library first (as the former bundle did), otherwise circular imports are resolved in
// an order that leaves static subcomponents like `Button.Group` undefined.
import 'src/index'

// ----------------------------------------
// jsdom
// ----------------------------------------
// Vitest exposes jsdom's globals as accessors, they are turned into plain properties so specs can
// replace them with `vi.spyOn()`.
const writableGlobals = ['requestAnimationFrame', 'cancelAnimationFrame']

writableGlobals.forEach((name) => {
  Object.defineProperty(window, name, {
    configurable: true,
    value: window[name],
    writable: true,
  })
})

// ----------------------------------------
// Console
// ----------------------------------------
// Fail on all activity.
// It is important we overload console here, before consoleUtil.js is loaded and caches it.
let log
let info
let warn
let error

const throwOnConsole = (method) => (...args) => {
  throw new Error(
    `console.${method} should never be called but was called with:\n${args.join(' ')}`,
  )
}

/* eslint-disable no-console */
beforeEach(() => {
  log = console.log
  info = console.info
  warn = console.warn
  error = console.error

  console.log = throwOnConsole('log')
  console.info = throwOnConsole('info')
  console.warn = throwOnConsole('warn')
  console.error = throwOnConsole('error')
})
afterEach(() => {
  console.log = log
  console.info = info
  console.warn = warn
  console.error = error
})
/* eslint-enable no-console */
