import { Icon, Label, LabelDetail, LabelGroup } from 'semantic-ui-react'

export default {
  title: 'Elements/Label',
  component: Label,
  args: { content: 'Label' },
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
    pointing: { control: 'select', options: [undefined, true, 'above', 'below', 'left', 'right'] },
    ribbon: { control: 'select', options: [undefined, true, 'right'] },
    attached: {
      control: 'select',
      options: [undefined, 'top', 'bottom', 'top left', 'top right', 'bottom left', 'bottom right'],
    },
  },
}

export const Default = {}

export const Colored = { args: { color: 'blue' } }

export const Basic = { args: { basic: true, color: 'blue' } }

export const Tag = { args: { tag: true, content: '$10.00' } }

export const Circular = { args: { circular: true, color: 'red', content: 2 } }

export const Horizontal = { args: { horizontal: true } }

export const Floating = { args: { floating: true, color: 'red', content: '22' } }

export const Pointing = { args: { pointing: true, color: 'red', content: 'Please enter a value' } }

export const Ribbon = {
  render: () => (
    <div className='ui segment' style={{ paddingTop: 30 }}>
      <Label as='a' color='red' ribbon>
        Overview
      </Label>
      <p>Content</p>
    </div>
  ),
}

export const WithIcon = { args: { icon: 'mail', content: 'Mail' } }

export const WithImage = {
  args: {
    image: {
      avatar: true,
      spaced: 'right',
      src: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
    },
    content: 'Elliot',
  },
}

export const Removable = { args: { content: 'Removable', onRemove: () => {} } }

export const Detail = {
  render: () => (
    <Label>
      <Icon name='mail' /> 23
      <LabelDetail>View Mail</LabelDetail>
    </Label>
  ),
}

export const Group = {
  render: () => (
    <LabelGroup color='blue'>
      <Label as='a'>Fun</Label>
      <Label as='a'>Happy</Label>
      <Label as='a'>Smart</Label>
      <Label as='a'>Insane</Label>
    </LabelGroup>
  ),
}
