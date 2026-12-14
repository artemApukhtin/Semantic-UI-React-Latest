import { offset as offsetMiddleware } from '@floating-ui/react'
import { fireEvent, render, waitFor } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SUI } from 'src/lib'
import Popup from 'src/modules/Popup/Popup'
import { positionsMapping } from 'src/modules/Popup/lib/positions'
import PopupHeader from 'src/modules/Popup/PopupHeader'
import PopupContent from 'src/modules/Popup/PopupContent'
import * as common from 'test/specs/commonTests'
import { domEvent } from 'test/utils'

// ----------------------------------------
// Helpers
// ----------------------------------------
const assertIn = (node, selector, isPresent = true) => {
  const didFind = node.querySelector(selector) !== null
  expect(didFind, `${didFind ? 'Found' : 'Did not find'} "${selector}" in the ${node}.`).toBe(
    isPresent,
  )
}
const assertInBody = (...args) => assertIn(document.body, ...args)

// A wrapping "div" that is positioned by Floating UI
const getPopperElement = () => document.querySelector('.ui.popup').parentElement

const setReferenceRect = (reference, { height, left, top, width }) => {
  reference.getBoundingClientRect.mockReturnValue({
    bottom: top + height,
    height,
    left,
    right: left + width,
    top,
    width,
    x: left,
    y: top,
  })
}

// jsdom has no layout: fakes the sizes that are used by Floating UI to compute positioning
const mockLayout = ({ popperSize = 0, referenceRect, viewportSize = 1000 }) => {
  vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(viewportSize)
  vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(viewportSize)
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(popperSize)
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(popperSize)

  const reference = document.createElement('div')
  vi.spyOn(reference, 'getBoundingClientRect')
  setReferenceRect(reference, referenceRect)

  return reference
}

describe('Popup', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  common.isConformant(Popup, { rendersChildren: false, rendersPortal: true, forwardsRef: false })
  common.hasSubcomponents(Popup, [PopupHeader, PopupContent])

  // Heads up!
  //
  // Our commonTests do not currently handle wrapped components.
  // Nor do they handle components rendered to the body with Portal.
  // The Popup is wrapped in a Portal, so we manually test a few things here.

  describe('children', () => {
    it('renders a Portal', () => {
      const { container } = render(<Popup content='foo' open />)

      // nothing is rendered in place, the popup is rendered by a Portal to the body
      expect(container).toBeEmptyDOMElement()
      assertInBody('[data-suir-portal] .ui.popup.visible')
    })

    it('renders to the document body', () => {
      render(<Popup open />)
      assertInBody('.ui.popup.visible')
    })

    it('renders child text', () => {
      render(<Popup open>child text</Popup>)

      expect(document.querySelector('.ui.popup.visible').textContent).toBe('child text')
    })

    it('renders child components', () => {
      const child = <div data-child />
      render(<Popup open>{child}</Popup>)

      expect(
        document.querySelector('.ui.popup.visible').querySelector('[data-child]'),
        'Popup did not render the child component.',
      ).not.toBe(null)
    })
  })

  describe('className', () => {
    it('should add className to the wrapping node', () => {
      render(<Popup className='some-class' open />)
      assertInBody('.ui.popup.visible.some-class')
    })
  })

  describe('basic', () => {
    it('adds basic to the popup className', () => {
      render(<Popup basic open />)
      assertInBody('.ui.basic.popup.visible')
    })
  })

  describe('disabled', () => {
    it('is not disabled by default', () => {
      const { getByRole } = render(<Popup content='foo' trigger={<button />} />)

      fireEvent.click(getByRole('button'))
      assertInBody('.ui.popup.visible')
    })

    it('does not render Portal if disabled', () => {
      const { getByRole } = render(<Popup content='foo' disabled trigger={<button />} />)

      fireEvent.click(getByRole('button'))
      assertInBody('.ui.popup', false)
    })

    it('does not render Portal even with open prop', () => {
      const { getByRole } = render(<Popup content='foo' open disabled trigger={<button />} />)

      // the trigger is still rendered
      expect(getByRole('button')).toBeInTheDocument()
      assertInBody('.ui.popup', false)
    })
  })

  describe('eventsEnabled ', () => {
    // Floating UI subscribes to these events to update positioning
    it(`is "true" by default`, () => {
      const addEventListener = vi.spyOn(window, 'addEventListener')
      render(<Popup open />)

      expect(addEventListener).toHaveBeenCalledWith('scroll', expect.any(Function))
      expect(addEventListener).toHaveBeenCalledWith('resize', expect.any(Function))
    })

    it(`can be set to "false"`, () => {
      const addEventListener = vi.spyOn(window, 'addEventListener')
      render(<Popup eventsEnabled={false} open />)

      assertInBody('.ui.popup.visible')
      expect(addEventListener).not.toHaveBeenCalledWith('scroll', expect.any(Function))
      expect(addEventListener).not.toHaveBeenCalledWith('resize', expect.any(Function))
    })
  })

  describe('flowing', () => {
    it('adds flowing to the popup className', () => {
      render(<Popup flowing open />)
      assertInBody('.ui.flowing.popup.visible')
    })
  })

  describe('hideOnScroll', () => {
    const trigger = <button>foo</button>

    it('hides on window scroll', () => {
      const { getByRole } = render(
        <Popup content='foo' hideOnScroll trigger={<button>foo</button>} />,
      )

      fireEvent.click(getByRole('button'))
      assertInBody('.ui.popup.visible')

      domEvent.scroll(window)
      assertInBody('.ui.popup.visible', false)
    })

    it('is called with (e, props) when scroll', () => {
      const onClose = vi.fn()

      const { getByRole } = render(
        <Popup content='foo' hideOnScroll onClose={onClose} trigger={trigger} />,
      )

      fireEvent.click(getByRole('button'))
      domEvent.scroll(window)

      expect(onClose).toHaveBeenCalledTimes(1)
      expect(onClose).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ content: 'foo', onClose, trigger }),
      )
    })

    it('not hide on scroll from inside a popup', () => {
      const onClose = vi.fn()
      const child = <div data-child />

      const { getByRole } = render(
        <Popup hideOnScroll onClose={onClose} trigger={trigger}>
          {child}
        </Popup>,
      )
      fireEvent.click(getByRole('button'))

      domEvent.scroll(document.querySelector('[data-child]'))
      expect(onClose).not.toHaveBeenCalled()

      domEvent.scroll(window)
      expect(onClose).toHaveBeenCalledTimes(1)
    })
  })

  describe('hoverable', () => {
    it('can be set to stay visible while hovering the popup', async () => {
      const onClose = vi.fn()
      render(<Popup hoverable onClose={onClose} open />)

      // "closeOnPortalMouseLeave": leaving the popup (the Portal's node) closes it
      fireEvent.mouseLeave(document.querySelector('[data-suir-portal]'))

      await waitFor(() => {
        expect(onClose).toHaveBeenCalledTimes(1)
      })
      expect(onClose).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ open: false }),
      )
    })
  })

  describe('inverted', () => {
    it('adds inverted to the popup className', () => {
      render(<Popup inverted open />)
      assertInBody('.ui.inverted.popup.visible')
    })
  })

  describe('offset', () => {
    const renderPopup = (props) => {
      const context = mockLayout({
        popperSize: 100,
        referenceRect: { top: 300, left: 300, height: 10, width: 10 },
      })

      render(<Popup content='foo' context={context} open position='bottom left' {...props} />)
    }

    it('is not applied by default', async () => {
      renderPopup()

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(300px, 310px)')
      })
    })

    it('applies [skidding, distance] values', async () => {
      renderPopup({ offset: [50, 100] })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(350px, 410px)')
      })
    })

    it('applies a distance only', async () => {
      renderPopup({ offset: [0, 20] })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(300px, 330px)')
      })
    })

    it('accepts a function', async () => {
      const offset = vi.fn(() => [5, 10])
      renderPopup({ offset })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(305px, 320px)')
      })
      expect(offset).toHaveBeenCalledWith({
        placement: 'bottom-start',
        popper: expect.objectContaining({ height: 100, width: 100 }),
        reference: expect.objectContaining({ height: 10, width: 10 }),
      })
    })
  })

  describe('onClose', () => {
    it('is not called on click inside of the popup', () => {
      const onClose = vi.fn()
      render(<Popup defaultOpen onClose={onClose} />)

      domEvent.click('.ui.popup')
      expect(onClose).not.toHaveBeenCalled()
    })

    it('is called on body click', () => {
      const onClose = vi.fn()
      render(<Popup defaultOpen onClose={onClose} />)

      domEvent.click('body')
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('is called when pressing escape', () => {
      const onClose = vi.fn()
      render(<Popup defaultOpen onClose={onClose} />)

      domEvent.keyDown(document, { key: 'Escape' })
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('is not called when the open prop changes to false', () => {
      const onClose = vi.fn()
      const { rerender } = render(<Popup defaultOpen onClose={onClose} />)

      rerender(<Popup defaultOpen onClose={onClose} open={false} />)
      assertInBody('.ui.popup', false)
      expect(onClose).not.toHaveBeenCalled()
    })
  })

  describe('onOpen', () => {
    it('is called on trigger click', () => {
      const onOpen = vi.fn()
      const { container } = render(
        <Popup onOpen={onOpen} trigger={<div id='trigger' />}>
          <p />
        </Popup>,
      )

      fireEvent.click(container.querySelector('#trigger'))
      expect(onOpen).toHaveBeenCalledTimes(1)
      expect(onOpen).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ open: true }),
      )
    })
  })

  describe('onClose', () => {
    it('is called on body click', () => {
      const onClose = vi.fn()
      render(
        <Popup defaultOpen onClose={onClose} trigger={<div />}>
          <p />
        </Popup>,
      )

      domEvent.click(document.body)
      expect(onClose).toHaveBeenCalled()
      expect(onClose).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ open: false }),
      )
    })
  })

  describe('open', () => {
    it('is not open by default', () => {
      render(<Popup />)
      assertInBody('.ui.popup.visible', false)
    })

    it('is passed to Portal open', () => {
      const { unmount } = render(<Popup open />)
      assertInBody('.ui.popup.visible')
      unmount()

      render(<Popup open={false} />)
      assertInBody('.ui.popup', false)
    })

    it('does not show the popup when false', () => {
      render(<Popup open={false} />)
      assertInBody('.ui.popup.visible', false)
    })

    it('shows the popup on changing from false to true', () => {
      const { rerender } = render(<Popup open={false} />)
      assertInBody('.ui.popup.visible', false)

      rerender(<Popup open />)
      assertInBody('.ui.popup.visible')
    })

    it('hides the popup on changing from true to false', () => {
      const { rerender } = render(<Popup open />)
      assertInBody('.ui.popup.visible')

      rerender(<Popup open={false} />)
      assertInBody('.ui.popup.visible', false)
    })
  })

  describe('pinned', () => {
    // The reference is close to the top of the viewport: the popup does not fit above it and
    // "flip" middleware of Floating UI moves it below the reference
    const renderPopup = (props) => {
      const context = mockLayout({
        popperSize: 100,
        referenceRect: { top: 10, left: 10, height: 10, width: 10 },
      })

      render(<Popup content='foo' context={context} open position='top left' {...props} />)
    }

    it(`is "true" by default`, async () => {
      renderPopup()

      await waitFor(() => {
        expect(document.querySelector('.ui.popup')).toHaveClass('bottom', 'left')
      })
      expect(document.querySelector('.ui.popup')).not.toHaveClass('top')
    })

    it(`disables "flip" middleware in Floating UI when is "true"`, async () => {
      renderPopup({ pinned: true })

      // waits for positioning by Floating UI
      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(10px, -90px)')
      })
      expect(document.querySelector('.ui.popup')).toHaveClass('top', 'left')
      expect(document.querySelector('.ui.popup')).not.toHaveClass('bottom')
    })

    it(`enables "flip" middleware in Floating UI when is "false"`, async () => {
      renderPopup({ pinned: false })

      await waitFor(() => {
        expect(document.querySelector('.ui.popup')).toHaveClass('bottom', 'left')
      })
      expect(document.querySelector('.ui.popup')).not.toHaveClass('top')
    })
  })

  describe('position', () => {
    _.forEach(positionsMapping, (placement, position) => {
      it(`passes the "${position}" as "${placement}" to Floating UI`, () => {
        render(<Popup open position={position} />)

        // a className is computed from the placement of Floating UI
        expect(document.querySelector('.ui.popup')).toHaveClass(...position.split(' '))
      })
    })
  })

  describe('positionFixed', () => {
    it(`is not defiend by default`, () => {
      render(<Popup open />)

      expect(getPopperElement()).toHaveStyle({ position: 'absolute' })
    })

    it(`can be set to "true"`, () => {
      render(<Popup positionFixed open />)

      expect(getPopperElement()).toHaveStyle({ position: 'fixed' })
    })
  })

  describe('popper', () => {
    it('passes a zIndex value from .popup', async () => {
      render(<Popup open style={{ zIndex: 5000 }} />)

      const popperNode = getPopperElement()

      await waitFor(() => {
        expect(popperNode.style.zIndex).toBe('5000')
      })
    })

    it('zIndex passed to a shorthand wins', async () => {
      render(<Popup open popper={{ style: { zIndex: 100 } }} style={{ zIndex: 5000 }} />)

      const popperNode = getPopperElement()

      // waits until Floating UI has positioned the element
      await waitFor(() => {
        expect(popperNode.style.transform).toMatch(/translate/)
      })
      expect(popperNode.style.zIndex).toBe('100')
    })

    it('additional props can be passed via shorthand', () => {
      render(<Popup open popper={{ className: 'foo', id: 'bar' }} />)
      const popperElement = getPopperElement()

      expect(popperElement).toHaveAttribute('class', 'foo')
      expect(popperElement).toHaveAttribute('id', 'bar')
    })

    it('"style" prop is merged', () => {
      render(<Popup open popper={{ style: { color: 'red', display: 'block' } }} />)
      const popperElement = getPopperElement()

      // inline styles are checked: jest-dom's "toHaveStyle" does not normalize named colors
      // ("red" vs. "rgb(255, 0, 0)") with jsdom 26
      expect(popperElement.style.color).toBe('red')
      expect(popperElement.style.display).toBe('flex')
    })
  })

  describe('popperMiddleware', () => {
    it('is applied after built-in middleware', async () => {
      const context = mockLayout({
        popperSize: 100,
        referenceRect: { top: 300, left: 300, height: 10, width: 10 },
      })

      render(
        <Popup
          content='foo'
          context={context}
          open
          popperMiddleware={[offsetMiddleware(20)]}
          position='bottom left'
        />,
      )

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(300px, 330px)')
      })
    })
  })

  describe('popperDependencies', () => {
    const renderPopup = (props) => {
      const context = mockLayout({
        popperSize: 100,
        referenceRect: { top: 300, left: 300, height: 10, width: 10 },
      })
      const element = (nextProps) => (
        <Popup
          content='foo'
          context={context}
          eventsEnabled={false}
          open
          position='bottom left'
          {...props}
          {...nextProps}
        />
      )
      const { rerender } = render(element())

      return { context, rerender: (nextProps) => rerender(element(nextProps)) }
    }

    it('updates a position if dependencies are changed', async () => {
      const { context, rerender } = renderPopup({ popperDependencies: [1] })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(300px, 310px)')
      })

      setReferenceRect(context, { top: 300, left: 400, height: 10, width: 10 })
      rerender({ popperDependencies: [2] })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(400px, 310px)')
      })
    })

    it('skips an update if dependencies are the same', async () => {
      const { context, rerender } = renderPopup({ popperDependencies: [1] })

      await waitFor(() => {
        expect(getPopperElement().style.transform).toBe('translate(300px, 310px)')
      })

      setReferenceRect(context, { top: 300, left: 400, height: 10, width: 10 })
      rerender({ popperDependencies: [1] })

      await new Promise((resolve) => {
        setTimeout(resolve, 50)
      })
      expect(getPopperElement().style.transform).toBe('translate(300px, 310px)')
    })
  })

  describe('size', () => {
    const sizes = _.without(SUI.SIZES, 'medium', 'big', 'massive')

    sizes.forEach((size) => {
      it(`adds the ${size} to the popup className`, () => {
        render(<Popup size={size} open />)
        assertInBody(`.ui.${size}.popup`)
      })
    })
  })

  describe('trigger', () => {
    it('opens Popup on click', () => {
      const { getByRole } = render(<Popup on='click' content='foo' trigger={<button />} />)

      fireEvent.click(getByRole('button'))
      assertInBody('.ui.popup.visible')
    })

    it('opens Popup on hover', async () => {
      const { getByRole } = render(<Popup content='foo' mouseEnterDelay={0} trigger={<button />} />)

      fireEvent.mouseEnter(getByRole('button'))
      await waitFor(() => {
        assertInBody('.ui.popup.visible')
      })
    })

    it('opens Popup on focus', () => {
      const { getByRole } = render(<Popup on='focus' content='foo' trigger={<input />} />)

      fireEvent.focus(getByRole('textbox'))
      assertInBody('.ui.popup.visible')
    })

    it('opens Popup on multiple', async () => {
      const { getByRole } = render(
        <Popup on={['click', 'hover']} content='foo' trigger={<button />} />,
      )
      const button = getByRole('button')

      fireEvent.click(button)
      assertInBody('.ui.popup.visible')

      domEvent.click('body')
      assertInBody('.ui.popup', false)

      fireEvent.mouseEnter(button)
      await waitFor(() => {
        assertInBody('.ui.popup.visible')
      })
    })
  })

  describe('wide', () => {
    it('adds to the popup className', () => {
      render(<Popup wide open />)
      assertInBody('.ui.wide.popup.visible')
    })

    it('adds "very" to the popup className', () => {
      render(<Popup wide='very' open />)
      assertInBody('.ui.very.wide.popup.visible')
    })
  })
})
