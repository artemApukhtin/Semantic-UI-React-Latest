import { render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Item from 'src/views/Item/Item'
import ItemContent from 'src/views/Item/ItemContent'
import ItemDescription from 'src/views/Item/ItemDescription'
import ItemExtra from 'src/views/Item/ItemExtra'
import ItemGroup from 'src/views/Item/ItemGroup'
import ItemHeader from 'src/views/Item/ItemHeader'
import ItemImage from 'src/views/Item/ItemImage'
import ItemMeta from 'src/views/Item/ItemMeta'
import * as common from 'test/specs/commonTests'

describe('Item', () => {
  common.isConformant(Item)
  common.forwardsRef(Item)
  common.forwardsRef(Item, { requiredProps: { children: <span /> } })
  common.forwardsRef(Item, { requiredProps: { content: faker.lorem.word() } })
  common.hasSubcomponents(Item, [
    ItemContent,
    ItemDescription,
    ItemExtra,
    ItemGroup,
    ItemHeader,
    ItemImage,
    ItemMeta,
  ])
  common.rendersChildren(Item, {
    rendersContent: false,
  })

  common.implementsShorthandProp(Item, {
    autoGenerateKey: false,
    propKey: 'image',
    ShorthandComponent: ItemImage,
    mapValueToProps: (val) => ({ src: val }),
  })

  describe('content prop', () => {
    it('renders ItemContent component', () => {
      const content = faker.hacker.phrase()
      const { container } = render(<Item content={content} />)

      expect(container.querySelector('.item > .content')).toHaveTextContent(content)
    })
  })

  describe('description prop', () => {
    it('renders ItemContent component', () => {
      const description = faker.hacker.phrase()
      const { container } = render(<Item description={description} />)

      expect(container.querySelector('.item > .content > .description')).toHaveTextContent(
        description,
      )
    })
  })

  describe('extra prop', () => {
    it('renders ItemContent component', () => {
      const extra = faker.hacker.phrase()
      const { container } = render(<Item extra={extra} />)

      expect(container.querySelector('.item > .content > .extra')).toHaveTextContent(extra)
    })
  })

  describe('header prop', () => {
    it('renders ItemContent component', () => {
      const header = faker.hacker.phrase()
      const { container } = render(<Item header={header} />)

      expect(container.querySelector('.item > .content > .header')).toHaveTextContent(header)
    })
  })

  describe('image prop', () => {
    it('renders ItemImage component', () => {
      const src = faker.image.imageUrl()
      const { container } = render(<Item image={src} />)

      expect(container.querySelector('.item > .image > img')).toHaveAttribute('src', src)
    })
  })

  describe('meta prop', () => {
    it('renders ItemContent component', () => {
      const meta = faker.hacker.phrase()
      const { container } = render(<Item meta={meta} />)

      expect(container.querySelector('.item > .content > .meta')).toHaveTextContent(meta)
    })
  })
})
