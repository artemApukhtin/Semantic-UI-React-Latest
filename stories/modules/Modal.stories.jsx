import { useState } from 'react'
import {
  Button,
  Header,
  Icon,
  Modal,
  ModalActions,
  ModalContent,
  ModalDescription,
  ModalHeader,
} from 'semantic-ui-react'

export default {
  title: 'Modules/Modal',
  component: Modal,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'fullscreen'],
    },
    dimmer: { control: 'select', options: [undefined, true, 'blurring', 'inverted'] },
  },
}

const Example = (props) => {
  const [open, setOpen] = useState(false)

  return (
    <Modal
      {...props}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      trigger={<Button>Show Modal</Button>}
    >
      <ModalHeader>Select a Photo</ModalHeader>
      <ModalContent>
        <ModalDescription>
          <Header>Default Profile Image</Header>
          <p>We've found the following gravatar image associated with your e-mail address.</p>
        </ModalDescription>
      </ModalContent>
      <ModalActions>
        <Button color='black' onClick={() => setOpen(false)}>
          Nope
        </Button>
        <Button positive onClick={() => setOpen(false)}>
          Yep
        </Button>
      </ModalActions>
    </Modal>
  )
}

export const Default = { render: (args) => <Example {...args} /> }

export const Mini = { ...Default, args: { size: 'mini' } }

export const Large = { ...Default, args: { size: 'large' } }

export const Blurring = { ...Default, args: { dimmer: 'blurring' } }

export const InvertedDimmer = { ...Default, args: { dimmer: 'inverted' } }

export const Basic = {
  render: () => {
    const [open, setOpen] = useState(false)

    return (
      <Modal
        basic
        size='small'
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        trigger={<Button>Basic Modal</Button>}
      >
        <Header icon>
          <Icon name='archive' />
          Archive Old Messages
        </Header>
        <ModalContent>
          <p>Your inbox is getting full, would you like us to enable automatic archiving?</p>
        </ModalContent>
        <ModalActions>
          <Button basic color='red' inverted onClick={() => setOpen(false)}>
            <Icon name='remove' /> No
          </Button>
          <Button color='green' inverted onClick={() => setOpen(false)}>
            <Icon name='checkmark' /> Yes
          </Button>
        </ModalActions>
      </Modal>
    )
  },
}

export const CloseIcon = { ...Default, args: { closeIcon: true } }
