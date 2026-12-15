import { useState } from 'react'
import {
  Button,
  Header,
  Icon,
  Menu,
  MenuItem,
  Segment,
  Sidebar,
  SidebarPushable,
  SidebarPusher,
} from 'semantic-ui-react'

export default {
  title: 'Modules/Sidebar',
  component: Sidebar,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    animation: {
      control: 'select',
      options: ['overlay', 'push', 'scale down', 'uncover', 'slide out', 'slide along'],
    },
    direction: { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
    width: { control: 'select', options: [undefined, 'very thin', 'thin', 'wide', 'very wide'] },
  },
}

const Example = ({ children, ...args }) => {
  const [visible, setVisible] = useState(false)

  return (
    <>
      <Button style={{ margin: 8 }} onClick={() => setVisible(!visible)}>
        Toggle sidebar
      </Button>
      <SidebarPushable as={Segment} style={{ height: 400, margin: 0 }}>
        <Sidebar
          as={Menu}
          icon='labeled'
          inverted
          vertical
          {...args}
          onHide={() => setVisible(false)}
          visible={visible}
          width='thin'
        >
          <MenuItem as='a'>
            <Icon name='home' />
            Home
          </MenuItem>
          <MenuItem as='a'>
            <Icon name='gamepad' />
            Games
          </MenuItem>
          <MenuItem as='a'>
            <Icon name='camera' />
            Channels
          </MenuItem>
        </Sidebar>
        <SidebarPusher>
          <Segment basic>
            <Header as='h3'>Application Content</Header>
            {children}
          </Segment>
        </SidebarPusher>
      </SidebarPushable>
    </>
  )
}

export const Overlay = { render: (args) => <Example {...args} />, args: { animation: 'overlay' } }

export const Push = { ...Overlay, args: { animation: 'push' } }

export const ScaleDown = { ...Overlay, args: { animation: 'scale down' } }

export const Uncover = { ...Overlay, args: { animation: 'uncover' } }

export const SlideAlong = { ...Overlay, args: { animation: 'slide along' } }

export const SlideOut = { ...Overlay, args: { animation: 'slide out' } }

export const Right = { ...Overlay, args: { animation: 'overlay', direction: 'right' } }
