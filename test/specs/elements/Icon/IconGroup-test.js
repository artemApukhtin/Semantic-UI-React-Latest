import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import IconGroup from 'src/elements/Icon/IconGroup'
import * as common from 'test/specs/commonTests'

describe('IconGroup', () => {
  common.isConformant(IconGroup)
  common.rendersChildren(IconGroup)

  it('renders as an <i> by default', () => {
    const { container } = render(<IconGroup />)

    expect(container.firstElementChild.tagName).toBe('I')
  })
})
