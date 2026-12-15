"use strict";
"use client";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
exports.__esModule = true;
exports.default = PopupPositioner;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var React = _interopRequireWildcard(require("react"));
var _react2 = require("@floating-ui/react");
var _shallowequal = _interopRequireDefault(require("shallowequal"));
var _lib = require("../../../lib");
/**
 * Converts the "offset" prop of Popup, that is accepted in Popper.js format, to a Floating UI middleware.
 *
 * @param {Array|Function} offset - `[skidding, distance]` or a function that returns it.
 */
function createOffsetMiddleware(offset) {
  if (typeof offset === 'function') {
    return (0, _react2.offset)(function (_ref) {
      var placement = _ref.placement,
        rects = _ref.rects;
      var _ref2 = offset({
          placement: placement,
          popper: rects.floating,
          reference: rects.reference
        }) || [],
        _ref2$ = _ref2[0],
        skidding = _ref2$ === void 0 ? 0 : _ref2$,
        _ref2$2 = _ref2[1],
        distance = _ref2$2 === void 0 ? 0 : _ref2$2;
      return {
        crossAxis: skidding,
        mainAxis: distance
      };
    });
  }
  var _offset$ = offset[0],
    skidding = _offset$ === void 0 ? 0 : _offset$,
    _offset$2 = offset[1],
    distance = _offset$2 === void 0 ? 0 : _offset$2;
  return (0, _react2.offset)({
    crossAxis: skidding,
    mainAxis: distance
  });
}

/**
 * Performs a position update when "dependencies" are not shallow equal.
 *
 * @param {Array} dependencies
 * @param {Function} update
 */
function usePositioningEffect(dependencies, update) {
  var previousDependencies = (0, _lib.usePrevious)(dependencies);
  (0, _lib.useIsomorphicLayoutEffect)(function () {
    update();
  }, [(0, _shallowequal.default)(previousDependencies, dependencies)]);
}

/**
 * Positions its content relatively to a reference element, it passes props to a render function that
 * should be applied to an element that will be positioned.
 *
 * @param {Object} props
 * @param {Function} props.children - A render function, receives `{ placement, ref, style }`.
 * @param {Array} [props.dependencies] - A position will be updated if they are changed.
 * @param {Boolean} props.eventsEnabled - Updates a position on scroll and resize events.
 * @param {Array|Function} [props.offset]
 * @param {Boolean} props.pinned - Disables automatic repositioning.
 * @param {String} props.placement
 * @param {Array} [props.middleware] - Additional Floating UI middleware.
 * @param {Object} props.referenceElement - An element or a virtual element.
 * @param {Boolean} props.syncZIndex - Copies "z-index" of the content to a positioned element.
 * @param {Boolean} props.positionFixed
 */
function PopupPositioner(props) {
  var children = props.children,
    dependencies = props.dependencies,
    eventsEnabled = props.eventsEnabled,
    _props$middleware = props.middleware,
    middleware = _props$middleware === void 0 ? [] : _props$middleware,
    offset = props.offset,
    pinned = props.pinned,
    initialPlacement = props.placement,
    positionFixed = props.positionFixed,
    referenceElement = props.referenceElement,
    syncZIndex = props.syncZIndex;
  var _useFloating = (0, _react2.useFloating)({
      middleware: [offset && createOffsetMiddleware(offset), !pinned && (0, _react2.flip)(), offset && (0, _react2.shift)()].concat(middleware).filter(Boolean),
      placement: initialPlacement,
      strategy: positionFixed ? 'fixed' : 'absolute',
      whileElementsMounted: eventsEnabled ? _react2.autoUpdate : undefined
    }),
    floatingStyles = _useFloating.floatingStyles,
    placement = _useFloating.placement,
    refs = _useFloating.refs,
    update = _useFloating.update;
  var _React$useState = React.useState(),
    zIndex = _React$useState[0],
    setZIndex = _React$useState[1];
  (0, _lib.useIsomorphicLayoutEffect)(function () {
    refs.setPositionReference(referenceElement);
  }, [refs, referenceElement]);
  usePositioningEffect(dependencies, update);

  // We are syncing zIndex from `.ui.popup` to avoid layering issues as in SUIR we are using an additional
  // `div` for positioning
  // https://github.com/Semantic-Org/Semantic-UI-React/issues/4083
  (0, _lib.useIsomorphicLayoutEffect)(function () {
    var _refs$floating$curren;
    var content = (_refs$floating$curren = refs.floating.current) == null ? void 0 : _refs$floating$curren.firstChild;
    if (syncZIndex && content) {
      setZIndex(window.getComputedStyle(content).zIndex);
    }
  }, []);
  return children({
    placement: placement,
    ref: refs.setFloating,
    style: syncZIndex && zIndex ? (0, _extends2.default)({}, floatingStyles, {
      zIndex: zIndex
    }) : floatingStyles
  });
}