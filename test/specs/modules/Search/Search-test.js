import { fireEvent, render } from '@testing-library/react'
import _ from 'lodash'
import faker from 'faker'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { htmlInputAttrs } from 'src/lib'
import Search from 'src/modules/Search'
import SearchCategory from 'src/modules/Search/SearchCategory'
import SearchResult from 'src/modules/Search/SearchResult'
import SearchResults from 'src/modules/Search/SearchResults'
import * as common from 'test/specs/commonTests'
import { consoleUtil, domEvent } from 'test/utils'

let container
let options

// ----------------------------------------
// Render
// ----------------------------------------
// RTL unmounts the search after every test, this ensures all event listeners are cleaned up
const renderSearch = (node) => {
  const utils = render(node)
  container = utils.container

  return utils
}

const getSearch = () => container.firstElementChild
const getInput = () => getSearch().querySelector('input')
// Heads up! Categories also render a "div.results", the results menu is a direct child
const getResultsMenu = () =>
  _.find(getSearch().children, (child) => child.classList.contains('results'))
const getResults = () => getSearch().querySelectorAll('.result')
const getCategories = () => getSearch().querySelectorAll('.category')

// ----------------------------------------
// Options
// ----------------------------------------
const getOptions = (count = 5) =>
  _.times(count, (i) => ({
    title: [i, ..._.times(3, faker.hacker.noun)].join(' '),
    description: [i, ..._.times(3, faker.hacker.noun)].join(' '),
    image: '/images/wireframe/image.png',
    price: [i, faker.finance.amount(0, 100, 2, '$')].join(' '),
  }))

// -------------------------------
// Common Assertions
// -------------------------------
const searchResultsIsClosed = () => {
  expect(getSearch()).not.toHaveClass('visible')
  expect(getResultsMenu()).not.toHaveClass('visible')
}

const searchResultsIsOpen = () => {
  expect(getSearch()).toHaveClass('active')
  expect(getSearch()).toHaveClass('visible')
  expect(getResultsMenu()).toHaveClass('visible')
}

// ----------------------------------------
// Helpers
// ----------------------------------------
const openSearchResults = () => {
  fireEvent.focus(getSearch())
}

describe('Search', () => {
  beforeEach(() => {
    container = undefined
    options = getOptions()
  })

  common.isConformant(Search)
  common.forwardsRef(Search)
  common.hasSubcomponents(Search, [SearchCategory, SearchResult, SearchResults])
  common.hasUIClassName(Search)

  common.propKeyOnlyToClassName(Search, 'category')
  common.propKeyOnlyToClassName(Search, 'fluid')
  common.propKeyOnlyToClassName(Search, 'loading')

  it('closes on blur', () => {
    renderSearch(<Search results={options} minCharacters={0} />)

    openSearchResults()

    searchResultsIsOpen()
    fireEvent.blur(getSearch())
    searchResultsIsClosed()
  })

  it('opens on focus', () => {
    renderSearch(<Search results={options} minCharacters={0} />)

    searchResultsIsClosed()
    fireEvent.focus(getSearch())
    searchResultsIsOpen()
  })

  describe('isMouseDown', () => {
    it('tracks when the mouse is down', () => {
      // To understand this test please check componentDidUpdate() on Search component
      renderSearch(<Search minCharacters={0} />)
      searchResultsIsClosed()

      // When ".isMouseDown === false" a focus event will not open Search results
      fireEvent.mouseDown(getSearch())
      fireEvent.focus(getSearch())
      searchResultsIsClosed()

      // Reset to default component state
      fireEvent.blur(getSearch())
      domEvent.mouseUp(document.body)

      // When ".isMouseDown === true" a focus event will open Search results
      fireEvent.focus(getSearch())
      searchResultsIsOpen()
    })
  })

  describe('icon', () => {
    it('defaults to a search icon', () => {
      renderSearch(<Search />)

      expect(getSearch().querySelector('.search.icon')).toBeInTheDocument()
    })
  })

  describe('active item', () => {
    it('defaults to no result active', () => {
      renderSearch(<Search results={options} minCharacters={0} />)

      expect(getResults()).toHaveLength(options.length)
      expect(getSearch().querySelector('.result.active')).not.toBeInTheDocument()
    })
    it('defaults to the first item with selectFirstResult', () => {
      renderSearch(<Search results={options} minCharacters={0} selectFirstResult />)

      expect(getResults()[0]).toHaveClass('active')
    })
    it('moves down on arrow down when open', () => {
      renderSearch(<Search results={options} minCharacters={0} selectFirstResult />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      // arrow to second
      domEvent.keyDown(document, { key: 'ArrowDown' })

      // selection moved to second item
      expect(getResults()[0]).not.toHaveClass('active')
      expect(getResults()[1]).toHaveClass('active')
    })
    it('moves up on arrow up when open', () => {
      renderSearch(<Search results={options} minCharacters={0} />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      // arrow up
      domEvent.keyDown(document, { key: 'ArrowUp' })

      // selection moved to last item
      expect(getResults()[0]).not.toHaveClass('active')
      expect(getResults()[options.length - 1]).toHaveClass('active')
    })
    it('scrolls the selected item into view', () => {
      // get enough options to make the menu scrollable
      const opts = getOptions(20)

      renderSearch(<Search results={opts} minCharacters={0} selectFirstResult />)

      openSearchResults()
      searchResultsIsOpen()
      const menu = document.querySelector('.ui.search .results.visible')

      // Limit the menu's height and set an overflow so it's scrollable
      menu.style.height = '100px'
      menu.style.overflow = 'auto'

      //
      // Scrolls to bottom
      //

      // make sure first item is selected
      expect(getSearch().querySelector('.result.active')).toHaveTextContent(opts[0].title)

      // wrap selection to last item
      domEvent.keyDown(document, { key: 'ArrowUp' })

      // make sure last item is selected
      expect(getSearch().querySelector('.result.active')).toHaveTextContent(_.last(opts).title)

      // menu should be completely scrolled to the bottom
      const isMenuScrolledToBottom = menu.scrollTop + menu.clientHeight === menu.scrollHeight
      expect(
        isMenuScrolledToBottom,
        'When the last item in the list was selected, SearchResults did not scroll to bottom.',
      ).toBe(true)

      //
      // Scrolls back to top
      //

      // wrap selection to last item
      domEvent.keyDown(document, { key: 'ArrowDown' })

      // make sure first item is selected
      expect(getSearch().querySelector('.result.active')).toHaveTextContent(opts[0].title)

      // Note: For some reason the first item's offsetTop is not 0 so we need
      // to find the item's offsetTop and ensure it's at the top.
      const selectedItem = document.querySelector('.ui.search .results.visible .result.active')
      const isMenuScrolledToTop = menu.scrollTop === selectedItem.offsetTop
      expect(
        isMenuScrolledToTop,
        'When the first item in the list was selected, SearchResults did not scroll to top.',
      ).toBe(true)
    })
    it('closes the menu', () => {
      renderSearch(<Search results={options} minCharacters={0} selectFirstResult />)

      openSearchResults()
      searchResultsIsOpen()

      // choose an item closes
      domEvent.keyDown(document, { key: 'Enter' })
      searchResultsIsClosed()
    })
    it('uses custom renderer', () => {
      const resultSpy = vi.fn(() => <div className='custom-result' />)
      renderSearch(<Search results={options} minCharacters={0} resultRenderer={resultSpy} />)

      expect(resultSpy).toHaveBeenCalledTimes(options.length)

      expect(getSearch().querySelector('.result .custom-result')).toBeInTheDocument()
    })
  })

  describe('category', () => {
    const categoryLength = 3
    const categoryResultsLength = 5
    const categoryOptions = _.range(0, categoryLength).reduce((memo, index) => {
      const category = `${faker.hacker.noun()}-${index}`

      // eslint-disable-next-line no-param-reassign
      memo[category] = {
        name: category,
        results: getOptions(categoryResultsLength),
      }

      return memo
    }, {})

    it('defaults to the first item with selectFirstResult', () => {
      renderSearch(
        <Search results={categoryOptions} category minCharacters={0} selectFirstResult />,
      )

      expect(getCategories()[0]).toHaveClass('active')

      expect(getResults()[0]).toHaveClass('active')
    })
    it('moves down on arrow down when open', () => {
      renderSearch(
        <Search results={categoryOptions} category minCharacters={0} selectFirstResult />,
      )

      // open
      openSearchResults()
      searchResultsIsOpen()

      // arrow to new category
      _.times(categoryResultsLength, () => domEvent.keyDown(document, { key: 'ArrowDown' }))

      // selection moved to second item
      expect(getCategories()[0]).not.toHaveClass('active')

      expect(getResults()[0]).not.toHaveClass('active')

      expect(getCategories()[1]).toHaveClass('active')

      expect(getResults()[categoryResultsLength]).toHaveClass('active')
    })
    it('moves up on arrow up when open', () => {
      renderSearch(<Search results={categoryOptions} category minCharacters={0} />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      // arrow up
      domEvent.keyDown(document, { key: 'ArrowUp' })

      // selection moved to last item
      expect(getCategories()[0]).not.toHaveClass('active')

      expect(getResults()[0]).not.toHaveClass('active')

      expect(getCategories()[categoryLength - 1]).toHaveClass('active')

      expect(getResults()[categoryLength * categoryResultsLength - 1]).toHaveClass('active')
    })
    it('uses custom renderer', () => {
      const categorySpy = vi.fn(() => <div className='custom-category' />)
      const resultSpy = vi.fn(() => <div className='custom-result' />)
      renderSearch(
        <Search
          results={categoryOptions}
          category
          minCharacters={0}
          categoryRenderer={categorySpy}
          resultRenderer={resultSpy}
        />,
      )

      // one call per category
      expect(categorySpy).toHaveBeenCalledTimes(categoryLength)
      expect(resultSpy).toHaveBeenCalledTimes(categoryLength * categoryResultsLength)

      expect(getSearch().querySelector('.category .name .custom-category')).toBeInTheDocument()
      expect(getSearch().querySelector('.result .custom-result')).toBeInTheDocument()
    })
    it('uses default noResultsMessage', () => {
      renderSearch(<Search results={[]} category minCharacters={0} />)

      expect(getSearch().querySelector('.message.empty').textContent).toBe('No results found.')
    })
    it('closes the menu', () => {
      renderSearch(
        <Search results={categoryOptions} category minCharacters={0} selectFirstResult />,
      )

      openSearchResults()
      searchResultsIsOpen()

      // choose an item closes
      domEvent.keyDown(document, { key: 'Enter' })
      searchResultsIsClosed()
    })
  })

  describe('value', () => {
    it('updates text when value changed', () => {
      const initialValue = faker.hacker.noun()
      const nextValue = faker.hacker.noun()

      const { rerender } = renderSearch(
        <Search results={options} minCharacters={0} value={initialValue} />,
      )
      expect(getSearch().querySelector('input.prompt')).toHaveValue(initialValue)

      rerender(<Search results={options} minCharacters={0} value={nextValue} />)
      expect(getSearch().querySelector('input.prompt')).toHaveValue(nextValue)
    })
  })

  describe('results menu', () => {
    it('opens after min characters', () => {
      const title = options[0].title
      renderSearch(<Search results={options} minCharacters={2} />)
      fireEvent.focus(getSearch())

      searchResultsIsClosed()

      fireEvent.change(getInput(), { target: { value: title.slice(0, 1) } })
      searchResultsIsClosed()

      fireEvent.change(getInput(), { target: { value: title.slice(0, 2) } })
      searchResultsIsOpen()
    })

    it('opens (and remains open) when clicking the input', () => {
      renderSearch(<Search results={options} minCharacters={0} />)

      const prompt = getSearch().querySelector('input.prompt')

      fireEvent.click(prompt)
      searchResultsIsOpen()

      // Stays open after multiple clicks on the input
      fireEvent.click(prompt)
      searchResultsIsOpen()
    })

    it('closes on menu item click', () => {
      renderSearch(<Search results={options} minCharacters={0} />)
      const item = getResults()[_.random(options.length - 1)]

      // open
      openSearchResults()
      searchResultsIsOpen()

      // select item
      fireEvent.click(item)
      searchResultsIsClosed()
    })

    it('blurs after menu item click (mousedown)', () => {
      renderSearch(<Search results={options} minCharacters={0} />)
      const item = getResults()[_.random(options.length - 1)]

      // open
      openSearchResults()
      searchResultsIsOpen()

      // select item
      fireEvent.mouseDown(item)
      searchResultsIsOpen()
      fireEvent.click(item)
      searchResultsIsClosed()
    })

    it('closes on click outside', () => {
      renderSearch(<Search results={options} minCharacters={0} />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      // click outside
      domEvent.click(document.body)
      searchResultsIsClosed()
    })

    it('closes on esc key', () => {
      renderSearch(<Search results={options} minCharacters={0} />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      // esc
      domEvent.keyDown(document, { key: 'Escape' })
      searchResultsIsClosed()
    })
  })

  describe('open', () => {
    it('defaultOpen opens the menu when true', () => {
      renderSearch(<Search results={options} minCharacters={0} defaultOpen />)
      searchResultsIsOpen()
    })
    it('defaultOpen stays open on focus', () => {
      renderSearch(<Search results={options} minCharacters={0} defaultOpen />)
      fireEvent.focus(getSearch())
      searchResultsIsOpen()
    })
    it('defaultOpen closes the menu when false', () => {
      renderSearch(<Search results={options} minCharacters={0} defaultOpen={false} />)
      searchResultsIsClosed()
    })
    it('opens the menu when true', () => {
      renderSearch(<Search results={options} minCharacters={0} open />)
      searchResultsIsOpen()
    })
    it('closes the menu when false', () => {
      renderSearch(<Search results={options} minCharacters={0} open={false} />)
      searchResultsIsClosed()
    })
    it('closes the menu when toggled from true to false', () => {
      const { rerender } = renderSearch(<Search results={options} minCharacters={0} open />)
      rerender(<Search results={options} minCharacters={0} open={false} />)
      searchResultsIsClosed()
    })
    it('opens the menu when toggled from false to true', () => {
      const { rerender } = renderSearch(<Search results={options} minCharacters={0} open={false} />)
      rerender(<Search results={options} minCharacters={0} open />)
      searchResultsIsOpen()
    })
  })

  describe('onBlur', () => {
    it('is called with (event, data) on search input blur', () => {
      const onBlur = vi.fn()
      renderSearch(<Search results={options} onBlur={onBlur} />)
      fireEvent.blur(getSearch())

      expect(onBlur).toHaveBeenCalledTimes(1)
      expect(onBlur).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'blur' }),
        expect.objectContaining({ onBlur, results: options }),
      )
    })

    it('is not called on an item click', () => {
      const onBlur = vi.fn()
      renderSearch(<Search results={options} onBlur={onBlur} />)

      openSearchResults()
      fireEvent.click(getResults()[0])
      expect(onBlur).not.toHaveBeenCalled()
    })
  })

  describe('onFocus', () => {
    it('is called with (event, data) on search input focus', () => {
      const onFocus = vi.fn()
      renderSearch(<Search results={options} onFocus={onFocus} />)
      fireEvent.focus(getSearch())

      expect(onFocus).toHaveBeenCalledTimes(1)
      expect(onFocus).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'focus' }),
        expect.objectContaining({ onFocus, results: options }),
      )
    })
  })

  describe('onResultSelect', () => {
    let spy
    beforeEach(() => {
      spy = vi.fn()
    })

    it('is called with event and value on item click', () => {
      const randomIndex = _.random(options.length - 1)
      const randomResult = options[randomIndex]
      renderSearch(<Search results={options} minCharacters={0} onResultSelect={spy} />)

      // open
      openSearchResults()
      searchResultsIsOpen()

      fireEvent.click(getResults()[randomIndex])

      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          minCharacters: 0,
          result: randomResult,
          results: options,
        }),
      )
    })
    it('is called with event and value when pressing enter on a selected item', () => {
      const firstResult = options[0]
      renderSearch(
        <Search results={options} minCharacters={0} onResultSelect={spy} selectFirstResult />,
      )

      // open
      openSearchResults()
      searchResultsIsOpen()

      domEvent.keyDown(document, { key: 'Enter' })

      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ result: firstResult }),
      )
    })
    it('is not called when updating the value prop', () => {
      const value = _.sample(options).title
      const next = _.sample(_.without(options, value)).title

      const { rerender } = renderSearch(
        <Search results={options} minCharacters={0} value={value} onResultSelect={spy} />,
      )
      rerender(<Search results={options} minCharacters={0} value={next} onResultSelect={spy} />)

      expect(spy).not.toHaveBeenCalled()
    })
    it('does not call onResultSelect on query change', () => {
      const onResultSelectSpy = vi.fn()
      renderSearch(
        <Search results={options} minCharacters={0} onResultSelect={onResultSelectSpy} />,
      )

      // simulate search
      fireEvent.change(getInput(), { target: { value: faker.hacker.noun() } })

      expect(onResultSelectSpy).not.toHaveBeenCalled()
    })
  })

  describe('onSearchChange', () => {
    it('is called with (event, value) on search input change', () => {
      const spy = vi.fn()
      renderSearch(<Search results={options} minCharacters={0} onSearchChange={spy} />)
      fireEvent.change(getSearch().querySelector('input.prompt'), { target: { value: 'a' } })

      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'change' }),
        expect.objectContaining({
          minCharacters: 0,
          results: options,
          value: 'a',
        }),
      )
      expect(spy.mock.calls[0][0].target).toHaveProperty('value', 'a')
    })
  })

  describe('onSearchChange', () => {
    it('is called with (event, data) when the active selection index is changed', () => {
      const onSelectionChange = vi.fn()

      renderSearch(
        <Search
          minCharacters={0}
          onSelectionChange={onSelectionChange}
          results={options}
          selectFirstResult
        />,
      )
      openSearchResults()
      domEvent.keyDown(document, { key: 'ArrowDown' })

      expect(onSelectionChange).toHaveBeenCalledTimes(1)
      expect(onSelectionChange).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          minCharacters: 0,
          result: options[1],
          results: options,
        }),
      )
    })
  })

  describe('results prop', () => {
    it('adds the onClick handler to all items', () => {
      const onResultSelect = vi.fn()
      renderSearch(<Search results={options} minCharacters={0} onResultSelect={onResultSelect} />)

      // every item handles clicks: a click selects the corresponding result
      _.forEach(getResults(), (item, index) => {
        fireEvent.click(item)

        expect(onResultSelect).toHaveBeenLastCalledWith(
          expect.anything(),
          expect.objectContaining({ result: options[index] }),
        )
      })
      expect(onResultSelect).toHaveBeenCalledTimes(options.length)
    })

    // TODO: find out how to enable this test
    // it('calls handleItemClick when an item is clicked', () => {
    //   wrapperMount(<Search results={options} minCharacters={0} />)
    //
    //   const instance = wrapper.instance()
    //   sandbox.spy(instance, 'handleItemClick')
    //
    //   // open
    //   openSearchResults()
    //   searchResultsIsOpen()
    //
    //   instance.handleItemClick.should.not.have.been.called()
    //
    //   // click random item
    //   wrapper
    //     .find('SearchResult')
    //     .at(_.random(0, options.length - 1))
    //     .simulate('click', nativeEvent)
    //
    //   instance.handleItemClick.should.have.been.calledOnce()
    // })

    it('renders new options when options change', () => {
      const customOptions = [
        { title: 'abra', description: 'abra' },
        { title: 'cadabra', description: 'cadabra' },
        { title: 'bang', description: 'bang' },
      ]
      const { rerender } = renderSearch(<Search results={customOptions} />)

      expect(getResults()).toHaveLength(3)

      rerender(<Search results={[...customOptions, { title: 'bar', description: 'bar' }]} />)

      expect(getResults()).toHaveLength(4)

      const newItem = _.last(getResults())

      expect(newItem.querySelector('.title').textContent).toBe('bar')
      expect(newItem.querySelector('.description').textContent).toBe('bar')
    })

    it('passes options as props', () => {
      const customOptions = [
        { title: 'abra', description: 'abra', 'data-foo': 'someValue' },
        { title: 'cadabra', description: 'cadabra', 'data-foo': 'someValue' },
        { title: 'bang', description: 'bang', 'data-foo': 'someValue' },
      ]
      renderSearch(<Search results={customOptions} />)

      expect(getResults()).toHaveLength(customOptions.length)
      _.forEach(getResults(), (item) => {
        expect(item).toHaveAttribute('data-foo', 'someValue')
      })
    })
    it('ignores search value', () => {
      renderSearch(<Search results={options} minCharacters={0} selectFirstResult />)

      openSearchResults()
      searchResultsIsOpen()

      // search for something we know will not exist
      fireEvent.change(getInput(), { target: { value: '_________________' } })

      expect(getResults()).toHaveLength(options.length)
    })
  })

  describe('no results message', () => {
    it('is shown when there are no results', () => {
      const { rerender } = renderSearch(<Search results={options} minCharacters={0} />)

      expect(getSearch().querySelector('.message.empty')).not.toBeInTheDocument()

      rerender(<Search results={[]} minCharacters={0} />)

      expect(getSearch().querySelector('.message.empty')).toBeInTheDocument()
    })
    it('uses default noResultsMessage', () => {
      renderSearch(<Search results={[]} minCharacters={0} />)

      expect(getSearch().querySelector('.message.empty .header').textContent).toBe(
        'No results found.',
      )
    })
    it('uses custom string for noResultsMessage', () => {
      renderSearch(<Search results={[]} minCharacters={0} noResultsMessage='Something custom' />)

      expect(getSearch().querySelector('.message.empty .header').textContent).toBe(
        'Something custom',
      )
    })
    it('uses custom component for noResultsMessage', () => {
      renderSearch(<Search results={[]} minCharacters={0} noResultsMessage={<span>Test</span>} />)

      expect(getSearch().querySelector('.message.empty .header span')).toBeInTheDocument()
    })
    it('uses custom noResultsDescription if present', () => {
      renderSearch(
        <Search results={[]} minCharacters={0} noResultsDescription='Something custom' />,
      )

      expect(getSearch().querySelector('.message.empty .header').textContent).toBe(
        'No results found.',
      )

      expect(getSearch().querySelector('.message.empty .description').textContent).toBe(
        'Something custom',
      )
    })
    it('uses no noResultsMessage', () => {
      renderSearch(<Search results={[]} minCharacters={0} noResultsMessage='' />)

      expect(getSearch().querySelector('.message.empty .header').textContent).toBe('')
    })
    it('shows no message with showNoResults=false', () => {
      renderSearch(<Search results={[]} minCharacters={0} showNoResults={false} />)

      expect(getSearch().querySelector('.message.empty')).not.toBeInTheDocument()
    })
  })

  describe('input', () => {
    it(`merges nested shorthand props for the <input>`, () => {
      renderSearch(<Search input={{ input: { className: 'foo', tabIndex: '-1' } }} />)
      const input = getInput()

      expect(input).toHaveAttribute('tabindex', '-1')
      expect(input).toHaveClass('foo')
      expect(input).toHaveClass('prompt')
    })

    it(`will not merge for a function`, () => {
      // TODO: V4 remove this test and simplify the implementation
      consoleUtil.disableOnce()

      renderSearch(<Search input={{ input: (Component, props) => <Component {...props} /> }} />)
      const input = getInput()

      expect(input).toHaveAttribute('autocomplete', 'off')
      expect(input).not.toHaveClass('prompt')
    })

    it(`"placeholder" in passed to an "input"`, () => {
      renderSearch(<Search placeholder='foo' />)
      const input = getInput()

      expect(input).toHaveAttribute('placeholder', 'foo')
    })
  })

  describe('input props', () => {
    // Search handles some of html props
    const props = _.without(htmlInputAttrs, 'defaultValue', 'type')
    const booleanProps = ['disabled']

    // How a prop passed to React is observable on the rendered <input>
    const booleanDOMProperties = ['checked', 'defaultChecked', 'multiple', 'readOnly', 'required']
    const DOMProperties = ['value']

    const assertInputProp = (input, propName, propValue) => {
      if (propName === 'autoFocus') {
        // React does not render the attribute, it focuses the element on mount instead
        expect(input).toHaveFocus()
      } else if (propName === 'selected') {
        // React 19 renders "selected" as an attribute on elements other than <option>
        expect(input).toHaveAttribute('selected')
      } else if (_.includes(booleanProps, propName)) {
        expect(input[propName]).toBe(propValue)
      } else if (_.includes(booleanDOMProperties, propName)) {
        // a truthy value enables boolean attributes/properties
        expect(input[propName]).toBe(true)
      } else if (_.includes(DOMProperties, propName)) {
        expect(input[propName]).toBe(propValue)
      } else {
        expect(input).toHaveAttribute(propName, propValue)
      }
    }

    props.forEach((propName) => {
      it(`passes "${propName}" to the <input>`, () => {
        const propValue = _.includes(booleanProps, propName) ? true : 'off'

        renderSearch(<Search {...{ [propName]: propValue }} />)

        assertInputProp(getInput(), propName, propValue)
      })
    })
  })
})
