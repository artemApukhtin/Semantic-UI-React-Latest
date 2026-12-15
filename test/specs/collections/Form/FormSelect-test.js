import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FormSelect from 'src/collections/Form/FormSelect'
import * as common from 'test/specs/commonTests'

const requiredProps = {
  options: [],
}

describe('FormSelect', () => {
  common.isConformant(FormSelect, { requiredProps, ignoredTypingsProps: ['error'] })
  common.labelImplementsHtmlForProp(FormSelect, { requiredProps })
  common.forwardsRef(FormSelect, { requiredProps })

  it('renders a FormField with a Select control', () => {
    const { container } = render(<FormSelect {...requiredProps} />)
    const field = container.firstElementChild

    expect(field.tagName).toBe('DIV')
    expect(field).toHaveClass('field')
    expect(field.firstElementChild).toHaveClass('ui', 'selection', 'dropdown')
  })
})
