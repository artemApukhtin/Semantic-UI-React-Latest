import { render } from '@testing-library/react'
import * as React from 'react'
import * as ReactIs from 'react-is'
import { describe, expect, it, vi } from 'vitest'

import { consoleUtil } from 'test/utils'

/**
 * Assert a Component correctly implements a shorthand create method.
 * @param {React.ElementType} Component The component to test
 * @param {{ isMemoized?: Boolean, requiredProps?: Object, tagName?: string }} options
 */
export default function forwardsRef(Component, options = {}) {
  describe('forwardsRef', () => {
    const { isMemoized = false, requiredProps = {}, tagName = 'div' } = options
    const RootComponent = isMemoized ? Component.type : Component

    it('is produced by React.forwardRef() call', () => {
      expect(ReactIs.isForwardRef(<RootComponent {...requiredProps} />)).toBe(true)
    })

    it('a render function is anonymous', () => {
      const innerFunctionName = RootComponent.render.name

      // React 19 in development assigns "displayName" of forwardRef() component to its render function
      expect(['', RootComponent.displayName]).toContain(innerFunctionName)
    })

    it(`forwards ref to "${tagName}"`, () => {
      const ref = vi.fn()

      // render() can produce "validateNesting" error from React when elements like "td" are rendered
      consoleUtil.disableOnce()
      render(<Component {...requiredProps} ref={ref} />)

      expect(ref).toHaveBeenCalledTimes(1)
      expect(ref.mock.calls[0][0]).toHaveProperty('tagName', tagName.toUpperCase())
    })
  })
}
