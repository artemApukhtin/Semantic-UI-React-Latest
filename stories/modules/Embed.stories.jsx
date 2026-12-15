import { Embed } from 'semantic-ui-react'

export default {
  title: 'Modules/Embed',
  component: Embed,
  args: {
    id: 'O6Xo21L0ybE',
    source: 'youtube',
    placeholder: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
  },
  argTypes: {
    source: { control: 'select', options: ['youtube', 'vimeo'] },
    aspectRatio: { control: 'select', options: [undefined, '4:3', '16:9', '21:9'] },
  },
}

export const YouTube = {}

export const Vimeo = { args: { id: '125292332', source: 'vimeo' } }

export const Active = { args: { active: true } }

export const Icon = { args: { icon: 'arrow alternate circle right' } }

export const AspectRatio = { args: { aspectRatio: '4:3' } }

export const Autoplay = { args: { autoplay: false } }

export const CustomUrl = {
  args: { id: undefined, source: undefined, url: 'https://www.youtube.com/embed/O6Xo21L0ybE' },
}
