import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ListIcon from 'src/elements/List/ListIcon'
import * as common from 'test/specs/commonTests'

describe('ListIcon', () => {
  common.isConformant(ListIcon)
  common.implementsVerticalAlignProp(ListIcon)

  it('returns Icon component', () => {
    const { container } = render(<ListIcon />)
    const root = container.firstElementChild

    expect(root.tagName).toBe('I')
    expect(root).toHaveClass('icon')
    expect(root).toHaveAttribute('aria-hidden', 'true')
  })
})
