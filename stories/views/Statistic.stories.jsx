import {
  Icon,
  Image,
  Statistic,
  StatisticGroup,
  StatisticLabel,
  StatisticValue,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Views/Statistic',
  component: Statistic,
  args: { value: '5,550', label: 'Downloads' },
  argTypes: {
    color: {
      control: 'select',
      options: [
        undefined,
        'red',
        'orange',
        'yellow',
        'olive',
        'green',
        'teal',
        'blue',
        'violet',
        'purple',
        'pink',
        'brown',
        'grey',
        'black',
      ],
    },
    size: { control: 'select', options: [undefined, 'mini', 'tiny', 'small', 'large', 'huge'] },
    floated: { control: 'select', options: [undefined, 'left', 'right'] },
  },
}

export const Default = {}

export const Colored = { args: { color: 'teal' } }

export const Horizontal = { args: { horizontal: true } }

export const Inverted = {
  args: { inverted: true, color: 'green' },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const Text = {
  render: () => (
    <Statistic>
      <StatisticValue text>
        Three
        <br />
        Thousand
      </StatisticValue>
      <StatisticLabel>Signups</StatisticLabel>
    </Statistic>
  ),
}

export const WithIcon = {
  render: () => (
    <Statistic>
      <StatisticValue>
        <Icon name='plane' />5
      </StatisticValue>
      <StatisticLabel>Flights</StatisticLabel>
    </Statistic>
  ),
}

export const WithImage = {
  render: () => (
    <Statistic>
      <StatisticValue>
        <Image inline circular src={imageSrc} /> 42
      </StatisticValue>
      <StatisticLabel>Team Members</StatisticLabel>
    </Statistic>
  ),
}

export const Group = {
  render: () => (
    <StatisticGroup>
      <Statistic value='22' label='Saves' />
      <Statistic value='31,200' label='Views' />
      <Statistic value='22' label='Members' />
    </StatisticGroup>
  ),
}

export const GroupFromItems = {
  render: () => (
    <StatisticGroup
      widths='three'
      items={[
        { key: 'faves', label: 'Faves', value: '22' },
        { key: 'views', label: 'Views', value: '31,200' },
        { key: 'members', label: 'Members', value: '22' },
      ]}
    />
  ),
}

export const GroupSize = {
  render: () => (
    <StatisticGroup size='mini'>
      <Statistic value='22' label='Saves' />
      <Statistic value='31,200' label='Views' />
    </StatisticGroup>
  ),
}
