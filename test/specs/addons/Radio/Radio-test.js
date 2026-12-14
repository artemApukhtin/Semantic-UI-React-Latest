import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Radio from 'src/addons/Radio/Radio'
import Checkbox from 'src/modules/Checkbox/Checkbox'
import * as common from 'test/specs/commonTests'

describe('Radio', () => {
  common.isConformant(Radio)
  common.forwardsRef(Radio, { tagName: 'input' })

  it('renders a radio Checkbox', () => {
    const { container } = render(<Radio />)
    const { container: checkboxContainer } = render(<Checkbox radio type='radio' />)
    const root = container.firstElementChild

    expect(root).toHaveClass('ui', 'radio', 'checkbox')
    expect(root.querySelector('input')).toHaveAttribute('type', 'radio')
    expect(root.outerHTML).toBe(checkboxContainer.firstElementChild.outerHTML)
  })

  it('is not a radio when slider', () => {
    const { container } = render(<Radio slider />)

    expect(container.firstElementChild).toHaveClass('slider')
    expect(container.firstElementChild).not.toHaveClass('radio')
  })

  it('is not a radio when toggle', () => {
    const { container } = render(<Radio toggle />)

    expect(container.firstElementChild).toHaveClass('toggle')
    expect(container.firstElementChild).not.toHaveClass('radio')
  })
})
