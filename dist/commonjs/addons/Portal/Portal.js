"use strict";
"use client";

var _interopRequireWildcard = require("@babel/runtime/helpers/interopRequireWildcard").default;
var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault").default;
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _isElement2 = _interopRequireDefault(require("lodash/isElement"));
var _invoke2 = _interopRequireDefault(require("lodash/invoke"));
var _keyboardKey = _interopRequireDefault(require("keyboard-key"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var React = _interopRequireWildcard(require("react"));
var _lib = require("../../lib");
var _useTrigger2 = _interopRequireDefault(require("./utils/useTrigger"));
var _PortalInner = _interopRequireDefault(require("./PortalInner"));
/**
 * A component that allows you to render children outside their parent.
 * @see Modal
 * @see Popup
 * @see Dimmer
 * @see Confirm
 */
function Portal(props) {
  var children = props.children,
    _props$closeOnDocumen = props.closeOnDocumentClick,
    closeOnDocumentClick = _props$closeOnDocumen === void 0 ? true : _props$closeOnDocumen,
    _props$closeOnEscape = props.closeOnEscape,
    closeOnEscape = _props$closeOnEscape === void 0 ? true : _props$closeOnEscape,
    closeOnPortalMouseLeave = props.closeOnPortalMouseLeave,
    closeOnTriggerBlur = props.closeOnTriggerBlur,
    closeOnTriggerClick = props.closeOnTriggerClick,
    closeOnTriggerMouseLeave = props.closeOnTriggerMouseLeave,
    _props$eventPool = props.eventPool,
    eventPool = _props$eventPool === void 0 ? 'default' : _props$eventPool,
    mountNode = props.mountNode,
    mouseEnterDelay = props.mouseEnterDelay,
    mouseLeaveDelay = props.mouseLeaveDelay,
    _props$openOnTriggerC = props.openOnTriggerClick,
    openOnTriggerClick = _props$openOnTriggerC === void 0 ? true : _props$openOnTriggerC,
    openOnTriggerFocus = props.openOnTriggerFocus,
    openOnTriggerMouseEnter = props.openOnTriggerMouseEnter,
    _props$hideOnScroll = props.hideOnScroll,
    hideOnScroll = _props$hideOnScroll === void 0 ? false : _props$hideOnScroll;
  var _useAutoControlledVal = (0, _lib.useAutoControlledValue)({
      state: props.open,
      defaultState: props.defaultOpen,
      initialState: false
    }),
    open = _useAutoControlledVal[0],
    setOpen = _useAutoControlledVal[1];
  var contentRef = React.useRef();
  var _useTrigger = (0, _useTrigger2.default)(props.trigger, props.triggerRef),
    triggerRef = _useTrigger[0],
    trigger = _useTrigger[1];
  var mouseEnterTimer = React.useRef();
  var mouseLeaveTimer = React.useRef();
  var latestDocumentMouseDownEvent = React.useRef();

  // ----------------------------------------
  // Behavior
  // ----------------------------------------

  var openPortal = function openPortal(e) {
    setOpen(true);
    (0, _invoke2.default)(props, 'onOpen', e, (0, _extends2.default)({}, props, {
      open: true
    }));
  };
  var openPortalWithTimeout = function openPortalWithTimeout(e, delay) {
    // React wipes the entire event object and suggests using e.persist() if
    // you need the event for async access. However, even with e.persist
    // certain required props (e.g. currentTarget) are null so we're forced to clone.
    var eventClone = (0, _extends2.default)({}, e);
    return setTimeout(function () {
      return openPortal(eventClone);
    }, delay || 0);
  };
  var closePortal = (0, _lib.useEventCallback)(function (e) {
    setOpen(false);
    (0, _invoke2.default)(props, 'onClose', e, (0, _extends2.default)({}, props, {
      open: false
    }));
  });
  var closePortalWithTimeout = function closePortalWithTimeout(e, delay) {
    // React wipes the entire event object and suggests using e.persist() if
    // you need the event for async access. However, even with e.persist
    // certain required props (e.g. currentTarget) are null so we're forced to clone.
    var eventClone = (0, _extends2.default)({}, e);
    return setTimeout(function () {
      return closePortal(eventClone);
    }, delay || 0);
  };

  // ----------------------------------------
  // Document Event Handlers
  // ----------------------------------------

  React.useEffect(function () {
    // Clean up timers
    clearTimeout(mouseEnterTimer.current);
    clearTimeout(mouseLeaveTimer.current);
  }, []);
  var handleDocumentMouseDown = function handleDocumentMouseDown(e) {
    latestDocumentMouseDownEvent.current = e;
  };
  var handleDocumentClick = function handleDocumentClick(e) {
    var _contentRef$current;
    var currentMouseDownEvent = latestDocumentMouseDownEvent.current;
    latestDocumentMouseDownEvent.current = null;

    // event happened in trigger (delegate to trigger handlers)
    var isInsideTrigger = (0, _lib.doesNodeContainClick)(triggerRef.current, e);
    // event originated in the portal but was ended outside
    var isOriginatedFromPortal = currentMouseDownEvent && (0, _lib.doesNodeContainClick)(contentRef.current, currentMouseDownEvent);
    // event happened in the portal
    var isInsidePortal = (0, _lib.doesNodeContainClick)(contentRef.current, e);
    if (!((_contentRef$current = contentRef.current) != null && _contentRef$current.contains) ||
    // no portal
    isInsideTrigger || isOriginatedFromPortal || isInsidePortal) {
      return;
    } // ignore the click

    if (closeOnDocumentClick) {
      closePortal(e);
    }
  };
  var handleEscape = function handleEscape(e) {
    if (!closeOnEscape) {
      return;
    }
    if (_keyboardKey.default.getCode(e) !== _keyboardKey.default.Escape) {
      return;
    }
    closePortal(e);
  };

  // ----------------------------------------
  // Component Event Handlers
  // ----------------------------------------

  React.useEffect(function () {
    if (!hideOnScroll) {
      return;
    }
    var handleScroll = function handleScroll(e) {
      // Do not hide the popup when scroll comes from inside the popup
      // https://github.com/Semantic-Org/Semantic-UI-React/issues/4305
      if ((0, _isElement2.default)(e.target) && contentRef.current.contains(e.target)) {
        return;
      }
      closePortal(e);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return function () {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [closePortal, hideOnScroll]);
  var handlePortalMouseLeave = function handlePortalMouseLeave(e) {
    if (!closeOnPortalMouseLeave) {
      return;
    }

    // Do not close the portal when 'mouseleave' is triggered by children
    if (e.target !== contentRef.current) {
      return;
    }
    mouseLeaveTimer.current = closePortalWithTimeout(e, mouseLeaveDelay);
  };
  var handlePortalMouseEnter = function handlePortalMouseEnter() {
    // In order to enable mousing from the trigger to the portal, we need to
    // clear the mouseleave timer that was set when leaving the trigger.
    if (!closeOnPortalMouseLeave) {
      return;
    }
    clearTimeout(mouseLeaveTimer.current);
  };
  var handleTriggerBlur = function handleTriggerBlur(e) {
    for (var _len = arguments.length, rest = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      rest[_key - 1] = arguments[_key];
    }
    // Call original event handler
    _invoke2.default.apply(void 0, [trigger, 'props.onBlur', e].concat(rest));

    // IE 11 doesn't work with relatedTarget in blur events
    var target = e.relatedTarget || document.activeElement;
    // do not close if focus is given to the portal
    var didFocusPortal = (0, _invoke2.default)(contentRef.current, 'contains', target);
    if (!closeOnTriggerBlur || didFocusPortal) {
      return;
    }
    closePortal(e);
  };
  var handleTriggerClick = function handleTriggerClick(e) {
    for (var _len2 = arguments.length, rest = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      rest[_key2 - 1] = arguments[_key2];
    }
    // Call original event handler
    _invoke2.default.apply(void 0, [trigger, 'props.onClick', e].concat(rest));
    if (open && closeOnTriggerClick) {
      closePortal(e);
    } else if (!open && openOnTriggerClick) {
      openPortal(e);
    }
  };
  var handleTriggerFocus = function handleTriggerFocus(e) {
    for (var _len3 = arguments.length, rest = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      rest[_key3 - 1] = arguments[_key3];
    }
    // Call original event handler
    _invoke2.default.apply(void 0, [trigger, 'props.onFocus', e].concat(rest));
    if (!openOnTriggerFocus) {
      return;
    }
    openPortal(e);
  };
  var handleTriggerMouseLeave = function handleTriggerMouseLeave(e) {
    clearTimeout(mouseEnterTimer.current);

    // Call original event handler
    for (var _len4 = arguments.length, rest = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
      rest[_key4 - 1] = arguments[_key4];
    }
    _invoke2.default.apply(void 0, [trigger, 'props.onMouseLeave', e].concat(rest));
    if (!closeOnTriggerMouseLeave) {
      return;
    }
    mouseLeaveTimer.current = closePortalWithTimeout(e, mouseLeaveDelay);
  };
  var handleTriggerMouseEnter = function handleTriggerMouseEnter(e) {
    clearTimeout(mouseLeaveTimer.current);

    // Call original event handler
    for (var _len5 = arguments.length, rest = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
      rest[_key5 - 1] = arguments[_key5];
    }
    _invoke2.default.apply(void 0, [trigger, 'props.onMouseEnter', e].concat(rest));
    if (!openOnTriggerMouseEnter) {
      return;
    }
    mouseEnterTimer.current = openPortalWithTimeout(e, mouseEnterDelay);
  };

  // ----------------------------------------
  // Document Event Listeners
  // ----------------------------------------

  // Heads up! Events are listened in a capture phase on a document, "mouseenter" and "mouseleave" are
  // listened on the portal content as they do not bubble.
  (0, _lib.useEventStack)('mouseleave', handlePortalMouseLeave, {
    enabled: open,
    pool: eventPool,
    target: contentRef
  });
  (0, _lib.useEventStack)('mouseenter', handlePortalMouseEnter, {
    enabled: open,
    pool: eventPool,
    target: contentRef
  });
  (0, _lib.useEventStack)('mousedown', handleDocumentMouseDown, {
    enabled: open,
    pool: eventPool
  });
  (0, _lib.useEventStack)('click', handleDocumentClick, {
    enabled: open,
    pool: eventPool
  });
  (0, _lib.useEventStack)('keydown', handleEscape, {
    enabled: open,
    pool: eventPool
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, open && /*#__PURE__*/React.createElement(_PortalInner.default, {
    mountNode: mountNode,
    onMount: function onMount() {
      return (0, _invoke2.default)(props, 'onMount', null, props);
    },
    onUnmount: function onUnmount() {
      return (0, _invoke2.default)(props, 'onUnmount', null, props);
    },
    ref: contentRef
  }, children), trigger && /*#__PURE__*/React.cloneElement(trigger, {
    onBlur: handleTriggerBlur,
    onClick: handleTriggerClick,
    onFocus: handleTriggerFocus,
    onMouseLeave: handleTriggerMouseLeave,
    onMouseEnter: handleTriggerMouseEnter,
    ref: triggerRef
  }));
}
Portal.handledProps = ["children", "closeOnDocumentClick", "closeOnEscape", "closeOnPortalMouseLeave", "closeOnTriggerBlur", "closeOnTriggerClick", "closeOnTriggerMouseLeave", "defaultOpen", "eventPool", "hideOnScroll", "mountNode", "mouseEnterDelay", "mouseLeaveDelay", "onClose", "onMount", "onOpen", "onUnmount", "open", "openOnTriggerClick", "openOnTriggerFocus", "openOnTriggerMouseEnter", "trigger", "triggerRef"];
Portal.displayName = 'Portal';
Portal.propTypes = process.env.NODE_ENV !== "production" ? {
  /** Primary content. */
  children: _propTypes.default.node.isRequired,
  /** Controls whether or not the portal should close when the document is clicked. */
  closeOnDocumentClick: _propTypes.default.bool,
  /** Controls whether or not the portal should close when escape is pressed is displayed. */
  closeOnEscape: _propTypes.default.bool,
  /**
   * Controls whether or not the portal should close when mousing out of the portal.
   * NOTE: This will prevent `closeOnTriggerMouseLeave` when mousing over the
   * gap from the trigger to the portal.
   */
  closeOnPortalMouseLeave: _propTypes.default.bool,
  /** Controls whether or not the portal should close on blur of the trigger. */
  closeOnTriggerBlur: _propTypes.default.bool,
  /** Controls whether or not the portal should close on click of the trigger. */
  closeOnTriggerClick: _propTypes.default.bool,
  /** Controls whether or not the portal should close when mousing out of the trigger. */
  closeOnTriggerMouseLeave: _propTypes.default.bool,
  /** Initial value of open. */
  defaultOpen: _propTypes.default.bool,
  /** Event pool namespace that is used to handle component events */
  eventPool: _propTypes.default.string,
  /** Hide the Popup when scrolling the window. */
  hideOnScroll: _propTypes.default.bool,
  /** The node where the portal should mount. */
  mountNode: _propTypes.default.any,
  /** Milliseconds to wait before opening on mouse over */
  mouseEnterDelay: _propTypes.default.number,
  /** Milliseconds to wait before closing on mouse leave */
  mouseLeaveDelay: _propTypes.default.number,
  /**
   * Called when a close event happens
   *
   * @param {SyntheticEvent} event - React's original SyntheticEvent.
   * @param {object} data - All props.
   */
  onClose: _propTypes.default.func,
  /**
   * Called when the portal is mounted on the DOM.
   *
   * @param {null}
   * @param {object} data - All props.
   */
  onMount: _propTypes.default.func,
  /**
   * Called when an open event happens
   *
   * @param {SyntheticEvent} event - React's original SyntheticEvent.
   * @param {object} data - All props.
   */
  onOpen: _propTypes.default.func,
  /**
   * Called when the portal is unmounted from the DOM.
   *
   * @param {null}
   * @param {object} data - All props.
   */
  onUnmount: _propTypes.default.func,
  /** Controls whether or not the portal is displayed. */
  open: _propTypes.default.bool,
  /** Controls whether or not the portal should open when the trigger is clicked. */
  openOnTriggerClick: _propTypes.default.bool,
  /** Controls whether or not the portal should open on focus of the trigger. */
  openOnTriggerFocus: _propTypes.default.bool,
  /** Controls whether or not the portal should open when mousing over the trigger. */
  openOnTriggerMouseEnter: _propTypes.default.bool,
  /** Element to be rendered in-place where the portal is defined. */
  trigger: _propTypes.default.node,
  /** Called with a ref to the trigger node. */
  triggerRef: _lib.customPropTypes.ref
} : {};
Portal.Inner = _PortalInner.default;
var _default = exports.default = Portal;