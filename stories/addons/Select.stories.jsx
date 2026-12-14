import { Select } from 'semantic-ui-react'

const options = [
  { key: 'af', value: 'af', text: 'Afghanistan' },
  { key: 'ax', value: 'ax', text: 'Aland Islands' },
  { key: 'al', value: 'al', text: 'Albania' },
  { key: 'dz', value: 'dz', text: 'Algeria' },
  { key: 'as', value: 'as', text: 'American Samoa' },
]

export default {
  title: 'Addons/Select',
  component: Select,
  args: { placeholder: 'Select your country', options },
}

export const Default = {}

export const Search = { args: { search: true } }

export const Multiple = { args: { multiple: true } }

export const Clearable = { args: { clearable: true, defaultValue: 'af' } }

export const Fluid = { args: { fluid: true } }

export const Loading = { args: { loading: true } }

export const Error = { args: { error: true } }

export const Disabled = { args: { disabled: true } }
