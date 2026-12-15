import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Pagination from 'src/addons/Pagination/Pagination'
import PaginationItem from 'src/addons/Pagination/PaginationItem'
import * as common from 'test/specs/commonTests'

const requiredProps = {
  totalPages: 0,
}

const getItems = (container) => container.querySelectorAll('.ui.pagination.menu > .item')

describe('Pagination', () => {
  common.isConformant(Pagination, { requiredProps })
  common.forwardsRef(Pagination, { requiredProps, tagName: 'div' })
  common.hasSubcomponents(Pagination, [PaginationItem])

  describe('disabled', () => {
    it('is passed to an each item', () => {
      const { container } = render(<Pagination activePage={1} disabled totalPages={3} />)
      const items = getItems(container)

      expect(items).toHaveLength(7)
      items.forEach((item) => {
        expect(item).toHaveClass('disabled')
        expect(item).toHaveAttribute('aria-disabled', 'true')
      })
    })
  })

  describe('onPageChange', () => {
    it('is called with (e, data) when clicked on a pagination item', () => {
      const onPageChange = vi.fn()
      const onPageItemClick = vi.fn()

      const { container } = render(
        <Pagination
          activePage={1}
          onPageChange={onPageChange}
          pageItem={{ onClick: onPageItemClick }}
          totalPages={3}
        />,
      )

      fireEvent.click(getItems(container)[4])

      expect(onPageChange).toHaveBeenCalledTimes(1)
      expect(onPageChange).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ activePage: 3 }),
      )
      expect(onPageItemClick).toHaveBeenCalledTimes(1)
      expect(onPageItemClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ value: 3 }),
      )
    })

    it('will be omitted if occurred for the same pagination item as the current', () => {
      const onPageChange = vi.fn()
      const { container } = render(
        <Pagination
          activePage={1}
          firstItem={null}
          onPageChange={onPageChange}
          prevItem={null}
          totalPages={3}
        />,
      )

      fireEvent.click(getItems(container)[0])
      expect(onPageChange).not.toHaveBeenCalled()
    })

    it('will be omitted when item "type" is "ellipsisItem"', () => {
      const onPageChange = vi.fn()
      const { container } = render(
        <Pagination
          activePage={5}
          firstItem={null}
          onPageChange={onPageChange}
          prevItem={null}
          totalPages={10}
        />,
      )

      const ellipsisItem = getItems(container)[1]

      expect(ellipsisItem).toHaveTextContent('...')
      fireEvent.click(ellipsisItem)
      expect(onPageChange).not.toHaveBeenCalled()
    })
  })

  describe('activePage', () => {
    it('defaults to "1"', () => {
      const onPageChange = vi.fn()
      const { container } = render(<Pagination onPageChange={onPageChange} totalPages={3} />)
      const items = getItems(container)

      expect(items[2]).toHaveClass('active')
      expect(items[2]).toHaveTextContent('1')

      // "prevItem" points to page 1 (the current one): no page change
      fireEvent.click(items[1])
      expect(onPageChange).not.toHaveBeenCalled()

      // "nextItem" points to page 2
      fireEvent.click(items[5])
      expect(onPageChange).toHaveBeenCalledTimes(1)
      expect(onPageChange).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ activePage: 2 }),
      )
    })

    it('can be set via "defaultActivePage"', () => {
      const { container } = render(<Pagination defaultActivePage={2} totalPages={3} />)
      const items = getItems(container)

      expect(items[3]).toHaveClass('active')
      expect(items[3]).toHaveTextContent('2')
      expect(items[3]).toHaveAttribute('aria-current', 'true')
    })

    it('can be set via "activePage"', () => {
      const { container } = render(<Pagination activePage={2} totalPages={3} />)
      const items = getItems(container)

      expect(items[3]).toHaveClass('active')
      expect(items[3]).toHaveTextContent('2')
      expect(items[3]).toHaveAttribute('aria-current', 'true')
    })
  })
})
