import { createEvent, fireEvent, render } from '@testing-library/react'
import keyboardKey from 'keyboard-key'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import RatingIcon from 'src/modules/Rating/RatingIcon'
import * as common from 'test/specs/commonTests'

const keyUpEvent = expect.objectContaining({ type: 'keyup' })

describe('RatingIcon', () => {
  common.isConformant(RatingIcon)
  common.forwardsRef(RatingIcon, { tagName: 'i' })

  common.propKeyOnlyToClassName(RatingIcon, 'active')
  common.propKeyOnlyToClassName(RatingIcon, 'selected')

  describe('onClick', () => {
    it('calls onClick with (e, data) when space key is pressed', () => {
      const onClick = vi.fn()
      const { container } = render(<RatingIcon index={0} onClick={onClick} />)
      const node = container.firstElementChild
      const event = createEvent.keyUp(node, { keyCode: keyboardKey.Spacebar })

      fireEvent(node, event)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(keyUpEvent, expect.objectContaining({ index: 0 }))
      expect(event.defaultPrevented).toBe(true)
    })

    it('calls onClick with (e, data) when enter key is pressed', () => {
      const onClick = vi.fn()
      const { container } = render(<RatingIcon index={0} onClick={onClick} />)
      const node = container.firstElementChild
      const event = createEvent.keyUp(node, { keyCode: keyboardKey.Enter })

      fireEvent(node, event)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(keyUpEvent, expect.objectContaining({ index: 0 }))
      expect(event.defaultPrevented).toBe(true)
    })

    it('does not call onClick when non space/enter key is pressed', () => {
      const onClick = vi.fn()
      const { container } = render(<RatingIcon onClick={onClick} />)
      const node = container.firstElementChild
      const event = createEvent.keyUp(node, { keyCode: keyboardKey.A })

      fireEvent(node, event)

      expect(onClick).not.toHaveBeenCalled()
      expect(event.defaultPrevented).toBe(false)
    })
  })

  describe('onKeyUp', () => {
    it('calls onKeyUp with (e, data) when key is pressed', () => {
      const onKeyUp = vi.fn()
      const { container } = render(<RatingIcon index={0} onKeyUp={onKeyUp} />)

      fireEvent.keyUp(container.firstElementChild)

      expect(onKeyUp).toHaveBeenCalledTimes(1)
      expect(onKeyUp).toHaveBeenCalledWith(keyUpEvent, expect.objectContaining({ index: 0 }))
    })
  })
})
