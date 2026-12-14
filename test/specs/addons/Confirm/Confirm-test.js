import { fireEvent, render } from '@testing-library/react'
import keyboardKey from 'keyboard-key'
import _ from 'lodash'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Confirm from 'src/addons/Confirm/Confirm'
import Modal from 'src/modules/Modal/Modal'
import { assertBodyContains, domEvent } from 'test/utils'
import * as common from 'test/specs/commonTests'

const getModal = () => document.querySelector('.ui.modal')
const getButtons = (modal = getModal()) => modal.querySelectorAll('.actions .ui.button')

describe('Confirm', () => {
  common.isConformant(Confirm, { rendersPortal: true })

  common.implementsShorthandProp(Confirm, {
    autoGenerateKey: false,
    propKey: 'header',
    ShorthandComponent: Modal.Header,
    rendersPortal: true,
    mapValueToProps: (content) => ({ content }),
    requiredProps: { open: true },
  })
  common.implementsShorthandProp(Confirm, {
    defaultValue: 'OK',
    autoGenerateKey: false,
    propKey: 'content',
    ShorthandComponent: Modal.Content,
    rendersPortal: true,
    mapValueToProps: (content) => ({ content }),
    requiredProps: { open: true },
  })

  describe('children', () => {
    it('renders a Modal', () => {
      render(<Confirm open />)

      expect(document.querySelector('.ui.page.modals.dimmer > .ui.modal')).toBeInTheDocument()
    })
  })

  describe('size', () => {
    it('has "small" size by default', () => {
      render(<Confirm open />)

      expect(getModal()).toHaveClass('small')
    })

    _.forEach(['mini', 'tiny', 'small', 'large', 'fullscreen'], (size) => {
      it(`applies ${size} size`, () => {
        render(<Confirm open size={size} />)

        expect(getModal()).toHaveClass(size)
      })
    })
  })

  describe('cancelButton', () => {
    it('is "Cancel" by default', () => {
      render(<Confirm open />)

      expect(getButtons()[0].textContent).toBe('Cancel')
    })
    it('sets the cancel button text', () => {
      render(<Confirm open cancelButton='foo' />)

      expect(getButtons()[0].textContent).toBe('foo')
    })
  })

  describe('confirmButton', () => {
    it('is "OK" by default', () => {
      render(<Confirm open />)

      expect(getModal().querySelectorAll('.ui.primary.button')).toHaveLength(1)
      expect(getModal().querySelector('.ui.primary.button').textContent).toBe('OK')
    })
    it('sets the confirm button text', () => {
      render(<Confirm open confirmButton='foo' />)

      expect(getModal().querySelectorAll('.ui.primary.button')).toHaveLength(1)
      expect(getModal().querySelector('.ui.primary.button').textContent).toBe('foo')
    })
  })

  describe('onCancel', () => {
    let spy
    let rerender

    beforeEach(() => {
      spy = vi.fn()
      ;({ rerender } = render(<Confirm onCancel={spy} defaultOpen />))
    })

    it('omitted when not defined', () => {
      render(<Confirm className='without-callbacks' open />)
      const click = () =>
        fireEvent.click(getButtons(document.querySelector('.without-callbacks'))[0])

      expect(click).not.toThrow()
    })

    it('is called on Cancel button click', () => {
      fireEvent.click(getButtons()[0])

      expect(spy).toHaveBeenCalledTimes(1)
    })

    it('is passed to the Modal onClose prop', () => {
      // Modal's onClose (here: triggered by the Escape key) is handled by onCancel
      domEvent.keyDown(document, { key: 'Escape' })

      expect(spy).toHaveBeenCalledTimes(1)
      const [event, data] = spy.mock.calls[0]
      expect(event.type).toBe('keydown')
      expect(data).toMatchObject({ onCancel: spy, defaultOpen: true })
    })

    it('is called on dimmer click', () => {
      domEvent.click('.ui.dimmer')
      expect(spy).toHaveBeenCalledTimes(1)
    })

    it('is called on click outside of the modal', () => {
      domEvent.click(document.querySelector('.ui.modal').parentNode)
      expect(spy).toHaveBeenCalledTimes(1)
    })

    it('is not called on click inside of the modal', () => {
      domEvent.click(document.querySelector('.ui.modal'))
      expect(spy).not.toHaveBeenCalled()
    })

    it('is not called on body click', () => {
      domEvent.click('body')
      expect(spy).not.toHaveBeenCalled()
    })

    it('is called when pressing escape', () => {
      domEvent.keyDown(document, { key: 'Escape' })
      expect(spy).toHaveBeenCalledTimes(1)
    })

    it('is not called when pressing a key other than "Escape"', () => {
      _.each(keyboardKey, (val, key) => {
        // skip Escape key
        if (val === keyboardKey.Escape) return

        domEvent.keyDown(document, { key })
        expect(spy, `onClose was called when pressing "${key}"`).not.toHaveBeenCalled()
      })
    })

    it('is not called when the open prop changes to false', () => {
      rerender(<Confirm onCancel={spy} defaultOpen open={false} />)
      expect(spy).not.toHaveBeenCalled()
    })
  })

  describe('onConfirm', () => {
    it('omitted when not defined', () => {
      render(<Confirm open />)
      const click = () => fireEvent.click(getModal().querySelector('.ui.primary.button'))

      expect(click).not.toThrow()
    })

    it('is called on OK button click', () => {
      const spy = vi.fn()
      render(<Confirm onConfirm={spy} open />)
      fireEvent.click(getModal().querySelector('.ui.primary.button'))

      expect(spy).toHaveBeenCalledTimes(1)
    })
  })

  describe('open', () => {
    it('is not open by default', () => {
      render(<Confirm />)
      assertBodyContains('.ui.modal', false)
    })

    it('does not show the modal when false', () => {
      render(<Confirm open={false} />)
      assertBodyContains('.ui.modal', false)
    })

    it('shows the modal when true', () => {
      render(<Confirm open />)
      assertBodyContains('.ui.modal')
    })

    it('shows the modal on changing from false to true', () => {
      const { rerender } = render(<Confirm open={false} />)
      assertBodyContains('.ui.modal', false)

      rerender(<Confirm open />)
      assertBodyContains('.ui.modal')
    })

    it('hides the modal on changing from true to false', () => {
      const { rerender } = render(<Confirm open />)
      assertBodyContains('.ui.modal')

      rerender(<Confirm open={false} />)
      assertBodyContains('.ui.modal', false)
    })
  })
})
