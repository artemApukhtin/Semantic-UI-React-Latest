import { useState } from 'react'
import { Button, Header, Portal, PortalInner, Segment } from 'semantic-ui-react'

export default {
  title: 'Addons/Portal',
  component: Portal,
}

export const Default = {
  render: () => (
    <Portal closeOnTriggerClick openOnTriggerClick trigger={<Button content='Open portal' />}>
      <Segment style={{ left: '40%', position: 'fixed', top: '50%', zIndex: 1000 }}>
        <Header>This is a portal</Header>
        <p>Click the trigger again to close it.</p>
      </Segment>
    </Portal>
  ),
}

export const Controlled = {
  render: () => {
    const [open, setOpen] = useState(false)

    return (
      <>
        <Button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'} portal</Button>
        <Portal open={open} onClose={() => setOpen(false)}>
          <Segment style={{ left: '40%', position: 'fixed', top: '50%', zIndex: 1000 }}>
            <Header>Controlled portal</Header>
            <p>Click outside or press Escape to close.</p>
          </Segment>
        </Portal>
      </>
    )
  },
}

export const OnHover = {
  render: () => (
    <Portal
      openOnTriggerMouseEnter
      closeOnTriggerMouseLeave
      mouseLeaveDelay={300}
      trigger={<Button content='Hover me' />}
    >
      <Segment style={{ left: '40%', position: 'fixed', top: '50%', zIndex: 1000 }}>
        Opened on hover
      </Segment>
    </Portal>
  ),
}

export const Inner = {
  render: () => (
    <PortalInner>
      <Segment style={{ left: '40%', position: 'fixed', top: '50%', zIndex: 1000 }}>
        Rendered by PortalInner into document.body
      </Segment>
    </PortalInner>
  ),
}
