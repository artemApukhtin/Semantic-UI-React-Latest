import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import { htmlInputAttrs } from 'src/lib'
import Checkbox from 'src/modules/Checkbox/Checkbox'
import * as common from 'test/specs/commonTests'
import { domEvent } from 'test/utils'

const getInput = (container) => container.querySelector('input')
const getLabel = (container) => container.querySelector('label')

/** Mimics a mouse click: SUI Checkbox relies on "mouseup" before "click". */
const clickWithMouse = (node) => {
  fireEvent.mouseUp(node)
  fireEvent.click(node)
}

/**
 * Mimics a mouse click on a label, but prevents the native label activation behavior (a browser
 * forwards a click on a `label[for]` to the associated input). Allows to check that the click on
 * the label itself is ignored.
 */
const clickLabelWithoutActivation = (label) => {
  const preventActivation = (e) => e.preventDefault()

  label.addEventListener('click', preventActivation)
  clickWithMouse(label)
  label.removeEventListener('click', preventActivation)
}

describe('Checkbox', () => {
  common.isConformant(Checkbox)
  common.forwardsRef(Checkbox, { tagName: 'input' })
  common.hasUIClassName(Checkbox)

  common.propKeyOnlyToClassName(Checkbox, 'checked')
  common.propKeyOnlyToClassName(Checkbox, 'disabled')
  common.propKeyOnlyToClassName(Checkbox, 'readOnly', {
    className: 'read-only',
  })
  common.propKeyOnlyToClassName(Checkbox, 'slider')
  common.propKeyOnlyToClassName(Checkbox, 'toggle')

  common.implementsHTMLLabelProp(Checkbox, {
    alwaysPresent: true,
    autoGenerateKey: false,
  })

  describe('aria', () => {
    ;['aria-label', 'role'].forEach((propName) => {
      it(`passes "${propName}" to the <input>`, () => {
        const { container } = render(<Checkbox {...{ [propName]: 'foo' }} />)

        expect(getInput(container)).toHaveAttribute(propName, 'foo')
      })
    })
  })

  describe('checking', () => {
    it('can be checked and unchecked', () => {
      const { container } = render(<Checkbox />)

      expect(getInput(container)).not.toBeChecked()

      clickWithMouse(getLabel(container))
      expect(getInput(container)).toBeChecked()

      clickWithMouse(getLabel(container))
      expect(getInput(container)).not.toBeChecked()
    })

    it('can be checked but not unchecked when radio', () => {
      const { container } = render(<Checkbox radio />)

      expect(getInput(container)).not.toBeChecked()

      clickWithMouse(getLabel(container))
      expect(getInput(container)).toBeChecked()

      clickWithMouse(getLabel(container))
      expect(getInput(container)).toBeChecked()
    })
  })

  describe('defaultChecked', () => {
    it('sets the initial checked state', () => {
      const { container } = render(<Checkbox defaultChecked />)

      expect(getInput(container)).toBeChecked()
    })
  })

  describe('indeterminate', () => {
    it('can be indeterminate', () => {
      const { container } = render(<Checkbox indeterminate />)
      const input = getInput(container)

      expect(input.indeterminate).toBe(true)

      domEvent.click(input)
      expect(input.indeterminate).toBe(true)
    })

    it('can not be indeterminate', () => {
      const { container } = render(<Checkbox indeterminate={false} />)
      const input = getInput(container)

      expect(input.indeterminate).toBe(false)

      domEvent.click(input)
      expect(input.indeterminate).toBe(false)
    })
  })

  describe('defaultIndeterminate', () => {
    it('sets the initial indeterminate state', () => {
      const { container } = render(<Checkbox defaultIndeterminate />)

      expect(getInput(container).indeterminate).toBe(true)
    })

    it('unsets indeterminate state on any click', () => {
      const { container } = render(<Checkbox defaultIndeterminate />)
      const input = getInput(container)

      expect(input.indeterminate).toBe(true)

      domEvent.click(input)
      expect(input.indeterminate).toBe(false)

      domEvent.click(input)
      expect(input.indeterminate).toBe(false)
    })
  })

  describe('disabled', () => {
    it('cannot be checked', () => {
      const { container } = render(<Checkbox disabled />)

      clickWithMouse(getLabel(container))
      expect(getInput(container)).not.toBeChecked()
    })

    it('cannot be unchecked', () => {
      const { container } = render(<Checkbox defaultChecked disabled />)

      clickWithMouse(getLabel(container))
      expect(getInput(container)).toBeChecked()
    })

    it('is applied to the underlying html input element', () => {
      const { container, rerender } = render(<Checkbox disabled />)
      expect(getInput(container)).toBeDisabled()

      rerender(<Checkbox disabled={false} />)
      expect(getInput(container)).not.toBeDisabled()
    })
  })

  describe('id', () => {
    it('passes value to the input', () => {
      const { container } = render(<Checkbox id='foo' />)

      expect(getInput(container)).toHaveAttribute('id', 'foo')
    })

    it('adds htmlFor prop to the label', () => {
      const { container } = render(<Checkbox id='foo' />)

      expect(getLabel(container)).toHaveAttribute('for', 'foo')
    })

    it('adds htmlFor prop to the label when it is empty', () => {
      const { container } = render(<Checkbox id='foo' label={null} />)

      expect(getLabel(container)).toHaveAttribute('for', 'foo')
    })
  })

  describe('input', () => {
    // Heads up! Input handles some of html props
    const props = _.without(htmlInputAttrs, 'defaultChecked', 'disabled')

    // React props that are not rendered as an attribute with the same (lowercased) name
    const assertions = {
      autoFocus: (input) => expect(document.activeElement).toBe(input),
      checked: (input) => expect(input).toBeChecked(),
      defaultValue: (input) => expect(input).toHaveAttribute('value', 'radio'),
      // React 19 renders "selected" as an attribute on elements other than <option>
      selected: (input) => expect(input).toHaveAttribute('selected'),
    }

    _.forEach(props, (propName) => {
      it(`passes "${propName}" to the input`, () => {
        const { container } = render(<Checkbox {...{ [propName]: 'radio' }} />)
        const input = getInput(container)

        if (assertions[propName]) {
          assertions[propName](input)
        } else {
          expect(input).toHaveAttribute(propName.toLowerCase())
        }
      })
    })
  })

  describe('label', () => {
    it('adds the "fitted" class when not present', () => {
      const { container } = render(<Checkbox name='firstName' />)

      expect(container.firstElementChild).toHaveClass('fitted')
    })

    it('adds the "fitted" class when is null', () => {
      const { container } = render(<Checkbox name='firstName' />)

      expect(container.firstElementChild).toHaveClass('fitted')
    })

    it('does not add the "fitted" class when is not nil', () => {
      const { container, rerender } = render(<Checkbox name='firstName' label='' />)
      expect(container.firstElementChild).not.toHaveClass('fitted')

      rerender(<Checkbox name='firstName' label={0} />)
      expect(container.firstElementChild).not.toHaveClass('fitted')
    })
  })

  describe('onChange', () => {
    it('is called with (e, data) on mouse up', () => {
      const onChange = vi.fn()
      const props = { name: 'foo', value: 'bar', checked: false, indeterminate: true }

      const { container } = render(<Checkbox onChange={onChange} {...props} />)
      clickWithMouse(getLabel(container))

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          ...props,
          checked: true,
          indeterminate: false,
        }),
      )
    })

    it('is not called when on change when "id" is passed', () => {
      const onChange = vi.fn()
      const { container } = render(<Checkbox id='foo' onChange={onChange} />)

      clickLabelWithoutActivation(getLabel(container))
      expect(onChange).not.toHaveBeenCalled()
    })

    it('is called when click is done on nested element', () => {
      const onChange = vi.fn()
      const { container } = render(
        <Checkbox label={{ children: <span>Foo</span> }} onChange={onChange} />,
      )

      clickWithMouse(container.querySelector('span'))
      expect(onChange).toHaveBeenCalledTimes(1)
    })
  })

  describe('onClick', () => {
    it('is called with (event, data) on click', () => {
      const onClick = vi.fn()
      const props = { name: 'foo', value: 'bar', checked: false, indeterminate: true }
      const { container } = render(<Checkbox onClick={onClick} {...props} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          ...props,
          checked: true,
        }),
      )
    })

    it('is not called when "id" is passed', () => {
      const onClick = vi.fn()
      const { container } = render(<Checkbox id='foo' onClick={onClick} />)

      clickLabelWithoutActivation(getLabel(container))
      expect(onClick).not.toHaveBeenCalled()
    })
  })

  describe('onMouseDown', () => {
    it('is called with (event, data) on mouse down', () => {
      const onMousedDown = vi.fn()
      const props = { name: 'foo', value: 'bar', checked: false, indeterminate: true }
      const { container } = render(<Checkbox onMouseDown={onMousedDown} {...props} />)

      fireEvent.mouseDown(container.firstElementChild)

      expect(onMousedDown).toHaveBeenCalledTimes(1)
      expect(onMousedDown).toHaveBeenCalledWith(expect.anything(), expect.objectContaining(props))
    })

    it('sets focus to container', () => {
      const { container } = render(<Checkbox />)
      const input = getInput(container)

      domEvent.fire(input, 'mousedown')
      expect(document.activeElement).toBe(input)
    })

    it('will not set focus to container, if default is prevented', () => {
      render(<Checkbox onMouseDown={(e) => e.preventDefault()} />)

      domEvent.fire('.ui.checkbox input', 'mousedown')
      expect(document.activeElement).toBe(document.body)
    })
  })

  describe('onMouseUp', () => {
    it('is called with (event, data) on mouse up', () => {
      const onMouseUp = vi.fn()
      const props = { name: 'foo', value: 'bar', checked: false, indeterminate: true }
      const { container } = render(<Checkbox onMouseUp={onMouseUp} {...props} />)

      fireEvent.mouseUp(container.firstElementChild)

      expect(onMouseUp).toHaveBeenCalledTimes(1)
      expect(onMouseUp).toHaveBeenCalledWith(expect.anything(), expect.objectContaining(props))
    })

    it('is called with (event, data) on mouse up with right button', () => {
      const onMouseUp = vi.fn()
      const { container } = render(<Checkbox id='foo' onMouseUp={onMouseUp} />)

      fireEvent.mouseUp(container.firstElementChild, { button: 2 })

      expect(onMouseUp).toHaveBeenCalledTimes(1)
    })
  })

  describe('readOnly', () => {
    it('cannot be checked', () => {
      const { container } = render(<Checkbox readOnly />)

      clickWithMouse(getLabel(container))
      expect(getInput(container)).not.toBeChecked()
    })
    it('cannot be unchecked', () => {
      const { container } = render(<Checkbox defaultChecked readOnly />)

      clickWithMouse(getLabel(container))
      expect(getInput(container)).toBeChecked()
    })
  })

  describe('tabIndex', () => {
    it('defaults to 0', () => {
      const { container } = render(<Checkbox />)

      expect(getInput(container)).toHaveAttribute('tabindex', '0')
    })
    it('defaults to -1 when disabled', () => {
      const { container } = render(<Checkbox disabled />)

      expect(getInput(container)).toHaveAttribute('tabindex', '-1')
    })
    it('can be set explicitly', () => {
      const { container } = render(<Checkbox tabIndex={123} />)

      expect(getInput(container)).toHaveAttribute('tabindex', '123')
    })
    it('can be set explicitly when disabled', () => {
      const { container } = render(<Checkbox tabIndex={123} disabled />)

      expect(getInput(container)).toHaveAttribute('tabindex', '123')
    })
  })

  describe('type', () => {
    it('renders an input of type checkbox when not set', () => {
      const { container } = render(<Checkbox />)

      expect(getInput(container)).toHaveAttribute('type', 'checkbox')
    })
    it('sets the input type ', () => {
      const { container, rerender } = render(<Checkbox type='checkbox' />)
      expect(getInput(container)).toHaveAttribute('type', 'checkbox')

      rerender(<Checkbox type='radio' />)
      expect(getInput(container)).toHaveAttribute('type', 'radio')
    })
  })

  describe('comparisons with native DOM', () => {
    const assertMatrix = [
      {
        description: 'click on label: fires on mouse click',
        events: {
          label: ['mouseup', 'click'],
        },
      },
      {
        description: 'click on input: fires on mouse click',
        events: {
          input: ['click'],
        },
      },
      {
        description: 'key on input: fires on space key',
        events: {
          input: ['click'],
        },
      },
      {
        description: 'click on label with "id": fires on mouse click',
        events: {
          label: ['mouseup', 'click'],
        },
        id: 'foo',
      },
      {
        description: 'click on input with "id": fires on mouse click',
        events: {
          input: ['click'],
        },
        id: 'foo',
      },
      {
        description: 'key on input with "id": fires on space key',
        events: {
          input: ['click'],
        },
        id: 'foo',
      },
      {
        description: 'click on root: fires on mouse click',
        events: {
          '': ['mouseup', 'click'],
        },
      },
      {
        description: 'click on root with "id": fires on mouse click',
        events: {
          '': ['mouseup', 'click'],
        },
        id: 'foo',
      },
    ]

    assertMatrix.forEach(({ description, events, ...props }) => {
      it(description, () => {
        const dataId = _.uniqueId('checkbox')

        const onClick = vi.fn()
        const onChange = vi.fn()
        const onParentClick = vi.fn()

        render(
          <div onClick={onParentClick} role='presentation'>
            <Checkbox {...props} data-id={dataId} onClick={onClick} onChange={onChange} />
          </div>,
        )

        _.forEach(events, (targetEvents, target) => {
          _.forEach(targetEvents, (targetEvent) => {
            domEvent.fire(`[data-id=${dataId}] ${target}`, targetEvent)
          })
        })

        expect(onClick).toHaveBeenCalledTimes(1)
        expect(onChange).toHaveBeenCalledTimes(1)
        expect(onParentClick).toHaveBeenCalledTimes(1)

        expect(onChange.mock.invocationCallOrder[0]).toBeGreaterThan(
          onClick.mock.invocationCallOrder[0],
        )
      })
    })
  })

  describe('Controlled component', () => {
    const getControlledCheckbox = (isOnClick) =>
      class ControlledCheckbox extends React.Component {
        state = { checked: false }
        toggle = () => this.setState((prevState) => ({ checked: !prevState.checked }))

        render() {
          const handler = isOnClick ? { onClick: this.toggle } : { onChange: this.toggle }

          return (
            <Checkbox
              data-checked={this.state.checked}
              label='Check this box'
              checked={this.state.checked}
              {...handler}
            />
          )
        }
      }

    it('toggles state on "change" with "setState" as function', () => {
      const TestComponent = getControlledCheckbox(false)
      const { container } = render(<TestComponent />)

      domEvent.click('input')
      expect(container.firstElementChild).toHaveAttribute('data-checked', 'true')
      expect(getInput(container)).toBeChecked()
    })

    it('toggles state on "click" with "setState" as function', () => {
      const TestComponent = getControlledCheckbox(true)
      const { container } = render(<TestComponent />)

      domEvent.click('input')
      expect(container.firstElementChild).toHaveAttribute('data-checked', 'true')
      expect(getInput(container)).toBeChecked()
    })
  })
})
