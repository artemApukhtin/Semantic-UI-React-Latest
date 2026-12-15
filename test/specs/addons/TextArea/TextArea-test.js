import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import TextArea from 'src/addons/TextArea/TextArea'
import * as common from 'test/specs/commonTests'

describe('TextArea', () => {
  common.isConformant(TextArea)
  common.forwardsRef(TextArea, { tagName: 'textarea' })

  describe('focus', () => {
    it('can be set via a ref', () => {
      const ref = React.createRef()

      render(<TextArea ref={ref} />)
      const element = document.querySelector('textarea')

      ref.current.focus()
      expect(document.activeElement).toBe(element)
    })
  })

  describe('onChange', () => {
    it('is called with (e, data) on change', () => {
      const onChange = vi.fn()
      const e = { target: { value: 'name' } }
      const props = { 'data-foo': 'bar', onChange }

      const { container } = render(<TextArea {...props} />)
      fireEvent.change(container.querySelector('textarea'), e)

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ type: 'change' }), {
        ...props,
        value: e.target.value,
      })
      expect(onChange.mock.calls[0][0].target.value).toBe(e.target.value)
    })
  })

  describe('onInput', () => {
    it('is called with (e, data) on input', () => {
      const onInput = vi.fn()
      const e = { target: { value: 'name' } }
      const props = { 'data-foo': 'bar', onInput }

      const { container } = render(<TextArea {...props} />)
      fireEvent.input(container.querySelector('textarea'), e)

      expect(onInput).toHaveBeenCalledTimes(1)
      expect(onInput).toHaveBeenCalledWith(expect.objectContaining({ type: 'input' }), {
        ...props,
        value: e.target.value,
      })
      expect(onInput.mock.calls[0][0].target.value).toBe(e.target.value)
    })
  })

  describe('rows', () => {
    it('has default value', () => {
      const { container } = render(<TextArea />)

      expect(container.querySelector('textarea')).toHaveAttribute('rows', '3')
    })

    it('sets prop', () => {
      const { container } = render(<TextArea rows={1} />)

      expect(container.querySelector('textarea')).toHaveAttribute('rows', '1')
    })
  })
})
