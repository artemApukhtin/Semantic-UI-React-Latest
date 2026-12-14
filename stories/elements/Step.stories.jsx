import { Icon, Step, StepContent, StepDescription, StepGroup, StepTitle } from 'semantic-ui-react'

export default {
  title: 'Elements/Step',
  component: Step,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
  },
}

export const Default = {
  render: (args) => (
    <StepGroup {...args}>
      <Step>
        <Icon name='truck' />
        <StepContent>
          <StepTitle>Shipping</StepTitle>
          <StepDescription>Choose your shipping options</StepDescription>
        </StepContent>
      </Step>
      <Step active>
        <Icon name='payment' />
        <StepContent>
          <StepTitle>Billing</StepTitle>
          <StepDescription>Enter billing information</StepDescription>
        </StepContent>
      </Step>
      <Step disabled>
        <Icon name='info' />
        <StepContent>
          <StepTitle>Confirm Order</StepTitle>
        </StepContent>
      </Step>
    </StepGroup>
  ),
}

export const Ordered = { ...Default, args: { ordered: true } }

export const Vertical = { ...Default, args: { vertical: true } }

export const Stackable = { ...Default, args: { stackable: 'tablet' } }

export const Fluid = { ...Default, args: { fluid: true } }

export const Attached = { ...Default, args: { attached: 'top' } }

export const Completed = {
  render: () => (
    <StepGroup>
      <Step completed title='Shipping' description='Choose your shipping options' />
      <Step active title='Billing' description='Enter billing information' />
      <Step title='Confirm' />
    </StepGroup>
  ),
}

export const Link = {
  render: () => (
    <StepGroup>
      <Step link title='Shipping' />
      <Step link title='Billing' />
    </StepGroup>
  ),
}
