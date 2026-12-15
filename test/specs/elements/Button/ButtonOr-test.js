import { render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ButtonOr from 'src/elements/Button/ButtonOr'
import * as common from 'test/specs/commonTests'

describe('ButtonOr', () => {
  common.isConformant(ButtonOr)
  common.forwardsRef(ButtonOr)

  describe('text', () => {
    it('should not define attr when not defined', () => {
      const { container } = render(<ButtonOr />)

      expect(container.firstElementChild).not.toHaveAttribute('data-text')
    })

    it('should pass value to attr', () => {
      const word = faker.lorem.word()

      const { container } = render(<ButtonOr text={word} />)

      expect(container.firstElementChild).toHaveAttribute('data-text', word)
    })
  })
})
