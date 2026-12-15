import { TextArea } from 'semantic-ui-react'

export default {
  title: 'Addons/TextArea',
  component: TextArea,
  args: { placeholder: 'Tell us more' },
}

export const Default = {}

export const Rows = { args: { rows: 6 } }

export const WithValue = { args: { defaultValue: 'Some existing content' } }

export const Disabled = { args: { disabled: true } }

export const NoResize = {
  args: { style: { resize: 'none' } },
}
