import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import * as common from 'test/specs/commonTests'
import TableRow from 'src/collections/Table/TableRow'

const renderInTbody = (element) =>
  render(element, { container: document.body.appendChild(document.createElement('tbody')) })

describe('TableRow', () => {
  common.isConformant(TableRow)
  common.forwardsRef(TableRow, { tagName: 'tr' })
  common.forwardsRef(TableRow, { requiredProps: { children: <span /> }, tagName: 'tr' })
  common.rendersChildren(TableRow, {
    rendersContent: false,
  })

  common.implementsCreateMethod(TableRow)
  common.implementsTextAlignProp(TableRow, ['left', 'center', 'right'])
  common.implementsVerticalAlignProp(TableRow)

  common.propKeyOnlyToClassName(TableRow, 'active')
  common.propKeyOnlyToClassName(TableRow, 'disabled')
  common.propKeyOnlyToClassName(TableRow, 'error')
  common.propKeyOnlyToClassName(TableRow, 'negative')
  common.propKeyOnlyToClassName(TableRow, 'positive')
  common.propKeyOnlyToClassName(TableRow, 'warning')

  it('renders as a tr by default', () => {
    const { container } = renderInTbody(<TableRow />)

    expect(container.firstElementChild.tagName).toBe('TR')
  })

  describe('shorthand', () => {
    const cells = ['Name', 'Status', 'Notes']

    it('renders empty tr with no shorthand', () => {
      const { container } = renderInTbody(<TableRow />)

      expect(container.querySelectorAll('td')).toHaveLength(0)
    })

    it('renders the cells', () => {
      const { container } = renderInTbody(<TableRow cells={cells} />)
      const tds = container.querySelectorAll('td')

      expect(tds).toHaveLength(cells.length)
      tds.forEach((td, index) => {
        expect(td.textContent).toBe(cells[index])
      })
    })

    it('renders the cells using cellAs', () => {
      const { container } = renderInTbody(<TableRow cells={cells} cellAs='th' />)
      const row = container.firstElementChild

      expect(row.children).toHaveLength(cells.length)
      Array.from(row.children).forEach((cell) => {
        expect(cell.tagName).toBe('TH')
      })
    })
  })
})
