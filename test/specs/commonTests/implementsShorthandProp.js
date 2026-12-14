import { render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it } from 'vitest'

import { createShorthand } from 'src/lib'
import { consoleUtil, getComponentName } from 'test/utils'
import { noDefaultClassNameFromProp } from './classNameHelpers'
import helpers from './commonHelpers'

const shorthandComponentName = (ShorthandComponent) => {
  if (typeof ShorthandComponent === 'string') {
    return ShorthandComponent
  }

  return getComponentName(ShorthandComponent)
}

/**
 * Renders an element to a detached container, that's used to get the expected DOM.
 * @param {React.ReactElement} element
 * @returns {HTMLElement}
 */
const renderDetached = (element) => {
  const { container } = render(element, { container: document.createElement('div') })

  return container
}

/**
 * Builds a CSS selector that matches a DOM node by its tag name and classes.
 * @param {HTMLElement} node
 * @returns {string}
 */
const toSelector = (node) =>
  [node.tagName.toLowerCase(), ...Array.from(node.classList).map((c) => `.${CSS.escape(c)}`)].join(
    '',
  )

/**
 * Checks that a DOM node has all attributes of an expected node, classes are compared as a subset.
 * @param {HTMLElement} node
 * @param {HTMLElement} expectedNode
 * @returns {boolean}
 */
const matchesNode = (node, expectedNode) =>
  node.tagName === expectedNode.tagName &&
  Array.from(expectedNode.attributes).every(({ name, value }) => {
    if (name === 'class') {
      return Array.from(expectedNode.classList).every((c) => node.classList.contains(c))
    }

    return node.getAttribute(name) === value
  })

/**
 * Assert that a Component correctly implements a shorthand prop.
 *
 * @param {function} Component The component to test.
 * @param {object} options
 * @param {string} options.propKey The name of the shorthand prop.
 * @param {string|function} options.ShorthandComponent The component that should be rendered from the shorthand value.
 * @param {boolean} [options.alwaysPresent] Whether or not the shorthand exists by default.
 * @param {boolean} [options.assertExactMatch] Selects an assertion method, `contain` will be used if true.
 * @param {boolean} [options.autoGenerateKey=false] Whether or not automatic key generation is
 *   allowed for the shorthand component.
 * @param {function} options.mapValueToProps A function that maps a primitive value to the Component props.
 * @param {Boolean} [options.parentIsFragment=false] A flag that shows the type of the Component to test.
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 * @param {boolean} [options.rendersPortal=false] Does this component render a Portal powered component?
 * @param {boolean|string} [options.defaultValue] The default value for the shorthand prop.
 * @param {Object} [options.shorthandDefaultProps] Default props for the shorthand component.
 * @param {Object} [options.shorthandOverrideProps] Override props for the shorthand component.
 */
export default (Component, options = {}) => {
  const {
    alwaysPresent,
    defaultValue,
    assertExactMatch = true,
    autoGenerateKey = true,
    mapValueToProps,
    parentIsFragment = false,
    rendersPortal = false,
    propKey,
    ShorthandComponent,
    shorthandDefaultProps = {},
    shorthandOverrideProps = {},
    requiredProps = {},
  } = options
  const { assertRequired } = helpers('implementsShorthandProp', Component)

  describe(`${propKey} shorthand prop (common)`, () => {
    assertRequired(Component, 'a `Component`')
    assertRequired(_.isPlainObject(options), 'an `options` object')
    assertRequired(propKey, 'a `propKey`')
    assertRequired(ShorthandComponent, 'a `ShorthandComponent`')

    const name = shorthandComponentName(ShorthandComponent)

    /**
     * Renders the Component and returns a node that contains the rendered shorthand.
     * Portals render their content to "document.body".
     */
    const renderComponent = (props) => {
      const { container } = render(React.createElement(Component, { ...requiredProps, ...props }))

      return rendersPortal ? document.body : container
    }

    /**
     * Finds rendered shorthand nodes, the root node of the Component is skipped.
     */
    const findShorthandNodes = (scope) => {
      const shorthandNodes = renderDetached(React.createElement(ShorthandComponent)).children
      const selector = _.map(shorthandNodes, toSelector).join(', ')
      const rootNode = parentIsFragment || rendersPortal ? null : scope.firstElementChild

      return _.filter(scope.querySelectorAll(selector), (node) => node !== rootNode)
    }

    const assertValidShorthand = (value) => {
      const expectedShorthandElement = createShorthand(ShorthandComponent, mapValueToProps, value, {
        defaultProps: shorthandDefaultProps,
        overrideProps: shorthandOverrideProps,
        autoGenerateKey,
      })
      const expectedContainer = renderDetached(expectedShorthandElement)
      const scope = renderComponent({ [propKey]: value })

      if (assertExactMatch) {
        expect(scope.innerHTML).toContain(expectedContainer.innerHTML)
        return
      }

      Array.from(expectedContainer.children).forEach((expectedNode) => {
        const matchingNodes = _.filter(scope.querySelectorAll('*'), (node) =>
          matchesNode(node, expectedNode),
        )

        expect(matchingNodes.length, `${expectedNode.outerHTML} was not rendered`).toBeGreaterThan(
          0,
        )
      })
    }

    if (alwaysPresent) {
      it(`has default ${name} when not defined`, () => {
        expect(findShorthandNodes(renderComponent())).not.toHaveLength(0)
      })
    } else {
      if (!parentIsFragment && !rendersPortal) {
        noDefaultClassNameFromProp(Component, propKey, [], options)
      }

      if (!defaultValue) {
        it(`has no ${name} when not defined`, () => {
          expect(findShorthandNodes(renderComponent())).toHaveLength(0)
        })
      }
    }

    if (!alwaysPresent && !defaultValue) {
      it(`has no ${name} when null`, () => {
        expect(findShorthandNodes(renderComponent({ [propKey]: null }))).toHaveLength(0)
      })
    }

    it(`renders a ${name} from strings`, () => {
      consoleUtil.disableOnce()
      assertValidShorthand('string')
    })

    it(`renders a ${name} from numbers`, () => {
      consoleUtil.disableOnce()
      assertValidShorthand(123)
    })

    // the Input maps shorthand to `type`
    // React uses the default prop ('text') in place of type={0}
    if (propKey !== 'input') {
      it(`renders a ${name} from number 0`, () => {
        consoleUtil.disableOnce()
        assertValidShorthand(0)
      })
    }

    it(`renders a ${name} from a props object`, () => {
      consoleUtil.disableOnce()
      assertValidShorthand(mapValueToProps('foo'))
    })

    it(`renders a ${name} from elements`, () => {
      consoleUtil.disableOnce()
      assertValidShorthand(<ShorthandComponent />)
    })
  })
}
