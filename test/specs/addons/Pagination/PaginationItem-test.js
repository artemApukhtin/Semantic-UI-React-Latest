import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import PaginationItem from 'src/addons/Pagination/PaginationItem'
import * as common from 'test/specs/commonTests'

describe('PaginationItem', () => {
  common.isConformant(PaginationItem)
  common.forwardsRef(PaginationItem, { tagName: 'a' })
  common.implementsCreateMethod(PaginationItem)

  describe('active', () => {
    it('is "undefined" by default', () => {
      const { container } = render(<PaginationItem />)

      expect(container.firstElementChild).not.toHaveClass('active')
      expect(container.firstElementChild).not.toHaveAttribute('aria-current')
    })

    it('can pass its value', () => {
      const { container } = render(<PaginationItem active />)

      expect(container.firstElementChild).toHaveClass('active')
    })
  })

  describe('aria-current', () => {
    it('matches the values of "active" prop by default', () => {
      const { container } = render(<PaginationItem active />)

      expect(container.firstElementChild).toHaveAttribute('aria-current', 'true')
    })

    it('can be overridden', () => {
      const { container } = render(<PaginationItem active aria-current={false} />)

      expect(container.firstElementChild).toHaveAttribute('aria-current', 'false')
    })
  })

  describe('disabled', () => {
    it('is "false" by default', () => {
      const { container } = render(<PaginationItem />)

      expect(container.firstElementChild).not.toHaveClass('disabled')
      expect(container.firstElementChild).toHaveAttribute('aria-disabled', 'false')
    })

    it('is "true" when "type" is "ellipsisItem"', () => {
      const { container } = render(<PaginationItem type='ellipsisItem' />)

      expect(container.firstElementChild).toHaveClass('disabled')
      expect(container.firstElementChild).toHaveAttribute('aria-disabled', 'true')
    })

    it('can be overridden', () => {
      const { container } = render(<PaginationItem disabled />)

      expect(container.firstElementChild).toHaveClass('disabled')
      expect(container.firstElementChild).toHaveAttribute('aria-disabled', 'true')
    })
  })

  describe('onClick', () => {
    it('is called with (e, props) when clicked', () => {
      const onClick = vi.fn()
      const { container } = render(<PaginationItem onClick={onClick} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ type: 'click' }), {
        onClick,
      })
    })

    it('is called with (e, props) when "Enter" is pressed', () => {
      const onClick = vi.fn()
      const { container } = render(<PaginationItem onClick={onClick} />)

      fireEvent.keyDown(container.firstElementChild, { key: 'Enter', keyCode: 13 })

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'keydown', key: 'Enter' }),
        { onClick },
      )
    })
  })

  describe('onKeyDown', () => {
    it('is called with (e, props) when clicked', () => {
      const onKeyDown = vi.fn()
      const { container } = render(<PaginationItem onKeyDown={onKeyDown} />)

      fireEvent.keyDown(container.firstElementChild, { key: 'Enter', keyCode: 13 })

      expect(onKeyDown).toHaveBeenCalledTimes(1)
      expect(onKeyDown).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'keydown', key: 'Enter' }),
        { onKeyDown },
      )
    })
  })

  describe('tabIndex', () => {
    it('is "0" by default', () => {
      const { container } = render(<PaginationItem />)

      expect(container.firstElementChild).toHaveAttribute('tabindex', '0')
    })

    it('is "-1" when "type" is "ellipsisItem"', () => {
      const { container } = render(<PaginationItem type='ellipsisItem' />)

      expect(container.firstElementChild).toHaveAttribute('tabindex', '-1')
    })

    it('can be overridden', () => {
      const { container } = render(<PaginationItem tabIndex={5} />)

      expect(container.firstElementChild).toHaveAttribute('tabindex', '5')
    })
  })
})
