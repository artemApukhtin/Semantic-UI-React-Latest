import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FormCheckbox from 'src/collections/Form/FormCheckbox'
import * as common from 'test/specs/commonTests'

describe('FormCheckbox', () => {
  common.isConformant(FormCheckbox, {
    ignoredTypingsProps: ['type'],
  })

  it('renders a FormField with a Checkbox control', () => {
    const { container } = render(<FormCheckbox />)
    const field = container.firstElementChild

    expect(field.tagName).toBe('DIV')
    expect(field).toHaveClass('field')
    expect(field.firstElementChild).toHaveClass('ui', 'checkbox')
    expect(field.firstElementChild).not.toHaveClass('radio')
    expect(field.querySelector('input')).toHaveAttribute('type', 'checkbox')
  })

  common.forwardsRef(FormCheckbox, { tagName: 'input' })
})
