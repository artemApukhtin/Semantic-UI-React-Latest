import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Menu from 'src/collections/Menu/Menu'
import MenuItem from 'src/collections/Menu/MenuItem'
import MenuHeader from 'src/collections/Menu/MenuHeader'
import MenuMenu from 'src/collections/Menu/MenuMenu'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'

describe('Menu', () => {
  common.isConformant(Menu)
  common.hasSubcomponents(Menu, [MenuHeader, MenuItem, MenuMenu])
  common.hasUIClassName(Menu)
  common.rendersChildren(Menu, {
    rendersContent: false,
  })

  common.implementsWidthProp(Menu, SUI.WIDTHS, {
    canEqual: false,
    propKey: 'widths',
  })

  common.propKeyAndValueToClassName(Menu, 'fixed', ['left', 'right', 'bottom', 'top'])

  common.propKeyOnlyToClassName(Menu, 'borderless')
  common.propKeyOnlyToClassName(Menu, 'compact')
  common.propKeyOnlyToClassName(Menu, 'fluid')
  common.propKeyOnlyToClassName(Menu, 'inverted')
  common.propKeyOnlyToClassName(Menu, 'pagination')
  common.propKeyOnlyToClassName(Menu, 'pointing')
  common.propKeyOnlyToClassName(Menu, 'secondary')
  common.propKeyOnlyToClassName(Menu, 'stackable')
  common.propKeyOnlyToClassName(Menu, 'text')
  common.propKeyOnlyToClassName(Menu, 'vertical')

  common.propKeyOrValueAndKeyToClassName(Menu, 'attached', ['top', 'bottom'])
  common.propKeyOrValueAndKeyToClassName(Menu, 'floated', ['right'])
  common.propKeyOrValueAndKeyToClassName(Menu, 'icon', ['labeled'])
  common.propKeyOrValueAndKeyToClassName(Menu, 'tabular', ['right'])

  common.propValueOnlyToClassName(Menu, 'color', SUI.COLORS)
  common.propValueOnlyToClassName(Menu, 'size', _.without(SUI.SIZES, 'medium', 'big'))

  it('renders a `div` by default', () => {
    const { container } = render(<Menu />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  describe('activeIndex', () => {
    const items = [
      { key: 'home', name: 'home' },
      { key: 'users', name: 'users' },
    ]

    it('is null by default', () => {
      const { container } = render(<Menu items={items} />)

      expect(container.querySelector('.active')).toBeNull()
    })

    it('is set when clicking an item', () => {
      const { container } = render(<Menu items={items} />)

      fireEvent.click(container.querySelectorAll('.item')[1])

      expect(container.querySelectorAll('.item')[1]).toHaveClass('active')
      expect(container.querySelectorAll('.item')[0]).not.toHaveClass('active')
    })

    it('works as a string', () => {
      const { container } = render(<Menu items={items} activeIndex={1} />)

      expect(container.querySelectorAll('.item')[1]).toHaveClass('active')
    })
  })

  describe('items', () => {
    let spy
    let children

    beforeEach(() => {
      spy = vi.fn()
      const items = [
        { key: 'home', name: 'home', onClick: spy, 'data-foo': 'something' },
        { key: 'users', name: 'users', active: true, 'data-foo': 'something' },
      ]
      const { container } = render(<Menu items={items} />)

      children = container.querySelectorAll('.item')
    })

    it('renders children', () => {
      expect(children).toHaveLength(2)
      expect(children[0].textContent).toBe('Home')
      expect(children[1].textContent).toBe('Users')
    })

    it('onClick can omitted', () => {
      const click = () => fireEvent.click(children[children.length - 1])
      expect(click).not.toThrow()
    })

    it('passes onClick handler', () => {
      const props = { name: 'home', index: 0 }

      fireEvent.click(children[0])

      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining(props),
      )
    })

    it('passes arbitrary props', () => {
      children.forEach((item) => expect(item).toHaveAttribute('data-foo', 'something'))
    })
  })

  describe('onItemClick', () => {
    it('is called with (e, { name, index }) when clicked', () => {
      const onClick = vi.fn()
      const onItemClick = vi.fn()

      const items = [
        { key: 'home', name: 'home' },
        { key: 'users', name: 'users', onClick },
      ]
      const matchProps = { index: 1, name: 'users' }

      const { container } = render(<Menu items={items} onItemClick={onItemClick} />)

      fireEvent.click(container.querySelectorAll('.item')[1])

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining(matchProps),
      )
      expect(onItemClick).toHaveBeenCalledTimes(1)
      expect(onItemClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining(matchProps),
      )
    })
  })
})
