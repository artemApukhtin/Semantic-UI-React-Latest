import {
  Icon,
  Image,
  List,
  ListContent,
  ListDescription,
  ListHeader,
  ListIcon,
  ListItem,
  ListList,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Elements/List',
  component: List,
  argTypes: {
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
    verticalAlign: { control: 'select', options: [undefined, 'top', 'middle', 'bottom'] },
  },
}

export const Default = {
  render: (args) => (
    <List {...args}>
      <ListItem>Apples</ListItem>
      <ListItem>Pears</ListItem>
      <ListItem>Oranges</ListItem>
    </List>
  ),
}

export const Bulleted = { ...Default, args: { bulleted: true } }

export const Ordered = { ...Default, args: { ordered: true } }

export const Horizontal = { ...Default, args: { horizontal: true } }

export const Divided = { ...Default, args: { divided: true, relaxed: true } }

export const Celled = { ...Default, args: { celled: true } }

export const Animated = { ...Default, args: { animated: true } }

export const Inverted = {
  ...Default,
  args: { inverted: true },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const Link = {
  render: () => (
    <List link>
      <ListItem active as='a'>
        Home
      </ListItem>
      <ListItem as='a'>About</ListItem>
      <ListItem as='a'>Jobs</ListItem>
    </List>
  ),
}

export const WithIcons = {
  render: () => (
    <List>
      <ListItem>
        <ListIcon name='users' />
        <ListContent>Semantic UI</ListContent>
      </ListItem>
      <ListItem>
        <ListIcon name='marker' />
        <ListContent>New York, NY</ListContent>
      </ListItem>
      <ListItem
        icon='mail'
        content={<a href='mailto:jack@semantic-ui.com'>jack@semantic-ui.com</a>}
      />
    </List>
  ),
}

export const WithHeaders = {
  render: () => (
    <List>
      <ListItem>
        <ListHeader>New York City</ListHeader>
        <ListDescription>A lovely city</ListDescription>
      </ListItem>
      <ListItem>
        <ListHeader>Chicago</ListHeader>
        <ListDescription>Also quite a lovely city</ListDescription>
      </ListItem>
    </List>
  ),
}

export const WithImages = {
  render: () => (
    <List divided verticalAlign='middle'>
      <ListItem>
        <Image avatar src={imageSrc} />
        <ListContent>
          <ListHeader as='a'>Helen</ListHeader>
        </ListContent>
      </ListItem>
      <ListItem>
        <Image avatar src={imageSrc} />
        <ListContent>
          <ListHeader as='a'>Christian</ListHeader>
        </ListContent>
      </ListItem>
    </List>
  ),
}

export const Nested = {
  render: () => (
    <List>
      <ListItem>
        <Icon name='folder' />
        <ListContent>
          <ListHeader>src</ListHeader>
          <ListDescription>Source files for project</ListDescription>
          <ListList>
            <ListItem>
              <Icon name='folder' />
              <ListContent>
                <ListHeader>site</ListHeader>
                <ListDescription>Your site's theme</ListDescription>
              </ListContent>
            </ListItem>
          </ListList>
        </ListContent>
      </ListItem>
    </List>
  ),
}
