/* eslint-disable jsx-a11y/label-has-for, jsx-a11y/label-has-associated-control */
// Semantic UI styles raw `<label>` siblings of the inputs, nesting them would break the layout
import {
  Form,
  FormButton,
  FormCheckbox,
  FormDropdown,
  FormField,
  FormGroup,
  FormInput,
  FormRadio,
  FormSelect,
  FormTextArea,
} from 'semantic-ui-react'

const options = [
  { key: 'm', text: 'Male', value: 'male' },
  { key: 'f', text: 'Female', value: 'female' },
  { key: 'o', text: 'Other', value: 'other' },
]

export default {
  title: 'Collections/Form',
  component: Form,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
  },
}

export const Default = {
  render: (args) => (
    <Form {...args}>
      <FormGroup widths='equal'>
        <FormInput fluid label='First name' placeholder='First name' />
        <FormInput fluid label='Last name' placeholder='Last name' />
        <FormSelect fluid label='Gender' options={options} placeholder='Gender' />
      </FormGroup>
      <FormTextArea label='About' placeholder='Tell us more about you...' />
      <FormCheckbox label='I agree to the Terms and Conditions' />
      <FormButton>Submit</FormButton>
    </Form>
  ),
}

export const Loading = { ...Default, args: { loading: true } }

export const Success = {
  render: () => (
    <Form success>
      <FormInput label='Email' placeholder='joe@schmoe.com' />
      <div className='ui success message'>Form completed successfully.</div>
      <FormButton>Submit</FormButton>
    </Form>
  ),
}

export const WithError = {
  render: () => (
    <Form error>
      <FormInput label='Email' placeholder='joe@schmoe.com' />
      <div className='ui error message'>
        <div className='header'>Action Forbidden</div>
        <p>You can only sign up for an account once with a given e-mail address.</p>
      </div>
      <FormButton>Submit</FormButton>
    </Form>
  ),
}

export const InlineFields = {
  render: () => (
    <Form>
      <FormGroup inline>
        <label>Size</label>
        <FormRadio label='Small' value='sm' />
        <FormRadio label='Medium' value='md' />
        <FormRadio label='Large' value='lg' />
      </FormGroup>
    </Form>
  ),
}

export const Fields = {
  render: () => (
    <Form>
      <FormField>
        <label>Email</label>
        <input placeholder='Email' />
      </FormField>
      <FormField required>
        <label>Password</label>
        <input type='password' placeholder='Password' />
      </FormField>
      <FormField error>
        <label>With error</label>
        <input placeholder='Invalid' />
      </FormField>
      <FormField disabled>
        <label>Disabled</label>
        <input placeholder='Disabled' />
      </FormField>
    </Form>
  ),
}

export const Dropdown = {
  render: () => (
    <Form>
      <FormDropdown
        label='Country'
        placeholder='Select country'
        fluid
        selection
        options={options}
      />
    </Form>
  ),
}
