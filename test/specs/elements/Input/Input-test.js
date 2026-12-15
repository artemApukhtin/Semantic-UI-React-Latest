import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Input from 'src/elements/Input/Input'
import { htmlInputProps } from 'src/lib'
import * as common from 'test/specs/commonTests'

const isEventProp = (propName) => /^on[A-Z]/.test(propName)

const fireInputEvent = (input, propName) => {
  if (propName === 'onChange') {
    fireEvent.change(input, { target: { value: 'bar' } })
    return
  }

  // React's onKeyPress requires a charCode
  fireEvent[_.lowerFirst(propName.slice(2))](input, { key: 'a', keyCode: 97, charCode: 97 })
}

const assertInputProp = (input, propName, propValue) => {
  switch (propName) {
    case 'autoFocus':
      expect(document.activeElement).toBe(input)
      break

    case 'checked':
    case 'defaultChecked':
      expect(input.checked).toBe(true)
      break

    case 'multiple':
      expect(input.multiple).toBe(true)
      break

    case 'selected':
      // React 19 renders "selected" as an attribute on elements other than <option>
      expect(input).toHaveAttribute('selected')
      break

    case 'disabled':
    case 'readOnly':
    case 'required':
      expect(input).toHaveAttribute(propName.toLowerCase(), '')
      break

    case 'value':
    case 'defaultValue':
      expect(input.value).toBe(propValue)
      break

    default:
      expect(input).toHaveAttribute(propName.toLowerCase(), propValue)
  }
}

describe('Input', () => {
  common.isConformant(Input, {
    eventTargets: {
      // keyboard
      onKeyDown: 'input',
      onKeyPress: 'input',
      onKeyUp: 'input',

      // focus
      onFocus: 'input',
      onBlur: 'input',

      // form
      onChange: 'input',
      onInput: 'input',

      // mouse
      onClick: 'input',
      onContextMenu: 'input',
      onDrag: 'input',
      onDragEnd: 'input',
      onDragEnter: 'input',
      onDragExit: 'input',
      onDragLeave: 'input',
      onDragOver: 'input',
      onDragStart: 'input',
      onDrop: 'input',
      onMouseDown: 'input',
      onMouseEnter: 'input',
      onMouseLeave: 'input',
      onMouseMove: 'input',
      onMouseOut: 'input',
      onMouseOver: 'input',
      onMouseUp: 'input',

      // selection
      onSelect: 'input',

      // touch
      onTouchCancel: 'input',
      onTouchEnd: 'input',
      onTouchMove: 'input',
      onTouchStart: 'input',
    },
  })
  common.forwardsRef(Input, { tagName: 'input' })
  common.hasUIClassName(Input)
  common.rendersChildren(Input, {
    rendersContent: false,
  })

  common.implementsButtonProp(Input, {
    autoGenerateKey: false,
    propKey: 'action',
  })
  common.implementsCreateMethod(Input)
  common.implementsIconProp(Input, { autoGenerateKey: false })
  common.implementsLabelProp(Input, {
    autoGenerateKey: false,
    shorthandDefaultProps: { className: 'label' },
  })
  common.implementsHTMLInputProp(Input, {
    alwaysPresent: true,
    assertExactMatch: false,
    autoGenerateKey: false,
    shorthandDefaultProps: { type: 'text' },
  })

  common.propKeyAndValueToClassName(Input, 'actionPosition', ['left'], { className: 'action' })
  common.propKeyAndValueToClassName(Input, 'iconPosition', ['left'], { className: 'icon' })
  common.propKeyAndValueToClassName(
    Input,
    'labelPosition',
    ['left', 'right', 'left corner', 'right corner'],
    {
      className: 'labeled',
    },
  )

  common.propKeyOnlyToClassName(Input, 'action')
  common.propKeyOnlyToClassName(Input, 'disabled')
  common.propKeyOnlyToClassName(Input, 'error')
  common.propKeyOnlyToClassName(Input, 'fluid')
  common.propKeyOnlyToClassName(Input, 'focus')
  common.propKeyOnlyToClassName(Input, 'inverted')
  common.propKeyOnlyToClassName(Input, 'label', { className: 'labeled' })
  common.propKeyOnlyToClassName(Input, 'loading')
  common.propKeyOnlyToClassName(Input, 'loading', { className: 'icon' })
  common.propKeyOnlyToClassName(Input, 'transparent')
  common.propKeyOnlyToClassName(Input, 'icon')

  common.propValueOnlyToClassName(Input, 'size', [
    'mini',
    'small',
    'large',
    'big',
    'huge',
    'massive',
  ])

  it('renders with conditional children', () => {
    const { container } = render(
      <Input>
        {true && <span />}
        {false && <div />}
      </Input>,
    )
    const root = container.firstElementChild

    expect(root.querySelector('span')).toBeInTheDocument()
    expect(root.querySelector('div')).toBeNull()
  })

  it('renders a text <input> by default', () => {
    const { container } = render(<Input />)

    expect(container.querySelector('input')).toHaveAttribute('type', 'text')
  })

  describe('input props', () => {
    htmlInputProps.forEach((propName) => {
      it(`passes \`${propName}\` to the <input>`, () => {
        const propValue = isEventProp(propName) ? vi.fn() : 'foo'
        const { container } = render(<Input {...{ [propName]: propValue }} />)
        const input = container.querySelector('input')

        if (isEventProp(propName)) {
          fireInputEvent(input, propName)
          expect(propValue).toHaveBeenCalled()
        } else {
          assertInputProp(input, propName, propValue)
        }
      })

      it(`passes \`${propName}\` to the <input> when using children`, () => {
        const propValue = isEventProp(propName) ? vi.fn() : 'foo'
        const { container } = render(
          <Input {...{ [propName]: propValue }}>
            <input />
          </Input>,
        )
        const input = container.querySelector('input')

        if (isEventProp(propName)) {
          fireInputEvent(input, propName)
          expect(propValue).toHaveBeenCalled()
        } else {
          assertInputProp(input, propName, propValue)
        }
      })
    })
  })

  describe('loading', () => {
    it("don't add icon if it's defined", () => {
      const { container } = render(<Input icon='user' loading />)
      const icons = container.querySelectorAll('i.icon')

      expect(icons).toHaveLength(1)
      expect(icons[0]).toHaveClass('user')
      expect(icons[0]).not.toHaveClass('spinner')
    })

    it("adds icon if it's not defined", () => {
      const { container } = render(<Input loading />)
      const icons = container.querySelectorAll('i.icon')

      expect(icons).toHaveLength(1)
      expect(icons[0]).toHaveClass('spinner')
    })
  })

  describe('onChange', () => {
    it('is called with (e, data) on change', () => {
      const onChange = vi.fn()
      const props = { 'data-foo': 'bar', onChange }

      const { container } = render(<Input {...props} />)

      fireEvent.change(container.querySelector('input'), { target: { value: 'name' } })

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'change', target: container.querySelector('input') }),
        expect.objectContaining({ ...props, value: 'name' }),
      )
    })

    it('is called with (e, data) on change when using children', () => {
      const onChange = vi.fn()
      const props = { 'data-foo': 'bar', onChange }

      const { container } = render(
        <Input {...props}>
          <input />
        </Input>,
      )

      fireEvent.change(container.querySelector('input'), { target: { value: 'name' } })

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'change', target: container.querySelector('input') }),
        expect.objectContaining({ ...props, value: 'name' }),
      )
    })
  })

  describe('ref', () => {
    it('"focus" can be set via a ref', () => {
      const inputRef = React.createRef()

      render(<Input ref={inputRef} />)
      inputRef.current.focus()

      const input = document.querySelector('.ui.input input')
      expect(document.activeElement).toBe(input)
    })

    it('"select" can be set via a ref', () => {
      const inputRef = React.createRef()

      const value = 'expect this text to be selected'
      render(<Input ref={inputRef} value={value} />)
      inputRef.current.select()

      // jsdom does not reflect the selection of inputs in `window.getSelection()`
      expect(
        inputRef.current.value.slice(
          inputRef.current.selectionStart,
          inputRef.current.selectionEnd,
        ),
      ).toBe(value)
    })

    it('maintains ref on child node', () => {
      const elementRef = vi.fn()
      const inputRef = vi.fn()

      render(
        <Input ref={inputRef}>
          <input ref={elementRef} />
        </Input>,
      )
      const input = document.querySelector('.ui.input input')

      expect(elementRef).toHaveBeenCalledTimes(1)
      expect(elementRef).toHaveBeenCalledWith(input)
      expect(inputRef).toHaveBeenCalledWith(input)
    })
  })

  describe('disabled', () => {
    it('is applied to the underlying html input element', () => {
      const { container: disabledContainer } = render(<Input disabled />)
      const { container: enabledContainer } = render(<Input disabled={false} />)

      expect(disabledContainer.querySelector('input')).toBeDisabled()
      expect(enabledContainer.querySelector('input')).not.toBeDisabled()
    })
  })

  describe('tabIndex', () => {
    it('is not set by default', () => {
      const { container } = render(<Input />)

      expect(container.querySelector('input')).not.toHaveAttribute('tabindex')
    })

    it('defaults to -1 when disabled', () => {
      const { container } = render(<Input disabled />)

      expect(container.querySelector('input')).toHaveAttribute('tabindex', '-1')
    })

    it('can be set explicitly', () => {
      const { container } = render(<Input tabIndex={123} />)

      expect(container.querySelector('input')).toHaveAttribute('tabindex', '123')
    })

    it('can be set explicitly when disabled', () => {
      const { container } = render(<Input tabIndex={123} disabled />)

      expect(container.querySelector('input')).toHaveAttribute('tabindex', '123')
    })
  })

  describe('icon', () => {
    const assertIconAt = (container, index) => {
      const child = container.firstElementChild.children[index]

      expect(child.tagName).toBe('I')
      expect(child).toHaveClass('search', 'icon')
    }

    it('is second child', () => {
      const { container } = render(<Input icon='search' />)

      assertIconAt(container, 1)
    })

    it('is third child with action positioned left', () => {
      const { container } = render(<Input icon='search' action='foo' actionPosition='left' />)

      assertIconAt(container, 2)
    })

    it('is third child with label', () => {
      const { container } = render(<Input icon='search' label='foo' />)

      assertIconAt(container, 2)
    })

    it('is second child with action', () => {
      const { container } = render(<Input icon='search' iconPosition='left' action='foo' />)

      assertIconAt(container, 1)
    })

    it('is second child with label positioned right', () => {
      const { container } = render(
        <Input icon='search' iconPosition='left' label='foo' labelPosition='right' />,
      )

      assertIconAt(container, 1)
    })
  })
})
