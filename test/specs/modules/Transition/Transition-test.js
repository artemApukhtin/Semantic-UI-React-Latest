import { act, render } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SUI } from 'src/lib'
import Transition from 'src/modules/Transition/Transition'
import TransitionGroup from 'src/modules/Transition/TransitionGroup'
import {
  TRANSITION_STATUS_ENTERED,
  TRANSITION_STATUS_ENTERING,
  TRANSITION_STATUS_EXITED,
  TRANSITION_STATUS_EXITING,
} from 'src/modules/Transition/utils/computeStatuses'
import * as common from 'test/specs/commonTests'

/**
 * Renders a Transition with a child element. Returns RTL's result extended with:
 * - getNode() - the rendered child (or null when nothing is rendered)
 * - setProps() - merges new props with the previous ones and rerenders (like Enzyme's setProps)
 */
const renderTransition = (props = {}, child = <p />) => {
  let currentProps = props
  const result = render(<Transition {...currentProps}>{child}</Transition>)

  return {
    ...result,
    getNode: () => result.container.firstElementChild,
    setProps: (nextProps) => {
      currentProps = { ...currentProps, ...nextProps }
      result.rerender(<Transition {...currentProps}>{child}</Transition>)
    },
  }
}

const expectStatus = (node, status) => expect(node).toHaveAttribute('data-test-status', status)
const expectNextStatus = (node, status) =>
  expect(node).toHaveAttribute('data-test-next-status', status)
const advanceTimers = (ms) =>
  act(() => {
    vi.advanceTimersByTime(ms)
  })

describe('Transition', () => {
  common.hasSubcomponents(Transition, [TransitionGroup])
  common.hasValidTypings(Transition, { forwardsRef: false })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('animation', () => {
    SUI.DIRECTIONAL_TRANSITIONS.forEach((animation) => {
      it(`directional ${animation}`, () => {
        const { getNode, setProps } = renderTransition({ animation, transitionOnMount: true })

        expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
        animation.split(' ').forEach((className) => expect(getNode()).toHaveClass(className))
        expect(getNode()).toHaveClass('in')

        setProps({ visible: false })
        expectStatus(getNode(), TRANSITION_STATUS_EXITING)
        animation.split(' ').forEach((className) => expect(getNode()).toHaveClass(className))
        expect(getNode()).toHaveClass('out')
      })
    })

    SUI.STATIC_TRANSITIONS.forEach((animation) => {
      it(`static ${animation}`, () => {
        const { getNode, setProps } = renderTransition({ animation, transitionOnMount: true })

        expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
        expect(getNode()).toHaveClass(animation)
        expect(getNode()).not.toHaveClass('in')

        setProps({ visible: false })
        expectStatus(getNode(), TRANSITION_STATUS_EXITING)
        expect(getNode()).toHaveClass(animation)
        expect(getNode()).not.toHaveClass('out')
      })
    })

    it('supports custom animations', () => {
      const { getNode, setProps } = renderTransition({ animation: 'jump', transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).toHaveClass('jump')

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).toHaveClass('jump')
    })
  })

  describe('className', () => {
    it("passes element's className", () => {
      const { getNode } = renderTransition({}, <p className='foo bar' />)

      expect(getNode()).toHaveClass('foo')
      expect(getNode()).toHaveClass('bar')
    })

    it('adds classes when ENTERED', () => {
      const { getNode } = renderTransition({ transitionOnMount: false })

      expect(getNode()).toHaveClass('visible')
      expect(getNode()).toHaveClass('transition')
    })

    it('adds classes when ENTERING', () => {
      const { getNode } = renderTransition({ transitionOnMount: true })

      expect(getNode()).toHaveClass('animating')
      expect(getNode()).toHaveClass('visible')
      expect(getNode()).toHaveClass('transition')
    })

    it('adds classes when EXITED', () => {
      const { getNode } = renderTransition({
        visible: false,
        mountOnShow: false,
        unmountOnHide: false,
      })

      expect(getNode()).toHaveClass('hidden')
      expect(getNode()).toHaveClass('transition')
    })

    it('adds classes when EXITING', () => {
      const { getNode, setProps } = renderTransition({ transitionOnMount: false })
      setProps({ visible: false })

      expect(getNode()).toHaveClass('animating')
      expect(getNode()).toHaveClass('visible')
      expect(getNode()).toHaveClass('transition')
    })
  })

  describe('directional', () => {
    it('adds classes when is "true"', () => {
      const { getNode, setProps } = renderTransition({ directional: true, transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).toHaveClass('in')

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).toHaveClass('out')
    })

    it('do not add classes when is "false"', () => {
      const { getNode, setProps } = renderTransition({
        directional: false,
        transitionOnMount: true,
      })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).not.toHaveClass('in')

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).not.toHaveClass('out')
    })
  })

  describe('children', () => {
    it('clones element', () => {
      const { container } = renderTransition({}, <p className='foo' />)

      expect(container.querySelector('p.foo')).toBeInTheDocument()
    })

    it('returns null when UNMOUNTED', () => {
      // Heads up! `mountOnShow={false} unmountOnHide={false}` results in EXITED (see "sets statuses
      // when mount is disabled"), `unmountOnHide` is required to get UNMOUNTED status
      const { container } = renderTransition(
        { mountOnShow: false, unmountOnHide: true, visible: false },
        <p className='foo bar' />,
      )

      expect(container).toBeEmptyDOMElement()
    })
  })

  describe('constructor', () => {
    it('has default statuses', () => {
      const { getNode } = renderTransition()

      expectStatus(getNode(), TRANSITION_STATUS_ENTERED)
      expect(getNode()).not.toHaveAttribute('data-test-next-status')
    })

    it('sets statuses when `visible` is false', () => {
      const { container } = renderTransition({ visible: false })

      expect(container.querySelector('p')).not.toBeInTheDocument()
    })

    it('sets statuses when mount is disabled', () => {
      const { getNode } = renderTransition({
        visible: false,
        mountOnShow: false,
        unmountOnHide: false,
      })

      expectStatus(getNode(), TRANSITION_STATUS_EXITED)
      expect(getNode()).not.toHaveAttribute('data-test-next-status')
    })
  })

  describe('duration', () => {
    it('does not apply to style when ENTERED', () => {
      const { getNode } = renderTransition({ transitionOnMount: false })

      expect(getNode().style.animationDuration).toBe('')
    })

    it('applies default value to style when ENTERING', () => {
      const { getNode } = renderTransition({ transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).toHaveStyle({ animationDuration: '500ms' })
    })

    it('applies numeric value to style when ENTERING', () => {
      const { getNode } = renderTransition({ duration: 1000, transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).toHaveStyle({ animationDuration: '1000ms' })
    })

    it('applies object value to style when ENTERING', () => {
      const { getNode } = renderTransition({
        duration: { hide: 1000, show: 2000 },
        transitionOnMount: true,
      })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(getNode()).toHaveStyle({ animationDuration: '2000ms' })
    })

    it('does not apply to style when EXITED', () => {
      const { getNode } = renderTransition({
        visible: false,
        mountOnShow: false,
        unmountOnHide: false,
      })

      expectStatus(getNode(), TRANSITION_STATUS_EXITED)
      expect(getNode().style.animationDuration).toBe('')
    })

    it('applies default value to style when EXITING', () => {
      const { getNode, setProps } = renderTransition()

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).toHaveStyle({ animationDuration: '500ms' })
    })

    it('applies numeric value to style when EXITING', () => {
      const { getNode, setProps } = renderTransition({ duration: 1000 })

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).toHaveStyle({ animationDuration: '1000ms' })
    })

    it('applies object value to style when EXITING', () => {
      const { getNode, setProps } = renderTransition({ duration: { hide: 1000, show: 2000 } })

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(getNode()).toHaveStyle({ animationDuration: '1000ms' })
    })
  })

  describe('visible', () => {
    it('updates status when set to false while ENTERING', () => {
      const { getNode, setProps } = renderTransition({ transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)
    })

    it('updates status when set to false while ENTERED', () => {
      const { getNode, setProps } = renderTransition({ transitionOnMount: false })
      expectStatus(getNode(), TRANSITION_STATUS_ENTERED)

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)
    })

    it('updates status when set to true while UNMOUNTED', () => {
      const { container, getNode, setProps } = renderTransition({ visible: false })
      expect(container.querySelector('p')).not.toBeInTheDocument()

      setProps({ visible: true })
      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expectNextStatus(getNode(), TRANSITION_STATUS_ENTERED)
    })

    it('updates next status when set to true while performs an ENTERING transition', () => {
      vi.useFakeTimers()
      const onHide = vi.fn()

      const { getNode, setProps } = renderTransition({
        duration: 10,
        transitionOnMount: true,
        onHide,
      })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)

      advanceTimers(10)
      expect(onHide).toHaveBeenCalledTimes(1)
      expectStatus(getNode(), TRANSITION_STATUS_EXITED)
    })

    it('updates next status when set to true while performs an EXITING transition', () => {
      vi.useFakeTimers()
      const onShow = vi.fn()

      const { getNode, setProps } = renderTransition({ duration: 10, onShow, visible: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERED)

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)

      setProps({ visible: true })
      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expectNextStatus(getNode(), TRANSITION_STATUS_ENTERED)

      advanceTimers(10)
      expect(onShow).toHaveBeenCalledTimes(1)
      expectStatus(getNode(), TRANSITION_STATUS_ENTERED)
    })
  })

  describe('onComplete', () => {
    it('is called with (null, props) when transition completed', () => {
      const onComplete = vi.fn()

      renderTransition({ duration: 0, onComplete, transitionOnMount: true })

      expect(onComplete).toHaveBeenCalledTimes(1)
      expect(onComplete).toHaveBeenCalledWith(
        null,
        expect.objectContaining({
          duration: 0,
          status: TRANSITION_STATUS_ENTERED,
        }),
      )
    })

    it('is called after a render with visibility changes', () => {
      // This test ensures that a setTimeout will not be cleared on a simple rerender
      // https://github.com/Semantic-Org/Semantic-UI-React/issues/4059
      vi.useFakeTimers()
      const onComplete = vi.fn()

      const { setProps } = renderTransition({
        duration: 200,
        onComplete,
        transitionOnMount: true,
      })

      advanceTimers(100)
      setProps({})
      expect(onComplete).not.toHaveBeenCalled()

      advanceTimers(150)
      expect(onComplete).toHaveBeenCalledTimes(1)
    })
  })

  describe('onHide', () => {
    it('is called with (null, props) when hidden', () => {
      const onHide = vi.fn()

      const { setProps } = renderTransition({ duration: 0, onHide, transitionOnMount: false })
      setProps({ visible: false })

      expect(onHide).toHaveBeenCalledTimes(1)
      expect(onHide).toHaveBeenCalledWith(
        null,
        expect.objectContaining({
          duration: 0,
          status: TRANSITION_STATUS_EXITED,
        }),
      )
    })

    it('depends on the specified duration', () => {
      vi.useFakeTimers()
      const onHide = vi.fn()

      const { getNode, setProps } = renderTransition({
        duration: { hide: 200 },
        onHide,
        transitionOnMount: false,
      })

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)

      advanceTimers(100)
      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expect(onHide).not.toHaveBeenCalled()

      advanceTimers(100)
      expect(onHide).toHaveBeenCalledTimes(1)
      expectStatus(getNode(), TRANSITION_STATUS_EXITED)
    })

    it('will be called once even during rerender', () => {
      const onStart = vi.fn()

      const { getNode, setProps } = renderTransition({ duration: 200, onStart })

      setProps({ visible: false })

      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)

      setProps({})

      expectStatus(getNode(), TRANSITION_STATUS_EXITING)
      expectNextStatus(getNode(), TRANSITION_STATUS_EXITED)

      expect(onStart).toHaveBeenCalledTimes(1)
    })
  })

  describe('onShow', () => {
    it('is called with (null, props) when shown', () => {
      const onShow = vi.fn()

      renderTransition({ duration: 0, onShow, transitionOnMount: true })

      expect(onShow).toHaveBeenCalledTimes(1)
      expect(onShow).toHaveBeenCalledWith(
        null,
        expect.objectContaining({
          duration: 0,
          status: TRANSITION_STATUS_ENTERED,
        }),
      )
    })

    it('depends on the specified duration', () => {
      vi.useFakeTimers()
      const onShow = vi.fn()

      const { getNode } = renderTransition({
        duration: { show: 200 },
        onShow,
        transitionOnMount: true,
      })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)

      advanceTimers(100)
      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expect(onShow).not.toHaveBeenCalled()

      advanceTimers(100)
      expect(onShow).toHaveBeenCalledTimes(1)
      expectStatus(getNode(), TRANSITION_STATUS_ENTERED)
    })
  })

  describe('onStart', () => {
    it('is called with (null, props) when transition started', () => {
      const onStart = vi.fn()

      renderTransition({ duration: 0, onStart, transitionOnMount: true })

      expect(onStart).toHaveBeenCalledTimes(1)
      expect(onStart).toHaveBeenCalledWith(
        null,
        expect.objectContaining({
          duration: 0,
          status: TRANSITION_STATUS_ENTERING,
        }),
      )
    })

    it('will be called once even during rerender', () => {
      const onStart = vi.fn()

      const { getNode, setProps } = renderTransition({
        duration: 200,
        onStart,
        transitionOnMount: true,
      })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expectNextStatus(getNode(), TRANSITION_STATUS_ENTERED)

      setProps({})

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expectNextStatus(getNode(), TRANSITION_STATUS_ENTERED)

      expect(onStart).toHaveBeenCalledTimes(1)
    })
  })

  describe('style', () => {
    it("passes element's style", () => {
      const { getNode } = renderTransition({}, <p style={{ bottom: 5, top: 10 }} />)

      expect(getNode()).toHaveStyle({ bottom: '5px', top: '10px' })
    })
  })

  describe('transitionOnMount', () => {
    it('sets statuses when is true', () => {
      const { getNode } = renderTransition({ transitionOnMount: true })

      expectStatus(getNode(), TRANSITION_STATUS_ENTERING)
      expectNextStatus(getNode(), TRANSITION_STATUS_ENTERED)
    })
  })

  describe('unmountOnHide', () => {
    it('unmounts child when true', () => {
      const { container, setProps } = renderTransition({
        duration: 0,
        transitionOnMount: false,
        unmountOnHide: true,
      })

      setProps({ visible: false })
      expect(container.querySelector('p')).not.toBeInTheDocument()
    })

    it('lefts mounted when false', () => {
      const { getNode, setProps } = renderTransition({
        duration: 0,
        transitionOnMount: false,
        unmountOnHide: false,
      })

      setProps({ visible: false })
      expectStatus(getNode(), TRANSITION_STATUS_EXITED)
    })
  })
})
