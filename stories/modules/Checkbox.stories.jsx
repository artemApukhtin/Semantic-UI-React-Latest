import { Checkbox } from 'semantic-ui-react'

export default {
  title: 'Modules/Checkbox',
  component: Checkbox,
  args: { label: 'Make my profile visible' },
}

export const Default = {}

export const Checked = { args: { defaultChecked: true } }

export const Indeterminate = { args: { indeterminate: true } }

export const Disabled = { args: { disabled: true } }

export const ReadOnly = { args: { readOnly: true, defaultChecked: true } }

export const Radio = { args: { radio: true, label: 'Choose this' } }

export const Slider = { args: { slider: true } }

export const Toggle = { args: { toggle: true } }

export const Fitted = { args: { fitted: true, label: undefined } }
