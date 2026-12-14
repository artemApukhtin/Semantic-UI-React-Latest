import { Segment, SegmentGroup, SegmentInline } from 'semantic-ui-react'

export default {
  title: 'Elements/Segment',
  component: Segment,
  args: { children: 'Segment content' },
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
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
    attached: { control: 'select', options: [undefined, true, 'top', 'bottom'] },
  },
}

export const Default = {}

export const Raised = { args: { raised: true } }

export const Stacked = { args: { stacked: true } }

export const Piled = { args: { piled: true } }

export const Vertical = { args: { vertical: true } }

export const Secondary = { args: { secondary: true } }

export const Tertiary = { args: { tertiary: true } }

export const Circular = { args: { circular: true, children: 'Circular' } }

export const Inverted = { args: { inverted: true } }

export const Colored = { args: { color: 'teal' } }

export const Loading = { args: { loading: true } }

export const Disabled = { args: { disabled: true } }

export const Compact = { args: { compact: true } }

export const Basic = { args: { basic: true } }

export const Placeholder = { args: { placeholder: true, children: 'Placeholder' } }

export const Group = {
  render: () => (
    <SegmentGroup>
      <Segment>Top</Segment>
      <Segment>Middle</Segment>
      <Segment>Bottom</Segment>
    </SegmentGroup>
  ),
}

export const HorizontalGroup = {
  render: () => (
    <SegmentGroup horizontal>
      <Segment>Left</Segment>
      <Segment>Middle</Segment>
      <Segment>Right</Segment>
    </SegmentGroup>
  ),
}

export const Inline = {
  render: () => (
    <Segment>
      <SegmentInline>Inline segment content</SegmentInline>
    </Segment>
  ),
}
