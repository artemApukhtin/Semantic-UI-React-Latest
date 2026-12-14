import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import * as common from 'test/specs/commonTests'
import DropdownItem from 'src/modules/Dropdown/DropdownItem'
import Flag from 'src/elements/Flag'

describe('DropdownItem', () => {
  common.isConformant(DropdownItem)
  common.forwardsRef(DropdownItem)
  common.rendersChildren(DropdownItem, {
    rendersContent: false,
  })

  common.propKeyOnlyToClassName(DropdownItem, 'selected')
  common.propKeyOnlyToClassName(DropdownItem, 'active')

  common.implementsCreateMethod(DropdownItem)
  common.implementsIconProp(DropdownItem, { autoGenerateKey: false })
  common.implementsLabelProp(DropdownItem, { autoGenerateKey: false })
  common.implementsImageProp(DropdownItem, { autoGenerateKey: false })

  common.implementsShorthandProp(DropdownItem, {
    assertExactMatch: false,
    autoGenerateKey: false,
    propKey: 'flag',
    ShorthandComponent: Flag,
    mapValueToProps: (name) => ({ name }),
  })

  common.implementsShorthandProp(DropdownItem, {
    autoGenerateKey: false,
    propKey: 'description',
    ShorthandComponent: 'span',
    mapValueToProps: (children) => ({ children }),
    shorthandDefaultProps: { className: 'description' },
  })

  common.implementsShorthandProp(DropdownItem, {
    autoGenerateKey: false,
    propKey: 'text',
    ShorthandComponent: 'span',
    mapValueToProps: (children) => ({ children }),
    shorthandDefaultProps: { className: 'text' },
  })

  describe('aria', () => {
    const renderItem = (props) => render(<DropdownItem {...props} />).container.firstElementChild

    it('should render DropdownItem as role=option', () => {
      expect(renderItem()).toHaveAttribute('role', 'option')
    })
    it('should render DropdownItem with children as role=option', () => {
      expect(renderItem({ children: 'Text' })).toHaveAttribute('role', 'option')
    })
    it('should render DropdownItem with description as role=option', () => {
      expect(renderItem({ description: 'Text' })).toHaveAttribute('role', 'option')
    })
    it('should render disabled DropdownItem with aria-disabled', () => {
      expect(renderItem({ disabled: true })).toHaveAttribute('aria-disabled', 'true')
    })
    it('should render normal DropdownItem without aria-disabled', () => {
      expect(renderItem()).not.toHaveAttribute('aria-disabled')
    })
    it('should render active DropdownItem with aria-checked', () => {
      expect(renderItem({ active: true })).toHaveAttribute('aria-checked', 'true')
    })
    it('should render normal DropdownItem without aria-disabled', () => {
      expect(renderItem()).not.toHaveAttribute('aria-checked')
    })
    it('should render selected DropdownItem with aria-selected', () => {
      expect(renderItem({ selected: true })).toHaveAttribute('aria-selected', 'true')
    })
    it('should render normal DropdownItem without aria-selected', () => {
      expect(renderItem()).not.toHaveAttribute('aria-selected')
    })
  })

  describe('description', () => {
    it('adds className="description" to element shorthand', () => {
      const { container } = render(<DropdownItem description={<strong />} />)

      expect(container.querySelector('strong.description')).toBeInTheDocument()
    })
  })

  describe('text', () => {
    it('adds className="text" to element shorthand', () => {
      const { container } = render(<DropdownItem text={<strong />} />)

      expect(container.querySelector('strong.text')).toBeInTheDocument()
    })
  })

  describe('content', () => {
    it('renders text if no content', () => {
      const { container } = render(<DropdownItem text='hey' />)

      expect(container.firstElementChild.textContent).toContain('hey')
    })

    it('renders content if present', () => {
      const { container } = render(<DropdownItem text='hey' content='you' />)

      expect(container.firstElementChild.textContent).not.toContain('hey')
      expect(container.firstElementChild.textContent).toContain('you')
    })
  })

  describe('onClick', () => {
    it('is called with (e, props) when clicked', () => {
      const onClick = vi.fn()

      const value = faker.hacker.phrase()
      const props = { value, 'data-foo': 'bar' }

      const { container } = render(<DropdownItem onClick={onClick} {...props} />)
      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click', target: container.firstElementChild }),
        expect.objectContaining(props),
      )
    })
  })
})
