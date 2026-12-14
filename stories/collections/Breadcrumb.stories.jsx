import { Breadcrumb, BreadcrumbDivider, BreadcrumbSection } from 'semantic-ui-react'

export default {
  title: 'Collections/Breadcrumb',
  component: Breadcrumb,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
    divider: { control: 'text' },
  },
}

export const Default = {
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbSection link>Home</BreadcrumbSection>
      <BreadcrumbDivider />
      <BreadcrumbSection link>Store</BreadcrumbSection>
      <BreadcrumbDivider />
      <BreadcrumbSection active>T-Shirt</BreadcrumbSection>
    </Breadcrumb>
  ),
}

export const IconDivider = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbSection link>Home</BreadcrumbSection>
      <BreadcrumbDivider icon='right angle' />
      <BreadcrumbSection link>Store</BreadcrumbSection>
      <BreadcrumbDivider icon='right angle' />
      <BreadcrumbSection active>Shirt</BreadcrumbSection>
    </Breadcrumb>
  ),
}

export const FromShorthand = {
  render: () => (
    <Breadcrumb
      icon='right angle'
      sections={[
        { key: 'Home', content: 'Home', link: true },
        { key: 'Store', content: 'Store', link: true },
        { key: 'Shirt', content: 'T-Shirt', active: true },
      ]}
    />
  ),
}

export const Large = { ...Default, args: { size: 'large' } }
