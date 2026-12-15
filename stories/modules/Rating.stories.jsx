import { Rating, RatingIcon } from 'semantic-ui-react'

export default {
  title: 'Modules/Rating',
  component: Rating,
  args: { maxRating: 5, defaultRating: 3 },
  argTypes: {
    icon: { control: 'select', options: [undefined, 'star', 'heart'] },
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'huge', 'massive'],
    },
  },
}

export const Default = {}

export const Star = { args: { icon: 'star' } }

export const Heart = { args: { icon: 'heart' } }

export const Clearable = { args: { clearable: true } }

export const Disabled = { args: { disabled: true } }

export const Large = { args: { size: 'large', icon: 'star' } }

export const Huge = { args: { size: 'huge', icon: 'star' } }

export const Icon = {
  render: () => (
    <div className='ui rating'>
      <RatingIcon selected />
      <RatingIcon selected />
      <RatingIcon active />
      <RatingIcon />
    </div>
  ),
}
