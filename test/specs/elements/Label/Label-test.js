import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Label from 'src/elements/Label/Label'
import LabelDetail from 'src/elements/Label/LabelDetail'
import LabelGroup from 'src/elements/Label/LabelGroup'
import * as common from 'test/specs/commonTests'
import { SUI } from 'src/lib'

describe('Label', () => {
  common.isConformant(Label)
  common.forwardsRef(Label)
  common.forwardsRef(Label, { requiredProps: { children: <span /> } })
  common.hasSubcomponents(Label, [LabelDetail, LabelGroup])
  common.hasUIClassName(Label)
  common.rendersChildren(Label)

  common.implementsCreateMethod(Label)
  common.implementsIconProp(Label, { autoGenerateKey: false })
  common.implementsImageProp(Label, { autoGenerateKey: false })
  common.implementsShorthandProp(Label, {
    autoGenerateKey: false,
    propKey: 'detail',
    ShorthandComponent: LabelDetail,
    mapValueToProps: (val) => ({ content: val }),
  })

  common.propKeyAndValueToClassName(Label, 'attached', [
    'top',
    'bottom',
    'top right',
    'top left',
    'bottom left',
    'bottom right',
  ])

  common.propKeyOnlyToClassName(Label, 'active')
  common.propKeyOnlyToClassName(Label, 'basic')
  common.propKeyOnlyToClassName(Label, 'circular')
  common.propKeyOnlyToClassName(Label, 'empty')
  common.propKeyOnlyToClassName(Label, 'floating')
  common.propKeyOnlyToClassName(Label, 'horizontal')
  common.propKeyOnlyToClassName(Label, 'prompt')
  common.propKeyOnlyToClassName(Label, 'tag')

  common.propKeyOrValueAndKeyToClassName(Label, 'corner', ['left', 'right'])
  common.propKeyOrValueAndKeyToClassName(Label, 'ribbon', ['right'])

  common.propValueOnlyToClassName(Label, 'color', SUI.COLORS)
  common.propValueOnlyToClassName(Label, 'size', SUI.SIZES)

  it('is a div by default', () => {
    const { container } = render(<Label />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  describe('removeIcon', () => {
    it('has no icon without onRemove', () => {
      const { container } = render(<Label />)

      expect(container.querySelector('i.icon')).toBeNull()
    })

    it('has delete icon by default', () => {
      const { container } = render(<Label onRemove={_.noop} />)

      expect(container.querySelector('i.icon')).toHaveClass('delete')
    })

    it('uses passed removeIcon string', () => {
      const { container } = render(<Label onRemove={_.noop} removeIcon='foo' />)
      const icon = container.querySelector('i.icon')

      expect(icon).toHaveClass('foo')
      expect(icon).not.toHaveClass('delete')
    })

    it('uses passed removeIcon props', () => {
      const { container } = render(<Label onRemove={_.noop} removeIcon={{ 'data-foo': true }} />)

      expect(container.querySelector('i.icon')).toHaveAttribute('data-foo', 'true')
    })

    it('handles events on Label and Icon', () => {
      const iconSpy = vi.fn()
      const labelSpy = vi.fn()

      const iconProps = { 'data-foo': true, onClick: iconSpy }
      const labelProps = { onRemove: labelSpy, removeIcon: iconProps }

      const { container } = render(<Label {...labelProps} />)
      const icon = container.querySelector('i.icon')

      fireEvent.click(icon)

      expect(iconSpy).toHaveBeenCalledTimes(1)
      expect(labelSpy).toHaveBeenCalledTimes(1)
      expect(labelSpy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click', target: icon }),
        expect.objectContaining(labelProps),
      )
    })
  })

  describe('image', () => {
    it('adds an image class when true', () => {
      const { container } = render(<Label image />)

      expect(container.firstElementChild).toHaveClass('image')
    })
    it('does not add an Image when true', () => {
      const { container } = render(<Label image />)

      expect(container.querySelector('img')).toBeNull()
      expect(container.firstElementChild).toBeEmptyDOMElement()
    })
  })

  describe('onClick', () => {
    it('is called with (e) when clicked', () => {
      const onClick = vi.fn()

      const { container } = render(<Label onClick={onClick} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click', target: container.firstElementChild }),
        expect.anything(),
      )
    })
  })

  describe('pointing', () => {
    it('adds an poiting class when true', () => {
      const { container } = render(<Label pointing />)

      expect(container.firstElementChild).toHaveClass('pointing')
    })

    it('does not add any poiting option class when true', () => {
      const options = ['above', 'below', 'left', 'right']
      const { container } = render(<Label pointing />)

      options.forEach((className) => expect(container.firstElementChild).not.toHaveClass(className))
    })

    it('adds `above` as suffix', () => {
      const { container } = render(<Label pointing='above' />)

      expect(container.firstElementChild).toHaveClass('pointing above')
    })

    it('adds `below` as suffix', () => {
      const { container } = render(<Label pointing='below' />)

      expect(container.firstElementChild).toHaveClass('pointing below')
    })

    it('adds `left` as prefix', () => {
      const { container } = render(<Label pointing='left' />)

      expect(container.firstElementChild).toHaveClass('left pointing')
    })

    it('adds `right` as prefix', () => {
      const { container } = render(<Label pointing='right' />)

      expect(container.firstElementChild).toHaveClass('right pointing')
    })
  })
})
