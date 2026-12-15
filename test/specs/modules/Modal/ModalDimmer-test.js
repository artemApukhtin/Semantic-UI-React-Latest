import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ModalDimmer from 'src/modules/Modal/ModalDimmer'
import * as common from 'test/specs/commonTests'

describe('ModalDimmer', () => {
  common.isConformant(ModalDimmer)
  common.forwardsRef(ModalDimmer)
  common.hasUIClassName(ModalDimmer)
  common.rendersChildren(ModalDimmer)

  common.propKeyOnlyToClassName(ModalDimmer, 'inverted')

  it('has required classes', () => {
    const { container } = render(<ModalDimmer mountNode={null} />)
    const element = container.firstElementChild

    expect(element).toHaveClass('page')
    expect(element).toHaveClass('modals')
    expect(element).toHaveClass('dimmer')
    expect(element).toHaveClass('transition')
    expect(element).toHaveClass('visible')
    expect(element).toHaveClass('active')
  })

  describe('children', () => {
    it('adds classes to "mountNode"', () => {
      const element = document.createElement('div')
      render(<ModalDimmer mountNode={element} />)

      expect(element).toHaveClass('dimmable')
      expect(element).toHaveClass('dimmed')
    })
  })

  describe('blurring', () => {
    it('adds nothing "mountNode" by default', () => {
      const element = document.createElement('div')
      render(<ModalDimmer mountNode={element} />)

      expect(element.className).not.toContain('blurring')
    })

    it('adds a class to "MountNode" when is "true"', () => {
      const element = document.createElement('div')
      render(<ModalDimmer blurring mountNode={element} />)

      expect(element).toHaveClass('blurring')
    })
  })

  describe('centered', () => {
    it('adds "top aligned" to "className" by default', () => {
      const { container } = render(<ModalDimmer />)

      expect(container.firstElementChild).toHaveClass('dimmer')
      expect(container.firstElementChild).toHaveClass('top aligned')
    })

    it('adds nothing to "className" when is "true"', () => {
      const { container } = render(<ModalDimmer centered />)

      expect(container.firstElementChild).toHaveClass('dimmer')
      expect(container.firstElementChild).not.toHaveClass('top')
      expect(container.firstElementChild).not.toHaveClass('aligned')
    })
  })

  describe('scrolling', () => {
    it('adds nothing "MountNode" by default', () => {
      const element = document.createElement('div')
      render(<ModalDimmer mountNode={element} />)

      expect(element.className).not.toContain('scrolling')
    })

    it('adds "className" to "MountNode"', () => {
      const element = document.createElement('div')
      render(<ModalDimmer mountNode={element} scrolling />)

      expect(element).toHaveClass('scrolling')
    })
  })

  describe('style', () => {
    it('adds "display: flex" with "important"', () => {
      const { container } = render(<ModalDimmer />)
      const style = container.firstElementChild.style

      expect(style.getPropertyValue('display')).toBe('flex')
      expect(style.getPropertyPriority('display')).toBe('important')
    })
  })
})
