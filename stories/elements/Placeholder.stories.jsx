import {
  Placeholder,
  PlaceholderHeader,
  PlaceholderImage,
  PlaceholderLine,
  PlaceholderParagraph,
} from 'semantic-ui-react'

export default {
  title: 'Elements/Placeholder',
  component: Placeholder,
  argTypes: {
    fluid: { control: 'boolean' },
    inverted: { control: 'boolean' },
  },
}

export const Default = {
  render: (args) => (
    <Placeholder style={{ maxWidth: 300 }} {...args}>
      <PlaceholderHeader image>
        <PlaceholderLine />
        <PlaceholderLine />
      </PlaceholderHeader>
      <PlaceholderParagraph>
        <PlaceholderLine />
        <PlaceholderLine />
        <PlaceholderLine />
      </PlaceholderParagraph>
    </Placeholder>
  ),
}

export const Fluid = { ...Default, args: { fluid: true } }

export const Image = {
  render: () => (
    <Placeholder style={{ height: 150, width: 150 }}>
      <PlaceholderImage />
    </Placeholder>
  ),
}

export const SquareImage = {
  render: () => (
    <Placeholder style={{ width: 150 }}>
      <PlaceholderImage square />
    </Placeholder>
  ),
}

export const RectangularImage = {
  render: () => (
    <Placeholder style={{ width: 150 }}>
      <PlaceholderImage rectangular />
    </Placeholder>
  ),
}

export const LineLengths = {
  render: () => (
    <Placeholder>
      <PlaceholderParagraph>
        <PlaceholderLine length='full' />
        <PlaceholderLine length='very long' />
        <PlaceholderLine length='long' />
        <PlaceholderLine length='medium' />
        <PlaceholderLine length='short' />
        <PlaceholderLine length='very short' />
      </PlaceholderParagraph>
    </Placeholder>
  ),
}
