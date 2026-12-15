import { Header, HeaderContent, HeaderSubheader, Icon } from 'semantic-ui-react'

export default {
  title: 'Elements/Header',
  component: Header,
  args: { content: 'Header' },
  argTypes: {
    as: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'div'] },
    size: { control: 'select', options: ['tiny', 'small', 'medium', 'large', 'huge'] },
  },
}

export const Default = { args: { as: 'h2' } }

export const WithSubheader = {
  args: { as: 'h2', content: 'Account Settings', subheader: 'Manage your preferences' },
}

export const WithIcon = {
  render: () => (
    <Header as='h2' icon>
      <Icon name='settings' />
      Account Settings
      <HeaderSubheader>Manage your account settings and set email preferences.</HeaderSubheader>
    </Header>
  ),
}

export const IconInline = {
  render: () => (
    <Header as='h2'>
      <Icon name='plug' />
      <HeaderContent>Uptime Guarantee</HeaderContent>
    </Header>
  ),
}

export const Dividing = { args: { as: 'h3', dividing: true } }

export const Block = { args: { as: 'h3', block: true } }

export const Attached = {
  render: () => (
    <>
      <Header as='h4' attached='top'>
        Top attached
      </Header>
      <div className='ui attached segment'>Content</div>
    </>
  ),
}

export const Colored = { args: { as: 'h3', color: 'teal' } }

export const Disabled = { args: { as: 'h3', disabled: true } }

export const Sizes = {
  render: () => (
    <>
      {['tiny', 'small', 'medium', 'large', 'huge'].map((size) => (
        <Header key={size} size={size}>
          {size}
        </Header>
      ))}
    </>
  ),
}
