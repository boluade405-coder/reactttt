var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/react/cjs/react.development.js
var require_react_development = __commonJS({
  "node_modules/react/cjs/react.development.js"(exports, module) {
    "use strict";
    if (true) {
      (function() {
        "use strict";
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(new Error());
        }
        var ReactVersion = "18.3.1";
        var REACT_ELEMENT_TYPE = Symbol.for("react.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_PROVIDER_TYPE = Symbol.for("react.provider");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var REACT_OFFSCREEN_TYPE = Symbol.for("react.offscreen");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = "@@iterator";
        function getIteratorFn(maybeIterable) {
          if (maybeIterable === null || typeof maybeIterable !== "object") {
            return null;
          }
          var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
          if (typeof maybeIterator === "function") {
            return maybeIterator;
          }
          return null;
        }
        var ReactCurrentDispatcher = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactCurrentBatchConfig = {
          transition: null
        };
        var ReactCurrentActQueue = {
          current: null,
          // Used to reproduce behavior of `batchedUpdates` in legacy mode.
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false
        };
        var ReactCurrentOwner = {
          /**
           * @internal
           * @type {ReactComponent}
           */
          current: null
        };
        var ReactDebugCurrentFrame = {};
        var currentExtraStackFrame = null;
        function setExtraStackFrame(stack) {
          {
            currentExtraStackFrame = stack;
          }
        }
        {
          ReactDebugCurrentFrame.setExtraStackFrame = function(stack) {
            {
              currentExtraStackFrame = stack;
            }
          };
          ReactDebugCurrentFrame.getCurrentStack = null;
          ReactDebugCurrentFrame.getStackAddendum = function() {
            var stack = "";
            if (currentExtraStackFrame) {
              stack += currentExtraStackFrame;
            }
            var impl = ReactDebugCurrentFrame.getCurrentStack;
            if (impl) {
              stack += impl() || "";
            }
            return stack;
          };
        }
        var enableScopeAPI = false;
        var enableCacheElement = false;
        var enableTransitionTracing = false;
        var enableLegacyHidden = false;
        var enableDebugTracing = false;
        var ReactSharedInternals = {
          ReactCurrentDispatcher,
          ReactCurrentBatchConfig,
          ReactCurrentOwner
        };
        {
          ReactSharedInternals.ReactDebugCurrentFrame = ReactDebugCurrentFrame;
          ReactSharedInternals.ReactCurrentActQueue = ReactCurrentActQueue;
        }
        function warn(format) {
          {
            {
              for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                args[_key - 1] = arguments[_key];
              }
              printWarning("warn", format, args);
            }
          }
        }
        function error(format) {
          {
            {
              for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = arguments[_key2];
              }
              printWarning("error", format, args);
            }
          }
        }
        function printWarning(level, format, args) {
          {
            var ReactDebugCurrentFrame2 = ReactSharedInternals.ReactDebugCurrentFrame;
            var stack = ReactDebugCurrentFrame2.getStackAddendum();
            if (stack !== "") {
              format += "%s";
              args = args.concat([stack]);
            }
            var argsWithFormat = args.map(function(item) {
              return String(item);
            });
            argsWithFormat.unshift("Warning: " + format);
            Function.prototype.apply.call(console[level], console, argsWithFormat);
          }
        }
        var didWarnStateUpdateForUnmountedComponent = {};
        function warnNoop(publicInstance, callerName) {
          {
            var _constructor = publicInstance.constructor;
            var componentName = _constructor && (_constructor.displayName || _constructor.name) || "ReactClass";
            var warningKey = componentName + "." + callerName;
            if (didWarnStateUpdateForUnmountedComponent[warningKey]) {
              return;
            }
            error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", callerName, componentName);
            didWarnStateUpdateForUnmountedComponent[warningKey] = true;
          }
        }
        var ReactNoopUpdateQueue = {
          /**
           * Checks whether or not this composite component is mounted.
           * @param {ReactClass} publicInstance The instance we want to test.
           * @return {boolean} True if mounted, false otherwise.
           * @protected
           * @final
           */
          isMounted: function(publicInstance) {
            return false;
          },
          /**
           * Forces an update. This should only be invoked when it is known with
           * certainty that we are **not** in a DOM transaction.
           *
           * You may want to call this when you know that some deeper aspect of the
           * component's state has changed but `setState` was not called.
           *
           * This will not invoke `shouldComponentUpdate`, but it will invoke
           * `componentWillUpdate` and `componentDidUpdate`.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueForceUpdate: function(publicInstance, callback, callerName) {
            warnNoop(publicInstance, "forceUpdate");
          },
          /**
           * Replaces all of the state. Always use this or `setState` to mutate state.
           * You should treat `this.state` as immutable.
           *
           * There is no guarantee that `this.state` will be immediately updated, so
           * accessing `this.state` after calling this method may return the old value.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} completeState Next state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} callerName name of the calling function in the public API.
           * @internal
           */
          enqueueReplaceState: function(publicInstance, completeState, callback, callerName) {
            warnNoop(publicInstance, "replaceState");
          },
          /**
           * Sets a subset of the state. This only exists because _pendingState is
           * internal. This provides a merging strategy that is not available to deep
           * properties which is confusing. TODO: Expose pendingState or don't use it
           * during the merge.
           *
           * @param {ReactClass} publicInstance The instance that should rerender.
           * @param {object} partialState Next partial state to be merged with state.
           * @param {?function} callback Called after component is updated.
           * @param {?string} Name of the calling function in the public API.
           * @internal
           */
          enqueueSetState: function(publicInstance, partialState, callback, callerName) {
            warnNoop(publicInstance, "setState");
          }
        };
        var assign = Object.assign;
        var emptyObject = {};
        {
          Object.freeze(emptyObject);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if (typeof partialState !== "object" && typeof partialState !== "function" && partialState != null) {
            throw new Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
          }
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        {
          var deprecatedAPIs = {
            isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
            replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
          };
          var defineDeprecationWarning = function(methodName, info) {
            Object.defineProperty(Component.prototype, methodName, {
              get: function() {
                warn("%s(...) is deprecated in plain JavaScript React classes. %s", info[0], info[1]);
                return void 0;
              }
            });
          };
          for (var fnName in deprecatedAPIs) {
            if (deprecatedAPIs.hasOwnProperty(fnName)) {
              defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
            }
          }
        }
        function ComponentDummy() {
        }
        ComponentDummy.prototype = Component.prototype;
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
        pureComponentPrototype.constructor = PureComponent;
        assign(pureComponentPrototype, Component.prototype);
        pureComponentPrototype.isPureReactComponent = true;
        function createRef() {
          var refObject = {
            current: null
          };
          {
            Object.seal(refObject);
          }
          return refObject;
        }
        var isArrayImpl = Array.isArray;
        function isArray(a) {
          return isArrayImpl(a);
        }
        function typeName(value) {
          {
            var hasToStringTag = typeof Symbol === "function" && Symbol.toStringTag;
            var type = hasToStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            return type;
          }
        }
        function willCoercionThrow(value) {
          {
            try {
              testStringCoercion(value);
              return false;
            } catch (e) {
              return true;
            }
          }
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          {
            if (willCoercionThrow(value)) {
              error("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", typeName(value));
              return testStringCoercion(value);
            }
          }
        }
        function getWrappedName(outerType, innerType, wrapperName) {
          var displayName = outerType.displayName;
          if (displayName) {
            return displayName;
          }
          var functionName = innerType.displayName || innerType.name || "";
          return functionName !== "" ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
          return type.displayName || "Context";
        }
        function getComponentNameFromType(type) {
          if (type == null) {
            return null;
          }
          {
            if (typeof type.tag === "number") {
              error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.");
            }
          }
          if (typeof type === "function") {
            return type.displayName || type.name || null;
          }
          if (typeof type === "string") {
            return type;
          }
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                var context = type;
                return getContextName(context) + ".Consumer";
              case REACT_PROVIDER_TYPE:
                var provider = type;
                return getContextName(provider._context) + ".Provider";
              case REACT_FORWARD_REF_TYPE:
                return getWrappedName(type, type.render, "ForwardRef");
              case REACT_MEMO_TYPE:
                var outerName = type.displayName || null;
                if (outerName !== null) {
                  return outerName;
                }
                return getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return getComponentNameFromType(init(payload));
                } catch (x) {
                  return null;
                }
              }
            }
          }
          return null;
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var RESERVED_PROPS = {
          key: true,
          ref: true,
          __self: true,
          __source: true
        };
        var specialPropKeyWarningShown, specialPropRefWarningShown, didWarnAboutStringRefs;
        {
          didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
          {
            if (hasOwnProperty.call(config, "ref")) {
              var getter = Object.getOwnPropertyDescriptor(config, "ref").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.ref !== void 0;
        }
        function hasValidKey(config) {
          {
            if (hasOwnProperty.call(config, "key")) {
              var getter = Object.getOwnPropertyDescriptor(config, "key").get;
              if (getter && getter.isReactWarning) {
                return false;
              }
            }
          }
          return config.key !== void 0;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          var warnAboutAccessingKey = function() {
            {
              if (!specialPropKeyWarningShown) {
                specialPropKeyWarningShown = true;
                error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function defineRefPropWarningGetter(props, displayName) {
          var warnAboutAccessingRef = function() {
            {
              if (!specialPropRefWarningShown) {
                specialPropRefWarningShown = true;
                error("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", displayName);
              }
            }
          };
          warnAboutAccessingRef.isReactWarning = true;
          Object.defineProperty(props, "ref", {
            get: warnAboutAccessingRef,
            configurable: true
          });
        }
        function warnIfStringRefCannotBeAutoConverted(config) {
          {
            if (typeof config.ref === "string" && ReactCurrentOwner.current && config.__self && ReactCurrentOwner.current.stateNode !== config.__self) {
              var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
              if (!didWarnAboutStringRefs[componentName]) {
                error('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', componentName, config.ref);
                didWarnAboutStringRefs[componentName] = true;
              }
            }
          }
        }
        var ReactElement = function(type, key, ref, self, source, owner, props) {
          var element = {
            // This tag allows us to uniquely identify this as a React Element
            $$typeof: REACT_ELEMENT_TYPE,
            // Built-in properties that belong on the element
            type,
            key,
            ref,
            props,
            // Record the component responsible for creating this element.
            _owner: owner
          };
          {
            element._store = {};
            Object.defineProperty(element._store, "validated", {
              configurable: false,
              enumerable: false,
              writable: true,
              value: false
            });
            Object.defineProperty(element, "_self", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: self
            });
            Object.defineProperty(element, "_source", {
              configurable: false,
              enumerable: false,
              writable: false,
              value: source
            });
            if (Object.freeze) {
              Object.freeze(element.props);
              Object.freeze(element);
            }
          }
          return element;
        };
        function createElement(type, config, children) {
          var propName;
          var props = {};
          var key = null;
          var ref = null;
          var self = null;
          var source = null;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              {
                warnIfStringRefCannotBeAutoConverted(config);
              }
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            self = config.__self === void 0 ? null : config.__self;
            source = config.__source === void 0 ? null : config.__source;
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                props[propName] = config[propName];
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            {
              if (Object.freeze) {
                Object.freeze(childArray);
              }
            }
            props.children = childArray;
          }
          if (type && type.defaultProps) {
            var defaultProps = type.defaultProps;
            for (propName in defaultProps) {
              if (props[propName] === void 0) {
                props[propName] = defaultProps[propName];
              }
            }
          }
          {
            if (key || ref) {
              var displayName = typeof type === "function" ? type.displayName || type.name || "Unknown" : type;
              if (key) {
                defineKeyPropWarningGetter(props, displayName);
              }
              if (ref) {
                defineRefPropWarningGetter(props, displayName);
              }
            }
          }
          return ReactElement(type, key, ref, self, source, ReactCurrentOwner.current, props);
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          var newElement = ReactElement(oldElement.type, newKey, oldElement.ref, oldElement._self, oldElement._source, oldElement._owner, oldElement.props);
          return newElement;
        }
        function cloneElement(element, config, children) {
          if (element === null || element === void 0) {
            throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + element + ".");
          }
          var propName;
          var props = assign({}, element.props);
          var key = element.key;
          var ref = element.ref;
          var self = element._self;
          var source = element._source;
          var owner = element._owner;
          if (config != null) {
            if (hasValidRef(config)) {
              ref = config.ref;
              owner = ReactCurrentOwner.current;
            }
            if (hasValidKey(config)) {
              {
                checkKeyStringCoercion(config.key);
              }
              key = "" + config.key;
            }
            var defaultProps;
            if (element.type && element.type.defaultProps) {
              defaultProps = element.type.defaultProps;
            }
            for (propName in config) {
              if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                if (config[propName] === void 0 && defaultProps !== void 0) {
                  props[propName] = defaultProps[propName];
                } else {
                  props[propName] = config[propName];
                }
              }
            }
          }
          var childrenLength = arguments.length - 2;
          if (childrenLength === 1) {
            props.children = children;
          } else if (childrenLength > 1) {
            var childArray = Array(childrenLength);
            for (var i = 0; i < childrenLength; i++) {
              childArray[i] = arguments[i + 2];
            }
            props.children = childArray;
          }
          return ReactElement(element.type, key, ref, self, source, owner, props);
        }
        function isValidElement(object) {
          return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        var SEPARATOR = ".";
        var SUBSEPARATOR = ":";
        function escape(key) {
          var escapeRegex = /[=:]/g;
          var escaperLookup = {
            "=": "=0",
            ":": "=2"
          };
          var escapedString = key.replace(escapeRegex, function(match) {
            return escaperLookup[match];
          });
          return "$" + escapedString;
        }
        var didWarnAboutMaps = false;
        var userProvidedKeyEscapeRegex = /\/+/g;
        function escapeUserProvidedKey(text) {
          return text.replace(userProvidedKeyEscapeRegex, "$&/");
        }
        function getElementKey(element, index) {
          if (typeof element === "object" && element !== null && element.key != null) {
            {
              checkKeyStringCoercion(element.key);
            }
            return escape("" + element.key);
          }
          return index.toString(36);
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if (type === "undefined" || type === "boolean") {
            children = null;
          }
          var invokeCallback = false;
          if (children === null) {
            invokeCallback = true;
          } else {
            switch (type) {
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                }
            }
          }
          if (invokeCallback) {
            var _child = children;
            var mappedChild = callback(_child);
            var childKey = nameSoFar === "" ? SEPARATOR + getElementKey(_child, 0) : nameSoFar;
            if (isArray(mappedChild)) {
              var escapedChildKey = "";
              if (childKey != null) {
                escapedChildKey = escapeUserProvidedKey(childKey) + "/";
              }
              mapIntoArray(mappedChild, array, escapedChildKey, "", function(c) {
                return c;
              });
            } else if (mappedChild != null) {
              if (isValidElement(mappedChild)) {
                {
                  if (mappedChild.key && (!_child || _child.key !== mappedChild.key)) {
                    checkKeyStringCoercion(mappedChild.key);
                  }
                }
                mappedChild = cloneAndReplaceKey(
                  mappedChild,
                  // Keep both the (mapped) and old keys if they differ, just as
                  // traverseAllChildren used to do for objects as children
                  escapedPrefix + // $FlowFixMe Flow incorrectly thinks React.Portal doesn't have a key
                  (mappedChild.key && (!_child || _child.key !== mappedChild.key) ? (
                    // $FlowFixMe Flow incorrectly thinks existing element's key can be a number
                    // eslint-disable-next-line react-internal/safe-string-coercion
                    escapeUserProvidedKey("" + mappedChild.key) + "/"
                  ) : "") + childKey
                );
              }
              array.push(mappedChild);
            }
            return 1;
          }
          var child;
          var nextName;
          var subtreeCount = 0;
          var nextNamePrefix = nameSoFar === "" ? SEPARATOR : nameSoFar + SUBSEPARATOR;
          if (isArray(children)) {
            for (var i = 0; i < children.length; i++) {
              child = children[i];
              nextName = nextNamePrefix + getElementKey(child, i);
              subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
            }
          } else {
            var iteratorFn = getIteratorFn(children);
            if (typeof iteratorFn === "function") {
              var iterableChildren = children;
              {
                if (iteratorFn === iterableChildren.entries) {
                  if (!didWarnAboutMaps) {
                    warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead.");
                  }
                  didWarnAboutMaps = true;
                }
              }
              var iterator = iteratorFn.call(iterableChildren);
              var step;
              var ii = 0;
              while (!(step = iterator.next()).done) {
                child = step.value;
                nextName = nextNamePrefix + getElementKey(child, ii++);
                subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
              }
            } else if (type === "object") {
              var childrenString = String(children);
              throw new Error("Objects are not valid as a React child (found: " + (childrenString === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : childrenString) + "). If you meant to render a collection of children, use an array instead.");
            }
          }
          return subtreeCount;
        }
        function mapChildren(children, func, context) {
          if (children == null) {
            return children;
          }
          var result = [];
          var count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function countChildren(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        }
        function forEachChildren(children, forEachFunc, forEachContext) {
          mapChildren(children, function() {
            forEachFunc.apply(this, arguments);
          }, forEachContext);
        }
        function toArray(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        }
        function onlyChild(children) {
          if (!isValidElement(children)) {
            throw new Error("React.Children.only expected to receive a single React element child.");
          }
          return children;
        }
        function createContext(defaultValue) {
          var context = {
            $$typeof: REACT_CONTEXT_TYPE,
            // As a workaround to support multiple concurrent renderers, we categorize
            // some renderers as primary and others as secondary. We only expect
            // there to be two concurrent renderers at most: React Native (primary) and
            // Fabric (secondary); React DOM (primary) and React ART (secondary).
            // Secondary renderers store their context values on separate fields.
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            // Used to track how many concurrent renderers this context currently
            // supports within in a single renderer. Such as parallel server rendering.
            _threadCount: 0,
            // These are circular
            Provider: null,
            Consumer: null,
            // Add these to use same hidden class in VM as ServerContext
            _defaultValue: null,
            _globalName: null
          };
          context.Provider = {
            $$typeof: REACT_PROVIDER_TYPE,
            _context: context
          };
          var hasWarnedAboutUsingNestedContextConsumers = false;
          var hasWarnedAboutUsingConsumerProvider = false;
          var hasWarnedAboutDisplayNameOnConsumer = false;
          {
            var Consumer = {
              $$typeof: REACT_CONTEXT_TYPE,
              _context: context
            };
            Object.defineProperties(Consumer, {
              Provider: {
                get: function() {
                  if (!hasWarnedAboutUsingConsumerProvider) {
                    hasWarnedAboutUsingConsumerProvider = true;
                    error("Rendering <Context.Consumer.Provider> is not supported and will be removed in a future major release. Did you mean to render <Context.Provider> instead?");
                  }
                  return context.Provider;
                },
                set: function(_Provider) {
                  context.Provider = _Provider;
                }
              },
              _currentValue: {
                get: function() {
                  return context._currentValue;
                },
                set: function(_currentValue) {
                  context._currentValue = _currentValue;
                }
              },
              _currentValue2: {
                get: function() {
                  return context._currentValue2;
                },
                set: function(_currentValue2) {
                  context._currentValue2 = _currentValue2;
                }
              },
              _threadCount: {
                get: function() {
                  return context._threadCount;
                },
                set: function(_threadCount) {
                  context._threadCount = _threadCount;
                }
              },
              Consumer: {
                get: function() {
                  if (!hasWarnedAboutUsingNestedContextConsumers) {
                    hasWarnedAboutUsingNestedContextConsumers = true;
                    error("Rendering <Context.Consumer.Consumer> is not supported and will be removed in a future major release. Did you mean to render <Context.Consumer> instead?");
                  }
                  return context.Consumer;
                }
              },
              displayName: {
                get: function() {
                  return context.displayName;
                },
                set: function(displayName) {
                  if (!hasWarnedAboutDisplayNameOnConsumer) {
                    warn("Setting `displayName` on Context.Consumer has no effect. You should set it directly on the context with Context.displayName = '%s'.", displayName);
                    hasWarnedAboutDisplayNameOnConsumer = true;
                  }
                }
              }
            });
            context.Consumer = Consumer;
          }
          {
            context._currentRenderer = null;
            context._currentRenderer2 = null;
          }
          return context;
        }
        var Uninitialized = -1;
        var Pending = 0;
        var Resolved = 1;
        var Rejected = 2;
        function lazyInitializer(payload) {
          if (payload._status === Uninitialized) {
            var ctor = payload._result;
            var thenable = ctor();
            thenable.then(function(moduleObject2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var resolved = payload;
                resolved._status = Resolved;
                resolved._result = moduleObject2;
              }
            }, function(error2) {
              if (payload._status === Pending || payload._status === Uninitialized) {
                var rejected = payload;
                rejected._status = Rejected;
                rejected._result = error2;
              }
            });
            if (payload._status === Uninitialized) {
              var pending = payload;
              pending._status = Pending;
              pending._result = thenable;
            }
          }
          if (payload._status === Resolved) {
            var moduleObject = payload._result;
            {
              if (moduleObject === void 0) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", moduleObject);
              }
            }
            {
              if (!("default" in moduleObject)) {
                error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", moduleObject);
              }
            }
            return moduleObject.default;
          } else {
            throw payload._result;
          }
        }
        function lazy(ctor) {
          var payload = {
            // We use these fields to store the result.
            _status: Uninitialized,
            _result: ctor
          };
          var lazyType = {
            $$typeof: REACT_LAZY_TYPE,
            _payload: payload,
            _init: lazyInitializer
          };
          {
            var defaultProps;
            var propTypes;
            Object.defineProperties(lazyType, {
              defaultProps: {
                configurable: true,
                get: function() {
                  return defaultProps;
                },
                set: function(newDefaultProps) {
                  error("React.lazy(...): It is not supported to assign `defaultProps` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  defaultProps = newDefaultProps;
                  Object.defineProperty(lazyType, "defaultProps", {
                    enumerable: true
                  });
                }
              },
              propTypes: {
                configurable: true,
                get: function() {
                  return propTypes;
                },
                set: function(newPropTypes) {
                  error("React.lazy(...): It is not supported to assign `propTypes` to a lazy component import. Either specify them where the component is defined, or create a wrapping component around it.");
                  propTypes = newPropTypes;
                  Object.defineProperty(lazyType, "propTypes", {
                    enumerable: true
                  });
                }
              }
            });
          }
          return lazyType;
        }
        function forwardRef(render) {
          {
            if (render != null && render.$$typeof === REACT_MEMO_TYPE) {
              error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).");
            } else if (typeof render !== "function") {
              error("forwardRef requires a render function but was given %s.", render === null ? "null" : typeof render);
            } else {
              if (render.length !== 0 && render.length !== 2) {
                error("forwardRef render functions accept exactly two parameters: props and ref. %s", render.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
              }
            }
            if (render != null) {
              if (render.defaultProps != null || render.propTypes != null) {
                error("forwardRef render functions do not support propTypes or defaultProps. Did you accidentally pass a React component?");
              }
            }
          }
          var elementType = {
            $$typeof: REACT_FORWARD_REF_TYPE,
            render
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!render.name && !render.displayName) {
                  render.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        var REACT_MODULE_REFERENCE;
        {
          REACT_MODULE_REFERENCE = Symbol.for("react.module.reference");
        }
        function isValidElementType(type) {
          if (typeof type === "string" || typeof type === "function") {
            return true;
          }
          if (type === REACT_FRAGMENT_TYPE || type === REACT_PROFILER_TYPE || enableDebugTracing || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || enableLegacyHidden || type === REACT_OFFSCREEN_TYPE || enableScopeAPI || enableCacheElement || enableTransitionTracing) {
            return true;
          }
          if (typeof type === "object" && type !== null) {
            if (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || // This needs to include all possible module reference object
            // types supported by any Flight configuration anywhere since
            // we don't know which Flight build this will end up being used
            // with.
            type.$$typeof === REACT_MODULE_REFERENCE || type.getModuleId !== void 0) {
              return true;
            }
          }
          return false;
        }
        function memo(type, compare) {
          {
            if (!isValidElementType(type)) {
              error("memo: The first argument must be a component. Instead received: %s", type === null ? "null" : typeof type);
            }
          }
          var elementType = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: compare === void 0 ? null : compare
          };
          {
            var ownName;
            Object.defineProperty(elementType, "displayName", {
              enumerable: false,
              configurable: true,
              get: function() {
                return ownName;
              },
              set: function(name) {
                ownName = name;
                if (!type.name && !type.displayName) {
                  type.displayName = name;
                }
              }
            });
          }
          return elementType;
        }
        function resolveDispatcher() {
          var dispatcher = ReactCurrentDispatcher.current;
          {
            if (dispatcher === null) {
              error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.");
            }
          }
          return dispatcher;
        }
        function useContext(Context) {
          var dispatcher = resolveDispatcher();
          {
            if (Context._context !== void 0) {
              var realContext = Context._context;
              if (realContext.Consumer === Context) {
                error("Calling useContext(Context.Consumer) is not supported, may cause bugs, and will be removed in a future major release. Did you mean to call useContext(Context) instead?");
              } else if (realContext.Provider === Context) {
                error("Calling useContext(Context.Provider) is not supported. Did you mean to call useContext(Context) instead?");
              }
            }
          }
          return dispatcher.useContext(Context);
        }
        function useState2(initialState) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useState(initialState);
        }
        function useReducer(reducer, initialArg, init) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useReducer(reducer, initialArg, init);
        }
        function useRef(initialValue) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useRef(initialValue);
        }
        function useEffect2(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useEffect(create, deps);
        }
        function useInsertionEffect(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useInsertionEffect(create, deps);
        }
        function useLayoutEffect(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useLayoutEffect(create, deps);
        }
        function useCallback(callback, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useCallback(callback, deps);
        }
        function useMemo2(create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useMemo(create, deps);
        }
        function useImperativeHandle(ref, create, deps) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useImperativeHandle(ref, create, deps);
        }
        function useDebugValue(value, formatterFn) {
          {
            var dispatcher = resolveDispatcher();
            return dispatcher.useDebugValue(value, formatterFn);
          }
        }
        function useTransition() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useTransition();
        }
        function useDeferredValue(value) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useDeferredValue(value);
        }
        function useId() {
          var dispatcher = resolveDispatcher();
          return dispatcher.useId();
        }
        function useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
          var dispatcher = resolveDispatcher();
          return dispatcher.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
        }
        var disabledDepth = 0;
        var prevLog;
        var prevInfo;
        var prevWarn;
        var prevError;
        var prevGroup;
        var prevGroupCollapsed;
        var prevGroupEnd;
        function disabledLog() {
        }
        disabledLog.__reactDisabledLog = true;
        function disableLogs() {
          {
            if (disabledDepth === 0) {
              prevLog = console.log;
              prevInfo = console.info;
              prevWarn = console.warn;
              prevError = console.error;
              prevGroup = console.group;
              prevGroupCollapsed = console.groupCollapsed;
              prevGroupEnd = console.groupEnd;
              var props = {
                configurable: true,
                enumerable: true,
                value: disabledLog,
                writable: true
              };
              Object.defineProperties(console, {
                info: props,
                log: props,
                warn: props,
                error: props,
                group: props,
                groupCollapsed: props,
                groupEnd: props
              });
            }
            disabledDepth++;
          }
        }
        function reenableLogs() {
          {
            disabledDepth--;
            if (disabledDepth === 0) {
              var props = {
                configurable: true,
                enumerable: true,
                writable: true
              };
              Object.defineProperties(console, {
                log: assign({}, props, {
                  value: prevLog
                }),
                info: assign({}, props, {
                  value: prevInfo
                }),
                warn: assign({}, props, {
                  value: prevWarn
                }),
                error: assign({}, props, {
                  value: prevError
                }),
                group: assign({}, props, {
                  value: prevGroup
                }),
                groupCollapsed: assign({}, props, {
                  value: prevGroupCollapsed
                }),
                groupEnd: assign({}, props, {
                  value: prevGroupEnd
                })
              });
            }
            if (disabledDepth < 0) {
              error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
            }
          }
        }
        var ReactCurrentDispatcher$1 = ReactSharedInternals.ReactCurrentDispatcher;
        var prefix;
        function describeBuiltInComponentFrame(name, source, ownerFn) {
          {
            if (prefix === void 0) {
              try {
                throw Error();
              } catch (x) {
                var match = x.stack.trim().match(/\n( *(at )?)/);
                prefix = match && match[1] || "";
              }
            }
            return "\n" + prefix + name;
          }
        }
        var reentry = false;
        var componentFrameCache;
        {
          var PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
          componentFrameCache = new PossiblyWeakMap();
        }
        function describeNativeComponentFrame(fn, construct) {
          if (!fn || reentry) {
            return "";
          }
          {
            var frame = componentFrameCache.get(fn);
            if (frame !== void 0) {
              return frame;
            }
          }
          var control;
          reentry = true;
          var previousPrepareStackTrace = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          var previousDispatcher;
          {
            previousDispatcher = ReactCurrentDispatcher$1.current;
            ReactCurrentDispatcher$1.current = null;
            disableLogs();
          }
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if (typeof Reflect === "object" && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x) {
                  control = x;
                }
                fn.call(Fake.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (x) {
                control = x;
              }
              fn();
            }
          } catch (sample) {
            if (sample && control && typeof sample.stack === "string") {
              var sampleLines = sample.stack.split("\n");
              var controlLines = control.stack.split("\n");
              var s = sampleLines.length - 1;
              var c = controlLines.length - 1;
              while (s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]) {
                c--;
              }
              for (; s >= 1 && c >= 0; s--, c--) {
                if (sampleLines[s] !== controlLines[c]) {
                  if (s !== 1 || c !== 1) {
                    do {
                      s--;
                      c--;
                      if (c < 0 || sampleLines[s] !== controlLines[c]) {
                        var _frame = "\n" + sampleLines[s].replace(" at new ", " at ");
                        if (fn.displayName && _frame.includes("<anonymous>")) {
                          _frame = _frame.replace("<anonymous>", fn.displayName);
                        }
                        {
                          if (typeof fn === "function") {
                            componentFrameCache.set(fn, _frame);
                          }
                        }
                        return _frame;
                      }
                    } while (s >= 1 && c >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            reentry = false;
            {
              ReactCurrentDispatcher$1.current = previousDispatcher;
              reenableLogs();
            }
            Error.prepareStackTrace = previousPrepareStackTrace;
          }
          var name = fn ? fn.displayName || fn.name : "";
          var syntheticFrame = name ? describeBuiltInComponentFrame(name) : "";
          {
            if (typeof fn === "function") {
              componentFrameCache.set(fn, syntheticFrame);
            }
          }
          return syntheticFrame;
        }
        function describeFunctionComponentFrame(fn, source, ownerFn) {
          {
            return describeNativeComponentFrame(fn, false);
          }
        }
        function shouldConstruct(Component2) {
          var prototype = Component2.prototype;
          return !!(prototype && prototype.isReactComponent);
        }
        function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
          if (type == null) {
            return "";
          }
          if (typeof type === "function") {
            {
              return describeNativeComponentFrame(type, shouldConstruct(type));
            }
          }
          if (typeof type === "string") {
            return describeBuiltInComponentFrame(type);
          }
          switch (type) {
            case REACT_SUSPENSE_TYPE:
              return describeBuiltInComponentFrame("Suspense");
            case REACT_SUSPENSE_LIST_TYPE:
              return describeBuiltInComponentFrame("SuspenseList");
          }
          if (typeof type === "object") {
            switch (type.$$typeof) {
              case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);
              case REACT_MEMO_TYPE:
                return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
              case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;
                try {
                  return describeUnknownElementTypeFrameInDEV(init(payload), source, ownerFn);
                } catch (x) {
                }
              }
            }
          }
          return "";
        }
        var loggedTypeFailures = {};
        var ReactDebugCurrentFrame$1 = ReactSharedInternals.ReactDebugCurrentFrame;
        function setCurrentlyValidatingElement(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              ReactDebugCurrentFrame$1.setExtraStackFrame(stack);
            } else {
              ReactDebugCurrentFrame$1.setExtraStackFrame(null);
            }
          }
        }
        function checkPropTypes(typeSpecs, values, location, componentName, element) {
          {
            var has = Function.call.bind(hasOwnProperty);
            for (var typeSpecName in typeSpecs) {
              if (has(typeSpecs, typeSpecName)) {
                var error$1 = void 0;
                try {
                  if (typeof typeSpecs[typeSpecName] !== "function") {
                    var err = Error((componentName || "React class") + ": " + location + " type `" + typeSpecName + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof typeSpecs[typeSpecName] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                    err.name = "Invariant Violation";
                    throw err;
                  }
                  error$1 = typeSpecs[typeSpecName](values, typeSpecName, componentName, location, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
                } catch (ex) {
                  error$1 = ex;
                }
                if (error$1 && !(error$1 instanceof Error)) {
                  setCurrentlyValidatingElement(element);
                  error("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", componentName || "React class", location, typeSpecName, typeof error$1);
                  setCurrentlyValidatingElement(null);
                }
                if (error$1 instanceof Error && !(error$1.message in loggedTypeFailures)) {
                  loggedTypeFailures[error$1.message] = true;
                  setCurrentlyValidatingElement(element);
                  error("Failed %s type: %s", location, error$1.message);
                  setCurrentlyValidatingElement(null);
                }
              }
            }
          }
        }
        function setCurrentlyValidatingElement$1(element) {
          {
            if (element) {
              var owner = element._owner;
              var stack = describeUnknownElementTypeFrameInDEV(element.type, element._source, owner ? owner.type : null);
              setExtraStackFrame(stack);
            } else {
              setExtraStackFrame(null);
            }
          }
        }
        var propTypesMisspellWarningShown;
        {
          propTypesMisspellWarningShown = false;
        }
        function getDeclarationErrorAddendum() {
          if (ReactCurrentOwner.current) {
            var name = getComponentNameFromType(ReactCurrentOwner.current.type);
            if (name) {
              return "\n\nCheck the render method of `" + name + "`.";
            }
          }
          return "";
        }
        function getSourceInfoErrorAddendum(source) {
          if (source !== void 0) {
            var fileName = source.fileName.replace(/^.*[\\\/]/, "");
            var lineNumber = source.lineNumber;
            return "\n\nCheck your code at " + fileName + ":" + lineNumber + ".";
          }
          return "";
        }
        function getSourceInfoErrorAddendumForProps(elementProps) {
          if (elementProps !== null && elementProps !== void 0) {
            return getSourceInfoErrorAddendum(elementProps.__source);
          }
          return "";
        }
        var ownerHasKeyUseWarning = {};
        function getCurrentComponentErrorInfo(parentType) {
          var info = getDeclarationErrorAddendum();
          if (!info) {
            var parentName = typeof parentType === "string" ? parentType : parentType.displayName || parentType.name;
            if (parentName) {
              info = "\n\nCheck the top-level render call using <" + parentName + ">.";
            }
          }
          return info;
        }
        function validateExplicitKey(element, parentType) {
          if (!element._store || element._store.validated || element.key != null) {
            return;
          }
          element._store.validated = true;
          var currentComponentErrorInfo = getCurrentComponentErrorInfo(parentType);
          if (ownerHasKeyUseWarning[currentComponentErrorInfo]) {
            return;
          }
          ownerHasKeyUseWarning[currentComponentErrorInfo] = true;
          var childOwner = "";
          if (element && element._owner && element._owner !== ReactCurrentOwner.current) {
            childOwner = " It was passed a child from " + getComponentNameFromType(element._owner.type) + ".";
          }
          {
            setCurrentlyValidatingElement$1(element);
            error('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', currentComponentErrorInfo, childOwner);
            setCurrentlyValidatingElement$1(null);
          }
        }
        function validateChildKeys(node, parentType) {
          if (typeof node !== "object") {
            return;
          }
          if (isArray(node)) {
            for (var i = 0; i < node.length; i++) {
              var child = node[i];
              if (isValidElement(child)) {
                validateExplicitKey(child, parentType);
              }
            }
          } else if (isValidElement(node)) {
            if (node._store) {
              node._store.validated = true;
            }
          } else if (node) {
            var iteratorFn = getIteratorFn(node);
            if (typeof iteratorFn === "function") {
              if (iteratorFn !== node.entries) {
                var iterator = iteratorFn.call(node);
                var step;
                while (!(step = iterator.next()).done) {
                  if (isValidElement(step.value)) {
                    validateExplicitKey(step.value, parentType);
                  }
                }
              }
            }
          }
        }
        function validatePropTypes(element) {
          {
            var type = element.type;
            if (type === null || type === void 0 || typeof type === "string") {
              return;
            }
            var propTypes;
            if (typeof type === "function") {
              propTypes = type.propTypes;
            } else if (typeof type === "object" && (type.$$typeof === REACT_FORWARD_REF_TYPE || // Note: Memo only checks outer props here.
            // Inner props are checked in the reconciler.
            type.$$typeof === REACT_MEMO_TYPE)) {
              propTypes = type.propTypes;
            } else {
              return;
            }
            if (propTypes) {
              var name = getComponentNameFromType(type);
              checkPropTypes(propTypes, element.props, "prop", name, element);
            } else if (type.PropTypes !== void 0 && !propTypesMisspellWarningShown) {
              propTypesMisspellWarningShown = true;
              var _name = getComponentNameFromType(type);
              error("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", _name || "Unknown");
            }
            if (typeof type.getDefaultProps === "function" && !type.getDefaultProps.isReactClassApproved) {
              error("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
            }
          }
        }
        function validateFragmentProps(fragment) {
          {
            var keys = Object.keys(fragment.props);
            for (var i = 0; i < keys.length; i++) {
              var key = keys[i];
              if (key !== "children" && key !== "key") {
                setCurrentlyValidatingElement$1(fragment);
                error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", key);
                setCurrentlyValidatingElement$1(null);
                break;
              }
            }
            if (fragment.ref !== null) {
              setCurrentlyValidatingElement$1(fragment);
              error("Invalid attribute `ref` supplied to `React.Fragment`.");
              setCurrentlyValidatingElement$1(null);
            }
          }
        }
        function createElementWithValidation(type, props, children) {
          var validType = isValidElementType(type);
          if (!validType) {
            var info = "";
            if (type === void 0 || typeof type === "object" && type !== null && Object.keys(type).length === 0) {
              info += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.";
            }
            var sourceInfo = getSourceInfoErrorAddendumForProps(props);
            if (sourceInfo) {
              info += sourceInfo;
            } else {
              info += getDeclarationErrorAddendum();
            }
            var typeString;
            if (type === null) {
              typeString = "null";
            } else if (isArray(type)) {
              typeString = "array";
            } else if (type !== void 0 && type.$$typeof === REACT_ELEMENT_TYPE) {
              typeString = "<" + (getComponentNameFromType(type.type) || "Unknown") + " />";
              info = " Did you accidentally export a JSX literal instead of a component?";
            } else {
              typeString = typeof type;
            }
            {
              error("React.createElement: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", typeString, info);
            }
          }
          var element = createElement.apply(this, arguments);
          if (element == null) {
            return element;
          }
          if (validType) {
            for (var i = 2; i < arguments.length; i++) {
              validateChildKeys(arguments[i], type);
            }
          }
          if (type === REACT_FRAGMENT_TYPE) {
            validateFragmentProps(element);
          } else {
            validatePropTypes(element);
          }
          return element;
        }
        var didWarnAboutDeprecatedCreateFactory = false;
        function createFactoryWithValidation(type) {
          var validatedFactory = createElementWithValidation.bind(null, type);
          validatedFactory.type = type;
          {
            if (!didWarnAboutDeprecatedCreateFactory) {
              didWarnAboutDeprecatedCreateFactory = true;
              warn("React.createFactory() is deprecated and will be removed in a future major release. Consider using JSX or use React.createElement() directly instead.");
            }
            Object.defineProperty(validatedFactory, "type", {
              enumerable: false,
              get: function() {
                warn("Factory.type is deprecated. Access the class directly before passing it to createFactory.");
                Object.defineProperty(this, "type", {
                  value: type
                });
                return type;
              }
            });
          }
          return validatedFactory;
        }
        function cloneElementWithValidation(element, props, children) {
          var newElement = cloneElement.apply(this, arguments);
          for (var i = 2; i < arguments.length; i++) {
            validateChildKeys(arguments[i], newElement.type);
          }
          validatePropTypes(newElement);
          return newElement;
        }
        function startTransition(scope, options) {
          var prevTransition = ReactCurrentBatchConfig.transition;
          ReactCurrentBatchConfig.transition = {};
          var currentTransition = ReactCurrentBatchConfig.transition;
          {
            ReactCurrentBatchConfig.transition._updatedFibers = /* @__PURE__ */ new Set();
          }
          try {
            scope();
          } finally {
            ReactCurrentBatchConfig.transition = prevTransition;
            {
              if (prevTransition === null && currentTransition._updatedFibers) {
                var updatedFibersCount = currentTransition._updatedFibers.size;
                if (updatedFibersCount > 10) {
                  warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.");
                }
                currentTransition._updatedFibers.clear();
              }
            }
          }
        }
        var didWarnAboutMessageChannel = false;
        var enqueueTaskImpl = null;
        function enqueueTask(task) {
          if (enqueueTaskImpl === null) {
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              var nodeRequire = module && module[requireString];
              enqueueTaskImpl = nodeRequire.call(module, "timers").setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                {
                  if (didWarnAboutMessageChannel === false) {
                    didWarnAboutMessageChannel = true;
                    if (typeof MessageChannel === "undefined") {
                      error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.");
                    }
                  }
                }
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          }
          return enqueueTaskImpl(task);
        }
        var actScopeDepth = 0;
        var didWarnNoAwaitAct = false;
        function act(callback) {
          {
            var prevActScopeDepth = actScopeDepth;
            actScopeDepth++;
            if (ReactCurrentActQueue.current === null) {
              ReactCurrentActQueue.current = [];
            }
            var prevIsBatchingLegacy = ReactCurrentActQueue.isBatchingLegacy;
            var result;
            try {
              ReactCurrentActQueue.isBatchingLegacy = true;
              result = callback();
              if (!prevIsBatchingLegacy && ReactCurrentActQueue.didScheduleLegacyUpdate) {
                var queue = ReactCurrentActQueue.current;
                if (queue !== null) {
                  ReactCurrentActQueue.didScheduleLegacyUpdate = false;
                  flushActQueue(queue);
                }
              }
            } catch (error2) {
              popActScope(prevActScopeDepth);
              throw error2;
            } finally {
              ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
            }
            if (result !== null && typeof result === "object" && typeof result.then === "function") {
              var thenableResult = result;
              var wasAwaited = false;
              var thenable = {
                then: function(resolve, reject) {
                  wasAwaited = true;
                  thenableResult.then(function(returnValue2) {
                    popActScope(prevActScopeDepth);
                    if (actScopeDepth === 0) {
                      recursivelyFlushAsyncActWork(returnValue2, resolve, reject);
                    } else {
                      resolve(returnValue2);
                    }
                  }, function(error2) {
                    popActScope(prevActScopeDepth);
                    reject(error2);
                  });
                }
              };
              {
                if (!didWarnNoAwaitAct && typeof Promise !== "undefined") {
                  Promise.resolve().then(function() {
                  }).then(function() {
                    if (!wasAwaited) {
                      didWarnNoAwaitAct = true;
                      error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);");
                    }
                  });
                }
              }
              return thenable;
            } else {
              var returnValue = result;
              popActScope(prevActScopeDepth);
              if (actScopeDepth === 0) {
                var _queue = ReactCurrentActQueue.current;
                if (_queue !== null) {
                  flushActQueue(_queue);
                  ReactCurrentActQueue.current = null;
                }
                var _thenable = {
                  then: function(resolve, reject) {
                    if (ReactCurrentActQueue.current === null) {
                      ReactCurrentActQueue.current = [];
                      recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                    } else {
                      resolve(returnValue);
                    }
                  }
                };
                return _thenable;
              } else {
                var _thenable2 = {
                  then: function(resolve, reject) {
                    resolve(returnValue);
                  }
                };
                return _thenable2;
              }
            }
          }
        }
        function popActScope(prevActScopeDepth) {
          {
            if (prevActScopeDepth !== actScopeDepth - 1) {
              error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
            }
            actScopeDepth = prevActScopeDepth;
          }
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          {
            var queue = ReactCurrentActQueue.current;
            if (queue !== null) {
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  if (queue.length === 0) {
                    ReactCurrentActQueue.current = null;
                    resolve(returnValue);
                  } else {
                    recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                  }
                });
              } catch (error2) {
                reject(error2);
              }
            } else {
              resolve(returnValue);
            }
          }
        }
        var isFlushing = false;
        function flushActQueue(queue) {
          {
            if (!isFlushing) {
              isFlushing = true;
              var i = 0;
              try {
                for (; i < queue.length; i++) {
                  var callback = queue[i];
                  do {
                    callback = callback(true);
                  } while (callback !== null);
                }
                queue.length = 0;
              } catch (error2) {
                queue = queue.slice(i + 1);
                throw error2;
              } finally {
                isFlushing = false;
              }
            }
          }
        }
        var createElement$1 = createElementWithValidation;
        var cloneElement$1 = cloneElementWithValidation;
        var createFactory = createFactoryWithValidation;
        var Children = {
          map: mapChildren,
          forEach: forEachChildren,
          count: countChildren,
          toArray,
          only: onlyChild
        };
        exports.Children = Children;
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ReactSharedInternals;
        exports.act = act;
        exports.cloneElement = cloneElement$1;
        exports.createContext = createContext;
        exports.createElement = createElement$1;
        exports.createFactory = createFactory;
        exports.createRef = createRef;
        exports.forwardRef = forwardRef;
        exports.isValidElement = isValidElement;
        exports.lazy = lazy;
        exports.memo = memo;
        exports.startTransition = startTransition;
        exports.unstable_act = act;
        exports.useCallback = useCallback;
        exports.useContext = useContext;
        exports.useDebugValue = useDebugValue;
        exports.useDeferredValue = useDeferredValue;
        exports.useEffect = useEffect2;
        exports.useId = useId;
        exports.useImperativeHandle = useImperativeHandle;
        exports.useInsertionEffect = useInsertionEffect;
        exports.useLayoutEffect = useLayoutEffect;
        exports.useMemo = useMemo2;
        exports.useReducer = useReducer;
        exports.useRef = useRef;
        exports.useState = useState2;
        exports.useSyncExternalStore = useSyncExternalStore;
        exports.useTransition = useTransition;
        exports.version = ReactVersion;
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function") {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(new Error());
        }
      })();
    }
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports, module) {
    "use strict";
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_react_development();
    }
  }
});

// src/pages/TaxPayersPage.tsx
var import_react2 = __toESM(require_react(), 1);

// src/constants/data.ts
var TAX_TYPE_MASTER_LIST = [
  { name: "CIT", label: "Companies Income Tax", description: "Corporate tax on company profits." },
  { name: "VAT", label: "Value Added Tax", description: "Tax on goods and services at point of sale." },
  { name: "EDT", label: "Electronic Money Transfer Levy", description: "Levy on electronic money transfers." },
  { name: "PTFL", label: "Petroleum Training Fund Levy", description: "Levy to support petroleum worker training." },
  { name: "WHT", label: "Withholding Tax", description: "Tax deducted at source on specified payments." },
  { name: "PAYE", label: "Pay As You Earn", description: "Income tax withheld from employee salaries." },
  { name: "WVAT", label: "Withholding VAT", description: "VAT withheld at source on goods and services." },
  { name: "SD", label: "Stamp Duties", description: "Duty charged on legal documents and transactions." },
  { name: "WSD", label: "Withholding Stamp Duty", description: "Stamp duty withheld at source." },
  { name: "GAMING", label: "Gaming Tax / Gaming Levy", description: "Tax on gaming and betting revenue." },
  { name: "EMTL", label: "Electronic Money Transfer Levy", description: "Secondary levy on electronic money transfers." },
  { name: "CGT", label: "Capital Gains Tax", description: "Tax on profit from asset disposals." },
  { name: "NASENI", label: "National Agency for Science and Engineering Infrastructure Levy", description: "Levy to fund science and engineering infrastructure." },
  { name: "TET", label: "Tertiary Education Tax", description: "Tax to support tertiary education institutions." },
  { name: "NITDEF", label: "National Information Technology Development Fund Levy", description: "Levy on IT businesses for technology development." },
  { name: "AMP", label: "Approved Manufacturer Programme", description: "Special levy program for approved manufacturers." },
  { name: "RYM", label: "Rent Yield Monitoring", description: "Monitoring levy on rental income yield." },
  { name: "RYP", label: "Rent Yield Payment", description: "Payment due on rental income yield." },
  { name: "DEV", label: "Development Levy", description: "Levies collected for local development projects." },
  { name: "PPT", label: "Petroleum Profits Tax", description: "Tax on profits earned from petroleum operations." },
  { name: "HCT", label: "Hydrocarbon Tax", description: "Tax on hydrocarbon production and sales." },
  { name: "PIT", label: "Personal Income Tax", description: "Income tax for individuals." },
  { name: "ESTIMATE_PPT", label: "Estimated Petroleum Profits Tax", description: "Estimated petroleum profits tax payable in advance." },
  { name: "ESTIMATE_HCT", label: "Estimated Hydrocarbon Tax", description: "Estimated hydrocarbon tax payable in advance." },
  { name: "VASP", label: "Virtual Asset Service Provider Tax", description: "Tax and registration fee for virtual asset service providers." },
  { name: "CBCR", label: "Country-by-Country Reporting", description: "Reporting levy for cross-border corporate tax compliance." },
  { name: "TP", label: "Transfer Pricing", description: "Tax compliance for related-party pricing transactions." },
  { name: "FSL", label: "Financial Statements Levy", description: "Levy for submission of financial statements." },
  { name: "IDL", label: "Information Disclosure Levy", description: "Levy for business information disclosure requirements." },
  { name: "ETRSD", label: "Electronic Tax Receipt Stamp Duty", description: "Stamp duty on electronic tax receipt issuance." },
  { name: "PRM", label: "Payment Reference Management", description: "Fee for managed payment reference services." },
  { name: "SMM", label: "Small and Medium Manufacturers", description: "Tax category for small and medium manufacturers." },
  { name: "CTR", label: "Companies Tax Return", description: "Return filing tax for companies." },
  { name: "ASI", label: "Automatic Exchange of Information", description: "Automatic sharing of information for tax transparency." },
  { name: "GFP", label: "Government Fiscal Portal", description: "Portal fee for government fiscal reporting." },
  { name: "SGB", label: "Sugar Tax / Sugar-Sweetened Beverage Tax", description: "Tax on sugar-sweetened beverages." },
  { name: "FEF", label: "Federal Education Fund", description: "Fund for federal education projects." }
];
var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function createTaxTypeDetail(entry, index) {
  const base = 36e7 + index * 12e6;
  const monthlyData = MONTHS.slice(0, 7).map((month, monthIdx) => {
    const seasonal = 0.86 + monthIdx * 0.04 + monthIdx % 2 * 0.03;
    const variance = 0.95 + Math.sin(monthIdx * 0.9) * 0.05;
    const revenue = Math.round(base * seasonal * variance / 1e6) * 1e6;
    return { month: `${month} 2026`, revenue };
  });
  const q1 = monthlyData.slice(0, 3).reduce((sum, item) => sum + item.revenue, 0);
  const q2 = monthlyData.slice(3, 6).reduce((sum, item) => sum + item.revenue, 0);
  const q3 = monthlyData[6].revenue;
  const q4 = Math.round((q1 + q2 + q3) * 0.24);
  const ytdRevenue = q1 + q2 + q3;
  const currentYear = Math.max(24, 92 - index * 1.2);
  const previousYear = Math.max(16, Math.round(currentYear * (0.72 + index % 4 * 0.04)));
  return {
    ...entry,
    currentYear,
    previousYear,
    ytdRevenue,
    monthRevenue: monthlyData[6].revenue,
    selectedMonth: "Jul 2026",
    monthlyData,
    quarterRevenue: { Q1: q1, Q2: q2, Q3: q3, Q4: q4 }
  };
}
var TAX_TYPE_DETAILS = TAX_TYPE_MASTER_LIST.map(createTaxTypeDetail);
var TOP_TAX_TYPES = TAX_TYPE_DETAILS.slice(0, 5).map((item) => ({ name: item.name, currentYear: item.currentYear, previousYear: item.previousYear, color: "#8B1A1A" }));
var BASE_TAXPAYERS = [
  { id: "TP001", name: "IKEJA TECH VENTURES", tin: "89012345-0008", office: "ETO Lagos", segment: "Emerging", status: "Filed", revenue: 444e5, riskScore: 22, lastFiled: "2026-06-15" },
  { id: "TP002", name: "GREENFIELD FARMS COOP", tin: "77023456-0012", office: "ETO Enugu", segment: "Medium", status: "Overdue", revenue: 0, riskScore: 78, lastFiled: "2025-12-30" },
  { id: "TP003", name: "HORIZON LOGISTICS LTD", tin: "56034567-0021", office: "ETO Abuja", segment: "Medium", status: "Filed", revenue: 621e5, riskScore: 15, lastFiled: "2026-06-20" },
  { id: "TP004", name: "NOVA RETAIL SOLUTIONS", tin: "63045678-0033", office: "ETO Lagos", segment: "Emerging", status: "Pending", revenue: 187e5, riskScore: 45, lastFiled: "2026-03-10" },
  { id: "TP005", name: "APEX CONSTRUCTION CO.", tin: "91056789-0045", office: "ETO Port Harcourt", segment: "Medium", status: "Filed", revenue: 953e5, riskScore: 8, lastFiled: "2026-06-28" },
  { id: "TP006", name: "STARLINK COMMS NIG.", tin: "48067890-0056", office: "ETO Kano", segment: "Emerging", status: "Overdue", revenue: 0, riskScore: 82, lastFiled: "2025-11-15" },
  { id: "TP007", name: "DELTA POWER SERVICES", tin: "72078901-0067", office: "ETO Abakaliki", segment: "Medium", status: "Filed", revenue: 382e5, riskScore: 30, lastFiled: "2026-06-10" },
  { id: "TP008", name: "BRIGHT FUTURE SCHOOLS", tin: "84089012-0078", office: "ETO Enugu", segment: "Emerging", status: "Pending", revenue: 115e5, riskScore: 38, lastFiled: "2026-04-05" }
];
var TAXPAYER_PREFIXES = [
  "Atlas",
  "Crescent",
  "Pinnacle",
  "Eastern",
  "Legacy",
  "Horizon",
  "Summit",
  "Unity",
  "Praxis",
  "Velocity",
  "Apex",
  "Falcon",
  "Emerald",
  "Orion",
  "Cedar",
  "Nova",
  "Sapphire",
  "Liberty",
  "Silverline",
  "Cardinal"
];
var TAXPAYER_INDUSTires = [
  "Logistics",
  "Holdings",
  "Enterprises",
  "Solutions",
  "Agriculture",
  "Investments",
  "Pharmaceuticals",
  "Technologies",
  "Properties",
  "Ventures",
  "Logistics Ltd",
  "Consulting",
  "Resources",
  "Energy",
  "Foods",
  "Services",
  "Systems",
  "Manufacturing",
  "Capital",
  "Diagnostics"
];
var TAXPAYER_SUFFIXES = ["Ltd", "Co.", "Inc.", "Group", "PLC", "Partners"];
var SEGMENTS = ["Medium", "Emerging"];
function padNumber(value, length) {
  return String(value).padStart(length, "0");
}
function fileDateForStatus(status, index) {
  const month = status === "Filed" ? 5 + index % 3 : status === "Pending" ? 3 + index % 2 : 11 - index % 5;
  const day = 5 + index * 7 % 21;
  const year = status === "Overdue" ? 2025 : 2026;
  return `${year}-${padNumber(month, 2)}-${padNumber(day, 2)}`;
}
function chooseStatus(index, branchIndex) {
  const offset = (branchIndex * 3 + index) % 10;
  if (offset < 5) return "Filed";
  if (offset < 8) return "Pending";
  return "Overdue";
}
function createBranchTaxpayer(branch, idx, globalIndex) {
  const prefix = TAXPAYER_PREFIXES[globalIndex * 3 % TAXPAYER_PREFIXES.length];
  const industry = TAXPAYER_INDUSTires[globalIndex * 5 % TAXPAYER_INDUSTires.length];
  const suffix = TAXPAYER_SUFFIXES[globalIndex % TAXPAYER_SUFFIXES.length];
  const name = `${prefix} ${industry} ${suffix}`;
  const status = chooseStatus(idx, globalIndex);
  const segment = SEGMENTS[(globalIndex + idx) % SEGMENTS.length];
  const baseRevenue = Math.max(8e6, Math.round(branch.collected / Math.max(1, branch.taxpayerCount) / 1e6) * 1e6);
  const revenue = status === "Filed" ? Math.round(baseRevenue * (1 + idx % 4 * 0.18)) : status === "Pending" ? Math.round(baseRevenue * 0.35) : 0;
  const riskScore = status === "Overdue" ? Math.min(95, 55 + idx * 3 % 36) : status === "Pending" ? 30 + idx * 4 % 26 : Math.max(10, 8 + idx * 5 % 28);
  return {
    id: `TP${padNumber(100 + globalIndex, 3)}`,
    name,
    tin: `${padNumber(89e7 + globalIndex * 7 % 99e6, 8)}-${padNumber(1e3 + globalIndex % 9e3, 4)}`,
    office: branch.name,
    segment,
    status,
    revenue,
    riskScore,
    lastFiled: fileDateForStatus(status, idx)
  };
}
function generateBranchTaxpayers(branchesByOffice) {
  let globalIndex = 0;
  return Object.values(branchesByOffice).flatMap(
    (branches) => branches.flatMap((branch, idx) => {
      const count = Math.min(branch.taxpayerCount, 48);
      const branchTaxpayers = Array.from({ length: count }, (_, localIndex) => {
        const taxpayer = createBranchTaxpayer(branch, localIndex, globalIndex);
        globalIndex += 1;
        return taxpayer;
      });
      return branchTaxpayers;
    })
  );
}
var STATE_NAMES = [
  "Abia",
  "Abuja",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara"
];
var TAX_TYPES = ["CIT", "VAT", "PAYE", "WHT", "Stamp Duty"];
function createSparkline(base) {
  return MONTHS.map((_, idx) => Math.round(base + idx * 2 + Math.sin(idx / 2) * 3));
}
function createHistoricalMonthlyData(baseCollected, baseTarget) {
  const monthlyData = [];
  const startYear = 2022;
  const endYear = 2026;
  const currentYear = 2026;
  const currentMonth = 6;
  for (let year = startYear; year <= endYear; year++) {
    const endMon = year === currentYear ? currentMonth + 1 : 12;
    for (let monthIdx = 0; monthIdx < endMon; monthIdx++) {
      const monthName = MONTHS[monthIdx];
      const monthStr = `${monthName} ${year}`;
      const yearsElapsed = year - startYear;
      const growthFactor = Math.pow(1.05, yearsElapsed);
      const seasonalFactor = monthIdx < 3 || monthIdx >= 10 ? 1.15 : monthIdx < 6 ? 0.95 : 0.98;
      const qtrFactor = monthIdx % 3 === 2 ? 1.12 : 1;
      const variance = 0.92 + Math.sin(year * 7 + monthIdx * 13) * 0.08;
      const baseMthCollected = baseCollected / 12;
      const baseMthTarget = baseTarget / 12;
      const collected = Math.round(baseMthCollected * growthFactor * seasonalFactor * qtrFactor * variance);
      const target = Math.round(baseMthTarget * growthFactor * 1.08);
      monthlyData.push({
        month: monthStr,
        collected,
        target
      });
    }
  }
  return monthlyData;
}
function createRecentActivity(state, topTaxType, achievedPercent) {
  const severity = achievedPercent >= 60 ? "success" : achievedPercent >= 40 ? "warning" : "error";
  return [
    { date: "2026-07-01", event: `${state} office recorded strong ${topTaxType} collections this month`, type: "success" },
    { date: "2026-06-28", event: `${state} compliance drive issued updated notices to high-risk filers`, type: "warning" },
    { date: "2026-06-20", event: `New taxpayer registrations completed under ${topTaxType}`, type: "info" },
    { date: "2026-06-10", event: `${state} office performance review triggered ${severity} alerts`, type: severity }
  ];
}
var TAX_OFFICES = STATE_NAMES.map((state, idx) => {
  const target = 52e7 + idx * 22e6;
  const achievedPercent = Math.min(88, 28 + idx % 6 * 10 + idx % 4 * 3);
  const collected = Math.round(target * achievedPercent / 100);
  const taxpayerCount = 240 + idx * 14;
  const filedCount = Math.min(taxpayerCount, Math.max(0, Math.round(taxpayerCount * (0.55 + idx % 5 * 0.06))));
  const overdueCount = Math.max(0, taxpayerCount - filedCount);
  const riskScore = Math.min(85, Math.max(18, 28 + (5 - idx % 6) * 6 - Math.floor(achievedPercent / 10)));
  const ytdGrowth = Number(Math.max(-20, Math.min(24, -16 + idx * 1.1)).toFixed(1));
  const topTaxType = TAX_TYPES[idx % TAX_TYPES.length];
  const baseSpark = Math.max(18, Math.round(collected / 9e7));
  const baseMonthly = Math.max(18, Math.round(target / 12 / 1.15));
  return {
    id: state.toLowerCase().replace(/\s+/g, "-"),
    shortName: state.replace(/\s+/g, "").slice(0, 3).toUpperCase(),
    fullName: `ETO ${state}`,
    state: `${state} State`,
    target,
    collected,
    achievedPercent,
    taxpayerCount,
    filedCount,
    overdueCount,
    riskScore,
    topTaxType,
    ytdGrowth,
    sparkline: createSparkline(baseSpark),
    monthlyData: createHistoricalMonthlyData(baseMonthly * 12, target),
    recentActivity: createRecentActivity(state, topTaxType, achievedPercent)
  };
});
var TAX_OFFICE_BRANCHES = TAX_OFFICES.reduce((acc, office) => {
  const branches = ["Central", "North", "South"].map((label, i) => {
    const factor = 0.28 + i * 0.18;
    return {
      id: `${office.id}-${label.toLowerCase()}`,
      name: `${office.fullName} - ${label} Branch`,
      collected: Math.round(office.collected * factor),
      target: Math.round(office.target * (0.25 + i * 0.05)),
      taxpayerCount: Math.max(12, Math.round(office.taxpayerCount * (0.22 + i * 0.18)))
    };
  });
  acc[office.id] = branches;
  return acc;
}, {});
var TAXPAYERS = [
  ...BASE_TAXPAYERS,
  ...generateBranchTaxpayers(TAX_OFFICE_BRANCHES)
];
var formatCurrency = (val, decimals = 0) => {
  const absVal = Math.abs(val);
  const sign = val < 0 ? "-" : "";
  if (absVal >= 1e9) return `${sign}${(absVal / 1e9).toFixed(3)}b`;
  if (absVal >= 1e6) return `${sign}${(absVal / 1e6).toFixed(3)}m`;
  if (absVal >= 1e3) return `${sign}${(absVal / 1e3).toFixed(0)}k`;
  return `${sign}${absVal.toFixed(decimals)}`;
};

// src/components/ui/TaxpayersLoader.tsx
var import_react = __toESM(require_react(), 1);

// src/assets/nrs-logo.png
var nrs_logo_default = "./nrs-logo-Q2PELNYH.png";

// src/components/features/NRSLogo.tsx
function NRSLogo({ className = "h-10 sm:h-12" }) {
  return /* @__PURE__ */ React.createElement(
    "img",
    {
      src: nrs_logo_default,
      alt: "Nigeria Revenue Service",
      className: `${className} max-w-full w-auto object-contain`
    }
  );
}

// src/components/ui/TaxpayersLoader.tsx
function TaxpayersLoader() {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center", role: "status", "aria-label": "Loading taxpayers page" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "absolute inset-0 z-0 bg-gradient-to-br from-white/90 to-gray-100/90 backdrop-blur-sm" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "relative z-10 flex flex-col items-center gap-4" }, /* @__PURE__ */ import_react.default.createElement(NRSLogo, { className: "h-20 sm:h-24 animate-pulse" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "text-sm text-slate-500" }, "Loading taxpayers\u2026")));
}

// src/assets/hero-taxpayers.jpg
var hero_taxpayers_default = "./hero-taxpayers-VHSIQJMF.jpg";

// src/pages/TaxPayersPage.tsx
function TaxpayersPage() {
  const [isLoading, setIsLoading] = (0, import_react2.useState)(true);
  const [search, setSearch] = (0, import_react2.useState)("");
  const [statusFilter, setStatusFilter] = (0, import_react2.useState)("All Status");
  const [segmentFilter, setSegmentFilter] = (0, import_react2.useState)("All Segments");
  const [visible, setVisible] = (0, import_react2.useState)(false);
  const [insightIndex, setInsightIndex] = (0, import_react2.useState)(0);
  const [insightVisible, setInsightVisible] = (0, import_react2.useState)(true);
  (0, import_react2.useEffect)(() => {
    const t = window.setTimeout(() => setIsLoading(false), 3e3);
    return () => window.clearTimeout(t);
  }, []);
  (0, import_react2.useEffect)(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  if (isLoading) return /* @__PURE__ */ import_react2.default.createElement("div", { className: "min-h-screen" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "min-h-screen flex items-center justify-center" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "w-full" }, /* @__PURE__ */ import_react2.default.createElement(TaxpayersLoader, null))));
  const filtered = (0, import_react2.useMemo)(() => TAXPAYERS.filter((taxpayer) => {
    const query = search.toLowerCase();
    const matchesSearch = !query || taxpayer.name.toLowerCase().includes(query) || taxpayer.tin.toLowerCase().includes(query) || taxpayer.office.toLowerCase().includes(query);
    const matchesStatus = statusFilter === "All Status" || taxpayer.status === statusFilter;
    const matchesSegment = segmentFilter === "All Segments" || taxpayer.segment === segmentFilter;
    return matchesSearch && matchesStatus && matchesSegment;
  }), [search, statusFilter, segmentFilter]);
  const counts = (0, import_react2.useMemo)(() => ({
    total: TAXPAYERS.length,
    filed: TAXPAYERS.filter((taxpayer) => taxpayer.status === "Filed").length,
    pending: TAXPAYERS.filter((taxpayer) => taxpayer.status === "Pending").length,
    overdue: TAXPAYERS.filter((taxpayer) => taxpayer.status === "Overdue").length
  }), []);
  const averageRevenue = (0, import_react2.useMemo)(() => {
    const filedTaxpayers = TAXPAYERS.filter((taxpayer) => taxpayer.status === "Filed" && taxpayer.revenue > 0);
    return filedTaxpayers.reduce((sum, taxpayer) => sum + taxpayer.revenue, 0) / (filedTaxpayers.length || 1);
  }, []);
  const filingRate = Math.round(counts.filed / counts.total * 100);
  const aiInsights = [
    `${counts.total} taxpayers are currently registered across the medium and emerging taxpayer portfolio.`,
    `${counts.filed} taxpayers have filed, placing the portfolio filing rate at ${filingRate}%.`,
    `${counts.pending} taxpayer${counts.pending !== 1 ? "s are" : " is"} pending a filing decision and should be reviewed this cycle.`,
    `${counts.overdue} taxpayer${counts.overdue !== 1 ? "s are" : " is"} overdue for filing. High-risk accounts need immediate follow-up.`,
    `Average revenue per filed taxpayer is ${formatCurrency(averageRevenue)}. Focus outreach on accounts with the strongest filing potential.`
  ];
  (0, import_react2.useEffect)(() => {
    let fadeTimer;
    const rotationTimer = window.setInterval(() => {
      setInsightVisible(false);
      fadeTimer = window.setTimeout(() => {
        setInsightIndex((current) => (current + 1) % aiInsights.length);
        setInsightVisible(true);
      }, 450);
    }, 6500);
    return () => {
      window.clearInterval(rotationTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, [aiInsights.length]);
  const kpiCards = [
    { label: "TOTAL", value: counts.total, icon: "trend", background: "bg-gray-100", color: "text-gray-700" },
    { label: "FILED", value: counts.filed, icon: "check", background: "bg-green-100", color: "text-green-600" },
    { label: "PENDING", value: counts.pending, icon: "clock", background: "bg-amber-100", color: "text-amber-500" },
    { label: "OVERDUE", value: counts.overdue, icon: "alert", background: "bg-red-100", color: "text-red-500" }
  ];
  function KPIIcon({ type, className }) {
    if (type === "trend") return /* @__PURE__ */ import_react2.default.createElement("svg", { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "17 6 23 6 23 12" }));
    if (type === "check") return /* @__PURE__ */ import_react2.default.createElement("svg", { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "22 4 12 14.01 9 11.01" }));
    if (type === "clock") return /* @__PURE__ */ import_react2.default.createElement("svg", { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "12 6 12 12 16 14" }));
    return /* @__PURE__ */ import_react2.default.createElement("svg", { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" }));
  }
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "relative min-h-screen overflow-hidden" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-3xl" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: `relative space-y-5 transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}` }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-4" }, kpiCards.map((card, index) => /* @__PURE__ */ import_react2.default.createElement("div", { key: card.label, className: "nrs-card flex items-center gap-3 p-4 transition-all duration-500", style: { transitionDelay: `${index * 60}ms` } }, /* @__PURE__ */ import_react2.default.createElement("div", { className: `flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${card.background} ${card.color}` }, /* @__PURE__ */ import_react2.default.createElement(KPIIcon, { type: card.icon, className: "h-5 w-5" })), /* @__PURE__ */ import_react2.default.createElement("div", null, /* @__PURE__ */ import_react2.default.createElement("p", { className: "text-[10px] font-semibold uppercase tracking-widest text-gray-400" }, card.label), /* @__PURE__ */ import_react2.default.createElement("p", { className: "mt-0.5 text-2xl font-semibold leading-none text-gray-900" }, card.value)))))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "relative h-44 overflow-hidden rounded-xl" }, /* @__PURE__ */ import_react2.default.createElement("img", { src: hero_taxpayers_default, alt: "Taxpayers analytics", className: "absolute inset-0 block h-full w-full object-cover" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "absolute bottom-0 left-0 p-5 text-white" }, /* @__PURE__ */ import_react2.default.createElement("p", { className: "mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/70" }, "AI-POWERED MODULE"), /* @__PURE__ */ import_react2.default.createElement("h2", { className: "text-lg font-semibold" }, "Medium & Emerging Taxpayers"), /* @__PURE__ */ import_react2.default.createElement("p", { className: "mt-0.5 text-xs text-white/70" }, "Registrations, filings & revenue analytics"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-start gap-4 rounded-xl bg-[#8B1A1A] px-5 py-4" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/20" }, /* @__PURE__ */ import_react2.default.createElement("svg", { className: "h-5 w-5 text-white", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }), /* @__PURE__ */ import_react2.default.createElement("polyline", { points: "17 6 23 6 23 12" }))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ import_react2.default.createElement("p", { className: "mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/70" }, "AI INSIGHT"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "relative min-h-[3rem]" }, /* @__PURE__ */ import_react2.default.createElement(
    "p",
    {
      key: insightIndex,
      className: `absolute inset-x-0 top-0 text-sm font-medium leading-relaxed text-white transition-all duration-500 ${insightVisible ? "animate-fade-up opacity-100" : "-translate-y-2 opacity-0"}`
    },
    aiInsights[insightIndex]
  )))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "nrs-card space-y-3 p-4" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react2.default.createElement("svg", { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2" }, /* @__PURE__ */ import_react2.default.createElement("circle", { cx: "11", cy: "11", r: "8" }), /* @__PURE__ */ import_react2.default.createElement("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })), /* @__PURE__ */ import_react2.default.createElement("input", { value: search, onChange: (event) => setSearch(event.target.value), placeholder: "Search by name, TIN or office...", className: "w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm transition-all focus:border-[#8B1A1A] focus:outline-none focus:ring-2 focus:ring-[#8B1A1A]/10" })), /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, ["All Status", "Filed", "Pending", "Overdue"].map((filter) => /* @__PURE__ */ import_react2.default.createElement("button", { key: filter, onClick: () => setStatusFilter(filter), className: `pill-btn ${statusFilter === filter ? "pill-btn-active" : "pill-btn-inactive"}` }, filter)), /* @__PURE__ */ import_react2.default.createElement("div", { className: "h-5 w-px bg-gray-200" }), ["All Segments", "Medium", "Emerging"].map((filter) => /* @__PURE__ */ import_react2.default.createElement("button", { key: filter, onClick: () => setSegmentFilter(filter), className: `pill-btn ${segmentFilter === filter ? "pill-btn-active" : "pill-btn-inactive"}` }, filter)))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "nrs-card p-5" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "mb-4" }, /* @__PURE__ */ import_react2.default.createElement("p", { className: "text-base font-semibold text-gray-800" }, "Taxpayer Roster"), /* @__PURE__ */ import_react2.default.createElement("p", { className: "mt-0.5 text-xs text-gray-400" }, filtered.length, " registered accounts")), filtered.length === 0 ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "py-12 text-center text-sm text-gray-400" }, "No taxpayers match your filters.") : /* @__PURE__ */ import_react2.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "w-full text-xs" }, /* @__PURE__ */ import_react2.default.createElement("thead", null, /* @__PURE__ */ import_react2.default.createElement("tr", { className: "border-b border-gray-100" }, /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Taxpayer"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "TIN"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-2 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Segment"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-2 py-2 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Revenue"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-2 py-2 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Risk"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-2 py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Status"), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-3 py-2 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-400" }, "Last Filed"))), /* @__PURE__ */ import_react2.default.createElement("tbody", { className: "divide-y divide-[#8B1A1A]/40" }, filtered.map((taxpayer) => {
    const statusColors = {
      Filed: "bg-green-100 text-green-700",
      Pending: "bg-amber-100 text-amber-700",
      Overdue: "bg-red-100 text-red-600"
    };
    const riskColor = taxpayer.riskScore >= 60 ? "text-red-500" : taxpayer.riskScore >= 40 ? "text-amber-500" : "text-green-600";
    return /* @__PURE__ */ import_react2.default.createElement("tr", { key: taxpayer.id, className: "group transition-colors hover:bg-gray-50/80" }, /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-3 py-3" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[#8B1A1A] text-[10px] font-semibold text-white" }, taxpayer.name[0]), /* @__PURE__ */ import_react2.default.createElement("p", { className: "text-[11px] font-semibold leading-tight text-gray-900" }, taxpayer.name))), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-2 py-3 font-mono text-[10px] text-gray-400" }, taxpayer.tin), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-2 py-3" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: `rounded-full px-2 py-0.5 text-[10px] font-semibold ${taxpayer.segment === "Medium" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-600"}` }, taxpayer.segment)), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-2 py-3 text-right text-[11px] font-semibold text-gray-800" }, taxpayer.revenue > 0 ? `\u20A6${formatCurrency(taxpayer.revenue)}` : "-"), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-2 py-3 text-right" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: `text-xs font-semibold ${riskColor}` }, taxpayer.riskScore)), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-2 py-3 text-center" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: `rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColors[taxpayer.status]}` }, taxpayer.status)), /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-3 py-3 text-right text-[10px] text-gray-400" }, taxpayer.lastFiled));
  }))))), /* @__PURE__ */ import_react2.default.createElement("p", { className: "pb-2 text-center text-xs text-gray-400" }, "Showing ", filtered.length, " of ", TAXPAYERS.length, " taxpayers"));
}
export {
  TaxpayersPage as default
};
/*! Bundled license information:

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
