import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FormRadio from 'src/collections/Form/FormRadio'
import * as common from 'test/specs/commonTests'

describe('FormRadio', () => {
  common.isConformant(FormRadio, {
    ignoredTypingsProps: ['type'],
  })
  common.forwardsRef(FormRadio, { tagName: 'input' })

  it('renders a FormField with a Radio control', () => {
    const { container } = render(<FormRadio />)
    const field = container.firstElementChild

    expect(field.tagName).toBe('DIV')
    expect(field).toHaveClass('field')
    expect(field.firstElementChild).toHaveClass('ui', 'radio', 'checkbox')
    expect(field.querySelector('input')).toHaveAttribute('type', 'radio')
  })
})
