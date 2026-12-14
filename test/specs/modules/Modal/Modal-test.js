import { act, fireEvent, render, waitFor } from '@testing-library/react'
import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import Modal from 'src/modules/Modal/Modal'
import ModalHeader from 'src/modules/Modal/ModalHeader'
import ModalContent from 'src/modules/Modal/ModalContent'
import ModalActions from 'src/modules/Modal/ModalActions'
import ModalDescription from 'src/modules/Modal/ModalDescription'
import ModalDimmer from 'src/modules/Modal/ModalDimmer'

import { assertNodeContains, assertBodyContains, domEvent } from 'test/utils'
import * as common from 'test/specs/commonTests'
import isBrowser from 'src/lib/isBrowser'

const getModal = () => document.querySelector('.ui.modal')
const getDimmer = () => document.querySelector('.ui.dimmer')

describe('Modal', () => {
  common.isConformant(Modal, { rendersPortal: true })
  common.hasSubcomponents(Modal, [
    ModalHeader,
    ModalContent,
    ModalActions,
    ModalDescription,
    ModalDimmer,
  ])
  common.hasValidTypings(Modal)

  common.implementsShorthandProp(Modal, {
    autoGenerateKey: false,
    propKey: 'header',
    ShorthandComponent: ModalHeader,
    mapValueToProps: (content) => ({ content }),
    rendersPortal: true,
    requiredProps: { open: true },
  })
  common.implementsShorthandProp(Modal, {
    autoGenerateKey: false,
    propKey: 'content',
    ShorthandComponent: ModalContent,
    mapValueToProps: (content) => ({ content }),
    rendersPortal: true,
    requiredProps: { open: true },
  })

  // Heads up!
  //
  // Our commonTests do not currently handle wrapped components.
  // Nor do they handle components rendered to the body with Portal.
  // The Modal is wrapped in a Portal, so we manually test a few things here.

  it('renders a Portal', () => {
    const { container } = render(<Modal open />)

    // Heads up! Portal renders its content outside of the container, directly to the body
    expect(container).toBeEmptyDOMElement()
    expect(getModal()).toBeInTheDocument()
    expect(container).not.toContainElement(getModal())
  })

  it('renders to the document body', () => {
    render(<Modal open />)
    assertBodyContains('.ui.modal')
  })

  it('renders child text', () => {
    render(<Modal open>child text</Modal>)

    expect(getModal().textContent).toBe('child text')
  })

  it('renders child components', () => {
    const child = <div data-child />
    render(<Modal open>{child}</Modal>)

    expect(
      getModal().querySelector('[data-child]'),
      'Modal did not render the child component.',
    ).not.toBe(null)
  })

  it("spreads the user's style prop on the Modal", () => {
    const style = { marginTop: '1em', top: 0 }

    render(<Modal open style={style} />)
    const element = getModal()

    expect(element.style).toHaveProperty('marginTop', '1em')
    expect(element.style).toHaveProperty('top', '0px')
  })

  describe('actions', () => {
    it('closes the modal on action click', () => {
      render(<Modal actions={['OK']} defaultOpen />)

      assertBodyContains('.ui.modal')
      domEvent.click('.ui.modal .actions .button')
      assertBodyContains('.ui.modal', false)
    })

    it('calls shorthand onActionClick callback', () => {
      const onActionClick = vi.fn()
      const modalActions = { onActionClick, actions: [{ key: 'ok', content: 'OK' }] }
      render(<Modal actions={modalActions} defaultOpen />)

      expect(onActionClick).not.toHaveBeenCalled()
      domEvent.click('.ui.modal .actions .button')
      expect(onActionClick).toHaveBeenCalledTimes(1)
    })
  })

  describe('onActionClick', () => {
    it('is called when an action is clicked', () => {
      const onActionClick = vi.fn()
      const props = { actions: ['OK'], defaultOpen: true, onActionClick }

      render(<Modal {...props} />)
      domEvent.click('.ui.modal .actions .button')

      expect(onActionClick).toHaveBeenCalledTimes(1)
      expect(onActionClick).toHaveBeenCalledWith(expect.anything(), expect.objectContaining(props))
    })
  })

  describe('open', () => {
    it('is not open by default', () => {
      render(<Modal />)
      assertBodyContains('.ui.modal.open', false)
    })

    it('is passed to Portal open', () => {
      const { rerender } = render(<Modal open />)
      assertBodyContains('.ui.modal')

      rerender(<Modal open={false} />)
      assertBodyContains('.ui.modal', false)
    })

    it('is not passed to Modal', () => {
      const { rerender } = render(<Modal open />)

      expect(getDimmer()).toBeInTheDocument()
      expect(getDimmer()).not.toHaveAttribute('open')
      expect(getModal()).not.toHaveAttribute('open')

      rerender(<Modal open={false} />)
      assertBodyContains('[open]', false)
    })

    it('does not show the modal when false', () => {
      render(<Modal open={false} />)
      assertBodyContains('.ui.modal', false)
    })

    it('does not show the dimmer when false', () => {
      render(<Modal open={false} />)
      assertBodyContains('.ui.dimmer', false)
    })

    it('shows the dimmer when true', () => {
      render(<Modal open dimmer />)
      assertBodyContains('.ui.dimmer')
    })

    it('shows the modal when true', () => {
      render(<Modal open />)
      assertBodyContains('.ui.modal')
    })

    it('shows the modal and dimmer on changing from false to true', () => {
      const { rerender } = render(<Modal open={false} />)
      assertBodyContains('.ui.modal', false)
      assertBodyContains('.ui.dimmer', false)

      rerender(<Modal open />)

      assertBodyContains('.ui.modal')
      assertBodyContains('.ui.dimmer')
    })

    it('hides the modal and dimmer on changing from true to false', () => {
      const { rerender } = render(<Modal open />)
      assertBodyContains('.ui.modal')
      assertBodyContains('.ui.dimmer')

      rerender(<Modal open={false} />)

      assertBodyContains('.ui.modal', false)
      assertBodyContains('.ui.dimmer', false)
    })
  })

  describe('basic', () => {
    it('adds basic to the modal className', () => {
      render(<Modal basic open />)
      assertBodyContains('.ui.basic.modal')
    })
  })

  describe('size', () => {
    const sizes = ['mini', 'tiny', 'small', 'large', 'fullscreen']

    sizes.forEach((size) => {
      it(`adds the "${size}" to the modal className`, () => {
        render(<Modal size={size} open />)
        assertBodyContains(`.ui.${size}.modal`)
      })
    })
  })

  describe('dimmer', () => {
    it('renders ModalDimmer by default', () => {
      render(<Modal open />)
      assertBodyContains('.ui.page.modals.dimmer')
    })

    it('renders ModalDimmer when is "true"', () => {
      render(<Modal open dimmer />)
      assertBodyContains('.ui.page.modals.dimmer')
    })

    it('passes "blurring" to ModalDimmer', () => {
      render(<Modal open dimmer='blurring' />)

      // ModalDimmer applies "blurring" to its "mountNode", i.e. document.body
      expect(document.body).toHaveClass('dimmable dimmed blurring')
    })

    it('passes "inverted" to ModalDimmer', () => {
      render(<Modal open dimmer='inverted' />)
      expect(getDimmer()).toHaveClass('inverted')
    })

    describe('object', () => {
      it('passes props to a dimmer element', () => {
        render(<Modal open dimmer={{ className: 'bar', id: 'dimmer', inverted: true }} />)

        expect(getDimmer()).toHaveClass('inverted')
        expect(getDimmer()).toHaveClass('bar')
        expect(getDimmer()).toHaveAttribute('id', 'dimmer')
      })
    })
  })

  describe('onOpen', () => {
    it('is called on trigger click', () => {
      const onOpen = vi.fn()
      const { container } = render(<Modal onOpen={onOpen} trigger={<div id='trigger' />} />)

      fireEvent.click(container.querySelector('#trigger'))
      expect(onOpen).toHaveBeenCalledTimes(1)
      expect(onOpen).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ open: true }),
      )
    })

    it('is not called on body click', () => {
      const onOpen = vi.fn()
      render(<Modal onOpen={onOpen} />)

      domEvent.click(document.body)
      expect(onOpen).not.toHaveBeenCalled()
    })
  })

  describe('onClose', () => {
    it('is called on dimmer click', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.click('.ui.dimmer')
      expect(onClose).toHaveBeenCalledTimes(1)
      expect(onClose).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ open: false }),
      )
    })

    it('is called on click outside of the modal', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.click(getModal().parentNode)
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('is not called on mousedown inside and mouseup outside of the modal', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.mouseDown(getModal())
      domEvent.click(getModal().parentNode)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is not called on click inside of the modal', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.click(getModal())
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is not called on body click', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.click(document.body)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is called when pressing escape', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen />)

      domEvent.keyDown(document, { key: 'Escape' })
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('is not called when the open prop changes to false', () => {
      const onClose = vi.fn()
      const { rerender } = render(<Modal onClose={onClose} defaultOpen />)

      rerender(<Modal onClose={onClose} defaultOpen open={false} />)
      assertBodyContains('.ui.modal', false)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is not called when open changes to false programmatically', () => {
      const onClose = vi.fn()
      const { rerender } = render(<Modal onClose={onClose} defaultOpen />)

      rerender(<Modal onClose={onClose} defaultOpen open={false} />)
      assertBodyContains('.ui.modal', false)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is not called on dimmer click when closeOnDimmerClick is false', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen closeOnDimmerClick={false} />)

      domEvent.click('.ui.dimmer')
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is not called on body click when closeOnDocumentClick is false', () => {
      const onClose = vi.fn()
      render(<Modal onClose={onClose} defaultOpen closeOnDocumentClick={false} />)

      domEvent.click(document.body)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('handles unmount without errors', () => {
      function ControlledExample() {
        const [open, setState] = React.useState(true)

        return (
          <>
            {open && <Modal open onClose={() => setState(false)} />}
            <button id='close-button' />
          </>
        )
      }

      render(<ControlledExample />)
      assertBodyContains('.ui.modal')

      domEvent.keyDown(document, { key: 'Escape' })
      assertBodyContains('.ui.modal', false)
    })
  })

  describe('closeOnEscape', () => {
    it('closes the modal when Escape is pressed by default', () => {
      render(<Modal defaultOpen closeOnEscape />)

      assertBodyContains('.ui.dimmer')
      domEvent.keyDown(document, { key: 'Escape' })
      assertBodyContains('.ui.dimmer', false)
    })

    it('closes the modal when true and Escape is pressed', () => {
      render(<Modal defaultOpen closeOnEscape />)

      assertBodyContains('.ui.dimmer')
      domEvent.keyDown(document, { key: 'Escape' })
      assertBodyContains('.ui.dimmer', false)
    })

    it('does not close the modal when false and Escape is pressed', () => {
      render(<Modal defaultOpen closeOnEscape={false} />)

      assertBodyContains('.ui.dimmer')
      domEvent.keyDown(document, { key: 'Escape' })
      assertBodyContains('.ui.dimmer')
    })
  })

  describe('closeOnDocumentClick', () => {
    it('is false by default', () => {
      render(<Modal defaultOpen />)

      assertBodyContains('.ui.dimmer')
      domEvent.click(document.body)
      assertBodyContains('.ui.dimmer', true)
    })
    it('closes the modal on document click when true', () => {
      render(<Modal defaultOpen closeOnDocumentClick />)

      assertBodyContains('.ui.dimmer')
      domEvent.click(document.body)
      assertBodyContains('.ui.dimmer', false)
    })
    it('does not close the modal on document click when false', () => {
      render(<Modal defaultOpen closeOnDocumentClick={false} />)

      assertBodyContains('.ui.dimmer')
      domEvent.click(document.body)
      assertBodyContains('.ui.dimmer')
    })
  })

  describe('mountNode', () => {
    it('render modal within mountNode', () => {
      const mountNode = document.createElement('div')
      document.body.appendChild(mountNode)

      const { unmount } = render(
        <Modal mountNode={mountNode} open>
          foo
        </Modal>,
      )
      assertNodeContains(mountNode, '.ui.modal')

      unmount()
      document.body.removeChild(mountNode)
    })
  })

  describe('closeIcon', () => {
    it('is not present by default', () => {
      render(<Modal open>foo</Modal>)
      assertBodyContains('.ui.modal .icon', false)
    })

    it('defaults to `close` when boolean', () => {
      render(
        <Modal open closeIcon>
          foo
        </Modal>,
      )
      assertBodyContains('.ui.modal .icon.close')
    })

    it('is present when passed', () => {
      render(
        <Modal open closeIcon='bullseye'>
          foo
        </Modal>,
      )
      assertBodyContains('.ui.modal .icon.bullseye')
    })

    it('triggers onClose when clicked', () => {
      const spy = vi.fn()

      render(
        <Modal onClose={spy} open closeIcon='bullseye'>
          foo
        </Modal>,
      )
      domEvent.click('.ui.modal .icon.bullseye')
      expect(spy).toHaveBeenCalledTimes(1)
    })
  })

  describe('scrolling', () => {
    const innerHeight = window.innerHeight

    // ModalDimmer applies "scrolling" to its "mountNode", i.e. document.body
    const isScrolling = () => document.body.classList.contains('scrolling')
    const waitForAnimationFrame = () =>
      act(() => new Promise((resolve) => requestAnimationFrame(resolve)))

    afterEach(() => {
      vi.restoreAllMocks()
      window.innerHeight = innerHeight
      document.body.classList.remove('scrolling')
    })

    it('does not pass "scrolling" by default', () => {
      render(<Modal open />)

      expect(getDimmer()).toBeInTheDocument()
      expect(isScrolling()).toBe(false)
    })

    it('does not pass "scrolling" when equal to the window height', async () => {
      /* 101 is `padding * 2 + 1, see Modal/utils */
      const height = window.innerHeight - 101

      // jsdom has no layout, a modal's size is computed from its inline styles
      vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function () {
        const elementHeight = parseFloat(this.style.height) || 0

        return {
          x: 0,
          y: 0,
          top: 0,
          left: 0,
          bottom: elementHeight,
          right: 0,
          width: 0,
          height: elementHeight,
        }
      })

      render(
        <Modal open style={{ height }}>
          foo
        </Modal>,
      )

      await waitForAnimationFrame()

      expect(Element.prototype.getBoundingClientRect).toHaveBeenCalled()
      expect(getDimmer()).toBeInTheDocument()
      expect(isScrolling()).toBe(false)
    })

    it('passes "scrolling" when taller than the window', async () => {
      window.innerHeight = 10
      render(<Modal open>foo</Modal>)

      await waitForAnimationFrame()

      expect(isScrolling()).toBe(true)
    })

    it('passes "scrolling" when the window grows/shrinks', async () => {
      render(
        <Modal open>
          <span />
        </Modal>,
      )
      window.innerHeight = 10

      await waitFor(() => {
        expect(isScrolling()).toBe(true)
      })

      window.innerHeight = 10000

      await waitFor(() => {
        expect(isScrolling()).toBe(false)
      })
    })
  })

  describe('server-side', () => {
    beforeAll(() => {
      isBrowser.override = false
    })

    afterAll(() => {
      isBrowser.override = null
    })

    it('renders empty content when trigger is not a valid component', () => {
      const markup = ReactDOMServer.renderToStaticMarkup(<Modal />)
      expect(markup).toBe('')
    })

    it('renders a valid trigger component', () => {
      const markup = ReactDOMServer.renderToStaticMarkup(<Modal trigger={<div id='trigger' />} />)
      expect(markup).toBe('<div id="trigger"></div>')
    })
  })
})
