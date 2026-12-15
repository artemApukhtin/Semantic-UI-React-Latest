import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import { SUI } from 'src/lib'
import Card from 'src/views/Card/Card'
import CardContent from 'src/views/Card/CardContent'
import CardDescription from 'src/views/Card/CardDescription'
import CardGroup from 'src/views/Card/CardGroup'
import CardHeader from 'src/views/Card/CardHeader'
import CardMeta from 'src/views/Card/CardMeta'
import * as common from 'test/specs/commonTests'

describe('Card', () => {
  common.isConformant(Card)

  common.forwardsRef(Card)
  common.forwardsRef(Card, { requiredProps: { children: <span /> } })
  common.forwardsRef(Card, { requiredProps: { content: faker.lorem.word() } })

  common.hasSubcomponents(Card, [CardContent, CardDescription, CardGroup, CardHeader, CardMeta])
  common.hasUIClassName(Card)
  common.rendersChildren(Card)

  common.propKeyOnlyToClassName(Card, 'centered')
  common.propKeyOnlyToClassName(Card, 'fluid')
  common.propKeyOnlyToClassName(Card, 'link')
  common.propKeyOnlyToClassName(Card, 'raised')

  common.propValueOnlyToClassName(Card, 'color', SUI.COLORS)

  it('renders a <div> by default', () => {
    const { container } = render(<Card />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  describe('href', () => {
    it('renders an <a> with an href attr', () => {
      const url = faker.internet.url()
      const { container } = render(<Card href={url} />)

      expect(container.firstElementChild.tagName).toBe('A')
      expect(container.firstElementChild).toHaveAttribute('href', url)
    })
  })

  describe('onClick', () => {
    it('renders <a> instead of <div>', () => {
      const handleClick = vi.fn()
      const { container } = render(<Card onClick={handleClick} />)

      expect(container.firstElementChild.tagName).toBe('A')
    })

    it('is called with (e, data) when clicked', () => {
      const onClick = vi.fn()
      const { container } = render(<Card onClick={onClick} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ type: 'click' }), {
        onClick,
      })
    })
  })

  describe('extra', () => {
    it('renders a CardContent', () => {
      const extra = faker.hacker.phrase()
      const { container } = render(<Card extra={extra} />)
      const content = container.querySelector('.card > .extra.content')

      expect(content).toBeInTheDocument()
      expect(content).toHaveTextContent(extra)
    })
  })
})
