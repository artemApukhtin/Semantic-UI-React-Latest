import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import SearchCategory from 'src/modules/Search/SearchCategory'
import * as common from 'test/specs/commonTests'

describe('SearchCategory', () => {
  common.isConformant(SearchCategory)
  common.forwardsRef(SearchCategory)
  common.rendersChildren(SearchCategory)

  describe('children', () => {
    it('should be a child with a "name" className', () => {
      const { container } = render(<SearchCategory />)

      expect(container.firstElementChild.children[0]).toHaveClass('name')
    })

    it('should be wrapped with a "results" className', () => {
      const { container } = render(<SearchCategory />)

      expect(container.firstElementChild.children[1]).toHaveClass('results')
    })
  })
})
