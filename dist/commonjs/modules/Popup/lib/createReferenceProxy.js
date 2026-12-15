"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
exports.__esModule = true;
exports.default = void 0;
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _memoize2 = _interopRequireDefault(require("lodash/memoize"));
var _invoke2 = _interopRequireDefault(require("lodash/invoke"));
var _lib = require("../../../lib");
var ReferenceProxy = /*#__PURE__*/function () {
  function ReferenceProxy(refObject) {
    this.ref = refObject;
  }
  var _proto = ReferenceProxy.prototype;
  _proto.getBoundingClientRect = function getBoundingClientRect() {
    return (0, _invoke2.default)(this.ref.current, 'getBoundingClientRect') || {};
  };
  (0, _createClass2.default)(ReferenceProxy, [{
    key: "clientWidth",
    get: function get() {
      return this.getBoundingClientRect().width;
    }
  }, {
    key: "clientHeight",
    get: function get() {
      return this.getBoundingClientRect().height;
    }
  }, {
    key: "parentNode",
    get: function get() {
      return this.ref.current ? this.ref.current.parentNode : undefined;
    }
  }, {
    key: "contextElement",
    get: function get() {
      return this.ref.current;
    }
  }]);
  return ReferenceProxy;
}();
/**
 * Floating UI does not support ref objects from `createRef()` as a reference. If we will pass
 * directly `ref`, `ref.current` will be `null` at the render process. We use memoize to keep the
 * same reference between renders.
 *
 * @see https://floating-ui.com/docs/virtual-elements
 */
var createReferenceProxy = (0, _memoize2.default)(function (reference) {
  return new ReferenceProxy((0, _lib.isRefObject)(reference) ? reference : {
    current: reference
  });
});
var _default = exports.default = createReferenceProxy;