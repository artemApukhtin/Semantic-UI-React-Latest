import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ListList from 'src/elements/List/ListList'
import * as common from 'test/specs/commonTests'

describe('ListList', () => {
  common.isConformant(ListList)
  common.forwardsRef(ListList)
  common.rendersChildren(ListList)

  describe('list', () => {
    it('omitted when rendered as `ol`', () => {
      const { container } = render(<ListList as='ol' />)

      expect(container.firstElementChild).not.toHaveClass('list')
    })

    it('omitted when rendered as `ul`', () => {
      const { container } = render(<ListList as='ul' />)

      expect(container.firstElementChild).not.toHaveClass('list')
    })
  })
})
