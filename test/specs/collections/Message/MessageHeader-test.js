import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import MessageHeader from 'src/collections/Message/MessageHeader'
import * as common from 'test/specs/commonTests'

describe('MessageHeader', () => {
  common.isConformant(MessageHeader)
  common.forwardsRef(MessageHeader)
  common.implementsCreateMethod(MessageHeader)
  common.rendersChildren(MessageHeader)

  it('renders an div tag', () => {
    const { container } = render(<MessageHeader />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  it('has className header', () => {
    const { container } = render(<MessageHeader />)

    expect(container.firstElementChild).toHaveClass('header')
  })
})
