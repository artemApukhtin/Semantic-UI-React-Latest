import { render } from '@testing-library/react'
import _ from 'lodash'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Image from 'src/elements/Image/Image'
import ImageGroup from 'src/elements/Image/ImageGroup'
import { htmlImageProps, SUI } from 'src/lib'
import Dimmer from 'src/modules/Dimmer/Dimmer'
import * as common from 'test/specs/commonTests'

describe('Image', () => {
  common.isConformant(Image)

  common.forwardsRef(Image, { tagName: 'img' })
  common.forwardsRef(Image, {
    requiredProps: { as: 'div', children: <span /> },
    tagName: 'div',
  })
  common.forwardsRef(Image, {
    requiredProps: { as: 'div', content: <span /> },
    tagName: 'div',
  })
  common.forwardsRef(Image, {
    requiredProps: { label: faker.lorem.word() },
    tagName: 'img',
  })

  common.hasSubcomponents(Image, [ImageGroup])
  common.hasUIClassName(Image)
  common.rendersChildren(Image)

  common.implementsCreateMethod(Image)
  common.implementsLabelProp(Image, { autoGenerateKey: false })
  common.implementsShorthandProp(Image, {
    autoGenerateKey: false,
    propKey: 'dimmer',
    ShorthandComponent: Dimmer,
    mapValueToProps: (val) => ({ content: val }),
  })
  common.implementsVerticalAlignProp(Image)

  common.propKeyAndValueToClassName(Image, 'floated', SUI.FLOATS)

  common.propKeyOnlyToClassName(Image, 'avatar')
  common.propKeyOnlyToClassName(Image, 'bordered')
  common.propKeyOnlyToClassName(Image, 'centered')
  common.propKeyOnlyToClassName(Image, 'circular')
  common.propKeyOnlyToClassName(Image, 'disabled')
  common.propKeyOnlyToClassName(Image, 'fluid')
  common.propKeyOnlyToClassName(Image, 'hidden')
  common.propKeyOnlyToClassName(Image, 'inline')
  common.propKeyOnlyToClassName(Image, 'rounded')

  common.propKeyOrValueAndKeyToClassName(Image, 'spaced', ['left', 'right'])

  common.propValueOnlyToClassName(Image, 'size', SUI.SIZES)

  describe('as', () => {
    it('renders "i" by default', () => {
      const { container } = render(<Image />)

      expect(container.firstElementChild.tagName).toBe('IMG')
    })
  })

  describe('href', () => {
    it('renders an a tag', () => {
      const { container } = render(<Image href='http://example.com' />)

      expect(container.firstElementChild.tagName).toBe('A')
      expect(container.firstElementChild).toHaveAttribute('href', 'http://example.com')
    })
  })

  describe('image props', () => {
    _.forEach(htmlImageProps, (propName) => {
      it(`keeps "${propName}" on root element by default`, () => {
        const { container } = render(<Image {...{ [propName]: 'foo' }} />)
        const root = container.firstElementChild

        expect(root.tagName).toBe('IMG')
        expect(root).toHaveAttribute(propName.toLowerCase(), 'foo')
      })

      it(`passes "${propName}" to the img tag when wrapped`, () => {
        const { container } = render(<Image wrapped {...{ [propName]: 'foo' }} />)

        expect(container.firstElementChild).not.toHaveAttribute(propName.toLowerCase())
        expect(container.querySelector('img')).toHaveAttribute(propName.toLowerCase(), 'foo')
      })
    })
  })

  describe('ui', () => {
    it('is true by default', () => {
      const { container } = render(<Image />)

      expect(container.firstElementChild).toHaveClass('ui')
    })
    it('adds the "ui" className when true', () => {
      const { container } = render(<Image ui />)

      expect(container.firstElementChild).toHaveClass('ui')
    })
    it('removes the "ui" className when false', () => {
      const { container } = render(<Image ui={false} />)

      expect(container.firstElementChild).not.toHaveClass('ui')
    })
  })

  describe('wrapped', () => {
    it('renders an div tag when true', () => {
      const { container } = render(<Image wrapped />)

      expect(container.firstElementChild.tagName).toBe('DIV')
    })
  })
})
