import { createEvent, fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Form from 'src/collections/Form/Form'
import FormButton from 'src/collections/Form/FormButton'
import FormCheckbox from 'src/collections/Form/FormCheckbox'
import FormDropdown from 'src/collections/Form/FormDropdown'
import FormField from 'src/collections/Form/FormField'
import FormGroup from 'src/collections/Form/FormGroup'
import FormInput from 'src/collections/Form/FormInput'
import FormRadio from 'src/collections/Form/FormRadio'
import FormSelect from 'src/collections/Form/FormSelect'
import FormTextArea from 'src/collections/Form/FormTextArea'
import { SUI } from 'src/lib'
import * as common from 'test/specs/commonTests'
import { consoleUtil } from 'test/utils'

describe('Form', () => {
  common.isConformant(Form)
  common.hasSubcomponents(Form, [
    FormButton,
    FormCheckbox,
    FormDropdown,
    FormField,
    FormTextArea,
    FormGroup,
    FormInput,
    FormRadio,
    FormSelect,
  ])
  common.hasUIClassName(Form)
  common.rendersChildren(Form, {
    rendersContent: false,
  })

  common.forwardsRef(Form, {
    tagName: 'form',
    requiredProps: { children: <input /> },
  })
  common.implementsWidthProp(Form, [], {
    propKey: 'widths',
  })

  common.propKeyOnlyToClassName(Form, 'error')
  common.propKeyOnlyToClassName(Form, 'inverted')
  common.propKeyOnlyToClassName(Form, 'loading')
  common.propKeyOnlyToClassName(Form, 'reply')
  common.propKeyOnlyToClassName(Form, 'success')
  common.propKeyOnlyToClassName(Form, 'unstackable')
  common.propKeyOnlyToClassName(Form, 'warning')

  common.propValueOnlyToClassName(Form, 'size', _.without(SUI.SIZES, 'medium'))

  describe('action', () => {
    it('is not set by default', () => {
      const { container } = render(<Form />)

      expect(container.firstElementChild).not.toHaveAttribute('action')
    })

    it('applied when defined', () => {
      const action = faker.internet.url()
      const { container } = render(<Form action={action} />)

      expect(container.firstElementChild).toHaveAttribute('action', action)
    })
  })

  describe('onSubmit', () => {
    const submit = (element) => {
      const event = createEvent.submit(element)
      fireEvent(element, event)

      return event
    }

    it('prevents default on the event when there is no action', () => {
      // Heads up!
      // In this test we pass some invalid values to verify correct work.
      consoleUtil.disableOnce()

      const { container: defaultContainer } = render(<Form />)
      const { container: falseContainer } = render(<Form action={false} />)
      const { container: nullContainer } = render(<Form action={null} />)

      expect(submit(defaultContainer.firstElementChild).defaultPrevented).toBe(true)
      expect(submit(falseContainer.firstElementChild).defaultPrevented).toBe(true)
      expect(submit(nullContainer.firstElementChild).defaultPrevented).toBe(true)
    })

    it('does not prevent default on the event when there is an action', () => {
      const { container: actionContainer } = render(<Form action='do not prevent default!' />)
      const { container: emptyContainer } = render(<Form action='' />)

      expect(submit(actionContainer.firstElementChild).defaultPrevented).toBe(false)
      expect(submit(emptyContainer.firstElementChild).defaultPrevented).toBe(false)
    })

    it('is called with (e, props) on submit', () => {
      const onSubmit = vi.fn()
      const props = { 'data-bar': 'baz' }

      const { container } = render(<Form {...props} onSubmit={onSubmit} />)
      fireEvent.submit(container.firstElementChild)

      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'submit' }),
        expect.objectContaining(props),
      )
    })

    it('passes all args to onSubmit', () => {
      const onSubmit = vi.fn()
      const props = { 'data-baz': 'baz' }
      const args = ['some', 'extra', 'args']

      // Emulates a third party form element that passes own args to `onSubmit()`
      const FormWithArgs = React.forwardRef(function FormWithArgs(
        { onSubmit: handleSubmit, ...rest },
        ref,
      ) {
        return <form {...rest} onSubmit={(e) => handleSubmit(e, ...args)} ref={ref} />
      })

      const { container } = render(<Form {...props} as={FormWithArgs} onSubmit={onSubmit} />)
      fireEvent.submit(container.firstElementChild)

      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'submit' }),
        expect.objectContaining(props),
        ...args,
      )
    })
  })
})
