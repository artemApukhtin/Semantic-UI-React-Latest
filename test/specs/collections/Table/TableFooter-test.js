import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import * as common from 'test/specs/commonTests'
import TableFooter from 'src/collections/Table/TableFooter'

describe('TableFooter', () => {
  common.isConformant(TableFooter)
  common.forwardsRef(TableFooter, { tagName: 'tfoot' })

  it('renders as a tfoot by default', () => {
    const { container } = render(<TableFooter />, {
      container: document.body.appendChild(document.createElement('table')),
    })

    expect(container.firstElementChild.tagName).toBe('TFOOT')
  })
})
