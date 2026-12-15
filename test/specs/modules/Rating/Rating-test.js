import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import { SUI } from 'src/lib'
import Rating from 'src/modules/Rating/Rating'
import * as common from 'test/specs/commonTests'

const getIcons = (container) => container.querySelectorAll('i.icon')

describe('Rating', () => {
  common.isConformant(Rating)
  common.forwardsRef(Rating)
  common.hasUIClassName(Rating)

  common.propKeyOnlyToClassName(Rating, 'disabled')

  common.propValueOnlyToClassName(Rating, 'icon', ['star', 'heart'])
  common.propValueOnlyToClassName(Rating, 'size', _.without(SUI.SIZES, 'medium', 'big'))

  describe('clicking on icons', () => {
    it('makes icons active up to and including the clicked icon', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.click(icons[1])

      expect(icons[0]).toHaveClass('active')
      expect(icons[1]).toHaveClass('active')
      expect(icons[2]).not.toHaveClass('active')
    })

    it('if no rating selected no icon should have aria-checked', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      expect(icons[0]).toHaveAttribute('aria-checked', 'false')
      expect(icons[1]).toHaveAttribute('aria-checked', 'false')
      expect(icons[2]).toHaveAttribute('aria-checked', 'false')
    })

    it('makes the clicked icon aria-checked', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.click(icons[1])

      expect(icons[0]).toHaveAttribute('aria-checked', 'false')
      expect(icons[1]).toHaveAttribute('aria-checked', 'true')
      expect(icons[2]).toHaveAttribute('aria-checked', 'false')
    })

    it('set aria-setsize on each rating icon', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.click(icons[1])

      expect(icons[0]).toHaveAttribute('aria-setsize', '3')
      expect(icons[1]).toHaveAttribute('aria-setsize', '3')
      expect(icons[2]).toHaveAttribute('aria-setsize', '3')
    })

    it('sets aria-posinset on each rating icon', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.click(icons[1])

      expect(icons[0]).toHaveAttribute('aria-posinset', '1')
      expect(icons[1]).toHaveAttribute('aria-posinset', '2')
      expect(icons[2]).toHaveAttribute('aria-posinset', '3')
    })

    it('removes the "selected" prop', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.mouseEnter(icons[2])
      fireEvent.click(icons[2])

      expect(container.firstElementChild).not.toHaveClass('selected')
      expect(
        container.querySelectorAll('i.icon.selected'),
        'Some RatingIcons did not remove their "selected" prop',
      ).toHaveLength(0)
    })
  })

  describe('hovering on icons', () => {
    it('adds the "selected" className to the Rating', () => {
      const { container } = render(<Rating maxRating={3} />)

      fireEvent.mouseEnter(getIcons(container)[0])
      expect(container.firstElementChild).toHaveClass('selected')
    })

    it('selects icons up to and including the hovered icon', () => {
      const { container } = render(<Rating maxRating={3} />)
      const icons = getIcons(container)

      fireEvent.mouseEnter(icons[1])

      expect(icons[0]).toHaveClass('selected')
      expect(icons[1]).toHaveClass('selected')
      expect(icons[2]).not.toHaveClass('selected')
    })

    it('unselects icons on mouse leave', () => {
      const { container } = render(<Rating maxRating={3} />)

      fireEvent.mouseEnter(getIcons(container)[2])
      fireEvent.mouseLeave(container.firstElementChild)

      expect(
        container.querySelectorAll('i.icon.selected'),
        'Some RatingIcons did not remove their "selected" prop',
      ).toHaveLength(0)
    })
  })

  describe('clearable', () => {
    it('prevents clearing by default with multiple icons', () => {
      const { container } = render(<Rating defaultRating={5} maxRating={5} />)

      fireEvent.click(getIcons(container)[4])
      expect(
        container.querySelectorAll('i.icon.active'),
        'Some RatingIcons did not retain their "active" prop',
      ).toHaveLength(5)
    })

    it('allows toggling when set to "auto" with a single icon', () => {
      const { container } = render(<Rating clearable='auto' maxRating={1} />)
      const icon = getIcons(container)[0]

      fireEvent.click(icon)
      expect(icon).toHaveClass('active')

      fireEvent.click(icon)
      expect(icon).not.toHaveClass('active')
    })

    it('allows clearing when true with a single icon', () => {
      const { container } = render(<Rating clearable defaultRating={1} maxRating={1} />)
      const icon = getIcons(container)[0]

      fireEvent.click(icon)
      expect(icon).not.toHaveClass('active')
    })

    it('allows clearing when true with multiple icons', () => {
      const { container } = render(<Rating clearable defaultRating={4} maxRating={5} />)

      fireEvent.click(getIcons(container)[3])
      expect(
        container.querySelectorAll('i.icon.active'),
        'Some RatingIcons did not remove their "active" prop',
      ).toHaveLength(0)
    })

    it('prevents clearing when false with a single icon', () => {
      const { container } = render(<Rating clearable={false} defaultRating={1} maxRating={1} />)
      const icon = getIcons(container)[0]

      fireEvent.click(icon)
      expect(icon).toHaveClass('active')
    })

    it('prevents clearing when false with multiple icons', () => {
      const { container } = render(<Rating clearable={false} defaultRating={5} maxRating={5} />)

      fireEvent.click(getIcons(container)[4])
      expect(
        container.querySelectorAll('i.icon.active'),
        'Some RatingIcons did not retain their "active" prop',
      ).toHaveLength(5)
    })
  })

  describe('disabled', () => {
    it('prevents the rating from being toggled', () => {
      const { container: activeContainer } = render(
        <Rating clearable='auto' disabled maxRating={1} rating={1} />,
      )
      const activeIcon = getIcons(activeContainer)[0]

      fireEvent.click(activeIcon)
      expect(activeIcon).toHaveClass('active')

      const { container: inactiveContainer } = render(
        <Rating clearable='auto' disabled maxRating={1} rating={0} />,
      )
      const inactiveIcon = getIcons(inactiveContainer)[0]

      fireEvent.click(inactiveIcon)
      expect(inactiveIcon).not.toHaveClass('active')
    })

    it('prevents the rating from being cleared', () => {
      const { container } = render(<Rating disabled maxRating={3} rating={3} />)

      fireEvent.click(getIcons(container)[2])
      expect(
        container.querySelectorAll('i.icon.active'),
        'Some RatingIcons lost their "active" prop',
      ).toHaveLength(3)
    })

    it('prevents icons from becoming selected on mouse enter', () => {
      const { container } = render(<Rating disabled maxRating={3} />)

      fireEvent.mouseEnter(getIcons(container)[2])
      expect(
        container.querySelectorAll('i.icon.selected'),
        'Some RatingIcons became "selected"',
      ).toHaveLength(0)
    })

    it('prevents icons from becoming unselected on mouse leave', () => {
      const { container, rerender } = render(<Rating maxRating={3} />)

      fireEvent.mouseEnter(getIcons(container)[2])
      expect(
        container.querySelectorAll('i.icon.selected'),
        'Not every RatingIcon was selected on mouseEnter',
      ).toHaveLength(3)

      rerender(<Rating disabled maxRating={3} />)
      fireEvent.mouseLeave(container.firstElementChild)
      expect(
        container.querySelectorAll('i.icon.selected'),
        'Some RatingIcons lost their "selected" prop',
      ).toHaveLength(3)
    })

    it('prevents icons from becoming active on click', () => {
      const { container } = render(<Rating disabled maxRating={3} />)

      fireEvent.click(getIcons(container)[2])
      expect(
        container.querySelectorAll('i.icon.active'),
        'Some RatingIcons became "active"',
      ).toHaveLength(0)
    })
  })

  describe('maxRating', () => {
    it('controls how many icons are displayed', () => {
      _.times(10, (i) => {
        const maxRating = i + 1
        const { container, unmount } = render(<Rating maxRating={maxRating} />)

        expect(getIcons(container)).toHaveLength(maxRating)
        unmount()
      })
    })
  })

  describe('onRate', () => {
    it('is called with (event, { rating, maxRating } on icon click', () => {
      const spy = vi.fn()
      const { container } = render(<Rating maxRating={3} onRate={spy} />)

      fireEvent.click(getIcons(container)[2])

      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ rating: 3, maxRating: 3 }),
      )
    })
  })

  describe('rating', () => {
    it('controls how many icons are active', () => {
      const { container, rerender } = render(<Rating maxRating={10} />)

      _.times(10, (rating) => {
        rerender(<Rating maxRating={10} rating={rating} />)
        expect(
          container.querySelectorAll('i.icon.active'),
          `Rating should have ${rating} RatingIcon with "active" prop`,
        ).toHaveLength(rating)
      })
    })
  })

  describe('tabIndex', () => {
    it('sets icons tabIndex to -1 to prevent focus when element is disabled', () => {
      const { container: enabledContainer } = render(<Rating maxRating={3} />)
      const enabledIcons = getIcons(enabledContainer)

      expect(enabledIcons).toHaveLength(3)
      enabledIcons.forEach((node) => expect(node).toHaveAttribute('tabindex', '0'))

      const { container: disabledContainer } = render(<Rating disabled maxRating={3} />)
      const disabledIcons = getIcons(disabledContainer)

      expect(disabledIcons).toHaveLength(3)
      disabledIcons.forEach((node) => expect(node).toHaveAttribute('tabindex', '-1'))
    })

    it('sets Rating element tabIndex to 0 to allow focusing the whole group when disabled', () => {
      const { container: enabledContainer } = render(<Rating maxRating={3} />)
      expect(enabledContainer.firstElementChild).toHaveAttribute('tabindex', '-1')

      const { container: disabledContainer } = render(<Rating disabled maxRating={3} />)
      expect(disabledContainer.firstElementChild).toHaveAttribute('tabindex', '0')
    })
  })
})
