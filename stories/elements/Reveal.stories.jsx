import { Image, Reveal, RevealContent } from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Elements/Reveal',
  component: Reveal,
  args: { animated: 'fade' },
  argTypes: {
    animated: {
      control: 'select',
      options: [
        'fade',
        'small fade',
        'move',
        'move right',
        'move up',
        'move down',
        'rotate',
        'rotate left',
      ],
    },
  },
  render: (args) => (
    <Reveal {...args}>
      <RevealContent visible>
        <Image size='small' src={imageSrc} />
      </RevealContent>
      <RevealContent hidden>
        <Image size='small' src={imageSrc} style={{ filter: 'invert(1)' }} />
      </RevealContent>
    </Reveal>
  ),
}

export const Fade = {}

export const Move = { args: { animated: 'move' } }

export const Rotate = { args: { animated: 'rotate' } }

export const Instant = { args: { instant: true } }

export const Active = { args: { active: true } }

export const Disabled = { args: { disabled: true } }
