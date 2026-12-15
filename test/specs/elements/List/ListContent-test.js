import { render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ListContent from 'src/elements/List/ListContent'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'

describe('ListContent', () => {
  common.isConformant(ListContent)
  common.forwardsRef(ListContent)
  common.forwardsRef(ListContent, { requiredProps: { children: <span /> } })
  common.rendersChildren(ListContent)

  common.implementsCreateMethod(ListContent)

  common.implementsVerticalAlignProp(ListContent)
  common.propKeyAndValueToClassName(ListContent, 'floated', SUI.FLOATS)

  describe('shorthand', () => {
    const baseProps = {
      content: faker.hacker.phrase(),
      description: faker.hacker.phrase(),
      header: faker.hacker.phrase(),
    }

    it('renders content without wrapping ListContent', () => {
      const { container } = render(<ListContent {...baseProps} />)
      const root = container.firstElementChild

      expect(root.querySelector(':scope > .header').textContent).toBe(baseProps.header)
      expect(root.querySelector(':scope > .description').textContent).toBe(baseProps.description)
      expect(root).toHaveTextContent(baseProps.content)
    })
  })
})
