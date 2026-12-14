import { render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { expect, it } from 'vitest'

import { consoleUtil } from 'test/utils'

const toClassList = (className) => _.compact(String(className).split(' '))

/**
 * Renders an element and returns the className of its root DOM node.
 * @param {React.ReactElement} element
 * @returns {string}
 */
export const getClassName = (element) => {
  const { container } = render(element)

  return _.get(container, 'firstElementChild.className', '')
}

/**
 * Asserts that a className contains all classes.
 * @param {string} className
 * @param {string} expected
 */
export const assertHasClassName = (className, expected) => {
  const classList = toClassList(className)

  toClassList(expected).forEach((expectedClass) => {
    expect(classList, `"${className}" should contain "${expected}"`).toContain(expectedClass)
  })
}

/**
 * Asserts that a className does not contain all classes.
 * @param {string} className
 * @param {string} expected
 */
export const assertHasNoClassName = (className, expected) => {
  const classList = toClassList(className)
  const hasAll = toClassList(expected).every((expectedClass) => classList.includes(expectedClass))

  expect(hasAll, `"${className}" should not contain "${expected}"`).toBe(false)
}

export const classNamePropValueBeforePropName = (Component, propKey, propValues, options = {}) => {
  const { className = propKey, requiredProps = {} } = options

  propValues.forEach((propVal) => {
    it(`adds "${propVal} ${className}" to className`, () => {
      consoleUtil.disableOnce()
      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: propVal }),
      )

      expect(elementClassName).toContain(`${propVal} ${className}`)
    })
  })
}

export const noClassNameFromBoolProps = (Component, propKey, propValues, options = {}) => {
  const { className = propKey, requiredProps = {} } = options

  _.each([true, false], (bool) =>
    it(`does not add any className when ${bool}`, () => {
      consoleUtil.disableOnce()

      const elementClassName = getClassName(
        React.createElement(Component, { ...requiredProps, [propKey]: bool }),
      )

      assertHasNoClassName(elementClassName, className)
      assertHasNoClassName(elementClassName, 'true')
      assertHasNoClassName(elementClassName, 'false')

      propValues.forEach((propVal) => assertHasNoClassName(elementClassName, propVal.toString()))
    }),
  )
}

export const noDefaultClassNameFromProp = (Component, propKey, propValues, options = {}) => {
  const { className = propKey, requiredProps = {}, defaultValue } = options

  // required props may include a prop that creates a className
  // if so, we cannot assert that it doesn't exist by default because it is required to exist
  // skip assertions for required props
  if (defaultValue) return
  if (propKey in requiredProps) return

  it('is not included in className when not defined', () => {
    consoleUtil.disableOnce()
    const elementClassName = getClassName(<Component {...requiredProps} />)

    assertHasNoClassName(elementClassName, className)

    // ensure that none of the prop option values are in className
    // SUI classes ought to be built up using a declarative component API
    propValues.forEach((propValue) => assertHasNoClassName(elementClassName, propValue.toString()))
  })
}
