"use client";

import * as React from 'react';
import eventStack from '../eventStack';
import isRefObject from '../isRefObject';
import useEventCallback from './useEventCallback';

/**
 * Subscribes to an event on a document, a window or a DOM node via `eventStack` while the component
 * is mounted. Events are listened in the capture phase.
 *
 * @param {string} name - An event name.
 * @param {Function} handler - An event handler, it can change on every render.
 * @param {Object} [options]
 * @param {Boolean} [options.enabled=true] - Subscribes only when "true".
 * @param {String} [options.pool='default'] - An event pool, see `eventStack`.
 * @param {'document'|'window'|EventTarget|React.RefObject} [options.target='document']
 */
export default function useEventStack(name, handler, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options,
    _options$enabled = _options.enabled,
    enabled = _options$enabled === void 0 ? true : _options$enabled,
    _options$pool = _options.pool,
    pool = _options$pool === void 0 ? 'default' : _options$pool,
    target = _options.target;
  var stableHandler = useEventCallback(handler);
  React.useEffect(function () {
    if (!enabled) {
      return;
    }
    var node = isRefObject(target) ? target.current : target;
    eventStack.sub(name, stableHandler, {
      pool: pool,
      target: node
    });
    return function () {
      eventStack.unsub(name, stableHandler, {
        pool: pool,
        target: node
      });
    };
  }, [enabled, name, pool, target, stableHandler]);
}