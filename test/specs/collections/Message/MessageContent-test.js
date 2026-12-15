import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import MessageContent from 'src/collections/Message/MessageContent'
import * as common from 'test/specs/commonTests'

describe('MessageContent', () => {
  common.isConformant(MessageContent)
  common.forwardsRef(MessageContent)
  common.rendersChildren(MessageContent)

  it('renders an div tag', () => {
    const { container } = render(<MessageContent />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  it('has className content', () => {
    const { container } = render(<MessageContent />)

    expect(container.firstElementChild).toHaveClass('content')
  })
})
