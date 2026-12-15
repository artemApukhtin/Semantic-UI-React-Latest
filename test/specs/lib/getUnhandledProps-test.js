import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import { getUnhandledProps } from 'src/lib'

// We spread the unhandled props onto the rendered result.
// Then, we can test the props of the rendered result.
// This is the intended usage of the util.
function TestComponent(props) {
  return <div {...getUnhandledProps(TestComponent, props)} />
}

describe('getUnhandledProps', () => {
  it('removes the proprietary childKey prop', () => {
    // React would warn about an unknown `childKey` DOM prop if it was not removed
    const { container } = render(<TestComponent childKey={1} />)

    expect(container.firstElementChild).not.toHaveAttribute('childKey')
    expect(container.firstElementChild).not.toHaveAttribute('childkey')
  })

  it('leaves props that are not defined in handledProps', () => {
    const { container } = render(<TestComponent data-leave-this='it is unhandled' />)

    expect(container.firstElementChild).toHaveAttribute('data-leave-this', 'it is unhandled')
  })

  it('removes props defined in handledProps', () => {
    TestComponent.handledProps = ['data-remove-me']
    const { container } = render(<TestComponent data-remove-me='it is handled' />)

    expect(container.firstElementChild).not.toHaveAttribute('data-remove-me')
  })
})
