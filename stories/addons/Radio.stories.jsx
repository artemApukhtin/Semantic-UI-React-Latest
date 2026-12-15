import { useState } from 'react'
import { Radio } from 'semantic-ui-react'

export default {
  title: 'Addons/Radio',
  component: Radio,
  args: { label: 'Radio choice' },
}

export const Default = {}

export const Checked = { args: { defaultChecked: true } }

export const Disabled = { args: { disabled: true } }

export const ReadOnly = { args: { readOnly: true, defaultChecked: true } }

export const Slider = { args: { slider: true } }

export const Toggle = { args: { toggle: true } }

export const Group = {
  render: () => {
    const [value, setValue] = useState('a')

    return (
      <>
        {['a', 'b', 'c'].map((v) => (
          <div key={v} style={{ marginBottom: 8 }}>
            <Radio
              label={`Choice ${v.toUpperCase()}`}
              name='group'
              value={v}
              checked={value === v}
              onChange={(e, data) => setValue(data.value)}
            />
          </div>
        ))}
      </>
    )
  },
}
