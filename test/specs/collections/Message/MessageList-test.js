import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import MessageList from 'src/collections/Message/MessageList'
import * as common from 'test/specs/commonTests'

describe('MessageList', () => {
  common.isConformant(MessageList)
  common.forwardsRef(MessageList, { tagName: 'ul' })
  common.implementsCreateMethod(MessageList)
  common.rendersChildren(MessageList, {
    rendersContent: false,
  })

  it('renders an ul tag', () => {
    const { container } = render(<MessageList />)

    expect(container.firstElementChild.tagName).toBe('UL')
  })

  it('has className list', () => {
    const { container } = render(<MessageList />)

    expect(container.firstElementChild).toHaveClass('list')
  })

  describe('items', () => {
    it('creates MessageItem children', () => {
      const items = ['foo', 'bar', 'baz']
      const { container } = render(<MessageList items={items} />)
      const root = container.firstElementChild

      expect(root.children).toHaveLength(3)
      expect(root.querySelectorAll('li.content')).toHaveLength(3)

      expect(root.children[0].textContent).toBe(items[0])

      expect(root.children[1].textContent).toBe(items[1])

      expect(root.children[2].textContent).toBe(items[2])
    })
  })
})
