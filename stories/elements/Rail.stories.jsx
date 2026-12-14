import { Grid, GridColumn, Rail, Segment } from 'semantic-ui-react'

export default {
  title: 'Elements/Rail',
  component: Rail,
  args: { position: 'left' },
  argTypes: {
    position: { control: 'select', options: ['left', 'right'] },
    size: {
      control: 'select',
      options: ['mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
  },
}

const Layout = ({ children }) => (
  <Grid centered columns={3}>
    <GridColumn>
      <Segment>
        Main content
        {children}
      </Segment>
    </GridColumn>
  </Grid>
)

export const Default = {
  render: (args) => (
    <Layout>
      <Rail {...args}>
        <Segment>Left Rail Content</Segment>
      </Rail>
    </Layout>
  ),
}

export const Right = { ...Default, args: { position: 'right' } }

export const Internal = { ...Default, args: { internal: true } }

export const Dividing = { ...Default, args: { dividing: true } }

export const Close = { ...Default, args: { close: true } }
