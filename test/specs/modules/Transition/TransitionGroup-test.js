import { render, waitFor } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import TransitionGroup from 'src/modules/Transition/TransitionGroup'
import {
  TRANSITION_STATUS_ENTERED,
  TRANSITION_STATUS_ENTERING,
  TRANSITION_STATUS_EXITING,
} from 'src/modules/Transition/utils/computeStatuses'
import * as common from 'test/specs/commonTests'

// Heads up!
// Transition clones its child and adds "transition" classes & "data-test-status" attribute to it,
// so these are used to assert that a child is wrapped with Transition.
const expectWrappedInTransition = (node, status = TRANSITION_STATUS_ENTERED) => {
  expect(node).toHaveClass('transition')
  expect(node).toHaveAttribute('data-test-status', status)
}

const getChildren = (container) => Array.from(container.children)

describe('TransitionGroup', () => {
  common.isConformant(TransitionGroup, {
    rendersFragmentByDefault: true,
    rendersChildren: false,
  })
  common.forwardsRef(TransitionGroup, { requiredProps: { as: 'div' } })

  describe('children', () => {
    it('wraps all children to Transition', () => {
      const { container } = render(
        <TransitionGroup>
          <div />
          <div />
          <div />
        </TransitionGroup>,
      )
      const children = getChildren(container)

      expect(children).toHaveLength(3)
      children.forEach((child) => expectWrappedInTransition(child))
    })

    it('passes props to children', () => {
      const { container, rerender } = render(
        <TransitionGroup animation='scale' directional duration={1500}>
          <div key='first' />
          <div key='second' />
          <div key='third' />
        </TransitionGroup>,
      )

      getChildren(container).forEach((child) => {
        expectWrappedInTransition(child)
        // "animation" & "directional"
        expect(child).toHaveClass('scale', 'visible', 'transition')
      })

      // "duration" is applied to styles only during an animation
      rerender(
        <TransitionGroup animation='scale' directional duration={1500}>
          <div key='first' />
          <div key='second' />
        </TransitionGroup>,
      )
      const children = getChildren(container)

      expect(children).toHaveLength(3)
      expectWrappedInTransition(children[2], TRANSITION_STATUS_EXITING)
      expect(children[2]).toHaveClass('scale', 'animating', 'out', 'transition')
      expect(children[2]).toHaveStyle({ animationDuration: '1500ms' })
    })

    it('wraps new child to Transition and sets transitionOnMount to true', () => {
      const { container, rerender } = render(
        <TransitionGroup>
          <div key='first' data-testid='first' />
        </TransitionGroup>,
      )
      rerender(
        <TransitionGroup>
          {[<div key='first' data-testid='first' />, <div key='second' data-testid='second' />]}
        </TransitionGroup>,
      )

      const secondChild = getChildren(container)[1]

      expect(secondChild).toHaveAttribute('data-testid', 'second')
      // transitionOnMount: the new child starts its "enter" animation
      expectWrappedInTransition(secondChild, TRANSITION_STATUS_ENTERING)
      expect(secondChild).toHaveClass('animating', 'in', 'visible')
    })

    it('skips invalid children', () => {
      const { container, rerender } = render(
        <TransitionGroup>
          <div key='first' data-testid='first' />
        </TransitionGroup>,
      )
      rerender(
        <TransitionGroup>
          {[<div key='first' data-testid='first' />, '', <div key='second' data-testid='second' />]}
        </TransitionGroup>,
      )

      expect(container.childNodes).toHaveLength(2)
      expect(container.childNodes[0]).toHaveAttribute('data-testid', 'first')
      expect(container.childNodes[1]).toHaveAttribute('data-testid', 'second')
    })

    it('sets visible to false when child was removed', () => {
      const { container, rerender } = render(
        <TransitionGroup>
          <div key='first' data-testid='first' />
          <div key='second' data-testid='second' />
        </TransitionGroup>,
      )
      rerender(<TransitionGroup>{[<div key='first' data-testid='first' />]}</TransitionGroup>)
      const children = getChildren(container)

      expect(children).toHaveLength(2)

      expect(children[0]).toHaveAttribute('data-testid', 'first')
      expectWrappedInTransition(children[0], TRANSITION_STATUS_ENTERED)
      expect(children[0]).toHaveClass('visible')
      expect(children[0]).not.toHaveClass('animating')

      // visible={false}: the removed child starts its "exit" animation
      expect(children[1]).toHaveAttribute('data-testid', 'second')
      expectWrappedInTransition(children[1], TRANSITION_STATUS_EXITING)
      expect(children[1]).toHaveClass('animating', 'out')
    })

    it('removes child after transition', async () => {
      const { container, rerender } = render(
        <TransitionGroup duration={0}>
          <div key='first' data-testid='first' />
          <div key='second' data-testid='second' />
        </TransitionGroup>,
      )
      rerender(
        <TransitionGroup duration={0}>{[<div key='first' data-testid='first' />]}</TransitionGroup>,
      )

      await waitFor(() => {
        expect(container.children).toHaveLength(1)
      })
      expect(container.firstElementChild).toHaveAttribute('data-testid', 'first')
    })
  })
})
