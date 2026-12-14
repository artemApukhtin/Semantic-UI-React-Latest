import { render } from '@testing-library/react'
import faker from 'faker'
import React, { createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { consoleUtil } from 'test/utils'
import helpers from './commonHelpers'

/**
 * Assert a component renders children somewhere in the tree.
 * @param {React.Component|Function} Component A component that should render children.
 * @param {Object} [options={}]
 * @param {Object} [options.rendersContent] Assert that component also renders `content` prop.
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 */
export default (Component, options = {}) => {
  const { rendersContent = true, requiredProps = {} } = options
  const { assertRequired } = helpers('rendersChildren', Component)

  assertRequired(Component, 'a `Component`')

  const assertRendersText = (element, text) => {
    // silence element nesting warnings (i.e. text can't be a child of "tr")
    consoleUtil.disableOnce()
    const { container } = render(element)

    expect(container).toHaveTextContent(text)
  }

  const assertRendersChild = (element, child) => {
    consoleUtil.disableOnce()
    const { container } = render(element)

    expect(container.querySelector(`[data-child="${child.props['data-child']}"]`)).not.toBeNull()
  }

  describe('children (common)', () => {
    it('renders child text', () => {
      const text = faker.hacker.phrase()
      assertRendersText(createElement(Component, requiredProps, text), text)
    })

    it('renders child components', () => {
      const child = <div data-child={faker.hacker.noun()} />
      assertRendersChild(createElement(Component, requiredProps, child), child)
    })

    it('renders child number with 0 value', () => {
      assertRendersText(createElement(Component, requiredProps, 0), '0')
    })
  })

  if (rendersContent) {
    describe('content (common)', () => {
      it('renders child text', () => {
        const text = faker.hacker.phrase()
        assertRendersText(createElement(Component, { ...requiredProps, content: text }), text)
      })

      it('renders child components', () => {
        const child = <div data-child={faker.hacker.noun()} />
        assertRendersChild(createElement(Component, { ...requiredProps, content: child }), child)
      })

      it('renders child number with 0 value', () => {
        assertRendersText(createElement(Component, { ...requiredProps, content: 0 }), '0')
      })
    })
  }
}
