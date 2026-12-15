import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import BreadcrumbSection from 'src/collections/Breadcrumb/BreadcrumbSection'
import * as common from 'test/specs/commonTests'

describe('BreadcrumbSection', () => {
  common.isConformant(BreadcrumbSection)
  common.forwardsRef(BreadcrumbSection)
  common.rendersChildren(BreadcrumbSection)

  common.propKeyOnlyToClassName(BreadcrumbSection, 'active')

  it('renders as a div by default', () => {
    const { container } = render(<BreadcrumbSection />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  describe('link', () => {
    it('is should be `a` when has prop link', () => {
      const { container } = render(<BreadcrumbSection link />)

      expect(container.firstElementChild.tagName).toBe('A')
    })
  })

  describe('href', () => {
    it('is not present by default', () => {
      const { container } = render(<BreadcrumbSection />)

      expect(container.firstElementChild).not.toHaveAttribute('href')
    })

    it('should have attr `href` when has prop', () => {
      const { container } = render(<BreadcrumbSection href='http://example.com' />)
      const section = container.firstElementChild

      expect(section.tagName).toBe('A')
      expect(section).toHaveAttribute('href', 'http://example.com')
    })
  })

  describe('onClick', () => {
    it('is called with (e, props) when clicked', () => {
      const onClick = vi.fn()
      const props = { active: true, content: 'home' }

      const { container } = render(<BreadcrumbSection onClick={onClick} {...props} />)
      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining(props),
      )
    })
  })
})
