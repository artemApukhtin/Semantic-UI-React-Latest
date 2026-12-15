import {
  Button,
  Icon,
  Item,
  ItemContent,
  ItemDescription,
  ItemExtra,
  ItemGroup,
  ItemHeader,
  ItemImage,
  ItemMeta,
  Label,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Views/Item',
  component: Item,
}

export const Default = {
  render: () => (
    <ItemGroup>
      <Item>
        <ItemImage size='tiny' src={imageSrc} />
        <ItemContent>
          <ItemHeader as='a'>Header</ItemHeader>
          <ItemMeta>Description</ItemMeta>
          <ItemDescription>A short description of the item.</ItemDescription>
          <ItemExtra>Additional Details</ItemExtra>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

export const Divided = {
  render: () => (
    <ItemGroup divided>
      <Item image={imageSrc} header='Cute Dog' meta='$1200' description='A very cute dog.' />
      <Item image={imageSrc} header='Cute Cat' meta='$1500' description='A very cute cat.' />
    </ItemGroup>
  ),
}

export const Relaxed = {
  render: () => (
    <ItemGroup relaxed>
      <Item image={imageSrc} header='Item 1' description='Relaxed item' />
      <Item image={imageSrc} header='Item 2' description='Relaxed item' />
    </ItemGroup>
  ),
}

export const Unstackable = {
  render: () => (
    <ItemGroup unstackable>
      <Item image={imageSrc} header='Item 1' description='Unstackable item' />
    </ItemGroup>
  ),
}

export const Link = {
  render: () => (
    <ItemGroup link>
      <Item image={imageSrc} header='Linked item' description='Hover me' />
    </ItemGroup>
  ),
}

export const WithExtra = {
  render: () => (
    <ItemGroup divided>
      <Item>
        <ItemImage src={imageSrc} />
        <ItemContent>
          <ItemHeader as='a'>12 Years a Slave</ItemHeader>
          <ItemMeta>
            <span>Cinema</span>
          </ItemMeta>
          <ItemDescription>Lorem ipsum dolor sit amet.</ItemDescription>
          <ItemExtra>
            <Button primary floated='right'>
              Buy tickets
              <Icon name='right chevron' />
            </Button>
            <Label>Limited</Label>
          </ItemExtra>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

export const VerticalAlignment = {
  render: () => (
    <Item>
      <ItemImage size='tiny' src={imageSrc} />
      <ItemContent verticalAlign='middle'>Middle aligned content</ItemContent>
    </Item>
  ),
}
