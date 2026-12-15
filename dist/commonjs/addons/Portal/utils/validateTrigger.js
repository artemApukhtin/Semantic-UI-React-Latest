"use strict";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
exports.__esModule = true;
exports.default = validateTrigger;
var React = _interopRequireWildcard(require("react"));
/**
 * Asserts that a passed element can be used cloned a props will be applied properly.
 */
function validateTrigger(element) {
  React.Children.only(element);
  if (element.type === React.Fragment) {
    throw new Error('An "React.Fragment" cannot be used as a `trigger`.');
  }
}