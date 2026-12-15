import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FormButton from 'src/collections/Form/FormButton'
import * as common from 'test/specs/commonTests'

describe('FormButton', () => {
  common.isConformant(FormButton, {
    ignoredTypingsProps: ['label'],
  })
  common.labelImplementsHtmlForProp(FormButton)

  it('renders a FormField with a Button control', () => {
    const { container } = render(<FormButton />)
    const field = container.firstElementChild

    expect(field.tagName).toBe('DIV')
    expect(field).toHaveClass('field')
    expect(field.firstElementChild.tagName).toBe('BUTTON')
    expect(field.firstElementChild).toHaveClass('ui', 'button')
  })

  common.forwardsRef(FormButton, { tagName: 'button' })
})
