import { render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Header from 'src/elements/Header/Header'
import HeaderContent from 'src/elements/Header/HeaderContent'
import HeaderSubheader from 'src/elements/Header/HeaderSubheader'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'

describe('Header', () => {
  common.hasUIClassName(Header)
  common.forwardsRef(Header, { requiredProps: { children: <span /> } })
  common.forwardsRef(Header, { requiredProps: { icon: 'book' } })
  common.hasSubcomponents(Header, [HeaderContent, HeaderSubheader])
  common.rendersChildren(Header)

  common.implementsIconProp(Header, { autoGenerateKey: false })
  common.implementsImageProp(Header, { autoGenerateKey: false })
  common.implementsShorthandProp(Header, {
    autoGenerateKey: false,
    propKey: 'subheader',
    ShorthandComponent: HeaderSubheader,
    mapValueToProps: (val) => ({ content: val }),
  })
  common.implementsTextAlignProp(Header)

  common.propKeyAndValueToClassName(Header, 'floated', SUI.FLOATS)

  common.propKeyOnlyToClassName(Header, 'block')
  common.propKeyOnlyToClassName(Header, 'disabled')
  common.propKeyOnlyToClassName(Header, 'dividing')
  common.propKeyOnlyToClassName(Header, 'inverted')
  common.propKeyOnlyToClassName(Header, 'sub')

  common.propKeyOrValueAndKeyToClassName(Header, 'attached', ['top', 'bottom'])

  common.propValueOnlyToClassName(Header, 'color', SUI.COLORS)
  common.propValueOnlyToClassName(Header, 'size', _.without(SUI.SIZES, 'big', 'massive', 'mini'))

  describe('icon', () => {
    it('adds an icon class when true', () => {
      const { container } = render(<Header icon />)

      expect(container.firstElementChild).toHaveClass('icon')
    })
    it('does not add an icon class given a name', () => {
      const { container } = render(<Header icon='user' />)

      expect(container.firstElementChild).not.toHaveClass('icon')
    })
  })

  describe('image', () => {
    it('adds an image class when true', () => {
      const { container } = render(<Header image />)

      expect(container.firstElementChild).toHaveClass('image')
    })
    it('does not add an Image when true', () => {
      const { container } = render(<Header image />)
      const header = container.firstElementChild

      // Heads up! The root itself has "ui image header" classes, only descendants should be checked
      expect(header).toHaveClass('ui', 'image', 'header')
      expect(header.querySelector('img')).toBeNull()
      expect(header.querySelector('.ui.image')).toBeNull()
      expect(header).toBeEmptyDOMElement()
    })
  })

  describe('content', () => {
    it('is wrapped in HeaderContent when there is an image src', () => {
      const { container } = render(<Header image='/images/wireframe/image.png' content='Bar' />)

      expect(container.firstElementChild.querySelector(':scope > .content')).toHaveTextContent(
        'Bar',
      )
    })
    it('is wrapped in HeaderContent when there is an icon name', () => {
      const { container } = render(<Header icon='users' content='Friends' />)

      expect(container.firstElementChild.querySelector(':scope > .content')).toHaveTextContent(
        'Friends',
      )
    })
    it('is not wrapped in HeaderContent when icon is true', () => {
      const { container } = render(<Header icon content='Friends' />)

      expect(container.firstElementChild).toHaveTextContent('Friends')
      expect(container.querySelector('.content')).toBeNull()
    })
  })

  describe('subheader', () => {
    it('adds HeaderSubheader as child when there is an icon', () => {
      const text = faker.hacker.phrase()

      const { container } = render(<Header icon='user' subheader={text} />)

      expect(container.querySelector('.content > .sub.header').textContent).toBe(text)
    })
    it('adds HeaderSubheader as child when there is an image', () => {
      const text = faker.hacker.phrase()

      const { container } = render(<Header image='/images/wireframe/image.png' subheader={text} />)

      expect(container.querySelector('.content > .sub.header').textContent).toBe(text)
    })
  })
})
