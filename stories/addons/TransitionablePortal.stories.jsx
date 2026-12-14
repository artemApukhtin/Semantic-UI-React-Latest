import { useState } from 'react'
import { Button, Header, Segment, TransitionablePortal } from 'semantic-ui-react'

export default {
  title: 'Addons/TransitionablePortal',
  component: TransitionablePortal,
  args: { transition: { animation: 'scale', duration: 500 } },
}

export const Default = {
  render: (args) => {
    const [open, setOpen] = useState(false)

    return (
      <>
        <Button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'} portal</Button>
        <TransitionablePortal {...args} open={open} onClose={() => setOpen(false)}>
          <Segment style={{ left: '40%', position: 'fixed', top: '50%', zIndex: 1000 }}>
            <Header>Transitionable portal</Header>
            <p>Animated with Transition.</p>
          </Segment>
        </TransitionablePortal>
      </>
    )
  },
}

export const FadeUp = { ...Default, args: { transition: { animation: 'fade up', duration: 800 } } }

export const FlyDown = {
  ...Default,
  args: { transition: { animation: 'fly down', duration: 800 } },
}
