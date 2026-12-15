"use strict";
"use client";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
exports.__esModule = true;
exports.default = useEventListener;
var React = _interopRequireWildcard(require("react"));
var _isRefObject = _interopRequireDefault(require("../isRefObject"));
var _useEventCallback = _interopRequireDefault(require("./useEventCallback"));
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
function useEventListener(name, handler, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options,
    _options$capture = _options.capture,
    capture = _options$capture === void 0 ? false : _options$capture,
    _options$enabled = _options.enabled,
    enabled = _options$enabled === void 0 ? true : _options$enabled,
    target = _options.target;
  var stableHandler = (0, _useEventCallback.default)(handler);
  React.useEffect(function () {
    if (!enabled) {
      return;
    }
    var node = ((0, _isRefObject.default)(target) ? target.current : target) || document;
    node.addEventListener(name, stableHandler, capture);
    return function () {
      node.removeEventListener(name, stableHandler, capture);
    };
  }, [capture, enabled, name, target, stableHandler]);
}