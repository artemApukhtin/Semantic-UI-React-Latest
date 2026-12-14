import * as React from 'react'

import isRefObject from '../isRefObject'
import useEventCallback from './useEventCallback'

/**
 * Adds an event listener to a document, a window or a DOM node while the component is mounted.
 *
 * @param {string} name - An event name.
 * @param {Function} handler - An event handler, it can change on every render.
 * @param {Object} [options]
 * @param {Boolean} [options.enabled=true] - Listens only when "true".
 * @param {Boolean} [options.capture=false] - Listens in the capture phase.
 * @param {EventTarget|React.RefObject} [options.target=document] - An event target or a ref to it.
 */
export default function useEventListener(name, handler, options = {}) {
  const { capture = false, enabled = true, target } = options
  const stableHandler = useEventCallback(handler)

  React.useEffect(() => {
    if (!enabled) {
      return
    }

    const node = (isRefObject(target) ? target.current : target) || document

    node.addEventListener(name, stableHandler, capture)

    return () => {
      node.removeEventListener(name, stableHandler, capture)
    }
  }, [capture, enabled, name, target, stableHandler])
}
