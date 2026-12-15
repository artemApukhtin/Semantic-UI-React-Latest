import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Select from 'src/addons/Select/Select'
import Dropdown from 'src/modules/Dropdown/Dropdown'
import * as common from 'test/specs/commonTests'

const requiredProps = {
  options: [],
}

describe('Select', () => {
  common.isConformant(Select, { requiredProps })
  common.hasSubcomponents(Select, [Dropdown.Divider, Dropdown.Header, Dropdown.Item, Dropdown.Menu])
  common.forwardsRef(Select, { requiredProps })

  it('renders a selection Dropdown', () => {
    const { container } = render(<Select {...requiredProps} />)
    const { container: dropdownContainer } = render(<Dropdown {...requiredProps} selection />)

    expect(container.firstElementChild).toHaveClass('ui', 'selection', 'dropdown')
    expect(container.firstElementChild.outerHTML).toBe(
      dropdownContainer.firstElementChild.outerHTML,
    )
  })
})
