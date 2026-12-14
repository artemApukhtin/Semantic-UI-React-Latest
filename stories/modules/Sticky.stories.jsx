import { useRef } from 'react'
import { Rail, Segment, Sticky } from 'semantic-ui-react'

export default {
  title: 'Modules/Sticky',
  component: Sticky,
  parameters: { layout: 'padded' },
}

const Lorem = () => (
  <>
    {Array.from({ length: 12 }, (_, i) => (
      <p key={i}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua.
      </p>
    ))}
  </>
)

export const Default = {
  render: () => {
    const contextRef = useRef()

    return (
      <div ref={contextRef}>
        <Lorem />
        <Rail position='right'>
          <Sticky context={contextRef} offset={20}>
            <Segment>Sticky content</Segment>
          </Sticky>
        </Rail>
      </div>
    )
  },
}

export const Bottom = {
  render: () => {
    const contextRef = useRef()

    return (
      <div ref={contextRef}>
        <Lorem />
        <Sticky context={contextRef} pushing bottomOffset={20}>
          <Segment>Pushing sticky</Segment>
        </Sticky>
      </div>
    )
  },
}

export const Inactive = {
  render: () => (
    <Sticky active={false}>
      <Segment>Sticky is inactive</Segment>
    </Sticky>
  ),
}
