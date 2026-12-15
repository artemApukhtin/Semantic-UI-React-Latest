"use strict";
"use client";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
exports.__esModule = true;
exports.default = usePortalElement;
var React = _interopRequireWildcard(require("react"));
var _lib = require("../../lib");
var REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref');

/**
 * Assigns merged ref to an existing element is possible or wraps it with an additional "div".
 *
 * @param {React.ReactNode} node
 * @param {React.Ref} userRef
 */
function usePortalElement(node, userRef) {
  var ref = (0, _lib.useMergedRefs)((0, _lib.getElementRef)(node), userRef);
  if ( /*#__PURE__*/React.isValidElement(node)) {
    var _node$type;
    if (((_node$type = node.type) == null ? void 0 : _node$type.$$typeof) === REACT_FORWARD_REF_TYPE) {
      return /*#__PURE__*/React.cloneElement(node, {
        ref: ref
      });
    }
    if (typeof node.type === 'string') {
      return /*#__PURE__*/React.cloneElement(node, {
        ref: ref
      });
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    "data-suir-portal": "true",
    ref: ref
  }, node);
}
usePortalElement.handledProps = [];