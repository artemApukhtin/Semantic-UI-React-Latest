import React from 'react'
import _ from 'lodash'
import { beforeEach, describe, expect, it } from 'vitest'

import { consoleUtil } from 'test/utils'
import {
  assertHasClassName,
  assertHasNoClassName,
  classNamePropValueBeforePropName,
  getClassName,
  noClassNameFromBoolProps,
  noDefaultClassNameFromProp,
} from './classNameHelpers'
import helpers from './commonHelpers'

/**
 * Assert that a Component prop's name and value are required to create a className.
 * @param {React.Component|Function} Component The component to test.
 * @param {String} propKey A props key.
 * @param {array} propValues Array of possible values of prop.
 * @param {Object} [options={}]
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 * @param {Object} [options.className=propKey] The className to assert exists.
 */
export const propKeyAndValueToClassName = (Component, propKey, propValues, options = {}) => {
  const { assertRequired } = helpers('propKeyAndValueToClassName', Component)

  describe(`${propKey} (common)`, () => {
    assertRequired(Component, 'a `Component`')
    assertRequired(propKey, 'a `propKey`')

    classNamePropValueBeforePropName(Component, propKey, propValues, options)
    noDefaultClassNameFromProp(Component, propKey, propValues, options)
    noClassNameFromBoolProps(Component, propKey, propValues, options)
  })
}

/**
 * Assert that only a Component prop's name is converted to className.
 * @param {React.Component|Function} Component The component to test.
 * @param {String} propKey A props key.
 * @param {Object} [options={}]
 * @param {Object} [options.className=propKey] The className to assert exists.
 * @param {boolean|string} [options.defaultValue] The default value for the shorthand prop.
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 * @param {Object} [options.className=propKey] The className to assert exists.
 */
export const propKeyOnlyToClassName = (Component, propKey, options = {}) => {
  const { className = propKey, requiredProps = {} } = options
  const { assertRequired } = helpers('propKeyOnlyToClassName', Component)

  describe(`${propKey} (common)`, () => {
    assertRequired(Component, 'a `Component`')
    assertRequired(propKey, 'a `propKey`')

    noDefaultClassNameFromProp(Component, propKey, [], options)

    it('adds prop name to className', () => {
      consoleUtil.disableOnce()

      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: true }),
      )

      expect(elementClassName).toContain(className)
    })

    it('does not add prop value to className', () => {
      consoleUtil.disableOnce()

      const value = 'foo-bar-baz'
      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: value }),
      )

      assertHasNoClassName(elementClassName, value)
    })
  })
}

/**
 * Assert that a Component prop name or value convert to a className.
 * @param {React.Component|Function} Component The component to test.
 * @param {String} propKey A props key.
 * @param {array} propValues Array of possible values of prop.
 * @param {Object} [options={}]
 * @param {boolean|string} [options.defaultValue] The default value for the shorthand prop.
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 * @param {Object} [options.className=propKey] The className to assert exists.
 */
export const propKeyOrValueAndKeyToClassName = (Component, propKey, propValues, options = {}) => {
  const { className = propKey, requiredProps = {} } = options
  const { assertRequired } = helpers('propKeyOrValueAndKeyToClassName', Component)

  describe(`${propKey} (common)`, () => {
    assertRequired(Component, 'a `Component`')
    assertRequired(propKey, 'a `propKey`')

    noDefaultClassNameFromProp(Component, propKey, propValues, options)
    classNamePropValueBeforePropName(Component, propKey, propValues, options)

    beforeEach(() => {
      consoleUtil.disableOnce()
    })

    it('adds only the name to className when true', () => {
      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: true }),
      )

      assertHasClassName(elementClassName, className)
    })

    it('adds no className when false', () => {
      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: false }),
      )

      assertHasNoClassName(elementClassName, className)
      assertHasNoClassName(elementClassName, 'true')
      assertHasNoClassName(elementClassName, 'false')

      _.each(propValues, (propVal) => {
        assertHasNoClassName(elementClassName, propVal)
      })
    })
  })
}

/**
 * Assert that only a Component prop's value is converted to className.
 * @param {React.Component|Function} Component The component to test.
 * @param {String} propKey A props key.
 * @param {array} propValues Array of possible props values.
 * @param {Object} [options={}]
 * @param {Object} [options.className=propKey] The className to assert exists.
 * @param {boolean|string} [options.defaultValue] The default value for the shorthand prop.
 * @param {Object} [options.requiredProps={}] Props required to render the component.
 */
export const propValueOnlyToClassName = (Component, propKey, propValues, options = {}) => {
  const { requiredProps = {} } = options
  const { assertRequired } = helpers('propValueOnlyToClassName', Component)

  describe(`${propKey} (common)`, () => {
    assertRequired(Component, 'a `Component`')
    assertRequired(propKey, 'a `propKey`')

    noClassNameFromBoolProps(Component, propKey, propValues, options)
    noDefaultClassNameFromProp(Component, propKey, propValues, options)

    it('adds prop value to className', () => {
      consoleUtil.disableOnce()

      propValues.forEach((propValue) => {
        const elementClassName = getClassName(
          React.createElement(Component, { ...requiredProps, [propKey]: propValue }),
        )

        assertHasClassName(elementClassName, propValue)
      })
    })

    it('does not add prop name to className', () => {
      consoleUtil.disableOnce()

      propValues.forEach((propValue) => {
        const elementClassName = getClassName(
          React.createElement(Component, { ...requiredProps, [propKey]: propValue }),
        )

        assertHasNoClassName(elementClassName, propKey)
      })
    })
  })
}
