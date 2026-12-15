import { Button, ButtonContent, ButtonGroup, ButtonOr, Icon } from 'semantic-ui-react'

export default {
  title: 'Elements/Button',
  component: Button,
  args: { content: 'Click me' },
  argTypes: {
    color: {
      control: 'select',
      options: [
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
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'medium', 'large', 'big', 'huge', 'massive'],
    },
  },
}

export const Default = {}

export const Primary = { args: { primary: true } }

export const Secondary = { args: { secondary: true } }

export const Basic = { args: { basic: true } }

export const Inverted = {
  args: { inverted: true, color: 'red' },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const Loading = { args: { loading: true, primary: true } }

export const Disabled = { args: { disabled: true } }

export const Circular = { args: { circular: true, icon: 'settings' }, name: 'Circular icon' }

export const Labeled = {
  args: {
    content: 'Like',
    icon: 'heart',
    label: { basic: true, content: '2,048' },
    labelPosition: 'right',
  },
}

export const Animated = {
  render: () => (
    <Button animated>
      <ButtonContent visible>Next</ButtonContent>
      <ButtonContent hidden>
        <Icon name='arrow right' />
      </ButtonContent>
    </Button>
  ),
}

export const Group = {
  args: {
    color: 'yellow',
    size: 'tiny',
  },

  render: () => (
    <ButtonGroup>
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  ),
}

export const Conditional = {
  render: () => (
    <ButtonGroup>
      <Button>Cancel</Button>
      <ButtonOr />
      <Button positive>Save</Button>
    </ButtonGroup>
  ),
}
