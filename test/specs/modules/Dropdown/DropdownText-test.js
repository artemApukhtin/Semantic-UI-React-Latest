import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import DropdownText from 'src/modules/Dropdown/DropdownText'
import * as common from 'test/specs/commonTests'

describe('DropdownText', () => {
  common.isConformant(DropdownText)
  common.forwardsRef(DropdownText)
  common.rendersChildren(DropdownText)

  it('aria attributes', () => {
    const { container } = render(<DropdownText />)
    const root = container.firstElementChild

    expect(root).toHaveAttribute('aria-live', 'polite')
    expect(root).toHaveAttribute('aria-atomic', 'true')
    expect(root).toHaveAttribute('role', 'alert')
  })
})
