"use client";

import * as React from 'react';
import isRefObject from '../isRefObject';
import useEventCallback from './useEventCallback';

/**
 * Adds an event listener to a document, a window or a DOM node while the component is mounted.
 *
 * @param {string} name - An event name.
 * @param {Function} handler - An event handler, it can change on every render.
 * @param {Object} [options]
 * @param {Boolean} [options.enabled=true] - Listens only when "true".
 * @param {Boolean} [options.capture=false] - Listens in the capture phase.
 * @param {EventTarget|React.RefObject} [options.target=document] - An event target or a ref to it.
 */
export default function useEventListener(name, handler, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options,
    _options$capture = _options.capture,
    capture = _options$capture === void 0 ? false : _options$capture,
    _options$enabled = _options.enabled,
    enabled = _options$enabled === void 0 ? true : _options$enabled,
    target = _options.target;
  var stableHandler = useEventCallback(handler);
  React.useEffect(function () {
    if (!enabled) {
      return;
    }
    var node = (isRefObject(target) ? target.current : target) || document;
    node.addEventListener(name, stableHandler, capture);
    return function () {
      node.removeEventListener(name, stableHandler, capture);
    };
  }, [capture, enabled, name, target, stableHandler]);
}