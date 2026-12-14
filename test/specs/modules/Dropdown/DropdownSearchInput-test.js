import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import * as common from 'test/specs/commonTests'
import DropdownSearchInput from 'src/modules/Dropdown/DropdownSearchInput'

const renderInput = (props) =>
  render(<DropdownSearchInput {...props} />).container.firstElementChild

describe('DropdownSearchInput', () => {
  common.isConformant(DropdownSearchInput)
  common.forwardsRef(DropdownSearchInput, { tagName: 'input' })

  describe('aria', () => {
    it('should have aria-autocomplete', () => {
      expect(renderInput()).toHaveAttribute('aria-autocomplete', 'list')
    })
  })

  describe('autoComplete', () => {
    it('should have autoComplete by default', () => {
      expect(renderInput()).toHaveAttribute('autocomplete', 'off')
    })

    it('should pass a defined value', () => {
      expect(renderInput({ autoComplete: 'on' })).toHaveAttribute('autocomplete', 'on')
    })
  })

  describe('onChange', () => {
    it('is called with (e, data) on change', () => {
      const onChange = vi.fn()
      const input = renderInput({ onChange })

      fireEvent.change(input, { target: { value: 'value' } })

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'change', target: input }),
        expect.objectContaining({ value: 'value' }),
      )
    })
  })

  describe('tabIndex', () => {
    it('is not set by default', () => {
      expect(renderInput()).not.toHaveAttribute('tabindex')
    })

    it('can be set explicitly', () => {
      expect(renderInput({ tabIndex: 123 })).toHaveAttribute('tabindex', '123')
    })
  })

  describe('type', () => {
    it('should have text by default', () => {
      expect(renderInput()).toHaveAttribute('type', 'text')
    })

    it('can be set explicitly', () => {
      const type = faker.random.word()

      expect(renderInput({ type })).toHaveAttribute('type', type)
    })
  })

  describe('value', () => {
    it('is not set by default', () => {
      const input = renderInput()

      expect(input.value).toBe('')
    })

    it('can be set explicitly', () => {
      const value = faker.random.word()

      expect(renderInput({ value }).value).toBe(value)
    })
  })
})
