import { Input } from 'semantic-ui-react'

export default {
  title: 'Elements/Input',
  component: Input,
  args: { placeholder: 'Search...' },
  argTypes: {
    size: { control: 'select', options: ['mini', 'small', 'large', 'big', 'huge', 'massive'] },
    iconPosition: { control: 'select', options: [undefined, 'left'] },
    labelPosition: {
      control: 'select',
      options: [undefined, 'left', 'right', 'left corner', 'right corner'],
    },
  },
}

export const Default = {}

export const Focus = { args: { focus: true } }

export const Disabled = { args: { disabled: true } }

export const Error = { args: { error: true } }

export const Loading = { args: { loading: true, icon: 'user' } }

export const Transparent = { args: { transparent: true } }

export const Inverted = {
  args: { inverted: true },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const WithIcon = { args: { icon: 'search' } }

export const IconLeft = { args: { icon: 'users', iconPosition: 'left' } }

export const Labeled = { args: { label: 'http://', placeholder: 'mysite.com' } }

export const LabelRight = {
  args: {
    label: { basic: true, content: '.com' },
    labelPosition: 'right',
    placeholder: 'Find domain',
  },
}

export const Action = { args: { action: 'Search' } }

export const Fluid = { args: { fluid: true, icon: 'search' } }
