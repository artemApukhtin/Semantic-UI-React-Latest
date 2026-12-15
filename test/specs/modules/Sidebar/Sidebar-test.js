import { render, waitFor } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import Sidebar from 'src/modules/Sidebar/Sidebar'
import * as common from 'test/specs/commonTests'
import { domEvent } from 'test/utils'

const clickEvent = expect.objectContaining({ type: 'click' })

describe('Sidebar', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  common.isConformant(Sidebar)
  common.forwardsRef(Sidebar)
  common.hasUIClassName(Sidebar)
  common.rendersChildren(Sidebar)

  common.propKeyOnlyToClassName(Sidebar, 'visible')

  common.propValueOnlyToClassName(Sidebar, 'animation', [
    'overlay',
    'push',
    'scale down',
    'uncover',
    'slide out',
    'slide along',
  ])
  common.propValueOnlyToClassName(Sidebar, 'direction', ['top', 'right', 'bottom', 'left'], {
    defaultValue: 'left',
  })
  common.propValueOnlyToClassName(Sidebar, 'width', ['very thin', 'thin', 'wide', 'very wide'])

  describe('componentWillUnmount', () => {
    it('will call "clearTimeout"', () => {
      const clear = vi.spyOn(window, 'clearTimeout')
      const { rerender, unmount } = render(<Sidebar />)

      // start animation
      rerender(<Sidebar visible />)
      clear.mockClear()
      unmount()

      expect(clear).toHaveBeenCalled()
    })
  })

  describe('onHide', () => {
    it('is called when the "visible" prop changes to "false"', () => {
      const onHide = vi.fn()
      const { rerender } = render(<Sidebar onHide={onHide} visible />)
      expect(onHide).not.toHaveBeenCalled()

      rerender(<Sidebar onHide={onHide} visible={false} />)
      expect(onHide).toHaveBeenCalledTimes(1)
      expect(onHide).toHaveBeenCalledWith(null, expect.objectContaining({ visible: false }))
    })

    it('is called when a click on the document was done', () => {
      const onHide = vi.fn()
      render(<Sidebar onHide={onHide} visible />)
      expect(onHide).not.toHaveBeenCalled()

      domEvent.click(document)
      expect(onHide).toHaveBeenCalledTimes(1)
      expect(onHide).toHaveBeenCalledWith(clickEvent, expect.objectContaining({ visible: false }))
    })

    it('is called when a click on the document was done only once', () => {
      const onHide = vi.fn()
      const { rerender } = render(<Sidebar onHide={onHide} visible />)

      domEvent.click(document)
      rerender(<Sidebar onHide={onHide} visible={false} />)
      expect(onHide).toHaveBeenCalledTimes(1)
    })

    it('is not called when a click was done inside the component', () => {
      const onHide = vi.fn()

      render(
        <Sidebar onHide={onHide} visible>
          <div id='child' />
        </Sidebar>,
      )

      domEvent.click('div#child')
      expect(onHide).not.toHaveBeenCalled()
    })
  })

  describe('onHidden', () => {
    it('is called when the "visible" prop was changed to "false"', async () => {
      Sidebar.animationDuration = 0
      const onHidden = vi.fn()
      const { rerender } = render(<Sidebar onHidden={onHidden} visible />)

      expect(onHidden).not.toHaveBeenCalled()
      rerender(<Sidebar onHidden={onHidden} visible={false} />)

      await waitFor(() => {
        expect(onHidden).toHaveBeenCalledTimes(1)
      })
      expect(onHidden).toHaveBeenCalledWith(null, expect.objectContaining({ visible: false }))
    })
  })

  describe('onShow', () => {
    it('is called when the "visible" prop was changed to "true"', async () => {
      Sidebar.animationDuration = 0
      const onShow = vi.fn()
      const { rerender } = render(<Sidebar onShow={onShow} />)

      expect(onShow).not.toHaveBeenCalled()
      rerender(<Sidebar onShow={onShow} visible />)

      await waitFor(() => {
        expect(onShow).toHaveBeenCalledTimes(1)
      })
      expect(onShow).toHaveBeenCalledWith(null, expect.objectContaining({ visible: true }))
    })
  })

  describe('onVisible', () => {
    it('is called when the "visible" prop changes to "true"', () => {
      const onVisible = vi.fn()
      const { rerender } = render(<Sidebar onVisible={onVisible} />)
      expect(onVisible).not.toHaveBeenCalled()

      rerender(<Sidebar onVisible={onVisible} visible />)
      expect(onVisible).toHaveBeenCalledTimes(1)
      expect(onVisible).toHaveBeenCalledWith(null, expect.objectContaining({ visible: true }))
    })
  })

  describe('target', () => {
    it('is used as a target of the click listener', () => {
      const target = document.createElement('div')
      const onHide = vi.fn()

      document.body.appendChild(target)
      render(<Sidebar onHide={onHide} target={target} visible />)

      // the click listener is attached to "target" instead of the document
      domEvent.click(document)
      expect(onHide).not.toHaveBeenCalled()

      domEvent.click(target)
      expect(onHide).toHaveBeenCalledTimes(1)
      expect(onHide).toHaveBeenCalledWith(clickEvent, expect.objectContaining({ visible: false }))

      document.body.removeChild(target)
    })
  })
})
