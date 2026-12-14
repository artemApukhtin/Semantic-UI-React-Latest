import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import Tab from 'src/modules/Tab/Tab'
import TabPane from 'src/modules/Tab/TabPane'
import * as common from 'test/specs/commonTests'

const getMenuItems = (container) => container.querySelectorAll('.ui.menu .item')

describe('Tab', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  common.isConformant(Tab)
  common.forwardsRef(Tab)
  common.forwardsRef(Tab, { requiredProps: { menu: { vertical: true } } })
  common.hasSubcomponents(Tab, [TabPane])

  const panes = [
    { menuItem: 'Tab 1', render: () => <Tab.Pane>Tab 1 Content</Tab.Pane> },
    { menuItem: 'Tab 2', render: () => <Tab.Pane>Tab 2 Content</Tab.Pane> },
    { menuItem: 'Tab 3', render: () => <Tab.Pane>Tab 3 Content</Tab.Pane> },
  ]

  describe('menu', () => {
    it('passes the props to the Menu', () => {
      const { container } = render(<Tab menu={{ 'data-foo': 'bar' }} />)

      expect(container.querySelector('.ui.menu')).toHaveAttribute('data-foo', 'bar')
    })

    it('has an item for every menuItem in panes', () => {
      const { container } = render(<Tab panes={panes} />)
      const items = getMenuItems(container)

      expect(items).toHaveLength(3)
      expect(items[0]).toHaveTextContent('Tab 1')
      expect(items[1]).toHaveTextContent('Tab 2')
      expect(items[2]).toHaveTextContent('Tab 3')
    })

    it('renders above the pane by default', () => {
      const { container } = render(<Tab panes={panes} />)
      const root = container.firstElementChild

      expect(root.children[0]).toHaveClass('ui', 'menu')
      expect(root.children[1]).toHaveClass('ui', 'segment', 'tab')
    })

    it("renders below the pane when attached='bottom'", () => {
      const { container } = render(<Tab menu={{ attached: 'bottom' }} panes={panes} />)
      const root = container.firstElementChild

      expect(root.children[0]).toHaveClass('ui', 'segment', 'tab')
      expect(root.children[1]).toHaveClass('ui', 'menu')
    })

    it("infers tabular's value from tab's menuPosition if tabular is set to true", () => {
      const menu = { fluid: true, vertical: true, tabular: true }
      const { container } = render(<Tab menu={menu} menuPosition='right' panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[1]).toHaveClass('column')
      expect(grid.children[1].children[0]).toHaveClass('ui', 'menu')
      expect(container.querySelector('.ui.menu')).toHaveClass('right', 'tabular')
    })

    it("does not infer tabular's value from tab's menuPosition if tabular is explicitly set", () => {
      const menu = { fluid: true, vertical: true, tabular: 'right' }
      const { container } = render(<Tab menu={menu} menuPosition='left' panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[0]).toHaveClass('column')
      expect(grid.children[0].children[0]).toHaveClass('ui', 'menu')
      expect(container.querySelector('.ui.menu')).toHaveClass('right', 'tabular')
    })

    it('renders right when tabular is set to right', () => {
      const menu = { fluid: true, vertical: true, tabular: 'right' }
      const { container } = render(<Tab menu={menu} panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[0]).toHaveClass('column')
      expect(grid.children[0].children[0]).toHaveClass('ui', 'segment', 'tab')
      expect(grid.children[1]).toHaveClass('column')
      expect(grid.children[1].children[0]).toHaveClass('ui', 'menu')
    })
  })

  describe('menuPosition', () => {
    it('renders left of the pane when set left', () => {
      const menu = { fluid: true, vertical: true }
      const { container } = render(<Tab menu={menu} menuPosition='left' panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[0]).toHaveClass('column')
      expect(grid.children[0].children[0]).toHaveClass('ui', 'menu')
      expect(grid.children[1]).toHaveClass('column')
      expect(grid.children[1].children[0]).toHaveClass('ui', 'segment', 'tab')
    })

    it("renders left of the pane when set 'left', even if tabular is right", () => {
      const menu = { fluid: true, vertical: true, tabular: 'right' }
      const { container } = render(<Tab menu={menu} menuPosition='left' panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[0]).toHaveClass('column')
      expect(grid.children[0].children[0]).toHaveClass('ui', 'menu')
      expect(grid.children[1]).toHaveClass('column')
      expect(grid.children[1].children[0]).toHaveClass('ui', 'segment', 'tab')
    })

    it("renders right of the pane when set 'right'", () => {
      const menu = { fluid: true, vertical: true }
      const { container } = render(<Tab menu={menu} menuPosition='right' panes={panes} />)
      const grid = container.firstElementChild.children[0]

      expect(grid).toHaveClass('ui', 'grid')
      expect(grid.children[0]).toHaveClass('column')
      expect(grid.children[0].children[0]).toHaveClass('ui', 'segment', 'tab')
      expect(grid.children[1]).toHaveClass('column')
      expect(grid.children[1].children[0]).toHaveClass('ui', 'menu')
    })
  })

  describe('activeIndex', () => {
    it('is passed to the Menu', () => {
      const { container } = render(<Tab panes={panes} activeIndex={123} />)

      // there is no item with index 123, so no item is active
      expect(getMenuItems(container)).toHaveLength(3)
      expect(container.querySelector('.ui.menu .item.active')).not.toBeInTheDocument()

      const { container: secondContainer } = render(<Tab panes={panes} activeIndex={1} />)
      const items = getMenuItems(secondContainer)

      expect(items[0]).not.toHaveClass('active')
      expect(items[1]).toHaveClass('active')
      expect(items[2]).not.toHaveClass('active')
    })

    it('is set when clicking an item', () => {
      const { container } = render(<Tab panes={panes} />)

      expect(container.querySelector('.tab')).toHaveTextContent('Tab 1')

      fireEvent.click(getMenuItems(container)[1])
      expect(container.querySelector('.tab')).toHaveTextContent('Tab 2 Content')
    })

    it('can be set via props', () => {
      const { container, rerender } = render(<Tab panes={panes} activeIndex={1} />)

      expect(container.querySelector('.tab')).toHaveTextContent('Tab 2 Content')

      rerender(<Tab panes={panes} activeIndex={2} />)
      expect(container.querySelector('.tab')).toHaveTextContent('Tab 3 Content')
    })

    it('determines which pane render method is called', () => {
      const activeIndex = 1
      const props = { activeIndex, panes }
      const renderSpy = vi.spyOn(panes[activeIndex], 'render')

      render(<Tab {...props} />)

      expect(renderSpy).toHaveBeenCalledTimes(1)
      expect(renderSpy).toHaveBeenCalledWith(expect.objectContaining(props))
    })
  })

  describe('onTabChange', () => {
    it('is called with (e, { ...props, activeIndex }) a menu item is clicked', () => {
      const activeIndex = 1
      const spy = vi.fn()
      const props = { onTabChange: spy, panes }

      const { container } = render(<Tab {...props} />)
      fireEvent.click(getMenuItems(container)[activeIndex])

      // Since React will have generated a key the returned tab won't match
      // exactly so match on the props instead.
      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy.mock.calls[0][0]).toHaveProperty('type', 'click')
      expect(spy.mock.calls[0][1]).toHaveProperty('activeIndex', 1)
      expect(spy.mock.calls[0][1]).toHaveProperty('onTabChange', spy)
      expect(spy.mock.calls[0][1]).toHaveProperty('panes', panes)
    })
    it('is called with the new proposed activeIndex, not the current', () => {
      const spy = vi.fn()

      const { container } = render(<Tab activeIndex={-1} onTabChange={spy} panes={panes} />)
      const items = getMenuItems(container)

      expect(spy).toHaveBeenCalledTimes(0)

      fireEvent.click(items[0])
      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy.mock.lastCall[1]).toHaveProperty('activeIndex', 0)

      fireEvent.click(items[1])
      expect(spy).toHaveBeenCalledTimes(2)
      expect(spy.mock.lastCall[1]).toHaveProperty('activeIndex', 1)

      fireEvent.click(items[2])
      expect(spy).toHaveBeenCalledTimes(3)
      expect(spy.mock.lastCall[1]).toHaveProperty('activeIndex', 2)
    })
  })

  describe('renderActiveOnly', () => {
    it('renders all tabs when false', () => {
      const textPanes = [{ pane: 'Tab 1' }, { pane: 'Tab 2' }, { pane: 'Tab 3' }]
      const { container } = render(<Tab panes={textPanes} renderActiveOnly={false} />)
      const items = container.querySelectorAll('.tab')

      expect(items).toHaveLength(3)
      expect(items[0]).toHaveTextContent('Tab 1')
      expect(items[1]).toHaveTextContent('Tab 2')
      expect(items[2]).toHaveTextContent('Tab 3')
    })
  })
})
