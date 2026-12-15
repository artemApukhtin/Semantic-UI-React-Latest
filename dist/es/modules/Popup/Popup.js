"use client";

import _extends from "@babel/runtime/helpers/esm/extends";
import _without from "lodash-es/without";
import _isUndefined from "lodash-es/isUndefined";
import _isNil from "lodash-es/isNil";
import _invoke from "lodash-es/invoke";
import _pick from "lodash-es/pick";
import _reduce from "lodash-es/reduce";
import _includes from "lodash-es/includes";
import _isArray from "lodash-es/isArray";
import cx from 'clsx';
import PropTypes from 'prop-types';
import * as React from 'react';
import { childrenUtils, createHTMLDivision, customPropTypes, getComponentType, getUnhandledProps, SUI, getKeyOnly, getKeyOrValueAndKey, useMergedRefs } from '../../lib';
import Portal from '../../addons/Portal';
import { placementMapping, positions, positionsMapping } from './lib/positions';
import createReferenceProxy from './lib/createReferenceProxy';
import PopupPositioner from './lib/PopupPositioner';
import PopupContent from './PopupContent';
import PopupHeader from './PopupHeader';
/**
 * Calculates props specific for Portal component.
 *
 * @param {Object} props
 */
function getPortalProps(props) {
  var _props$on;
  var portalProps = {};
  var on = (_props$on = props.on) != null ? _props$on : ['click', 'hover'];
  var normalizedOn = _isArray(on) ? on : [on];
  if (props.hoverable) {
    portalProps.closeOnPortalMouseLeave = true;
    portalProps.mouseLeaveDelay = 300;
  }
  if (_includes(normalizedOn, 'hover')) {
    portalProps.openOnTriggerClick = false;
    portalProps.closeOnTriggerClick = false;
    portalProps.openOnTriggerMouseEnter = true;
    portalProps.closeOnTriggerMouseLeave = true;
    // Taken from SUI: https://git.io/vPmCm
    portalProps.mouseLeaveDelay = 70;
    portalProps.mouseEnterDelay = 50;
  }
  if (_includes(normalizedOn, 'click')) {
    portalProps.openOnTriggerClick = true;
    portalProps.closeOnTriggerClick = true;
    portalProps.closeOnDocumentClick = true;
  }
  if (_includes(normalizedOn, 'focus')) {
    portalProps.openOnTriggerFocus = true;
    portalProps.closeOnTriggerBlur = true;
  }
  return portalProps;
}

/**
 * Splits props for Portal & Popup.
 *
 * @param {Object} unhandledProps
 * @param {Boolean} disabled
 */
function partitionPortalProps(unhandledProps, disabled) {
  if (disabled) {
    return {};
  }
  var contentRestProps = _reduce(unhandledProps, function (acc, val, key) {
    if (!_includes(Portal.handledProps, key)) acc[key] = val;
    return acc;
  }, {});
  var portalRestProps = _pick(unhandledProps, Portal.handledProps);
  return {
    contentRestProps: contentRestProps,
    portalRestProps: portalRestProps
  };
}

/**
 * A Popup displays additional information on top of a page.
 */
var Popup = /*#__PURE__*/React.forwardRef(function (props, ref) {
  var _popper$style;
  var basic = props.basic,
    className = props.className,
    content = props.content,
    context = props.context,
    children = props.children,
    _props$disabled = props.disabled,
    disabled = _props$disabled === void 0 ? false : _props$disabled,
    _props$eventsEnabled = props.eventsEnabled,
    eventsEnabled = _props$eventsEnabled === void 0 ? true : _props$eventsEnabled,
    flowing = props.flowing,
    header = props.header,
    _props$hideOnScroll = props.hideOnScroll,
    hideOnScroll = _props$hideOnScroll === void 0 ? false : _props$hideOnScroll,
    inverted = props.inverted,
    offset = props.offset,
    _props$pinned = props.pinned,
    pinned = _props$pinned === void 0 ? false : _props$pinned,
    popper = props.popper,
    popperDependencies = props.popperDependencies,
    popperMiddleware = props.popperMiddleware,
    _props$position = props.position,
    position = _props$position === void 0 ? 'top left' : _props$position,
    positionFixed = props.positionFixed,
    size = props.size,
    style = props.style,
    trigger = props.trigger,
    wide = props.wide;
  var unhandledProps = getUnhandledProps(Popup, props);
  var _partitionPortalProps = partitionPortalProps(unhandledProps, disabled),
    contentRestProps = _partitionPortalProps.contentRestProps,
    portalRestProps = _partitionPortalProps.portalRestProps;
  var elementRef = useMergedRefs(ref);
  var triggerRef = React.useRef();

  // ----------------------------------------
  // Handlers
  // ----------------------------------------

  var handleClose = function handleClose(e) {
    _invoke(props, 'onClose', e, _extends({}, props, {
      open: false
    }));
  };
  var handleOpen = function handleOpen(e) {
    _invoke(props, 'onOpen', e, _extends({}, props, {
      open: true
    }));
  };
  var handlePortalMount = function handlePortalMount(e) {
    _invoke(props, 'onMount', e, props);
  };
  var handlePortalUnmount = function handlePortalUnmount(e) {
    _invoke(props, 'onUnmount', e, props);
  };

  // ----------------------------------------
  // Render
  // ----------------------------------------

  var renderBody = function renderBody(_ref) {
    var popperPlacement = _ref.placement,
      popperRef = _ref.ref,
      popperStyle = _ref.style;
    var classes = cx('ui', placementMapping[popperPlacement], size, getKeyOrValueAndKey(wide, 'wide'), getKeyOnly(basic, 'basic'), getKeyOnly(flowing, 'flowing'), getKeyOnly(inverted, 'inverted'), 'popup transition visible', className);
    var ElementType = getComponentType(props);
    var styles = _extends({
      // Heads up! We need default styles to get working correctly `flowing`
      left: 'auto',
      right: 'auto',
      // This is required to be properly positioned inside wrapping `div`
      position: 'initial'
    }, style);
    var innerElement = /*#__PURE__*/React.createElement(ElementType, _extends({}, contentRestProps, {
      className: classes,
      style: styles,
      ref: elementRef
    }), childrenUtils.isNil(children) ? /*#__PURE__*/React.createElement(React.Fragment, null, PopupHeader.create(header, {
      autoGenerateKey: false
    }), PopupContent.create(content, {
      autoGenerateKey: false
    })) : children);

    // Heads up!
    // A wrapping `div` there is required as positioning does not handle margins that are
    // defined by SUI CSS. It also means that this `div` will be positioned instead of `content`.
    return createHTMLDivision(popper || {}, {
      overrideProps: {
        children: innerElement,
        ref: popperRef,
        style: _extends({
          // Fixes layout for floated elements
          // https://github.com/Semantic-Org/Semantic-UI-React/issues/4092
          display: 'flex'
        }, popperStyle)
      }
    });
  };
  renderBody.handledProps = [];
  if (disabled) {
    return trigger;
  }
  var referenceElement = createReferenceProxy(_isNil(context) ? triggerRef : context);
  var mergedPortalProps = _extends({}, getPortalProps(props), portalRestProps);
  return /*#__PURE__*/React.createElement(Portal, _extends({}, mergedPortalProps, {
    onClose: handleClose,
    onMount: handlePortalMount,
    onOpen: handleOpen,
    onUnmount: handlePortalUnmount,
    trigger: trigger,
    triggerRef: triggerRef,
    hideOnScroll: hideOnScroll
  }), /*#__PURE__*/React.createElement(PopupPositioner, {
    dependencies: popperDependencies,
    eventsEnabled: !!eventsEnabled,
    middleware: popperMiddleware,
    offset: offset,
    pinned: pinned,
    placement: positionsMapping[position],
    positionFixed: positionFixed,
    referenceElement: referenceElement
    // if zIndex defined in <Popup popper={{ style: {} }} /> there is no sense to override it
    ,
    syncZIndex: _isUndefined(popper == null || (_popper$style = popper.style) == null ? void 0 : _popper$style.zIndex)
  }, renderBody));
});
Popup.handledProps = ["as", "basic", "children", "className", "content", "context", "disabled", "eventsEnabled", "flowing", "header", "hideOnScroll", "hoverable", "inverted", "offset", "on", "onClose", "onMount", "onOpen", "onUnmount", "pinned", "popper", "popperDependencies", "popperMiddleware", "position", "positionFixed", "size", "style", "trigger", "wide"];
Popup.displayName = 'Popup';
Popup.propTypes = process.env.NODE_ENV !== "production" ? {
  /** An element type to render as (string or function). */
  as: PropTypes.elementType,
  /** Display the popup without the pointing arrow. */
  basic: PropTypes.bool,
  /** Primary content. */
  children: PropTypes.node,
  /** Additional classes. */
  className: PropTypes.string,
  /** Simple text content for the popover. */
  content: customPropTypes.itemShorthand,
  /** Existing element the pop-up should be bound to. */
  context: PropTypes.oneOfType([PropTypes.object, customPropTypes.refObject]),
  /** A disabled popup only renders its trigger. */
  disabled: PropTypes.bool,
  /** Updates the position of the popup on scroll and resize events. */
  eventsEnabled: PropTypes.bool,
  /** A flowing Popup has no maximum width and continues to flow to fit its content. */
  flowing: PropTypes.bool,
  /** Takes up the entire width of its offset container. */
  // TODO: implement the Popup fluid layout
  // fluid: PropTypes.bool,

  /** Header displayed above the content in bold. */
  header: customPropTypes.itemShorthand,
  /** Hide the Popup when scrolling the window. */
  hideOnScroll: PropTypes.bool,
  /** Whether the popup should not close on hover. */
  hoverable: PropTypes.bool,
  /** Invert the colors of the Popup. */
  inverted: PropTypes.bool,
  /**
   * Offset values in px unit to apply to rendered popup. The basic offset accepts an
   * array with two numbers in the form [skidding, distance]:
   * - `skidding` displaces the Popup along the reference element
   * - `distance` displaces the Popup away from, or toward, the reference element in the direction of its placement. A positive number displaces it further away, while a negative number lets it overlap the reference.
   *
   * A function receives `{ placement, popper, reference }` and should return the same array.
   */
  offset: PropTypes.oneOfType([PropTypes.func, PropTypes.arrayOf(PropTypes.number)]),
  /** Events triggering the popup. */
  on: PropTypes.oneOfType([PropTypes.oneOf(['hover', 'click', 'focus']), PropTypes.arrayOf(PropTypes.oneOf(['hover', 'click', 'focus']))]),
  /**
   * Called when a close event happens.
   *
   * @param {SyntheticEvent} event - React's original SyntheticEvent.
   * @param {object} data - All props.
   */
  onClose: PropTypes.func,
  /**
   * Called when the portal is mounted on the DOM.
   *
   * @param {null}
   * @param {object} data - All props.
   */
  onMount: PropTypes.func,
  /**
   * Called when an open event happens.
   *
   * @param {SyntheticEvent} event - React's original SyntheticEvent.
   * @param {object} data - All props.
   */
  onOpen: PropTypes.func,
  /**
   * Called when the portal is unmounted from the DOM.
   *
   * @param {null}
   * @param {object} data - All props.
   */
  onUnmount: PropTypes.func,
  /** Disables automatic repositioning of the component, it will always be placed according to the position value. */
  pinned: PropTypes.bool,
  /** Position for the popover. */
  position: PropTypes.oneOf(positions),
  /** Tells Floating UI to use the `position: fixed` strategy to position the popover. */
  positionFixed: PropTypes.bool,
  /** A wrapping element for an actual content that will be used for positioning. */
  popper: customPropTypes.itemShorthand,
  /** An array containing additional Floating UI middleware, it is applied after the built-in ones. */
  popperMiddleware: PropTypes.array,
  /** A popup can have dependencies which update will schedule a position update. */
  popperDependencies: PropTypes.array,
  /** Popup size. */
  size: PropTypes.oneOf(_without(SUI.SIZES, 'medium', 'big', 'massive')),
  /** Custom Popup style. */
  style: PropTypes.object,
  /** Element to be rendered in-place where the popup is defined. */
  trigger: PropTypes.node,
  /** Popup width. */
  wide: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['very'])])
} : {};
Popup.Content = PopupContent;
Popup.Header = PopupHeader;
export default Popup;