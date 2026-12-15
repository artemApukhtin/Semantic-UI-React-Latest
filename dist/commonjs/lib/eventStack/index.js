"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
exports.__esModule = true;
exports.default = void 0;
var _isBrowser = _interopRequireDefault(require("../isBrowser"));
var _isRefObject = _interopRequireDefault(require("../isRefObject"));
/**
 * A minimal event stack: it keeps one DOM listener per target/event pair and dispatches events to the
 * subscribed handlers. Handlers are grouped into pools:
 * - handlers in the "default" pool are all called (the most recently subscribed first)
 * - only the most recently subscribed handler of any other pool is called. This allows to handle an
 *   event in the top-most component only, i.e. when two modals are open, only the top one is closed
 *   on a document click.
 */

/** @type {Map<EventTarget, Map<string, { emitter: Function, pools: Map<string, Function[]> }>>} */
var targets = new Map();

/**
 * @param {'document'|'window'|EventTarget|{ current: EventTarget }} [target]
 * @return {EventTarget}
 */
function normalizeTarget(target) {
  if (target === 'document') return document;
  if (target === 'window') return window;
  if ((0, _isRefObject.default)(target)) return target.current || document;
  return target || document;
}
var normalizeHandlers = function normalizeHandlers(handlers) {
  return Array.isArray(handlers) ? handlers : [handlers];
};
function createEmitter(pools) {
  return function (event) {
    Array.from(pools).forEach(function (_ref) {
      var poolName = _ref[0],
        handlers = _ref[1];
      var snapshot = handlers.slice();
      if (snapshot.length === 0) return;
      if (poolName !== 'default') {
        snapshot[snapshot.length - 1](event);
        return;
      }
      var called = new Set();
      for (var i = snapshot.length - 1; i >= 0; i -= 1) {
        if (!called.has(snapshot[i])) {
          called.add(snapshot[i]);
          snapshot[i](event);
        }
      }
    });
  };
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
function sub(name, handlers, _temp) {
  var _ref2 = _temp === void 0 ? {} : _temp,
    _ref2$pool = _ref2.pool,
    pool = _ref2$pool === void 0 ? 'default' : _ref2$pool,
    target = _ref2.target;
  if (!(0, _isBrowser.default)()) return;
  var node = normalizeTarget(target);
  var events = targets.get(node);
  if (!events) {
    events = new Map();
    targets.set(node, events);
  }
  var entry = events.get(name);
  if (!entry) {
    var pools = new Map();
    entry = {
      pools: pools,
      emitter: createEmitter(pools)
    };
    events.set(name, entry);
    node.addEventListener(name, entry.emitter, true);
  }
  entry.pools.set(pool, [].concat(entry.pools.get(pool) || [], normalizeHandlers(handlers)));
}

/**
 * Unsubscribes handlers from an event, parameters should match ones that were passed to `sub()`.
 */
function unsub(name, handlers, _temp2) {
  var _ref3 = _temp2 === void 0 ? {} : _temp2,
    _ref3$pool = _ref3.pool,
    pool = _ref3$pool === void 0 ? 'default' : _ref3$pool,
    target = _ref3.target;
  if (!(0, _isBrowser.default)()) return;
  var node = normalizeTarget(target);
  var events = targets.get(node);
  var entry = events && events.get(name);
  if (!entry || !entry.pools.has(pool)) return;
  var removal = normalizeHandlers(handlers);
  var remaining = entry.pools.get(pool).filter(function (handler) {
    return !removal.includes(handler);
  });
  if (remaining.length > 0) {
    entry.pools.set(pool, remaining);
    return;
  }
  entry.pools.delete(pool);
  if (entry.pools.size === 0) {
    node.removeEventListener(name, entry.emitter, true);
    events.delete(name);
    if (events.size === 0) {
      targets.delete(node);
    }
  }
}
var _default = exports.default = {
  sub: sub,
  unsub: unsub
};