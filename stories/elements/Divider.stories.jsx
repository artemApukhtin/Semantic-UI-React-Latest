import { Divider, Header, Icon } from 'semantic-ui-react'

export default {
  title: 'Elements/Divider',
  component: Divider,
}

export const Default = {}

export const Horizontal = {
  render: () => (
    <Divider horizontal>
      <Header as='h4'>
        <Icon name='tag' />
        Description
      </Header>
    </Divider>
  ),
}

export const Vertical = {
  render: () => (
    <div style={{ height: 60, position: 'relative' }}>
      <Divider vertical>Or</Divider>
    </div>
  ),
}

export const Clearing = { args: { clearing: true } }

export const Section = { args: { section: true } }

export const Hidden = { args: { hidden: true } }
