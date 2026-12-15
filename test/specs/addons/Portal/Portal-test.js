import { act, fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import PropTypes from 'prop-types'
import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import * as common from 'test/specs/commonTests'
import { domEvent } from 'test/utils'
import Portal from 'src/addons/Portal/Portal'
import PortalInner from 'src/addons/Portal/PortalInner'
import wait from 'test/utils/wait'

const createHandlingComponent = (eventName) =>
  class HandlingComponent extends React.Component {
    handleEvent = (e) => this.props.handler(e, this.props)

    render() {
      const buttonProps = { [eventName]: this.handleEvent }

      return <button {...buttonProps} />
    }
  }

// Portal renders its content (PortalInner) directly into document.body, next to RTL's container
const isPortalOpen = (container) => _.some(document.body.children, (node) => node !== container)

describe('Portal', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  common.hasSubcomponents(Portal, [PortalInner])
  common.hasValidTypings(Portal, { forwardsRef: false })

  it('propTypes.children should be required', () => {
    expect(Portal.propTypes.children).toBe(PropTypes.node.isRequired)
  })

  it('does not call this.setState() if portal is unmounted', async () => {
    // Portal is a function component: a state update after unmount is reported by React via
    // console.error
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container, unmount } = render(
      <Portal open>
        <p />
      </Portal>,
    )
    expect(isPortalOpen(container)).toBe(true)

    unmount()
    await wait(0)

    expect(isPortalOpen(container)).toBe(false)
    expect(consoleError).not.toHaveBeenCalled()
  })

  describe('open', () => {
    it('opens the portal when toggled from false to true', () => {
      const { container, rerender } = render(
        <Portal open={false}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      rerender(
        <Portal open>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)
    })

    it('closes the portal when toggled from true to false ', () => {
      const { container, rerender } = render(
        <Portal open>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      rerender(
        <Portal open={false}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)
    })
  })

  describe('onMount', () => {
    it('called when portal opens', () => {
      const props = { open: false, onMount: vi.fn() }
      const { rerender } = render(
        <Portal {...props}>
          <p />
        </Portal>,
      )

      rerender(
        <Portal {...props} open>
          <p />
        </Portal>,
      )
      expect(props.onMount).toHaveBeenCalledTimes(1)
    })

    it('is not called when portal receives props', () => {
      const props = { open: false, onMount: vi.fn() }
      const { rerender } = render(
        <Portal {...props}>
          <p />
        </Portal>,
      )

      rerender(
        <Portal {...props} open className='old'>
          <p />
        </Portal>,
      )
      expect(props.onMount).toHaveBeenCalledTimes(1)

      rerender(
        <Portal {...props} open className='new'>
          <p />
        </Portal>,
      )
      expect(props.onMount).toHaveBeenCalledTimes(1)
    })
  })

  describe('onUnmount', () => {
    it('is called when portal closes', () => {
      const props = { open: true, onUnmount: vi.fn() }
      const { rerender } = render(
        <Portal {...props}>
          <p />
        </Portal>,
      )

      rerender(
        <Portal {...props} open={false}>
          <p />
        </Portal>,
      )
      expect(props.onUnmount).toHaveBeenCalledTimes(1)
    })

    it('is not called when portal receives props', () => {
      const props = { open: true, onUnmount: vi.fn() }
      const { rerender } = render(
        <Portal {...props}>
          <p />
        </Portal>,
      )

      rerender(
        <Portal {...props} open={false} className='old'>
          <p />
        </Portal>,
      )
      expect(props.onUnmount).toHaveBeenCalledTimes(1)

      rerender(
        <Portal {...props} open={false} className='new'>
          <p />
        </Portal>,
      )
      expect(props.onUnmount).toHaveBeenCalledTimes(1)
    })

    it('is called only once when portal closes and then is unmounted', () => {
      const onUnmount = vi.fn()
      const { rerender, unmount } = render(
        <Portal onUnmount={onUnmount} open>
          <p />
        </Portal>,
      )

      rerender(
        <Portal onUnmount={onUnmount} open={false}>
          <p />
        </Portal>,
      )
      unmount()
      expect(onUnmount).toHaveBeenCalledTimes(1)
    })

    it('is called only once when directly unmounting', () => {
      const onUnmount = vi.fn()
      const { unmount } = render(
        <Portal onUnmount={onUnmount} open>
          <p />
        </Portal>,
      )

      unmount()
      expect(onUnmount).toHaveBeenCalledTimes(1)
    })
  })

  describe('onOpen', () => {
    it('is called on trigger click', () => {
      const onOpen = vi.fn()
      const { container } = render(
        <Portal onOpen={onOpen} trigger={<div id='trigger' />}>
          <p />
        </Portal>,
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
        <Portal defaultOpen onClose={onClose} trigger={<div />}>
          <p />
        </Portal>,
      )

      domEvent.click(document.body)
      expect(onClose).toHaveBeenCalled()
      expect(onClose).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ open: false }),
      )
    })
  })

  describe('trigger', () => {
    it('renders null when not set', () => {
      const { container } = render(
        <Portal>
          <p />
        </Portal>,
      )

      expect(container).toBeEmptyDOMElement()
      expect(isPortalOpen(container)).toBe(false)
    })

    it('renders the trigger when set', () => {
      const text = 'open by click on me'
      const trigger = <button>{text}</button>
      const { container } = render(
        <Portal trigger={trigger}>
          <p />
        </Portal>,
      )

      expect(container.textContent).toBe(text)
    })

    _.forEach(['onBlur', 'onClick', 'onFocus', 'onMouseLeave', 'onMouseEnter'], (handlerName) => {
      it(`handles ${handlerName} on trigger and passes all arguments`, () => {
        const eventName = handlerName.substring(2)
        const handler = vi.fn()
        const Trigger = createHandlingComponent(handlerName)
        const trigger = <Trigger color='blue' handler={handler} />

        const { container } = render(
          <Portal trigger={trigger}>
            <p />
          </Portal>,
        )
        const button = container.querySelector('button')
        fireEvent[_.camelCase(eventName)](button)

        expect(handler).toHaveBeenCalledTimes(1)
        expect(handler).toHaveBeenCalledWith(
          expect.objectContaining({ type: _.toLower(eventName), target: button }),
          expect.objectContaining({
            handler,
            color: 'blue',
          }),
        )
      })
    })
  })

  describe('triggerRef', () => {
    it('calls itself and an original ref', () => {
      const elementRef = React.createRef()
      const triggerRef = React.createRef()

      const { container } = render(
        <Portal trigger={<div id='trigger' ref={elementRef} />} triggerRef={triggerRef}>
          <p />
        </Portal>,
      )
      const element = container.firstElementChild

      expect(element.tagName).toBe('DIV')

      expect(elementRef.current).toBe(element)
      expect(triggerRef.current).toBe(element)
    })
  })

  describe('mountNode', () => {
    it('passed to PortalInner', () => {
      const mountNode = document.createElement('div')
      const { container } = render(
        <Portal mountNode={mountNode} open>
          <p id='inner' />
        </Portal>,
      )

      expect(mountNode.firstElementChild).toBe(mountNode.querySelector('#inner'))
      expect(mountNode.firstElementChild.tagName).toBe('P')
      expect(isPortalOpen(container)).toBe(false)
    })
  })

  describe('openOnTriggerClick', () => {
    it('defaults to true', () => {
      const onTriggerClick = vi.fn()
      const trigger = <button onClick={onTriggerClick}>button</button>

      const { container } = render(
        <Portal trigger={trigger}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.click(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(true)
      expect(onTriggerClick).toHaveBeenCalledTimes(1)
    })

    it('does not open the portal on trigger click when false', () => {
      const spy = vi.fn()
      const trigger = <button onClick={spy}>button</button>

      const { container } = render(
        <Portal trigger={trigger} openOnTriggerClick={false}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.click(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(false)
      expect(spy).toHaveBeenCalledTimes(1)
    })

    it('opens the portal on trigger click when true', () => {
      const spy = vi.fn()
      const trigger = <button onClick={spy}>button</button>

      const { container } = render(
        <Portal trigger={trigger} openOnTriggerClick>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.click(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(true)
      expect(spy).toHaveBeenCalledTimes(1)
    })
  })

  describe('closeOnTriggerClick', () => {
    it('does not close the portal on click', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.click(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(true)
    })

    it('closes the portal on click when set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen closeOnTriggerClick>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.click(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(false)
    })
  })

  describe('openOnTriggerMouseEnter', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('does not open the portal on mouseenter when not set', () => {
      const { container } = render(
        <Portal trigger={<button />}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.mouseEnter(container.querySelector('button'))
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(false)
    })

    it('opens the portal on mouseenter when set', () => {
      const { container } = render(
        <Portal trigger={<button />} openOnTriggerMouseEnter mouseEnterDelay={0}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.mouseEnter(container.querySelector('button'))
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(true)
    })

    /**
     * e--l--d--v
     * ^: mouseenter
     *    ^: BEFORE_DELAY: mouseleave
     *       ^: expected DELAY
     *          ^: final validation
     */
    it('does not open the portal when leave before delay', () => {
      const DELAY = 20
      const BEFORE_DELAY = 10

      const { container } = render(
        <Portal trigger={<button />} openOnTriggerMouseEnter mouseEnterDelay={DELAY}>
          <p />
        </Portal>,
      )
      const button = container.querySelector('button')

      expect(isPortalOpen(container)).toBe(false)
      fireEvent.mouseEnter(button)

      act(() => {
        vi.advanceTimersByTime(BEFORE_DELAY)
      })

      expect(isPortalOpen(container)).toBe(false)
      fireEvent.mouseLeave(button)

      act(() => {
        vi.advanceTimersByTime(DELAY)
      })

      expect(isPortalOpen(container)).toBe(false)
    })
  })

  describe('closeOnTriggerMouseLeave', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('does not close the portal on mouseleave when not set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen mouseLeaveDelay={0}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.mouseLeave(container.querySelector('button'))
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(true)
    })

    it('closes the portal on mouseleave when set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen closeOnTriggerMouseLeave mouseLeaveDelay={0}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.mouseLeave(container.querySelector('button'))
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(false)
    })

    /**
     * e--l--e--d--v
     * ^: mouseenter
     *    ^: mouseleave
     *       ^: BEFORE_DELAY: reenter
     *          ^: expected DELAY
     *             ^: final validation
     */
    it('does not close the portal when reenter before delay', () => {
      const DELAY = 20
      const BEFORE_DELAY = 10

      const { container } = render(
        <Portal
          trigger={<button />}
          openOnTriggerMouseEnter
          closeOnTriggerMouseLeave
          mouseLeaveDelay={DELAY}
        >
          <p />
        </Portal>,
      )
      const button = container.querySelector('button')

      expect(isPortalOpen(container)).toBe(false)
      fireEvent.mouseEnter(button)

      act(() => {
        vi.advanceTimersByTime(BEFORE_DELAY)
      })

      expect(isPortalOpen(container)).toBe(true)
      fireEvent.mouseLeave(button)

      act(() => {
        vi.advanceTimersByTime(BEFORE_DELAY)
      })

      expect(isPortalOpen(container)).toBe(true)
      fireEvent.mouseEnter(button)

      act(() => {
        vi.advanceTimersByTime(DELAY)
      })

      expect(isPortalOpen(container)).toBe(true)
    })
  })

  describe('closeOnPortalMouseLeave', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('does not close the portal on mouseleave of portal when not set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen mouseLeaveDelay={0}>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.mouseLeave('#inner')
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(true)
    })

    it('closes the portal on mouseleave of portal when set', () => {
      const { container } = render(
        <Portal closeOnPortalMouseLeave defaultOpen mouseLeaveDelay={0} trigger={<button />}>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.mouseLeave('#inner')
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(false)
    })

    it("does not close the portal on mouseleave triggered by the portal's children", () => {
      const { container } = render(
        <Portal closeOnPortalMouseLeave defaultOpen mouseLeaveDelay={0} trigger={<button />}>
          <div>
            <p id='child' />
          </div>
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.mouseLeave('#child')
      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(isPortalOpen(container)).toBe(true)
    })
  })

  describe('closeOnTriggerMouseLeave + closeOnPortalMouseLeave', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('closes the portal on trigger mouseleave even when portal receives mouseenter within limit', () => {
      const delay = 10
      const { container } = render(
        <Portal trigger={<button />} defaultOpen closeOnTriggerMouseLeave mouseLeaveDelay={delay}>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.mouseLeave(container.querySelector('button'))

      // Fire a mouseEnter on the portal within the time limit
      act(() => {
        vi.advanceTimersByTime(delay - 1)
      })
      domEvent.mouseEnter('#inner')

      // The portal should close because closeOnPortalMouseLeave not set
      act(() => {
        vi.advanceTimersByTime(2)
      })
      expect(isPortalOpen(container)).toBe(false)
    })

    it('does not close the portal on trigger mouseleave when portal receives mouseenter within limit', () => {
      const delay = 10
      const { container } = render(
        <Portal
          trigger={<button />}
          defaultOpen
          closeOnTriggerMouseLeave
          closeOnPortalMouseLeave
          mouseLeaveDelay={delay}
        >
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.mouseLeave(container.querySelector('button'))

      // Fire a mouseEnter on the portal within the time limit
      act(() => {
        vi.advanceTimersByTime(delay - 1)
      })
      domEvent.mouseEnter('#inner')

      // The portal should not have closed
      act(() => {
        vi.advanceTimersByTime(2)
      })
      expect(isPortalOpen(container)).toBe(true)
    })
  })

  describe('openOnTriggerFocus', () => {
    it('does not open the portal on focus when not set', () => {
      const { container } = render(
        <Portal trigger={<button />}>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.focus(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(false)
    })

    it('opens the portal on focus when set', () => {
      const { container } = render(
        <Portal trigger={<button />} openOnTriggerFocus>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(false)

      fireEvent.focus(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(true)
    })
  })

  describe('closeOnTriggerBlur', () => {
    it('does not close the portal on blur when not set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.blur(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(true)
    })

    it('closes the portal on blur when set', () => {
      const { container } = render(
        <Portal trigger={<button />} defaultOpen closeOnTriggerBlur>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      fireEvent.blur(container.querySelector('button'))
      expect(isPortalOpen(container)).toBe(false)
    })
  })

  describe('closeOnEscape', () => {
    it('closes the portal on escape', () => {
      const { container } = render(
        <Portal closeOnEscape defaultOpen>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.keyDown(document, { key: 'Escape' })
      expect(isPortalOpen(container)).toBe(false)
    })

    it('does not close the portal on escape when false', () => {
      const { container } = render(
        <Portal closeOnEscape={false} defaultOpen>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.keyDown(document, { key: 'Escape' })
      expect(isPortalOpen(container)).toBe(true)
    })
  })

  describe('closeOnDocumentClick', () => {
    it('closes the portal on document click', () => {
      const { container } = render(
        <Portal closeOnDocumentClick defaultOpen>
          <p />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.click(document)
      expect(isPortalOpen(container)).toBe(false)
    })

    it('does not close on click inside', () => {
      const { container } = render(
        <Portal closeOnDocumentClick defaultOpen>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.click('#inner')
      expect(isPortalOpen(container)).toBe(true)
    })

    it('does not close on mousedown inside and mouseup outside', () => {
      const { container } = render(
        <Portal closeOnDocumentClick defaultOpen>
          <p id='inner' />
        </Portal>,
      )
      expect(isPortalOpen(container)).toBe(true)

      domEvent.mouseDown('#inner')
      domEvent.click(document)
      expect(isPortalOpen(container)).toBe(true)
    })
  })

  // Heads Up!
  // Portals used to take focus on mount and restore focus to the original activeElement on unMount.
  // One by one, these auto set/remove focus features were removed and the assertions negated.
  // Leave these tests here to ensure we aren't ever stealing focus.
  describe('focus', () => {
    it('does not take focus onMount', async () => {
      render(
        <Portal defaultOpen>
          <p id='inner' />
        </Portal>,
      )

      await wait(0)
      expect(document.getElementById('inner')).toBeInTheDocument()
      expect(document.activeElement).not.toBe(document.getElementById('inner'))
    })

    it('does not take focus on unMount', async () => {
      const input = document.createElement('input')
      document.body.appendChild(input)

      input.focus()
      expect(document.activeElement).toBe(input)

      const { rerender, unmount } = render(
        <Portal open>
          <p />
        </Portal>,
      )
      expect(document.activeElement).toBe(input)

      await wait(0)
      expect(document.activeElement).toBe(input)

      rerender(
        <Portal open={false}>
          <p />
        </Portal>,
      )
      unmount()

      expect(document.activeElement).toBe(input)

      document.body.removeChild(input)
    })

    it('does not take focus on re-render', async () => {
      const input = document.createElement('input')
      document.body.appendChild(input)

      input.focus()
      expect(document.activeElement).toBe(input)

      const { rerender } = render(
        <Portal defaultOpen>
          <p />
        </Portal>,
      )
      expect(document.activeElement).toBe(input)

      await wait(0)
      expect(document.activeElement).toBe(input)

      rerender(
        <Portal defaultOpen>
          <p />
        </Portal>,
      )
      expect(document.activeElement).toBe(input)

      document.body.removeChild(input)
    })
  })
})
