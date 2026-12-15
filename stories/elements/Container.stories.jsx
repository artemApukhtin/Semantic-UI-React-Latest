import { Container } from 'semantic-ui-react'

export default {
  title: 'Elements/Container',
  component: Container,
  args: { children: 'Container content' },
}

export const Default = {}

export const Text = { args: { text: true } }

export const Fluid = { args: { fluid: true } }

export const Aligned = { args: { textAlign: 'center' } }
