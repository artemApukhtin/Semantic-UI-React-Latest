import * as React from 'react'

import eventStack from '../eventStack'
import isRefObject from '../isRefObject'
import useEventCallback from './useEventCallback'

/**
 * Subscribes to an event on a document, a window or a DOM node via `eventStack` while the component
 * is mounted. Events are listened in the capture phase.
 *
 * @param {string} name - An event name.
 * @param {Function} handler - An event handler, it can change on every render.
 * @param {Object} [options]
 * @param {Boolean} [options.enabled=true] - Subscribes only when "true".
 * @param {String} [options.pool='default'] - An event pool, see `eventStack`.
 * @param {'document'|'window'|EventTarget|React.RefObject} [options.target='document']
 */
export default function useEventStack(name, handler, options = {}) {
  const { enabled = true, pool = 'default', target } = options
  const stableHandler = useEventCallback(handler)

  React.useEffect(() => {
    if (!enabled) {
      return
    }

    const node = isRefObject(target) ? target.current : target

    eventStack.sub(name, stableHandler, { pool, target: node })

    return () => {
      eventStack.unsub(name, stableHandler, { pool, target: node })
    }
  }, [enabled, name, pool, target, stableHandler])
}
