import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FormDropdown from 'src/collections/Form/FormDropdown'
import * as common from 'test/specs/commonTests'

describe('FormDropdown', () => {
  common.isConformant(FormDropdown, { ignoredTypingsProps: ['error'] })
  common.labelImplementsHtmlForProp(FormDropdown)
  common.forwardsRef(FormDropdown)

  it('renders a FormField with a Dropdown control', () => {
    const { container } = render(<FormDropdown />)
    const field = container.firstElementChild

    expect(field.tagName).toBe('DIV')
    expect(field).toHaveClass('field')
    expect(field.firstElementChild).toHaveClass('ui', 'dropdown')
    expect(field.firstElementChild).not.toHaveClass('selection')
  })
})
