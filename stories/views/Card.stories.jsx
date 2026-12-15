import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardGroup,
  CardHeader,
  CardMeta,
  Icon,
  Image,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Views/Card',
  component: Card,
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
    floated: { control: 'select', options: [undefined, 'left', 'right'] },
  },
}

export const Default = {
  render: (args) => (
    <Card {...args}>
      <Image src={imageSrc} wrapped ui={false} />
      <CardContent>
        <CardHeader>Matthew</CardHeader>
        <CardMeta>Joined in 2015</CardMeta>
        <CardDescription>Matthew is a musician living in Nashville.</CardDescription>
      </CardContent>
      <CardContent extra>
        <Icon name='user' />
        22 Friends
      </CardContent>
    </Card>
  ),
}

export const Fluid = { ...Default, args: { fluid: true } }

export const Raised = { ...Default, args: { raised: true } }

export const Centered = { ...Default, args: { centered: true } }

export const Colored = { ...Default, args: { color: 'blue' } }

export const Link = { ...Default, args: { link: true, href: '#' } }

export const FromShorthand = {
  render: () => (
    <Card
      image={imageSrc}
      header='Elliot Baker'
      meta='Friend'
      description='Elliot is a sound engineer living in Nashville.'
      extra='22 Friends'
    />
  ),
}

export const Group = {
  render: () => (
    <CardGroup>
      <Card
        header='Elliot Fu'
        meta='Friend'
        description='Elliot Fu is a film-maker from New York.'
      />
      <Card header='Veronika Ossi' meta='Friend' description='Veronika lives in Los Angeles.' />
      <Card
        header='Jenny Hess'
        meta='Friend'
        description='Jenny is a student studying Media Design.'
      />
    </CardGroup>
  ),
}

export const GroupItemsPerRow = {
  render: () => (
    <CardGroup itemsPerRow={2}>
      <Card header='Card 1' />
      <Card header='Card 2' />
      <Card header='Card 3' />
      <Card header='Card 4' />
    </CardGroup>
  ),
}

export const WithButtons = {
  render: () => (
    <Card>
      <CardContent>
        <CardHeader>Steve Sanders</CardHeader>
        <CardMeta>Friends of Elliot</CardMeta>
        <CardDescription>Steve wants to add you to the group.</CardDescription>
      </CardContent>
      <CardContent extra>
        <div className='ui two buttons'>
          <Button basic color='green'>
            Approve
          </Button>
          <Button basic color='red'>
            Decline
          </Button>
        </div>
      </CardContent>
    </Card>
  ),
}
