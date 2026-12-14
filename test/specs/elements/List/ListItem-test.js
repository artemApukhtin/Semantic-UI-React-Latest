import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import ListItem from 'src/elements/List/ListItem'
import ListContent from 'src/elements/List/ListContent'
import * as common from 'test/specs/commonTests'

describe('ListItem', () => {
  common.isConformant(ListItem)
  common.forwardsRef(ListItem)
  common.forwardsRef(ListItem, { requiredProps: { children: <span /> } })
  common.forwardsRef(ListItem, { requiredProps: { image: '/images/wireframe/image.png' } })
  common.rendersChildren(ListItem)

  common.propKeyOnlyToClassName(ListItem, 'active')
  common.propKeyOnlyToClassName(ListItem, 'disabled')

  describe('as', () => {
    it('omits className `list` when rendered as `li`', () => {
      const { container } = render(<ListItem as='li' />)

      expect(container.firstElementChild).not.toHaveClass('item')
    })
  })

  describe('onClick', () => {
    it('is called with (e, data) when clicked', () => {
      const onClick = vi.fn()
      const props = { onClick, 'data-foo': 'bar' }

      const { container } = render(<ListItem {...props} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining(props),
      )
    })

    it('is not called when is disabled', () => {
      const onClick = vi.fn()

      const { container } = render(<ListItem disabled onClick={onClick} />)

      fireEvent.click(container.firstElementChild)
      expect(onClick).toHaveBeenCalledTimes(0)
    })
  })

  describe('value', () => {
    it('adds data attribute by default', () => {
      const value = faker.hacker.phrase()

      const { container } = render(<ListItem value={value} />)

      expect(container.firstElementChild).toHaveAttribute('data-value', value)
    })

    it('adds attribute when rendered as `li`', () => {
      const value = faker.hacker.phrase()

      const { container } = render(<ListItem as='li' value={value} />)

      expect(container.firstElementChild).toHaveAttribute('value', value)
    })
  })

  describe('shorthand', () => {
    afterEach(() => {
      vi.restoreAllMocks()
    })

    const baseProps = {
      content: faker.hacker.phrase(),
      description: faker.hacker.phrase(),
      header: faker.hacker.phrase(),
    }

    it('renders without wrapping ListContent', () => {
      const { container } = render(<ListItem {...baseProps} />)
      const root = container.firstElementChild

      expect(root.querySelectorAll('.content')).toHaveLength(0)
      expect(root.querySelector(':scope > .header')).toHaveTextContent(baseProps.header)
      expect(root.querySelector(':scope > .description')).toHaveTextContent(baseProps.description)
      expect(root).toHaveTextContent(baseProps.content)
    })

    it('renders without wrapping ListContent when content passed as element', () => {
      const spy = vi.spyOn(ListContent, 'create')
      const { container } = render(<ListItem {...baseProps} content={<div />} />)

      expect(spy).not.toHaveBeenCalled()
      expect(container.querySelectorAll('.content')).toHaveLength(0)
    })

    it('renders wrapping ListContent when content passed as props', () => {
      const { container } = render(<ListItem content={baseProps} />)
      const contents = container.firstElementChild.querySelectorAll(':scope > .content')

      expect(contents).toHaveLength(1)
      expect(contents[0]).toHaveTextContent(baseProps.content)
    })

    _.each(baseProps, (value, key) => {
      it(`renders wrapping ListContent when icon and ${key} present`, () => {
        const { container } = render(<ListItem {..._.pick(baseProps, key)} icon='user' />)
        const root = container.firstElementChild
        const contents = root.querySelectorAll(':scope > .content')

        expect(root.querySelectorAll(':scope > i.user.icon')).toHaveLength(1)
        expect(contents).toHaveLength(1)
        expect(contents[0]).toHaveTextContent(value)
      })

      it(`renders wrapping ListContent when image and ${key} present`, () => {
        const { container } = render(
          <ListItem {..._.pick(baseProps, key)} image='/images/wireframe/image.png' />,
        )
        const root = container.firstElementChild
        const contents = root.querySelectorAll(':scope > .content')

        expect(root.querySelectorAll(':scope > img.ui.image')).toHaveLength(1)
        expect(contents).toHaveLength(1)
        expect(contents[0]).toHaveTextContent(value)
      })
    })
  })

  describe('role', () => {
    it('adds role=listitem', () => {
      const { container } = render(<ListItem />)

      expect(container.firstElementChild).toHaveAttribute('role', 'listitem')
    })

    it('adds role=listitem with children', () => {
      const { container } = render(
        <ListItem>
          <div>Test</div>
        </ListItem>,
      )

      expect(container.firstElementChild).toHaveAttribute('role', 'listitem')
    })

    it('adds role=listitem with content', () => {
      const { container } = render(<ListItem content={<div />} />)

      expect(container.firstElementChild).toHaveAttribute('role', 'listitem')
    })

    it('adds role=listitem with icon', () => {
      const { container } = render(<ListItem icon='user' />)

      expect(container.firstElementChild).toHaveAttribute('role', 'listitem')
    })

    it('allows role override without children', () => {
      const { container } = render(<ListItem role='option' />)

      expect(container.firstElementChild).toHaveAttribute('role', 'option')
    })

    it('allows role override with children', () => {
      const { container } = render(
        <ListItem role='option'>
          <div>Test</div>
        </ListItem>,
      )

      expect(container.firstElementChild).toHaveAttribute('role', 'option')
    })

    it('allows role override with content', () => {
      const { container } = render(<ListItem role='option' content={<div />} />)

      expect(container.firstElementChild).toHaveAttribute('role', 'option')
    })

    it('allows role override with icon', () => {
      const { container } = render(<ListItem role='option' icon='user' />)

      expect(container.firstElementChild).toHaveAttribute('role', 'option')
    })
  })
})
