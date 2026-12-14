import { Icon, IconGroup } from 'semantic-ui-react'

export default {
  title: 'Elements/Icon',
  component: Icon,
  args: { name: 'users' },
  argTypes: {
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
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
    flipped: { control: 'select', options: [undefined, 'horizontally', 'vertically'] },
    rotated: { control: 'select', options: [undefined, 'clockwise', 'counterclockwise'] },
  },
}

export const Default = {}

export const Colored = { args: { color: 'red' } }

export const Large = { args: { size: 'large' } }

export const Disabled = { args: { disabled: true } }

export const Loading = { args: { name: 'spinner', loading: true } }

export const Bordered = { args: { bordered: true } }

export const Circular = { args: { circular: true } }

export const Inverted = {
  args: { inverted: true, circular: true, color: 'teal' },
}

export const Flipped = { args: { name: 'cloud', flipped: 'horizontally' } }

export const Rotated = { args: { name: 'cloud', rotated: 'clockwise' } }

export const Group = {
  render: () => (
    <IconGroup size='huge'>
      <Icon size='big' name='circle outline' />
      <Icon name='user' />
    </IconGroup>
  ),
}

export const CornerGroup = {
  render: () => (
    <IconGroup size='huge'>
      <Icon name='puzzle' />
      <Icon corner name='add' />
    </IconGroup>
  ),
}
