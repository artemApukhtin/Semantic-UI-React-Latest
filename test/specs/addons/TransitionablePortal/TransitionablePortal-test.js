import { fireEvent, render, waitFor } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import TransitionablePortal from 'src/addons/TransitionablePortal/TransitionablePortal'
import * as common from 'test/specs/commonTests'
import { domEvent } from 'test/utils'

const quickTransition = { duration: 0 }
const requiredProps = {
  children: <div id='children' />,
}

const getChildren = () => document.getElementById('children')

describe('TransitionablePortal', () => {
  common.isConformant(TransitionablePortal, {
    // unhandled props are passed to Portal that doesn't render them to DOM
    rendersChildren: false,
    rendersPortal: true,
    requiredProps,
    forwardsRef: false,
  })

  describe('children', () => {
    it('renders a Transition', () => {
      render(<TransitionablePortal {...requiredProps} open />)

      expect(getChildren()).toHaveClass('transition')
    })
  })

  describe('onClose', () => {
    it('is called with (null, data) on a click outside', async () => {
      const onClose = vi.fn()
      const { container } = render(
        <TransitionablePortal
          {...requiredProps}
          onClose={onClose}
          transition={quickTransition}
          trigger={<button />}
        />,
      )

      fireEvent.click(container.querySelector('button'))
      domEvent.click(document.body)

      await waitFor(() => {
        expect(onClose).toHaveBeenCalledTimes(1)
        expect(onClose).toHaveBeenCalledWith(null, expect.objectContaining({ portalOpen: false }))
      })
    })

    it('hides contents on a click outside', () => {
      const { container } = render(<TransitionablePortal {...requiredProps} trigger={<button />} />)

      fireEvent.click(container.querySelector('button'))
      expect(getChildren()).toHaveClass('in')

      domEvent.click(document.body)
      expect(getChildren()).toHaveClass('out')
    })
  })

  describe('onHide', () => {
    it('is called with (null, data) when exiting transition finished', async () => {
      const onHide = vi.fn()
      const props = {
        ...requiredProps,
        onHide,
        transition: quickTransition,
        trigger: <button />,
      }
      const { rerender } = render(<TransitionablePortal {...props} open />)

      rerender(<TransitionablePortal {...props} open={false} />)
      await waitFor(() => {
        expect(onHide).toHaveBeenCalledTimes(1)
        expect(onHide).toHaveBeenCalledWith(
          null,
          expect.objectContaining({
            ...quickTransition,
            portalOpen: false,
            transitionVisible: false,
          }),
        )
      })
    })
  })

  describe('onOpen', () => {
    it('is called with (null, data) when opens', () => {
      const onOpen = vi.fn()
      const { container } = render(
        <TransitionablePortal {...requiredProps} onOpen={onOpen} trigger={<button />} />,
      )

      fireEvent.click(container.querySelector('button'))
      expect(onOpen).toHaveBeenCalledTimes(1)
      expect(onOpen).toHaveBeenCalledWith(null, expect.objectContaining({ portalOpen: true }))
    })

    it('renders contents', () => {
      const { container } = render(<TransitionablePortal {...requiredProps} trigger={<button />} />)

      fireEvent.click(container.querySelector('button'))
      expect(getChildren()).toHaveClass('in')
    })
  })

  describe('open', () => {
    it('blocks update of state on a portal close', () => {
      render(<TransitionablePortal {...requiredProps} open />)
      expect(getChildren()).toHaveClass('in')

      domEvent.click(document.body)
      expect(getChildren()).toHaveClass('in')
    })

    it('passes `open` prop to Transition when defined', () => {
      const { rerender } = render(<TransitionablePortal {...requiredProps} />)

      rerender(<TransitionablePortal {...requiredProps} open />)
      expect(getChildren()).toHaveClass('in')

      rerender(<TransitionablePortal {...requiredProps} open={false} />)
      expect(getChildren()).toHaveClass('out')
    })

    it('does not pass `open` prop to Transition when not defined', () => {
      const { rerender } = render(<TransitionablePortal {...requiredProps} />)
      expect(getChildren()).not.toBeInTheDocument()

      rerender(<TransitionablePortal {...requiredProps} transition={{}} />)
      expect(getChildren()).not.toBeInTheDocument()
    })
  })
})
