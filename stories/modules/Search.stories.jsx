import { useRef, useState } from 'react'
import {
  Grid,
  GridColumn,
  Search,
  SearchCategory,
  SearchCategoryLayout,
  SearchResult,
  SearchResults,
} from 'semantic-ui-react'

const source = [
  {
    title: 'Kovacek - Eichmann',
    description: 'Streamlined next generation function',
    price: '$32.30',
  },
  { title: 'Lemke Inc', description: 'Reverse-engineered radical hierarchy', price: '$65.80' },
  { title: 'Hegmann Group', description: 'Re-engineered 24/7 core', price: '$12.90' },
  {
    title: 'Jacobson - Anderson',
    description: 'Multi-layered bottom-line synergy',
    price: '$75.20',
  },
]

const categorySource = {
  products: { name: 'products', results: source.slice(0, 2) },
  services: { name: 'services', results: source.slice(2) },
}

const SearchExample = ({ categories, ...props }) => {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])
  const [value, setValue] = useState('')
  const timeout = useRef()

  const handleSearchChange = (e, data) => {
    clearTimeout(timeout.current)
    setLoading(true)
    setValue(data.value)

    timeout.current = setTimeout(() => {
      setLoading(false)
      const re = new RegExp(data.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')

      if (!data.value) {
        setResults([])
      } else if (categories) {
        setResults(
          Object.fromEntries(
            Object.entries(categorySource)
              .map(([key, { name, results: items }]) => [
                key,
                { name, results: items.filter((item) => re.test(item.title)) },
              ])
              .filter(([, { results: items }]) => items.length),
          ),
        )
      } else {
        setResults(source.filter((item) => re.test(item.title)))
      }
    }, 300)
  }

  return (
    <Search
      loading={loading}
      value={value}
      results={results}
      category={categories}
      onResultSelect={(e, data) => setValue(data.result.title)}
      onSearchChange={handleSearchChange}
      {...props}
    />
  )
}

export default {
  title: 'Modules/Search',
  component: Search,
  argTypes: {
    size: {
      control: 'select',
      options: [undefined, 'mini', 'tiny', 'small', 'large', 'big', 'huge', 'massive'],
    },
  },
}

export const Default = { render: (args) => <SearchExample {...args} /> }

export const Standard = { ...Default, args: { input: { icon: 'search', iconPosition: 'left' } } }

export const Category = {
  render: (args) => (
    <Grid>
      <GridColumn width={8}>
        <SearchExample categories {...args} />
      </GridColumn>
    </Grid>
  ),
}

export const Fluid = { ...Default, args: { fluid: true } }

export const Aligned = { ...Default, args: { aligned: 'right' } }

export const Open = {
  render: () => (
    <Search open results={source.slice(0, 2)} resultRenderer={({ title }) => <div>{title}</div>} />
  ),
}

export const NoResults = {
  render: () => <Search open value='zzz' results={[]} noResultsMessage='Nothing found' />,
}

export const Parts = {
  render: () => (
    <div className='ui search'>
      <SearchResults className='transition visible' style={{ position: 'static' }}>
        <SearchCategory name='Category' layoutRenderer={SearchCategoryLayout}>
          <SearchResult title='Result title' description='Result description' />
        </SearchCategory>
      </SearchResults>
    </div>
  ),
}
