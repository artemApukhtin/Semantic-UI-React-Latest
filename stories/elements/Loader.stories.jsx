import { Dimmer, Loader, Segment } from 'semantic-ui-react'

export default {
  title: 'Elements/Loader',
  component: Loader,
  args: { active: true, inline: 'centered' },
  argTypes: {
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'medium', 'large', 'big', 'huge', 'massive'],
    },
  },
}

export const Default = {}

export const WithText = { args: { content: 'Loading' } }

export const Indeterminate = { args: { indeterminate: true, content: 'Preparing Files' } }

export const Inline = { args: { inline: true } }

export const Sizes = {
  render: () => (
    <>
      {['mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'].map((size) => (
        <div key={size} style={{ height: 80, position: 'relative' }}>
          <Loader active size={size}>
            {size}
          </Loader>
        </div>
      ))}
    </>
  ),
}

export const InDimmer = {
  render: () => (
    <Segment style={{ height: 150 }}>
      <Dimmer active>
        <Loader>Loading</Loader>
      </Dimmer>
    </Segment>
  ),
}
