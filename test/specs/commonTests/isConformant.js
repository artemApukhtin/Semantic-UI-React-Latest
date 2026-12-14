import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import ReactIs from 'react-is'
import ReactDOMServer from 'react-dom/server'
import * as semanticUIReact from 'semantic-ui-react'
import { describe, expect, it, vi } from 'vitest'

import {
  assertBodyContains,
  componentInfo,
  consoleUtil,
  getComponentName,
  getComponentProps,
  syntheticEvent,
} from 'test/utils'
import hasValidTypings from './hasValidTypings'

// React attaches listeners for these events only to the elements that natively emit them
// (media elements, images, etc.), they can't be dispatched from arbitrary DOM nodes.
const nonDelegatedEventTypes = ['image', 'media']

// React synthesizes these events from other DOM events on form controls only.
const formControlListeners = ['onChange', 'onSelect']
const formControlTags = ['INPUT', 'SELECT', 'TEXTAREA']

// Semantic UI classNames that don't match component names
const componentClassNames = {
  Advertisement: 'ad',
  DimmerInner: 'dimmer',
  DropdownSearchInput: 'search',
  DropdownText: 'divider',
  FormGroup: 'fields',
  HeaderSubheader: 'sub header',
  MessageItem: 'content',
  TabPane: 'tab',
}

/**
 * Converts a React listener name to a key of "fireEvent".
 * @param {string} listenerName
 * @returns {string}
 * @example
 *   onKeyDown => keyDown
 *   onDoubleClick => dblClick
 */
const getFireEventKey = (listenerName) => {
  const eventName = listenerName.replace(/^on/, '')

  return eventName === 'DoubleClick' ? 'dblClick' : _.lowerFirst(eventName)
}

const getEventInit = (listenerName) => {
  if (_.includes(syntheticEvent.types.keyboard.listeners, listenerName)) {
    // React ignores "keypress" events without "charCode"
    return { key: 'Enter', keyCode: 13, charCode: 13 }
  }

  if (listenerName === 'onChange') {
    return { target: { value: 'is-conformant-value' } }
  }

  return {}
}

/**
 * Assert Component conforms to guidelines that are applicable to all components.
 * @param {React.Component|Function} Component A component that should conform.
 * @param {Object} [options={}]
 * @param {Object} [options.eventTargets={}] Map of events and the CSS selector of an element to target.
 * @param {boolean} [options.rendersChildren=false] Does this component render any children?
 * @param {boolean} [options.rendersFragmentByDefault=false] Does this component renders React.Fragment by default?
 * @param {boolean} [options.rendersPortal=false] Does this component render a Portal powered component?
 * @param {Object} [options.requiredProps={}] Props required to render Component without errors or warnings.
 * @param {Object} [options.forwardsRef=true] Indicates if component forwards refs.
 */
export default function isConformant(Component, options = {}) {
  const {
    eventTargets = {},
    requiredProps = {},
    rendersChildren = true,
    rendersFragmentByDefault = false,
    rendersPortal = false,
  } = options
  const constructorName = getComponentName(Component)
  const asProp = rendersFragmentByDefault ? 'div' : undefined

  it('a valid component should be exported', () => {
    expect(
      ReactIs.isValidElementType(Component),
      `Components should export a class or function, got: ${typeof Component}.`,
    ).toBe(true)
  })

  it('a component should be a function/class or "displayName" should be defined', () => {
    if (!constructorName) {
      throw new Error(
        [
          'Component is not a named function and does not have a "displayName".',
          'This should help identify it:\n\n',
          `${ReactDOMServer.renderToStaticMarkup(<Component {...requiredProps} />)}`,
        ].join(''),
      )
    }
  })

  const info = componentInfo.byDisplayName[constructorName]

  // ----------------------------------------
  // Class and file name
  // ----------------------------------------
  it(`constructor name matches filename "${constructorName}"`, () => {
    expect(constructorName).toBe(info.filenameWithoutExt)
  })

  // ----------------------------------------
  // Is exported or private
  // ----------------------------------------
  // detect components like: semanticUIReact.H1
  const isTopLevelAPIProp = _.has(semanticUIReact, constructorName)

  // find the apiPath in the semanticUIReact object
  const foundAsSubcomponent = ReactIs.isValidElementType(_.get(semanticUIReact, info.apiPath))

  // require all components to be exported at the top level
  it('is exported at the top level', () => {
    expect(
      isTopLevelAPIProp,
      [`"${info.displayName}" must be exported at top level.`, 'Export it in `src/index.js`.'].join(
        ' ',
      ),
    ).toBe(true)
  })

  if (info.isChild) {
    it('is a static component on its parent', () => {
      expect(
        foundAsSubcomponent,
        `\`${info.displayName}\` is a child component (is in ${info.repoPath}).` +
          ` It must be a static prop of its parent \`${info.parentDisplayName}\``,
      ).toBe(true)
    })
  }

  // ----------------------------------------
  // Props
  // ----------------------------------------
  if (rendersChildren) {
    it('spreads user props', () => {
      const propName = 'data-is-conformant-spread-props'
      const portalProps = rendersPortal ? { open: true } : {}

      // silence element nesting warnings (i.e. "tr" can't be a child of "div")
      consoleUtil.disableOnce()
      render(
        <Component as={asProp} {...{ [propName]: true }} {...requiredProps} {...portalProps} />,
      )

      // portals render their content to "document.body"
      expect(document.body.querySelector(`[${propName}]`)).not.toBeNull()
    })
  }

  if (rendersChildren && !rendersPortal) {
    describe('"as" prop (common)', () => {
      it('renders the component as HTML tags or passes "as" to the next component', () => {
        // silence element nesting warnings
        consoleUtil.disableOnce()

        const tags = [
          'a',
          'em',
          'div',
          'h1',
          'h2',
          'h3',
          'h4',
          'h5',
          'h6',
          'i',
          'p',
          'span',
          'strong',
        ]

        tags.forEach((tag) => {
          const { container, unmount } = render(<Component {...requiredProps} as={tag} />)

          expect(container.firstElementChild.tagName).toBe(tag.toUpperCase())
          unmount()
        })
      })

      it('renders as a functional component or passes "as" to the next component', () => {
        // function components can't receive refs, silence the warning
        consoleUtil.disableOnce()
        const MyComponent = ({ children }) => <div data-my-functional-component>{children}</div>

        render(<Component {...requiredProps} as={MyComponent} />)

        expect(document.body.querySelector('[data-my-functional-component]')).not.toBeNull()
      })

      it('renders as a ReactClass or passes "as" to the next component', () => {
        // eslint-disable-next-line react/prefer-stateless-function
        class MyComponent extends React.Component {
          render() {
            return <div data-my-react-class>{this.props.children}</div>
          }
        }

        render(<Component {...requiredProps} as={MyComponent} />)

        expect(document.body.querySelector('[data-my-react-class]')).not.toBeNull()
      })

      it('passes extra props to the component it is renders as', () => {
        // function components can't receive refs, silence the warning
        consoleUtil.disableOnce()
        const MyComponent = vi.fn(({ children }) => <div>{children}</div>)

        render(<Component {...requiredProps} as={MyComponent} data-extra-prop='foo' />)

        expect(MyComponent).toHaveBeenCalled()
        expect(MyComponent.mock.calls[0][0]).toMatchObject({ 'data-extra-prop': 'foo' })
      })
    })
  }

  describe('handles props', () => {
    const componentProps = getComponentProps(Component)

    it('defines handled props in Component.handledProps', () => {
      expect(componentProps).toHaveProperty('handledProps')
      expect(Array.isArray(componentProps.handledProps)).toBe(true)
    })

    it('Component.handledProps includes all handled props', () => {
      const computedProps = _.union(
        componentProps.autoControlledProps,
        _.keys(componentProps.propTypes),
      )
      const expectedProps = _.uniq(computedProps).sort()

      expect(
        componentProps.handledProps,
        'It seems that not all props were defined in Component.handledProps, you need to check that they are equal ' +
          'to the union of Component.autoControlledProps and keys of Component.propTypes',
      ).toEqual(expectedProps)
    })
  })

  // ----------------------------------------
  // Events
  // ----------------------------------------
  if (rendersChildren && !rendersPortal) {
    it('handles events transparently', () => {
      // Events should be handled transparently, working just as they would in vanilla React.
      // Example, both of these handler()s should be called with the same event:
      //
      //   <Button onClick={handler} />
      //   <button onClick={handler} />
      //
      // This test catches the case where a developer forgot to call the event prop
      // after handling it internally. It also catch cases where the synthetic event was not passed back.
      _.each(syntheticEvent.types, ({ listeners }, eventType) => {
        if (_.includes(nonDelegatedEventTypes, eventType)) return

        _.each(listeners, (listenerName) => {
          const fireEventKey = getFireEventKey(listenerName)

          // onKeyDown => handleKeyDown
          const handlerName = _.camelCase(listenerName.replace('on', 'handle'))

          const handlerSpy = vi.fn()
          const props = {
            ...requiredProps,
            [listenerName]: handlerSpy,
            'data-simulate-event-here': true,
          }

          consoleUtil.disableOnce()
          const { container, unmount } = render(<Component as={asProp} {...props} />)

          const eventTarget = container.querySelector(
            eventTargets[listenerName] || '[data-simulate-event-here]',
          )

          if (
            _.includes(formControlListeners, listenerName) &&
            !_.includes(formControlTags, eventTarget.tagName)
          ) {
            unmount()
            return
          }

          fireEvent[fireEventKey](eventTarget, getEventInit(listenerName))

          // give event listeners opportunity to cleanup
          unmount()

          // <Dropdown onBlur={handleBlur} />
          //                   ^ was not called once on "blur"
          const leftPad = ' '.repeat(info.displayName.length + listenerName.length + 3)

          expect(
            handlerSpy,
            `<${info.displayName} ${listenerName}={${handlerName}} />\n` +
              `${leftPad} ^ was not called once on "${fireEventKey}".` +
              'You may need to hoist your event handlers up to the root element.\n',
          ).toHaveBeenCalledTimes(1)

          const [event, data] = handlerSpy.mock.calls[0]

          // Components should return the event first, then any data
          expect(
            event,
            `<${info.displayName} ${listenerName}={${handlerName}} />\n` +
              `${leftPad} ^ was not called with (event)`,
          ).toHaveProperty('nativeEvent')

          if (_.has(Component.propTypes, listenerName)) {
            expect(
              data,
              `<${info.displayName} ${listenerName}={${handlerName}} />\n` +
                `${leftPad} ^ was not called with (event, data)`,
            ).toMatchObject(props)
          }
        })
      })
    })
  }

  // ----------------------------------------
  // Has no deprecated _meta
  // ----------------------------------------
  describe('_meta', () => {
    it('does not exist', () => {
      expect(Component._meta).toBeUndefined()
    })
  })

  // ----------------------------------------
  // Has no deprecated .defaultProps
  // ----------------------------------------
  describe('defaultProps', () => {
    it('does not exist', () => {
      expect(Component.defaultProps).toBeUndefined()
    })
  })

  // ----------------------------------------
  // Handles className
  // ----------------------------------------
  if (_.has(Component.propTypes, 'className')) {
    if (rendersChildren) {
      describe('className (common)', () => {
        const componentClassName = componentClassNames[info.displayName] || info.componentClassName

        it(`has the Semantic UI className "${componentClassName}"`, () => {
          const { container } = render(<Component {...requiredProps} />)
          const root = container.firstElementChild

          // don't test components with no className at all
          if (root && root.getAttribute('class')) {
            expect(root).toHaveClass(componentClassName)
          }
        })

        it("applies user's className to root component", () => {
          const className = 'is-conformant-class-string'

          // Portal powered components can render to two elements, a trigger and the actual component
          // The actual component is shown when the portal is open
          // If a trigger is rendered, open the portal and make assertions on the portal element
          if (rendersPortal) {
            render(<Component {...requiredProps} className={className} open />)

            // portals/popups/etc may render the component to somewhere besides descendants
            // we look for the component anywhere in the DOM
            assertBodyContains(`.${className}`)
          } else {
            const { container } = render(
              <Component as={asProp} {...requiredProps} className={className} />,
            )

            expect(container.firstElementChild).toHaveClass(className)
          }
        })

        it("user's className does not override the default classes", () => {
          const { container: defaultContainer } = render(<Component {...requiredProps} />)
          const defaultClasses = _.get(defaultContainer, 'firstElementChild.classList')

          if (!defaultClasses || defaultClasses.length === 0) return

          const userClasses = faker.hacker.verb()
          const { container: mixedContainer } = render(
            <Component {...requiredProps} className={userClasses} />,
          )
          const mixedClasses = Array.from(mixedContainer.firstElementChild.classList)

          Array.from(defaultClasses).forEach((defaultClass) => {
            expect(
              mixedClasses,
              [
                'Make sure you are using the `getUnhandledProps` util to spread the `rest` props.',
                'This may also be of help: https://facebook.github.io/react/docs/transferring-props.html.',
              ].join(' '),
            ).toContain(defaultClass)
          })
        })
      })
    }
  }

  // ----------------------------------------
  // Test typings
  // ----------------------------------------
  hasValidTypings(Component, options)
}
