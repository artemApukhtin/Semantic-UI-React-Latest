import 'semantic-ui-css/semantic.min.css'

// Storybook awaits `act(() => unmount())`. React 17's `act()` returns a thenable that logs this
// warning when a sync callback is awaited. It is harmless, so it is dropped until the project moves
// to React 18+.
const originalError = console.error
const ACT_AWAIT_WARNING = 'Do not await the result of calling act(...) with sync logic'

console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes(ACT_AWAIT_WARNING)) return

  originalError(...args)
}

/** @type {import('@storybook/react-vite').Preview} */
export default {
  parameters: {
    layout: 'padded',
    controls: {
      expanded: true,
      sort: 'alpha',
      // Handlers can't be edited, keep the panel focused on data props
      exclude: /^(on[A-Z].*|as|children|className|style)$/,
    },
  },
}
