import { useState } from 'react'
import { Input, Menu, MenuHeader, MenuItem, MenuMenu } from 'semantic-ui-react'

export default {
  title: 'Collections/Menu',
  component: Menu,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'huge', 'massive'],
    },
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
  },
}

const Items = () => {
  const [active, setActive] = useState('home')

  return ['home', 'messages', 'friends'].map((name) => (
    <MenuItem
      key={name}
      name={name}
      active={active === name}
      onClick={(e, data) => setActive(data.name)}
    />
  ))
}

export const Default = {
  render: (args) => (
    <Menu {...args}>
      <Items />
    </Menu>
  ),
}

export const Secondary = { ...Default, args: { secondary: true } }

export const Pointing = { ...Default, args: { pointing: true } }

export const Tabular = { ...Default, args: { tabular: true } }

export const Text = { ...Default, args: { text: true } }

export const Pagination = { ...Default, args: { pagination: true } }

export const Vertical = { ...Default, args: { vertical: true } }

export const Fluid = { ...Default, args: { fluid: true, vertical: true } }

export const Inverted = { ...Default, args: { inverted: true } }

export const Colored = { ...Default, args: { color: 'blue', inverted: true } }

export const Compact = { ...Default, args: { compact: true } }

export const Borderless = { ...Default, args: { borderless: true } }

export const Attached = { ...Default, args: { attached: 'top' } }

export const WithHeaderAndSubmenu = {
  render: () => (
    <Menu>
      <MenuHeader>Brand</MenuHeader>
      <MenuItem name='features' />
      <MenuMenu position='right'>
        <MenuItem>
          <Input icon='search' placeholder='Search...' />
        </MenuItem>
        <MenuItem name='logout' />
      </MenuMenu>
    </Menu>
  ),
}

export const Icons = {
  render: () => (
    <Menu icon>
      <MenuItem name='gamepad' icon='gamepad' />
      <MenuItem name='video camera' icon='video camera' />
      <MenuItem name='video play' icon='video play' />
    </Menu>
  ),
}

export const FromItems = {
  render: () => <Menu items={['Editorials', 'Reviews', 'Upcoming Events']} />,
}
