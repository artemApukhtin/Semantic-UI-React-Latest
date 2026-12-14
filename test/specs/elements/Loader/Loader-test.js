import { render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Loader from 'src/elements/Loader/Loader'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'

describe('Loader', () => {
  common.isConformant(Loader)
  common.forwardsRef(Loader)
  common.hasUIClassName(Loader)
  common.rendersChildren(Loader)

  common.propKeyOnlyToClassName(Loader, 'active')
  common.propKeyOnlyToClassName(Loader, 'disabled')
  common.propKeyOnlyToClassName(Loader, 'indeterminate')
  common.propKeyOnlyToClassName(Loader, 'inverted')

  common.propKeyOrValueAndKeyToClassName(Loader, 'inline', ['centered'])

  common.propValueOnlyToClassName(Loader, 'size', SUI.SIZES)

  describe('text (class)', () => {
    it('omitted by default', () => {
      const { container } = render(<Loader />)

      expect(container.firstElementChild).not.toHaveClass('text')
    })

    it('add class when has children', () => {
      const text = faker.hacker.phrase()

      const { container } = render(<Loader>{text}</Loader>)

      expect(container.firstElementChild).toHaveClass('text')
    })

    it('add class when has content prop', () => {
      const text = faker.hacker.phrase()

      const { container } = render(<Loader content={text} />)

      expect(container.firstElementChild).toHaveClass('text')
    })
  })
})
