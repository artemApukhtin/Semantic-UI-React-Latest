import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import * as common from 'test/specs/commonTests'
import TableHeaderCell from 'src/collections/Table/TableHeaderCell'

describe('TableHeaderCell', () => {
  common.isConformant(TableHeaderCell)
  common.forwardsRef(TableHeaderCell, { tagName: 'th' })
  common.propKeyAndValueToClassName(TableHeaderCell, 'sorted', ['ascending', 'descending'])

  it('renders as a th by default', () => {
    const { container } = render(<TableHeaderCell />, {
      container: document.body.appendChild(document.createElement('tr')),
    })

    expect(container.firstElementChild.tagName).toBe('TH')
  })
})
