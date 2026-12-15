import { Advertisement } from 'semantic-ui-react'

export default {
  title: 'Views/Advertisement',
  component: Advertisement,
  args: { unit: 'medium rectangle', test: 'Medium Rectangle' },
  argTypes: {
    unit: {
      control: 'select',
      options: [
        'medium rectangle',
        'large rectangle',
        'vertical rectangle',
        'small rectangle',
        'mobile banner',
        'banner',
        'vertical banner',
        'top banner',
        'half banner',
        'button',
        'square button',
        'small button',
        'skyscraper',
        'wide skyscraper',
        'leaderboard',
        'large leaderboard',
        'mobile leaderboard',
        'billboard',
        'panorama',
        'netboard',
        'half page',
        'square',
        'small square',
      ],
    },
  },
}

export const Default = {}

export const Leaderboard = { args: { unit: 'leaderboard', test: 'Leaderboard' } }

export const Banner = { args: { unit: 'banner', test: 'Banner' } }

export const Skyscraper = { args: { unit: 'wide skyscraper', test: 'Wide Skyscraper' } }

export const Centered = { args: { centered: true } }

export const WithImage = {
  render: () => (
    <Advertisement unit='square button' test={undefined}>
      <div style={{ background: '#e0e1e2', height: '100%' }} />
    </Advertisement>
  ),
}
