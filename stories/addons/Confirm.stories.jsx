import { useState } from 'react'
import { Button, Confirm } from 'semantic-ui-react'

export default {
  title: 'Addons/Confirm',
  component: Confirm,
  args: {
    content: 'Are you sure you want to continue?',
    cancelButton: 'Never mind',
    confirmButton: "Let's do it",
  },
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'fullscreen'],
    },
  },
}

const Example = (args) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Show</Button>
      <Confirm
        {...args}
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  )
}

export const Default = { render: (args) => <Example {...args} /> }

export const WithHeader = { ...Default, args: { header: 'Delete item' } }

export const Small = { ...Default, args: { size: 'small' } }

export const CustomButtons = {
  ...Default,
  args: {
    cancelButton: { content: 'No', negative: true },
    confirmButton: { content: 'Yes', positive: true },
  },
}

export const Open = {
  args: {
    open: true,
    header: 'Always open',
    cancelButton: 'Never minssd',
  },
}
