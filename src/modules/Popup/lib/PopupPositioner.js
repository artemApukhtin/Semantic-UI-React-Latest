import * as React from 'react'
import {
  autoUpdate,
  flip,
  offset as offsetMiddleware,
  shift,
  useFloating,
} from '@floating-ui/react'
import shallowEqual from 'shallowequal'

import { useIsomorphicLayoutEffect, usePrevious } from '../../../lib'

/**
 * Converts the "offset" prop of Popup, that is accepted in Popper.js format, to a Floating UI middleware.
 *
 * @param {Array|Function} offset - `[skidding, distance]` or a function that returns it.
 */
function createOffsetMiddleware(offset) {
  if (typeof offset === 'function') {
    return offsetMiddleware(({ placement, rects }) => {
      const [skidding = 0, distance = 0] =
        offset({ placement, popper: rects.floating, reference: rects.reference }) || []

      return { crossAxis: skidding, mainAxis: distance }
    })
  }

  const [skidding = 0, distance = 0] = offset

  return offsetMiddleware({ crossAxis: skidding, mainAxis: distance })
}

/**
 * Performs a position update when "dependencies" are not shallow equal.
 *
 * @param {Array} dependencies
 * @param {Function} update
 */
function usePositioningEffect(dependencies, update) {
  const previousDependencies = usePrevious(dependencies)

  useIsomorphicLayoutEffect(() => {
    update()
  }, [shallowEqual(previousDependencies, dependencies)])
}

/**
 * Positions its content relatively to a reference element, it passes props to a render function that
 * should be applied to an element that will be positioned.
 *
 * @param {Object} props
 * @param {Function} props.children - A render function, receives `{ placement, ref, style }`.
 * @param {Array} [props.dependencies] - A position will be updated if they are changed.
 * @param {Boolean} props.eventsEnabled - Updates a position on scroll and resize events.
 * @param {Array|Function} [props.offset]
 * @param {Boolean} props.pinned - Disables automatic repositioning.
 * @param {String} props.placement
 * @param {Array} [props.middleware] - Additional Floating UI middleware.
 * @param {Object} props.referenceElement - An element or a virtual element.
 * @param {Boolean} props.syncZIndex - Copies "z-index" of the content to a positioned element.
 * @param {Boolean} props.positionFixed
 */
export default function PopupPositioner(props) {
  const {
    children,
    dependencies,
    eventsEnabled,
    middleware = [],
    offset,
    pinned,
    placement: initialPlacement,
    positionFixed,
    referenceElement,
    syncZIndex,
  } = props

  const { floatingStyles, placement, refs, update } = useFloating({
    middleware: [
      offset && createOffsetMiddleware(offset),
      !pinned && flip(),
      offset && shift(),
      ...middleware,
    ].filter(Boolean),
    placement: initialPlacement,
    strategy: positionFixed ? 'fixed' : 'absolute',
    whileElementsMounted: eventsEnabled ? autoUpdate : undefined,
  })
  const [zIndex, setZIndex] = React.useState()

  useIsomorphicLayoutEffect(() => {
    refs.setPositionReference(referenceElement)
  }, [refs, referenceElement])

  usePositioningEffect(dependencies, update)

  // We are syncing zIndex from `.ui.popup` to avoid layering issues as in SUIR we are using an additional
  // `div` for positioning
  // https://github.com/Semantic-Org/Semantic-UI-React/issues/4083
  useIsomorphicLayoutEffect(() => {
    const content = refs.floating.current?.firstChild

    if (syncZIndex && content) {
      setZIndex(window.getComputedStyle(content).zIndex)
    }
  }, [])

  return children({
    placement,
    ref: refs.setFloating,
    style: syncZIndex && zIndex ? { ...floatingStyles, zIndex } : floatingStyles,
  })
}
