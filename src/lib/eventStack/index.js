import isBrowser from '../isBrowser'
import isRefObject from '../isRefObject'

/**
 * A minimal event stack: it keeps one DOM listener per target/event pair and dispatches events to the
 * subscribed handlers. Handlers are grouped into pools:
 * - handlers in the "default" pool are all called (the most recently subscribed first)
 * - only the most recently subscribed handler of any other pool is called. This allows to handle an
 *   event in the top-most component only, i.e. when two modals are open, only the top one is closed
 *   on a document click.
 */

/** @type {Map<EventTarget, Map<string, { emitter: Function, pools: Map<string, Function[]> }>>} */
const targets = new Map()

/**
 * @param {'document'|'window'|EventTarget|{ current: EventTarget }} [target]
 * @return {EventTarget}
 */
function normalizeTarget(target) {
  if (target === 'document') return document
  if (target === 'window') return window
  if (isRefObject(target)) return target.current || document

  return target || document
}

const normalizeHandlers = (handlers) => (Array.isArray(handlers) ? handlers : [handlers])

function createEmitter(pools) {
  return (event) => {
    Array.from(pools).forEach(([poolName, handlers]) => {
      const snapshot = handlers.slice()

      if (snapshot.length === 0) return

      if (poolName !== 'default') {
        snapshot[snapshot.length - 1](event)
        return
      }

      const called = new Set()

      for (let i = snapshot.length - 1; i >= 0; i -= 1) {
        if (!called.has(snapshot[i])) {
          called.add(snapshot[i])
          snapshot[i](event)
        }
      }
    })
  }
}

/**
 * Subscribes handlers to an event.
 *
 * @param {string} name - An event name.
 * @param {Function|Function[]} handlers - An event handler or an array of handlers.
 * @param {Object} [options]
 * @param {string} [options.pool='default']
 * @param {'document'|'window'|EventTarget|{ current: EventTarget }} [options.target='document']
 */
function sub(name, handlers, { pool = 'default', target } = {}) {
  if (!isBrowser()) return

  const node = normalizeTarget(target)

  let events = targets.get(node)
  if (!events) {
    events = new Map()
    targets.set(node, events)
  }

  let entry = events.get(name)
  if (!entry) {
    const pools = new Map()
    entry = { pools, emitter: createEmitter(pools) }

    events.set(name, entry)
    node.addEventListener(name, entry.emitter, true)
  }

  entry.pools.set(pool, [...(entry.pools.get(pool) || []), ...normalizeHandlers(handlers)])
}

/**
 * Unsubscribes handlers from an event, parameters should match ones that were passed to `sub()`.
 */
function unsub(name, handlers, { pool = 'default', target } = {}) {
  if (!isBrowser()) return

  const node = normalizeTarget(target)
  const events = targets.get(node)
  const entry = events && events.get(name)

  if (!entry || !entry.pools.has(pool)) return

  const removal = normalizeHandlers(handlers)
  const remaining = entry.pools.get(pool).filter((handler) => !removal.includes(handler))

  if (remaining.length > 0) {
    entry.pools.set(pool, remaining)
    return
  }

  entry.pools.delete(pool)

  if (entry.pools.size === 0) {
    node.removeEventListener(name, entry.emitter, true)
    events.delete(name)

    if (events.size === 0) {
      targets.delete(node)
    }
  }
}

export default { sub, unsub }
