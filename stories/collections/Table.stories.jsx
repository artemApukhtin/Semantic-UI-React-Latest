import {
  Icon,
  Label,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from 'semantic-ui-react'

export default {
  title: 'Collections/Table',
  component: Table,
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
    size: { control: 'select', options: [undefined, 'small', 'large'] },
    columns: { control: 'select', options: [undefined, 1, 2, 3, 4, 5, 6] },
  },
}

export const Default = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Notes</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>John</TableCell>
          <TableCell positive>Approved</TableCell>
          <TableCell>None</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Jamie</TableCell>
          <TableCell>Approved</TableCell>
          <TableCell>Requires call</TableCell>
        </TableRow>
        <TableRow negative>
          <TableCell>Jill</TableCell>
          <TableCell>Denied</TableCell>
          <TableCell>None</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Celled = { ...Default, args: { celled: true } }

export const Basic = { ...Default, args: { basic: true } }

export const VeryBasic = { ...Default, args: { basic: 'very' } }

export const Striped = { ...Default, args: { striped: true } }

export const Selectable = { ...Default, args: { selectable: true } }

export const Inverted = { ...Default, args: { inverted: true } }

export const Compact = { ...Default, args: { compact: true } }

export const Collapsing = { ...Default, args: { collapsing: true } }

export const Definition = { ...Default, args: { definition: true } }

export const Sortable = {
  render: () => (
    <Table sortable>
      <TableHeader>
        <TableRow>
          <TableHeaderCell sorted='ascending'>Name</TableHeaderCell>
          <TableHeaderCell sorted='descending'>Status</TableHeaderCell>
          <TableHeaderCell>Notes</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>John</TableCell>
          <TableCell>Approved</TableCell>
          <TableCell>None</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const WithFooter = {
  render: () => (
    <Table celled>
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            <Label ribbon>First</Label>
            John
          </TableCell>
          <TableCell>
            <Icon name='checkmark' /> Approved
          </TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHeaderCell colSpan='2'>
            <Menu floated='right' pagination>
              <MenuItem as='a' icon>
                <Icon name='chevron left' />
              </MenuItem>
              <MenuItem as='a'>1</MenuItem>
              <MenuItem as='a'>2</MenuItem>
              <MenuItem as='a' icon>
                <Icon name='chevron right' />
              </MenuItem>
            </Menu>
          </TableHeaderCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const FromData = {
  render: () => (
    <Table
      celled
      headerRow={['Name', 'Status']}
      tableData={[
        { name: 'John', status: 'Approved' },
        { name: 'Jamie', status: 'Pending' },
      ]}
      renderBodyRow={({ name, status }, i) => ({
        key: name || `row-${i}`,
        cells: [name, status],
      })}
    />
  ),
}
