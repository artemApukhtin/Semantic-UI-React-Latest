/* eslint-disable no-console */
import { act, render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { beforeEach, describe, expect, it } from 'vitest'

import { ModernAutoControlledComponent as AutoControlledComponent } from 'src/lib'
import { consoleUtil } from 'test/utils'

let TestClass

/* eslint-disable */
const createTestClass = (options = {}) =>
  class Test extends AutoControlledComponent {
    static autoControlledProps = options.autoControlledProps
    static defaultProps = options.defaultProps
    getInitialAutoControlledState() {
      return options.state
    }
    render = () => <div />
  }
/* eslint-enable */

const toDefaultName = (prop) => `default${prop.slice(0, 1).toUpperCase() + prop.slice(1)}`

const makeProps = () => ({
  computer: 'hardware',
  flux: 'capacitor',
  ion: 'belt',
})

const makeDefaultProps = (props) =>
  _.transform(props, (res, val, key) => {
    res[toDefaultName(key)] = val
  })

/**
 * Renders TestClass with a ref to its instance, so that the component state can be inspected and
 * updated via the public React component API.
 */
const renderTestClass = (props = {}) => {
  const ref = React.createRef()
  const { rerender } = render(<TestClass {...props} ref={ref} />)

  return {
    getState: () => ref.current.state,
    setState: (state) => {
      act(() => {
        ref.current.setState(state)
      })
    },
    setProps: (nextProps) => {
      rerender(<TestClass {...props} {...nextProps} ref={ref} />)
    },
  }
}

describe('extending AutoControlledComponent', () => {
  beforeEach(() => {
    TestClass = createTestClass({ autoControlledProps: [], state: {} })
  })

  it('does not throw with a `null` state', () => {
    TestClass = createTestClass({ autoControlledProps: [], state: null })
    expect(() => renderTestClass()).not.toThrow()
  })

  it('getAutoControlledStateFromProps', () => {
    consoleUtil.disableOnce()

    TestClass = createTestClass({
      autoControlledProps: ['open'],
      defaultProps: ['defaultOpen'],
      state: { open: false, value: 'initial' },
    })
    TestClass.getAutoControlledStateFromProps = (props, state) => {
      return {
        openProp: props.open,
        openState: state.open,
        modifiedValue: `${state.value} + auto`,
      }
    }
    const state = renderTestClass({ open: true }).getState()

    expect(state).toHaveProperty('open', true)
    expect(state).toHaveProperty('openProp', true)

    // will be "true" because logic of ACC was executed before
    expect(state).toHaveProperty('openState', true)

    // "getAutoControlledStateFromProps" has access to whole state
    expect(state).toHaveProperty('modifiedValue', 'initial + auto')
    // original "value" will be kept
    expect(state).toHaveProperty('value', 'initial')
  })

  describe('setState', () => {
    it('sets state for autoControlledProps', () => {
      consoleUtil.disableOnce()

      const autoControlledProps = _.keys(makeProps())
      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.verb()

      TestClass = createTestClass({ autoControlledProps })
      const component = renderTestClass()

      component.setState({ [randomProp]: randomValue })
      expect(component.getState()).toHaveProperty(randomProp, randomValue)
    })

    it('does not set state for props defined by the parent', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.phrase()

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(props)

      component.setState({ [randomProp]: randomValue })

      // not updated
      expect(component.getState()).not.toHaveProperty(randomProp, randomValue)

      // is original value
      expect(component.getState()).toHaveProperty(randomProp, props[randomProp])
    })

    it('sets state for props passed as undefined by the parent', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.phrase()

      props[randomProp] = undefined

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(props)

      component.setState({ [randomProp]: randomValue })

      expect(component.getState()).toHaveProperty(randomProp, randomValue)
    })

    it('does not set state for props passed as null by the parent', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.phrase()

      props[randomProp] = null

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(props)

      component.setState({ [randomProp]: randomValue })

      // not updated
      expect(component.getState()).not.toHaveProperty(randomProp, randomValue)

      // is original value
      expect(component.getState()).toHaveProperty(randomProp, props[randomProp])
    })
  })

  describe('initial state', () => {
    it('is derived from autoControlledProps in props', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const state = renderTestClass(props).getState()

      _.each(props, (val, key) => expect(state).toHaveProperty(key, val))
    })

    it('does not include non autoControlledProps', () => {
      const props = makeProps()
      const state = renderTestClass(props).getState()

      _.each(props, (val, key) => expect(state).not.toHaveProperty(key, val))
    })

    it('includes non autoControlled state', () => {
      const props = makeProps()

      TestClass = createTestClass({ autoControlledProps: [], state: { foo: 'bar' } })
      expect(renderTestClass(props).getState()).toHaveProperty('foo', 'bar')
    })

    it('uses the initial state if default and regular props are undefined', () => {
      consoleUtil.disableOnce()

      const defaultProps = { defaultFoo: undefined }
      const autoControlledProps = ['foo']

      TestClass = createTestClass({ autoControlledProps, defaultProps, state: { foo: 'bar' } })

      expect(renderTestClass({ foo: undefined }).getState()).toHaveProperty('foo', 'bar')
    })

    it('uses the default prop if the regular prop is undefined', () => {
      consoleUtil.disableOnce()

      const defaultProps = { defaultFoo: 'default' }
      const autoControlledProps = ['foo']

      TestClass = createTestClass({ autoControlledProps, defaultProps, state: {} })

      expect(renderTestClass({ foo: undefined }).getState()).toHaveProperty('foo', 'default')
    })

    it('uses the regular prop when a default is also defined', () => {
      consoleUtil.disableOnce()

      const defaultProps = { defaultFoo: 'default' }
      const autoControlledProps = ['foo']

      TestClass = createTestClass({ autoControlledProps, defaultProps, state: {} })

      expect(renderTestClass({ foo: 'initial' }).getState()).toHaveProperty('foo', 'initial')
    })

    it('defaults "checked" to false if not present', () => {
      consoleUtil.disableOnce()
      TestClass.autoControlledProps.push('checked')

      expect(renderTestClass().getState()).toHaveProperty('checked', false)
    })

    it('defaults "value" to an empty string if not present', () => {
      consoleUtil.disableOnce()
      TestClass.autoControlledProps.push('value')

      expect(renderTestClass().getState()).toHaveProperty('value', '')
    })

    it('defaults "value" to an empty array if "multiple"', () => {
      consoleUtil.disableOnce()
      TestClass.autoControlledProps.push('value')

      expect(renderTestClass({ multiple: true }).getState()).toHaveProperty('value', [])
    })
  })

  describe('default props', () => {
    it('are applied to state for props in autoControlledProps', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)
      const defaultProps = makeDefaultProps(props)

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const state = renderTestClass(defaultProps).getState()

      _.each(props, (val, key) => expect(state).toHaveProperty(key, val))
    })

    it('are not applied to state for normal props', () => {
      const props = makeProps()
      const defaultProps = makeDefaultProps(props)

      const state = renderTestClass(defaultProps).getState()

      _.each(props, (val, key) => expect(state).not.toHaveProperty(key, val))
    })

    it('allows setState to work on non-default autoControlledProps', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)
      const defaultProps = makeDefaultProps(props)

      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.phrase()

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(defaultProps)

      component.setState({ [randomProp]: randomValue })
      expect(component.getState()).toHaveProperty(randomProp, randomValue)
    })
  })

  describe('changing props', () => {
    it('sets state for props in autoControlledProps', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      const randomProp = _.sample(autoControlledProps)
      const randomValue = faker.hacker.phrase()

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(props)

      component.setProps({ [randomProp]: randomValue })

      expect(component.getState()).toHaveProperty(randomProp, randomValue)
    })

    it('does not set state for props not in autoControlledProps', () => {
      consoleUtil.disableOnce()
      const props = makeProps()

      const randomProp = _.sample(_.keys(props))
      const randomValue = faker.hacker.phrase()

      TestClass = createTestClass({ autoControlledProps: [], state: {} })
      const component = renderTestClass(props)

      component.setProps({ [randomProp]: randomValue })

      expect(component.getState()).not.toHaveProperty(randomProp, randomValue)
    })

    it('does not set state for default props when changed', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)
      const defaultProps = makeDefaultProps(props)

      const randomDefaultProp = _.sample(defaultProps)
      const randomValue = faker.hacker.phrase()

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(defaultProps)

      component.setProps({ [randomDefaultProp]: randomValue })

      expect(component.getState()).not.toHaveProperty(randomDefaultProp, randomValue)
    })

    it('does not return state to default props when setting props undefined', () => {
      consoleUtil.disableOnce()

      const autoControlledProps = ['foo']
      const defaultProps = { defaultFoo: 'default' }

      TestClass = createTestClass({ autoControlledProps, defaultProps, state: {} })
      const component = renderTestClass({ foo: 'initial' })

      // default value
      expect(component.getState()).toHaveProperty('foo', 'initial')

      component.setProps({ foo: undefined })

      expect(component.getState()).toHaveProperty('foo', 'initial')
    })

    it('does not set state for props passed as null by the parent', () => {
      consoleUtil.disableOnce()

      const props = makeProps()
      const autoControlledProps = _.keys(props)

      const randomProp = _.sample(autoControlledProps)

      TestClass = createTestClass({ autoControlledProps, state: {} })
      const component = renderTestClass(props)

      component.setProps({ [randomProp]: null })

      expect(component.getState()).toHaveProperty(randomProp, null)
    })
  })
})
