import { render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Radio from 'src/addons/Radio/Radio'
import FormField from 'src/collections/Form/FormField'
import { SUI } from 'src/lib'
import Button from 'src/elements/Button/Button'
import Checkbox from 'src/modules/Checkbox/Checkbox'
import * as common from 'test/specs/commonTests'

describe('FormField', () => {
  common.isConformant(FormField)
  common.rendersChildren(FormField)

  // No Control
  common.forwardsRef(FormField)
  common.forwardsRef(FormField, {
    tagName: 'div',
    requiredProps: {
      children: <input />,
    },
  })

  // HTML Checkbox/Radio Control
  common.forwardsRef(FormField, {
    tagName: 'input',
    requiredProps: { control: 'input', type: 'radio' },
  })
  common.forwardsRef(FormField, {
    tagName: 'input',
    requiredProps: { control: 'input', type: 'checkbox' },
  })

  // Checkbox/Radio Control
  common.forwardsRef(FormField, {
    tagName: 'input',
    requiredProps: { control: Checkbox },
  })
  common.forwardsRef(FormField, {
    tagName: 'input',
    requiredProps: { control: Radio },
  })

  // Other Control
  common.forwardsRef(FormField, {
    tagName: 'input',
    requiredProps: { control: 'input' },
  })

  common.implementsHTMLLabelProp(FormField, { autoGenerateKey: false })
  common.implementsWidthProp(FormField, SUI.WIDTHS, {
    canEqual: false,
    propKey: 'width',
  })

  common.propKeyOnlyToClassName(FormField, 'disabled')
  common.propKeyOnlyToClassName(FormField, 'error')
  common.propKeyOnlyToClassName(FormField, 'inline')
  common.propKeyOnlyToClassName(FormField, 'required', {
    requiredProps: { label: '' },
  })

  describe('control', () => {
    it('adds an HTML element child of the same type', () => {
      const controls = ['button', 'input', 'select', 'textarea']

      controls.forEach((control) => {
        const { container } = render(<FormField control={control} />)

        expect(container.firstElementChild.querySelector(control)).toBeInTheDocument()
      })
    })
  })

  describe('error', () => {
    common.implementsLabelProp(FormField, {
      autoGenerateKey: false,
      propKey: 'error',
      requiredProps: { label: faker.lorem.word() },
      shorthandDefaultProps: {
        prompt: true,
        pointing: 'above',
        role: 'alert',
        'aria-atomic': true,
      },
    })
    common.implementsLabelProp(FormField, {
      autoGenerateKey: false,
      propKey: 'error',
      requiredProps: { control: 'radio' },
      shorthandDefaultProps: {
        prompt: true,
        pointing: 'above',
        role: 'alert',
        'aria-atomic': true,
      },
    })
    common.implementsLabelProp(FormField, {
      autoGenerateKey: false,
      propKey: 'error',
      requiredProps: { control: Checkbox },
      shorthandDefaultProps: {
        prompt: true,
        pointing: 'above',
        role: 'alert',
        'aria-atomic': true,
      },
    })
    common.implementsLabelProp(FormField, {
      autoGenerateKey: false,
      propKey: 'error',
      requiredProps: { control: 'input' },
      shorthandDefaultProps: {
        prompt: true,
        pointing: 'above',
        role: 'alert',
        'aria-atomic': true,
      },
    })

    it('positioned in DOM according to passed "pointing" prop', () => {
      ;[
        { pointing: 'below', inDom: 'before' },
        { pointing: 'right', inDom: 'before' },
        { pointing: 'left', inDom: 'after' },
        { pointing: 'above', inDom: 'after' },
      ].forEach(({ pointing, inDom }) => {
        const { container } = render(
          <FormField
            control='input'
            error={{ content: faker.lorem.word(), pointing }}
            type='text'
          />,
        )
        const field = container.firstElementChild
        const label = field.children[inDom === 'before' ? 0 : 1]
        const input = field.children[inDom === 'before' ? 1 : 0]

        expect(field.children).toHaveLength(2)
        expect(label).toHaveClass('ui', 'label', pointing, 'pointing')
        expect(input.tagName).toBe('INPUT')
      })
    })
  })

  describe('label', () => {
    it('wraps html checkbox inputs', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<FormField control='input' label={text} type='checkbox' />)
      const label = container.querySelector('label')

      expect(label.firstElementChild.tagName).toBe('INPUT')
      expect(label.firstElementChild).toHaveAttribute('type', 'checkbox')
      expect(label).toHaveTextContent(text)
    })

    it('wraps html radio inputs', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<FormField control='input' label={text} type='radio' />)
      const label = container.querySelector('label')

      expect(label.firstElementChild.tagName).toBe('INPUT')
      expect(label.firstElementChild).toHaveAttribute('type', 'radio')
      expect(label).toHaveTextContent(text)
    })

    it('is passed to Checkbox controls', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<FormField control={Checkbox} label={text} />)

      expect(container.querySelector('.ui.checkbox > label').textContent).toBe(text)
    })

    it('is passed to Radio controls', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<FormField control={Radio} label={text} />)

      expect(container.querySelector('.ui.radio.checkbox > label').textContent).toBe(text)
    })

    it('is sibling to text inputs', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<FormField control='input' label={text} type='text' />)
      const field = container.firstElementChild

      expect(field.children[0].tagName).toBe('LABEL')
      expect(field.children[0]).toHaveTextContent(text)
      expect(field.children[1].tagName).toBe('INPUT')
    })
  })

  describe('disabled', () => {
    it('is not set by default', () => {
      const { container } = render(<FormField control='input' />)
      const inputs = container.querySelectorAll('input')

      expect(inputs).toHaveLength(1)
      expect(inputs[0]).not.toHaveAttribute('disabled')
    })
    it('is passed to the control', () => {
      const { container } = render(<FormField control='input' disabled />)
      const inputs = container.querySelectorAll('input')

      expect(inputs).toHaveLength(1)
      expect(inputs[0]).toBeDisabled()
    })
  })

  describe('required', () => {
    it('is not set by default', () => {
      const { container } = render(<FormField control='input' />)
      const inputs = container.querySelectorAll('input')

      expect(inputs).toHaveLength(1)
      expect(inputs[0]).not.toHaveAttribute('required')
    })
    it('is passed to the control', () => {
      const { container } = render(<FormField control='input' required />)
      const inputs = container.querySelectorAll('input')

      expect(inputs).toHaveLength(1)
      expect(inputs[0]).toBeRequired()
    })
  })

  describe('content', () => {
    it('is not set by default', () => {
      const { container } = render(<FormField control={Button} />)
      const buttons = container.querySelectorAll('button.ui.button')

      expect(buttons).toHaveLength(1)
      expect(buttons[0]).toBeEmptyDOMElement()
    })
    it('is passed to the control', () => {
      const { container } = render(<FormField control={Button} content='Click Me' />)
      const buttons = container.querySelectorAll('button.ui.button')

      expect(buttons).toHaveLength(1)
      expect(buttons[0].textContent).toBe('Click Me')
    })
  })

  describe('id', () => {
    it('is set when content is provided', () => {
      const { container } = render(<FormField content='content' id='testId' />)
      const fieldId = container.firstElementChild.getAttribute('id')
      expect(fieldId).toBe('testId')
    })
    it('is set when have child elements', () => {
      const { container } = render(
        <FormField id='testId'>
          <input />
        </FormField>,
      )
      const fieldId = container.firstElementChild.getAttribute('id')
      expect(fieldId).toBe('testId')
    })
  })

  describe('aria-invalid', () => {
    it('is not set by default', () => {
      const { container } = render(<FormField control='input' />)

      expect(container.querySelector('input')).not.toHaveAttribute('aria-invalid')
    })
    it('is not set when error is false', () => {
      const { container } = render(<FormField control='input' error={false} />)

      expect(container.querySelector('input')).not.toHaveAttribute('aria-invalid')
    })
    it('is set when error is true', () => {
      const { container } = render(<FormField control='input' error />)

      expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
    })
    it('is is set when error object is provided', () => {
      const { container } = render(
        <FormField
          control='input'
          error={{
            content: 'Error message',
            pointing: 'left',
          }}
        />,
      )

      expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
    })
  })
})
