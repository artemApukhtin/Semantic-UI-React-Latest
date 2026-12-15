import {
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  DropdownMenu,
  DropdownSearchInput,
  DropdownText,
} from 'semantic-ui-react'

const options = [
  { key: 'angular', text: 'Angular', value: 'angular' },
  { key: 'css', text: 'CSS', value: 'css' },
  { key: 'design', text: 'Graphic Design', value: 'design' },
  { key: 'ember', text: 'Ember', value: 'ember' },
  { key: 'html', text: 'HTML', value: 'html' },
  { key: 'javascript', text: 'JavaScript', value: 'javascript' },
]

export default {
  title: 'Modules/Dropdown',
  component: Dropdown,
  args: { placeholder: 'Skills', options },
}

export const Default = {}

export const Selection = { args: { selection: true, fluid: true } }

export const Search = { args: { selection: true, search: true, fluid: true } }

export const Multiple = { args: { selection: true, multiple: true, fluid: true } }

export const MultipleSearch = {
  args: { selection: true, multiple: true, search: true, fluid: true },
}

export const Clearable = { args: { selection: true, clearable: true, defaultValue: 'css' } }

export const Inline = { args: { inline: true, defaultValue: 'css' } }

export const Compact = { args: { selection: true, compact: true } }

export const Scrolling = { args: { selection: true, scrolling: true } }

export const Upward = { args: { selection: true, upward: true } }

export const Loading = { args: { selection: true, loading: true } }

export const Error = { args: { selection: true, error: true } }

export const Disabled = { args: { selection: true, disabled: true } }

export const AllowAdditions = {
  args: { selection: true, search: true, allowAdditions: true, fluid: true },
}

export const Button = {
  args: { button: true, floating: true, labeled: true, icon: 'world', text: 'Language' },
}

export const Composed = {
  render: () => (
    <Dropdown text='File'>
      <DropdownMenu>
        <DropdownItem text='New' description='ctrl + n' />
        <DropdownItem icon='folder open' text='Open...' description='ctrl + o' />
        <DropdownDivider />
        <DropdownHeader icon='tags' content='Tag Label' />
        <DropdownItem text='Save as...' description='ctrl + s' />
        <DropdownItem disabled text='Publish' />
      </DropdownMenu>
    </Dropdown>
  ),
}

export const TextAndSearchInput = {
  render: () => (
    <>
      <div className='ui dropdown'>
        <DropdownText>Select</DropdownText>
        <i className='dropdown icon' />
      </div>
      <div className='ui search selection dropdown' style={{ marginLeft: 16 }}>
        <DropdownSearchInput placeholder='Search' />
      </div>
    </>
  ),
}
