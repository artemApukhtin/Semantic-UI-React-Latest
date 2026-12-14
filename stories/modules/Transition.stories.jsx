import { useState } from 'react'
import { Button, Image, List, ListItem, Transition, TransitionGroup } from 'semantic-ui-react'

import { imageSrc } from '../assets'

const animations = [
  'browse',
  'browse right',
  'drop',
  'fade',
  'fade up',
  'fade down',
  'fade left',
  'fade right',
  'fly up',
  'fly down',
  'fly left',
  'fly right',
  'horizontal flip',
  'vertical flip',
  'scale',
  'slide up',
  'slide down',
  'slide left',
  'slide right',
  'swing up',
  'swing down',
  'swing left',
  'swing right',
  'zoom',
  'jiggle',
  'flash',
  'shake',
  'pulse',
  'tada',
  'bounce',
  'glow',
]

export default {
  title: 'Modules/Transition',
  component: Transition,
  args: { animation: 'scale', duration: 500 },
  argTypes: {
    animation: { control: 'select', options: animations },
    duration: { control: { type: 'range', min: 100, max: 2000, step: 100 } },
  },
}

export const Default = {
  render: (args) => {
    const [visible, setVisible] = useState(true)

    return (
      <>
        <Button onClick={() => setVisible(!visible)}>Toggle</Button>
        <Transition {...args} visible={visible}>
          <Image size='small' src={imageSrc} />
        </Transition>
      </>
    )
  },
}

export const Fade = { ...Default, args: { animation: 'fade' } }

export const Drop = { ...Default, args: { animation: 'drop' } }

export const Jiggle = {
  render: (args) => {
    const [visible, setVisible] = useState(true)

    return (
      <>
        <Button onClick={() => setVisible(!visible)}>Shake</Button>
        <Transition {...args} visible={visible}>
          <Image size='small' src={imageSrc} />
        </Transition>
      </>
    )
  },
  args: { animation: 'jiggle' },
}

export const TransitionOnMount = {
  render: (args) => (
    <Transition {...args} transitionOnMount>
      <Image size='small' src={imageSrc} />
    </Transition>
  ),
  args: { animation: 'fly down', duration: 1000 },
}

export const UnmountOnHide = {
  render: (args) => {
    const [visible, setVisible] = useState(true)

    return (
      <>
        <Button onClick={() => setVisible(!visible)}>Toggle</Button>
        <Transition {...args} visible={visible} unmountOnHide>
          <Image size='small' src={imageSrc} />
        </Transition>
      </>
    )
  },
}

export const Group = {
  render: (args) => {
    const [items, setItems] = useState(['Apples', 'Pears', 'Oranges'])

    return (
      <>
        <Button onClick={() => setItems([...items, `Item ${items.length + 1}`])}>Add</Button>
        <Button onClick={() => setItems(items.slice(0, -1))}>Remove</Button>
        <TransitionGroup as={List} animation={args.animation} duration={args.duration} divided>
          {items.map((item) => (
            <ListItem key={item}>{item}</ListItem>
          ))}
        </TransitionGroup>
      </>
    )
  },
}
