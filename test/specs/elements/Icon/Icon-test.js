import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Icon from 'src/elements/Icon/Icon'
import IconGroup from 'src/elements/Icon/IconGroup'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'

describe('Icon', () => {
  common.isConformant(Icon)
  common.forwardsRef(Icon, { isMemoized: true, tagName: 'i' })
  common.hasSubcomponents(Icon, [IconGroup])

  common.implementsCreateMethod(Icon)

  common.propKeyAndValueToClassName(Icon, 'flipped', ['horizontally', 'vertically'])
  common.propKeyAndValueToClassName(Icon, 'rotated', ['clockwise', 'counterclockwise'])

  common.propKeyOnlyToClassName(Icon, 'bordered')
  common.propKeyOnlyToClassName(Icon, 'circular')
  common.propKeyOnlyToClassName(Icon, 'disabled')
  common.propKeyOnlyToClassName(Icon, 'fitted')
  common.propKeyOnlyToClassName(Icon, 'inverted')
  common.propKeyOnlyToClassName(Icon, 'link')
  common.propKeyOnlyToClassName(Icon, 'loading')

  common.propKeyOrValueAndKeyToClassName(Icon, 'corner', [
    'top left',
    'top right',
    'bottom left',
    'bottom right',
  ])

  common.propValueOnlyToClassName(Icon, 'color', SUI.COLORS)
  common.propValueOnlyToClassName(Icon, 'name', ['money'])
  common.propValueOnlyToClassName(Icon, 'size', _.without(SUI.SIZES, 'medium'))

  it('renders as an <i> by default', () => {
    const { container } = render(<Icon />)

    expect(container.firstElementChild.tagName).toBe('I')
  })

  describe('aria-hidden', () => {
    it('should add aria-hidden by default', () => {
      const { container } = render(<Icon />)

      expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    })

    it('should pass aria-hidden', () => {
      const { container: trueContainer } = render(<Icon aria-hidden='true' />)
      const { container: falseContainer } = render(<Icon aria-hidden='false' />)

      expect(trueContainer.firstElementChild).toHaveAttribute('aria-hidden', 'true')
      expect(falseContainer.firstElementChild).toHaveAttribute('aria-hidden', 'false')
    })

    it('should passed aria-hidden with aria-label', () => {
      const { container } = render(<Icon aria-hidden='false' aria-label='icon' />)

      expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'false')
    })
  })

  describe('aria-label', () => {
    it('should not applied by default', () => {
      const { container } = render(<Icon />)

      expect(container.firstElementChild).not.toHaveAttribute('aria-label')
    })

    it('should pass value and omit aria-hidden when is set', () => {
      const { container } = render(<Icon aria-label='icon' />)

      expect(container.firstElementChild).not.toHaveAttribute('aria-hidden')
      expect(container.firstElementChild).toHaveAttribute('aria-label', 'icon')
    })
  })

  describe('onClick', () => {
    it('is called with (e, data) when clicked', () => {
      const onClick = vi.fn()
      const { container } = render(<Icon onClick={onClick} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ onClick }),
      )
    })

    it('is not called when "disabled" is true', () => {
      const onClick = vi.fn()
      const { container } = render(<Icon disabled onClick={onClick} />)

      // fireEvent returns false when the event was cancelled via preventDefault()
      const notPrevented = fireEvent.click(container.firstElementChild)

      expect(onClick).not.toHaveBeenCalled()
      expect(notPrevented).toBe(false)
    })
  })
})
