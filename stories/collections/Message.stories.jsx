import {
  Icon,
  Message,
  MessageContent,
  MessageHeader,
  MessageItem,
  MessageList,
} from 'semantic-ui-react'

export default {
  title: 'Collections/Message',
  component: Message,
  args: {
    header: 'Changes in Service',
    content: 'We updated our privacy policy here to better service our customers.',
  },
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

export const Info = { args: { info: true } }

export const Success = { args: { success: true } }

export const Warning = { args: { warning: true } }

export const Error = { args: { error: true } }

export const Negative = { args: { negative: true } }

export const Positive = { args: { positive: true } }

export const Floating = { args: { floating: true } }

export const Compact = { args: { compact: true } }

export const Hidden = { args: { hidden: true } }

export const Visible = { args: { visible: true } }

export const WithIcon = {
  render: () => (
    <Message icon>
      <Icon name='circle notched' loading />
      <MessageContent>
        <MessageHeader>Just one second</MessageHeader>
        We are fetching that content for you.
      </MessageContent>
    </Message>
  ),
}

export const Dismissible = {
  args: { onDismiss: () => {} },
}

export const WithList = {
  render: () => (
    <Message>
      <MessageHeader>New Site Features</MessageHeader>
      <MessageList>
        <MessageItem>You can now have cover images on blog pages</MessageItem>
        <MessageItem>Drafts will now auto-save while writing</MessageItem>
      </MessageList>
    </Message>
  ),
}

export const ListFromShorthand = {
  args: {
    list: [
      'You can now have cover images on blog pages',
      'Drafts will now auto-save while writing',
    ],
  },
}
