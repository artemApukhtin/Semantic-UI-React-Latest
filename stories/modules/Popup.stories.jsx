import { Button, Popup, PopupContent, PopupHeader } from 'semantic-ui-react'

export default {
  title: 'Modules/Popup',
  component: Popup,
  args: { content: 'Add users to your feed', trigger: <Button icon='add' /> },
  argTypes: {
    position: {
      control: 'select',
      options: [
        'top left',
        'top right',
        'bottom right',
        'bottom left',
        'right center',
        'left center',
        'top center',
        'bottom center',
      ],
    },
    size: { control: 'select', options: [undefined, 'mini', 'tiny', 'small', 'large', 'huge'] },
    on: { control: 'select', options: ['hover', 'click', 'focus'] },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: 80 }}>
        <Story />
      </div>
    ),
  ],
}

export const Default = {}

export const Click = { args: { on: 'click' } }

export const Focus = { args: { on: 'focus', trigger: <input placeholder='Focus me' /> } }

export const Header = { args: { header: 'Add users', content: 'You can add users to your feed' } }

export const Positioned = { args: { position: 'bottom center' } }

export const Inverted = { args: { inverted: true } }

export const Basic = { args: { basic: true } }

export const Wide = {
  args: { wide: 'very', content: 'This is a very wide popup with a lot of content.' },
}

export const Flowing = { args: { flowing: true, hoverable: true } }

export const Pinned = { args: { pinned: true } }

export const Open = { args: { open: true } }

export const Composed = {
  render: () => (
    <Popup trigger={<Button content='Composed' />} on='click'>
      <PopupHeader>User Rating</PopupHeader>
      <PopupContent>Users are rated on a scale of 1 to 5.</PopupContent>
    </Popup>
  ),
}
