import { Grid, GridColumn, GridRow, Segment } from 'semantic-ui-react'

export default {
  title: 'Collections/Grid',
  component: Grid,
  argTypes: {
    columns: { control: 'select', options: [undefined, 1, 2, 3, 4, 5, 6, 'equal'] },
    textAlign: { control: 'select', options: [undefined, 'left', 'center', 'right', 'justified'] },
    verticalAlign: { control: 'select', options: [undefined, 'top', 'middle', 'bottom'] },
  },
}

const cell = (n) => (
  <GridColumn key={n}>
    <Segment>{n}</Segment>
  </GridColumn>
)

export const Default = {
  args: { columns: 3 },
  render: (args) => (
    <Grid {...args}>
      <GridRow>{[1, 2, 3].map(cell)}</GridRow>
      <GridRow>{[4, 5, 6].map(cell)}</GridRow>
    </Grid>
  ),
}

export const Equal = { ...Default, args: { columns: 'equal' } }

export const Divided = { ...Default, args: { columns: 3, divided: true } }

export const Celled = { ...Default, args: { columns: 3, celled: true } }

export const Padded = { ...Default, args: { columns: 3, padded: true } }

export const Relaxed = { ...Default, args: { columns: 3, relaxed: true } }

export const Centered = { ...Default, args: { columns: 3, centered: true } }

export const Stackable = { ...Default, args: { columns: 3, stackable: true } }

export const ColumnWidths = {
  render: () => (
    <Grid>
      <GridRow>
        <GridColumn width={4}>
          <Segment>4</Segment>
        </GridColumn>
        <GridColumn width={8}>
          <Segment>8</Segment>
        </GridColumn>
        <GridColumn width={4}>
          <Segment>4</Segment>
        </GridColumn>
      </GridRow>
    </Grid>
  ),
}

export const ResponsiveWidths = {
  render: () => (
    <Grid>
      <GridRow>
        <GridColumn mobile={16} tablet={8} computer={4}>
          <Segment>Responsive</Segment>
        </GridColumn>
        <GridColumn mobile={16} tablet={8} computer={4}>
          <Segment>Responsive</Segment>
        </GridColumn>
      </GridRow>
    </Grid>
  ),
}

export const ColoredRow = {
  render: () => (
    <Grid columns={2}>
      <GridRow color='blue'>
        <GridColumn>Blue row</GridColumn>
        <GridColumn>Blue row</GridColumn>
      </GridRow>
      <GridRow stretched>
        <GridColumn>
          <Segment>Stretched</Segment>
        </GridColumn>
        <GridColumn>
          <Segment>Stretched</Segment>
        </GridColumn>
      </GridRow>
    </Grid>
  ),
}
