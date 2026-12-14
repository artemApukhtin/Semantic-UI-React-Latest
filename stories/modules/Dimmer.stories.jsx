import { useState } from 'react'
import {
  Button,
  Dimmer,
  DimmerDimmable,
  DimmerInner,
  Header,
  Icon,
  Segment,
} from 'semantic-ui-react'

export default {
  title: 'Modules/Dimmer',
  component: Dimmer,
}

export const Default = {
  render: () => {
    const [active, setActive] = useState(false)

    return (
      <>
        <DimmerDimmable as={Segment} blurring dimmed={active}>
          <Dimmer active={active} onClickOutside={() => setActive(false)}>
            <Header as='h2' inverted>
              Title
            </Header>
          </Dimmer>
          <p>Some content that will be dimmed.</p>
        </DimmerDimmable>
        <Button.Group>
          <Button icon onClick={() => setActive(true)}>
            <Icon name='plus' />
          </Button>
          <Button icon onClick={() => setActive(false)}>
            <Icon name='minus' />
          </Button>
        </Button.Group>
      </>
    )
  },
}

export const Inline = {
  render: () => (
    <Segment style={{ height: 150 }}>
      <Dimmer active>Dimmed</Dimmer>
    </Segment>
  ),
}

export const Inverted = {
  render: () => (
    <Segment style={{ height: 150 }}>
      <Dimmer active inverted>
        Inverted
      </Dimmer>
    </Segment>
  ),
}

export const Page = {
  render: () => {
    const [active, setActive] = useState(false)

    return (
      <>
        <Button onClick={() => setActive(true)}>Show page dimmer</Button>
        <Dimmer active={active} page onClick={() => setActive(false)}>
          <Header as='h2' icon inverted>
            <Icon name='heart' />
            Click anywhere to close
          </Header>
        </Dimmer>
      </>
    )
  },
}

export const InnerOnly = {
  render: () => (
    <Segment style={{ height: 150, position: 'relative' }}>
      <DimmerInner active>Inner dimmer content</DimmerInner>
    </Segment>
  ),
}
