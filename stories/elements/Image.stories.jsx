import { Image, ImageGroup } from 'semantic-ui-react'

import { imageSrc as src } from '../assets'

export default {
  title: 'Elements/Image',
  component: Image,
  args: { src, size: 'small' },
  argTypes: {
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'medium', 'large', 'big', 'huge', 'massive'],
    },
    floated: { control: 'select', options: [undefined, 'left', 'right'] },
    verticalAlign: { control: 'select', options: [undefined, 'top', 'middle', 'bottom'] },
  },
}

export const Default = {}

export const Avatar = { args: { avatar: true, size: undefined } }

export const Bordered = { args: { bordered: true } }

export const Circular = { args: { circular: true } }

export const Rounded = { args: { rounded: true } }

export const Centered = { args: { centered: true } }

export const Disabled = { args: { disabled: true } }

export const Spaced = { args: { spaced: true } }

export const Hidden = { args: { hidden: true } }

export const Link = { args: { href: '#' } }

export const WithLabel = {
  args: { label: { as: 'a', corner: 'left', icon: 'heart' }, wrapped: true },
}

export const Group = {
  render: () => (
    <ImageGroup size='tiny'>
      <Image src={src} />
      <Image src={src} />
      <Image src={src} />
      <Image src={src} />
    </ImageGroup>
  ),
}
