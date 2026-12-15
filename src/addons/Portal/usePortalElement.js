import * as React from 'react'

import { getElementRef, useMergedRefs } from '../../lib'

const REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref')

/**
 * Assigns merged ref to an existing element is possible or wraps it with an additional "div".
 *
 * @param {React.ReactNode} node
 * @param {React.Ref} userRef
 */
export default function usePortalElement(node, userRef) {
  const ref = useMergedRefs(getElementRef(node), userRef)

  if (React.isValidElement(node)) {
    if (node.type?.$$typeof === REACT_FORWARD_REF_TYPE) {
      return React.cloneElement(node, { ref })
    }

    if (typeof node.type === 'string') {
      return React.cloneElement(node, { ref })
    }
  }

  return (
    <div data-suir-portal='true' ref={ref}>
      {node}
    </div>
  )
}
