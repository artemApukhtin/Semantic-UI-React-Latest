"use strict";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
exports.__esModule = true;
exports.default = getElementRef;
var React = _interopRequireWildcard(require("react"));
var isReact19OrNewer = parseInt(React.version, 10) >= 19;

/**
 * Returns the `ref` of a React element in a way that works for React 17-19.
 * React 19 stores the ref in `element.props.ref` and `element.ref` is deprecated: reading it logs a
 * warning in development, so it's never accessed there.
 *
 * @param {React.ReactNode} element
 * @return {React.Ref|undefined}
 */
function getElementRef(element) {
  if (! /*#__PURE__*/React.isValidElement(element)) return undefined;
  return isReact19OrNewer ? element.props.ref : element.ref;
}