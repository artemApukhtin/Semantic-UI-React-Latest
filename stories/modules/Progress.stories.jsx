import { Progress } from 'semantic-ui-react'

export default {
  title: 'Modules/Progress',
  component: Progress,
  args: { percent: 45 },
  argTypes: {
    color: {
      control: 'select',
      options: [
        undefined,
        'red',
        'orange',
        'yellow',
        'olive',
        'green',
        'teal',
        'blue',
        'violet',
        'purple',
        'pink',
        'brown',
        'grey',
        'black',
      ],
    },
    size: { control: 'select', options: [undefined, 'tiny', 'small', 'medium', 'large', 'big'] },
    percent: { control: { type: 'range', min: 0, max: 100 } },
  },
}

export const Default = {}

export const Progress_ = { name: 'With progress label', args: { progress: true } }

export const Percent = { args: { progress: 'percent' } }

export const Ratio = { args: { progress: 'ratio', value: 3, total: 10, percent: undefined } }

export const Label = { args: { label: 'Uploading files' } }

export const Active = { args: { active: true } }

export const Indicating = { args: { indicating: true, progress: true } }

export const Success = { args: { success: true, percent: 100, label: 'Completed' } }

export const Warning = { args: { warning: true } }

export const Error = { args: { error: true } }

export const Disabled = { args: { disabled: true } }

export const Colored = { args: { color: 'teal' } }

export const Inverted = {
  args: { inverted: true, color: 'blue' },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const Attached = { args: { attached: 'top' } }

export const Sizes = {
  render: () => (
    <>
      {['tiny', 'small', 'medium', 'large', 'big'].map((size) => (
        <Progress key={size} percent={50} size={size} label={size} />
      ))}
    </>
  ),
}
