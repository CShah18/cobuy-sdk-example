var Qv = { exports: {} }, D0 = {};
var BE;
function AA() {
  if (BE) return D0;
  BE = 1;
  var Q = Symbol.for("react.transitional.element"), U = Symbol.for("react.fragment");
  function oe(j, Me, Ue) {
    var xe = null;
    if (Ue !== void 0 && (xe = "" + Ue), Me.key !== void 0 && (xe = "" + Me.key), "key" in Me) {
      Ue = {};
      for (var yt in Me)
        yt !== "key" && (Ue[yt] = Me[yt]);
    } else Ue = Me;
    return Me = Ue.ref, {
      $$typeof: Q,
      type: j,
      key: xe,
      ref: Me !== void 0 ? Me : null,
      props: Ue
    };
  }
  return D0.Fragment = U, D0.jsx = oe, D0.jsxs = oe, D0;
}
var R0 = {}, Lv = { exports: {} }, Ze = {};
var qE;
function OA() {
  if (qE) return Ze;
  qE = 1;
  var Q = Symbol.for("react.transitional.element"), U = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), j = Symbol.for("react.strict_mode"), Me = Symbol.for("react.profiler"), Ue = Symbol.for("react.consumer"), xe = Symbol.for("react.context"), yt = Symbol.for("react.forward_ref"), V = Symbol.for("react.suspense"), Z = Symbol.for("react.memo"), Xe = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), W = Symbol.iterator;
  function x(O) {
    return O === null || typeof O != "object" ? null : (O = W && O[W] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var ue = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, se = Object.assign, bt = {};
  function Le(O, A, k) {
    this.props = O, this.context = A, this.refs = bt, this.updater = k || ue;
  }
  Le.prototype.isReactComponent = {}, Le.prototype.setState = function(O, A) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, A, "setState");
  }, Le.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function Fe() {
  }
  Fe.prototype = Le.prototype;
  function St(O, A, k) {
    this.props = O, this.context = A, this.refs = bt, this.updater = k || ue;
  }
  var Ie = St.prototype = new Fe();
  Ie.constructor = St, se(Ie, Le.prototype), Ie.isPureReactComponent = !0;
  var Gt = Array.isArray;
  function At() {
  }
  var Be = { H: null, A: null, T: null, S: null }, Ct = Object.prototype.hasOwnProperty;
  function at(O, A, k) {
    var te = k.ref;
    return {
      $$typeof: Q,
      type: O,
      key: A,
      ref: te !== void 0 ? te : null,
      props: k
    };
  }
  function Jt(O, A) {
    return at(O.type, A, O.props);
  }
  function de(O) {
    return typeof O == "object" && O !== null && O.$$typeof === Q;
  }
  function Ot(O) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(k) {
      return A[k];
    });
  }
  var Oe = /\/+/g;
  function Ne(O, A) {
    return typeof O == "object" && O !== null && O.key != null ? Ot("" + O.key) : A.toString(36);
  }
  function wt(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(At, At) : (O.status = "pending", O.then(
          function(A) {
            O.status === "pending" && (O.status = "fulfilled", O.value = A);
          },
          function(A) {
            O.status === "pending" && (O.status = "rejected", O.reason = A);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function L(O, A, k, te, ae) {
    var ze = typeof O;
    (ze === "undefined" || ze === "boolean") && (O = null);
    var nt = !1;
    if (O === null) nt = !0;
    else
      switch (ze) {
        case "bigint":
        case "string":
        case "number":
          nt = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case Q:
            case U:
              nt = !0;
              break;
            case Xe:
              return nt = O._init, L(
                nt(O._payload),
                A,
                k,
                te,
                ae
              );
          }
      }
    if (nt)
      return ae = ae(O), nt = te === "" ? "." + Ne(O, 0) : te, Gt(ae) ? (k = "", nt != null && (k = nt.replace(Oe, "$&/") + "/"), L(ae, A, k, "", function(la) {
        return la;
      })) : ae != null && (de(ae) && (ae = Jt(
        ae,
        k + (ae.key == null || O && O.key === ae.key ? "" : ("" + ae.key).replace(
          Oe,
          "$&/"
        ) + "/") + nt
      )), A.push(ae)), 1;
    nt = 0;
    var Pe = te === "" ? "." : te + ":";
    if (Gt(O))
      for (var _t = 0; _t < O.length; _t++)
        te = O[_t], ze = Pe + Ne(te, _t), nt += L(
          te,
          A,
          k,
          ze,
          ae
        );
    else if (_t = x(O), typeof _t == "function")
      for (O = _t.call(O), _t = 0; !(te = O.next()).done; )
        te = te.value, ze = Pe + Ne(te, _t++), nt += L(
          te,
          A,
          k,
          ze,
          ae
        );
    else if (ze === "object") {
      if (typeof O.then == "function")
        return L(
          wt(O),
          A,
          k,
          te,
          ae
        );
      throw A = String(O), Error(
        "Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return nt;
  }
  function q(O, A, k) {
    if (O == null) return O;
    var te = [], ae = 0;
    return L(O, te, "", "", function(ze) {
      return A.call(k, ze, ae++);
    }), te;
  }
  function ee(O) {
    if (O._status === -1) {
      var A = O._result;
      A = A(), A.then(
        function(k) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = k);
        },
        function(k) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = k);
        }
      ), O._status === -1 && (O._status = 0, O._result = A);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var ce = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var A = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(A)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  }, Se = {
    map: q,
    forEach: function(O, A, k) {
      q(
        O,
        function() {
          A.apply(this, arguments);
        },
        k
      );
    },
    count: function(O) {
      var A = 0;
      return q(O, function() {
        A++;
      }), A;
    },
    toArray: function(O) {
      return q(O, function(A) {
        return A;
      }) || [];
    },
    only: function(O) {
      if (!de(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return Ze.Activity = me, Ze.Children = Se, Ze.Component = Le, Ze.Fragment = oe, Ze.Profiler = Me, Ze.PureComponent = St, Ze.StrictMode = j, Ze.Suspense = V, Ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Be, Ze.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return Be.H.useMemoCache(O);
    }
  }, Ze.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, Ze.cacheSignal = function() {
    return null;
  }, Ze.cloneElement = function(O, A, k) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var te = se({}, O.props), ae = O.key;
    if (A != null)
      for (ze in A.key !== void 0 && (ae = "" + A.key), A)
        !Ct.call(A, ze) || ze === "key" || ze === "__self" || ze === "__source" || ze === "ref" && A.ref === void 0 || (te[ze] = A[ze]);
    var ze = arguments.length - 2;
    if (ze === 1) te.children = k;
    else if (1 < ze) {
      for (var nt = Array(ze), Pe = 0; Pe < ze; Pe++)
        nt[Pe] = arguments[Pe + 2];
      te.children = nt;
    }
    return at(O.type, ae, te);
  }, Ze.createContext = function(O) {
    return O = {
      $$typeof: xe,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: Ue,
      _context: O
    }, O;
  }, Ze.createElement = function(O, A, k) {
    var te, ae = {}, ze = null;
    if (A != null)
      for (te in A.key !== void 0 && (ze = "" + A.key), A)
        Ct.call(A, te) && te !== "key" && te !== "__self" && te !== "__source" && (ae[te] = A[te]);
    var nt = arguments.length - 2;
    if (nt === 1) ae.children = k;
    else if (1 < nt) {
      for (var Pe = Array(nt), _t = 0; _t < nt; _t++)
        Pe[_t] = arguments[_t + 2];
      ae.children = Pe;
    }
    if (O && O.defaultProps)
      for (te in nt = O.defaultProps, nt)
        ae[te] === void 0 && (ae[te] = nt[te]);
    return at(O, ze, ae);
  }, Ze.createRef = function() {
    return { current: null };
  }, Ze.forwardRef = function(O) {
    return { $$typeof: yt, render: O };
  }, Ze.isValidElement = de, Ze.lazy = function(O) {
    return {
      $$typeof: Xe,
      _payload: { _status: -1, _result: O },
      _init: ee
    };
  }, Ze.memo = function(O, A) {
    return {
      $$typeof: Z,
      type: O,
      compare: A === void 0 ? null : A
    };
  }, Ze.startTransition = function(O) {
    var A = Be.T, k = {};
    Be.T = k;
    try {
      var te = O(), ae = Be.S;
      ae !== null && ae(k, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(At, ce);
    } catch (ze) {
      ce(ze);
    } finally {
      A !== null && k.types !== null && (A.types = k.types), Be.T = A;
    }
  }, Ze.unstable_useCacheRefresh = function() {
    return Be.H.useCacheRefresh();
  }, Ze.use = function(O) {
    return Be.H.use(O);
  }, Ze.useActionState = function(O, A, k) {
    return Be.H.useActionState(O, A, k);
  }, Ze.useCallback = function(O, A) {
    return Be.H.useCallback(O, A);
  }, Ze.useContext = function(O) {
    return Be.H.useContext(O);
  }, Ze.useDebugValue = function() {
  }, Ze.useDeferredValue = function(O, A) {
    return Be.H.useDeferredValue(O, A);
  }, Ze.useEffect = function(O, A) {
    return Be.H.useEffect(O, A);
  }, Ze.useEffectEvent = function(O) {
    return Be.H.useEffectEvent(O);
  }, Ze.useId = function() {
    return Be.H.useId();
  }, Ze.useImperativeHandle = function(O, A, k) {
    return Be.H.useImperativeHandle(O, A, k);
  }, Ze.useInsertionEffect = function(O, A) {
    return Be.H.useInsertionEffect(O, A);
  }, Ze.useLayoutEffect = function(O, A) {
    return Be.H.useLayoutEffect(O, A);
  }, Ze.useMemo = function(O, A) {
    return Be.H.useMemo(O, A);
  }, Ze.useOptimistic = function(O, A) {
    return Be.H.useOptimistic(O, A);
  }, Ze.useReducer = function(O, A, k) {
    return Be.H.useReducer(O, A, k);
  }, Ze.useRef = function(O) {
    return Be.H.useRef(O);
  }, Ze.useState = function(O) {
    return Be.H.useState(O);
  }, Ze.useSyncExternalStore = function(O, A, k) {
    return Be.H.useSyncExternalStore(
      O,
      A,
      k
    );
  }, Ze.useTransition = function() {
    return Be.H.useTransition();
  }, Ze.version = "19.2.1", Ze;
}
var U0 = { exports: {} };
U0.exports;
var YE;
function _A() {
  return YE || (YE = 1, (function(Q, U) {
    var oe = {};
    oe.NODE_ENV !== "production" && (function() {
      function j(g, M) {
        Object.defineProperty(xe.prototype, g, {
          get: function() {
            console.warn(
              "%s(...) is deprecated in plain JavaScript React classes. %s",
              M[0],
              M[1]
            );
          }
        });
      }
      function Me(g) {
        return g === null || typeof g != "object" ? null : (g = Ac && g[Ac] || g["@@iterator"], typeof g == "function" ? g : null);
      }
      function Ue(g, M) {
        g = (g = g.constructor) && (g.displayName || g.name) || "ReactClass";
        var P = g + "." + M;
        Fa[P] || (console.error(
          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
          M,
          g
        ), Fa[P] = !0);
      }
      function xe(g, M, P) {
        this.props = g, this.context = M, this.refs = Mt, this.updater = P || ii;
      }
      function yt() {
      }
      function V(g, M, P) {
        this.props = g, this.context = M, this.refs = Mt, this.updater = P || ii;
      }
      function Z() {
      }
      function Xe(g) {
        return "" + g;
      }
      function me(g) {
        try {
          Xe(g);
          var M = !1;
        } catch {
          M = !0;
        }
        if (M) {
          M = console;
          var P = M.error, le = typeof Symbol == "function" && Symbol.toStringTag && g[Symbol.toStringTag] || g.constructor.name || "Object";
          return P.call(
            M,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            le
          ), Xe(g);
        }
      }
      function W(g) {
        if (g == null) return null;
        if (typeof g == "function")
          return g.$$typeof === tr ? null : g.displayName || g.name || null;
        if (typeof g == "string") return g;
        switch (g) {
          case A:
            return "Fragment";
          case te:
            return "Profiler";
          case k:
            return "StrictMode";
          case Pe:
            return "Suspense";
          case _t:
            return "SuspenseList";
          case re:
            return "Activity";
        }
        if (typeof g == "object")
          switch (typeof g.tag == "number" && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), g.$$typeof) {
            case O:
              return "Portal";
            case ze:
              return g.displayName || "Context";
            case ae:
              return (g._context.displayName || "Context") + ".Consumer";
            case nt:
              var M = g.render;
              return g = g.displayName, g || (g = M.displayName || M.name || "", g = g !== "" ? "ForwardRef(" + g + ")" : "ForwardRef"), g;
            case la:
              return M = g.displayName || null, M !== null ? M : W(g.type) || "Memo";
            case vn:
              M = g._payload, g = g._init;
              try {
                return W(g(M));
              } catch {
              }
          }
        return null;
      }
      function x(g) {
        if (g === A) return "<>";
        if (typeof g == "object" && g !== null && g.$$typeof === vn)
          return "<...>";
        try {
          var M = W(g);
          return M ? "<" + M + ">" : "<...>";
        } catch {
          return "<...>";
        }
      }
      function ue() {
        var g = pe.A;
        return g === null ? null : g.getOwner();
      }
      function se() {
        return Error("react-stack-top-frame");
      }
      function bt(g) {
        if (jo.call(g, "key")) {
          var M = Object.getOwnPropertyDescriptor(g, "key").get;
          if (M && M.isReactWarning) return !1;
        }
        return g.key !== void 0;
      }
      function Le(g, M) {
        function P() {
          Al || (Al = !0, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            M
          ));
        }
        P.isReactWarning = !0, Object.defineProperty(g, "key", {
          get: P,
          configurable: !0
        });
      }
      function Fe() {
        var g = W(this.type);
        return lr[g] || (lr[g] = !0, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        )), g = this.props.ref, g !== void 0 ? g : null;
      }
      function St(g, M, P, le, he, je) {
        var ge = P.ref;
        return g = {
          $$typeof: Se,
          type: g,
          key: M,
          props: P,
          _owner: le
        }, (ge !== void 0 ? ge : null) !== null ? Object.defineProperty(g, "ref", {
          enumerable: !1,
          get: Fe
        }) : Object.defineProperty(g, "ref", { enumerable: !1, value: null }), g._store = {}, Object.defineProperty(g._store, "validated", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: 0
        }), Object.defineProperty(g, "_debugInfo", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: null
        }), Object.defineProperty(g, "_debugStack", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: he
        }), Object.defineProperty(g, "_debugTask", {
          configurable: !1,
          enumerable: !1,
          writable: !0,
          value: je
        }), Object.freeze && (Object.freeze(g.props), Object.freeze(g)), g;
      }
      function Ie(g, M) {
        return M = St(
          g.type,
          M,
          g.props,
          g._owner,
          g._debugStack,
          g._debugTask
        ), g._store && (M._store.validated = g._store.validated), M;
      }
      function Gt(g) {
        At(g) ? g._store && (g._store.validated = 1) : typeof g == "object" && g !== null && g.$$typeof === vn && (g._payload.status === "fulfilled" ? At(g._payload.value) && g._payload.value._store && (g._payload.value._store.validated = 1) : g._store && (g._store.validated = 1));
      }
      function At(g) {
        return typeof g == "object" && g !== null && g.$$typeof === Se;
      }
      function Be(g) {
        var M = { "=": "=0", ":": "=2" };
        return "$" + g.replace(/[=:]/g, function(P) {
          return M[P];
        });
      }
      function Ct(g, M) {
        return typeof g == "object" && g !== null && g.key != null ? (me(g.key), Be("" + g.key)) : M.toString(36);
      }
      function at(g) {
        switch (g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
          default:
            switch (typeof g.status == "string" ? g.then(Z, Z) : (g.status = "pending", g.then(
              function(M) {
                g.status === "pending" && (g.status = "fulfilled", g.value = M);
              },
              function(M) {
                g.status === "pending" && (g.status = "rejected", g.reason = M);
              }
            )), g.status) {
              case "fulfilled":
                return g.value;
              case "rejected":
                throw g.reason;
            }
        }
        throw g;
      }
      function Jt(g, M, P, le, he) {
        var je = typeof g;
        (je === "undefined" || je === "boolean") && (g = null);
        var ge = !1;
        if (g === null) ge = !0;
        else
          switch (je) {
            case "bigint":
            case "string":
            case "number":
              ge = !0;
              break;
            case "object":
              switch (g.$$typeof) {
                case Se:
                case O:
                  ge = !0;
                  break;
                case vn:
                  return ge = g._init, Jt(
                    ge(g._payload),
                    M,
                    P,
                    le,
                    he
                  );
              }
          }
        if (ge) {
          ge = g, he = he(ge);
          var rt = le === "" ? "." + Ct(ge, 0) : le;
          return Yi(he) ? (P = "", rt != null && (P = rt.replace(ar, "$&/") + "/"), Jt(he, M, P, "", function(Xl) {
            return Xl;
          })) : he != null && (At(he) && (he.key != null && (ge && ge.key === he.key || me(he.key)), P = Ie(
            he,
            P + (he.key == null || ge && ge.key === he.key ? "" : ("" + he.key).replace(
              ar,
              "$&/"
            ) + "/") + rt
          ), le !== "" && ge != null && At(ge) && ge.key == null && ge._store && !ge._store.validated && (P._store.validated = 2), he = P), M.push(he)), 1;
        }
        if (ge = 0, rt = le === "" ? "." : le + ":", Yi(g))
          for (var Ge = 0; Ge < g.length; Ge++)
            le = g[Ge], je = rt + Ct(le, Ge), ge += Jt(
              le,
              M,
              P,
              je,
              he
            );
        else if (Ge = Me(g), typeof Ge == "function")
          for (Ge === g.entries && (Xi || console.warn(
            "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
          ), Xi = !0), g = Ge.call(g), Ge = 0; !(le = g.next()).done; )
            le = le.value, je = rt + Ct(le, Ge++), ge += Jt(
              le,
              M,
              P,
              je,
              he
            );
        else if (je === "object") {
          if (typeof g.then == "function")
            return Jt(
              at(g),
              M,
              P,
              le,
              he
            );
          throw M = String(g), Error(
            "Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return ge;
      }
      function de(g, M, P) {
        if (g == null) return g;
        var le = [], he = 0;
        return Jt(g, le, "", "", function(je) {
          return M.call(P, je, he++);
        }), le;
      }
      function Ot(g) {
        if (g._status === -1) {
          var M = g._ioInfo;
          M != null && (M.start = M.end = performance.now()), M = g._result;
          var P = M();
          if (P.then(
            function(he) {
              if (g._status === 0 || g._status === -1) {
                g._status = 1, g._result = he;
                var je = g._ioInfo;
                je != null && (je.end = performance.now()), P.status === void 0 && (P.status = "fulfilled", P.value = he);
              }
            },
            function(he) {
              if (g._status === 0 || g._status === -1) {
                g._status = 2, g._result = he;
                var je = g._ioInfo;
                je != null && (je.end = performance.now()), P.status === void 0 && (P.status = "rejected", P.reason = he);
              }
            }
          ), M = g._ioInfo, M != null) {
            M.value = P;
            var le = P.displayName;
            typeof le == "string" && (M.name = le);
          }
          g._status === -1 && (g._status = 0, g._result = P);
        }
        if (g._status === 1)
          return M = g._result, M === void 0 && console.error(
            `lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,
            M
          ), "default" in M || console.error(
            `lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,
            M
          ), M.default;
        throw g._result;
      }
      function Oe() {
        var g = pe.H;
        return g === null && console.error(
          `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
        ), g;
      }
      function Ne() {
        pe.asyncTransitions--;
      }
      function wt(g) {
        if (wn === null)
          try {
            var M = ("require" + Math.random()).slice(0, 7);
            wn = (Q && Q[M]).call(
              Q,
              "timers"
            ).setImmediate;
          } catch {
            wn = function(le) {
              ur === !1 && (ur = !0, typeof MessageChannel > "u" && console.error(
                "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
              ));
              var he = new MessageChannel();
              he.port1.onmessage = le, he.port2.postMessage(void 0);
            };
          }
        return wn(g);
      }
      function L(g) {
        return 1 < g.length && typeof AggregateError == "function" ? new AggregateError(g) : g[0];
      }
      function q(g, M) {
        M !== vl - 1 && console.error(
          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
        ), vl = M;
      }
      function ee(g, M, P) {
        var le = pe.actQueue;
        if (le !== null)
          if (le.length !== 0)
            try {
              ce(le), wt(function() {
                return ee(g, M, P);
              });
              return;
            } catch (he) {
              pe.thrownErrors.push(he);
            }
          else pe.actQueue = null;
        0 < pe.thrownErrors.length ? (le = L(pe.thrownErrors), pe.thrownErrors.length = 0, P(le)) : M(g);
      }
      function ce(g) {
        if (!Cl) {
          Cl = !0;
          var M = 0;
          try {
            for (; M < g.length; M++) {
              var P = g[M];
              do {
                pe.didUsePromise = !1;
                var le = P(!1);
                if (le !== null) {
                  if (pe.didUsePromise) {
                    g[M] = P, g.splice(0, M);
                    return;
                  }
                  P = le;
                } else break;
              } while (!0);
            }
            g.length = 0;
          } catch (he) {
            g.splice(0, M + 1), pe.thrownErrors.push(he);
          } finally {
            Cl = !1;
          }
        }
      }
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
      var Se = Symbol.for("react.transitional.element"), O = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), k = Symbol.for("react.strict_mode"), te = Symbol.for("react.profiler"), ae = Symbol.for("react.consumer"), ze = Symbol.for("react.context"), nt = Symbol.for("react.forward_ref"), Pe = Symbol.for("react.suspense"), _t = Symbol.for("react.suspense_list"), la = Symbol.for("react.memo"), vn = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), Ac = Symbol.iterator, Fa = {}, ii = {
        isMounted: function() {
          return !1;
        },
        enqueueForceUpdate: function(g) {
          Ue(g, "forceUpdate");
        },
        enqueueReplaceState: function(g) {
          Ue(g, "replaceState");
        },
        enqueueSetState: function(g) {
          Ue(g, "setState");
        }
      }, iu = Object.assign, Mt = {};
      Object.freeze(Mt), xe.prototype.isReactComponent = {}, xe.prototype.setState = function(g, M) {
        if (typeof g != "object" && typeof g != "function" && g != null)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, g, M, "setState");
      }, xe.prototype.forceUpdate = function(g) {
        this.updater.enqueueForceUpdate(this, g, "forceUpdate");
      };
      var wl = {
        isMounted: [
          "isMounted",
          "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
        ],
        replaceState: [
          "replaceState",
          "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
        ]
      };
      for (Qi in wl)
        wl.hasOwnProperty(Qi) && j(Qi, wl[Qi]);
      yt.prototype = xe.prototype, wl = V.prototype = new yt(), wl.constructor = V, iu(wl, xe.prototype), wl.isPureReactComponent = !0;
      var Yi = Array.isArray, tr = Symbol.for("react.client.reference"), pe = {
        H: null,
        A: null,
        T: null,
        S: null,
        actQueue: null,
        asyncTransitions: 0,
        isBatchingLegacy: !1,
        didScheduleLegacyUpdate: !1,
        didUsePromise: !1,
        thrownErrors: [],
        getCurrentStack: null,
        recentlyCreatedOwnerStacks: 0
      }, jo = Object.prototype.hasOwnProperty, cu = console.createTask ? console.createTask : function() {
        return null;
      };
      wl = {
        react_stack_bottom_frame: function(g) {
          return g();
        }
      };
      var Al, Gi, lr = {}, Bo = wl.react_stack_bottom_frame.bind(
        wl,
        se
      )(), wi = cu(x(se)), Xi = !1, ar = /\/+/g, nr = typeof reportError == "function" ? reportError : function(g) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var M = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
            error: g
          });
          if (!window.dispatchEvent(M)) return;
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", g);
          return;
        }
        console.error(g);
      }, ur = !1, wn = null, vl = 0, Da = !1, Cl = !1, qo = typeof queueMicrotask == "function" ? function(g) {
        queueMicrotask(function() {
          return queueMicrotask(g);
        });
      } : wt;
      wl = Object.freeze({
        __proto__: null,
        c: function(g) {
          return Oe().useMemoCache(g);
        }
      });
      var Qi = {
        map: de,
        forEach: function(g, M, P) {
          de(
            g,
            function() {
              M.apply(this, arguments);
            },
            P
          );
        },
        count: function(g) {
          var M = 0;
          return de(g, function() {
            M++;
          }), M;
        },
        toArray: function(g) {
          return de(g, function(M) {
            return M;
          }) || [];
        },
        only: function(g) {
          if (!At(g))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return g;
        }
      };
      U.Activity = re, U.Children = Qi, U.Component = xe, U.Fragment = A, U.Profiler = te, U.PureComponent = V, U.StrictMode = k, U.Suspense = Pe, U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pe, U.__COMPILER_RUNTIME = wl, U.act = function(g) {
        var M = pe.actQueue, P = vl;
        vl++;
        var le = pe.actQueue = M !== null ? M : [], he = !1;
        try {
          var je = g();
        } catch (Ge) {
          pe.thrownErrors.push(Ge);
        }
        if (0 < pe.thrownErrors.length)
          throw q(M, P), g = L(pe.thrownErrors), pe.thrownErrors.length = 0, g;
        if (je !== null && typeof je == "object" && typeof je.then == "function") {
          var ge = je;
          return qo(function() {
            he || Da || (Da = !0, console.error(
              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
            ));
          }), {
            then: function(Ge, Xl) {
              he = !0, ge.then(
                function(Ra) {
                  if (q(M, P), P === 0) {
                    try {
                      ce(le), wt(function() {
                        return ee(
                          Ra,
                          Ge,
                          Xl
                        );
                      });
                    } catch (Oc) {
                      pe.thrownErrors.push(Oc);
                    }
                    if (0 < pe.thrownErrors.length) {
                      var sd = L(
                        pe.thrownErrors
                      );
                      pe.thrownErrors.length = 0, Xl(sd);
                    }
                  } else Ge(Ra);
                },
                function(Ra) {
                  q(M, P), 0 < pe.thrownErrors.length && (Ra = L(
                    pe.thrownErrors
                  ), pe.thrownErrors.length = 0), Xl(Ra);
                }
              );
            }
          };
        }
        var rt = je;
        if (q(M, P), P === 0 && (ce(le), le.length !== 0 && qo(function() {
          he || Da || (Da = !0, console.error(
            "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
          ));
        }), pe.actQueue = null), 0 < pe.thrownErrors.length)
          throw g = L(pe.thrownErrors), pe.thrownErrors.length = 0, g;
        return {
          then: function(Ge, Xl) {
            he = !0, P === 0 ? (pe.actQueue = le, wt(function() {
              return ee(
                rt,
                Ge,
                Xl
              );
            })) : Ge(rt);
          }
        };
      }, U.cache = function(g) {
        return function() {
          return g.apply(null, arguments);
        };
      }, U.cacheSignal = function() {
        return null;
      }, U.captureOwnerStack = function() {
        var g = pe.getCurrentStack;
        return g === null ? null : g();
      }, U.cloneElement = function(g, M, P) {
        if (g == null)
          throw Error(
            "The argument must be a React element, but you passed " + g + "."
          );
        var le = iu({}, g.props), he = g.key, je = g._owner;
        if (M != null) {
          var ge;
          e: {
            if (jo.call(M, "ref") && (ge = Object.getOwnPropertyDescriptor(
              M,
              "ref"
            ).get) && ge.isReactWarning) {
              ge = !1;
              break e;
            }
            ge = M.ref !== void 0;
          }
          ge && (je = ue()), bt(M) && (me(M.key), he = "" + M.key);
          for (rt in M)
            !jo.call(M, rt) || rt === "key" || rt === "__self" || rt === "__source" || rt === "ref" && M.ref === void 0 || (le[rt] = M[rt]);
        }
        var rt = arguments.length - 2;
        if (rt === 1) le.children = P;
        else if (1 < rt) {
          ge = Array(rt);
          for (var Ge = 0; Ge < rt; Ge++)
            ge[Ge] = arguments[Ge + 2];
          le.children = ge;
        }
        for (le = St(
          g.type,
          he,
          le,
          je,
          g._debugStack,
          g._debugTask
        ), he = 2; he < arguments.length; he++)
          Gt(arguments[he]);
        return le;
      }, U.createContext = function(g) {
        return g = {
          $$typeof: ze,
          _currentValue: g,
          _currentValue2: g,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        }, g.Provider = g, g.Consumer = {
          $$typeof: ae,
          _context: g
        }, g._currentRenderer = null, g._currentRenderer2 = null, g;
      }, U.createElement = function(g, M, P) {
        for (var le = 2; le < arguments.length; le++)
          Gt(arguments[le]);
        le = {};
        var he = null;
        if (M != null)
          for (Ge in Gi || !("__self" in M) || "key" in M || (Gi = !0, console.warn(
            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
          )), bt(M) && (me(M.key), he = "" + M.key), M)
            jo.call(M, Ge) && Ge !== "key" && Ge !== "__self" && Ge !== "__source" && (le[Ge] = M[Ge]);
        var je = arguments.length - 2;
        if (je === 1) le.children = P;
        else if (1 < je) {
          for (var ge = Array(je), rt = 0; rt < je; rt++)
            ge[rt] = arguments[rt + 2];
          Object.freeze && Object.freeze(ge), le.children = ge;
        }
        if (g && g.defaultProps)
          for (Ge in je = g.defaultProps, je)
            le[Ge] === void 0 && (le[Ge] = je[Ge]);
        he && Le(
          le,
          typeof g == "function" ? g.displayName || g.name || "Unknown" : g
        );
        var Ge = 1e4 > pe.recentlyCreatedOwnerStacks++;
        return St(
          g,
          he,
          le,
          ue(),
          Ge ? Error("react-stack-top-frame") : Bo,
          Ge ? cu(x(g)) : wi
        );
      }, U.createRef = function() {
        var g = { current: null };
        return Object.seal(g), g;
      }, U.forwardRef = function(g) {
        g != null && g.$$typeof === la ? console.error(
          "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
        ) : typeof g != "function" ? console.error(
          "forwardRef requires a render function but was given %s.",
          g === null ? "null" : typeof g
        ) : g.length !== 0 && g.length !== 2 && console.error(
          "forwardRef render functions accept exactly two parameters: props and ref. %s",
          g.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
        ), g != null && g.defaultProps != null && console.error(
          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
        );
        var M = { $$typeof: nt, render: g }, P;
        return Object.defineProperty(M, "displayName", {
          enumerable: !1,
          configurable: !0,
          get: function() {
            return P;
          },
          set: function(le) {
            P = le, g.name || g.displayName || (Object.defineProperty(g, "name", { value: le }), g.displayName = le);
          }
        }), M;
      }, U.isValidElement = At, U.lazy = function(g) {
        g = { _status: -1, _result: g };
        var M = {
          $$typeof: vn,
          _payload: g,
          _init: Ot
        }, P = {
          name: "lazy",
          start: -1,
          end: -1,
          value: null,
          owner: null,
          debugStack: Error("react-stack-top-frame"),
          debugTask: console.createTask ? console.createTask("lazy()") : null
        };
        return g._ioInfo = P, M._debugInfo = [{ awaited: P }], M;
      }, U.memo = function(g, M) {
        g == null && console.error(
          "memo: The first argument must be a component. Instead received: %s",
          g === null ? "null" : typeof g
        ), M = {
          $$typeof: la,
          type: g,
          compare: M === void 0 ? null : M
        };
        var P;
        return Object.defineProperty(M, "displayName", {
          enumerable: !1,
          configurable: !0,
          get: function() {
            return P;
          },
          set: function(le) {
            P = le, g.name || g.displayName || (Object.defineProperty(g, "name", { value: le }), g.displayName = le);
          }
        }), M;
      }, U.startTransition = function(g) {
        var M = pe.T, P = {};
        P._updatedFibers = /* @__PURE__ */ new Set(), pe.T = P;
        try {
          var le = g(), he = pe.S;
          he !== null && he(P, le), typeof le == "object" && le !== null && typeof le.then == "function" && (pe.asyncTransitions++, le.then(Ne, Ne), le.then(Z, nr));
        } catch (je) {
          nr(je);
        } finally {
          M === null && P._updatedFibers && (g = P._updatedFibers.size, P._updatedFibers.clear(), 10 < g && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          )), M !== null && P.types !== null && (M.types !== null && M.types !== P.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), M.types = P.types), pe.T = M;
        }
      }, U.unstable_useCacheRefresh = function() {
        return Oe().useCacheRefresh();
      }, U.use = function(g) {
        return Oe().use(g);
      }, U.useActionState = function(g, M, P) {
        return Oe().useActionState(
          g,
          M,
          P
        );
      }, U.useCallback = function(g, M) {
        return Oe().useCallback(g, M);
      }, U.useContext = function(g) {
        var M = Oe();
        return g.$$typeof === ae && console.error(
          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
        ), M.useContext(g);
      }, U.useDebugValue = function(g, M) {
        return Oe().useDebugValue(g, M);
      }, U.useDeferredValue = function(g, M) {
        return Oe().useDeferredValue(g, M);
      }, U.useEffect = function(g, M) {
        return g == null && console.warn(
          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), Oe().useEffect(g, M);
      }, U.useEffectEvent = function(g) {
        return Oe().useEffectEvent(g);
      }, U.useId = function() {
        return Oe().useId();
      }, U.useImperativeHandle = function(g, M, P) {
        return Oe().useImperativeHandle(g, M, P);
      }, U.useInsertionEffect = function(g, M) {
        return g == null && console.warn(
          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), Oe().useInsertionEffect(g, M);
      }, U.useLayoutEffect = function(g, M) {
        return g == null && console.warn(
          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
        ), Oe().useLayoutEffect(g, M);
      }, U.useMemo = function(g, M) {
        return Oe().useMemo(g, M);
      }, U.useOptimistic = function(g, M) {
        return Oe().useOptimistic(g, M);
      }, U.useReducer = function(g, M, P) {
        return Oe().useReducer(g, M, P);
      }, U.useRef = function(g) {
        return Oe().useRef(g);
      }, U.useState = function(g) {
        return Oe().useState(g);
      }, U.useSyncExternalStore = function(g, M, P) {
        return Oe().useSyncExternalStore(
          g,
          M,
          P
        );
      }, U.useTransition = function() {
        return Oe().useTransition();
      }, U.version = "19.2.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  })(U0, U0.exports)), U0.exports;
}
var GE;
function xm() {
  if (GE) return Lv.exports;
  GE = 1;
  var Q = {};
  return Q.NODE_ENV === "production" ? Lv.exports = OA() : Lv.exports = _A(), Lv.exports;
}
var wE;
function zA() {
  if (wE) return R0;
  wE = 1;
  var Q = {};
  return Q.NODE_ENV !== "production" && (function() {
    function U(A) {
      if (A == null) return null;
      if (typeof A == "function")
        return A.$$typeof === Ot ? null : A.displayName || A.name || null;
      if (typeof A == "string") return A;
      switch (A) {
        case Le:
          return "Fragment";
        case St:
          return "Profiler";
        case Fe:
          return "StrictMode";
        case Be:
          return "Suspense";
        case Ct:
          return "SuspenseList";
        case de:
          return "Activity";
      }
      if (typeof A == "object")
        switch (typeof A.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), A.$$typeof) {
          case bt:
            return "Portal";
          case Gt:
            return A.displayName || "Context";
          case Ie:
            return (A._context.displayName || "Context") + ".Consumer";
          case At:
            var k = A.render;
            return A = A.displayName, A || (A = k.displayName || k.name || "", A = A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef"), A;
          case at:
            return k = A.displayName || null, k !== null ? k : U(A.type) || "Memo";
          case Jt:
            k = A._payload, A = A._init;
            try {
              return U(A(k));
            } catch {
            }
        }
      return null;
    }
    function oe(A) {
      return "" + A;
    }
    function j(A) {
      try {
        oe(A);
        var k = !1;
      } catch {
        k = !0;
      }
      if (k) {
        k = console;
        var te = k.error, ae = typeof Symbol == "function" && Symbol.toStringTag && A[Symbol.toStringTag] || A.constructor.name || "Object";
        return te.call(
          k,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          ae
        ), oe(A);
      }
    }
    function Me(A) {
      if (A === Le) return "<>";
      if (typeof A == "object" && A !== null && A.$$typeof === Jt)
        return "<...>";
      try {
        var k = U(A);
        return k ? "<" + k + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function Ue() {
      var A = Oe.A;
      return A === null ? null : A.getOwner();
    }
    function xe() {
      return Error("react-stack-top-frame");
    }
    function yt(A) {
      if (Ne.call(A, "key")) {
        var k = Object.getOwnPropertyDescriptor(A, "key").get;
        if (k && k.isReactWarning) return !1;
      }
      return A.key !== void 0;
    }
    function V(A, k) {
      function te() {
        q || (q = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          k
        ));
      }
      te.isReactWarning = !0, Object.defineProperty(A, "key", {
        get: te,
        configurable: !0
      });
    }
    function Z() {
      var A = U(this.type);
      return ee[A] || (ee[A] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), A = this.props.ref, A !== void 0 ? A : null;
    }
    function Xe(A, k, te, ae, ze, nt) {
      var Pe = te.ref;
      return A = {
        $$typeof: se,
        type: A,
        key: k,
        props: te,
        _owner: ae
      }, (Pe !== void 0 ? Pe : null) !== null ? Object.defineProperty(A, "ref", {
        enumerable: !1,
        get: Z
      }) : Object.defineProperty(A, "ref", { enumerable: !1, value: null }), A._store = {}, Object.defineProperty(A._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(A, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(A, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ze
      }), Object.defineProperty(A, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: nt
      }), Object.freeze && (Object.freeze(A.props), Object.freeze(A)), A;
    }
    function me(A, k, te, ae, ze, nt) {
      var Pe = k.children;
      if (Pe !== void 0)
        if (ae)
          if (wt(Pe)) {
            for (ae = 0; ae < Pe.length; ae++)
              W(Pe[ae]);
            Object.freeze && Object.freeze(Pe);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else W(Pe);
      if (Ne.call(k, "key")) {
        Pe = U(A);
        var _t = Object.keys(k).filter(function(vn) {
          return vn !== "key";
        });
        ae = 0 < _t.length ? "{key: someKey, " + _t.join(": ..., ") + ": ...}" : "{key: someKey}", O[Pe + ae] || (_t = 0 < _t.length ? "{" + _t.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          ae,
          Pe,
          _t,
          Pe
        ), O[Pe + ae] = !0);
      }
      if (Pe = null, te !== void 0 && (j(te), Pe = "" + te), yt(k) && (j(k.key), Pe = "" + k.key), "key" in k) {
        te = {};
        for (var la in k)
          la !== "key" && (te[la] = k[la]);
      } else te = k;
      return Pe && V(
        te,
        typeof A == "function" ? A.displayName || A.name || "Unknown" : A
      ), Xe(
        A,
        Pe,
        te,
        Ue(),
        ze,
        nt
      );
    }
    function W(A) {
      x(A) ? A._store && (A._store.validated = 1) : typeof A == "object" && A !== null && A.$$typeof === Jt && (A._payload.status === "fulfilled" ? x(A._payload.value) && A._payload.value._store && (A._payload.value._store.validated = 1) : A._store && (A._store.validated = 1));
    }
    function x(A) {
      return typeof A == "object" && A !== null && A.$$typeof === se;
    }
    var ue = xm(), se = Symbol.for("react.transitional.element"), bt = Symbol.for("react.portal"), Le = Symbol.for("react.fragment"), Fe = Symbol.for("react.strict_mode"), St = Symbol.for("react.profiler"), Ie = Symbol.for("react.consumer"), Gt = Symbol.for("react.context"), At = Symbol.for("react.forward_ref"), Be = Symbol.for("react.suspense"), Ct = Symbol.for("react.suspense_list"), at = Symbol.for("react.memo"), Jt = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), Ot = Symbol.for("react.client.reference"), Oe = ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ne = Object.prototype.hasOwnProperty, wt = Array.isArray, L = console.createTask ? console.createTask : function() {
      return null;
    };
    ue = {
      react_stack_bottom_frame: function(A) {
        return A();
      }
    };
    var q, ee = {}, ce = ue.react_stack_bottom_frame.bind(
      ue,
      xe
    )(), Se = L(Me(xe)), O = {};
    R0.Fragment = Le, R0.jsx = function(A, k, te) {
      var ae = 1e4 > Oe.recentlyCreatedOwnerStacks++;
      return me(
        A,
        k,
        te,
        !1,
        ae ? Error("react-stack-top-frame") : ce,
        ae ? L(Me(A)) : Se
      );
    }, R0.jsxs = function(A, k, te) {
      var ae = 1e4 > Oe.recentlyCreatedOwnerStacks++;
      return me(
        A,
        k,
        te,
        !0,
        ae ? Error("react-stack-top-frame") : ce,
        ae ? L(Me(A)) : Se
      );
    };
  })(), R0;
}
var XE;
function DA() {
  if (XE) return Qv.exports;
  XE = 1;
  var Q = {};
  return Q.NODE_ENV === "production" ? Qv.exports = AA() : Qv.exports = zA(), Qv.exports;
}
var Re = DA(), Vv = { exports: {} }, M0 = {}, Zv = { exports: {} }, T1 = {};
var QE;
function RA() {
  return QE || (QE = 1, (function(Q) {
    function U(L, q) {
      var ee = L.length;
      L.push(q);
      e: for (; 0 < ee; ) {
        var ce = ee - 1 >>> 1, Se = L[ce];
        if (0 < Me(Se, q))
          L[ce] = q, L[ee] = Se, ee = ce;
        else break e;
      }
    }
    function oe(L) {
      return L.length === 0 ? null : L[0];
    }
    function j(L) {
      if (L.length === 0) return null;
      var q = L[0], ee = L.pop();
      if (ee !== q) {
        L[0] = ee;
        e: for (var ce = 0, Se = L.length, O = Se >>> 1; ce < O; ) {
          var A = 2 * (ce + 1) - 1, k = L[A], te = A + 1, ae = L[te];
          if (0 > Me(k, ee))
            te < Se && 0 > Me(ae, k) ? (L[ce] = ae, L[te] = ee, ce = te) : (L[ce] = k, L[A] = ee, ce = A);
          else if (te < Se && 0 > Me(ae, ee))
            L[ce] = ae, L[te] = ee, ce = te;
          else break e;
        }
      }
      return q;
    }
    function Me(L, q) {
      var ee = L.sortIndex - q.sortIndex;
      return ee !== 0 ? ee : L.id - q.id;
    }
    if (Q.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var Ue = performance;
      Q.unstable_now = function() {
        return Ue.now();
      };
    } else {
      var xe = Date, yt = xe.now();
      Q.unstable_now = function() {
        return xe.now() - yt;
      };
    }
    var V = [], Z = [], Xe = 1, me = null, W = 3, x = !1, ue = !1, se = !1, bt = !1, Le = typeof setTimeout == "function" ? setTimeout : null, Fe = typeof clearTimeout == "function" ? clearTimeout : null, St = typeof setImmediate < "u" ? setImmediate : null;
    function Ie(L) {
      for (var q = oe(Z); q !== null; ) {
        if (q.callback === null) j(Z);
        else if (q.startTime <= L)
          j(Z), q.sortIndex = q.expirationTime, U(V, q);
        else break;
        q = oe(Z);
      }
    }
    function Gt(L) {
      if (se = !1, Ie(L), !ue)
        if (oe(V) !== null)
          ue = !0, At || (At = !0, Ot());
        else {
          var q = oe(Z);
          q !== null && wt(Gt, q.startTime - L);
        }
    }
    var At = !1, Be = -1, Ct = 5, at = -1;
    function Jt() {
      return bt ? !0 : !(Q.unstable_now() - at < Ct);
    }
    function de() {
      if (bt = !1, At) {
        var L = Q.unstable_now();
        at = L;
        var q = !0;
        try {
          e: {
            ue = !1, se && (se = !1, Fe(Be), Be = -1), x = !0;
            var ee = W;
            try {
              t: {
                for (Ie(L), me = oe(V); me !== null && !(me.expirationTime > L && Jt()); ) {
                  var ce = me.callback;
                  if (typeof ce == "function") {
                    me.callback = null, W = me.priorityLevel;
                    var Se = ce(
                      me.expirationTime <= L
                    );
                    if (L = Q.unstable_now(), typeof Se == "function") {
                      me.callback = Se, Ie(L), q = !0;
                      break t;
                    }
                    me === oe(V) && j(V), Ie(L);
                  } else j(V);
                  me = oe(V);
                }
                if (me !== null) q = !0;
                else {
                  var O = oe(Z);
                  O !== null && wt(
                    Gt,
                    O.startTime - L
                  ), q = !1;
                }
              }
              break e;
            } finally {
              me = null, W = ee, x = !1;
            }
            q = void 0;
          }
        } finally {
          q ? Ot() : At = !1;
        }
      }
    }
    var Ot;
    if (typeof St == "function")
      Ot = function() {
        St(de);
      };
    else if (typeof MessageChannel < "u") {
      var Oe = new MessageChannel(), Ne = Oe.port2;
      Oe.port1.onmessage = de, Ot = function() {
        Ne.postMessage(null);
      };
    } else
      Ot = function() {
        Le(de, 0);
      };
    function wt(L, q) {
      Be = Le(function() {
        L(Q.unstable_now());
      }, q);
    }
    Q.unstable_IdlePriority = 5, Q.unstable_ImmediatePriority = 1, Q.unstable_LowPriority = 4, Q.unstable_NormalPriority = 3, Q.unstable_Profiling = null, Q.unstable_UserBlockingPriority = 2, Q.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, Q.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Ct = 0 < L ? Math.floor(1e3 / L) : 5;
    }, Q.unstable_getCurrentPriorityLevel = function() {
      return W;
    }, Q.unstable_next = function(L) {
      switch (W) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = W;
      }
      var ee = W;
      W = q;
      try {
        return L();
      } finally {
        W = ee;
      }
    }, Q.unstable_requestPaint = function() {
      bt = !0;
    }, Q.unstable_runWithPriority = function(L, q) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var ee = W;
      W = L;
      try {
        return q();
      } finally {
        W = ee;
      }
    }, Q.unstable_scheduleCallback = function(L, q, ee) {
      var ce = Q.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? ce + ee : ce) : ee = ce, L) {
        case 1:
          var Se = -1;
          break;
        case 2:
          Se = 250;
          break;
        case 5:
          Se = 1073741823;
          break;
        case 4:
          Se = 1e4;
          break;
        default:
          Se = 5e3;
      }
      return Se = ee + Se, L = {
        id: Xe++,
        callback: q,
        priorityLevel: L,
        startTime: ee,
        expirationTime: Se,
        sortIndex: -1
      }, ee > ce ? (L.sortIndex = ee, U(Z, L), oe(V) === null && L === oe(Z) && (se ? (Fe(Be), Be = -1) : se = !0, wt(Gt, ee - ce))) : (L.sortIndex = Se, U(V, L), ue || x || (ue = !0, At || (At = !0, Ot()))), L;
    }, Q.unstable_shouldYield = Jt, Q.unstable_wrapCallback = function(L) {
      var q = W;
      return function() {
        var ee = W;
        W = q;
        try {
          return L.apply(this, arguments);
        } finally {
          W = ee;
        }
      };
    };
  })(T1)), T1;
}
var A1 = {}, LE;
function MA() {
  return LE || (LE = 1, (function(Q) {
    var U = {};
    U.NODE_ENV !== "production" && (function() {
      function oe() {
        if (At = !1, Jt) {
          var q = Q.unstable_now();
          Oe = q;
          var ee = !0;
          try {
            e: {
              Ie = !1, Gt && (Gt = !1, Ct(de), de = -1), St = !0;
              var ce = Fe;
              try {
                t: {
                  for (yt(q), Le = Me(ue); Le !== null && !(Le.expirationTime > q && Z()); ) {
                    var Se = Le.callback;
                    if (typeof Se == "function") {
                      Le.callback = null, Fe = Le.priorityLevel;
                      var O = Se(
                        Le.expirationTime <= q
                      );
                      if (q = Q.unstable_now(), typeof O == "function") {
                        Le.callback = O, yt(q), ee = !0;
                        break t;
                      }
                      Le === Me(ue) && Ue(ue), yt(q);
                    } else Ue(ue);
                    Le = Me(ue);
                  }
                  if (Le !== null) ee = !0;
                  else {
                    var A = Me(se);
                    A !== null && Xe(
                      V,
                      A.startTime - q
                    ), ee = !1;
                  }
                }
                break e;
              } finally {
                Le = null, Fe = ce, St = !1;
              }
              ee = void 0;
            }
          } finally {
            ee ? Ne() : Jt = !1;
          }
        }
      }
      function j(q, ee) {
        var ce = q.length;
        q.push(ee);
        e: for (; 0 < ce; ) {
          var Se = ce - 1 >>> 1, O = q[Se];
          if (0 < xe(O, ee))
            q[Se] = ee, q[ce] = O, ce = Se;
          else break e;
        }
      }
      function Me(q) {
        return q.length === 0 ? null : q[0];
      }
      function Ue(q) {
        if (q.length === 0) return null;
        var ee = q[0], ce = q.pop();
        if (ce !== ee) {
          q[0] = ce;
          e: for (var Se = 0, O = q.length, A = O >>> 1; Se < A; ) {
            var k = 2 * (Se + 1) - 1, te = q[k], ae = k + 1, ze = q[ae];
            if (0 > xe(te, ce))
              ae < O && 0 > xe(ze, te) ? (q[Se] = ze, q[ae] = ce, Se = ae) : (q[Se] = te, q[k] = ce, Se = k);
            else if (ae < O && 0 > xe(ze, ce))
              q[Se] = ze, q[ae] = ce, Se = ae;
            else break e;
          }
        }
        return ee;
      }
      function xe(q, ee) {
        var ce = q.sortIndex - ee.sortIndex;
        return ce !== 0 ? ce : q.id - ee.id;
      }
      function yt(q) {
        for (var ee = Me(se); ee !== null; ) {
          if (ee.callback === null) Ue(se);
          else if (ee.startTime <= q)
            Ue(se), ee.sortIndex = ee.expirationTime, j(ue, ee);
          else break;
          ee = Me(se);
        }
      }
      function V(q) {
        if (Gt = !1, yt(q), !Ie)
          if (Me(ue) !== null)
            Ie = !0, Jt || (Jt = !0, Ne());
          else {
            var ee = Me(se);
            ee !== null && Xe(
              V,
              ee.startTime - q
            );
          }
      }
      function Z() {
        return At ? !0 : !(Q.unstable_now() - Oe < Ot);
      }
      function Xe(q, ee) {
        de = Be(function() {
          q(Q.unstable_now());
        }, ee);
      }
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), Q.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
        var me = performance;
        Q.unstable_now = function() {
          return me.now();
        };
      } else {
        var W = Date, x = W.now();
        Q.unstable_now = function() {
          return W.now() - x;
        };
      }
      var ue = [], se = [], bt = 1, Le = null, Fe = 3, St = !1, Ie = !1, Gt = !1, At = !1, Be = typeof setTimeout == "function" ? setTimeout : null, Ct = typeof clearTimeout == "function" ? clearTimeout : null, at = typeof setImmediate < "u" ? setImmediate : null, Jt = !1, de = -1, Ot = 5, Oe = -1;
      if (typeof at == "function")
        var Ne = function() {
          at(oe);
        };
      else if (typeof MessageChannel < "u") {
        var wt = new MessageChannel(), L = wt.port2;
        wt.port1.onmessage = oe, Ne = function() {
          L.postMessage(null);
        };
      } else
        Ne = function() {
          Be(oe, 0);
        };
      Q.unstable_IdlePriority = 5, Q.unstable_ImmediatePriority = 1, Q.unstable_LowPriority = 4, Q.unstable_NormalPriority = 3, Q.unstable_Profiling = null, Q.unstable_UserBlockingPriority = 2, Q.unstable_cancelCallback = function(q) {
        q.callback = null;
      }, Q.unstable_forceFrameRate = function(q) {
        0 > q || 125 < q ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
        ) : Ot = 0 < q ? Math.floor(1e3 / q) : 5;
      }, Q.unstable_getCurrentPriorityLevel = function() {
        return Fe;
      }, Q.unstable_next = function(q) {
        switch (Fe) {
          case 1:
          case 2:
          case 3:
            var ee = 3;
            break;
          default:
            ee = Fe;
        }
        var ce = Fe;
        Fe = ee;
        try {
          return q();
        } finally {
          Fe = ce;
        }
      }, Q.unstable_requestPaint = function() {
        At = !0;
      }, Q.unstable_runWithPriority = function(q, ee) {
        switch (q) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            q = 3;
        }
        var ce = Fe;
        Fe = q;
        try {
          return ee();
        } finally {
          Fe = ce;
        }
      }, Q.unstable_scheduleCallback = function(q, ee, ce) {
        var Se = Q.unstable_now();
        switch (typeof ce == "object" && ce !== null ? (ce = ce.delay, ce = typeof ce == "number" && 0 < ce ? Se + ce : Se) : ce = Se, q) {
          case 1:
            var O = -1;
            break;
          case 2:
            O = 250;
            break;
          case 5:
            O = 1073741823;
            break;
          case 4:
            O = 1e4;
            break;
          default:
            O = 5e3;
        }
        return O = ce + O, q = {
          id: bt++,
          callback: ee,
          priorityLevel: q,
          startTime: ce,
          expirationTime: O,
          sortIndex: -1
        }, ce > Se ? (q.sortIndex = ce, j(se, q), Me(ue) === null && q === Me(se) && (Gt ? (Ct(de), de = -1) : Gt = !0, Xe(V, ce - Se))) : (q.sortIndex = O, j(ue, q), Ie || St || (Ie = !0, Jt || (Jt = !0, Ne()))), q;
      }, Q.unstable_shouldYield = Z, Q.unstable_wrapCallback = function(q) {
        var ee = Fe;
        return function() {
          var ce = Fe;
          Fe = ee;
          try {
            return q.apply(this, arguments);
          } finally {
            Fe = ce;
          }
        };
      }, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    })();
  })(A1)), A1;
}
var VE;
function PE() {
  if (VE) return Zv.exports;
  VE = 1;
  var Q = {};
  return Q.NODE_ENV === "production" ? Zv.exports = RA() : Zv.exports = MA(), Zv.exports;
}
var Jv = { exports: {} }, ka = {};
var ZE;
function CA() {
  if (ZE) return ka;
  ZE = 1;
  var Q = xm();
  function U(V) {
    var Z = "https://react.dev/errors/" + V;
    if (1 < arguments.length) {
      Z += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var Xe = 2; Xe < arguments.length; Xe++)
        Z += "&args[]=" + encodeURIComponent(arguments[Xe]);
    }
    return "Minified React error #" + V + "; visit " + Z + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function oe() {
  }
  var j = {
    d: {
      f: oe,
      r: function() {
        throw Error(U(522));
      },
      D: oe,
      C: oe,
      L: oe,
      m: oe,
      X: oe,
      S: oe,
      M: oe
    },
    p: 0,
    findDOMNode: null
  }, Me = Symbol.for("react.portal");
  function Ue(V, Z, Xe) {
    var me = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Me,
      key: me == null ? null : "" + me,
      children: V,
      containerInfo: Z,
      implementation: Xe
    };
  }
  var xe = Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function yt(V, Z) {
    if (V === "font") return "";
    if (typeof Z == "string")
      return Z === "use-credentials" ? Z : "";
  }
  return ka.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, ka.createPortal = function(V, Z) {
    var Xe = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Z || Z.nodeType !== 1 && Z.nodeType !== 9 && Z.nodeType !== 11)
      throw Error(U(299));
    return Ue(V, Z, null, Xe);
  }, ka.flushSync = function(V) {
    var Z = xe.T, Xe = j.p;
    try {
      if (xe.T = null, j.p = 2, V) return V();
    } finally {
      xe.T = Z, j.p = Xe, j.d.f();
    }
  }, ka.preconnect = function(V, Z) {
    typeof V == "string" && (Z ? (Z = Z.crossOrigin, Z = typeof Z == "string" ? Z === "use-credentials" ? Z : "" : void 0) : Z = null, j.d.C(V, Z));
  }, ka.prefetchDNS = function(V) {
    typeof V == "string" && j.d.D(V);
  }, ka.preinit = function(V, Z) {
    if (typeof V == "string" && Z && typeof Z.as == "string") {
      var Xe = Z.as, me = yt(Xe, Z.crossOrigin), W = typeof Z.integrity == "string" ? Z.integrity : void 0, x = typeof Z.fetchPriority == "string" ? Z.fetchPriority : void 0;
      Xe === "style" ? j.d.S(
        V,
        typeof Z.precedence == "string" ? Z.precedence : void 0,
        {
          crossOrigin: me,
          integrity: W,
          fetchPriority: x
        }
      ) : Xe === "script" && j.d.X(V, {
        crossOrigin: me,
        integrity: W,
        fetchPriority: x,
        nonce: typeof Z.nonce == "string" ? Z.nonce : void 0
      });
    }
  }, ka.preinitModule = function(V, Z) {
    if (typeof V == "string")
      if (typeof Z == "object" && Z !== null) {
        if (Z.as == null || Z.as === "script") {
          var Xe = yt(
            Z.as,
            Z.crossOrigin
          );
          j.d.M(V, {
            crossOrigin: Xe,
            integrity: typeof Z.integrity == "string" ? Z.integrity : void 0,
            nonce: typeof Z.nonce == "string" ? Z.nonce : void 0
          });
        }
      } else Z == null && j.d.M(V);
  }, ka.preload = function(V, Z) {
    if (typeof V == "string" && typeof Z == "object" && Z !== null && typeof Z.as == "string") {
      var Xe = Z.as, me = yt(Xe, Z.crossOrigin);
      j.d.L(V, Xe, {
        crossOrigin: me,
        integrity: typeof Z.integrity == "string" ? Z.integrity : void 0,
        nonce: typeof Z.nonce == "string" ? Z.nonce : void 0,
        type: typeof Z.type == "string" ? Z.type : void 0,
        fetchPriority: typeof Z.fetchPriority == "string" ? Z.fetchPriority : void 0,
        referrerPolicy: typeof Z.referrerPolicy == "string" ? Z.referrerPolicy : void 0,
        imageSrcSet: typeof Z.imageSrcSet == "string" ? Z.imageSrcSet : void 0,
        imageSizes: typeof Z.imageSizes == "string" ? Z.imageSizes : void 0,
        media: typeof Z.media == "string" ? Z.media : void 0
      });
    }
  }, ka.preloadModule = function(V, Z) {
    if (typeof V == "string")
      if (Z) {
        var Xe = yt(Z.as, Z.crossOrigin);
        j.d.m(V, {
          as: typeof Z.as == "string" && Z.as !== "script" ? Z.as : void 0,
          crossOrigin: Xe,
          integrity: typeof Z.integrity == "string" ? Z.integrity : void 0
        });
      } else j.d.m(V);
  }, ka.requestFormReset = function(V) {
    j.d.r(V);
  }, ka.unstable_batchedUpdates = function(V, Z) {
    return V(Z);
  }, ka.useFormState = function(V, Z, Xe) {
    return xe.H.useFormState(V, Z, Xe);
  }, ka.useFormStatus = function() {
    return xe.H.useHostTransitionStatus();
  }, ka.version = "19.2.1", ka;
}
var Wa = {}, JE;
function UA() {
  if (JE) return Wa;
  JE = 1;
  var Q = {};
  return Q.NODE_ENV !== "production" && (function() {
    function U() {
    }
    function oe(W) {
      return "" + W;
    }
    function j(W, x, ue) {
      var se = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      try {
        oe(se);
        var bt = !1;
      } catch {
        bt = !0;
      }
      return bt && (console.error(
        "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
        typeof Symbol == "function" && Symbol.toStringTag && se[Symbol.toStringTag] || se.constructor.name || "Object"
      ), oe(se)), {
        $$typeof: Xe,
        key: se == null ? null : "" + se,
        children: W,
        containerInfo: x,
        implementation: ue
      };
    }
    function Me(W, x) {
      if (W === "font") return "";
      if (typeof x == "string")
        return x === "use-credentials" ? x : "";
    }
    function Ue(W) {
      return W === null ? "`null`" : W === void 0 ? "`undefined`" : W === "" ? "an empty string" : 'something with type "' + typeof W + '"';
    }
    function xe(W) {
      return W === null ? "`null`" : W === void 0 ? "`undefined`" : W === "" ? "an empty string" : typeof W == "string" ? JSON.stringify(W) : typeof W == "number" ? "`" + W + "`" : 'something with type "' + typeof W + '"';
    }
    function yt() {
      var W = me.H;
      return W === null && console.error(
        `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
      ), W;
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var V = xm(), Z = {
      d: {
        f: U,
        r: function() {
          throw Error(
            "Invalid form element. requestFormReset must be passed a form that was rendered by React."
          );
        },
        D: U,
        C: U,
        L: U,
        m: U,
        X: U,
        S: U,
        M: U
      },
      p: 0,
      findDOMNode: null
    }, Xe = Symbol.for("react.portal"), me = V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error(
      "React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"
    ), Wa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z, Wa.createPortal = function(W, x) {
      var ue = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
        throw Error("Target container is not a DOM element.");
      return j(W, x, null, ue);
    }, Wa.flushSync = function(W) {
      var x = me.T, ue = Z.p;
      try {
        if (me.T = null, Z.p = 2, W)
          return W();
      } finally {
        me.T = x, Z.p = ue, Z.d.f() && console.error(
          "flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."
        );
      }
    }, Wa.preconnect = function(W, x) {
      typeof W == "string" && W ? x != null && typeof x != "object" ? console.error(
        "ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.",
        xe(x)
      ) : x != null && typeof x.crossOrigin != "string" && console.error(
        "ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.",
        Ue(x.crossOrigin)
      ) : console.error(
        "ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
        Ue(W)
      ), typeof W == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, Z.d.C(W, x));
    }, Wa.prefetchDNS = function(W) {
      if (typeof W != "string" || !W)
        console.error(
          "ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
          Ue(W)
        );
      else if (1 < arguments.length) {
        var x = arguments[1];
        typeof x == "object" && x.hasOwnProperty("crossOrigin") ? console.error(
          "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
          xe(x)
        ) : console.error(
          "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
          xe(x)
        );
      }
      typeof W == "string" && Z.d.D(W);
    }, Wa.preinit = function(W, x) {
      if (typeof W == "string" && W ? x == null || typeof x != "object" ? console.error(
        "ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.",
        xe(x)
      ) : x.as !== "style" && x.as !== "script" && console.error(
        'ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".',
        xe(x.as)
      ) : console.error(
        "ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
        Ue(W)
      ), typeof W == "string" && x && typeof x.as == "string") {
        var ue = x.as, se = Me(ue, x.crossOrigin), bt = typeof x.integrity == "string" ? x.integrity : void 0, Le = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
        ue === "style" ? Z.d.S(
          W,
          typeof x.precedence == "string" ? x.precedence : void 0,
          {
            crossOrigin: se,
            integrity: bt,
            fetchPriority: Le
          }
        ) : ue === "script" && Z.d.X(W, {
          crossOrigin: se,
          integrity: bt,
          fetchPriority: Le,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0
        });
      }
    }, Wa.preinitModule = function(W, x) {
      var ue = "";
      if (typeof W == "string" && W || (ue += " The `href` argument encountered was " + Ue(W) + "."), x !== void 0 && typeof x != "object" ? ue += " The `options` argument encountered was " + Ue(x) + "." : x && "as" in x && x.as !== "script" && (ue += " The `as` option encountered was " + xe(x.as) + "."), ue)
        console.error(
          "ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s",
          ue
        );
      else
        switch (ue = x && typeof x.as == "string" ? x.as : "script", ue) {
          case "script":
            break;
          default:
            ue = xe(ue), console.error(
              'ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)',
              ue,
              W
            );
        }
      typeof W == "string" && (typeof x == "object" && x !== null ? (x.as == null || x.as === "script") && (ue = Me(
        x.as,
        x.crossOrigin
      ), Z.d.M(W, {
        crossOrigin: ue,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      })) : x == null && Z.d.M(W));
    }, Wa.preload = function(W, x) {
      var ue = "";
      if (typeof W == "string" && W || (ue += " The `href` argument encountered was " + Ue(W) + "."), x == null || typeof x != "object" ? ue += " The `options` argument encountered was " + Ue(x) + "." : typeof x.as == "string" && x.as || (ue += " The `as` option encountered was " + Ue(x.as) + "."), ue && console.error(
        'ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s',
        ue
      ), typeof W == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
        ue = x.as;
        var se = Me(
          ue,
          x.crossOrigin
        );
        Z.d.L(W, ue, {
          crossOrigin: se,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0,
          nonce: typeof x.nonce == "string" ? x.nonce : void 0,
          type: typeof x.type == "string" ? x.type : void 0,
          fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
          referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
          imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
          imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
          media: typeof x.media == "string" ? x.media : void 0
        });
      }
    }, Wa.preloadModule = function(W, x) {
      var ue = "";
      typeof W == "string" && W || (ue += " The `href` argument encountered was " + Ue(W) + "."), x !== void 0 && typeof x != "object" ? ue += " The `options` argument encountered was " + Ue(x) + "." : x && "as" in x && typeof x.as != "string" && (ue += " The `as` option encountered was " + Ue(x.as) + "."), ue && console.error(
        'ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s',
        ue
      ), typeof W == "string" && (x ? (ue = Me(
        x.as,
        x.crossOrigin
      ), Z.d.m(W, {
        as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
        crossOrigin: ue,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0
      })) : Z.d.m(W));
    }, Wa.requestFormReset = function(W) {
      Z.d.r(W);
    }, Wa.unstable_batchedUpdates = function(W, x) {
      return W(x);
    }, Wa.useFormState = function(W, x, ue) {
      return yt().useFormState(W, x, ue);
    }, Wa.useFormStatus = function() {
      return yt().useHostTransitionStatus();
    }, Wa.version = "19.2.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })(), Wa;
}
var KE;
function eT() {
  if (KE) return Jv.exports;
  KE = 1;
  var Q = {};
  function U() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
      if (Q.NODE_ENV !== "production")
        throw new Error("^_^");
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(U);
      } catch (oe) {
        console.error(oe);
      }
    }
  }
  return Q.NODE_ENV === "production" ? (U(), Jv.exports = CA()) : Jv.exports = UA(), Jv.exports;
}
var $E;
function HA() {
  if ($E) return M0;
  $E = 1;
  var Q = PE(), U = xm(), oe = eT();
  function j(l) {
    var n = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var u = 2; u < arguments.length; u++)
        n += "&args[]=" + encodeURIComponent(arguments[u]);
    }
    return "Minified React error #" + l + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function Me(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function Ue(l) {
    var n = l, u = l;
    if (l.alternate) for (; n.return; ) n = n.return;
    else {
      l = n;
      do
        n = l, (n.flags & 4098) !== 0 && (u = n.return), l = n.return;
      while (l);
    }
    return n.tag === 3 ? u : null;
  }
  function xe(l) {
    if (l.tag === 13) {
      var n = l.memoizedState;
      if (n === null && (l = l.alternate, l !== null && (n = l.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function yt(l) {
    if (l.tag === 31) {
      var n = l.memoizedState;
      if (n === null && (l = l.alternate, l !== null && (n = l.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function V(l) {
    if (Ue(l) !== l)
      throw Error(j(188));
  }
  function Z(l) {
    var n = l.alternate;
    if (!n) {
      if (n = Ue(l), n === null) throw Error(j(188));
      return n !== l ? null : l;
    }
    for (var u = l, c = n; ; ) {
      var r = u.return;
      if (r === null) break;
      var s = r.alternate;
      if (s === null) {
        if (c = r.return, c !== null) {
          u = c;
          continue;
        }
        break;
      }
      if (r.child === s.child) {
        for (s = r.child; s; ) {
          if (s === u) return V(r), l;
          if (s === c) return V(r), n;
          s = s.sibling;
        }
        throw Error(j(188));
      }
      if (u.return !== c.return) u = r, c = s;
      else {
        for (var m = !1, v = r.child; v; ) {
          if (v === u) {
            m = !0, u = r, c = s;
            break;
          }
          if (v === c) {
            m = !0, c = r, u = s;
            break;
          }
          v = v.sibling;
        }
        if (!m) {
          for (v = s.child; v; ) {
            if (v === u) {
              m = !0, u = s, c = r;
              break;
            }
            if (v === c) {
              m = !0, c = s, u = r;
              break;
            }
            v = v.sibling;
          }
          if (!m) throw Error(j(189));
        }
      }
      if (u.alternate !== c) throw Error(j(190));
    }
    if (u.tag !== 3) throw Error(j(188));
    return u.stateNode.current === u ? l : n;
  }
  function Xe(l) {
    var n = l.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return l;
    for (l = l.child; l !== null; ) {
      if (n = Xe(l), n !== null) return n;
      l = l.sibling;
    }
    return null;
  }
  var me = Object.assign, W = Symbol.for("react.element"), x = Symbol.for("react.transitional.element"), ue = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), bt = Symbol.for("react.strict_mode"), Le = Symbol.for("react.profiler"), Fe = Symbol.for("react.consumer"), St = Symbol.for("react.context"), Ie = Symbol.for("react.forward_ref"), Gt = Symbol.for("react.suspense"), At = Symbol.for("react.suspense_list"), Be = Symbol.for("react.memo"), Ct = Symbol.for("react.lazy"), at = Symbol.for("react.activity"), Jt = Symbol.for("react.memo_cache_sentinel"), de = Symbol.iterator;
  function Ot(l) {
    return l === null || typeof l != "object" ? null : (l = de && l[de] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var Oe = Symbol.for("react.client.reference");
  function Ne(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Oe ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case se:
        return "Fragment";
      case Le:
        return "Profiler";
      case bt:
        return "StrictMode";
      case Gt:
        return "Suspense";
      case At:
        return "SuspenseList";
      case at:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case ue:
          return "Portal";
        case St:
          return l.displayName || "Context";
        case Fe:
          return (l._context.displayName || "Context") + ".Consumer";
        case Ie:
          var n = l.render;
          return l = l.displayName, l || (l = n.displayName || n.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case Be:
          return n = l.displayName || null, n !== null ? n : Ne(l.type) || "Memo";
        case Ct:
          n = l._payload, l = l._init;
          try {
            return Ne(l(n));
          } catch {
          }
      }
    return null;
  }
  var wt = Array.isArray, L = U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, q = oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ce = [], Se = -1;
  function O(l) {
    return { current: l };
  }
  function A(l) {
    0 > Se || (l.current = ce[Se], ce[Se] = null, Se--);
  }
  function k(l, n) {
    Se++, ce[Se] = l.current, l.current = n;
  }
  var te = O(null), ae = O(null), ze = O(null), nt = O(null);
  function Pe(l, n) {
    switch (k(ze, n), k(ae, l), k(te, null), n.nodeType) {
      case 9:
      case 11:
        l = (l = n.documentElement) && (l = l.namespaceURI) ? Af(l) : 0;
        break;
      default:
        if (l = n.tagName, n = n.namespaceURI)
          n = Af(n), l = Ng(n, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    A(te), k(te, l);
  }
  function _t() {
    A(te), A(ae), A(ze);
  }
  function la(l) {
    l.memoizedState !== null && k(nt, l);
    var n = te.current, u = Ng(n, l.type);
    n !== u && (k(ae, l), k(te, u));
  }
  function vn(l) {
    ae.current === l && (A(te), A(ae)), nt.current === l && (A(nt), dl._currentValue = ee);
  }
  var re, Ac;
  function Fa(l) {
    if (re === void 0)
      try {
        throw Error();
      } catch (u) {
        var n = u.stack.trim().match(/\n( *(at )?)/);
        re = n && n[1] || "", Ac = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + re + l + Ac;
  }
  var ii = !1;
  function iu(l, n) {
    if (!l || ii) return "";
    ii = !0;
    var u = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var c = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (w) {
                  var B = w;
                }
                Reflect.construct(l, [], F);
              } else {
                try {
                  F.call();
                } catch (w) {
                  B = w;
                }
                l.call(F.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (w) {
                B = w;
              }
              (F = l()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (w) {
            if (w && B && typeof w.stack == "string")
              return [w.stack, B.stack];
          }
          return [null, null];
        }
      };
      c.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        c.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        c.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = c.DetermineComponentFrameRoot(), m = s[0], v = s[1];
      if (m && v) {
        var T = m.split(`
`), N = v.split(`
`);
        for (r = c = 0; c < T.length && !T[c].includes("DetermineComponentFrameRoot"); )
          c++;
        for (; r < N.length && !N[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (c === T.length || r === N.length)
          for (c = T.length - 1, r = N.length - 1; 1 <= c && 0 <= r && T[c] !== N[r]; )
            r--;
        for (; 1 <= c && 0 <= r; c--, r--)
          if (T[c] !== N[r]) {
            if (c !== 1 || r !== 1)
              do
                if (c--, r--, 0 > r || T[c] !== N[r]) {
                  var J = `
` + T[c].replace(" at new ", " at ");
                  return l.displayName && J.includes("<anonymous>") && (J = J.replace("<anonymous>", l.displayName)), J;
                }
              while (1 <= c && 0 <= r);
            break;
          }
      }
    } finally {
      ii = !1, Error.prepareStackTrace = u;
    }
    return (u = l ? l.displayName || l.name : "") ? Fa(u) : "";
  }
  function Mt(l, n) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Fa(l.type);
      case 16:
        return Fa("Lazy");
      case 13:
        return l.child !== n && n !== null ? Fa("Suspense Fallback") : Fa("Suspense");
      case 19:
        return Fa("SuspenseList");
      case 0:
      case 15:
        return iu(l.type, !1);
      case 11:
        return iu(l.type.render, !1);
      case 1:
        return iu(l.type, !0);
      case 31:
        return Fa("Activity");
      default:
        return "";
    }
  }
  function wl(l) {
    try {
      var n = "", u = null;
      do
        n += Mt(l, u), u = l, l = l.return;
      while (l);
      return n;
    } catch (c) {
      return `
Error generating stack: ` + c.message + `
` + c.stack;
    }
  }
  var Yi = Object.prototype.hasOwnProperty, tr = Q.unstable_scheduleCallback, pe = Q.unstable_cancelCallback, jo = Q.unstable_shouldYield, cu = Q.unstable_requestPaint, Al = Q.unstable_now, Gi = Q.unstable_getCurrentPriorityLevel, lr = Q.unstable_ImmediatePriority, Bo = Q.unstable_UserBlockingPriority, wi = Q.unstable_NormalPriority, Xi = Q.unstable_LowPriority, ar = Q.unstable_IdlePriority, nr = Q.log, ur = Q.unstable_setDisableYieldValue, wn = null, vl = null;
  function Da(l) {
    if (typeof nr == "function" && ur(l), vl && typeof vl.setStrictMode == "function")
      try {
        vl.setStrictMode(wn, l);
      } catch {
      }
  }
  var Cl = Math.clz32 ? Math.clz32 : g, qo = Math.log, Qi = Math.LN2;
  function g(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (qo(l) / Qi | 0) | 0;
  }
  var M = 256, P = 262144, le = 4194304;
  function he(l) {
    var n = l & 42;
    if (n !== 0) return n;
    switch (l & -l) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function je(l, n, u) {
    var c = l.pendingLanes;
    if (c === 0) return 0;
    var r = 0, s = l.suspendedLanes, m = l.pingedLanes;
    l = l.warmLanes;
    var v = c & 134217727;
    return v !== 0 ? (c = v & ~s, c !== 0 ? r = he(c) : (m &= v, m !== 0 ? r = he(m) : u || (u = v & ~l, u !== 0 && (r = he(u))))) : (v = c & ~s, v !== 0 ? r = he(v) : m !== 0 ? r = he(m) : u || (u = c & ~l, u !== 0 && (r = he(u)))), r === 0 ? 0 : n !== 0 && n !== r && (n & s) === 0 && (s = r & -r, u = n & -n, s >= u || s === 32 && (u & 4194048) !== 0) ? n : r;
  }
  function ge(l, n) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & n) === 0;
  }
  function rt(l, n) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ge() {
    var l = le;
    return le <<= 1, (le & 62914560) === 0 && (le = 4194304), l;
  }
  function Xl(l) {
    for (var n = [], u = 0; 31 > u; u++) n.push(l);
    return n;
  }
  function Ra(l, n) {
    l.pendingLanes |= n, n !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function sd(l, n, u, c, r, s) {
    var m = l.pendingLanes;
    l.pendingLanes = u, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= u, l.entangledLanes &= u, l.errorRecoveryDisabledLanes &= u, l.shellSuspendCounter = 0;
    var v = l.entanglements, T = l.expirationTimes, N = l.hiddenUpdates;
    for (u = m & ~u; 0 < u; ) {
      var J = 31 - Cl(u), F = 1 << J;
      v[J] = 0, T[J] = -1;
      var B = N[J];
      if (B !== null)
        for (N[J] = null, J = 0; J < B.length; J++) {
          var w = B[J];
          w !== null && (w.lane &= -536870913);
        }
      u &= ~F;
    }
    c !== 0 && Oc(l, c, 0), s !== 0 && r === 0 && l.tag !== 0 && (l.suspendedLanes |= s & ~(m & ~n));
  }
  function Oc(l, n, u) {
    l.pendingLanes |= n, l.suspendedLanes &= ~n;
    var c = 31 - Cl(n);
    l.entangledLanes |= n, l.entanglements[c] = l.entanglements[c] | 1073741824 | u & 261930;
  }
  function ir(l, n) {
    var u = l.entangledLanes |= n;
    for (l = l.entanglements; u; ) {
      var c = 31 - Cl(u), r = 1 << c;
      r & n | l[c] & n && (l[c] |= n), u &= ~r;
    }
  }
  function ou(l, n) {
    var u = n & -n;
    return u = (u & 42) !== 0 ? 1 : Ma(u), (u & (l.suspendedLanes | n)) !== 0 ? 0 : u;
  }
  function Ma(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function dd(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function H0() {
    var l = q.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Bs(l.type));
  }
  function hd(l, n) {
    var u = q.p;
    try {
      return q.p = l, n();
    } finally {
      q.p = u;
    }
  }
  var ci = Math.random().toString(36).slice(2), bl = "__reactFiber$" + ci, Kt = "__reactProps$" + ci, _c = "__reactContainer$" + ci, cr = "__reactEvents$" + ci, x0 = "__reactListeners$" + ci, Nm = "__reactHandles$" + ci, jm = "__reactResources$" + ci, Yo = "__reactMarker$" + ci;
  function Li(l) {
    delete l[bl], delete l[Kt], delete l[cr], delete l[x0], delete l[Nm];
  }
  function zc(l) {
    var n = l[bl];
    if (n) return n;
    for (var u = l.parentNode; u; ) {
      if (n = u[_c] || u[bl]) {
        if (u = n.alternate, n.child !== null || u !== null && u.child !== null)
          for (l = wh(l); l !== null; ) {
            if (u = l[bl]) return u;
            l = wh(l);
          }
        return n;
      }
      l = u, u = l.parentNode;
    }
    return null;
  }
  function Dc(l) {
    if (l = l[bl] || l[_c]) {
      var n = l.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return l;
    }
    return null;
  }
  function Go(l) {
    var n = l.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return l.stateNode;
    throw Error(j(33));
  }
  function Rc(l) {
    var n = l[jm];
    return n || (n = l[jm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function Ol(l) {
    l[Yo] = !0;
  }
  var Ca = /* @__PURE__ */ new Set(), Mc = {};
  function Ia(l, n) {
    Cc(l, n), Cc(l + "Capture", n);
  }
  function Cc(l, n) {
    for (Mc[l] = n, l = 0; l < n.length; l++)
      Ca.add(n[l]);
  }
  var or = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), fr = {}, md = {};
  function rr(l) {
    return Yi.call(md, l) ? !0 : Yi.call(fr, l) ? !1 : or.test(l) ? md[l] = !0 : (fr[l] = !0, !1);
  }
  function oi(l, n, u) {
    if (rr(n))
      if (u === null) l.removeAttribute(n);
      else {
        switch (typeof u) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(n);
            return;
          case "boolean":
            var c = n.toLowerCase().slice(0, 5);
            if (c !== "data-" && c !== "aria-") {
              l.removeAttribute(n);
              return;
            }
        }
        l.setAttribute(n, "" + u);
      }
  }
  function wo(l, n, u) {
    if (u === null) l.removeAttribute(n);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(n);
          return;
      }
      l.setAttribute(n, "" + u);
    }
  }
  function fi(l, n, u, c) {
    if (c === null) l.removeAttribute(u);
    else {
      switch (typeof c) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(u);
          return;
      }
      l.setAttributeNS(n, u, "" + c);
    }
  }
  function bn(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Bm(l) {
    var n = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function qm(l, n, u) {
    var c = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      n
    );
    if (!l.hasOwnProperty(n) && typeof c < "u" && typeof c.get == "function" && typeof c.set == "function") {
      var r = c.get, s = c.set;
      return Object.defineProperty(l, n, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(m) {
          u = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(l, n, {
        enumerable: c.enumerable
      }), {
        getValue: function() {
          return u;
        },
        setValue: function(m) {
          u = "" + m;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[n];
        }
      };
    }
  }
  function sr(l) {
    if (!l._valueTracker) {
      var n = Bm(l) ? "checked" : "value";
      l._valueTracker = qm(
        l,
        n,
        "" + l[n]
      );
    }
  }
  function Ym(l) {
    if (!l) return !1;
    var n = l._valueTracker;
    if (!n) return !0;
    var u = n.getValue(), c = "";
    return l && (c = Bm(l) ? l.checked ? "true" : "false" : l.value), l = c, l !== u ? (n.setValue(l), !0) : !1;
  }
  function dr(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var N0 = /[\n"\\]/g;
  function Sn(l) {
    return l.replace(
      N0,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function yd(l, n, u, c, r, s, m, v) {
    l.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? l.type = m : l.removeAttribute("type"), n != null ? m === "number" ? (n === 0 && l.value === "" || l.value != n) && (l.value = "" + bn(n)) : l.value !== "" + bn(n) && (l.value = "" + bn(n)) : m !== "submit" && m !== "reset" || l.removeAttribute("value"), n != null ? Xo(l, m, bn(n)) : u != null ? Xo(l, m, bn(u)) : c != null && l.removeAttribute("value"), r == null && s != null && (l.defaultChecked = !!s), r != null && (l.checked = r && typeof r != "function" && typeof r != "symbol"), v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? l.name = "" + bn(v) : l.removeAttribute("name");
  }
  function pd(l, n, u, c, r, s, m, v) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (l.type = s), n != null || u != null) {
      if (!(s !== "submit" && s !== "reset" || n != null)) {
        sr(l);
        return;
      }
      u = u != null ? "" + bn(u) : "", n = n != null ? "" + bn(n) : u, v || n === l.value || (l.value = n), l.defaultValue = n;
    }
    c = c ?? r, c = typeof c != "function" && typeof c != "symbol" && !!c, l.checked = v ? l.checked : !!c, l.defaultChecked = !!c, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (l.name = m), sr(l);
  }
  function Xo(l, n, u) {
    n === "number" && dr(l.ownerDocument) === l || l.defaultValue === "" + u || (l.defaultValue = "" + u);
  }
  function fu(l, n, u, c) {
    if (l = l.options, n) {
      n = {};
      for (var r = 0; r < u.length; r++)
        n["$" + u[r]] = !0;
      for (u = 0; u < l.length; u++)
        r = n.hasOwnProperty("$" + l[u].value), l[u].selected !== r && (l[u].selected = r), r && c && (l[u].defaultSelected = !0);
    } else {
      for (u = "" + bn(u), n = null, r = 0; r < l.length; r++) {
        if (l[r].value === u) {
          l[r].selected = !0, c && (l[r].defaultSelected = !0);
          return;
        }
        n !== null || l[r].disabled || (n = l[r]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function j0(l, n, u) {
    if (n != null && (n = "" + bn(n), n !== l.value && (l.value = n), u == null)) {
      l.defaultValue !== n && (l.defaultValue = n);
      return;
    }
    l.defaultValue = u != null ? "" + bn(u) : "";
  }
  function Gm(l, n, u, c) {
    if (n == null) {
      if (c != null) {
        if (u != null) throw Error(j(92));
        if (wt(c)) {
          if (1 < c.length) throw Error(j(93));
          c = c[0];
        }
        u = c;
      }
      u == null && (u = ""), n = u;
    }
    u = bn(n), l.defaultValue = u, c = l.textContent, c === u && c !== "" && c !== null && (l.value = c), sr(l);
  }
  function Uc(l, n) {
    if (n) {
      var u = l.firstChild;
      if (u && u === l.lastChild && u.nodeType === 3) {
        u.nodeValue = n;
        return;
      }
    }
    l.textContent = n;
  }
  var hr = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wm(l, n, u) {
    var c = n.indexOf("--") === 0;
    u == null || typeof u == "boolean" || u === "" ? c ? l.setProperty(n, "") : n === "float" ? l.cssFloat = "" : l[n] = "" : c ? l.setProperty(n, u) : typeof u != "number" || u === 0 || hr.has(n) ? n === "float" ? l.cssFloat = u : l[n] = ("" + u).trim() : l[n] = u + "px";
  }
  function B0(l, n, u) {
    if (n != null && typeof n != "object")
      throw Error(j(62));
    if (l = l.style, u != null) {
      for (var c in u)
        !u.hasOwnProperty(c) || n != null && n.hasOwnProperty(c) || (c.indexOf("--") === 0 ? l.setProperty(c, "") : c === "float" ? l.cssFloat = "" : l[c] = "");
      for (var r in n)
        c = n[r], n.hasOwnProperty(r) && u[r] !== c && wm(l, r, c);
    } else
      for (var s in n)
        n.hasOwnProperty(s) && wm(l, s, n[s]);
  }
  function Xm(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var kv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Wv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Vi(l) {
    return Wv.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Ql() {
  }
  var mr = null;
  function gd(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Hc = null, ru = null;
  function Qm(l) {
    var n = Dc(l);
    if (n && (l = n.stateNode)) {
      var u = l[Kt] || null;
      e: switch (l = n.stateNode, n.type) {
        case "input":
          if (yd(
            l,
            u.value,
            u.defaultValue,
            u.defaultValue,
            u.checked,
            u.defaultChecked,
            u.type,
            u.name
          ), n = u.name, u.type === "radio" && n != null) {
            for (u = l; u.parentNode; ) u = u.parentNode;
            for (u = u.querySelectorAll(
              'input[name="' + Sn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < u.length; n++) {
              var c = u[n];
              if (c !== l && c.form === l.form) {
                var r = c[Kt] || null;
                if (!r) throw Error(j(90));
                yd(
                  c,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (n = 0; n < u.length; n++)
              c = u[n], c.form === l.form && Ym(c);
          }
          break e;
        case "textarea":
          j0(l, u.value, u.defaultValue);
          break e;
        case "select":
          n = u.value, n != null && fu(l, !!u.multiple, n, !1);
      }
    }
  }
  var Qo = !1;
  function yr(l, n, u) {
    if (Qo) return l(n, u);
    Qo = !0;
    try {
      var c = l(n);
      return c;
    } finally {
      if (Qo = !1, (Hc !== null || ru !== null) && (vs(), Hc && (n = Hc, l = ru, ru = Hc = null, Qm(n), l)))
        for (n = 0; n < l.length; n++) Qm(l[n]);
    }
  }
  function Lo(l, n) {
    var u = l.stateNode;
    if (u === null) return null;
    var c = u[Kt] || null;
    if (c === null) return null;
    u = c[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (l = l.type, c = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !c;
        break e;
      default:
        l = !1;
    }
    if (l) return null;
    if (u && typeof u != "function")
      throw Error(
        j(231, n, typeof u)
      );
    return u;
  }
  var il = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Lm = !1;
  if (il)
    try {
      var xc = {};
      Object.defineProperty(xc, "passive", {
        get: function() {
          Lm = !0;
        }
      }), window.addEventListener("test", xc, xc), window.removeEventListener("test", xc, xc);
    } catch {
      Lm = !1;
    }
  var ri = null, vd = null, bd = null;
  function q0() {
    if (bd) return bd;
    var l, n = vd, u = n.length, c, r = "value" in ri ? ri.value : ri.textContent, s = r.length;
    for (l = 0; l < u && n[l] === r[l]; l++) ;
    var m = u - l;
    for (c = 1; c <= m && n[u - c] === r[s - c]; c++) ;
    return bd = r.slice(l, 1 < c ? 1 - c : void 0);
  }
  function pr(l) {
    var n = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && n === 13 && (l = 13)) : l = n, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Sd() {
    return !0;
  }
  function Vm() {
    return !1;
  }
  function Ua(l) {
    function n(u, c, r, s, m) {
      this._reactName = u, this._targetInst = r, this.type = c, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var v in l)
        l.hasOwnProperty(v) && (u = l[v], this[v] = u ? u(s) : s[v]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Sd : Vm, this.isPropagationStopped = Vm, this;
    }
    return me(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var u = this.nativeEvent;
        u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1), this.isDefaultPrevented = Sd);
      },
      stopPropagation: function() {
        var u = this.nativeEvent;
        u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0), this.isPropagationStopped = Sd);
      },
      persist: function() {
      },
      isPersistent: Sd
    }), n;
  }
  var su = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, gr = Ua(su), Vo = me({}, su, { view: 0, detail: 0 }), Y0 = Ua(Vo), Zm, Jm, vr, Ed = me({}, Vo, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Pa,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== vr && (vr && l.type === "mousemove" ? (Zm = l.screenX - vr.screenX, Jm = l.screenY - vr.screenY) : Jm = Zm = 0, vr = l), Zm);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : Jm;
    }
  }), G0 = Ua(Ed), br = me({}, Ed, { dataTransfer: 0 }), w0 = Ua(br), X0 = me({}, Vo, { relatedTarget: 0 }), Td = Ua(X0), Q0 = me({}, su, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Km = Ua(Q0), L0 = me({}, su, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Nc = Ua(L0), jc = me({}, su, { data: 0 }), En = Ua(jc), Fv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, $m = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, du = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function V0(l) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(l) : (l = du[l]) ? !!n[l] : !1;
  }
  function Pa() {
    return V0;
  }
  var hu = me({}, Vo, {
    key: function(l) {
      if (l.key) {
        var n = Fv[l.key] || l.key;
        if (n !== "Unidentified") return n;
      }
      return l.type === "keypress" ? (l = pr(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? $m[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Pa,
    charCode: function(l) {
      return l.type === "keypress" ? pr(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? pr(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Ad = Ua(hu), Od = me({}, Ed, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), _d = Ua(Od), mu = me({}, Vo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Pa
  }), Iv = Ua(mu), Z0 = me({}, su, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), J0 = Ua(Z0), Pv = me({}, Ed, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), km = Ua(Pv), eb = me({}, su, {
    newState: 0,
    oldState: 0
  }), K0 = Ua(eb), Wm = [9, 13, 27, 32], Zo = il && "CompositionEvent" in window, Zi = null;
  il && "documentMode" in document && (Zi = document.documentMode);
  var Fm = il && "TextEvent" in window && !Zi, Ll = il && (!Zo || Zi && 8 < Zi && 11 >= Zi), Im = " ", Sr = !1;
  function Ji(l, n) {
    switch (l) {
      case "keyup":
        return Wm.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zd(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Bc = !1;
  function $0(l, n) {
    switch (l) {
      case "compositionend":
        return zd(n);
      case "keypress":
        return n.which !== 32 ? null : (Sr = !0, Im);
      case "textInput":
        return l = n.data, l === Im && Sr ? null : l;
      default:
        return null;
    }
  }
  function k0(l, n) {
    if (Bc)
      return l === "compositionend" || !Zo && Ji(l, n) ? (l = q0(), bd = vd = ri = null, Bc = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Ll && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var tb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Dd(l) {
    var n = l && l.nodeName && l.nodeName.toLowerCase();
    return n === "input" ? !!tb[l.type] : n === "textarea";
  }
  function yu(l, n, u, c) {
    Hc ? ru ? ru.push(c) : ru = [c] : Hc = c, n = xh(n, "onChange"), 0 < n.length && (u = new gr(
      "onChange",
      "change",
      null,
      u,
      c
    ), l.push({ event: u, listeners: n }));
  }
  var Jo = null, qc = null;
  function Rd(l) {
    pp(l, 0);
  }
  function pu(l) {
    var n = Go(l);
    if (Ym(n)) return l;
  }
  function Md(l, n) {
    if (l === "change") return n;
  }
  var Pm = !1;
  if (il) {
    var Er;
    if (il) {
      var ya = "oninput" in document;
      if (!ya) {
        var gu = document.createElement("div");
        gu.setAttribute("oninput", "return;"), ya = typeof gu.oninput == "function";
      }
      Er = ya;
    } else Er = !1;
    Pm = Er && (!document.documentMode || 9 < document.documentMode);
  }
  function ey() {
    Jo && (Jo.detachEvent("onpropertychange", Cd), qc = Jo = null);
  }
  function Cd(l) {
    if (l.propertyName === "value" && pu(qc)) {
      var n = [];
      yu(
        n,
        qc,
        l,
        gd(l)
      ), yr(Rd, n);
    }
  }
  function ty(l, n, u) {
    l === "focusin" ? (ey(), Jo = n, qc = u, Jo.attachEvent("onpropertychange", Cd)) : l === "focusout" && ey();
  }
  function W0(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return pu(qc);
  }
  function F0(l, n) {
    if (l === "click") return pu(n);
  }
  function Ki(l, n) {
    if (l === "input" || l === "change")
      return pu(n);
  }
  function Yc(l, n) {
    return l === n && (l !== 0 || 1 / l === 1 / n) || l !== l && n !== n;
  }
  var Ha = typeof Object.is == "function" ? Object.is : Yc;
  function $i(l, n) {
    if (Ha(l, n)) return !0;
    if (typeof l != "object" || l === null || typeof n != "object" || n === null)
      return !1;
    var u = Object.keys(l), c = Object.keys(n);
    if (u.length !== c.length) return !1;
    for (c = 0; c < u.length; c++) {
      var r = u[c];
      if (!Yi.call(n, r) || !Ha(l[r], n[r]))
        return !1;
    }
    return !0;
  }
  function si(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function ly(l, n) {
    var u = si(l);
    l = 0;
    for (var c; u; ) {
      if (u.nodeType === 3) {
        if (c = l + u.textContent.length, l <= n && c >= n)
          return { node: u, offset: n - l };
        l = c;
      }
      e: {
        for (; u; ) {
          if (u.nextSibling) {
            u = u.nextSibling;
            break e;
          }
          u = u.parentNode;
        }
        u = void 0;
      }
      u = si(u);
    }
  }
  function ay(l, n) {
    return l && n ? l === n ? !0 : l && l.nodeType === 3 ? !1 : n && n.nodeType === 3 ? ay(l, n.parentNode) : "contains" in l ? l.contains(n) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Gc(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var n = dr(l.document); n instanceof l.HTMLIFrameElement; ) {
      try {
        var u = typeof n.contentWindow.location.href == "string";
      } catch {
        u = !1;
      }
      if (u) l = n.contentWindow;
      else break;
      n = dr(l.document);
    }
    return n;
  }
  function di(l) {
    var n = l && l.nodeName && l.nodeName.toLowerCase();
    return n && (n === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || n === "textarea" || l.contentEditable === "true");
  }
  var ny = il && "documentMode" in document && 11 >= document.documentMode, vu = null, Tr = null, ki = null, bu = !1;
  function Su(l, n, u) {
    var c = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
    bu || vu == null || vu !== dr(c) || (c = vu, "selectionStart" in c && di(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = {
      anchorNode: c.anchorNode,
      anchorOffset: c.anchorOffset,
      focusNode: c.focusNode,
      focusOffset: c.focusOffset
    }), ki && $i(ki, c) || (ki = c, c = xh(Tr, "onSelect"), 0 < c.length && (n = new gr(
      "onSelect",
      "select",
      null,
      n,
      u
    ), l.push({ event: n, listeners: c }), n.target = vu)));
  }
  function hi(l, n) {
    var u = {};
    return u[l.toLowerCase()] = n.toLowerCase(), u["Webkit" + l] = "webkit" + n, u["Moz" + l] = "moz" + n, u;
  }
  var Wi = {
    animationend: hi("Animation", "AnimationEnd"),
    animationiteration: hi("Animation", "AnimationIteration"),
    animationstart: hi("Animation", "AnimationStart"),
    transitionrun: hi("Transition", "TransitionRun"),
    transitionstart: hi("Transition", "TransitionStart"),
    transitioncancel: hi("Transition", "TransitionCancel"),
    transitionend: hi("Transition", "TransitionEnd")
  }, Fi = {}, Ar = {};
  il && (Ar = document.createElement("div").style, "AnimationEvent" in window || (delete Wi.animationend.animation, delete Wi.animationiteration.animation, delete Wi.animationstart.animation), "TransitionEvent" in window || delete Wi.transitionend.transition);
  function en(l) {
    if (Fi[l]) return Fi[l];
    if (!Wi[l]) return l;
    var n = Wi[l], u;
    for (u in n)
      if (n.hasOwnProperty(u) && u in Ar)
        return Fi[l] = n[u];
    return l;
  }
  var Xt = en("animationend"), Or = en("animationiteration"), uy = en("animationstart"), iy = en("transitionrun"), wc = en("transitionstart"), _r = en("transitioncancel"), Xn = en("transitionend"), I0 = /* @__PURE__ */ new Map(), Qn = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qn.push("scrollEnd");
  function xa(l, n) {
    I0.set(l, n), Ia(n, [l]);
  }
  var Ii = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, pa = [], Ul = 0, ga = 0;
  function tn() {
    for (var l = Ul, n = ga = Ul = 0; n < l; ) {
      var u = pa[n];
      pa[n++] = null;
      var c = pa[n];
      pa[n++] = null;
      var r = pa[n];
      pa[n++] = null;
      var s = pa[n];
      if (pa[n++] = null, c !== null && r !== null) {
        var m = c.pending;
        m === null ? r.next = r : (r.next = m.next, m.next = r), c.pending = r;
      }
      s !== 0 && Ud(u, r, s);
    }
  }
  function ln(l, n, u, c) {
    pa[Ul++] = l, pa[Ul++] = n, pa[Ul++] = u, pa[Ul++] = c, ga |= c, l.lanes |= c, l = l.alternate, l !== null && (l.lanes |= c);
  }
  function Tn(l, n, u, c) {
    return ln(l, n, u, c), Ko(l);
  }
  function aa(l, n) {
    return ln(l, null, null, n), Ko(l);
  }
  function Ud(l, n, u) {
    l.lanes |= u;
    var c = l.alternate;
    c !== null && (c.lanes |= u);
    for (var r = !1, s = l.return; s !== null; )
      s.childLanes |= u, c = s.alternate, c !== null && (c.childLanes |= u), s.tag === 22 && (l = s.stateNode, l === null || l._visibility & 1 || (r = !0)), l = s, s = s.return;
    return l.tag === 3 ? (s = l.stateNode, r && n !== null && (r = 31 - Cl(u), l = s.hiddenUpdates, c = l[r], c === null ? l[r] = [n] : c.push(n), n.lane = u | 536870912), s) : null;
  }
  function Ko(l) {
    if (50 < ro)
      throw ro = 0, Sh = null, Error(j(185));
    for (var n = l.return; n !== null; )
      l = n, n = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Xc = {};
  function Eu(l, n, u, c) {
    this.tag = l, this.key = u, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Na(l, n, u, c) {
    return new Eu(l, n, u, c);
  }
  function An(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function an(l, n) {
    var u = l.alternate;
    return u === null ? (u = Na(
      l.tag,
      n,
      l.key,
      l.mode
    ), u.elementType = l.elementType, u.type = l.type, u.stateNode = l.stateNode, u.alternate = l, l.alternate = u) : (u.pendingProps = n, u.type = l.type, u.flags = 0, u.subtreeFlags = 0, u.deletions = null), u.flags = l.flags & 65011712, u.childLanes = l.childLanes, u.lanes = l.lanes, u.child = l.child, u.memoizedProps = l.memoizedProps, u.memoizedState = l.memoizedState, u.updateQueue = l.updateQueue, n = l.dependencies, u.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, u.sibling = l.sibling, u.index = l.index, u.ref = l.ref, u.refCleanup = l.refCleanup, u;
  }
  function P0(l, n) {
    l.flags &= 65011714;
    var u = l.alternate;
    return u === null ? (l.childLanes = 0, l.lanes = n, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = u.childLanes, l.lanes = u.lanes, l.child = u.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = u.memoizedProps, l.memoizedState = u.memoizedState, l.updateQueue = u.updateQueue, l.type = u.type, n = u.dependencies, l.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), l;
  }
  function zr(l, n, u, c, r, s) {
    var m = 0;
    if (c = l, typeof l == "function") An(l) && (m = 1);
    else if (typeof l == "string")
      m = Hp(
        l,
        u,
        te.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      e: switch (l) {
        case at:
          return l = Na(31, u, n, r), l.elementType = at, l.lanes = s, l;
        case se:
          return Qc(u.children, r, s, n);
        case bt:
          m = 8, r |= 24;
          break;
        case Le:
          return l = Na(12, u, n, r | 2), l.elementType = Le, l.lanes = s, l;
        case Gt:
          return l = Na(13, u, n, r), l.elementType = Gt, l.lanes = s, l;
        case At:
          return l = Na(19, u, n, r), l.elementType = At, l.lanes = s, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case St:
                m = 10;
                break e;
              case Fe:
                m = 9;
                break e;
              case Ie:
                m = 11;
                break e;
              case Be:
                m = 14;
                break e;
              case Ct:
                m = 16, c = null;
                break e;
            }
          m = 29, u = Error(
            j(130, l === null ? "null" : typeof l, "")
          ), c = null;
      }
    return n = Na(m, u, n, r), n.elementType = l, n.type = c, n.lanes = s, n;
  }
  function Qc(l, n, u, c) {
    return l = Na(7, l, c, n), l.lanes = u, l;
  }
  function Dr(l, n, u) {
    return l = Na(6, l, null, n), l.lanes = u, l;
  }
  function Rr(l) {
    var n = Na(18, null, null, 0);
    return n.stateNode = l, n;
  }
  function Hd(l, n, u) {
    return n = Na(
      4,
      l.children !== null ? l.children : [],
      l.key,
      n
    ), n.lanes = u, n.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, n;
  }
  var cy = /* @__PURE__ */ new WeakMap();
  function nn(l, n) {
    if (typeof l == "object" && l !== null) {
      var u = cy.get(l);
      return u !== void 0 ? u : (n = {
        value: l,
        source: n,
        stack: wl(n)
      }, cy.set(l, n), n);
    }
    return {
      value: l,
      source: n,
      stack: wl(n)
    };
  }
  var Lc = [], un = 0, Mr = null, $o = 0, jt = [], ja = 0, Ln = null, cn = 1, Ba = "";
  function Tu(l, n) {
    Lc[un++] = $o, Lc[un++] = Mr, Mr = l, $o = n;
  }
  function Cr(l, n, u) {
    jt[ja++] = cn, jt[ja++] = Ba, jt[ja++] = Ln, Ln = l;
    var c = cn;
    l = Ba;
    var r = 32 - Cl(c) - 1;
    c &= ~(1 << r), u += 1;
    var s = 32 - Cl(n) + r;
    if (30 < s) {
      var m = r - r % 5;
      s = (c & (1 << m) - 1).toString(32), c >>= m, r -= m, cn = 1 << 32 - Cl(n) + r | u << r | c, Ba = s + l;
    } else
      cn = 1 << s | u << r | c, Ba = l;
  }
  function xd(l) {
    l.return !== null && (Tu(l, 1), Cr(l, 1, 0));
  }
  function ko(l) {
    for (; l === Mr; )
      Mr = Lc[--un], Lc[un] = null, $o = Lc[--un], Lc[un] = null;
    for (; l === Ln; )
      Ln = jt[--ja], jt[ja] = null, Ba = jt[--ja], jt[ja] = null, cn = jt[--ja], jt[ja] = null;
  }
  function oy(l, n) {
    jt[ja++] = cn, jt[ja++] = Ba, jt[ja++] = Ln, cn = n.id, Ba = n.overflow, Ln = l;
  }
  var Sl = null, Qt = null, ct = !1, Au = null, qa = !1, Ou = Error(j(519));
  function va(l) {
    var n = Error(
      j(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Hr(nn(n, l)), Ou;
  }
  function Wo(l) {
    var n = l.stateNode, u = l.type, c = l.memoizedProps;
    switch (n[bl] = l, n[Kt] = c, u) {
      case "dialog":
        ut("cancel", n), ut("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", n);
        break;
      case "video":
      case "audio":
        for (u = 0; u < mo.length; u++)
          ut(mo[u], n);
        break;
      case "source":
        ut("error", n);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", n), ut("load", n);
        break;
      case "details":
        ut("toggle", n);
        break;
      case "input":
        ut("invalid", n), pd(
          n,
          c.value,
          c.defaultValue,
          c.checked,
          c.defaultChecked,
          c.type,
          c.name,
          !0
        );
        break;
      case "select":
        ut("invalid", n);
        break;
      case "textarea":
        ut("invalid", n), Gm(n, c.value, c.defaultValue, c.children);
    }
    u = c.children, typeof u != "string" && typeof u != "number" && typeof u != "bigint" || n.textContent === "" + u || c.suppressHydrationWarning === !0 || Sp(n.textContent, u) ? (c.popover != null && (ut("beforetoggle", n), ut("toggle", n)), c.onScroll != null && ut("scroll", n), c.onScrollEnd != null && ut("scrollend", n), c.onClick != null && (n.onclick = Ql), n = !0) : n = !1, n || va(l, !0);
  }
  function Ur(l) {
    for (Sl = l.return; Sl; )
      switch (Sl.tag) {
        case 5:
        case 31:
        case 13:
          qa = !1;
          return;
        case 27:
        case 3:
          qa = !0;
          return;
        default:
          Sl = Sl.return;
      }
  }
  function _u(l) {
    if (l !== Sl) return !1;
    if (!ct) return Ur(l), ct = !0, !1;
    var n = l.tag, u;
    if ((u = n !== 3 && n !== 27) && ((u = n === 5) && (u = l.type, u = !(u !== "form" && u !== "button") || qh(l.type, l.memoizedProps)), u = !u), u && Qt && va(l), Ur(l), n === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(j(317));
      Qt = Gh(l);
    } else if (n === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(j(317));
      Qt = Gh(l);
    } else
      n === 27 ? (n = Qt, Vu(l.type) ? (l = Df, Df = null, Qt = l) : Qt = n) : Qt = Sl ? Wl(l.stateNode.nextSibling) : null;
    return !0;
  }
  function Vn() {
    Qt = Sl = null, ct = !1;
  }
  function Nd() {
    var l = Au;
    return l !== null && (Va === null ? Va = l : Va.push.apply(
      Va,
      l
    ), Au = null), l;
  }
  function Hr(l) {
    Au === null ? Au = [l] : Au.push(l);
  }
  var jd = O(null), Pi = null, Zn = null;
  function zu(l, n, u) {
    k(jd, n._currentValue), n._currentValue = u;
  }
  function na(l) {
    l._currentValue = jd.current, A(jd);
  }
  function xr(l, n, u) {
    for (; l !== null; ) {
      var c = l.alternate;
      if ((l.childLanes & n) !== n ? (l.childLanes |= n, c !== null && (c.childLanes |= n)) : c !== null && (c.childLanes & n) !== n && (c.childLanes |= n), l === u) break;
      l = l.return;
    }
  }
  function Bd(l, n, u, c) {
    var r = l.child;
    for (r !== null && (r.return = l); r !== null; ) {
      var s = r.dependencies;
      if (s !== null) {
        var m = r.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var v = s;
          s = r;
          for (var T = 0; T < n.length; T++)
            if (v.context === n[T]) {
              s.lanes |= u, v = s.alternate, v !== null && (v.lanes |= u), xr(
                s.return,
                u,
                l
              ), c || (m = null);
              break e;
            }
          s = v.next;
        }
      } else if (r.tag === 18) {
        if (m = r.return, m === null) throw Error(j(341));
        m.lanes |= u, s = m.alternate, s !== null && (s.lanes |= u), xr(m, u, l), m = null;
      } else m = r.child;
      if (m !== null) m.return = r;
      else
        for (m = r; m !== null; ) {
          if (m === l) {
            m = null;
            break;
          }
          if (r = m.sibling, r !== null) {
            r.return = m.return, m = r;
            break;
          }
          m = m.return;
        }
      r = m;
    }
  }
  function on(l, n, u, c) {
    l = null;
    for (var r = n, s = !1; r !== null; ) {
      if (!s) {
        if ((r.flags & 524288) !== 0) s = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var m = r.alternate;
        if (m === null) throw Error(j(387));
        if (m = m.memoizedProps, m !== null) {
          var v = r.type;
          Ha(r.pendingProps.value, m.value) || (l !== null ? l.push(v) : l = [v]);
        }
      } else if (r === nt.current) {
        if (m = r.alternate, m === null) throw Error(j(387));
        m.memoizedState.memoizedState !== r.memoizedState.memoizedState && (l !== null ? l.push(dl) : l = [dl]);
      }
      r = r.return;
    }
    l !== null && Bd(
      n,
      l,
      u,
      c
    ), n.flags |= 262144;
  }
  function ua(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!Ha(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function Du(l) {
    Pi = l, Zn = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Te(l) {
    return Vc(Pi, l);
  }
  function I(l, n) {
    return Pi === null && Du(l), Vc(l, n);
  }
  function Vc(l, n) {
    var u = n._currentValue;
    if (n = { context: n, memoizedValue: u, next: null }, Zn === null) {
      if (l === null) throw Error(j(308));
      Zn = n, l.dependencies = { lanes: 0, firstContext: n }, l.flags |= 524288;
    } else Zn = Zn.next = n;
    return u;
  }
  var qd = typeof AbortController < "u" ? AbortController : function() {
    var l = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(u, c) {
        l.push(c);
      }
    };
    this.abort = function() {
      n.aborted = !0, l.forEach(function(u) {
        return u();
      });
    };
  }, cl = Q.unstable_scheduleCallback, fy = Q.unstable_NormalPriority, ol = {
    $$typeof: St,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Yd() {
    return {
      controller: new qd(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Zc(l) {
    l.refCount--, l.refCount === 0 && cl(fy, function() {
      l.controller.abort();
    });
  }
  var Nr = null, jr = 0, ec = 0, tc = null;
  function ba(l, n) {
    if (Nr === null) {
      var u = Nr = [];
      jr = 0, ec = so(), tc = {
        status: "pending",
        value: void 0,
        then: function(c) {
          u.push(c);
        }
      };
    }
    return jr++, n.then(zt, zt), n;
  }
  function zt() {
    if (--jr === 0 && Nr !== null) {
      tc !== null && (tc.status = "fulfilled");
      var l = Nr;
      Nr = null, ec = 0, tc = null;
      for (var n = 0; n < l.length; n++) (0, l[n])();
    }
  }
  function Gd(l, n) {
    var u = [], c = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        u.push(r);
      }
    };
    return l.then(
      function() {
        c.status = "fulfilled", c.value = n;
        for (var r = 0; r < u.length; r++) (0, u[r])(n);
      },
      function(r) {
        for (c.status = "rejected", c.reason = r, r = 0; r < u.length; r++)
          (0, u[r])(void 0);
      }
    ), c;
  }
  var Fo = L.S;
  L.S = function(l, n) {
    _i = Al(), typeof n == "object" && n !== null && typeof n.then == "function" && ba(l, n), Fo !== null && Fo(l, n);
  };
  var Ya = O(null);
  function mi() {
    var l = Ya.current;
    return l !== null ? l : Bt.pooledCache;
  }
  function Ga(l, n) {
    n === null ? k(Ya, Ya.current) : k(Ya, n.pool);
  }
  function wd() {
    var l = mi();
    return l === null ? null : { parent: ol._currentValue, pool: l };
  }
  var Jn = Error(j(460)), Br = Error(j(474)), lc = Error(j(542)), Io = { then: function() {
  } };
  function qr(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function ry(l, n, u) {
    switch (u = l[u], u === void 0 ? l.push(n) : u !== n && (n.then(Ql, Ql), n = u), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw l = n.reason, dy(l), l;
      default:
        if (typeof n.status == "string") n.then(Ql, Ql);
        else {
          if (l = Bt, l !== null && 100 < l.shellSuspendCounter)
            throw Error(j(482));
          l = n, l.status = "pending", l.then(
            function(c) {
              if (n.status === "pending") {
                var r = n;
                r.status = "fulfilled", r.value = c;
              }
            },
            function(c) {
              if (n.status === "pending") {
                var r = n;
                r.status = "rejected", r.reason = c;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw l = n.reason, dy(l), l;
        }
        throw nc = n, Jn;
    }
  }
  function ac(l) {
    try {
      var n = l._init;
      return n(l._payload);
    } catch (u) {
      throw u !== null && typeof u == "object" && typeof u.then == "function" ? (nc = u, Jn) : u;
    }
  }
  var nc = null;
  function sy() {
    if (nc === null) throw Error(j(459));
    var l = nc;
    return nc = null, l;
  }
  function dy(l) {
    if (l === Jn || l === lc)
      throw Error(j(483));
  }
  var uc = null, Jc = 0;
  function Po(l) {
    var n = Jc;
    return Jc += 1, uc === null && (uc = []), ry(uc, l, n);
  }
  function ef(l, n) {
    n = n.props.ref, l.ref = n !== void 0 ? n : null;
  }
  function Yr(l, n) {
    throw n.$$typeof === W ? Error(j(525)) : (l = Object.prototype.toString.call(n), Error(
      j(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : l
      )
    ));
  }
  function hy(l) {
    function n(C, D) {
      if (l) {
        var H = C.deletions;
        H === null ? (C.deletions = [D], C.flags |= 16) : H.push(D);
      }
    }
    function u(C, D) {
      if (!l) return null;
      for (; D !== null; )
        n(C, D), D = D.sibling;
      return null;
    }
    function c(C) {
      for (var D = /* @__PURE__ */ new Map(); C !== null; )
        C.key !== null ? D.set(C.key, C) : D.set(C.index, C), C = C.sibling;
      return D;
    }
    function r(C, D) {
      return C = an(C, D), C.index = 0, C.sibling = null, C;
    }
    function s(C, D, H) {
      return C.index = H, l ? (H = C.alternate, H !== null ? (H = H.index, H < D ? (C.flags |= 67108866, D) : H) : (C.flags |= 67108866, D)) : (C.flags |= 1048576, D);
    }
    function m(C) {
      return l && C.alternate === null && (C.flags |= 67108866), C;
    }
    function v(C, D, H, $) {
      return D === null || D.tag !== 6 ? (D = Dr(H, C.mode, $), D.return = C, D) : (D = r(D, H), D.return = C, D);
    }
    function T(C, D, H, $) {
      var Ee = H.type;
      return Ee === se ? J(
        C,
        D,
        H.props.children,
        $,
        H.key
      ) : D !== null && (D.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === Ct && ac(Ee) === D.type) ? (D = r(D, H.props), ef(D, H), D.return = C, D) : (D = zr(
        H.type,
        H.key,
        H.props,
        null,
        C.mode,
        $
      ), ef(D, H), D.return = C, D);
    }
    function N(C, D, H, $) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== H.containerInfo || D.stateNode.implementation !== H.implementation ? (D = Hd(H, C.mode, $), D.return = C, D) : (D = r(D, H.children || []), D.return = C, D);
    }
    function J(C, D, H, $, Ee) {
      return D === null || D.tag !== 7 ? (D = Qc(
        H,
        C.mode,
        $,
        Ee
      ), D.return = C, D) : (D = r(D, H), D.return = C, D);
    }
    function F(C, D, H) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = Dr(
          "" + D,
          C.mode,
          H
        ), D.return = C, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case x:
            return H = zr(
              D.type,
              D.key,
              D.props,
              null,
              C.mode,
              H
            ), ef(H, D), H.return = C, H;
          case ue:
            return D = Hd(
              D,
              C.mode,
              H
            ), D.return = C, D;
          case Ct:
            return D = ac(D), F(C, D, H);
        }
        if (wt(D) || Ot(D))
          return D = Qc(
            D,
            C.mode,
            H,
            null
          ), D.return = C, D;
        if (typeof D.then == "function")
          return F(C, Po(D), H);
        if (D.$$typeof === St)
          return F(
            C,
            I(C, D),
            H
          );
        Yr(C, D);
      }
      return null;
    }
    function B(C, D, H, $) {
      var Ee = D !== null ? D.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return Ee !== null ? null : v(C, D, "" + H, $);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case x:
            return H.key === Ee ? T(C, D, H, $) : null;
          case ue:
            return H.key === Ee ? N(C, D, H, $) : null;
          case Ct:
            return H = ac(H), B(C, D, H, $);
        }
        if (wt(H) || Ot(H))
          return Ee !== null ? null : J(C, D, H, $, null);
        if (typeof H.then == "function")
          return B(
            C,
            D,
            Po(H),
            $
          );
        if (H.$$typeof === St)
          return B(
            C,
            D,
            I(C, H),
            $
          );
        Yr(C, H);
      }
      return null;
    }
    function w(C, D, H, $, Ee) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return C = C.get(H) || null, v(D, C, "" + $, Ee);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case x:
            return C = C.get(
              $.key === null ? H : $.key
            ) || null, T(D, C, $, Ee);
          case ue:
            return C = C.get(
              $.key === null ? H : $.key
            ) || null, N(D, C, $, Ee);
          case Ct:
            return $ = ac($), w(
              C,
              D,
              H,
              $,
              Ee
            );
        }
        if (wt($) || Ot($))
          return C = C.get(H) || null, J(D, C, $, Ee, null);
        if (typeof $.then == "function")
          return w(
            C,
            D,
            H,
            Po($),
            Ee
          );
        if ($.$$typeof === St)
          return w(
            C,
            D,
            H,
            I(D, $),
            Ee
          );
        Yr(D, $);
      }
      return null;
    }
    function ye(C, D, H, $) {
      for (var Ee = null, gt = null, ve = D, Ve = D = 0, et = null; ve !== null && Ve < H.length; Ve++) {
        ve.index > Ve ? (et = ve, ve = null) : et = ve.sibling;
        var it = B(
          C,
          ve,
          H[Ve],
          $
        );
        if (it === null) {
          ve === null && (ve = et);
          break;
        }
        l && ve && it.alternate === null && n(C, ve), D = s(it, D, Ve), gt === null ? Ee = it : gt.sibling = it, gt = it, ve = et;
      }
      if (Ve === H.length)
        return u(C, ve), ct && Tu(C, Ve), Ee;
      if (ve === null) {
        for (; Ve < H.length; Ve++)
          ve = F(C, H[Ve], $), ve !== null && (D = s(
            ve,
            D,
            Ve
          ), gt === null ? Ee = ve : gt.sibling = ve, gt = ve);
        return ct && Tu(C, Ve), Ee;
      }
      for (ve = c(ve); Ve < H.length; Ve++)
        et = w(
          ve,
          C,
          Ve,
          H[Ve],
          $
        ), et !== null && (l && et.alternate !== null && ve.delete(
          et.key === null ? Ve : et.key
        ), D = s(
          et,
          D,
          Ve
        ), gt === null ? Ee = et : gt.sibling = et, gt = et);
      return l && ve.forEach(function(gc) {
        return n(C, gc);
      }), ct && Tu(C, Ve), Ee;
    }
    function De(C, D, H, $) {
      if (H == null) throw Error(j(151));
      for (var Ee = null, gt = null, ve = D, Ve = D = 0, et = null, it = H.next(); ve !== null && !it.done; Ve++, it = H.next()) {
        ve.index > Ve ? (et = ve, ve = null) : et = ve.sibling;
        var gc = B(C, ve, it.value, $);
        if (gc === null) {
          ve === null && (ve = et);
          break;
        }
        l && ve && gc.alternate === null && n(C, ve), D = s(gc, D, Ve), gt === null ? Ee = gc : gt.sibling = gc, gt = gc, ve = et;
      }
      if (it.done)
        return u(C, ve), ct && Tu(C, Ve), Ee;
      if (ve === null) {
        for (; !it.done; Ve++, it = H.next())
          it = F(C, it.value, $), it !== null && (D = s(it, D, Ve), gt === null ? Ee = it : gt.sibling = it, gt = it);
        return ct && Tu(C, Ve), Ee;
      }
      for (ve = c(ve); !it.done; Ve++, it = H.next())
        it = w(ve, C, Ve, it.value, $), it !== null && (l && it.alternate !== null && ve.delete(it.key === null ? Ve : it.key), D = s(it, D, Ve), gt === null ? Ee = it : gt.sibling = it, gt = it);
      return l && ve.forEach(function(em) {
        return n(C, em);
      }), ct && Tu(C, Ve), Ee;
    }
    function qt(C, D, H, $) {
      if (typeof H == "object" && H !== null && H.type === se && H.key === null && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case x:
            e: {
              for (var Ee = H.key; D !== null; ) {
                if (D.key === Ee) {
                  if (Ee = H.type, Ee === se) {
                    if (D.tag === 7) {
                      u(
                        C,
                        D.sibling
                      ), $ = r(
                        D,
                        H.props.children
                      ), $.return = C, C = $;
                      break e;
                    }
                  } else if (D.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === Ct && ac(Ee) === D.type) {
                    u(
                      C,
                      D.sibling
                    ), $ = r(D, H.props), ef($, H), $.return = C, C = $;
                    break e;
                  }
                  u(C, D);
                  break;
                } else n(C, D);
                D = D.sibling;
              }
              H.type === se ? ($ = Qc(
                H.props.children,
                C.mode,
                $,
                H.key
              ), $.return = C, C = $) : ($ = zr(
                H.type,
                H.key,
                H.props,
                null,
                C.mode,
                $
              ), ef($, H), $.return = C, C = $);
            }
            return m(C);
          case ue:
            e: {
              for (Ee = H.key; D !== null; ) {
                if (D.key === Ee)
                  if (D.tag === 4 && D.stateNode.containerInfo === H.containerInfo && D.stateNode.implementation === H.implementation) {
                    u(
                      C,
                      D.sibling
                    ), $ = r(D, H.children || []), $.return = C, C = $;
                    break e;
                  } else {
                    u(C, D);
                    break;
                  }
                else n(C, D);
                D = D.sibling;
              }
              $ = Hd(H, C.mode, $), $.return = C, C = $;
            }
            return m(C);
          case Ct:
            return H = ac(H), qt(
              C,
              D,
              H,
              $
            );
        }
        if (wt(H))
          return ye(
            C,
            D,
            H,
            $
          );
        if (Ot(H)) {
          if (Ee = Ot(H), typeof Ee != "function") throw Error(j(150));
          return H = Ee.call(H), De(
            C,
            D,
            H,
            $
          );
        }
        if (typeof H.then == "function")
          return qt(
            C,
            D,
            Po(H),
            $
          );
        if (H.$$typeof === St)
          return qt(
            C,
            D,
            I(C, H),
            $
          );
        Yr(C, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, D !== null && D.tag === 6 ? (u(C, D.sibling), $ = r(D, H), $.return = C, C = $) : (u(C, D), $ = Dr(H, C.mode, $), $.return = C, C = $), m(C)) : u(C, D);
    }
    return function(C, D, H, $) {
      try {
        Jc = 0;
        var Ee = qt(
          C,
          D,
          H,
          $
        );
        return uc = null, Ee;
      } catch (ve) {
        if (ve === Jn || ve === lc) throw ve;
        var gt = Na(29, ve, null, C.mode);
        return gt.lanes = $, gt.return = C, gt;
      } finally {
      }
    };
  }
  var Kc = hy(!0), my = hy(!1), yi = !1;
  function Xd(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Gr(l, n) {
    l = l.updateQueue, n.updateQueue === l && (n.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function pi(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function gi(l, n, u) {
    var c = l.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (pt & 2) !== 0) {
      var r = c.pending;
      return r === null ? n.next = n : (n.next = r.next, r.next = n), c.pending = n, n = Ko(l), Ud(l, null, u), n;
    }
    return ln(l, c, n, u), Ko(l);
  }
  function Ru(l, n, u) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (u & 4194048) !== 0)) {
      var c = n.lanes;
      c &= l.pendingLanes, u |= c, n.lanes = u, ir(l, u);
    }
  }
  function tf(l, n) {
    var u = l.updateQueue, c = l.alternate;
    if (c !== null && (c = c.updateQueue, u === c)) {
      var r = null, s = null;
      if (u = u.firstBaseUpdate, u !== null) {
        do {
          var m = {
            lane: u.lane,
            tag: u.tag,
            payload: u.payload,
            callback: null,
            next: null
          };
          s === null ? r = s = m : s = s.next = m, u = u.next;
        } while (u !== null);
        s === null ? r = s = n : s = s.next = n;
      } else r = s = n;
      u = {
        baseState: c.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: s,
        shared: c.shared,
        callbacks: c.callbacks
      }, l.updateQueue = u;
      return;
    }
    l = u.lastBaseUpdate, l === null ? u.firstBaseUpdate = n : l.next = n, u.lastBaseUpdate = n;
  }
  var Qd = !1;
  function wr() {
    if (Qd) {
      var l = tc;
      if (l !== null) throw l;
    }
  }
  function ic(l, n, u, c) {
    Qd = !1;
    var r = l.updateQueue;
    yi = !1;
    var s = r.firstBaseUpdate, m = r.lastBaseUpdate, v = r.shared.pending;
    if (v !== null) {
      r.shared.pending = null;
      var T = v, N = T.next;
      T.next = null, m === null ? s = N : m.next = N, m = T;
      var J = l.alternate;
      J !== null && (J = J.updateQueue, v = J.lastBaseUpdate, v !== m && (v === null ? J.firstBaseUpdate = N : v.next = N, J.lastBaseUpdate = T));
    }
    if (s !== null) {
      var F = r.baseState;
      m = 0, J = N = T = null, v = s;
      do {
        var B = v.lane & -536870913, w = B !== v.lane;
        if (w ? (ot & B) === B : (c & B) === B) {
          B !== 0 && B === ec && (Qd = !0), J !== null && (J = J.next = {
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: null,
            next: null
          });
          e: {
            var ye = l, De = v;
            B = n;
            var qt = u;
            switch (De.tag) {
              case 1:
                if (ye = De.payload, typeof ye == "function") {
                  F = ye.call(qt, F, B);
                  break e;
                }
                F = ye;
                break e;
              case 3:
                ye.flags = ye.flags & -65537 | 128;
              case 0:
                if (ye = De.payload, B = typeof ye == "function" ? ye.call(qt, F, B) : ye, B == null) break e;
                F = me({}, F, B);
                break e;
              case 2:
                yi = !0;
            }
          }
          B = v.callback, B !== null && (l.flags |= 64, w && (l.flags |= 8192), w = r.callbacks, w === null ? r.callbacks = [B] : w.push(B));
        } else
          w = {
            lane: B,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          }, J === null ? (N = J = w, T = F) : J = J.next = w, m |= B;
        if (v = v.next, v === null) {
          if (v = r.shared.pending, v === null)
            break;
          w = v, v = w.next, w.next = null, r.lastBaseUpdate = w, r.shared.pending = null;
        }
      } while (!0);
      J === null && (T = F), r.baseState = T, r.firstBaseUpdate = N, r.lastBaseUpdate = J, s === null && (r.shared.lanes = 0), Cn |= m, l.lanes = m, l.memoizedState = F;
    }
  }
  function $c(l, n) {
    if (typeof l != "function")
      throw Error(j(191, l));
    l.call(n);
  }
  function Ld(l, n) {
    var u = l.callbacks;
    if (u !== null)
      for (l.callbacks = null, l = 0; l < u.length; l++)
        $c(u[l], n);
  }
  var On = O(null), Vl = O(0);
  function Xr(l, n) {
    l = Xu, k(Vl, l), k(On, n), Xu = l | n.baseLanes;
  }
  function yy() {
    k(Vl, Xu), k(On, On.current);
  }
  function Qr() {
    Xu = Vl.current, A(On), A(Vl);
  }
  var ia = O(null), wa = null;
  function vi(l) {
    var n = l.alternate;
    k(tl, tl.current & 1), k(ia, l), wa === null && (n === null || On.current !== null || n.memoizedState !== null) && (wa = l);
  }
  function Lr(l) {
    k(tl, tl.current), k(ia, l), wa === null && (wa = l);
  }
  function Vr(l) {
    l.tag === 22 ? (k(tl, tl.current), k(ia, l), wa === null && (wa = l)) : Mu();
  }
  function Mu() {
    k(tl, tl.current), k(ia, ia.current);
  }
  function ca(l) {
    A(ia), wa === l && (wa = null), A(tl);
  }
  var tl = O(0);
  function kc(l) {
    for (var n = l; n !== null; ) {
      if (n.tag === 13) {
        var u = n.memoizedState;
        if (u !== null && (u = u.dehydrated, u === null || zp(u) || Hn(u)))
          return n;
      } else if (n.tag === 19 && (n.memoizedProps.revealOrder === "forwards" || n.memoizedProps.revealOrder === "backwards" || n.memoizedProps.revealOrder === "unstable_legacy-backwards" || n.memoizedProps.revealOrder === "together")) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === l) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === l) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Kn = 0, Qe = null, Ut = null, fl = null, Zr = !1, bi = !1, cc = !1, lf = 0, af = 0, Wc = null, py = 0;
  function ll() {
    throw Error(j(321));
  }
  function Vd(l, n) {
    if (n === null) return !1;
    for (var u = 0; u < n.length && u < l.length; u++)
      if (!Ha(l[u], n[u])) return !1;
    return !0;
  }
  function Si(l, n, u, c, r, s) {
    return Kn = s, Qe = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, L.H = l === null || l.memoizedState === null ? ig : Hy, cc = !1, s = u(c, r), cc = !1, bi && (s = Jd(
      n,
      u,
      c,
      r
    )), Zd(l), s;
  }
  function Zd(l) {
    L.H = rf;
    var n = Ut !== null && Ut.next !== null;
    if (Kn = 0, fl = Ut = Qe = null, Zr = !1, af = 0, Wc = null, n) throw Error(j(300));
    l === null || yl || (l = l.dependencies, l !== null && ua(l) && (yl = !0));
  }
  function Jd(l, n, u, c) {
    Qe = l;
    var r = 0;
    do {
      if (bi && (Wc = null), af = 0, bi = !1, 25 <= r) throw Error(j(301));
      if (r += 1, fl = Ut = null, l.updateQueue != null) {
        var s = l.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      L.H = xy, s = n(u, c);
    } while (bi);
    return s;
  }
  function lb() {
    var l = L.H, n = l.useState()[0];
    return n = typeof n.then == "function" ? nf(n) : n, l = l.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== l && (Qe.flags |= 1024), n;
  }
  function gy() {
    var l = lf !== 0;
    return lf = 0, l;
  }
  function Kd(l, n, u) {
    n.updateQueue = l.updateQueue, n.flags &= -2053, l.lanes &= ~u;
  }
  function Fc(l) {
    if (Zr) {
      for (l = l.memoizedState; l !== null; ) {
        var n = l.queue;
        n !== null && (n.pending = null), l = l.next;
      }
      Zr = !1;
    }
    Kn = 0, fl = Ut = Qe = null, bi = !1, af = lf = 0, Wc = null;
  }
  function Zl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return fl === null ? Qe.memoizedState = fl = l : fl = fl.next = l, fl;
  }
  function Wt() {
    if (Ut === null) {
      var l = Qe.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = Ut.next;
    var n = fl === null ? Qe.memoizedState : fl.next;
    if (n !== null)
      fl = n, Ut = l;
    else {
      if (l === null)
        throw Qe.alternate === null ? Error(j(467)) : Error(j(310));
      Ut = l, l = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, fl === null ? Qe.memoizedState = fl = l : fl = fl.next = l;
    }
    return fl;
  }
  function Jr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function nf(l) {
    var n = af;
    return af += 1, Wc === null && (Wc = []), l = ry(Wc, l, n), n = Qe, (fl === null ? n.memoizedState : fl.next) === null && (n = n.alternate, L.H = n === null || n.memoizedState === null ? ig : Hy), l;
  }
  function uf(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return nf(l);
      if (l.$$typeof === St) return Te(l);
    }
    throw Error(j(438, String(l)));
  }
  function Kr(l) {
    var n = null, u = Qe.updateQueue;
    if (u !== null && (n = u.memoCache), n == null) {
      var c = Qe.alternate;
      c !== null && (c = c.updateQueue, c !== null && (c = c.memoCache, c != null && (n = {
        data: c.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), u === null && (u = Jr(), Qe.updateQueue = u), u.memoCache = n, u = n.data[n.index], u === void 0)
      for (u = n.data[n.index] = Array(l), c = 0; c < l; c++)
        u[c] = Jt;
    return n.index++, u;
  }
  function Cu(l, n) {
    return typeof n == "function" ? n(l) : n;
  }
  function $r(l) {
    var n = Wt();
    return Ei(n, Ut, l);
  }
  function Ei(l, n, u) {
    var c = l.queue;
    if (c === null) throw Error(j(311));
    c.lastRenderedReducer = u;
    var r = l.baseQueue, s = c.pending;
    if (s !== null) {
      if (r !== null) {
        var m = r.next;
        r.next = s.next, s.next = m;
      }
      n.baseQueue = r = s, c.pending = null;
    }
    if (s = l.baseState, r === null) l.memoizedState = s;
    else {
      n = r.next;
      var v = m = null, T = null, N = n, J = !1;
      do {
        var F = N.lane & -536870913;
        if (F !== N.lane ? (ot & F) === F : (Kn & F) === F) {
          var B = N.revertLane;
          if (B === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), F === ec && (J = !0);
          else if ((Kn & B) === B) {
            N = N.next, B === ec && (J = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, T === null ? (v = T = F, m = s) : T = T.next = F, Qe.lanes |= B, Cn |= B;
          F = N.action, cc && u(s, F), s = N.hasEagerState ? N.eagerState : u(s, F);
        } else
          B = {
            lane: F,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, T === null ? (v = T = B, m = s) : T = T.next = B, Qe.lanes |= F, Cn |= F;
        N = N.next;
      } while (N !== null && N !== n);
      if (T === null ? m = s : T.next = v, !Ha(s, l.memoizedState) && (yl = !0, J && (u = tc, u !== null)))
        throw u;
      l.memoizedState = s, l.baseState = m, l.baseQueue = T, c.lastRenderedState = s;
    }
    return r === null && (c.lanes = 0), [l.memoizedState, c.dispatch];
  }
  function $d(l) {
    var n = Wt(), u = n.queue;
    if (u === null) throw Error(j(311));
    u.lastRenderedReducer = l;
    var c = u.dispatch, r = u.pending, s = n.memoizedState;
    if (r !== null) {
      u.pending = null;
      var m = r = r.next;
      do
        s = l(s, m.action), m = m.next;
      while (m !== r);
      Ha(s, n.memoizedState) || (yl = !0), n.memoizedState = s, n.baseQueue === null && (n.baseState = s), u.lastRenderedState = s;
    }
    return [s, c];
  }
  function vy(l, n, u) {
    var c = Qe, r = Wt(), s = ct;
    if (s) {
      if (u === void 0) throw Error(j(407));
      u = u();
    } else u = n();
    var m = !Ha(
      (Ut || r).memoizedState,
      u
    );
    if (m && (r.memoizedState = u, yl = !0), r = r.queue, Pr(Sy.bind(null, c, r, l), [
      l
    ]), r.getSnapshot !== n || m || fl !== null && fl.memoizedState.tag & 1) {
      if (c.flags |= 2048, Ic(
        9,
        { destroy: void 0 },
        kr.bind(
          null,
          c,
          r,
          u,
          n
        ),
        null
      ), Bt === null) throw Error(j(349));
      s || (Kn & 127) !== 0 || by(c, n, u);
    }
    return u;
  }
  function by(l, n, u) {
    l.flags |= 16384, l = { getSnapshot: n, value: u }, n = Qe.updateQueue, n === null ? (n = Jr(), Qe.updateQueue = n, n.stores = [l]) : (u = n.stores, u === null ? n.stores = [l] : u.push(l));
  }
  function kr(l, n, u, c) {
    n.value = u, n.getSnapshot = c, kd(n) && Wd(l);
  }
  function Sy(l, n, u) {
    return u(function() {
      kd(n) && Wd(l);
    });
  }
  function kd(l) {
    var n = l.getSnapshot;
    l = l.value;
    try {
      var u = n();
      return !Ha(l, u);
    } catch {
      return !0;
    }
  }
  function Wd(l) {
    var n = aa(l, 2);
    n !== null && Ja(n, l, 2);
  }
  function Wr(l) {
    var n = Zl();
    if (typeof l == "function") {
      var u = l;
      if (l = u(), cc) {
        Da(!0);
        try {
          u();
        } finally {
          Da(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = l, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Cu,
      lastRenderedState: l
    }, n;
  }
  function eg(l, n, u, c) {
    return l.baseState = u, Ei(
      l,
      Ut,
      typeof c == "function" ? c : Cu
    );
  }
  function Jl(l, n, u, c, r) {
    if (Ti(l)) throw Error(j(485));
    if (l = n.action, l !== null) {
      var s = {
        payload: r,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          s.listeners.push(m);
        }
      };
      L.T !== null ? u(!0) : s.isTransition = !1, c(s), u = n.pending, u === null ? (s.next = n.pending = s, Ey(n, s)) : (s.next = u.next, n.pending = u.next = s);
    }
  }
  function Ey(l, n) {
    var u = n.action, c = n.payload, r = l.state;
    if (n.isTransition) {
      var s = L.T, m = {};
      L.T = m;
      try {
        var v = u(r, c), T = L.S;
        T !== null && T(m, v), Ty(l, n, v);
      } catch (N) {
        Fd(l, n, N);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), L.T = s;
      }
    } else
      try {
        s = u(r, c), Ty(l, n, s);
      } catch (N) {
        Fd(l, n, N);
      }
  }
  function Ty(l, n, u) {
    u !== null && typeof u == "object" && typeof u.then == "function" ? u.then(
      function(c) {
        Ay(l, n, c);
      },
      function(c) {
        return Fd(l, n, c);
      }
    ) : Ay(l, n, u);
  }
  function Ay(l, n, u) {
    n.status = "fulfilled", n.value = u, cf(n), l.state = u, n = l.pending, n !== null && (u = n.next, u === n ? l.pending = null : (u = u.next, n.next = u, Ey(l, u)));
  }
  function Fd(l, n, u) {
    var c = l.pending;
    if (l.pending = null, c !== null) {
      c = c.next;
      do
        n.status = "rejected", n.reason = u, cf(n), n = n.next;
      while (n !== c);
    }
    l.action = null;
  }
  function cf(l) {
    l = l.listeners;
    for (var n = 0; n < l.length; n++) (0, l[n])();
  }
  function Oy(l, n) {
    return n;
  }
  function Fr(l, n) {
    if (ct) {
      var u = Bt.formState;
      if (u !== null) {
        e: {
          var c = Qe;
          if (ct) {
            if (Qt) {
              t: {
                for (var r = Qt, s = qa; r.nodeType !== 8; ) {
                  if (!s) {
                    r = null;
                    break t;
                  }
                  if (r = Wl(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                s = r.data, r = s === "F!" || s === "F" ? r : null;
              }
              if (r) {
                Qt = Wl(
                  r.nextSibling
                ), c = r.data === "F!";
                break e;
              }
            }
            va(c);
          }
          c = !1;
        }
        c && (n = u[0]);
      }
    }
    return u = Zl(), u.memoizedState = u.baseState = n, c = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Oy,
      lastRenderedState: n
    }, u.queue = c, u = Cy.bind(
      null,
      Qe,
      c
    ), c.dispatch = u, c = Wr(!1), s = eo.bind(
      null,
      Qe,
      !1,
      c.queue
    ), c = Zl(), r = {
      state: n,
      dispatch: null,
      action: l,
      pending: null
    }, c.queue = r, u = Jl.bind(
      null,
      Qe,
      r,
      s,
      u
    ), r.dispatch = u, c.memoizedState = l, [n, u, !1];
  }
  function _y(l) {
    var n = Wt();
    return tg(n, Ut, l);
  }
  function tg(l, n, u) {
    if (n = Ei(
      l,
      n,
      Oy
    )[0], l = $r(Cu)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var c = nf(n);
      } catch (m) {
        throw m === Jn ? lc : m;
      }
    else c = n;
    n = Wt();
    var r = n.queue, s = r.dispatch;
    return u !== n.memoizedState && (Qe.flags |= 2048, Ic(
      9,
      { destroy: void 0 },
      Id.bind(null, r, u),
      null
    )), [c, s, l];
  }
  function Id(l, n) {
    l.action = n;
  }
  function Pd(l) {
    var n = Wt(), u = Ut;
    if (u !== null)
      return tg(n, u, l);
    Wt(), n = n.memoizedState, u = Wt();
    var c = u.queue.dispatch;
    return u.memoizedState = l, [n, c, !1];
  }
  function Ic(l, n, u, c) {
    return l = { tag: l, create: u, deps: c, inst: n, next: null }, n = Qe.updateQueue, n === null && (n = Jr(), Qe.updateQueue = n), u = n.lastEffect, u === null ? n.lastEffect = l.next = l : (c = u.next, u.next = l, l.next = c, n.lastEffect = l), l;
  }
  function zy() {
    return Wt().memoizedState;
  }
  function Ir(l, n, u, c) {
    var r = Zl();
    Qe.flags |= l, r.memoizedState = Ic(
      1 | n,
      { destroy: void 0 },
      u,
      c === void 0 ? null : c
    );
  }
  function of(l, n, u, c) {
    var r = Wt();
    c = c === void 0 ? null : c;
    var s = r.memoizedState.inst;
    Ut !== null && c !== null && Vd(c, Ut.memoizedState.deps) ? r.memoizedState = Ic(n, s, u, c) : (Qe.flags |= l, r.memoizedState = Ic(
      1 | n,
      s,
      u,
      c
    ));
  }
  function eh(l, n) {
    Ir(8390656, 8, l, n);
  }
  function Pr(l, n) {
    of(2048, 8, l, n);
  }
  function lg(l) {
    Qe.flags |= 4;
    var n = Qe.updateQueue;
    if (n === null)
      n = Jr(), Qe.updateQueue = n, n.events = [l];
    else {
      var u = n.events;
      u === null ? n.events = [l] : u.push(l);
    }
  }
  function th(l) {
    var n = Wt().memoizedState;
    return lg({ ref: n, nextImpl: l }), function() {
      if ((pt & 2) !== 0) throw Error(j(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function es(l, n) {
    return of(4, 2, l, n);
  }
  function lh(l, n) {
    return of(4, 4, l, n);
  }
  function Dy(l, n) {
    if (typeof n == "function") {
      l = l();
      var u = n(l);
      return function() {
        typeof u == "function" ? u() : n(null);
      };
    }
    if (n != null)
      return l = l(), n.current = l, function() {
        n.current = null;
      };
  }
  function ah(l, n, u) {
    u = u != null ? u.concat([l]) : null, of(4, 4, Dy.bind(null, n, l), u);
  }
  function nh() {
  }
  function Uu(l, n) {
    var u = Wt();
    n = n === void 0 ? null : n;
    var c = u.memoizedState;
    return n !== null && Vd(n, c[1]) ? c[0] : (u.memoizedState = [l, n], l);
  }
  function uh(l, n) {
    var u = Wt();
    n = n === void 0 ? null : n;
    var c = u.memoizedState;
    if (n !== null && Vd(n, c[1]))
      return c[0];
    if (c = l(), cc) {
      Da(!0);
      try {
        l();
      } finally {
        Da(!1);
      }
    }
    return u.memoizedState = [c, n], c;
  }
  function Ry(l, n, u) {
    return u === void 0 || (Kn & 1073741824) !== 0 && (ot & 261930) === 0 ? l.memoizedState = n : (l.memoizedState = u, l = ip(), Qe.lanes |= l, Cn |= l, u);
  }
  function ih(l, n, u, c) {
    return Ha(u, n) ? u : On.current !== null ? (l = Ry(l, u, c), Ha(l, n) || (yl = !0), l) : (Kn & 42) === 0 || (Kn & 1073741824) !== 0 && (ot & 261930) === 0 ? (yl = !0, l.memoizedState = u) : (l = ip(), Qe.lanes |= l, Cn |= l, n);
  }
  function Hu(l, n, u, c, r) {
    var s = q.p;
    q.p = s !== 0 && 8 > s ? s : 8;
    var m = L.T, v = {};
    L.T = v, eo(l, !1, n, u);
    try {
      var T = r(), N = L.S;
      if (N !== null && N(v, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var J = Gd(
          T,
          c
        );
        Pc(
          l,
          n,
          J,
          Oa(l)
        );
      } else
        Pc(
          l,
          n,
          c,
          Oa(l)
        );
    } catch (F) {
      Pc(
        l,
        n,
        { then: function() {
        }, status: "rejected", reason: F },
        Oa()
      );
    } finally {
      q.p = s, m !== null && v.types !== null && (m.types = v.types), L.T = m;
    }
  }
  function My() {
  }
  function ch(l, n, u, c) {
    if (l.tag !== 5) throw Error(j(476));
    var r = ts(l).queue;
    Hu(
      l,
      r,
      n,
      ee,
      u === null ? My : function() {
        return ff(l), u(c);
      }
    );
  }
  function ts(l) {
    var n = l.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cu,
        lastRenderedState: ee
      },
      next: null
    };
    var u = {};
    return n.next = {
      memoizedState: u,
      baseState: u,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Cu,
        lastRenderedState: u
      },
      next: null
    }, l.memoizedState = n, l = l.alternate, l !== null && (l.memoizedState = n), n;
  }
  function ff(l) {
    var n = ts(l);
    n.next === null && (n = l.alternate.memoizedState), Pc(
      l,
      n.next.queue,
      {},
      Oa()
    );
  }
  function Ht() {
    return Te(dl);
  }
  function ag() {
    return Wt().memoizedState;
  }
  function ng() {
    return Wt().memoizedState;
  }
  function ug(l) {
    for (var n = l.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var u = Oa();
          l = pi(u);
          var c = gi(n, l, u);
          c !== null && (Ja(c, n, u), Ru(c, n, u)), n = { cache: Yd() }, l.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function xu(l, n, u) {
    var c = Oa();
    u = {
      lane: c,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ti(l) ? Uy(n, u) : (u = Tn(l, n, u, c), u !== null && (Ja(u, l, c), oh(u, n, c)));
  }
  function Cy(l, n, u) {
    var c = Oa();
    Pc(l, n, u, c);
  }
  function Pc(l, n, u, c) {
    var r = {
      lane: c,
      revertLane: 0,
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ti(l)) Uy(n, r);
    else {
      var s = l.alternate;
      if (l.lanes === 0 && (s === null || s.lanes === 0) && (s = n.lastRenderedReducer, s !== null))
        try {
          var m = n.lastRenderedState, v = s(m, u);
          if (r.hasEagerState = !0, r.eagerState = v, Ha(v, m))
            return ln(l, n, r, 0), Bt === null && tn(), !1;
        } catch {
        } finally {
        }
      if (u = Tn(l, n, r, c), u !== null)
        return Ja(u, l, c), oh(u, n, c), !0;
    }
    return !1;
  }
  function eo(l, n, u, c) {
    if (c = {
      lane: 2,
      revertLane: so(),
      gesture: null,
      action: c,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ti(l)) {
      if (n) throw Error(j(479));
    } else
      n = Tn(
        l,
        u,
        c,
        2
      ), n !== null && Ja(n, l, 2);
  }
  function Ti(l) {
    var n = l.alternate;
    return l === Qe || n !== null && n === Qe;
  }
  function Uy(l, n) {
    bi = Zr = !0;
    var u = l.pending;
    u === null ? n.next = n : (n.next = u.next, u.next = n), l.pending = n;
  }
  function oh(l, n, u) {
    if ((u & 4194048) !== 0) {
      var c = n.lanes;
      c &= l.pendingLanes, u |= c, n.lanes = u, ir(l, u);
    }
  }
  var rf = {
    readContext: Te,
    use: uf,
    useCallback: ll,
    useContext: ll,
    useEffect: ll,
    useImperativeHandle: ll,
    useLayoutEffect: ll,
    useInsertionEffect: ll,
    useMemo: ll,
    useReducer: ll,
    useRef: ll,
    useState: ll,
    useDebugValue: ll,
    useDeferredValue: ll,
    useTransition: ll,
    useSyncExternalStore: ll,
    useId: ll,
    useHostTransitionStatus: ll,
    useFormState: ll,
    useActionState: ll,
    useOptimistic: ll,
    useMemoCache: ll,
    useCacheRefresh: ll
  };
  rf.useEffectEvent = ll;
  var ig = {
    readContext: Te,
    use: uf,
    useCallback: function(l, n) {
      return Zl().memoizedState = [
        l,
        n === void 0 ? null : n
      ], l;
    },
    useContext: Te,
    useEffect: eh,
    useImperativeHandle: function(l, n, u) {
      u = u != null ? u.concat([l]) : null, Ir(
        4194308,
        4,
        Dy.bind(null, n, l),
        u
      );
    },
    useLayoutEffect: function(l, n) {
      return Ir(4194308, 4, l, n);
    },
    useInsertionEffect: function(l, n) {
      Ir(4, 2, l, n);
    },
    useMemo: function(l, n) {
      var u = Zl();
      n = n === void 0 ? null : n;
      var c = l();
      if (cc) {
        Da(!0);
        try {
          l();
        } finally {
          Da(!1);
        }
      }
      return u.memoizedState = [c, n], c;
    },
    useReducer: function(l, n, u) {
      var c = Zl();
      if (u !== void 0) {
        var r = u(n);
        if (cc) {
          Da(!0);
          try {
            u(n);
          } finally {
            Da(!1);
          }
        }
      } else r = n;
      return c.memoizedState = c.baseState = r, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: r
      }, c.queue = l, l = l.dispatch = xu.bind(
        null,
        Qe,
        l
      ), [c.memoizedState, l];
    },
    useRef: function(l) {
      var n = Zl();
      return l = { current: l }, n.memoizedState = l;
    },
    useState: function(l) {
      l = Wr(l);
      var n = l.queue, u = Cy.bind(null, Qe, n);
      return n.dispatch = u, [l.memoizedState, u];
    },
    useDebugValue: nh,
    useDeferredValue: function(l, n) {
      var u = Zl();
      return Ry(u, l, n);
    },
    useTransition: function() {
      var l = Wr(!1);
      return l = Hu.bind(
        null,
        Qe,
        l.queue,
        !0,
        !1
      ), Zl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, n, u) {
      var c = Qe, r = Zl();
      if (ct) {
        if (u === void 0)
          throw Error(j(407));
        u = u();
      } else {
        if (u = n(), Bt === null)
          throw Error(j(349));
        (ot & 127) !== 0 || by(c, n, u);
      }
      r.memoizedState = u;
      var s = { value: u, getSnapshot: n };
      return r.queue = s, eh(Sy.bind(null, c, s, l), [
        l
      ]), c.flags |= 2048, Ic(
        9,
        { destroy: void 0 },
        kr.bind(
          null,
          c,
          s,
          u,
          n
        ),
        null
      ), u;
    },
    useId: function() {
      var l = Zl(), n = Bt.identifierPrefix;
      if (ct) {
        var u = Ba, c = cn;
        u = (c & ~(1 << 32 - Cl(c) - 1)).toString(32) + u, n = "_" + n + "R_" + u, u = lf++, 0 < u && (n += "H" + u.toString(32)), n += "_";
      } else
        u = py++, n = "_" + n + "r_" + u.toString(32) + "_";
      return l.memoizedState = n;
    },
    useHostTransitionStatus: Ht,
    useFormState: Fr,
    useActionState: Fr,
    useOptimistic: function(l) {
      var n = Zl();
      n.memoizedState = n.baseState = l;
      var u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = u, n = eo.bind(
        null,
        Qe,
        !0,
        u
      ), u.dispatch = n, [l, n];
    },
    useMemoCache: Kr,
    useCacheRefresh: function() {
      return Zl().memoizedState = ug.bind(
        null,
        Qe
      );
    },
    useEffectEvent: function(l) {
      var n = Zl(), u = { impl: l };
      return n.memoizedState = u, function() {
        if ((pt & 2) !== 0)
          throw Error(j(440));
        return u.impl.apply(void 0, arguments);
      };
    }
  }, Hy = {
    readContext: Te,
    use: uf,
    useCallback: Uu,
    useContext: Te,
    useEffect: Pr,
    useImperativeHandle: ah,
    useInsertionEffect: es,
    useLayoutEffect: lh,
    useMemo: uh,
    useReducer: $r,
    useRef: zy,
    useState: function() {
      return $r(Cu);
    },
    useDebugValue: nh,
    useDeferredValue: function(l, n) {
      var u = Wt();
      return ih(
        u,
        Ut.memoizedState,
        l,
        n
      );
    },
    useTransition: function() {
      var l = $r(Cu)[0], n = Wt().memoizedState;
      return [
        typeof l == "boolean" ? l : nf(l),
        n
      ];
    },
    useSyncExternalStore: vy,
    useId: ag,
    useHostTransitionStatus: Ht,
    useFormState: _y,
    useActionState: _y,
    useOptimistic: function(l, n) {
      var u = Wt();
      return eg(u, Ut, l, n);
    },
    useMemoCache: Kr,
    useCacheRefresh: ng
  };
  Hy.useEffectEvent = th;
  var xy = {
    readContext: Te,
    use: uf,
    useCallback: Uu,
    useContext: Te,
    useEffect: Pr,
    useImperativeHandle: ah,
    useInsertionEffect: es,
    useLayoutEffect: lh,
    useMemo: uh,
    useReducer: $d,
    useRef: zy,
    useState: function() {
      return $d(Cu);
    },
    useDebugValue: nh,
    useDeferredValue: function(l, n) {
      var u = Wt();
      return Ut === null ? Ry(u, l, n) : ih(
        u,
        Ut.memoizedState,
        l,
        n
      );
    },
    useTransition: function() {
      var l = $d(Cu)[0], n = Wt().memoizedState;
      return [
        typeof l == "boolean" ? l : nf(l),
        n
      ];
    },
    useSyncExternalStore: vy,
    useId: ag,
    useHostTransitionStatus: Ht,
    useFormState: Pd,
    useActionState: Pd,
    useOptimistic: function(l, n) {
      var u = Wt();
      return Ut !== null ? eg(u, Ut, l, n) : (u.baseState = l, [l, u.queue.dispatch]);
    },
    useMemoCache: Kr,
    useCacheRefresh: ng
  };
  xy.useEffectEvent = th;
  function Ny(l, n, u, c) {
    n = l.memoizedState, u = u(c, n), u = u == null ? n : me({}, n, u), l.memoizedState = u, l.lanes === 0 && (l.updateQueue.baseState = u);
  }
  var to = {
    enqueueSetState: function(l, n, u) {
      l = l._reactInternals;
      var c = Oa(), r = pi(c);
      r.payload = n, u != null && (r.callback = u), n = gi(l, r, c), n !== null && (Ja(n, l, c), Ru(n, l, c));
    },
    enqueueReplaceState: function(l, n, u) {
      l = l._reactInternals;
      var c = Oa(), r = pi(c);
      r.tag = 1, r.payload = n, u != null && (r.callback = u), n = gi(l, r, c), n !== null && (Ja(n, l, c), Ru(n, l, c));
    },
    enqueueForceUpdate: function(l, n) {
      l = l._reactInternals;
      var u = Oa(), c = pi(u);
      c.tag = 2, n != null && (c.callback = n), n = gi(l, c, u), n !== null && (Ja(n, l, u), Ru(n, l, u));
    }
  };
  function $n(l, n, u, c, r, s, m) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(c, s, m) : n.prototype && n.prototype.isPureReactComponent ? !$i(u, c) || !$i(r, s) : !0;
  }
  function jy(l, n, u, c) {
    l = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(u, c), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(u, c), n.state !== l && to.enqueueReplaceState(n, n.state, null);
  }
  function lo(l, n) {
    var u = n;
    if ("ref" in n) {
      u = {};
      for (var c in n)
        c !== "ref" && (u[c] = n[c]);
    }
    if (l = l.defaultProps) {
      u === n && (u = me({}, u));
      for (var r in l)
        u[r] === void 0 && (u[r] = l[r]);
    }
    return u;
  }
  function By(l) {
    Ii(l);
  }
  function fh(l) {
    console.error(l);
  }
  function qy(l) {
    Ii(l);
  }
  function sf(l, n) {
    try {
      var u = l.onUncaughtError;
      u(n.value, { componentStack: n.stack });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function rh(l, n, u) {
    try {
      var c = l.onCaughtError;
      c(u.value, {
        componentStack: u.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function df(l, n, u) {
    return u = pi(u), u.tag = 3, u.payload = { element: null }, u.callback = function() {
      sf(l, n);
    }, u;
  }
  function cg(l) {
    return l = pi(l), l.tag = 3, l;
  }
  function Yy(l, n, u, c) {
    var r = u.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = c.value;
      l.payload = function() {
        return r(s);
      }, l.callback = function() {
        rh(n, u, c);
      };
    }
    var m = u.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (l.callback = function() {
      rh(n, u, c), typeof r != "function" && (Lu === null ? Lu = /* @__PURE__ */ new Set([this]) : Lu.add(this));
      var v = c.stack;
      this.componentDidCatch(c.value, {
        componentStack: v !== null ? v : ""
      });
    });
  }
  function og(l, n, u, c, r) {
    if (u.flags |= 32768, c !== null && typeof c == "object" && typeof c.then == "function") {
      if (n = u.alternate, n !== null && on(
        n,
        u,
        r,
        !0
      ), u = ia.current, u !== null) {
        switch (u.tag) {
          case 31:
          case 13:
            return wa === null ? Th() : u.alternate === null && Ft === 0 && (Ft = 3), u.flags &= -257, u.flags |= 65536, u.lanes = r, c === Io ? u.flags |= 16384 : (n = u.updateQueue, n === null ? u.updateQueue = /* @__PURE__ */ new Set([c]) : n.add(c), _h(l, c, r)), !1;
          case 22:
            return u.flags |= 65536, c === Io ? u.flags |= 16384 : (n = u.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([c])
            }, u.updateQueue = n) : (u = n.retryQueue, u === null ? n.retryQueue = /* @__PURE__ */ new Set([c]) : u.add(c)), _h(l, c, r)), !1;
        }
        throw Error(j(435, u.tag));
      }
      return _h(l, c, r), Th(), !1;
    }
    if (ct)
      return n = ia.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = r, c !== Ou && (l = Error(j(422), { cause: c }), Hr(nn(l, u)))) : (c !== Ou && (n = Error(j(423), {
        cause: c
      }), Hr(
        nn(n, u)
      )), l = l.current.alternate, l.flags |= 65536, r &= -r, l.lanes |= r, c = nn(c, u), r = df(
        l.stateNode,
        c,
        r
      ), tf(l, r), Ft !== 4 && (Ft = 2)), !1;
    var s = Error(j(520), { cause: c });
    if (s = nn(s, u), rl === null ? rl = [s] : rl.push(s), Ft !== 4 && (Ft = 2), n === null) return !0;
    c = nn(c, u), u = n;
    do {
      switch (u.tag) {
        case 3:
          return u.flags |= 65536, l = r & -r, u.lanes |= l, l = df(u.stateNode, c, l), tf(u, l), !1;
        case 1:
          if (n = u.type, s = u.stateNode, (u.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Lu === null || !Lu.has(s))))
            return u.flags |= 65536, r &= -r, u.lanes |= r, r = cg(r), Yy(
              r,
              l,
              u,
              c
            ), tf(u, r), !1;
      }
      u = u.return;
    } while (u !== null);
    return !1;
  }
  var Gy = Error(j(461)), yl = !1;
  function Hl(l, n, u, c) {
    n.child = l === null ? my(n, null, u, c) : Kc(
      n,
      l.child,
      u,
      c
    );
  }
  function Nu(l, n, u, c, r) {
    u = u.render;
    var s = n.ref;
    if ("ref" in c) {
      var m = {};
      for (var v in c)
        v !== "ref" && (m[v] = c[v]);
    } else m = c;
    return Du(n), c = Si(
      l,
      n,
      u,
      m,
      s,
      r
    ), v = gy(), l !== null && !yl ? (Kd(l, n, r), ju(l, n, r)) : (ct && v && xd(n), n.flags |= 1, Hl(l, n, c, r), n.child);
  }
  function wy(l, n, u, c, r) {
    if (l === null) {
      var s = u.type;
      return typeof s == "function" && !An(s) && s.defaultProps === void 0 && u.compare === null ? (n.tag = 15, n.type = s, Xy(
        l,
        n,
        s,
        c,
        r
      )) : (l = zr(
        u.type,
        null,
        c,
        n,
        n.mode,
        r
      ), l.ref = n.ref, l.return = n, n.child = l);
    }
    if (s = l.child, !ao(l, r)) {
      var m = s.memoizedProps;
      if (u = u.compare, u = u !== null ? u : $i, u(m, c) && l.ref === n.ref)
        return ju(l, n, r);
    }
    return n.flags |= 1, l = an(s, c), l.ref = n.ref, l.return = n, n.child = l;
  }
  function Xy(l, n, u, c, r) {
    if (l !== null) {
      var s = l.memoizedProps;
      if ($i(s, c) && l.ref === n.ref)
        if (yl = !1, n.pendingProps = c = s, ao(l, r))
          (l.flags & 131072) !== 0 && (yl = !0);
        else
          return n.lanes = l.lanes, ju(l, n, r);
    }
    return _n(
      l,
      n,
      u,
      c,
      r
    );
  }
  function Qy(l, n, u, c) {
    var r = c.children, s = l !== null ? l.memoizedState : null;
    if (l === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), c.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | u : u, l !== null) {
          for (c = n.child = l.child, r = 0; c !== null; )
            r = r | c.lanes | c.childLanes, c = c.sibling;
          c = r & ~s;
        } else c = 0, n.child = null;
        return as(
          l,
          n,
          s,
          u,
          c
        );
      }
      if ((u & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && Ga(
          n,
          s !== null ? s.cachePool : null
        ), s !== null ? Xr(n, s) : yy(), Vr(n);
      else
        return c = n.lanes = 536870912, as(
          l,
          n,
          s !== null ? s.baseLanes | u : u,
          u,
          c
        );
    } else
      s !== null ? (Ga(n, s.cachePool), Xr(n, s), Mu(), n.memoizedState = null) : (l !== null && Ga(n, null), yy(), Mu());
    return Hl(l, n, r, u), n.child;
  }
  function ls(l, n) {
    return l !== null && l.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function as(l, n, u, c, r) {
    var s = mi();
    return s = s === null ? null : { parent: ol._currentValue, pool: s }, n.memoizedState = {
      baseLanes: u,
      cachePool: s
    }, l !== null && Ga(n, null), yy(), Vr(n), l !== null && on(l, n, c, !0), n.childLanes = r, null;
  }
  function Kl(l, n) {
    return n = Ai(
      { mode: n.mode, children: n.children },
      l.mode
    ), n.ref = l.ref, l.child = n, n.return = l, n;
  }
  function Ly(l, n, u) {
    return Kc(n, l.child, null, u), l = Kl(n, n.pendingProps), l.flags |= 2, ca(n), n.memoizedState = null, l;
  }
  function Xa(l, n, u) {
    var c = n.pendingProps, r = (n.flags & 128) !== 0;
    if (n.flags &= -129, l === null) {
      if (ct) {
        if (c.mode === "hidden")
          return l = Kl(n, c), n.lanes = 536870912, ls(null, l);
        if (Lr(n), (l = Qt) ? (l = Je(
          l,
          qa
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (n.memoizedState = {
          dehydrated: l,
          treeContext: Ln !== null ? { id: cn, overflow: Ba } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Rr(l), u.return = n, n.child = u, Sl = n, Qt = null)) : l = null, l === null) throw va(n);
        return n.lanes = 536870912, null;
      }
      return Kl(n, c);
    }
    var s = l.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Lr(n), r)
        if (n.flags & 256)
          n.flags &= -257, n = Ly(
            l,
            n,
            u
          );
        else if (n.memoizedState !== null)
          n.child = l.child, n.flags |= 128, n = null;
        else throw Error(j(558));
      else if (yl || on(l, n, u, !1), r = (u & l.childLanes) !== 0, yl || r) {
        if (c = Bt, c !== null && (m = ou(c, u), m !== 0 && m !== s.retryLane))
          throw s.retryLane = m, aa(l, m), Ja(c, l, m), Gy;
        Th(), n = Ly(
          l,
          n,
          u
        );
      } else
        l = s.treeContext, Qt = Wl(m.nextSibling), Sl = n, ct = !0, Au = null, qa = !1, l !== null && oy(n, l), n = Kl(n, c), n.flags |= 4096;
      return n;
    }
    return l = an(l.child, {
      mode: c.mode,
      children: c.children
    }), l.ref = n.ref, n.child = l, l.return = n, l;
  }
  function ns(l, n) {
    var u = n.ref;
    if (u === null)
      l !== null && l.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof u != "function" && typeof u != "object")
        throw Error(j(284));
      (l === null || l.ref !== u) && (n.flags |= 4194816);
    }
  }
  function _n(l, n, u, c, r) {
    return Du(n), u = Si(
      l,
      n,
      u,
      c,
      void 0,
      r
    ), c = gy(), l !== null && !yl ? (Kd(l, n, r), ju(l, n, r)) : (ct && c && xd(n), n.flags |= 1, Hl(l, n, u, r), n.child);
  }
  function Vy(l, n, u, c, r, s) {
    return Du(n), n.updateQueue = null, u = Jd(
      n,
      c,
      u,
      r
    ), Zd(l), c = gy(), l !== null && !yl ? (Kd(l, n, s), ju(l, n, s)) : (ct && c && xd(n), n.flags |= 1, Hl(l, n, u, s), n.child);
  }
  function oc(l, n, u, c, r) {
    if (Du(n), n.stateNode === null) {
      var s = Xc, m = u.contextType;
      typeof m == "object" && m !== null && (s = Te(m)), s = new u(c, s), n.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = to, n.stateNode = s, s._reactInternals = n, s = n.stateNode, s.props = c, s.state = n.memoizedState, s.refs = {}, Xd(n), m = u.contextType, s.context = typeof m == "object" && m !== null ? Te(m) : Xc, s.state = n.memoizedState, m = u.getDerivedStateFromProps, typeof m == "function" && (Ny(
        n,
        u,
        m,
        c
      ), s.state = n.memoizedState), typeof u.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && to.enqueueReplaceState(s, s.state, null), ic(n, c, s, r), wr(), s.state = n.memoizedState), typeof s.componentDidMount == "function" && (n.flags |= 4194308), c = !0;
    } else if (l === null) {
      s = n.stateNode;
      var v = n.memoizedProps, T = lo(u, v);
      s.props = T;
      var N = s.context, J = u.contextType;
      m = Xc, typeof J == "object" && J !== null && (m = Te(J));
      var F = u.getDerivedStateFromProps;
      J = typeof F == "function" || typeof s.getSnapshotBeforeUpdate == "function", v = n.pendingProps !== v, J || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (v || N !== m) && jy(
        n,
        s,
        c,
        m
      ), yi = !1;
      var B = n.memoizedState;
      s.state = B, ic(n, c, s, r), wr(), N = n.memoizedState, v || B !== N || yi ? (typeof F == "function" && (Ny(
        n,
        u,
        F,
        c
      ), N = n.memoizedState), (T = yi || $n(
        n,
        u,
        T,
        c,
        B,
        N,
        m
      )) ? (J || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = c, n.memoizedState = N), s.props = c, s.state = N, s.context = m, c = T) : (typeof s.componentDidMount == "function" && (n.flags |= 4194308), c = !1);
    } else {
      s = n.stateNode, Gr(l, n), m = n.memoizedProps, J = lo(u, m), s.props = J, F = n.pendingProps, B = s.context, N = u.contextType, T = Xc, typeof N == "object" && N !== null && (T = Te(N)), v = u.getDerivedStateFromProps, (N = typeof v == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== F || B !== T) && jy(
        n,
        s,
        c,
        T
      ), yi = !1, B = n.memoizedState, s.state = B, ic(n, c, s, r), wr();
      var w = n.memoizedState;
      m !== F || B !== w || yi || l !== null && l.dependencies !== null && ua(l.dependencies) ? (typeof v == "function" && (Ny(
        n,
        u,
        v,
        c
      ), w = n.memoizedState), (J = yi || $n(
        n,
        u,
        J,
        c,
        B,
        w,
        T
      ) || l !== null && l.dependencies !== null && ua(l.dependencies)) ? (N || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(c, w, T), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        c,
        w,
        T
      )), typeof s.componentDidUpdate == "function" && (n.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === l.memoizedProps && B === l.memoizedState || (n.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === l.memoizedProps && B === l.memoizedState || (n.flags |= 1024), n.memoizedProps = c, n.memoizedState = w), s.props = c, s.state = w, s.context = T, c = J) : (typeof s.componentDidUpdate != "function" || m === l.memoizedProps && B === l.memoizedState || (n.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === l.memoizedProps && B === l.memoizedState || (n.flags |= 1024), c = !1);
    }
    return s = c, ns(l, n), c = (n.flags & 128) !== 0, s || c ? (s = n.stateNode, u = c && typeof u.getDerivedStateFromError != "function" ? null : s.render(), n.flags |= 1, l !== null && c ? (n.child = Kc(
      n,
      l.child,
      null,
      r
    ), n.child = Kc(
      n,
      null,
      u,
      r
    )) : Hl(l, n, u, r), n.memoizedState = s.state, l = n.child) : l = ju(
      l,
      n,
      r
    ), l;
  }
  function Zy(l, n, u, c) {
    return Vn(), n.flags |= 256, Hl(l, n, u, c), n.child;
  }
  var zn = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function us(l) {
    return { baseLanes: l, cachePool: wd() };
  }
  function is(l, n, u) {
    return l = l !== null ? l.childLanes & ~u : 0, n && (l |= La), l;
  }
  function Dn(l, n, u) {
    var c = n.pendingProps, r = !1, s = (n.flags & 128) !== 0, m;
    if ((m = s) || (m = l !== null && l.memoizedState === null ? !1 : (tl.current & 2) !== 0), m && (r = !0, n.flags &= -129), m = (n.flags & 32) !== 0, n.flags &= -33, l === null) {
      if (ct) {
        if (r ? vi(n) : Mu(), (l = Qt) ? (l = Je(
          l,
          qa
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (n.memoizedState = {
          dehydrated: l,
          treeContext: Ln !== null ? { id: cn, overflow: Ba } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, u = Rr(l), u.return = n, n.child = u, Sl = n, Qt = null)) : l = null, l === null) throw va(n);
        return Hn(l) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      var v = c.children;
      return c = c.fallback, r ? (Mu(), r = n.mode, v = Ai(
        { mode: "hidden", children: v },
        r
      ), c = Qc(
        c,
        r,
        u,
        null
      ), v.return = n, c.return = n, v.sibling = c, n.child = v, c = n.child, c.memoizedState = us(u), c.childLanes = is(
        l,
        m,
        u
      ), n.memoizedState = zn, ls(null, c)) : (vi(n), sh(n, v));
    }
    var T = l.memoizedState;
    if (T !== null && (v = T.dehydrated, v !== null)) {
      if (s)
        n.flags & 256 ? (vi(n), n.flags &= -257, n = dh(
          l,
          n,
          u
        )) : n.memoizedState !== null ? (Mu(), n.child = l.child, n.flags |= 128, n = null) : (Mu(), v = c.fallback, r = n.mode, c = Ai(
          { mode: "visible", children: c.children },
          r
        ), v = Qc(
          v,
          r,
          u,
          null
        ), v.flags |= 2, c.return = n, v.return = n, c.sibling = v, n.child = c, Kc(
          n,
          l.child,
          null,
          u
        ), c = n.child, c.memoizedState = us(u), c.childLanes = is(
          l,
          m,
          u
        ), n.memoizedState = zn, n = ls(null, c));
      else if (vi(n), Hn(v)) {
        if (m = v.nextSibling && v.nextSibling.dataset, m) var N = m.dgst;
        m = N, c = Error(j(419)), c.stack = "", c.digest = m, Hr({ value: c, source: null, stack: null }), n = dh(
          l,
          n,
          u
        );
      } else if (yl || on(l, n, u, !1), m = (u & l.childLanes) !== 0, yl || m) {
        if (m = Bt, m !== null && (c = ou(m, u), c !== 0 && c !== T.retryLane))
          throw T.retryLane = c, aa(l, c), Ja(m, l, c), Gy;
        zp(v) || Th(), n = dh(
          l,
          n,
          u
        );
      } else
        zp(v) ? (n.flags |= 192, n.child = l.child, n = null) : (l = T.treeContext, Qt = Wl(
          v.nextSibling
        ), Sl = n, ct = !0, Au = null, qa = !1, l !== null && oy(n, l), n = sh(
          n,
          c.children
        ), n.flags |= 4096);
      return n;
    }
    return r ? (Mu(), v = c.fallback, r = n.mode, T = l.child, N = T.sibling, c = an(T, {
      mode: "hidden",
      children: c.children
    }), c.subtreeFlags = T.subtreeFlags & 65011712, N !== null ? v = an(
      N,
      v
    ) : (v = Qc(
      v,
      r,
      u,
      null
    ), v.flags |= 2), v.return = n, c.return = n, c.sibling = v, n.child = c, ls(null, c), c = n.child, v = l.child.memoizedState, v === null ? v = us(u) : (r = v.cachePool, r !== null ? (T = ol._currentValue, r = r.parent !== T ? { parent: T, pool: T } : r) : r = wd(), v = {
      baseLanes: v.baseLanes | u,
      cachePool: r
    }), c.memoizedState = v, c.childLanes = is(
      l,
      m,
      u
    ), n.memoizedState = zn, ls(l.child, c)) : (vi(n), u = l.child, l = u.sibling, u = an(u, {
      mode: "visible",
      children: c.children
    }), u.return = n, u.sibling = null, l !== null && (m = n.deletions, m === null ? (n.deletions = [l], n.flags |= 16) : m.push(l)), n.child = u, n.memoizedState = null, u);
  }
  function sh(l, n) {
    return n = Ai(
      { mode: "visible", children: n },
      l.mode
    ), n.return = l, l.child = n;
  }
  function Ai(l, n) {
    return l = Na(22, l, null, n), l.lanes = 0, l;
  }
  function dh(l, n, u) {
    return Kc(n, l.child, null, u), l = sh(
      n,
      n.pendingProps.children
    ), l.flags |= 2, n.memoizedState = null, l;
  }
  function hf(l, n, u) {
    l.lanes |= n;
    var c = l.alternate;
    c !== null && (c.lanes |= n), xr(l.return, n, u);
  }
  function fc(l, n, u, c, r, s) {
    var m = l.memoizedState;
    m === null ? l.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: c,
      tail: u,
      tailMode: r,
      treeForkCount: s
    } : (m.isBackwards = n, m.rendering = null, m.renderingStartTime = 0, m.last = c, m.tail = u, m.tailMode = r, m.treeForkCount = s);
  }
  function Jy(l, n, u) {
    var c = n.pendingProps, r = c.revealOrder, s = c.tail;
    c = c.children;
    var m = tl.current, v = (m & 2) !== 0;
    if (v ? (m = m & 1 | 2, n.flags |= 128) : m &= 1, k(tl, m), Hl(l, n, c, u), c = ct ? $o : 0, !v && l !== null && (l.flags & 128) !== 0)
      e: for (l = n.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && hf(l, u, n);
        else if (l.tag === 19)
          hf(l, u, n);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === n) break e;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === n)
            break e;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (r) {
      case "forwards":
        for (u = n.child, r = null; u !== null; )
          l = u.alternate, l !== null && kc(l) === null && (r = u), u = u.sibling;
        u = r, u === null ? (r = n.child, n.child = null) : (r = u.sibling, u.sibling = null), fc(
          n,
          !1,
          r,
          u,
          s,
          c
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (u = null, r = n.child, n.child = null; r !== null; ) {
          if (l = r.alternate, l !== null && kc(l) === null) {
            n.child = r;
            break;
          }
          l = r.sibling, r.sibling = u, u = r, r = l;
        }
        fc(
          n,
          !0,
          u,
          null,
          s,
          c
        );
        break;
      case "together":
        fc(
          n,
          !1,
          null,
          null,
          void 0,
          c
        );
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function ju(l, n, u) {
    if (l !== null && (n.dependencies = l.dependencies), Cn |= n.lanes, (u & n.childLanes) === 0)
      if (l !== null) {
        if (on(
          l,
          n,
          u,
          !1
        ), (u & n.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && n.child !== l.child)
      throw Error(j(153));
    if (n.child !== null) {
      for (l = n.child, u = an(l, l.pendingProps), n.child = u, u.return = n; l.sibling !== null; )
        l = l.sibling, u = u.sibling = an(l, l.pendingProps), u.return = n;
      u.sibling = null;
    }
    return n.child;
  }
  function ao(l, n) {
    return (l.lanes & n) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && ua(l)));
  }
  function fg(l, n, u) {
    switch (n.tag) {
      case 3:
        Pe(n, n.stateNode.containerInfo), zu(n, ol, l.memoizedState.cache), Vn();
        break;
      case 27:
      case 5:
        la(n);
        break;
      case 4:
        Pe(n, n.stateNode.containerInfo);
        break;
      case 10:
        zu(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, Lr(n), null;
        break;
      case 13:
        var c = n.memoizedState;
        if (c !== null)
          return c.dehydrated !== null ? (vi(n), n.flags |= 128, null) : (u & n.child.childLanes) !== 0 ? Dn(l, n, u) : (vi(n), l = ju(
            l,
            n,
            u
          ), l !== null ? l.sibling : null);
        vi(n);
        break;
      case 19:
        var r = (l.flags & 128) !== 0;
        if (c = (u & n.childLanes) !== 0, c || (on(
          l,
          n,
          u,
          !1
        ), c = (u & n.childLanes) !== 0), r) {
          if (c)
            return Jy(
              l,
              n,
              u
            );
          n.flags |= 128;
        }
        if (r = n.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), k(tl, tl.current), c) break;
        return null;
      case 22:
        return n.lanes = 0, Qy(
          l,
          n,
          u,
          n.pendingProps
        );
      case 24:
        zu(n, ol, l.memoizedState.cache);
    }
    return ju(l, n, u);
  }
  function cs(l, n, u) {
    if (l !== null)
      if (l.memoizedProps !== n.pendingProps)
        yl = !0;
      else {
        if (!ao(l, u) && (n.flags & 128) === 0)
          return yl = !1, fg(
            l,
            n,
            u
          );
        yl = (l.flags & 131072) !== 0;
      }
    else
      yl = !1, ct && (n.flags & 1048576) !== 0 && Cr(n, $o, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var c = n.pendingProps;
          if (l = ac(n.elementType), n.type = l, typeof l == "function")
            An(l) ? (c = lo(l, c), n.tag = 1, n = oc(
              null,
              n,
              l,
              c,
              u
            )) : (n.tag = 0, n = _n(
              null,
              n,
              l,
              c,
              u
            ));
          else {
            if (l != null) {
              var r = l.$$typeof;
              if (r === Ie) {
                n.tag = 11, n = Nu(
                  null,
                  n,
                  l,
                  c,
                  u
                );
                break e;
              } else if (r === Be) {
                n.tag = 14, n = wy(
                  null,
                  n,
                  l,
                  c,
                  u
                );
                break e;
              }
            }
            throw n = Ne(l) || l, Error(j(306, n, ""));
          }
        }
        return n;
      case 0:
        return _n(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 1:
        return c = n.type, r = lo(
          c,
          n.pendingProps
        ), oc(
          l,
          n,
          c,
          r,
          u
        );
      case 3:
        e: {
          if (Pe(
            n,
            n.stateNode.containerInfo
          ), l === null) throw Error(j(387));
          c = n.pendingProps;
          var s = n.memoizedState;
          r = s.element, Gr(l, n), ic(n, c, null, u);
          var m = n.memoizedState;
          if (c = m.cache, zu(n, ol, c), c !== s.cache && Bd(
            n,
            [ol],
            u,
            !0
          ), wr(), c = m.element, s.isDehydrated)
            if (s = {
              element: c,
              isDehydrated: !1,
              cache: m.cache
            }, n.updateQueue.baseState = s, n.memoizedState = s, n.flags & 256) {
              n = Zy(
                l,
                n,
                c,
                u
              );
              break e;
            } else if (c !== r) {
              r = nn(
                Error(j(424)),
                n
              ), Hr(r), n = Zy(
                l,
                n,
                c,
                u
              );
              break e;
            } else {
              switch (l = n.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (Qt = Wl(l.firstChild), Sl = n, ct = !0, Au = null, qa = !0, u = my(
                n,
                null,
                c,
                u
              ), n.child = u; u; )
                u.flags = u.flags & -3 | 4096, u = u.sibling;
            }
          else {
            if (Vn(), c === r) {
              n = ju(
                l,
                n,
                u
              );
              break e;
            }
            Hl(l, n, c, u);
          }
          n = n.child;
        }
        return n;
      case 26:
        return ns(l, n), l === null ? (u = Ci(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = u : ct || (u = n.type, l = n.pendingProps, c = Ms(
          ze.current
        ).createElement(u), c[bl] = n, c[Kt] = l, kl(c, u, l), Ol(c), n.stateNode = c) : n.memoizedState = Ci(
          n.type,
          l.memoizedProps,
          n.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return la(n), l === null && ct && (c = n.stateNode = In(
          n.type,
          n.pendingProps,
          ze.current
        ), Sl = n, qa = !0, r = Qt, Vu(n.type) ? (Df = r, Qt = Wl(c.firstChild)) : Qt = r), Hl(
          l,
          n,
          n.pendingProps.children,
          u
        ), ns(l, n), l === null && (n.flags |= 4194304), n.child;
      case 5:
        return l === null && ct && ((r = c = Qt) && (c = _p(
          c,
          n.type,
          n.pendingProps,
          qa
        ), c !== null ? (n.stateNode = c, Sl = n, Qt = Wl(c.firstChild), qa = !1, r = !0) : r = !1), r || va(n)), la(n), r = n.type, s = n.pendingProps, m = l !== null ? l.memoizedProps : null, c = s.children, qh(r, s) ? c = null : m !== null && qh(r, m) && (n.flags |= 32), n.memoizedState !== null && (r = Si(
          l,
          n,
          lb,
          null,
          null,
          u
        ), dl._currentValue = r), ns(l, n), Hl(l, n, c, u), n.child;
      case 6:
        return l === null && ct && ((l = u = Qt) && (u = cb(
          u,
          n.pendingProps,
          qa
        ), u !== null ? (n.stateNode = u, Sl = n, Qt = null, l = !0) : l = !1), l || va(n)), null;
      case 13:
        return Dn(l, n, u);
      case 4:
        return Pe(
          n,
          n.stateNode.containerInfo
        ), c = n.pendingProps, l === null ? n.child = Kc(
          n,
          null,
          c,
          u
        ) : Hl(l, n, c, u), n.child;
      case 11:
        return Nu(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 7:
        return Hl(
          l,
          n,
          n.pendingProps,
          u
        ), n.child;
      case 8:
        return Hl(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 12:
        return Hl(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 10:
        return c = n.pendingProps, zu(n, n.type, c.value), Hl(l, n, c.children, u), n.child;
      case 9:
        return r = n.type._context, c = n.pendingProps.children, Du(n), r = Te(r), c = c(r), n.flags |= 1, Hl(l, n, c, u), n.child;
      case 14:
        return wy(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 15:
        return Xy(
          l,
          n,
          n.type,
          n.pendingProps,
          u
        );
      case 19:
        return Jy(l, n, u);
      case 31:
        return Xa(l, n, u);
      case 22:
        return Qy(
          l,
          n,
          u,
          n.pendingProps
        );
      case 24:
        return Du(n), c = Te(ol), l === null ? (r = mi(), r === null && (r = Bt, s = Yd(), r.pooledCache = s, s.refCount++, s !== null && (r.pooledCacheLanes |= u), r = s), n.memoizedState = { parent: c, cache: r }, Xd(n), zu(n, ol, r)) : ((l.lanes & u) !== 0 && (Gr(l, n), ic(n, null, null, u), wr()), r = l.memoizedState, s = n.memoizedState, r.parent !== c ? (r = { parent: c, cache: c }, n.memoizedState = r, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = r), zu(n, ol, c)) : (c = s.cache, zu(n, ol, c), c !== r.cache && Bd(
          n,
          [ol],
          u,
          !0
        ))), Hl(
          l,
          n,
          n.pendingProps.children,
          u
        ), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(j(156, n.tag));
  }
  function Bu(l) {
    l.flags |= 4;
  }
  function hh(l, n, u, c, r) {
    if ((n = (l.mode & 32) !== 0) && (n = !1), n) {
      if (l.flags |= 16777216, (r & 335544128) === r)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (vf()) l.flags |= 8192;
        else
          throw nc = Io, Br;
    } else l.flags &= -16777217;
  }
  function rg(l, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Zh(n))
      if (vf()) l.flags |= 8192;
      else
        throw nc = Io, Br;
  }
  function os(l, n) {
    n !== null && (l.flags |= 4), l.flags & 16384 && (n = l.tag !== 22 ? Ge() : 536870912, l.lanes |= n, dc |= n);
  }
  function $l(l, n) {
    if (!ct)
      switch (l.tailMode) {
        case "hidden":
          n = l.tail;
          for (var u = null; n !== null; )
            n.alternate !== null && (u = n), n = n.sibling;
          u === null ? l.tail = null : u.sibling = null;
          break;
        case "collapsed":
          u = l.tail;
          for (var c = null; u !== null; )
            u.alternate !== null && (c = u), u = u.sibling;
          c === null ? n || l.tail === null ? l.tail = null : l.tail.sibling = null : c.sibling = null;
      }
  }
  function Lt(l) {
    var n = l.alternate !== null && l.alternate.child === l.child, u = 0, c = 0;
    if (n)
      for (var r = l.child; r !== null; )
        u |= r.lanes | r.childLanes, c |= r.subtreeFlags & 65011712, c |= r.flags & 65011712, r.return = l, r = r.sibling;
    else
      for (r = l.child; r !== null; )
        u |= r.lanes | r.childLanes, c |= r.subtreeFlags, c |= r.flags, r.return = l, r = r.sibling;
    return l.subtreeFlags |= c, l.childLanes = u, n;
  }
  function al(l, n, u) {
    var c = n.pendingProps;
    switch (ko(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Lt(n), null;
      case 1:
        return Lt(n), null;
      case 3:
        return u = n.stateNode, c = null, l !== null && (c = l.memoizedState.cache), n.memoizedState.cache !== c && (n.flags |= 2048), na(ol), _t(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (l === null || l.child === null) && (_u(n) ? Bu(n) : l === null || l.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, Nd())), Lt(n), null;
      case 26:
        var r = n.type, s = n.memoizedState;
        return l === null ? (Bu(n), s !== null ? (Lt(n), rg(n, s)) : (Lt(n), hh(
          n,
          r,
          null,
          c,
          u
        ))) : s ? s !== l.memoizedState ? (Bu(n), Lt(n), rg(n, s)) : (Lt(n), n.flags &= -16777217) : (l = l.memoizedProps, l !== c && Bu(n), Lt(n), hh(
          n,
          r,
          l,
          c,
          u
        )), null;
      case 27:
        if (vn(n), u = ze.current, r = n.type, l !== null && n.stateNode != null)
          l.memoizedProps !== c && Bu(n);
        else {
          if (!c) {
            if (n.stateNode === null)
              throw Error(j(166));
            return Lt(n), null;
          }
          l = te.current, _u(n) ? Wo(n) : (l = In(r, c, u), n.stateNode = l, Bu(n));
        }
        return Lt(n), null;
      case 5:
        if (vn(n), r = n.type, l !== null && n.stateNode != null)
          l.memoizedProps !== c && Bu(n);
        else {
          if (!c) {
            if (n.stateNode === null)
              throw Error(j(166));
            return Lt(n), null;
          }
          if (s = te.current, _u(n))
            Wo(n);
          else {
            var m = Ms(
              ze.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof c.is == "string" ? m.createElement("select", {
                      is: c.is
                    }) : m.createElement("select"), c.multiple ? s.multiple = !0 : c.size && (s.size = c.size);
                    break;
                  default:
                    s = typeof c.is == "string" ? m.createElement(r, { is: c.is }) : m.createElement(r);
                }
            }
            s[bl] = n, s[Kt] = c;
            e: for (m = n.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === n) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === n)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            n.stateNode = s;
            e: switch (kl(s, r, c), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                c = !!c.autoFocus;
                break e;
              case "img":
                c = !0;
                break e;
              default:
                c = !1;
            }
            c && Bu(n);
          }
        }
        return Lt(n), hh(
          n,
          n.type,
          l === null ? null : l.memoizedProps,
          n.pendingProps,
          u
        ), null;
      case 6:
        if (l && n.stateNode != null)
          l.memoizedProps !== c && Bu(n);
        else {
          if (typeof c != "string" && n.stateNode === null)
            throw Error(j(166));
          if (l = ze.current, _u(n)) {
            if (l = n.stateNode, u = n.memoizedProps, c = null, r = Sl, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  c = r.memoizedProps;
              }
            l[bl] = n, l = !!(l.nodeValue === u || c !== null && c.suppressHydrationWarning === !0 || Sp(l.nodeValue, u)), l || va(n, !0);
          } else
            l = Ms(l).createTextNode(
              c
            ), l[bl] = n, n.stateNode = l;
        }
        return Lt(n), null;
      case 31:
        if (u = n.memoizedState, l === null || l.memoizedState !== null) {
          if (c = _u(n), u !== null) {
            if (l === null) {
              if (!c) throw Error(j(318));
              if (l = n.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(j(557));
              l[bl] = n;
            } else
              Vn(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Lt(n), l = !1;
          } else
            u = Nd(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), l = !0;
          if (!l)
            return n.flags & 256 ? (ca(n), n) : (ca(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(j(558));
        }
        return Lt(n), null;
      case 13:
        if (c = n.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (r = _u(n), c !== null && c.dehydrated !== null) {
            if (l === null) {
              if (!r) throw Error(j(318));
              if (r = n.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(j(317));
              r[bl] = n;
            } else
              Vn(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Lt(n), r = !1;
          } else
            r = Nd(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return n.flags & 256 ? (ca(n), n) : (ca(n), null);
        }
        return ca(n), (n.flags & 128) !== 0 ? (n.lanes = u, n) : (u = c !== null, l = l !== null && l.memoizedState !== null, u && (c = n.child, r = null, c.alternate !== null && c.alternate.memoizedState !== null && c.alternate.memoizedState.cachePool !== null && (r = c.alternate.memoizedState.cachePool.pool), s = null, c.memoizedState !== null && c.memoizedState.cachePool !== null && (s = c.memoizedState.cachePool.pool), s !== r && (c.flags |= 2048)), u !== l && u && (n.child.flags |= 8192), os(n, n.updateQueue), Lt(n), null);
      case 4:
        return _t(), l === null && gp(n.stateNode.containerInfo), Lt(n), null;
      case 10:
        return na(n.type), Lt(n), null;
      case 19:
        if (A(tl), c = n.memoizedState, c === null) return Lt(n), null;
        if (r = (n.flags & 128) !== 0, s = c.rendering, s === null)
          if (r) $l(c, !1);
          else {
            if (Ft !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = n.child; l !== null; ) {
                if (s = kc(l), s !== null) {
                  for (n.flags |= 128, $l(c, !1), l = s.updateQueue, n.updateQueue = l, os(n, l), n.subtreeFlags = 0, l = u, u = n.child; u !== null; )
                    P0(u, l), u = u.sibling;
                  return k(
                    tl,
                    tl.current & 1 | 2
                  ), ct && Tu(n, c.treeForkCount), n.child;
                }
                l = l.sibling;
              }
            c.tail !== null && Al() > gs && (n.flags |= 128, r = !0, $l(c, !1), n.lanes = 4194304);
          }
        else {
          if (!r)
            if (l = kc(s), l !== null) {
              if (n.flags |= 128, r = !0, l = l.updateQueue, n.updateQueue = l, os(n, l), $l(c, !0), c.tail === null && c.tailMode === "hidden" && !s.alternate && !ct)
                return Lt(n), null;
            } else
              2 * Al() - c.renderingStartTime > gs && u !== 536870912 && (n.flags |= 128, r = !0, $l(c, !1), n.lanes = 4194304);
          c.isBackwards ? (s.sibling = n.child, n.child = s) : (l = c.last, l !== null ? l.sibling = s : n.child = s, c.last = s);
        }
        return c.tail !== null ? (l = c.tail, c.rendering = l, c.tail = l.sibling, c.renderingStartTime = Al(), l.sibling = null, u = tl.current, k(
          tl,
          r ? u & 1 | 2 : u & 1
        ), ct && Tu(n, c.treeForkCount), l) : (Lt(n), null);
      case 22:
      case 23:
        return ca(n), Qr(), c = n.memoizedState !== null, l !== null ? l.memoizedState !== null !== c && (n.flags |= 8192) : c && (n.flags |= 8192), c ? (u & 536870912) !== 0 && (n.flags & 128) === 0 && (Lt(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : Lt(n), u = n.updateQueue, u !== null && os(n, u.retryQueue), u = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), c = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (c = n.memoizedState.cachePool.pool), c !== u && (n.flags |= 2048), l !== null && A(Ya), null;
      case 24:
        return u = null, l !== null && (u = l.memoizedState.cache), n.memoizedState.cache !== u && (n.flags |= 2048), na(ol), Lt(n), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(j(156, n.tag));
  }
  function sg(l, n) {
    switch (ko(n), n.tag) {
      case 1:
        return l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 3:
        return na(ol), _t(), l = n.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (n.flags = l & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return vn(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (ca(n), n.alternate === null)
            throw Error(j(340));
          Vn();
        }
        return l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 13:
        if (ca(n), l = n.memoizedState, l !== null && l.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(j(340));
          Vn();
        }
        return l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 19:
        return A(tl), null;
      case 4:
        return _t(), null;
      case 10:
        return na(n.type), null;
      case 22:
      case 23:
        return ca(n), Qr(), l !== null && A(Ya), l = n.flags, l & 65536 ? (n.flags = l & -65537 | 128, n) : null;
      case 24:
        return na(ol), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ky(l, n) {
    switch (ko(n), n.tag) {
      case 3:
        na(ol), _t();
        break;
      case 26:
      case 27:
      case 5:
        vn(n);
        break;
      case 4:
        _t();
        break;
      case 31:
        n.memoizedState !== null && ca(n);
        break;
      case 13:
        ca(n);
        break;
      case 19:
        A(tl);
        break;
      case 10:
        na(n.type);
        break;
      case 22:
      case 23:
        ca(n), Qr(), l !== null && A(Ya);
        break;
      case 24:
        na(ol);
    }
  }
  function fs(l, n) {
    try {
      var u = n.updateQueue, c = u !== null ? u.lastEffect : null;
      if (c !== null) {
        var r = c.next;
        u = r;
        do {
          if ((u.tag & l) === l) {
            c = void 0;
            var s = u.create, m = u.inst;
            c = s(), m.destroy = c;
          }
          u = u.next;
        } while (u !== r);
      }
    } catch (v) {
      xt(n, n.return, v);
    }
  }
  function Sa(l, n, u) {
    try {
      var c = n.updateQueue, r = c !== null ? c.lastEffect : null;
      if (r !== null) {
        var s = r.next;
        c = s;
        do {
          if ((c.tag & l) === l) {
            var m = c.inst, v = m.destroy;
            if (v !== void 0) {
              m.destroy = void 0, r = n;
              var T = u, N = v;
              try {
                N();
              } catch (J) {
                xt(
                  r,
                  T,
                  J
                );
              }
            }
          }
          c = c.next;
        } while (c !== s);
      }
    } catch (J) {
      xt(n, n.return, J);
    }
  }
  function no(l) {
    var n = l.updateQueue;
    if (n !== null) {
      var u = l.stateNode;
      try {
        Ld(n, u);
      } catch (c) {
        xt(l, l.return, c);
      }
    }
  }
  function mh(l, n, u) {
    u.props = lo(
      l.type,
      l.memoizedProps
    ), u.state = l.memoizedState;
    try {
      u.componentWillUnmount();
    } catch (c) {
      xt(l, n, c);
    }
  }
  function kn(l, n) {
    try {
      var u = l.ref;
      if (u !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var c = l.stateNode;
            break;
          case 30:
            c = l.stateNode;
            break;
          default:
            c = l.stateNode;
        }
        typeof u == "function" ? l.refCleanup = u(c) : u.current = c;
      }
    } catch (r) {
      xt(l, n, r);
    }
  }
  function Ea(l, n) {
    var u = l.ref, c = l.refCleanup;
    if (u !== null)
      if (typeof c == "function")
        try {
          c();
        } catch (r) {
          xt(l, n, r);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof u == "function")
        try {
          u(null);
        } catch (r) {
          xt(l, n, r);
        }
      else u.current = null;
  }
  function $y(l) {
    var n = l.type, u = l.memoizedProps, c = l.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          u.autoFocus && c.focus();
          break e;
        case "img":
          u.src ? c.src = u.src : u.srcSet && (c.srcset = u.srcSet);
      }
    } catch (r) {
      xt(l, l.return, r);
    }
  }
  function yh(l, n, u) {
    try {
      var c = l.stateNode;
      ib(c, l.type, u, n), c[Kt] = n;
    } catch (r) {
      xt(l, l.return, r);
    }
  }
  function ky(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Vu(l.type) || l.tag === 4;
  }
  function ph(l) {
    e: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || ky(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Vu(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue e;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function mf(l, n, u) {
    var c = l.tag;
    if (c === 5 || c === 6)
      l = l.stateNode, n ? (u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u).insertBefore(l, n) : (n = u.nodeType === 9 ? u.body : u.nodeName === "HTML" ? u.ownerDocument.body : u, n.appendChild(l), u = u._reactRootContainer, u != null || n.onclick !== null || (n.onclick = Ql));
    else if (c !== 4 && (c === 27 && Vu(l.type) && (u = l.stateNode, n = null), l = l.child, l !== null))
      for (mf(l, n, u), l = l.sibling; l !== null; )
        mf(l, n, u), l = l.sibling;
  }
  function uo(l, n, u) {
    var c = l.tag;
    if (c === 5 || c === 6)
      l = l.stateNode, n ? u.insertBefore(l, n) : u.appendChild(l);
    else if (c !== 4 && (c === 27 && Vu(l.type) && (u = l.stateNode), l = l.child, l !== null))
      for (uo(l, n, u), l = l.sibling; l !== null; )
        uo(l, n, u), l = l.sibling;
  }
  function gh(l) {
    var n = l.stateNode, u = l.memoizedProps;
    try {
      for (var c = l.type, r = n.attributes; r.length; )
        n.removeAttributeNode(r[0]);
      kl(n, c, u), n[bl] = l, n[Kt] = u;
    } catch (s) {
      xt(l, l.return, s);
    }
  }
  var qu = !1, El = !1, Wy = !1, Fy = typeof WeakSet == "function" ? WeakSet : Set, _l = null;
  function ab(l, n) {
    if (l = l.containerInfo, Rs = Ui, l = Gc(l), di(l)) {
      if ("selectionStart" in l)
        var u = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        e: {
          u = (u = l.ownerDocument) && u.defaultView || window;
          var c = u.getSelection && u.getSelection();
          if (c && c.rangeCount !== 0) {
            u = c.anchorNode;
            var r = c.anchorOffset, s = c.focusNode;
            c = c.focusOffset;
            try {
              u.nodeType, s.nodeType;
            } catch {
              u = null;
              break e;
            }
            var m = 0, v = -1, T = -1, N = 0, J = 0, F = l, B = null;
            t: for (; ; ) {
              for (var w; F !== u || r !== 0 && F.nodeType !== 3 || (v = m + r), F !== s || c !== 0 && F.nodeType !== 3 || (T = m + c), F.nodeType === 3 && (m += F.nodeValue.length), (w = F.firstChild) !== null; )
                B = F, F = w;
              for (; ; ) {
                if (F === l) break t;
                if (B === u && ++N === r && (v = m), B === s && ++J === c && (T = m), (w = F.nextSibling) !== null) break;
                F = B, B = F.parentNode;
              }
              F = w;
            }
            u = v === -1 || T === -1 ? null : { start: v, end: T };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (Bh = { focusedElem: l, selectionRange: u }, Ui = !1, _l = n; _l !== null; )
      if (n = _l, l = n.child, (n.subtreeFlags & 1028) !== 0 && l !== null)
        l.return = n, _l = l;
      else
        for (; _l !== null; ) {
          switch (n = _l, s = n.alternate, l = n.flags, n.tag) {
            case 0:
              if ((l & 4) !== 0 && (l = n.updateQueue, l = l !== null ? l.events : null, l !== null))
                for (u = 0; u < l.length; u++)
                  r = l[u], r.ref.impl = r.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && s !== null) {
                l = void 0, u = n, r = s.memoizedProps, s = s.memoizedState, c = u.stateNode;
                try {
                  var ye = lo(
                    u.type,
                    r
                  );
                  l = c.getSnapshotBeforeUpdate(
                    ye,
                    s
                  ), c.__reactInternalSnapshotBeforeUpdate = l;
                } catch (De) {
                  xt(
                    u,
                    u.return,
                    De
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = n.stateNode.containerInfo, u = l.nodeType, u === 9)
                  sl(l);
                else if (u === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      sl(l);
                      break;
                    default:
                      l.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((l & 1024) !== 0) throw Error(j(163));
          }
          if (l = n.sibling, l !== null) {
            l.return = n.return, _l = l;
            break;
          }
          _l = n.return;
        }
  }
  function io(l, n, u) {
    var c = u.flags;
    switch (u.tag) {
      case 0:
      case 11:
      case 15:
        Gu(l, u), c & 4 && fs(5, u);
        break;
      case 1:
        if (Gu(l, u), c & 4)
          if (l = u.stateNode, n === null)
            try {
              l.componentDidMount();
            } catch (m) {
              xt(u, u.return, m);
            }
          else {
            var r = lo(
              u.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              l.componentDidUpdate(
                r,
                n,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              xt(
                u,
                u.return,
                m
              );
            }
          }
        c & 64 && no(u), c & 512 && kn(u, u.return);
        break;
      case 3:
        if (Gu(l, u), c & 64 && (l = u.updateQueue, l !== null)) {
          if (n = null, u.child !== null)
            switch (u.child.tag) {
              case 27:
              case 5:
                n = u.child.stateNode;
                break;
              case 1:
                n = u.child.stateNode;
            }
          try {
            Ld(l, n);
          } catch (m) {
            xt(u, u.return, m);
          }
        }
        break;
      case 27:
        n === null && c & 4 && gh(u);
      case 26:
      case 5:
        Gu(l, u), n === null && c & 4 && $y(u), c & 512 && kn(u, u.return);
        break;
      case 12:
        Gu(l, u);
        break;
      case 31:
        Gu(l, u), c & 4 && Py(l, u);
        break;
      case 13:
        Gu(l, u), c & 4 && dg(l, u), c & 64 && (l = u.memoizedState, l !== null && (l = l.dehydrated, l !== null && (u = ub.bind(
          null,
          u
        ), zf(l, u))));
        break;
      case 22:
        if (c = u.memoizedState !== null || qu, !c) {
          n = n !== null && n.memoizedState !== null || El, r = qu;
          var s = El;
          qu = c, (El = n) && !s ? Oi(
            l,
            u,
            (u.subtreeFlags & 8772) !== 0
          ) : Gu(l, u), qu = r, El = s;
        }
        break;
      case 30:
        break;
      default:
        Gu(l, u);
    }
  }
  function rs(l) {
    var n = l.alternate;
    n !== null && (l.alternate = null, rs(n)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (n = l.stateNode, n !== null && Li(n)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var $t = null, oa = !1;
  function Yu(l, n, u) {
    for (u = u.child; u !== null; )
      Iy(l, n, u), u = u.sibling;
  }
  function Iy(l, n, u) {
    if (vl && typeof vl.onCommitFiberUnmount == "function")
      try {
        vl.onCommitFiberUnmount(wn, u);
      } catch {
      }
    switch (u.tag) {
      case 26:
        El || Ea(u, n), Yu(
          l,
          n,
          u
        ), u.memoizedState ? u.memoizedState.count-- : u.stateNode && (u = u.stateNode, u.parentNode.removeChild(u));
        break;
      case 27:
        El || Ea(u, n);
        var c = $t, r = oa;
        Vu(u.type) && ($t = u.stateNode, oa = !1), Yu(
          l,
          n,
          u
        ), Ri(u.stateNode), $t = c, oa = r;
        break;
      case 5:
        El || Ea(u, n);
      case 6:
        if (c = $t, r = oa, $t = null, Yu(
          l,
          n,
          u
        ), $t = c, oa = r, $t !== null)
          if (oa)
            try {
              ($t.nodeType === 9 ? $t.body : $t.nodeName === "HTML" ? $t.ownerDocument.body : $t).removeChild(u.stateNode);
            } catch (s) {
              xt(
                u,
                n,
                s
              );
            }
          else
            try {
              $t.removeChild(u.stateNode);
            } catch (s) {
              xt(
                u,
                n,
                s
              );
            }
        break;
      case 18:
        $t !== null && (oa ? (l = $t, Cs(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          u.stateNode
        ), Uf(l)) : Cs($t, u.stateNode));
        break;
      case 4:
        c = $t, r = oa, $t = u.stateNode.containerInfo, oa = !0, Yu(
          l,
          n,
          u
        ), $t = c, oa = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Sa(2, u, n), El || Sa(4, u, n), Yu(
          l,
          n,
          u
        );
        break;
      case 1:
        El || (Ea(u, n), c = u.stateNode, typeof c.componentWillUnmount == "function" && mh(
          u,
          n,
          c
        )), Yu(
          l,
          n,
          u
        );
        break;
      case 21:
        Yu(
          l,
          n,
          u
        );
        break;
      case 22:
        El = (c = El) || u.memoizedState !== null, Yu(
          l,
          n,
          u
        ), El = c;
        break;
      default:
        Yu(
          l,
          n,
          u
        );
    }
  }
  function Py(l, n) {
    if (n.memoizedState === null && (l = n.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        Uf(l);
      } catch (u) {
        xt(n, n.return, u);
      }
    }
  }
  function dg(l, n) {
    if (n.memoizedState === null && (l = n.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        Uf(l);
      } catch (u) {
        xt(n, n.return, u);
      }
  }
  function hg(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var n = l.stateNode;
        return n === null && (n = l.stateNode = new Fy()), n;
      case 22:
        return l = l.stateNode, n = l._retryCache, n === null && (n = l._retryCache = new Fy()), n;
      default:
        throw Error(j(435, l.tag));
    }
  }
  function rc(l, n) {
    var u = hg(l);
    n.forEach(function(c) {
      if (!u.has(c)) {
        u.add(c);
        var r = fn.bind(null, l, c);
        c.then(r, r);
      }
    });
  }
  function Ta(l, n) {
    var u = n.deletions;
    if (u !== null)
      for (var c = 0; c < u.length; c++) {
        var r = u[c], s = l, m = n, v = m;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (Vu(v.type)) {
                $t = v.stateNode, oa = !1;
                break e;
              }
              break;
            case 5:
              $t = v.stateNode, oa = !1;
              break e;
            case 3:
            case 4:
              $t = v.stateNode.containerInfo, oa = !0;
              break e;
          }
          v = v.return;
        }
        if ($t === null) throw Error(j(160));
        Iy(s, m, r), $t = null, oa = !1, s = r.alternate, s !== null && (s.return = null), r.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Et(n, l), n = n.sibling;
  }
  var Rn = null;
  function Et(l, n) {
    var u = l.alternate, c = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Ta(n, l), fa(l), c & 4 && (Sa(3, l, l.return), fs(3, l), Sa(5, l, l.return));
        break;
      case 1:
        Ta(n, l), fa(l), c & 512 && (El || u === null || Ea(u, u.return)), c & 64 && qu && (l = l.updateQueue, l !== null && (c = l.callbacks, c !== null && (u = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = u === null ? c : u.concat(c))));
        break;
      case 26:
        var r = Rn;
        if (Ta(n, l), fa(l), c & 512 && (El || u === null || Ea(u, u.return)), c & 4) {
          var s = u !== null ? u.memoizedState : null;
          if (c = l.memoizedState, u === null)
            if (c === null)
              if (l.stateNode === null) {
                e: {
                  c = l.type, u = l.memoizedProps, r = r.ownerDocument || r;
                  t: switch (c) {
                    case "title":
                      s = r.getElementsByTagName("title")[0], (!s || s[Yo] || s[bl] || s.namespaceURI === "http://www.w3.org/2000/svg" || s.hasAttribute("itemprop")) && (s = r.createElement(c), r.head.insertBefore(
                        s,
                        r.querySelector("head > title")
                      )), kl(s, c, u), s[bl] = l, Ol(s), c = s;
                      break e;
                    case "link":
                      var m = Vh(
                        "link",
                        "href",
                        r
                      ).get(c + (u.href || ""));
                      if (m) {
                        for (var v = 0; v < m.length; v++)
                          if (s = m[v], s.getAttribute("href") === (u.href == null || u.href === "" ? null : u.href) && s.getAttribute("rel") === (u.rel == null ? null : u.rel) && s.getAttribute("title") === (u.title == null ? null : u.title) && s.getAttribute("crossorigin") === (u.crossOrigin == null ? null : u.crossOrigin)) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      s = r.createElement(c), kl(s, c, u), r.head.appendChild(s);
                      break;
                    case "meta":
                      if (m = Vh(
                        "meta",
                        "content",
                        r
                      ).get(c + (u.content || ""))) {
                        for (v = 0; v < m.length; v++)
                          if (s = m[v], s.getAttribute("content") === (u.content == null ? null : "" + u.content) && s.getAttribute("name") === (u.name == null ? null : u.name) && s.getAttribute("property") === (u.property == null ? null : u.property) && s.getAttribute("http-equiv") === (u.httpEquiv == null ? null : u.httpEquiv) && s.getAttribute("charset") === (u.charSet == null ? null : u.charSet)) {
                            m.splice(v, 1);
                            break t;
                          }
                      }
                      s = r.createElement(c), kl(s, c, u), r.head.appendChild(s);
                      break;
                    default:
                      throw Error(j(468, c));
                  }
                  s[bl] = l, Ol(s), c = s;
                }
                l.stateNode = c;
              } else
                Up(
                  r,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = Cp(
                r,
                c,
                l.memoizedProps
              );
          else
            s !== c ? (s === null ? u.stateNode !== null && (u = u.stateNode, u.parentNode.removeChild(u)) : s.count--, c === null ? Up(
              r,
              l.type,
              l.stateNode
            ) : Cp(
              r,
              c,
              l.memoizedProps
            )) : c === null && l.stateNode !== null && yh(
              l,
              l.memoizedProps,
              u.memoizedProps
            );
        }
        break;
      case 27:
        Ta(n, l), fa(l), c & 512 && (El || u === null || Ea(u, u.return)), u !== null && c & 4 && yh(
          l,
          l.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (Ta(n, l), fa(l), c & 512 && (El || u === null || Ea(u, u.return)), l.flags & 32) {
          r = l.stateNode;
          try {
            Uc(r, "");
          } catch (ye) {
            xt(l, l.return, ye);
          }
        }
        c & 4 && l.stateNode != null && (r = l.memoizedProps, yh(
          l,
          r,
          u !== null ? u.memoizedProps : r
        )), c & 1024 && (Wy = !0);
        break;
      case 6:
        if (Ta(n, l), fa(l), c & 4) {
          if (l.stateNode === null)
            throw Error(j(162));
          c = l.memoizedProps, u = l.stateNode;
          try {
            u.nodeValue = c;
          } catch (ye) {
            xt(l, l.return, ye);
          }
        }
        break;
      case 3:
        if (Ns = null, r = Rn, Rn = yo(n.containerInfo), Ta(n, l), Rn = r, fa(l), c & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            Uf(n.containerInfo);
          } catch (ye) {
            xt(l, l.return, ye);
          }
        Wy && (Wy = !1, mg(l));
        break;
      case 4:
        c = Rn, Rn = yo(
          l.stateNode.containerInfo
        ), Ta(n, l), fa(l), Rn = c;
        break;
      case 12:
        Ta(n, l), fa(l);
        break;
      case 31:
        Ta(n, l), fa(l), c & 4 && (c = l.updateQueue, c !== null && (l.updateQueue = null, rc(l, c)));
        break;
      case 13:
        Ta(n, l), fa(l), l.child.flags & 8192 && l.memoizedState !== null != (u !== null && u.memoizedState !== null) && (ps = Al()), c & 4 && (c = l.updateQueue, c !== null && (l.updateQueue = null, rc(l, c)));
        break;
      case 22:
        r = l.memoizedState !== null;
        var T = u !== null && u.memoizedState !== null, N = qu, J = El;
        if (qu = N || r, El = J || T, Ta(n, l), El = J, qu = N, fa(l), c & 8192)
          e: for (n = l.stateNode, n._visibility = r ? n._visibility & -2 : n._visibility | 1, r && (u === null || T || qu || El || co(l)), u = null, n = l; ; ) {
            if (n.tag === 5 || n.tag === 26) {
              if (u === null) {
                T = u = n;
                try {
                  if (s = T.stateNode, r)
                    m = s.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none";
                  else {
                    v = T.stateNode;
                    var F = T.memoizedProps.style, B = F != null && F.hasOwnProperty("display") ? F.display : null;
                    v.style.display = B == null || typeof B == "boolean" ? "" : ("" + B).trim();
                  }
                } catch (ye) {
                  xt(T, T.return, ye);
                }
              }
            } else if (n.tag === 6) {
              if (u === null) {
                T = n;
                try {
                  T.stateNode.nodeValue = r ? "" : T.memoizedProps;
                } catch (ye) {
                  xt(T, T.return, ye);
                }
              }
            } else if (n.tag === 18) {
              if (u === null) {
                T = n;
                try {
                  var w = T.stateNode;
                  r ? Op(w, !0) : Op(T.stateNode, !1);
                } catch (ye) {
                  xt(T, T.return, ye);
                }
              }
            } else if ((n.tag !== 22 && n.tag !== 23 || n.memoizedState === null || n === l) && n.child !== null) {
              n.child.return = n, n = n.child;
              continue;
            }
            if (n === l) break e;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === l) break e;
              u === n && (u = null), n = n.return;
            }
            u === n && (u = null), n.sibling.return = n.return, n = n.sibling;
          }
        c & 4 && (c = l.updateQueue, c !== null && (u = c.retryQueue, u !== null && (c.retryQueue = null, rc(l, u))));
        break;
      case 19:
        Ta(n, l), fa(l), c & 4 && (c = l.updateQueue, c !== null && (l.updateQueue = null, rc(l, c)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Ta(n, l), fa(l);
    }
  }
  function fa(l) {
    var n = l.flags;
    if (n & 2) {
      try {
        for (var u, c = l.return; c !== null; ) {
          if (ky(c)) {
            u = c;
            break;
          }
          c = c.return;
        }
        if (u == null) throw Error(j(160));
        switch (u.tag) {
          case 27:
            var r = u.stateNode, s = ph(l);
            uo(l, s, r);
            break;
          case 5:
            var m = u.stateNode;
            u.flags & 32 && (Uc(m, ""), u.flags &= -33);
            var v = ph(l);
            uo(l, v, m);
            break;
          case 3:
          case 4:
            var T = u.stateNode.containerInfo, N = ph(l);
            mf(
              l,
              N,
              T
            );
            break;
          default:
            throw Error(j(161));
        }
      } catch (J) {
        xt(l, l.return, J);
      }
      l.flags &= -3;
    }
    n & 4096 && (l.flags &= -4097);
  }
  function mg(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var n = l;
        mg(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), l = l.sibling;
      }
  }
  function Gu(l, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        io(l, n.alternate, n), n = n.sibling;
  }
  function co(l) {
    for (l = l.child; l !== null; ) {
      var n = l;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Sa(4, n, n.return), co(n);
          break;
        case 1:
          Ea(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && mh(
            n,
            n.return,
            u
          ), co(n);
          break;
        case 27:
          Ri(n.stateNode);
        case 26:
        case 5:
          Ea(n, n.return), co(n);
          break;
        case 22:
          n.memoizedState === null && co(n);
          break;
        case 30:
          co(n);
          break;
        default:
          co(n);
      }
      l = l.sibling;
    }
  }
  function Oi(l, n, u) {
    for (u = u && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var c = n.alternate, r = l, s = n, m = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Oi(
            r,
            s,
            u
          ), fs(4, s);
          break;
        case 1:
          if (Oi(
            r,
            s,
            u
          ), c = s, r = c.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (N) {
              xt(c, c.return, N);
            }
          if (c = s, r = c.updateQueue, r !== null) {
            var v = c.stateNode;
            try {
              var T = r.shared.hiddenCallbacks;
              if (T !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < T.length; r++)
                  $c(T[r], v);
            } catch (N) {
              xt(c, c.return, N);
            }
          }
          u && m & 64 && no(s), kn(s, s.return);
          break;
        case 27:
          gh(s);
        case 26:
        case 5:
          Oi(
            r,
            s,
            u
          ), u && c === null && m & 4 && $y(s), kn(s, s.return);
          break;
        case 12:
          Oi(
            r,
            s,
            u
          );
          break;
        case 31:
          Oi(
            r,
            s,
            u
          ), u && m & 4 && Py(r, s);
          break;
        case 13:
          Oi(
            r,
            s,
            u
          ), u && m & 4 && dg(r, s);
          break;
        case 22:
          s.memoizedState === null && Oi(
            r,
            s,
            u
          ), kn(s, s.return);
          break;
        case 30:
          break;
        default:
          Oi(
            r,
            s,
            u
          );
      }
      n = n.sibling;
    }
  }
  function ss(l, n) {
    var u = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), l = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (l = n.memoizedState.cachePool.pool), l !== u && (l != null && l.refCount++, u != null && Zc(u));
  }
  function vh(l, n) {
    l = null, n.alternate !== null && (l = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== l && (n.refCount++, l != null && Zc(l));
  }
  function Mn(l, n, u, c) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; )
        ep(
          l,
          n,
          u,
          c
        ), n = n.sibling;
  }
  function ep(l, n, u, c) {
    var r = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Mn(
          l,
          n,
          u,
          c
        ), r & 2048 && fs(9, n);
        break;
      case 1:
        Mn(
          l,
          n,
          u,
          c
        );
        break;
      case 3:
        Mn(
          l,
          n,
          u,
          c
        ), r & 2048 && (l = null, n.alternate !== null && (l = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== l && (n.refCount++, l != null && Zc(l)));
        break;
      case 12:
        if (r & 2048) {
          Mn(
            l,
            n,
            u,
            c
          ), l = n.stateNode;
          try {
            var s = n.memoizedProps, m = s.id, v = s.onPostCommit;
            typeof v == "function" && v(
              m,
              n.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (T) {
            xt(n, n.return, T);
          }
        } else
          Mn(
            l,
            n,
            u,
            c
          );
        break;
      case 31:
        Mn(
          l,
          n,
          u,
          c
        );
        break;
      case 13:
        Mn(
          l,
          n,
          u,
          c
        );
        break;
      case 23:
        break;
      case 22:
        s = n.stateNode, m = n.alternate, n.memoizedState !== null ? s._visibility & 2 ? Mn(
          l,
          n,
          u,
          c
        ) : ds(l, n) : s._visibility & 2 ? Mn(
          l,
          n,
          u,
          c
        ) : (s._visibility |= 2, wu(
          l,
          n,
          u,
          c,
          (n.subtreeFlags & 10256) !== 0 || !1
        )), r & 2048 && ss(m, n);
        break;
      case 24:
        Mn(
          l,
          n,
          u,
          c
        ), r & 2048 && vh(n.alternate, n);
        break;
      default:
        Mn(
          l,
          n,
          u,
          c
        );
    }
  }
  function wu(l, n, u, c, r) {
    for (r = r && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var s = l, m = n, v = u, T = c, N = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          wu(
            s,
            m,
            v,
            T,
            r
          ), fs(8, m);
          break;
        case 23:
          break;
        case 22:
          var J = m.stateNode;
          m.memoizedState !== null ? J._visibility & 2 ? wu(
            s,
            m,
            v,
            T,
            r
          ) : ds(
            s,
            m
          ) : (J._visibility |= 2, wu(
            s,
            m,
            v,
            T,
            r
          )), r && N & 2048 && ss(
            m.alternate,
            m
          );
          break;
        case 24:
          wu(
            s,
            m,
            v,
            T,
            r
          ), r && N & 2048 && vh(m.alternate, m);
          break;
        default:
          wu(
            s,
            m,
            v,
            T,
            r
          );
      }
      n = n.sibling;
    }
  }
  function ds(l, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var u = l, c = n, r = c.flags;
        switch (c.tag) {
          case 22:
            ds(u, c), r & 2048 && ss(
              c.alternate,
              c
            );
            break;
          case 24:
            ds(u, c), r & 2048 && vh(c.alternate, c);
            break;
          default:
            ds(u, c);
        }
        n = n.sibling;
      }
  }
  var hs = 8192;
  function Aa(l, n, u) {
    if (l.subtreeFlags & hs)
      for (l = l.child; l !== null; )
        yf(
          l,
          n,
          u
        ), l = l.sibling;
  }
  function yf(l, n, u) {
    switch (l.tag) {
      case 26:
        Aa(
          l,
          n,
          u
        ), l.flags & hs && l.memoizedState !== null && rn(
          u,
          Rn,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        Aa(
          l,
          n,
          u
        );
        break;
      case 3:
      case 4:
        var c = Rn;
        Rn = yo(l.stateNode.containerInfo), Aa(
          l,
          n,
          u
        ), Rn = c;
        break;
      case 22:
        l.memoizedState === null && (c = l.alternate, c !== null && c.memoizedState !== null ? (c = hs, hs = 16777216, Aa(
          l,
          n,
          u
        ), hs = c) : Aa(
          l,
          n,
          u
        ));
        break;
      default:
        Aa(
          l,
          n,
          u
        );
    }
  }
  function yg(l) {
    var n = l.alternate;
    if (n !== null && (l = n.child, l !== null)) {
      n.child = null;
      do
        n = l.sibling, l.sibling = null, l = n;
      while (l !== null);
    }
  }
  function oo(l) {
    var n = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (n !== null)
        for (var u = 0; u < n.length; u++) {
          var c = n[u];
          _l = c, lp(
            c,
            l
          );
        }
      yg(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        tp(l), l = l.sibling;
  }
  function tp(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        oo(l), l.flags & 2048 && Sa(9, l, l.return);
        break;
      case 3:
        oo(l);
        break;
      case 12:
        oo(l);
        break;
      case 22:
        var n = l.stateNode;
        l.memoizedState !== null && n._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (n._visibility &= -3, ms(l)) : oo(l);
        break;
      default:
        oo(l);
    }
  }
  function ms(l) {
    var n = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (n !== null)
        for (var u = 0; u < n.length; u++) {
          var c = n[u];
          _l = c, lp(
            c,
            l
          );
        }
      yg(l);
    }
    for (l = l.child; l !== null; ) {
      switch (n = l, n.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, n, n.return), ms(n);
          break;
        case 22:
          u = n.stateNode, u._visibility & 2 && (u._visibility &= -3, ms(n));
          break;
        default:
          ms(n);
      }
      l = l.sibling;
    }
  }
  function lp(l, n) {
    for (; _l !== null; ) {
      var u = _l;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Sa(8, u, n);
          break;
        case 23:
        case 22:
          if (u.memoizedState !== null && u.memoizedState.cachePool !== null) {
            var c = u.memoizedState.cachePool.pool;
            c != null && c.refCount++;
          }
          break;
        case 24:
          Zc(u.memoizedState.cache);
      }
      if (c = u.child, c !== null) c.return = u, _l = c;
      else
        e: for (u = l; _l !== null; ) {
          c = _l;
          var r = c.sibling, s = c.return;
          if (rs(c), c === u) {
            _l = null;
            break e;
          }
          if (r !== null) {
            r.return = s, _l = r;
            break e;
          }
          _l = s;
        }
    }
  }
  var ap = {
    getCacheForType: function(l) {
      var n = Te(ol), u = n.data.get(l);
      return u === void 0 && (u = l(), n.data.set(l, u)), u;
    },
    cacheSignal: function() {
      return Te(ol).controller.signal;
    }
  }, pg = typeof WeakMap == "function" ? WeakMap : Map, pt = 0, Bt = null, lt = null, ot = 0, Tt = 0, Qa = null, we = !1, sc = !1, ys = !1, Xu = 0, Ft = 0, Cn = 0, Qu = 0, np = 0, La = 0, dc = 0, rl = null, Va = null, Un = !1, ps = 0, _i = 0, gs = 1 / 0, Dt = null, Lu = null, st = 0, hc = null, fo = null, Wn = 0, bh = 0, Za = null, up = null, ro = 0, Sh = null;
  function Oa() {
    return (pt & 2) !== 0 && ot !== 0 ? ot & -ot : L.T !== null ? so() : H0();
  }
  function ip() {
    if (La === 0)
      if ((ot & 536870912) === 0 || ct) {
        var l = P;
        P <<= 1, (P & 3932160) === 0 && (P = 262144), La = l;
      } else La = 536870912;
    return l = ia.current, l !== null && (l.flags |= 32), La;
  }
  function Ja(l, n, u) {
    (l === Bt && (Tt === 2 || Tt === 9) || l.cancelPendingCommit !== null) && (pf(l, 0), zi(
      l,
      ot,
      La,
      !1
    )), Ra(l, u), ((pt & 2) === 0 || l !== Bt) && (l === Bt && ((pt & 2) === 0 && (Qu |= u), Ft === 4 && zi(
      l,
      ot,
      La,
      !1
    )), Fn(l));
  }
  function cp(l, n, u) {
    if ((pt & 6) !== 0) throw Error(j(327));
    var c = !u && (n & 127) === 0 && (n & l.expiredLanes) === 0 || ge(l, n), r = c ? nb(l, n) : op(l, n, !0), s = c;
    do {
      if (r === 0) {
        sc && !c && zi(l, n, 0, !1);
        break;
      } else {
        if (u = l.current.alternate, s && !Eh(u)) {
          r = op(l, n, !1), s = !1;
          continue;
        }
        if (r === 2) {
          if (s = n, l.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = l.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            n = m;
            e: {
              var v = l;
              r = rl;
              var T = v.current.memoizedState.isDehydrated;
              if (T && (pf(v, m).flags |= 256), m = op(
                v,
                m,
                !1
              ), m !== 2) {
                if (ys && !T) {
                  v.errorRecoveryDisabledLanes |= s, Qu |= s, r = 4;
                  break e;
                }
                s = Va, Va = r, s !== null && (Va === null ? Va = s : Va.push.apply(
                  Va,
                  s
                ));
              }
              r = m;
            }
            if (s = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          pf(l, 0), zi(l, n, 0, !0);
          break;
        }
        e: {
          switch (c = l, s = r, s) {
            case 0:
            case 1:
              throw Error(j(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              zi(
                c,
                n,
                La,
                !we
              );
              break e;
            case 2:
              Va = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(j(329));
          }
          if ((n & 62914560) === n && (r = ps + 300 - Al(), 10 < r)) {
            if (zi(
              c,
              n,
              La,
              !we
            ), je(c, 0, !0) !== 0) break e;
            Wn = n, c.timeoutHandle = Bg(
              gg.bind(
                null,
                c,
                u,
                Va,
                Dt,
                Un,
                n,
                La,
                Qu,
                dc,
                we,
                s,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          gg(
            c,
            u,
            Va,
            Dt,
            Un,
            n,
            La,
            Qu,
            dc,
            we,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Fn(l);
  }
  function gg(l, n, u, c, r, s, m, v, T, N, J, F, B, w) {
    if (l.timeoutHandle = -1, F = n.subtreeFlags, F & 8192 || (F & 16785408) === 16785408) {
      F = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ql
      }, yf(
        n,
        s,
        F
      );
      var ye = (s & 62914560) === s ? ps - Al() : (s & 4194048) === s ? _i - Al() : 0;
      if (ye = Pn(
        F,
        ye
      ), ye !== null) {
        Wn = s, l.cancelPendingCommit = ye(
          Ag.bind(
            null,
            l,
            n,
            s,
            u,
            c,
            r,
            m,
            v,
            T,
            J,
            F,
            null,
            B,
            w
          )
        ), zi(l, s, m, !N);
        return;
      }
    }
    Ag(
      l,
      n,
      s,
      u,
      c,
      r,
      m,
      v,
      T
    );
  }
  function Eh(l) {
    for (var n = l; ; ) {
      var u = n.tag;
      if ((u === 0 || u === 11 || u === 15) && n.flags & 16384 && (u = n.updateQueue, u !== null && (u = u.stores, u !== null)))
        for (var c = 0; c < u.length; c++) {
          var r = u[c], s = r.getSnapshot;
          r = r.value;
          try {
            if (!Ha(s(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (u = n.child, n.subtreeFlags & 16384 && u !== null)
        u.return = n, n = u;
      else {
        if (n === l) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === l) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function zi(l, n, u, c) {
    n &= ~np, n &= ~Qu, l.suspendedLanes |= n, l.pingedLanes &= ~n, c && (l.warmLanes |= n), c = l.expirationTimes;
    for (var r = n; 0 < r; ) {
      var s = 31 - Cl(r), m = 1 << s;
      c[s] = -1, r &= ~m;
    }
    u !== 0 && Oc(l, u, n);
  }
  function vs() {
    return (pt & 6) === 0 ? (Ts(0), !1) : !0;
  }
  function bs() {
    if (lt !== null) {
      if (Tt === 0)
        var l = lt.return;
      else
        l = lt, Zn = Pi = null, Fc(l), uc = null, Jc = 0, l = lt;
      for (; l !== null; )
        Ky(l.alternate, l), l = l.return;
      lt = null;
    }
  }
  function pf(l, n) {
    var u = l.timeoutHandle;
    u !== -1 && (l.timeoutHandle = -1, Yh(u)), u = l.cancelPendingCommit, u !== null && (l.cancelPendingCommit = null, u()), Wn = 0, bs(), Bt = l, lt = u = an(l.current, null), ot = n, Tt = 0, Qa = null, we = !1, sc = ge(l, n), ys = !1, dc = La = np = Qu = Cn = Ft = 0, Va = rl = null, Un = !1, (n & 8) !== 0 && (n |= n & 32);
    var c = l.entangledLanes;
    if (c !== 0)
      for (l = l.entanglements, c &= n; 0 < c; ) {
        var r = 31 - Cl(c), s = 1 << r;
        n |= l[r], c &= ~s;
      }
    return Xu = n, tn(), u;
  }
  function gf(l, n) {
    Qe = null, L.H = rf, n === Jn || n === lc ? (n = sy(), Tt = 3) : n === Br ? (n = sy(), Tt = 4) : Tt = n === Gy ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, Qa = n, lt === null && (Ft = 1, sf(
      l,
      nn(n, l.current)
    ));
  }
  function vf() {
    var l = ia.current;
    return l === null ? !0 : (ot & 4194048) === ot ? wa === null : (ot & 62914560) === ot || (ot & 536870912) !== 0 ? l === wa : !1;
  }
  function vg() {
    var l = L.H;
    return L.H = rf, l === null ? rf : l;
  }
  function bg() {
    var l = L.A;
    return L.A = ap, l;
  }
  function Th() {
    Ft = 4, we || (ot & 4194048) !== ot && ia.current !== null || (sc = !0), (Cn & 134217727) === 0 && (Qu & 134217727) === 0 || Bt === null || zi(
      Bt,
      ot,
      La,
      !1
    );
  }
  function op(l, n, u) {
    var c = pt;
    pt |= 2;
    var r = vg(), s = bg();
    (Bt !== l || ot !== n) && (Dt = null, pf(l, n)), n = !1;
    var m = Ft;
    e: do
      try {
        if (Tt !== 0 && lt !== null) {
          var v = lt, T = Qa;
          switch (Tt) {
            case 8:
              bs(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ia.current === null && (n = !0);
              var N = Tt;
              if (Tt = 0, Qa = null, bf(l, v, T, N), u && sc) {
                m = 0;
                break e;
              }
              break;
            default:
              N = Tt, Tt = 0, Qa = null, bf(l, v, T, N);
          }
        }
        Sg(), m = Ft;
        break;
      } catch (J) {
        gf(l, J);
      }
    while (!0);
    return n && l.shellSuspendCounter++, Zn = Pi = null, pt = c, L.H = r, L.A = s, lt === null && (Bt = null, ot = 0, tn()), m;
  }
  function Sg() {
    for (; lt !== null; ) Di(lt);
  }
  function nb(l, n) {
    var u = pt;
    pt |= 2;
    var c = vg(), r = bg();
    Bt !== l || ot !== n ? (Dt = null, gs = Al() + 500, pf(l, n)) : sc = ge(
      l,
      n
    );
    e: do
      try {
        if (Tt !== 0 && lt !== null) {
          n = lt;
          var s = Qa;
          t: switch (Tt) {
            case 1:
              Tt = 0, Qa = null, bf(l, n, s, 1);
              break;
            case 2:
            case 9:
              if (qr(s)) {
                Tt = 0, Qa = null, Tg(n);
                break;
              }
              n = function() {
                Tt !== 2 && Tt !== 9 || Bt !== l || (Tt = 7), Fn(l);
              }, s.then(n, n);
              break e;
            case 3:
              Tt = 7;
              break e;
            case 4:
              Tt = 5;
              break e;
            case 7:
              qr(s) ? (Tt = 0, Qa = null, Tg(n)) : (Tt = 0, Qa = null, bf(l, n, s, 7));
              break;
            case 5:
              var m = null;
              switch (lt.tag) {
                case 26:
                  m = lt.memoizedState;
                case 5:
                case 27:
                  var v = lt;
                  if (m ? Zh(m) : v.stateNode.complete) {
                    Tt = 0, Qa = null;
                    var T = v.sibling;
                    if (T !== null) lt = T;
                    else {
                      var N = v.return;
                      N !== null ? (lt = N, Ss(N)) : lt = null;
                    }
                    break t;
                  }
              }
              Tt = 0, Qa = null, bf(l, n, s, 5);
              break;
            case 6:
              Tt = 0, Qa = null, bf(l, n, s, 6);
              break;
            case 8:
              bs(), Ft = 6;
              break e;
            default:
              throw Error(j(462));
          }
        }
        Eg();
        break;
      } catch (J) {
        gf(l, J);
      }
    while (!0);
    return Zn = Pi = null, L.H = c, L.A = r, pt = u, lt !== null ? 0 : (Bt = null, ot = 0, tn(), Ft);
  }
  function Eg() {
    for (; lt !== null && !jo(); )
      Di(lt);
  }
  function Di(l) {
    var n = cs(l.alternate, l, Xu);
    l.memoizedProps = l.pendingProps, n === null ? Ss(l) : lt = n;
  }
  function Tg(l) {
    var n = l, u = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = Vy(
          u,
          n,
          n.pendingProps,
          n.type,
          void 0,
          ot
        );
        break;
      case 11:
        n = Vy(
          u,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          ot
        );
        break;
      case 5:
        Fc(n);
      default:
        Ky(u, n), n = lt = P0(n, Xu), n = cs(u, n, Xu);
    }
    l.memoizedProps = l.pendingProps, n === null ? Ss(l) : lt = n;
  }
  function bf(l, n, u, c) {
    Zn = Pi = null, Fc(n), uc = null, Jc = 0;
    var r = n.return;
    try {
      if (og(
        l,
        r,
        n,
        u,
        ot
      )) {
        Ft = 1, sf(
          l,
          nn(u, l.current)
        ), lt = null;
        return;
      }
    } catch (s) {
      if (r !== null) throw lt = r, s;
      Ft = 1, sf(
        l,
        nn(u, l.current)
      ), lt = null;
      return;
    }
    n.flags & 32768 ? (ct || c === 1 ? l = !0 : sc || (ot & 536870912) !== 0 ? l = !1 : (we = l = !0, (c === 2 || c === 9 || c === 3 || c === 6) && (c = ia.current, c !== null && c.tag === 13 && (c.flags |= 16384))), fp(n, l)) : Ss(n);
  }
  function Ss(l) {
    var n = l;
    do {
      if ((n.flags & 32768) !== 0) {
        fp(
          n,
          we
        );
        return;
      }
      l = n.return;
      var u = al(
        n.alternate,
        n,
        Xu
      );
      if (u !== null) {
        lt = u;
        return;
      }
      if (n = n.sibling, n !== null) {
        lt = n;
        return;
      }
      lt = n = l;
    } while (n !== null);
    Ft === 0 && (Ft = 5);
  }
  function fp(l, n) {
    do {
      var u = sg(l.alternate, l);
      if (u !== null) {
        u.flags &= 32767, lt = u;
        return;
      }
      if (u = l.return, u !== null && (u.flags |= 32768, u.subtreeFlags = 0, u.deletions = null), !n && (l = l.sibling, l !== null)) {
        lt = l;
        return;
      }
      lt = l = u;
    } while (l !== null);
    Ft = 6, lt = null;
  }
  function Ag(l, n, u, c, r, s, m, v, T) {
    l.cancelPendingCommit = null;
    do
      Ah();
    while (st !== 0);
    if ((pt & 6) !== 0) throw Error(j(327));
    if (n !== null) {
      if (n === l.current) throw Error(j(177));
      if (s = n.lanes | n.childLanes, s |= ga, sd(
        l,
        u,
        s,
        m,
        v,
        T
      ), l === Bt && (lt = Bt = null, ot = 0), fo = n, hc = l, Wn = u, bh = s, Za = r, up = c, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, Mg(wi, function() {
        return Oh(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), c = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || c) {
        c = L.T, L.T = null, r = q.p, q.p = 2, m = pt, pt |= 4;
        try {
          ab(l, n, u);
        } finally {
          pt = m, q.p = r, L.T = c;
        }
      }
      st = 1, Og(), _g(), zg();
    }
  }
  function Og() {
    if (st === 1) {
      st = 0;
      var l = hc, n = fo, u = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || u) {
        u = L.T, L.T = null;
        var c = q.p;
        q.p = 2;
        var r = pt;
        pt |= 4;
        try {
          Et(n, l);
          var s = Bh, m = Gc(l.containerInfo), v = s.focusedElem, T = s.selectionRange;
          if (m !== v && v && v.ownerDocument && ay(
            v.ownerDocument.documentElement,
            v
          )) {
            if (T !== null && di(v)) {
              var N = T.start, J = T.end;
              if (J === void 0 && (J = N), "selectionStart" in v)
                v.selectionStart = N, v.selectionEnd = Math.min(
                  J,
                  v.value.length
                );
              else {
                var F = v.ownerDocument || document, B = F && F.defaultView || window;
                if (B.getSelection) {
                  var w = B.getSelection(), ye = v.textContent.length, De = Math.min(T.start, ye), qt = T.end === void 0 ? De : Math.min(T.end, ye);
                  !w.extend && De > qt && (m = qt, qt = De, De = m);
                  var C = ly(
                    v,
                    De
                  ), D = ly(
                    v,
                    qt
                  );
                  if (C && D && (w.rangeCount !== 1 || w.anchorNode !== C.node || w.anchorOffset !== C.offset || w.focusNode !== D.node || w.focusOffset !== D.offset)) {
                    var H = F.createRange();
                    H.setStart(C.node, C.offset), w.removeAllRanges(), De > qt ? (w.addRange(H), w.extend(D.node, D.offset)) : (H.setEnd(D.node, D.offset), w.addRange(H));
                  }
                }
              }
            }
            for (F = [], w = v; w = w.parentNode; )
              w.nodeType === 1 && F.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof v.focus == "function" && v.focus(), v = 0; v < F.length; v++) {
              var $ = F[v];
              $.element.scrollLeft = $.left, $.element.scrollTop = $.top;
            }
          }
          Ui = !!Rs, Bh = Rs = null;
        } finally {
          pt = r, q.p = c, L.T = u;
        }
      }
      l.current = n, st = 2;
    }
  }
  function _g() {
    if (st === 2) {
      st = 0;
      var l = hc, n = fo, u = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || u) {
        u = L.T, L.T = null;
        var c = q.p;
        q.p = 2;
        var r = pt;
        pt |= 4;
        try {
          io(l, n.alternate, n);
        } finally {
          pt = r, q.p = c, L.T = u;
        }
      }
      st = 3;
    }
  }
  function zg() {
    if (st === 4 || st === 3) {
      st = 0, cu();
      var l = hc, n = fo, u = Wn, c = up;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? st = 5 : (st = 0, fo = hc = null, Dg(l, l.pendingLanes));
      var r = l.pendingLanes;
      if (r === 0 && (Lu = null), dd(u), n = n.stateNode, vl && typeof vl.onCommitFiberRoot == "function")
        try {
          vl.onCommitFiberRoot(
            wn,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        n = L.T, r = q.p, q.p = 2, L.T = null;
        try {
          for (var s = l.onRecoverableError, m = 0; m < c.length; m++) {
            var v = c[m];
            s(v.value, {
              componentStack: v.stack
            });
          }
        } finally {
          L.T = n, q.p = r;
        }
      }
      (Wn & 3) !== 0 && Ah(), Fn(l), r = l.pendingLanes, (u & 261930) !== 0 && (r & 42) !== 0 ? l === Sh ? ro++ : (ro = 0, Sh = l) : ro = 0, Ts(0);
    }
  }
  function Dg(l, n) {
    (l.pooledCacheLanes &= n) === 0 && (n = l.pooledCache, n != null && (l.pooledCache = null, Zc(n)));
  }
  function Ah() {
    return Og(), _g(), zg(), Oh();
  }
  function Oh() {
    if (st !== 5) return !1;
    var l = hc, n = bh;
    bh = 0;
    var u = dd(Wn), c = L.T, r = q.p;
    try {
      q.p = 32 > u ? 32 : u, L.T = null, u = Za, Za = null;
      var s = hc, m = Wn;
      if (st = 0, fo = hc = null, Wn = 0, (pt & 6) !== 0) throw Error(j(331));
      var v = pt;
      if (pt |= 4, tp(s.current), ep(
        s,
        s.current,
        m,
        u
      ), pt = v, Ts(0, !1), vl && typeof vl.onPostCommitFiberRoot == "function")
        try {
          vl.onPostCommitFiberRoot(wn, s);
        } catch {
        }
      return !0;
    } finally {
      q.p = r, L.T = c, Dg(l, n);
    }
  }
  function Rg(l, n, u) {
    n = nn(u, n), n = df(l.stateNode, n, 2), l = gi(l, n, 2), l !== null && (Ra(l, 2), Fn(l));
  }
  function xt(l, n, u) {
    if (l.tag === 3)
      Rg(l, l, u);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Rg(
            n,
            l,
            u
          );
          break;
        } else if (n.tag === 1) {
          var c = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (Lu === null || !Lu.has(c))) {
            l = nn(u, l), u = cg(2), c = gi(n, u, 2), c !== null && (Yy(
              u,
              c,
              n,
              l
            ), Ra(c, 2), Fn(c));
            break;
          }
        }
        n = n.return;
      }
  }
  function _h(l, n, u) {
    var c = l.pingCache;
    if (c === null) {
      c = l.pingCache = new pg();
      var r = /* @__PURE__ */ new Set();
      c.set(n, r);
    } else
      r = c.get(n), r === void 0 && (r = /* @__PURE__ */ new Set(), c.set(n, r));
    r.has(u) || (ys = !0, r.add(u), l = rp.bind(null, l, n, u), n.then(l, l));
  }
  function rp(l, n, u) {
    var c = l.pingCache;
    c !== null && c.delete(n), l.pingedLanes |= l.suspendedLanes & u, l.warmLanes &= ~u, Bt === l && (ot & u) === u && (Ft === 4 || Ft === 3 && (ot & 62914560) === ot && 300 > Al() - ps ? (pt & 2) === 0 && pf(l, 0) : np |= u, dc === ot && (dc = 0)), Fn(l);
  }
  function zh(l, n) {
    n === 0 && (n = Ge()), l = aa(l, n), l !== null && (Ra(l, n), Fn(l));
  }
  function ub(l) {
    var n = l.memoizedState, u = 0;
    n !== null && (u = n.retryLane), zh(l, u);
  }
  function fn(l, n) {
    var u = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var c = l.stateNode, r = l.memoizedState;
        r !== null && (u = r.retryLane);
        break;
      case 19:
        c = l.stateNode;
        break;
      case 22:
        c = l.stateNode._retryCache;
        break;
      default:
        throw Error(j(314));
    }
    c !== null && c.delete(n), zh(l, u);
  }
  function Mg(l, n) {
    return tr(l, n);
  }
  var Es = null, mc = null, Dh = !1, Rh = !1, sp = !1, yc = 0;
  function Fn(l) {
    l !== mc && l.next === null && (mc === null ? Es = mc = l : mc = mc.next = l), Rh = !0, Dh || (Dh = !0, Sf());
  }
  function Ts(l, n) {
    if (!sp && Rh) {
      sp = !0;
      do
        for (var u = !1, c = Es; c !== null; ) {
          if (l !== 0) {
            var r = c.pendingLanes;
            if (r === 0) var s = 0;
            else {
              var m = c.suspendedLanes, v = c.pingedLanes;
              s = (1 << 31 - Cl(42 | l) + 1) - 1, s &= r & ~(m & ~v), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (u = !0, _s(c, s));
          } else
            s = ot, s = je(
              c,
              c === Bt ? s : 0,
              c.cancelPendingCommit !== null || c.timeoutHandle !== -1
            ), (s & 3) === 0 || ge(c, s) || (u = !0, _s(c, s));
          c = c.next;
        }
      while (u);
      sp = !1;
    }
  }
  function As() {
    Os();
  }
  function Os() {
    Rh = Dh = !1;
    var l = 0;
    yc !== 0 && jg() && (l = yc);
    for (var n = Al(), u = null, c = Es; c !== null; ) {
      var r = c.next, s = dp(c, n);
      s === 0 ? (c.next = null, u === null ? Es = r : u.next = r, r === null && (mc = u)) : (u = c, (l !== 0 || (s & 3) !== 0) && (Rh = !0)), c = r;
    }
    st !== 0 && st !== 5 || Ts(l), yc !== 0 && (yc = 0);
  }
  function dp(l, n) {
    for (var u = l.suspendedLanes, c = l.pingedLanes, r = l.expirationTimes, s = l.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - Cl(s), v = 1 << m, T = r[m];
      T === -1 ? ((v & u) === 0 || (v & c) !== 0) && (r[m] = rt(v, n)) : T <= n && (l.expiredLanes |= v), s &= ~v;
    }
    if (n = Bt, u = ot, u = je(
      l,
      l === n ? u : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), c = l.callbackNode, u === 0 || l === n && (Tt === 2 || Tt === 9) || l.cancelPendingCommit !== null)
      return c !== null && c !== null && pe(c), l.callbackNode = null, l.callbackPriority = 0;
    if ((u & 3) === 0 || ge(l, u)) {
      if (n = u & -u, n === l.callbackPriority) return n;
      switch (c !== null && pe(c), dd(u)) {
        case 2:
        case 8:
          u = Bo;
          break;
        case 32:
          u = wi;
          break;
        case 268435456:
          u = ar;
          break;
        default:
          u = wi;
      }
      return c = hp.bind(null, l), u = tr(u, c), l.callbackPriority = n, l.callbackNode = u, n;
    }
    return c !== null && c !== null && pe(c), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function hp(l, n) {
    if (st !== 0 && st !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var u = l.callbackNode;
    if (Ah() && l.callbackNode !== u)
      return null;
    var c = ot;
    return c = je(
      l,
      l === Bt ? c : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), c === 0 ? null : (cp(l, c, n), dp(l, Al()), l.callbackNode != null && l.callbackNode === u ? hp.bind(null, l) : null);
  }
  function _s(l, n) {
    if (Ah()) return null;
    cp(l, n, !0);
  }
  function Sf() {
    _f(function() {
      (pt & 6) !== 0 ? tr(
        lr,
        As
      ) : Os();
    });
  }
  function so() {
    if (yc === 0) {
      var l = ec;
      l === 0 && (l = M, M <<= 1, (M & 261888) === 0 && (M = 256)), yc = l;
    }
    return yc;
  }
  function mp(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Vi("" + l);
  }
  function Cg(l, n) {
    var u = n.ownerDocument.createElement("input");
    return u.name = n.name, u.value = n.value, l.id && u.setAttribute("form", l.id), n.parentNode.insertBefore(u, n), l = new FormData(l), u.parentNode.removeChild(u), l;
  }
  function Ef(l, n, u, c, r) {
    if (n === "submit" && u && u.stateNode === r) {
      var s = mp(
        (r[Kt] || null).action
      ), m = c.submitter;
      m && (n = (n = m[Kt] || null) ? mp(n.formAction) : m.getAttribute("formAction"), n !== null && (s = n, m = null));
      var v = new gr(
        "action",
        "action",
        null,
        c,
        r
      );
      l.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (c.defaultPrevented) {
                if (yc !== 0) {
                  var T = m ? Cg(r, m) : new FormData(r);
                  ch(
                    u,
                    {
                      pending: !0,
                      data: T,
                      method: r.method,
                      action: s
                    },
                    null,
                    T
                  );
                }
              } else
                typeof s == "function" && (v.preventDefault(), T = m ? Cg(r, m) : new FormData(r), ch(
                  u,
                  {
                    pending: !0,
                    data: T,
                    method: r.method,
                    action: s
                  },
                  s,
                  T
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var ho = 0; ho < Qn.length; ho++) {
    var Mh = Qn[ho], Ch = Mh.toLowerCase(), yp = Mh[0].toUpperCase() + Mh.slice(1);
    xa(
      Ch,
      "on" + yp
    );
  }
  xa(Xt, "onAnimationEnd"), xa(Or, "onAnimationIteration"), xa(uy, "onAnimationStart"), xa("dblclick", "onDoubleClick"), xa("focusin", "onFocus"), xa("focusout", "onBlur"), xa(iy, "onTransitionRun"), xa(wc, "onTransitionStart"), xa(_r, "onTransitionCancel"), xa(Xn, "onTransitionEnd"), Cc("onMouseEnter", ["mouseout", "mouseover"]), Cc("onMouseLeave", ["mouseout", "mouseover"]), Cc("onPointerEnter", ["pointerout", "pointerover"]), Cc("onPointerLeave", ["pointerout", "pointerover"]), Ia(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ia(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ia("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ia(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ia(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ia(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Ug = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mo)
  );
  function pp(l, n) {
    n = (n & 4) !== 0;
    for (var u = 0; u < l.length; u++) {
      var c = l[u], r = c.event;
      c = c.listeners;
      e: {
        var s = void 0;
        if (n)
          for (var m = c.length - 1; 0 <= m; m--) {
            var v = c[m], T = v.instance, N = v.currentTarget;
            if (v = v.listener, T !== s && r.isPropagationStopped())
              break e;
            s = v, r.currentTarget = N;
            try {
              s(r);
            } catch (J) {
              Ii(J);
            }
            r.currentTarget = null, s = T;
          }
        else
          for (m = 0; m < c.length; m++) {
            if (v = c[m], T = v.instance, N = v.currentTarget, v = v.listener, T !== s && r.isPropagationStopped())
              break e;
            s = v, r.currentTarget = N;
            try {
              s(r);
            } catch (J) {
              Ii(J);
            }
            r.currentTarget = null, s = T;
          }
      }
    }
  }
  function ut(l, n) {
    var u = n[cr];
    u === void 0 && (u = n[cr] = /* @__PURE__ */ new Set());
    var c = l + "__bubble";
    u.has(c) || (zs(n, l, 2, !1), u.add(c));
  }
  function Uh(l, n, u) {
    var c = 0;
    n && (c |= 4), zs(
      u,
      l,
      c,
      n
    );
  }
  var Hh = "_reactListening" + Math.random().toString(36).slice(2);
  function gp(l) {
    if (!l[Hh]) {
      l[Hh] = !0, Ca.forEach(function(u) {
        u !== "selectionchange" && (Ug.has(u) || Uh(u, !1, l), Uh(u, !0, l));
      });
      var n = l.nodeType === 9 ? l : l.ownerDocument;
      n === null || n[Hh] || (n[Hh] = !0, Uh("selectionchange", !1, n));
    }
  }
  function zs(l, n, u, c) {
    switch (Bs(n)) {
      case 2:
        var r = ra;
        break;
      case 8:
        r = Ju;
        break;
      default:
        r = jn;
    }
    u = r.bind(
      null,
      n,
      u,
      l
    ), r = void 0, !Lm || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (r = !0), c ? r !== void 0 ? l.addEventListener(n, u, {
      capture: !0,
      passive: r
    }) : l.addEventListener(n, u, !0) : r !== void 0 ? l.addEventListener(n, u, {
      passive: r
    }) : l.addEventListener(n, u, !1);
  }
  function Tf(l, n, u, c, r) {
    var s = c;
    if ((n & 1) === 0 && (n & 2) === 0 && c !== null)
      e: for (; ; ) {
        if (c === null) return;
        var m = c.tag;
        if (m === 3 || m === 4) {
          var v = c.stateNode.containerInfo;
          if (v === r) break;
          if (m === 4)
            for (m = c.return; m !== null; ) {
              var T = m.tag;
              if ((T === 3 || T === 4) && m.stateNode.containerInfo === r)
                return;
              m = m.return;
            }
          for (; v !== null; ) {
            if (m = zc(v), m === null) return;
            if (T = m.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              c = s = m;
              continue e;
            }
            v = v.parentNode;
          }
        }
        c = c.return;
      }
    yr(function() {
      var N = s, J = gd(u), F = [];
      e: {
        var B = I0.get(l);
        if (B !== void 0) {
          var w = gr, ye = l;
          switch (l) {
            case "keypress":
              if (pr(u) === 0) break e;
            case "keydown":
            case "keyup":
              w = Ad;
              break;
            case "focusin":
              ye = "focus", w = Td;
              break;
            case "focusout":
              ye = "blur", w = Td;
              break;
            case "beforeblur":
            case "afterblur":
              w = Td;
              break;
            case "click":
              if (u.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              w = G0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = w0;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = Iv;
              break;
            case Xt:
            case Or:
            case uy:
              w = Km;
              break;
            case Xn:
              w = J0;
              break;
            case "scroll":
            case "scrollend":
              w = Y0;
              break;
            case "wheel":
              w = km;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Nc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = _d;
              break;
            case "toggle":
            case "beforetoggle":
              w = K0;
          }
          var De = (n & 4) !== 0, qt = !De && (l === "scroll" || l === "scrollend"), C = De ? B !== null ? B + "Capture" : null : B;
          De = [];
          for (var D = N, H; D !== null; ) {
            var $ = D;
            if (H = $.stateNode, $ = $.tag, $ !== 5 && $ !== 26 && $ !== 27 || H === null || C === null || ($ = Lo(D, C), $ != null && De.push(
              Ds(D, $, H)
            )), qt) break;
            D = D.return;
          }
          0 < De.length && (B = new w(
            B,
            ye,
            null,
            u,
            J
          ), F.push({ event: B, listeners: De }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (B = l === "mouseover" || l === "pointerover", w = l === "mouseout" || l === "pointerout", B && u !== mr && (ye = u.relatedTarget || u.fromElement) && (zc(ye) || ye[_c]))
            break e;
          if ((w || B) && (B = J.window === J ? J : (B = J.ownerDocument) ? B.defaultView || B.parentWindow : window, w ? (ye = u.relatedTarget || u.toElement, w = N, ye = ye ? zc(ye) : null, ye !== null && (qt = Ue(ye), De = ye.tag, ye !== qt || De !== 5 && De !== 27 && De !== 6) && (ye = null)) : (w = null, ye = N), w !== ye)) {
            if (De = G0, $ = "onMouseLeave", C = "onMouseEnter", D = "mouse", (l === "pointerout" || l === "pointerover") && (De = _d, $ = "onPointerLeave", C = "onPointerEnter", D = "pointer"), qt = w == null ? B : Go(w), H = ye == null ? B : Go(ye), B = new De(
              $,
              D + "leave",
              w,
              u,
              J
            ), B.target = qt, B.relatedTarget = H, $ = null, zc(J) === N && (De = new De(
              C,
              D + "enter",
              ye,
              u,
              J
            ), De.target = H, De.relatedTarget = qt, $ = De), qt = $, w && ye)
              t: {
                for (De = Hg, C = w, D = ye, H = 0, $ = C; $; $ = De($))
                  H++;
                $ = 0;
                for (var Ee = D; Ee; Ee = De(Ee))
                  $++;
                for (; 0 < H - $; )
                  C = De(C), H--;
                for (; 0 < $ - H; )
                  D = De(D), $--;
                for (; H--; ) {
                  if (C === D || D !== null && C === D.alternate) {
                    De = C;
                    break t;
                  }
                  C = De(C), D = De(D);
                }
                De = null;
              }
            else De = null;
            w !== null && vp(
              F,
              B,
              w,
              De,
              !1
            ), ye !== null && qt !== null && vp(
              F,
              qt,
              ye,
              De,
              !0
            );
          }
        }
        e: {
          if (B = N ? Go(N) : window, w = B.nodeName && B.nodeName.toLowerCase(), w === "select" || w === "input" && B.type === "file")
            var gt = Md;
          else if (Dd(B))
            if (Pm)
              gt = Ki;
            else {
              gt = W0;
              var ve = ty;
            }
          else
            w = B.nodeName, !w || w.toLowerCase() !== "input" || B.type !== "checkbox" && B.type !== "radio" ? N && Xm(N.elementType) && (gt = Md) : gt = F0;
          if (gt && (gt = gt(l, N))) {
            yu(
              F,
              gt,
              u,
              J
            );
            break e;
          }
          ve && ve(l, B, N), l === "focusout" && N && B.type === "number" && N.memoizedProps.value != null && Xo(B, "number", B.value);
        }
        switch (ve = N ? Go(N) : window, l) {
          case "focusin":
            (Dd(ve) || ve.contentEditable === "true") && (vu = ve, Tr = N, ki = null);
            break;
          case "focusout":
            ki = Tr = vu = null;
            break;
          case "mousedown":
            bu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bu = !1, Su(F, u, J);
            break;
          case "selectionchange":
            if (ny) break;
          case "keydown":
          case "keyup":
            Su(F, u, J);
        }
        var Ve;
        if (Zo)
          e: {
            switch (l) {
              case "compositionstart":
                var et = "onCompositionStart";
                break e;
              case "compositionend":
                et = "onCompositionEnd";
                break e;
              case "compositionupdate":
                et = "onCompositionUpdate";
                break e;
            }
            et = void 0;
          }
        else
          Bc ? Ji(l, u) && (et = "onCompositionEnd") : l === "keydown" && u.keyCode === 229 && (et = "onCompositionStart");
        et && (Ll && u.locale !== "ko" && (Bc || et !== "onCompositionStart" ? et === "onCompositionEnd" && Bc && (Ve = q0()) : (ri = J, vd = "value" in ri ? ri.value : ri.textContent, Bc = !0)), ve = xh(N, et), 0 < ve.length && (et = new En(
          et,
          l,
          null,
          u,
          J
        ), F.push({ event: et, listeners: ve }), Ve ? et.data = Ve : (Ve = zd(u), Ve !== null && (et.data = Ve)))), (Ve = Fm ? $0(l, u) : k0(l, u)) && (et = xh(N, "onBeforeInput"), 0 < et.length && (ve = new En(
          "onBeforeInput",
          "beforeinput",
          null,
          u,
          J
        ), F.push({
          event: ve,
          listeners: et
        }), ve.data = Ve)), Ef(
          F,
          l,
          N,
          u,
          J
        );
      }
      pp(F, n);
    });
  }
  function Ds(l, n, u) {
    return {
      instance: l,
      listener: n,
      currentTarget: u
    };
  }
  function xh(l, n) {
    for (var u = n + "Capture", c = []; l !== null; ) {
      var r = l, s = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || s === null || (r = Lo(l, u), r != null && c.unshift(
        Ds(l, r, s)
      ), r = Lo(l, n), r != null && c.push(
        Ds(l, r, s)
      )), l.tag === 3) return c;
      l = l.return;
    }
    return [];
  }
  function Hg(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function vp(l, n, u, c, r) {
    for (var s = n._reactName, m = []; u !== null && u !== c; ) {
      var v = u, T = v.alternate, N = v.stateNode;
      if (v = v.tag, T !== null && T === c) break;
      v !== 5 && v !== 26 && v !== 27 || N === null || (T = N, r ? (N = Lo(u, s), N != null && m.unshift(
        Ds(u, N, T)
      )) : r || (N = Lo(u, s), N != null && m.push(
        Ds(u, N, T)
      ))), u = u.return;
    }
    m.length !== 0 && l.push({ event: n, listeners: m });
  }
  var bp = /\r\n?/g, xg = /\u0000|\uFFFD/g;
  function Nh(l) {
    return (typeof l == "string" ? l : "" + l).replace(bp, `
`).replace(xg, "");
  }
  function Sp(l, n) {
    return n = Nh(n), Nh(l) === n;
  }
  function Nt(l, n, u, c, r, s) {
    switch (u) {
      case "children":
        typeof c == "string" ? n === "body" || n === "textarea" && c === "" || Uc(l, c) : (typeof c == "number" || typeof c == "bigint") && n !== "body" && Uc(l, "" + c);
        break;
      case "className":
        wo(l, "class", c);
        break;
      case "tabIndex":
        wo(l, "tabindex", c);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wo(l, u, c);
        break;
      case "style":
        B0(l, c, s);
        break;
      case "data":
        if (n !== "object") {
          wo(l, "data", c);
          break;
        }
      case "src":
      case "href":
        if (c === "" && (n !== "a" || u !== "href")) {
          l.removeAttribute(u);
          break;
        }
        if (c == null || typeof c == "function" || typeof c == "symbol" || typeof c == "boolean") {
          l.removeAttribute(u);
          break;
        }
        c = Vi("" + c), l.setAttribute(u, c);
        break;
      case "action":
      case "formAction":
        if (typeof c == "function") {
          l.setAttribute(
            u,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (u === "formAction" ? (n !== "input" && Nt(l, n, "name", r.name, r, null), Nt(
            l,
            n,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Nt(
            l,
            n,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Nt(
            l,
            n,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Nt(l, n, "encType", r.encType, r, null), Nt(l, n, "method", r.method, r, null), Nt(l, n, "target", r.target, r, null)));
        if (c == null || typeof c == "symbol" || typeof c == "boolean") {
          l.removeAttribute(u);
          break;
        }
        c = Vi("" + c), l.setAttribute(u, c);
        break;
      case "onClick":
        c != null && (l.onclick = Ql);
        break;
      case "onScroll":
        c != null && ut("scroll", l);
        break;
      case "onScrollEnd":
        c != null && ut("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(j(61));
          if (u = c.__html, u != null) {
            if (r.children != null) throw Error(j(60));
            l.innerHTML = u;
          }
        }
        break;
      case "multiple":
        l.multiple = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "muted":
        l.muted = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (c == null || typeof c == "function" || typeof c == "boolean" || typeof c == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        u = Vi("" + c), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          u
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        c != null && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, "" + c) : l.removeAttribute(u);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        c && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, "") : l.removeAttribute(u);
        break;
      case "capture":
      case "download":
        c === !0 ? l.setAttribute(u, "") : c !== !1 && c != null && typeof c != "function" && typeof c != "symbol" ? l.setAttribute(u, c) : l.removeAttribute(u);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        c != null && typeof c != "function" && typeof c != "symbol" && !isNaN(c) && 1 <= c ? l.setAttribute(u, c) : l.removeAttribute(u);
        break;
      case "rowSpan":
      case "start":
        c == null || typeof c == "function" || typeof c == "symbol" || isNaN(c) ? l.removeAttribute(u) : l.setAttribute(u, c);
        break;
      case "popover":
        ut("beforetoggle", l), ut("toggle", l), oi(l, "popover", c);
        break;
      case "xlinkActuate":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          c
        );
        break;
      case "xlinkArcrole":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          c
        );
        break;
      case "xlinkRole":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          c
        );
        break;
      case "xlinkShow":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          c
        );
        break;
      case "xlinkTitle":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          c
        );
        break;
      case "xlinkType":
        fi(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          c
        );
        break;
      case "xmlBase":
        fi(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          c
        );
        break;
      case "xmlLang":
        fi(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          c
        );
        break;
      case "xmlSpace":
        fi(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          c
        );
        break;
      case "is":
        oi(l, "is", c);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < u.length) || u[0] !== "o" && u[0] !== "O" || u[1] !== "n" && u[1] !== "N") && (u = kv.get(u) || u, oi(l, u, c));
    }
  }
  function Ep(l, n, u, c, r, s) {
    switch (u) {
      case "style":
        B0(l, c, s);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c))
            throw Error(j(61));
          if (u = c.__html, u != null) {
            if (r.children != null) throw Error(j(60));
            l.innerHTML = u;
          }
        }
        break;
      case "children":
        typeof c == "string" ? Uc(l, c) : (typeof c == "number" || typeof c == "bigint") && Uc(l, "" + c);
        break;
      case "onScroll":
        c != null && ut("scroll", l);
        break;
      case "onScrollEnd":
        c != null && ut("scrollend", l);
        break;
      case "onClick":
        c != null && (l.onclick = Ql);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Mc.hasOwnProperty(u))
          e: {
            if (u[0] === "o" && u[1] === "n" && (r = u.endsWith("Capture"), n = u.slice(2, r ? u.length - 7 : void 0), s = l[Kt] || null, s = s != null ? s[u] : null, typeof s == "function" && l.removeEventListener(n, s, r), typeof c == "function")) {
              typeof s != "function" && s !== null && (u in l ? l[u] = null : l.hasAttribute(u) && l.removeAttribute(u)), l.addEventListener(n, c, r);
              break e;
            }
            u in l ? l[u] = c : c === !0 ? l.setAttribute(u, "") : oi(l, u, c);
          }
    }
  }
  function kl(l, n, u) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ut("error", l), ut("load", l);
        var c = !1, r = !1, s;
        for (s in u)
          if (u.hasOwnProperty(s)) {
            var m = u[s];
            if (m != null)
              switch (s) {
                case "src":
                  c = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(j(137, n));
                default:
                  Nt(l, n, s, m, u, null);
              }
          }
        r && Nt(l, n, "srcSet", u.srcSet, u, null), c && Nt(l, n, "src", u.src, u, null);
        return;
      case "input":
        ut("invalid", l);
        var v = s = m = r = null, T = null, N = null;
        for (c in u)
          if (u.hasOwnProperty(c)) {
            var J = u[c];
            if (J != null)
              switch (c) {
                case "name":
                  r = J;
                  break;
                case "type":
                  m = J;
                  break;
                case "checked":
                  T = J;
                  break;
                case "defaultChecked":
                  N = J;
                  break;
                case "value":
                  s = J;
                  break;
                case "defaultValue":
                  v = J;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (J != null)
                    throw Error(j(137, n));
                  break;
                default:
                  Nt(l, n, c, J, u, null);
              }
          }
        pd(
          l,
          s,
          v,
          T,
          N,
          m,
          r,
          !1
        );
        return;
      case "select":
        ut("invalid", l), c = m = s = null;
        for (r in u)
          if (u.hasOwnProperty(r) && (v = u[r], v != null))
            switch (r) {
              case "value":
                s = v;
                break;
              case "defaultValue":
                m = v;
                break;
              case "multiple":
                c = v;
              default:
                Nt(l, n, r, v, u, null);
            }
        n = s, u = m, l.multiple = !!c, n != null ? fu(l, !!c, n, !1) : u != null && fu(l, !!c, u, !0);
        return;
      case "textarea":
        ut("invalid", l), s = r = c = null;
        for (m in u)
          if (u.hasOwnProperty(m) && (v = u[m], v != null))
            switch (m) {
              case "value":
                c = v;
                break;
              case "defaultValue":
                r = v;
                break;
              case "children":
                s = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(j(91));
                break;
              default:
                Nt(l, n, m, v, u, null);
            }
        Gm(l, c, r, s);
        return;
      case "option":
        for (T in u)
          if (u.hasOwnProperty(T) && (c = u[T], c != null))
            switch (T) {
              case "selected":
                l.selected = c && typeof c != "function" && typeof c != "symbol";
                break;
              default:
                Nt(l, n, T, c, u, null);
            }
        return;
      case "dialog":
        ut("beforetoggle", l), ut("toggle", l), ut("cancel", l), ut("close", l);
        break;
      case "iframe":
      case "object":
        ut("load", l);
        break;
      case "video":
      case "audio":
        for (c = 0; c < mo.length; c++)
          ut(mo[c], l);
        break;
      case "image":
        ut("error", l), ut("load", l);
        break;
      case "details":
        ut("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        ut("error", l), ut("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (N in u)
          if (u.hasOwnProperty(N) && (c = u[N], c != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(j(137, n));
              default:
                Nt(l, n, N, c, u, null);
            }
        return;
      default:
        if (Xm(n)) {
          for (J in u)
            u.hasOwnProperty(J) && (c = u[J], c !== void 0 && Ep(
              l,
              n,
              J,
              c,
              u,
              void 0
            ));
          return;
        }
    }
    for (v in u)
      u.hasOwnProperty(v) && (c = u[v], c != null && Nt(l, n, v, c, u, null));
  }
  function ib(l, n, u, c) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null, s = null, m = null, v = null, T = null, N = null, J = null;
        for (w in u) {
          var F = u[w];
          if (u.hasOwnProperty(w) && F != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = F;
              default:
                c.hasOwnProperty(w) || Nt(l, n, w, null, c, F);
            }
        }
        for (var B in c) {
          var w = c[B];
          if (F = u[B], c.hasOwnProperty(B) && (w != null || F != null))
            switch (B) {
              case "type":
                s = w;
                break;
              case "name":
                r = w;
                break;
              case "checked":
                N = w;
                break;
              case "defaultChecked":
                J = w;
                break;
              case "value":
                m = w;
                break;
              case "defaultValue":
                v = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(j(137, n));
                break;
              default:
                w !== F && Nt(
                  l,
                  n,
                  B,
                  w,
                  c,
                  F
                );
            }
        }
        yd(
          l,
          m,
          v,
          T,
          N,
          J,
          s,
          r
        );
        return;
      case "select":
        w = m = v = B = null;
        for (s in u)
          if (T = u[s], u.hasOwnProperty(s) && T != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                w = T;
              default:
                c.hasOwnProperty(s) || Nt(
                  l,
                  n,
                  s,
                  null,
                  c,
                  T
                );
            }
        for (r in c)
          if (s = c[r], T = u[r], c.hasOwnProperty(r) && (s != null || T != null))
            switch (r) {
              case "value":
                B = s;
                break;
              case "defaultValue":
                v = s;
                break;
              case "multiple":
                m = s;
              default:
                s !== T && Nt(
                  l,
                  n,
                  r,
                  s,
                  c,
                  T
                );
            }
        n = v, u = m, c = w, B != null ? fu(l, !!u, B, !1) : !!c != !!u && (n != null ? fu(l, !!u, n, !0) : fu(l, !!u, u ? [] : "", !1));
        return;
      case "textarea":
        w = B = null;
        for (v in u)
          if (r = u[v], u.hasOwnProperty(v) && r != null && !c.hasOwnProperty(v))
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(l, n, v, null, c, r);
            }
        for (m in c)
          if (r = c[m], s = u[m], c.hasOwnProperty(m) && (r != null || s != null))
            switch (m) {
              case "value":
                B = r;
                break;
              case "defaultValue":
                w = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(j(91));
                break;
              default:
                r !== s && Nt(l, n, m, r, c, s);
            }
        j0(l, B, w);
        return;
      case "option":
        for (var ye in u)
          if (B = u[ye], u.hasOwnProperty(ye) && B != null && !c.hasOwnProperty(ye))
            switch (ye) {
              case "selected":
                l.selected = !1;
                break;
              default:
                Nt(
                  l,
                  n,
                  ye,
                  null,
                  c,
                  B
                );
            }
        for (T in c)
          if (B = c[T], w = u[T], c.hasOwnProperty(T) && B !== w && (B != null || w != null))
            switch (T) {
              case "selected":
                l.selected = B && typeof B != "function" && typeof B != "symbol";
                break;
              default:
                Nt(
                  l,
                  n,
                  T,
                  B,
                  c,
                  w
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var De in u)
          B = u[De], u.hasOwnProperty(De) && B != null && !c.hasOwnProperty(De) && Nt(l, n, De, null, c, B);
        for (N in c)
          if (B = c[N], w = u[N], c.hasOwnProperty(N) && B !== w && (B != null || w != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(j(137, n));
                break;
              default:
                Nt(
                  l,
                  n,
                  N,
                  B,
                  c,
                  w
                );
            }
        return;
      default:
        if (Xm(n)) {
          for (var qt in u)
            B = u[qt], u.hasOwnProperty(qt) && B !== void 0 && !c.hasOwnProperty(qt) && Ep(
              l,
              n,
              qt,
              void 0,
              c,
              B
            );
          for (J in c)
            B = c[J], w = u[J], !c.hasOwnProperty(J) || B === w || B === void 0 && w === void 0 || Ep(
              l,
              n,
              J,
              B,
              c,
              w
            );
          return;
        }
    }
    for (var C in u)
      B = u[C], u.hasOwnProperty(C) && B != null && !c.hasOwnProperty(C) && Nt(l, n, C, null, c, B);
    for (F in c)
      B = c[F], w = u[F], !c.hasOwnProperty(F) || B === w || B == null && w == null || Nt(l, n, F, B, c, w);
  }
  function jh(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Tp() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, n = 0, u = performance.getEntriesByType("resource"), c = 0; c < u.length; c++) {
        var r = u[c], s = r.transferSize, m = r.initiatorType, v = r.duration;
        if (s && v && jh(m)) {
          for (m = 0, v = r.responseEnd, c += 1; c < u.length; c++) {
            var T = u[c], N = T.startTime;
            if (N > v) break;
            var J = T.transferSize, F = T.initiatorType;
            J && jh(F) && (T = T.responseEnd, m += J * (T < v ? 1 : (v - N) / (T - N)));
          }
          if (--c, n += 8 * (s + m) / (r.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return n / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Rs = null, Bh = null;
  function Ms(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function Af(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ng(l, n) {
    if (l === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && n === "foreignObject" ? 0 : l;
  }
  function qh(l, n) {
    return l === "textarea" || l === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Of = null;
  function jg() {
    var l = window.event;
    return l && l.type === "popstate" ? l === Of ? !1 : (Of = l, !0) : (Of = null, !1);
  }
  var Bg = typeof setTimeout == "function" ? setTimeout : void 0, Yh = typeof clearTimeout == "function" ? clearTimeout : void 0, Ap = typeof Promise == "function" ? Promise : void 0, _f = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ap < "u" ? function(l) {
    return Ap.resolve(null).then(l).catch(qg);
  } : Bg;
  function qg(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Vu(l) {
    return l === "head";
  }
  function Cs(l, n) {
    var u = n, c = 0;
    do {
      var r = u.nextSibling;
      if (l.removeChild(u), r && r.nodeType === 8)
        if (u = r.data, u === "/$" || u === "/&") {
          if (c === 0) {
            l.removeChild(r), Uf(n);
            return;
          }
          c--;
        } else if (u === "$" || u === "$?" || u === "$~" || u === "$!" || u === "&")
          c++;
        else if (u === "html")
          Ri(l.ownerDocument.documentElement);
        else if (u === "head") {
          u = l.ownerDocument.head, Ri(u);
          for (var s = u.firstChild; s; ) {
            var m = s.nextSibling, v = s.nodeName;
            s[Yo] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && s.rel.toLowerCase() === "stylesheet" || u.removeChild(s), s = m;
          }
        } else
          u === "body" && Ri(l.ownerDocument.body);
      u = r;
    } while (u);
    Uf(n);
  }
  function Op(l, n) {
    var u = l;
    l = 0;
    do {
      var c = u.nextSibling;
      if (u.nodeType === 1 ? n ? (u._stashedDisplay = u.style.display, u.style.display = "none") : (u.style.display = u._stashedDisplay || "", u.getAttribute("style") === "" && u.removeAttribute("style")) : u.nodeType === 3 && (n ? (u._stashedText = u.nodeValue, u.nodeValue = "") : u.nodeValue = u._stashedText || ""), c && c.nodeType === 8)
        if (u = c.data, u === "/$") {
          if (l === 0) break;
          l--;
        } else
          u !== "$" && u !== "$?" && u !== "$~" && u !== "$!" || l++;
      u = c;
    } while (u);
  }
  function sl(l) {
    var n = l.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var u = n;
      switch (n = n.nextSibling, u.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          sl(u), Li(u);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (u.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(u);
    }
  }
  function _p(l, n, u, c) {
    for (; l.nodeType === 1; ) {
      var r = u;
      if (l.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!c && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (c) {
        if (!l[Yo])
          switch (n) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (s = l.getAttribute("rel"), s === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (s !== r.rel || l.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || l.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || l.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (s = l.getAttribute("src"), (s !== (r.src == null ? null : r.src) || l.getAttribute("type") !== (r.type == null ? null : r.type) || l.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && s && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (n === "input" && l.type === "hidden") {
        var s = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && l.getAttribute("name") === s)
          return l;
      } else return l;
      if (l = Wl(l.nextSibling), l === null) break;
    }
    return null;
  }
  function cb(l, n, u) {
    if (n === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !u || (l = Wl(l.nextSibling), l === null)) return null;
    return l;
  }
  function Je(l, n) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !n || (l = Wl(l.nextSibling), l === null)) return null;
    return l;
  }
  function zp(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function Hn(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function zf(l, n) {
    var u = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = n;
    else if (l.data !== "$?" || u.readyState !== "loading")
      n();
    else {
      var c = function() {
        n(), u.removeEventListener("DOMContentLoaded", c);
      };
      u.addEventListener("DOMContentLoaded", c), l._reactRetry = c;
    }
  }
  function Wl(l) {
    for (; l != null; l = l.nextSibling) {
      var n = l.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = l.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return l;
  }
  var Df = null;
  function Gh(l) {
    l = l.nextSibling;
    for (var n = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "/$" || u === "/&") {
          if (n === 0)
            return Wl(l.nextSibling);
          n--;
        } else
          u !== "$" && u !== "$!" && u !== "$?" && u !== "$~" && u !== "&" || n++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function wh(l) {
    l = l.previousSibling;
    for (var n = 0; l; ) {
      if (l.nodeType === 8) {
        var u = l.data;
        if (u === "$" || u === "$!" || u === "$?" || u === "$~" || u === "&") {
          if (n === 0) return l;
          n--;
        } else u !== "/$" && u !== "/&" || n++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function In(l, n, u) {
    switch (n = Ms(u), l) {
      case "html":
        if (l = n.documentElement, !l) throw Error(j(452));
        return l;
      case "head":
        if (l = n.head, !l) throw Error(j(453));
        return l;
      case "body":
        if (l = n.body, !l) throw Error(j(454));
        return l;
      default:
        throw Error(j(451));
    }
  }
  function Ri(l) {
    for (var n = l.attributes; n.length; )
      l.removeAttributeNode(n[0]);
    Li(l);
  }
  var Ka = /* @__PURE__ */ new Map(), Xh = /* @__PURE__ */ new Set();
  function yo(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var pl = q.d;
  q.d = {
    f: Dp,
    r: ob,
    D: zl,
    C: X,
    L: Rt,
    m: fb,
    X: Mp,
    S: Rp,
    M: Mi
  };
  function Dp() {
    var l = pl.f(), n = vs();
    return l || n;
  }
  function ob(l) {
    var n = Dc(l);
    n !== null && n.tag === 5 && n.type === "form" ? ff(n) : pl.r(l);
  }
  var po = typeof document > "u" ? null : document;
  function Yg(l, n, u) {
    var c = po;
    if (c && typeof n == "string" && n) {
      var r = Sn(n);
      r = 'link[rel="' + l + '"][href="' + r + '"]', typeof u == "string" && (r += '[crossorigin="' + u + '"]'), Xh.has(r) || (Xh.add(r), l = { rel: l, crossOrigin: u, href: n }, c.querySelector(r) === null && (n = c.createElement("link"), kl(n, "link", l), Ol(n), c.head.appendChild(n)));
    }
  }
  function zl(l) {
    pl.D(l), Yg("dns-prefetch", l, null);
  }
  function X(l, n) {
    pl.C(l, n), Yg("preconnect", l, n);
  }
  function Rt(l, n, u) {
    pl.L(l, n, u);
    var c = po;
    if (c && l && n) {
      var r = 'link[rel="preload"][as="' + Sn(n) + '"]';
      n === "image" && u && u.imageSrcSet ? (r += '[imagesrcset="' + Sn(
        u.imageSrcSet
      ) + '"]', typeof u.imageSizes == "string" && (r += '[imagesizes="' + Sn(
        u.imageSizes
      ) + '"]')) : r += '[href="' + Sn(l) + '"]';
      var s = r;
      switch (n) {
        case "style":
          s = Zu(l);
          break;
        case "script":
          s = go(l);
      }
      Ka.has(s) || (l = me(
        {
          rel: "preload",
          href: n === "image" && u && u.imageSrcSet ? void 0 : l,
          as: n
        },
        u
      ), Ka.set(s, l), c.querySelector(r) !== null || n === "style" && c.querySelector(xn(s)) || n === "script" && c.querySelector(Rf(s)) || (n = c.createElement("link"), kl(n, "link", l), Ol(n), c.head.appendChild(n)));
    }
  }
  function fb(l, n) {
    pl.m(l, n);
    var u = po;
    if (u && l) {
      var c = n && typeof n.as == "string" ? n.as : "script", r = 'link[rel="modulepreload"][as="' + Sn(c) + '"][href="' + Sn(l) + '"]', s = r;
      switch (c) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = go(l);
      }
      if (!Ka.has(s) && (l = me({ rel: "modulepreload", href: l }, n), Ka.set(s, l), u.querySelector(r) === null)) {
        switch (c) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (u.querySelector(Rf(s)))
              return;
        }
        c = u.createElement("link"), kl(c, "link", l), Ol(c), u.head.appendChild(c);
      }
    }
  }
  function Rp(l, n, u) {
    pl.S(l, n, u);
    var c = po;
    if (c && l) {
      var r = Rc(c).hoistableStyles, s = Zu(l);
      n = n || "default";
      var m = r.get(s);
      if (!m) {
        var v = { loading: 0, preload: null };
        if (m = c.querySelector(
          xn(s)
        ))
          v.loading = 5;
        else {
          l = me(
            { rel: "stylesheet", href: l, "data-precedence": n },
            u
          ), (u = Ka.get(s)) && Qh(l, u);
          var T = m = c.createElement("link");
          Ol(T), kl(T, "link", l), T._p = new Promise(function(N, J) {
            T.onload = N, T.onerror = J;
          }), T.addEventListener("load", function() {
            v.loading |= 1;
          }), T.addEventListener("error", function() {
            v.loading |= 2;
          }), v.loading |= 4, xs(m, n, c);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: v
        }, r.set(s, m);
      }
    }
  }
  function Mp(l, n) {
    pl.X(l, n);
    var u = po;
    if (u && l) {
      var c = Rc(u).hoistableScripts, r = go(l), s = c.get(r);
      s || (s = u.querySelector(Rf(r)), s || (l = me({ src: l, async: !0 }, n), (n = Ka.get(r)) && Lh(l, n), s = u.createElement("script"), Ol(s), kl(s, "link", l), u.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, c.set(r, s));
    }
  }
  function Mi(l, n) {
    pl.M(l, n);
    var u = po;
    if (u && l) {
      var c = Rc(u).hoistableScripts, r = go(l), s = c.get(r);
      s || (s = u.querySelector(Rf(r)), s || (l = me({ src: l, async: !0, type: "module" }, n), (n = Ka.get(r)) && Lh(l, n), s = u.createElement("script"), Ol(s), kl(s, "link", l), u.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, c.set(r, s));
    }
  }
  function Ci(l, n, u, c) {
    var r = (r = ze.current) ? yo(r) : null;
    if (!r) throw Error(j(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof u.precedence == "string" && typeof u.href == "string" ? (n = Zu(u.href), u = Rc(
          r
        ).hoistableStyles, c = u.get(n), c || (c = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, u.set(n, c)), c) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (u.rel === "stylesheet" && typeof u.href == "string" && typeof u.precedence == "string") {
          l = Zu(u.href);
          var s = Rc(
            r
          ).hoistableStyles, m = s.get(l);
          if (m || (r = r.ownerDocument || r, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(l, m), (s = r.querySelector(
            xn(l)
          )) && !s._p && (m.instance = s, m.state.loading = 5), Ka.has(l) || (u = {
            rel: "preload",
            as: "style",
            href: u.href,
            crossOrigin: u.crossOrigin,
            integrity: u.integrity,
            media: u.media,
            hrefLang: u.hrefLang,
            referrerPolicy: u.referrerPolicy
          }, Ka.set(l, u), s || Hs(
            r,
            l,
            u,
            m.state
          ))), n && c === null)
            throw Error(j(528, ""));
          return m;
        }
        if (n && c !== null)
          throw Error(j(529, ""));
        return null;
      case "script":
        return n = u.async, u = u.src, typeof u == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = go(u), u = Rc(
          r
        ).hoistableScripts, c = u.get(n), c || (c = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, u.set(n, c)), c) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(j(444, l));
    }
  }
  function Zu(l) {
    return 'href="' + Sn(l) + '"';
  }
  function xn(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Us(l) {
    return me({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function Hs(l, n, u, c) {
    l.querySelector('link[rel="preload"][as="style"][' + n + "]") ? c.loading = 1 : (n = l.createElement("link"), c.preload = n, n.addEventListener("load", function() {
      return c.loading |= 1;
    }), n.addEventListener("error", function() {
      return c.loading |= 2;
    }), kl(n, "link", u), Ol(n), l.head.appendChild(n));
  }
  function go(l) {
    return '[src="' + Sn(l) + '"]';
  }
  function Rf(l) {
    return "script[async]" + l;
  }
  function Cp(l, n, u) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var c = l.querySelector(
            'style[data-href~="' + Sn(u.href) + '"]'
          );
          if (c)
            return n.instance = c, Ol(c), c;
          var r = me({}, u, {
            "data-href": u.href,
            "data-precedence": u.precedence,
            href: null,
            precedence: null
          });
          return c = (l.ownerDocument || l).createElement(
            "style"
          ), Ol(c), kl(c, "style", r), xs(c, u.precedence, l), n.instance = c;
        case "stylesheet":
          r = Zu(u.href);
          var s = l.querySelector(
            xn(r)
          );
          if (s)
            return n.state.loading |= 4, n.instance = s, Ol(s), s;
          c = Us(u), (r = Ka.get(r)) && Qh(c, r), s = (l.ownerDocument || l).createElement("link"), Ol(s);
          var m = s;
          return m._p = new Promise(function(v, T) {
            m.onload = v, m.onerror = T;
          }), kl(s, "link", c), n.state.loading |= 4, xs(s, u.precedence, l), n.instance = s;
        case "script":
          return s = go(u.src), (r = l.querySelector(
            Rf(s)
          )) ? (n.instance = r, Ol(r), r) : (c = u, (r = Ka.get(s)) && (c = me({}, u), Lh(c, r)), l = l.ownerDocument || l, r = l.createElement("script"), Ol(r), kl(r, "link", c), l.head.appendChild(r), n.instance = r);
        case "void":
          return null;
        default:
          throw Error(j(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (c = n.instance, n.state.loading |= 4, xs(c, u.precedence, l));
    return n.instance;
  }
  function xs(l, n, u) {
    for (var c = u.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = c.length ? c[c.length - 1] : null, s = r, m = 0; m < c.length; m++) {
      var v = c[m];
      if (v.dataset.precedence === n) s = v;
      else if (s !== r) break;
    }
    s ? s.parentNode.insertBefore(l, s.nextSibling) : (n = u.nodeType === 9 ? u.head : u, n.insertBefore(l, n.firstChild));
  }
  function Qh(l, n) {
    l.crossOrigin == null && (l.crossOrigin = n.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = n.referrerPolicy), l.title == null && (l.title = n.title);
  }
  function Lh(l, n) {
    l.crossOrigin == null && (l.crossOrigin = n.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = n.referrerPolicy), l.integrity == null && (l.integrity = n.integrity);
  }
  var Ns = null;
  function Vh(l, n, u) {
    if (Ns === null) {
      var c = /* @__PURE__ */ new Map(), r = Ns = /* @__PURE__ */ new Map();
      r.set(u, c);
    } else
      r = Ns, c = r.get(u), c || (c = /* @__PURE__ */ new Map(), r.set(u, c));
    if (c.has(l)) return c;
    for (c.set(l, null), u = u.getElementsByTagName(l), r = 0; r < u.length; r++) {
      var s = u[r];
      if (!(s[Yo] || s[bl] || l === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(n) || "";
        m = l + m;
        var v = c.get(m);
        v ? v.push(s) : c.set(m, [s]);
      }
    }
    return c;
  }
  function Up(l, n, u) {
    l = l.ownerDocument || l, l.head.insertBefore(
      u,
      n === "title" ? l.querySelector("head > title") : null
    );
  }
  function Hp(l, n, u) {
    if (u === 1 || n.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        switch (n.rel) {
          case "stylesheet":
            return l = n.disabled, typeof n.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Zh(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function rn(l, n, u, c) {
    if (u.type === "stylesheet" && (typeof c.media != "string" || matchMedia(c.media).matches !== !1) && (u.state.loading & 4) === 0) {
      if (u.instance === null) {
        var r = Zu(c.href), s = n.querySelector(
          xn(r)
        );
        if (s) {
          n = s._p, n !== null && typeof n == "object" && typeof n.then == "function" && (l.count++, l = Mf.bind(l), n.then(l, l)), u.state.loading |= 4, u.instance = s, Ol(s);
          return;
        }
        s = n.ownerDocument || n, c = Us(c), (r = Ka.get(r)) && Qh(c, r), s = s.createElement("link"), Ol(s);
        var m = s;
        m._p = new Promise(function(v, T) {
          m.onload = v, m.onerror = T;
        }), kl(s, "link", c), u.instance = s;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(u, n), (n = u.state.preload) && (u.state.loading & 3) === 0 && (l.count++, u = Mf.bind(l), n.addEventListener("load", u), n.addEventListener("error", u));
    }
  }
  var Nn = 0;
  function Pn(l, n) {
    return l.stylesheets && l.count === 0 && Kh(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(u) {
      var c = setTimeout(function() {
        if (l.stylesheets && Kh(l, l.stylesheets), l.unsuspend) {
          var s = l.unsuspend;
          l.unsuspend = null, s();
        }
      }, 6e4 + n);
      0 < l.imgBytes && Nn === 0 && (Nn = 62500 * Tp());
      var r = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Kh(l, l.stylesheets), l.unsuspend)) {
            var s = l.unsuspend;
            l.unsuspend = null, s();
          }
        },
        (l.imgBytes > Nn ? 50 : 800) + n
      );
      return l.unsuspend = u, function() {
        l.unsuspend = null, clearTimeout(c), clearTimeout(r);
      };
    } : null;
  }
  function Mf() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Kh(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var Jh = null;
  function Kh(l, n) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Jh = /* @__PURE__ */ new Map(), n.forEach(rb, l), Jh = null, Mf.call(l));
  }
  function rb(l, n) {
    if (!(n.state.loading & 4)) {
      var u = Jh.get(l);
      if (u) var c = u.get(null);
      else {
        u = /* @__PURE__ */ new Map(), Jh.set(l, u);
        for (var r = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < r.length; s++) {
          var m = r[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (u.set(m.dataset.precedence, m), c = m);
        }
        c && u.set(null, c);
      }
      r = n.instance, m = r.getAttribute("data-precedence"), s = u.get(m) || c, s === c && u.set(null, r), u.set(m, r), this.count++, c = Mf.bind(this), r.addEventListener("load", c), r.addEventListener("error", c), s ? s.parentNode.insertBefore(r, s.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(r, l.firstChild)), n.state.loading |= 4;
    }
  }
  var dl = {
    $$typeof: St,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function sb(l, n, u, c, r, s, m, v, T) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Xl(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xl(0), this.hiddenUpdates = Xl(null), this.identifierPrefix = c, this.onUncaughtError = r, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function $h(l, n, u, c, r, s, m, v, T, N, J, F) {
    return l = new sb(
      l,
      n,
      u,
      m,
      T,
      N,
      J,
      F,
      v
    ), n = 1, s === !0 && (n |= 24), s = Na(3, null, null, n), l.current = s, s.stateNode = l, n = Yd(), n.refCount++, l.pooledCache = n, n.refCount++, s.memoizedState = {
      element: c,
      isDehydrated: u,
      cache: n
    }, Xd(s), l;
  }
  function kh(l) {
    return l ? (l = Xc, l) : Xc;
  }
  function vo(l, n, u, c, r, s) {
    r = kh(r), c.context === null ? c.context = r : c.pendingContext = r, c = pi(n), c.payload = { element: u }, s = s === void 0 ? null : s, s !== null && (c.callback = s), u = gi(l, c, n), u !== null && (Ja(u, l, n), Ru(u, l, n));
  }
  function Gg(l, n) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var u = l.retryLane;
      l.retryLane = u !== 0 && u < n ? u : n;
    }
  }
  function js(l, n) {
    Gg(l, n), (l = l.alternate) && Gg(l, n);
  }
  function wg(l) {
    if (l.tag === 13 || l.tag === 31) {
      var n = aa(l, 67108864);
      n !== null && Ja(n, l, 67108864), js(l, 67108864);
    }
  }
  function Xg(l) {
    if (l.tag === 13 || l.tag === 31) {
      var n = Oa();
      n = Ma(n);
      var u = aa(l, n);
      u !== null && Ja(u, l, n), js(l, n);
    }
  }
  var Ui = !0;
  function ra(l, n, u, c) {
    var r = L.T;
    L.T = null;
    var s = q.p;
    try {
      q.p = 2, jn(l, n, u, c);
    } finally {
      q.p = s, L.T = r;
    }
  }
  function Ju(l, n, u, c) {
    var r = L.T;
    L.T = null;
    var s = q.p;
    try {
      q.p = 8, jn(l, n, u, c);
    } finally {
      q.p = s, L.T = r;
    }
  }
  function jn(l, n, u, c) {
    if (Ui) {
      var r = Fl(c);
      if (r === null)
        Tf(
          l,
          n,
          c,
          Wh,
          u
        ), sa(l, c);
      else if (Np(
        r,
        l,
        n,
        u,
        c
      ))
        c.stopPropagation();
      else if (sa(l, c), n & 4 && -1 < Pl.indexOf(l)) {
        for (; r !== null; ) {
          var s = Dc(r);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = he(s.pendingLanes);
                  if (m !== 0) {
                    var v = s;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; m; ) {
                      var T = 1 << 31 - Cl(m);
                      v.entanglements[1] |= T, m &= ~T;
                    }
                    Fn(s), (pt & 6) === 0 && (gs = Al() + 500, Ts(0));
                  }
                }
                break;
              case 31:
              case 13:
                v = aa(s, 2), v !== null && Ja(v, s, 2), vs(), js(s, 2);
            }
          if (s = Fl(c), s === null && Tf(
            l,
            n,
            c,
            Wh,
            u
          ), s === r) break;
          r = s;
        }
        r !== null && c.stopPropagation();
      } else
        Tf(
          l,
          n,
          c,
          null,
          u
        );
    }
  }
  function Fl(l) {
    return l = gd(l), xp(l);
  }
  var Wh = null;
  function xp(l) {
    if (Wh = null, l = zc(l), l !== null) {
      var n = Ue(l);
      if (n === null) l = null;
      else {
        var u = n.tag;
        if (u === 13) {
          if (l = xe(n), l !== null) return l;
          l = null;
        } else if (u === 31) {
          if (l = yt(n), l !== null) return l;
          l = null;
        } else if (u === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          l = null;
        } else n !== l && (l = null);
      }
    }
    return Wh = l, null;
  }
  function Bs(l) {
    switch (l) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Gi()) {
          case lr:
            return 2;
          case Bo:
            return 8;
          case wi:
          case Xi:
            return 32;
          case ar:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Cf = !1, eu = null, Dl = null, Il = null, sn = /* @__PURE__ */ new Map(), pc = /* @__PURE__ */ new Map(), _a = [], Pl = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function sa(l, n) {
    switch (l) {
      case "focusin":
      case "focusout":
        eu = null;
        break;
      case "dragenter":
      case "dragleave":
        Dl = null;
        break;
      case "mouseover":
      case "mouseout":
        Il = null;
        break;
      case "pointerover":
      case "pointerout":
        sn.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pc.delete(n.pointerId);
    }
  }
  function Bn(l, n, u, c, r, s) {
    return l === null || l.nativeEvent !== s ? (l = {
      blockedOn: n,
      domEventName: u,
      eventSystemFlags: c,
      nativeEvent: s,
      targetContainers: [r]
    }, n !== null && (n = Dc(n), n !== null && wg(n)), l) : (l.eventSystemFlags |= c, n = l.targetContainers, r !== null && n.indexOf(r) === -1 && n.push(r), l);
  }
  function Np(l, n, u, c, r) {
    switch (n) {
      case "focusin":
        return eu = Bn(
          eu,
          l,
          n,
          u,
          c,
          r
        ), !0;
      case "dragenter":
        return Dl = Bn(
          Dl,
          l,
          n,
          u,
          c,
          r
        ), !0;
      case "mouseover":
        return Il = Bn(
          Il,
          l,
          n,
          u,
          c,
          r
        ), !0;
      case "pointerover":
        var s = r.pointerId;
        return sn.set(
          s,
          Bn(
            sn.get(s) || null,
            l,
            n,
            u,
            c,
            r
          )
        ), !0;
      case "gotpointercapture":
        return s = r.pointerId, pc.set(
          s,
          Bn(
            pc.get(s) || null,
            l,
            n,
            u,
            c,
            r
          )
        ), !0;
    }
    return !1;
  }
  function Qg(l) {
    var n = zc(l.target);
    if (n !== null) {
      var u = Ue(n);
      if (u !== null) {
        if (n = u.tag, n === 13) {
          if (n = xe(u), n !== null) {
            l.blockedOn = n, hd(l.priority, function() {
              Xg(u);
            });
            return;
          }
        } else if (n === 31) {
          if (n = yt(u), n !== null) {
            l.blockedOn = n, hd(l.priority, function() {
              Xg(u);
            });
            return;
          }
        } else if (n === 3 && u.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = u.tag === 3 ? u.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Fh(l) {
    if (l.blockedOn !== null) return !1;
    for (var n = l.targetContainers; 0 < n.length; ) {
      var u = Fl(l.nativeEvent);
      if (u === null) {
        u = l.nativeEvent;
        var c = new u.constructor(
          u.type,
          u
        );
        mr = c, u.target.dispatchEvent(c), mr = null;
      } else
        return n = Dc(u), n !== null && wg(n), l.blockedOn = u, !1;
      n.shift();
    }
    return !0;
  }
  function jp(l, n, u) {
    Fh(l) && u.delete(n);
  }
  function qs() {
    Cf = !1, eu !== null && Fh(eu) && (eu = null), Dl !== null && Fh(Dl) && (Dl = null), Il !== null && Fh(Il) && (Il = null), sn.forEach(jp), pc.forEach(jp);
  }
  function Ys(l, n) {
    l.blockedOn === n && (l.blockedOn = null, Cf || (Cf = !0, Q.unstable_scheduleCallback(
      Q.unstable_NormalPriority,
      qs
    )));
  }
  var Ku = null;
  function Ih(l) {
    Ku !== l && (Ku = l, Q.unstable_scheduleCallback(
      Q.unstable_NormalPriority,
      function() {
        Ku === l && (Ku = null);
        for (var n = 0; n < l.length; n += 3) {
          var u = l[n], c = l[n + 1], r = l[n + 2];
          if (typeof c != "function") {
            if (xp(c || u) === null)
              continue;
            break;
          }
          var s = Dc(u);
          s !== null && (l.splice(n, 3), n -= 3, ch(
            s,
            {
              pending: !0,
              data: r,
              method: u.method,
              action: c
            },
            c,
            r
          ));
        }
      }
    ));
  }
  function Uf(l) {
    function n(T) {
      return Ys(T, l);
    }
    eu !== null && Ys(eu, l), Dl !== null && Ys(Dl, l), Il !== null && Ys(Il, l), sn.forEach(n), pc.forEach(n);
    for (var u = 0; u < _a.length; u++) {
      var c = _a[u];
      c.blockedOn === l && (c.blockedOn = null);
    }
    for (; 0 < _a.length && (u = _a[0], u.blockedOn === null); )
      Qg(u), u.blockedOn === null && _a.shift();
    if (u = (l.ownerDocument || l).$$reactFormReplay, u != null)
      for (c = 0; c < u.length; c += 3) {
        var r = u[c], s = u[c + 1], m = r[Kt] || null;
        if (typeof s == "function")
          m || Ih(u);
        else if (m) {
          var v = null;
          if (s && s.hasAttribute("formAction")) {
            if (r = s, m = s[Kt] || null)
              v = m.formAction;
            else if (xp(r) !== null) continue;
          } else v = m.action;
          typeof v == "function" ? u[c + 1] = v : (u.splice(c, 3), c -= 3), Ih(u);
        }
      }
  }
  function Lg() {
    function l(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return r = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      r !== null && (r(), r = null), c || setTimeout(u, 20);
    }
    function u() {
      if (!c && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var c = !1, r = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(u, 100), function() {
        c = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), r !== null && (r(), r = null);
      };
    }
  }
  function Ph(l) {
    this._internalRoot = l;
  }
  Gs.prototype.render = Ph.prototype.render = function(l) {
    var n = this._internalRoot;
    if (n === null) throw Error(j(409));
    var u = n.current, c = Oa();
    vo(u, c, l, n, null, null);
  }, Gs.prototype.unmount = Ph.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var n = l.containerInfo;
      vo(l.current, 2, null, l, null, null), vs(), n[_c] = null;
    }
  };
  function Gs(l) {
    this._internalRoot = l;
  }
  Gs.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var n = H0();
      l = { blockedOn: null, target: l, priority: n };
      for (var u = 0; u < _a.length && n !== 0 && n < _a[u].priority; u++) ;
      _a.splice(u, 0, l), u === 0 && Qg(l);
    }
  };
  var Vg = U.version;
  if (Vg !== "19.2.1")
    throw Error(
      j(
        527,
        Vg,
        "19.2.1"
      )
    );
  q.findDOMNode = function(l) {
    var n = l._reactInternals;
    if (n === void 0)
      throw typeof l.render == "function" ? Error(j(188)) : (l = Object.keys(l).join(","), Error(j(268, l)));
    return l = Z(n), l = l !== null ? Xe(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var Zg = {
    bundleType: 0,
    version: "19.2.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.2.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ws = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ws.isDisabled && ws.supportsFiber)
      try {
        wn = ws.inject(
          Zg
        ), vl = ws;
      } catch {
      }
  }
  return M0.createRoot = function(l, n) {
    if (!Me(l)) throw Error(j(299));
    var u = !1, c = "", r = By, s = fh, m = qy;
    return n != null && (n.unstable_strictMode === !0 && (u = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (s = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError)), n = $h(
      l,
      1,
      !1,
      null,
      null,
      u,
      c,
      null,
      r,
      s,
      m,
      Lg
    ), l[_c] = n.current, gp(l), new Ph(n);
  }, M0.hydrateRoot = function(l, n, u) {
    if (!Me(l)) throw Error(j(299));
    var c = !1, r = "", s = By, m = fh, v = qy, T = null;
    return u != null && (u.unstable_strictMode === !0 && (c = !0), u.identifierPrefix !== void 0 && (r = u.identifierPrefix), u.onUncaughtError !== void 0 && (s = u.onUncaughtError), u.onCaughtError !== void 0 && (m = u.onCaughtError), u.onRecoverableError !== void 0 && (v = u.onRecoverableError), u.formState !== void 0 && (T = u.formState)), n = $h(
      l,
      1,
      !0,
      n,
      u ?? null,
      c,
      r,
      T,
      s,
      m,
      v,
      Lg
    ), n.context = kh(null), u = n.current, c = Oa(), c = Ma(c), r = pi(c), r.callback = null, gi(u, r, c), u = c, n.current.lanes = u, Ra(n, u), Fn(n), l[_c] = n.current, gp(l), new Gs(n);
  }, M0.version = "19.2.1", M0;
}
var C0 = {}, kE;
function xA() {
  if (kE) return C0;
  kE = 1;
  var Q = {};
  return Q.NODE_ENV !== "production" && (function() {
    function U(e, t) {
      for (e = e.memoizedState; e !== null && 0 < t; )
        e = e.next, t--;
      return e;
    }
    function oe(e, t, a, i) {
      if (a >= t.length) return i;
      var o = t[a], f = zl(e) ? e.slice() : Je({}, e);
      return f[o] = oe(e[o], t, a + 1, i), f;
    }
    function j(e, t, a) {
      if (t.length !== a.length)
        console.warn("copyWithRename() expects paths of the same length");
      else {
        for (var i = 0; i < a.length - 1; i++)
          if (t[i] !== a[i]) {
            console.warn(
              "copyWithRename() expects paths to be the same except for the deepest key"
            );
            return;
          }
        return Me(e, t, a, 0);
      }
    }
    function Me(e, t, a, i) {
      var o = t[i], f = zl(e) ? e.slice() : Je({}, e);
      return i + 1 === t.length ? (f[a[i]] = f[o], zl(f) ? f.splice(o, 1) : delete f[o]) : f[o] = Me(
        e[o],
        t,
        a,
        i + 1
      ), f;
    }
    function Ue(e, t, a) {
      var i = t[a], o = zl(e) ? e.slice() : Je({}, e);
      return a + 1 === t.length ? (zl(o) ? o.splice(i, 1) : delete o[i], o) : (o[i] = Ue(e[i], t, a + 1), o);
    }
    function xe() {
      return !1;
    }
    function yt() {
      return null;
    }
    function V() {
      console.error(
        "Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks"
      );
    }
    function Z() {
      console.error(
        "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
      );
    }
    function Xe() {
    }
    function me() {
    }
    function W(e) {
      var t = [];
      return e.forEach(function(a) {
        t.push(a);
      }), t.sort().join(", ");
    }
    function x(e, t, a, i) {
      return new tb(e, t, a, i);
    }
    function ue(e, t) {
      e.context === jf && (bp(e.current, 2, t, e, null, null), no());
    }
    function se(e, t) {
      if (Wu !== null) {
        var a = t.staleFamilies;
        t = t.updatedFamilies, rc(), k0(
          e.current,
          t,
          a
        ), no();
      }
    }
    function bt(e) {
      Wu = e;
    }
    function Le(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
    }
    function Fe(e) {
      var t = e, a = e;
      if (e.alternate) for (; t.return; ) t = t.return;
      else {
        e = t;
        do
          t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
        while (e);
      }
      return t.tag === 3 ? a : null;
    }
    function St(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function Ie(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
      }
      return null;
    }
    function Gt(e) {
      if (Fe(e) !== e)
        throw Error("Unable to find node on an unmounted component.");
    }
    function At(e) {
      var t = e.alternate;
      if (!t) {
        if (t = Fe(e), t === null)
          throw Error("Unable to find node on an unmounted component.");
        return t !== e ? null : e;
      }
      for (var a = e, i = t; ; ) {
        var o = a.return;
        if (o === null) break;
        var f = o.alternate;
        if (f === null) {
          if (i = o.return, i !== null) {
            a = i;
            continue;
          }
          break;
        }
        if (o.child === f.child) {
          for (f = o.child; f; ) {
            if (f === a) return Gt(o), e;
            if (f === i) return Gt(o), t;
            f = f.sibling;
          }
          throw Error("Unable to find node on an unmounted component.");
        }
        if (a.return !== i.return) a = o, i = f;
        else {
          for (var d = !1, h = o.child; h; ) {
            if (h === a) {
              d = !0, a = o, i = f;
              break;
            }
            if (h === i) {
              d = !0, i = o, a = f;
              break;
            }
            h = h.sibling;
          }
          if (!d) {
            for (h = f.child; h; ) {
              if (h === a) {
                d = !0, a = f, i = o;
                break;
              }
              if (h === i) {
                d = !0, i = f, a = o;
                break;
              }
              h = h.sibling;
            }
            if (!d)
              throw Error(
                "Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue."
              );
          }
        }
        if (a.alternate !== i)
          throw Error(
            "Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue."
          );
      }
      if (a.tag !== 3)
        throw Error("Unable to find node on an unmounted component.");
      return a.stateNode.current === a ? e : t;
    }
    function Be(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (t = Be(e), t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    function Ct(e) {
      return e === null || typeof e != "object" ? null : (e = po && e[po] || e["@@iterator"], typeof e == "function" ? e : null);
    }
    function at(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === Yg ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Wl:
          return "Fragment";
        case Gh:
          return "Profiler";
        case Df:
          return "StrictMode";
        case Ka:
          return "Suspense";
        case Xh:
          return "SuspenseList";
        case Dp:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case zf:
            return "Portal";
          case In:
            return e.displayName || "Context";
          case wh:
            return (e._context.displayName || "Context") + ".Consumer";
          case Ri:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case yo:
            return t = e.displayName || null, t !== null ? t : at(e.type) || "Memo";
          case pl:
            t = e._payload, e = e._init;
            try {
              return at(e(t));
            } catch {
            }
        }
      return null;
    }
    function Jt(e) {
      return typeof e.tag == "number" ? de(e) : typeof e.name == "string" ? e.name : null;
    }
    function de(e) {
      var t = e.type;
      switch (e.tag) {
        case 31:
          return "Activity";
        case 24:
          return "Cache";
        case 9:
          return (t._context.displayName || "Context") + ".Consumer";
        case 10:
          return t.displayName || "Context";
        case 18:
          return "DehydratedFragment";
        case 11:
          return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
        case 7:
          return "Fragment";
        case 26:
        case 27:
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return at(t);
        case 8:
          return t === Df ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 14:
        case 15:
          if (typeof t == "function")
            return t.displayName || t.name || null;
          if (typeof t == "string") return t;
          break;
        case 29:
          if (t = e._debugInfo, t != null) {
            for (var a = t.length - 1; 0 <= a; a--)
              if (typeof t[a].name == "string") return t[a].name;
          }
          if (e.return !== null)
            return de(e.return);
      }
      return null;
    }
    function Ot(e) {
      return { current: e };
    }
    function Oe(e, t) {
      0 > Mi ? console.error("Unexpected pop.") : (t !== Mp[Mi] && console.error("Unexpected Fiber popped."), e.current = Rp[Mi], Rp[Mi] = null, Mp[Mi] = null, Mi--);
    }
    function Ne(e, t, a) {
      Mi++, Rp[Mi] = e.current, Mp[Mi] = a, e.current = t;
    }
    function wt(e) {
      return e === null && console.error(
        "Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."
      ), e;
    }
    function L(e, t) {
      Ne(xn, t, e), Ne(Zu, e, e), Ne(Ci, null, e);
      var a = t.nodeType;
      switch (a) {
        case 9:
        case 11:
          a = a === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? zi(t) : Ho;
          break;
        default:
          if (a = t.tagName, t = t.namespaceURI)
            t = zi(t), t = vs(
              t,
              a
            );
          else
            switch (a) {
              case "svg":
                t = Cm;
                break;
              case "math":
                t = jv;
                break;
              default:
                t = Ho;
            }
      }
      a = a.toLowerCase(), a = dr(null, a), a = {
        context: t,
        ancestorInfo: a
      }, Oe(Ci, e), Ne(Ci, a, e);
    }
    function q(e) {
      Oe(Ci, e), Oe(Zu, e), Oe(xn, e);
    }
    function ee() {
      return wt(Ci.current);
    }
    function ce(e) {
      e.memoizedState !== null && Ne(Us, e, e);
      var t = wt(Ci.current), a = e.type, i = vs(t.context, a);
      a = dr(t.ancestorInfo, a), i = { context: i, ancestorInfo: a }, t !== i && (Ne(Zu, e, e), Ne(Ci, i, e));
    }
    function Se(e) {
      Zu.current === e && (Oe(Ci, e), Oe(Zu, e)), Us.current === e && (Oe(Us, e), O0._currentValue = fd);
    }
    function O() {
    }
    function A() {
      if (Hs === 0) {
        go = console.log, Rf = console.info, Cp = console.warn, xs = console.error, Qh = console.group, Lh = console.groupCollapsed, Ns = console.groupEnd;
        var e = {
          configurable: !0,
          enumerable: !0,
          value: O,
          writable: !0
        };
        Object.defineProperties(console, {
          info: e,
          log: e,
          warn: e,
          error: e,
          group: e,
          groupCollapsed: e,
          groupEnd: e
        });
      }
      Hs++;
    }
    function k() {
      if (Hs--, Hs === 0) {
        var e = { configurable: !0, enumerable: !0, writable: !0 };
        Object.defineProperties(console, {
          log: Je({}, e, { value: go }),
          info: Je({}, e, { value: Rf }),
          warn: Je({}, e, { value: Cp }),
          error: Je({}, e, { value: xs }),
          group: Je({}, e, { value: Qh }),
          groupCollapsed: Je({}, e, { value: Lh }),
          groupEnd: Je({}, e, { value: Ns })
        });
      }
      0 > Hs && console.error(
        "disabledDepth fell below zero. This is a bug in React. Please file an issue."
      );
    }
    function te(e) {
      var t = Error.prepareStackTrace;
      if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith(`Error: react-stack-top-frame
`) && (e = e.slice(29)), t = e.indexOf(`
`), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf(
        `
`,
        t
      )), t !== -1)
        e = e.slice(0, t);
      else return "";
      return e;
    }
    function ae(e) {
      if (Vh === void 0)
        try {
          throw Error();
        } catch (a) {
          var t = a.stack.trim().match(/\n( *(at )?)/);
          Vh = t && t[1] || "", Up = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + Vh + e + Up;
    }
    function ze(e, t) {
      if (!e || Hp) return "";
      var a = Zh.get(e);
      if (a !== void 0) return a;
      Hp = !0, a = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
      var i = null;
      i = X.H, X.H = null, A();
      try {
        var o = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                var S = function() {
                  throw Error();
                };
                if (Object.defineProperty(S.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(S, []);
                  } catch (ne) {
                    var Y = ne;
                  }
                  Reflect.construct(e, [], S);
                } else {
                  try {
                    S.call();
                  } catch (ne) {
                    Y = ne;
                  }
                  e.call(S.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (ne) {
                  Y = ne;
                }
                (S = e()) && typeof S.catch == "function" && S.catch(function() {
                });
              }
            } catch (ne) {
              if (ne && Y && typeof ne.stack == "string")
                return [ne.stack, Y.stack];
            }
            return [null, null];
          }
        };
        o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var f = Object.getOwnPropertyDescriptor(
          o.DetermineComponentFrameRoot,
          "name"
        );
        f && f.configurable && Object.defineProperty(
          o.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var d = o.DetermineComponentFrameRoot(), h = d[0], y = d[1];
        if (h && y) {
          var p = h.split(`
`), z = y.split(`
`);
          for (d = f = 0; f < p.length && !p[f].includes(
            "DetermineComponentFrameRoot"
          ); )
            f++;
          for (; d < z.length && !z[d].includes(
            "DetermineComponentFrameRoot"
          ); )
            d++;
          if (f === p.length || d === z.length)
            for (f = p.length - 1, d = z.length - 1; 1 <= f && 0 <= d && p[f] !== z[d]; )
              d--;
          for (; 1 <= f && 0 <= d; f--, d--)
            if (p[f] !== z[d]) {
              if (f !== 1 || d !== 1)
                do
                  if (f--, d--, 0 > d || p[f] !== z[d]) {
                    var R = `
` + p[f].replace(
                      " at new ",
                      " at "
                    );
                    return e.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", e.displayName)), typeof e == "function" && Zh.set(e, R), R;
                  }
                while (1 <= f && 0 <= d);
              break;
            }
        }
      } finally {
        Hp = !1, X.H = i, k(), Error.prepareStackTrace = a;
      }
      return p = (p = e ? e.displayName || e.name : "") ? ae(p) : "", typeof e == "function" && Zh.set(e, p), p;
    }
    function nt(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return ae(e.type);
        case 16:
          return ae("Lazy");
        case 13:
          return e.child !== t && t !== null ? ae("Suspense Fallback") : ae("Suspense");
        case 19:
          return ae("SuspenseList");
        case 0:
        case 15:
          return ze(e.type, !1);
        case 11:
          return ze(e.type.render, !1);
        case 1:
          return ze(e.type, !0);
        case 31:
          return ae("Activity");
        default:
          return "";
      }
    }
    function Pe(e) {
      try {
        var t = "", a = null;
        do {
          t += nt(e, a);
          var i = e._debugInfo;
          if (i)
            for (var o = i.length - 1; 0 <= o; o--) {
              var f = i[o];
              if (typeof f.name == "string") {
                var d = t;
                e: {
                  var h = f.name, y = f.env, p = f.debugLocation;
                  if (p != null) {
                    var z = te(p), R = z.lastIndexOf(`
`), S = R === -1 ? z : z.slice(R + 1);
                    if (S.indexOf(h) !== -1) {
                      var Y = `
` + S;
                      break e;
                    }
                  }
                  Y = ae(
                    h + (y ? " [" + y + "]" : "")
                  );
                }
                t = d + Y;
              }
            }
          a = e, e = e.return;
        } while (e);
        return t;
      } catch (ne) {
        return `
Error generating stack: ` + ne.message + `
` + ne.stack;
      }
    }
    function _t(e) {
      return (e = e ? e.displayName || e.name : "") ? ae(e) : "";
    }
    function la() {
      if (rn === null) return null;
      var e = rn._debugOwner;
      return e != null ? Jt(e) : null;
    }
    function vn() {
      if (rn === null) return "";
      var e = rn;
      try {
        var t = "";
        switch (e.tag === 6 && (e = e.return), e.tag) {
          case 26:
          case 27:
          case 5:
            t += ae(e.type);
            break;
          case 13:
            t += ae("Suspense");
            break;
          case 19:
            t += ae("SuspenseList");
            break;
          case 31:
            t += ae("Activity");
            break;
          case 30:
          case 0:
          case 15:
          case 1:
            e._debugOwner || t !== "" || (t += _t(
              e.type
            ));
            break;
          case 11:
            e._debugOwner || t !== "" || (t += _t(
              e.type.render
            ));
        }
        for (; e; )
          if (typeof e.tag == "number") {
            var a = e;
            e = a._debugOwner;
            var i = a._debugStack;
            if (e && i) {
              var o = te(i);
              o !== "" && (t += `
` + o);
            }
          } else if (e.debugStack != null) {
            var f = e.debugStack;
            (e = e.owner) && f && (t += `
` + te(f));
          } else break;
        var d = t;
      } catch (h) {
        d = `
Error generating stack: ` + h.message + `
` + h.stack;
      }
      return d;
    }
    function re(e, t, a, i, o, f, d) {
      var h = rn;
      Ac(e);
      try {
        return e !== null && e._debugTask ? e._debugTask.run(
          t.bind(null, a, i, o, f, d)
        ) : t(a, i, o, f, d);
      } finally {
        Ac(h);
      }
      throw Error(
        "runWithFiberInDEV should never be called in production. This is a bug in React."
      );
    }
    function Ac(e) {
      X.getCurrentStack = e === null ? null : vn, Nn = !1, rn = e;
    }
    function Fa(e) {
      return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
    }
    function ii(e) {
      try {
        return iu(e), !1;
      } catch {
        return !0;
      }
    }
    function iu(e) {
      return "" + e;
    }
    function Mt(e, t) {
      if (ii(e))
        return console.error(
          "The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.",
          t,
          Fa(e)
        ), iu(e);
    }
    function wl(e, t) {
      if (ii(e))
        return console.error(
          "The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.",
          t,
          Fa(e)
        ), iu(e);
    }
    function Yi(e) {
      if (ii(e))
        return console.error(
          "Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.",
          Fa(e)
        ), iu(e);
    }
    function tr(e) {
      if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
      var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (t.isDisabled) return !0;
      if (!t.supportsFiber)
        return console.error(
          "The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"
        ), !0;
      try {
        Ui = t.inject(e), ra = t;
      } catch (a) {
        console.error("React instrumentation encountered an error: %o.", a);
      }
      return !!t.checkDCE;
    }
    function pe(e) {
      if (typeof wg == "function" && Xg(e), ra && typeof ra.setStrictMode == "function")
        try {
          ra.setStrictMode(Ui, e);
        } catch (t) {
          Ju || (Ju = !0, console.error(
            "React instrumentation encountered an error: %o",
            t
          ));
        }
    }
    function jo(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Wh(e) / xp | 0) | 0;
    }
    function cu(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return console.error(
            "Should have found matching lanes. This is a bug in React."
          ), e;
      }
    }
    function Al(e, t, a) {
      var i = e.pendingLanes;
      if (i === 0) return 0;
      var o = 0, f = e.suspendedLanes, d = e.pingedLanes;
      e = e.warmLanes;
      var h = i & 134217727;
      return h !== 0 ? (i = h & ~f, i !== 0 ? o = cu(i) : (d &= h, d !== 0 ? o = cu(d) : a || (a = h & ~e, a !== 0 && (o = cu(a))))) : (h = i & ~f, h !== 0 ? o = cu(h) : d !== 0 ? o = cu(d) : a || (a = i & ~e, a !== 0 && (o = cu(a)))), o === 0 ? 0 : t !== 0 && t !== o && (t & f) === 0 && (f = o & -o, a = t & -t, f >= a || f === 32 && (a & 4194048) !== 0) ? t : o;
    }
    function Gi(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function lr(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return console.error(
            "Should have found matching lanes. This is a bug in React."
          ), -1;
      }
    }
    function Bo() {
      var e = eu;
      return eu <<= 1, (eu & 62914560) === 0 && (eu = 4194304), e;
    }
    function wi(e) {
      for (var t = [], a = 0; 31 > a; a++) t.push(e);
      return t;
    }
    function Xi(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
    }
    function ar(e, t, a, i, o, f) {
      var d = e.pendingLanes;
      e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
      var h = e.entanglements, y = e.expirationTimes, p = e.hiddenUpdates;
      for (a = d & ~a; 0 < a; ) {
        var z = 31 - Fl(a), R = 1 << z;
        h[z] = 0, y[z] = -1;
        var S = p[z];
        if (S !== null)
          for (p[z] = null, z = 0; z < S.length; z++) {
            var Y = S[z];
            Y !== null && (Y.lane &= -536870913);
          }
        a &= ~R;
      }
      i !== 0 && nr(e, i, 0), f !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(d & ~t));
    }
    function nr(e, t, a) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var i = 31 - Fl(t);
      e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | a & 261930;
    }
    function ur(e, t) {
      var a = e.entangledLanes |= t;
      for (e = e.entanglements; a; ) {
        var i = 31 - Fl(a), o = 1 << i;
        o & t | e[i] & t && (e[i] |= t), a &= ~o;
      }
    }
    function wn(e, t) {
      var a = t & -t;
      return a = (a & 42) !== 0 ? 1 : vl(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
    }
    function vl(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function Da(e, t, a) {
      if (jn)
        for (e = e.pendingUpdatersLaneMap; 0 < a; ) {
          var i = 31 - Fl(a), o = 1 << i;
          e[i].add(t), a &= ~o;
        }
    }
    function Cl(e, t) {
      if (jn)
        for (var a = e.pendingUpdatersLaneMap, i = e.memoizedUpdaters; 0 < t; ) {
          var o = 31 - Fl(t);
          e = 1 << o, o = a[o], 0 < o.size && (o.forEach(function(f) {
            var d = f.alternate;
            d !== null && i.has(d) || i.add(f);
          }), o.clear()), t &= ~e;
        }
    }
    function qo(e) {
      return e &= -e, Dl < e ? Il < e ? (e & 134217727) !== 0 ? sn : pc : Il : Dl;
    }
    function Qi() {
      var e = Rt.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? sn : Bh(e.type));
    }
    function g(e, t) {
      var a = Rt.p;
      try {
        return Rt.p = e, t();
      } finally {
        Rt.p = a;
      }
    }
    function M(e) {
      delete e[Pl], delete e[sa], delete e[Np], delete e[Qg], delete e[Fh];
    }
    function P(e) {
      var t = e[Pl];
      if (t) return t;
      for (var a = e.parentNode; a; ) {
        if (t = a[Bn] || a[Pl]) {
          if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
            for (e = Dh(e); e !== null; ) {
              if (a = e[Pl])
                return a;
              e = Dh(e);
            }
          return t;
        }
        e = a, a = e.parentNode;
      }
      return null;
    }
    function le(e) {
      if (e = e[Pl] || e[Bn]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
          return e;
      }
      return null;
    }
    function he(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6)
        return e.stateNode;
      throw Error("getNodeFromInstance: Invalid argument.");
    }
    function je(e) {
      var t = e[jp];
      return t || (t = e[jp] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
    }
    function ge(e) {
      e[qs] = !0;
    }
    function rt(e, t) {
      Ge(e, t), Ge(e + "Capture", t);
    }
    function Ge(e, t) {
      Ku[e] && console.error(
        "EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.",
        e
      ), Ku[e] = t;
      var a = e.toLowerCase();
      for (Ih[a] = e, e === "onDoubleClick" && (Ih.ondblclick = e), e = 0; e < t.length; e++)
        Ys.add(t[e]);
    }
    function Xl(e, t) {
      Uf[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(
        e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."
      ), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error(
        "You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`."
      );
    }
    function Ra(e) {
      return Pn.call(Gs, e) ? !0 : Pn.call(Ph, e) ? !1 : Lg.test(e) ? Gs[e] = !0 : (Ph[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
    }
    function sd(e, t, a) {
      if (Ra(t)) {
        if (!e.hasAttribute(t)) {
          switch (typeof a) {
            case "symbol":
            case "object":
              return a;
            case "function":
              return a;
            case "boolean":
              if (a === !1) return a;
          }
          return a === void 0 ? void 0 : null;
        }
        return e = e.getAttribute(t), e === "" && a === !0 ? !0 : (Mt(a, t), e === "" + a ? a : e);
      }
    }
    function Oc(e, t, a) {
      if (Ra(t))
        if (a === null) e.removeAttribute(t);
        else {
          switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var i = t.toLowerCase().slice(0, 5);
              if (i !== "data-" && i !== "aria-") {
                e.removeAttribute(t);
                return;
              }
          }
          Mt(a, t), e.setAttribute(t, "" + a);
        }
    }
    function ir(e, t, a) {
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return;
        }
        Mt(a, t), e.setAttribute(t, "" + a);
      }
    }
    function ou(e, t, a, i) {
      if (i === null) e.removeAttribute(a);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(a);
            return;
        }
        Mt(i, a), e.setAttributeNS(t, a, "" + i);
      }
    }
    function Ma(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return Yi(e), e;
        default:
          return "";
      }
    }
    function dd(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
    }
    function H0(e, t, a) {
      var i = Object.getOwnPropertyDescriptor(
        e.constructor.prototype,
        t
      );
      if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
        var o = i.get, f = i.set;
        return Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return o.call(this);
          },
          set: function(d) {
            Yi(d), a = "" + d, f.call(this, d);
          }
        }), Object.defineProperty(e, t, {
          enumerable: i.enumerable
        }), {
          getValue: function() {
            return a;
          },
          setValue: function(d) {
            Yi(d), a = "" + d;
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[t];
          }
        };
      }
    }
    function hd(e) {
      if (!e._valueTracker) {
        var t = dd(e) ? "checked" : "value";
        e._valueTracker = H0(
          e,
          t,
          "" + e[t]
        );
      }
    }
    function ci(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var a = t.getValue(), i = "";
      return e && (i = dd(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== a ? (t.setValue(e), !0) : !1;
    }
    function bl(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Kt(e) {
      return e.replace(
        Vg,
        function(t) {
          return "\\" + t.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function _c(e, t) {
      t.checked === void 0 || t.defaultChecked === void 0 || ws || (console.error(
        "%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",
        la() || "A component",
        t.type
      ), ws = !0), t.value === void 0 || t.defaultValue === void 0 || Zg || (console.error(
        "%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components",
        la() || "A component",
        t.type
      ), Zg = !0);
    }
    function cr(e, t, a, i, o, f, d, h) {
      e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? (Mt(d, "type"), e.type = d) : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ma(t)) : e.value !== "" + Ma(t) && (e.value = "" + Ma(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? Nm(e, d, Ma(t)) : a != null ? Nm(e, d, Ma(a)) : i != null && e.removeAttribute("value"), o == null && f != null && (e.defaultChecked = !!f), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? (Mt(h, "name"), e.name = "" + Ma(h)) : e.removeAttribute("name");
    }
    function x0(e, t, a, i, o, f, d, h) {
      if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (Mt(f, "type"), e.type = f), t != null || a != null) {
        if (!(f !== "submit" && f !== "reset" || t != null)) {
          hd(e);
          return;
        }
        a = a != null ? "" + Ma(a) : "", t = t != null ? "" + Ma(t) : a, h || t === e.value || (e.value = t), e.defaultValue = t;
      }
      i = i ?? o, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = h ? e.checked : !!i, e.defaultChecked = !!i, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (Mt(d, "name"), e.name = d), hd(e);
    }
    function Nm(e, t, a) {
      t === "number" && bl(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
    }
    function jm(e, t) {
      t.value == null && (typeof t.children == "object" && t.children !== null ? _p.Children.forEach(t.children, function(a) {
        a == null || typeof a == "string" || typeof a == "number" || typeof a == "bigint" || n || (n = !0, console.error(
          "Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."
        ));
      }) : t.dangerouslySetInnerHTML == null || u || (u = !0, console.error(
        "Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."
      ))), t.selected == null || l || (console.error(
        "Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."
      ), l = !0);
    }
    function Yo() {
      var e = la();
      return e ? `

Check the render method of \`` + e + "`." : "";
    }
    function Li(e, t, a, i) {
      if (e = e.options, t) {
        t = {};
        for (var o = 0; o < a.length; o++)
          t["$" + a[o]] = !0;
        for (a = 0; a < e.length; a++)
          o = t.hasOwnProperty("$" + e[a].value), e[a].selected !== o && (e[a].selected = o), o && i && (e[a].defaultSelected = !0);
      } else {
        for (a = "" + Ma(a), t = null, o = 0; o < e.length; o++) {
          if (e[o].value === a) {
            e[o].selected = !0, i && (e[o].defaultSelected = !0);
            return;
          }
          t !== null || e[o].disabled || (t = e[o]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function zc(e, t) {
      for (e = 0; e < r.length; e++) {
        var a = r[e];
        if (t[a] != null) {
          var i = zl(t[a]);
          t.multiple && !i ? console.error(
            "The `%s` prop supplied to <select> must be an array if `multiple` is true.%s",
            a,
            Yo()
          ) : !t.multiple && i && console.error(
            "The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s",
            a,
            Yo()
          );
        }
      }
      t.value === void 0 || t.defaultValue === void 0 || c || (console.error(
        "Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"
      ), c = !0);
    }
    function Dc(e, t) {
      t.value === void 0 || t.defaultValue === void 0 || s || (console.error(
        "%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components",
        la() || "A component"
      ), s = !0), t.children != null && t.value == null && console.error(
        "Use the `defaultValue` or `value` props instead of setting children on <textarea>."
      );
    }
    function Go(e, t, a) {
      if (t != null && (t = "" + Ma(t), t !== e.value && (e.value = t), a == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = a != null ? "" + Ma(a) : "";
    }
    function Rc(e, t, a, i) {
      if (t == null) {
        if (i != null) {
          if (a != null)
            throw Error(
              "If you supply `defaultValue` on a <textarea>, do not pass children."
            );
          if (zl(i)) {
            if (1 < i.length)
              throw Error("<textarea> can only have at most one child.");
            i = i[0];
          }
          a = i;
        }
        a == null && (a = ""), t = a;
      }
      a = Ma(t), e.defaultValue = a, i = e.textContent, i === a && i !== "" && i !== null && (e.value = i), hd(e);
    }
    function Ol(e, t) {
      return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? Ol(e.children[0], t) : e;
    }
    function Ca(e) {
      return "  " + "  ".repeat(e);
    }
    function Mc(e) {
      return "+ " + "  ".repeat(e);
    }
    function Ia(e) {
      return "- " + "  ".repeat(e);
    }
    function Cc(e) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return e.type;
        case 16:
          return "Lazy";
        case 31:
          return "Activity";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 0:
        case 15:
          return e = e.type, e.displayName || e.name || null;
        case 11:
          return e = e.type.render, e.displayName || e.name || null;
        case 1:
          return e = e.type, e.displayName || e.name || null;
        default:
          return null;
      }
    }
    function or(e, t) {
      return m.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? '{"..."}' : "{" + e.slice(0, t - 7) + '..."}' : "{" + e + "}") : e.length > t ? 5 > t ? '{"..."}' : e.slice(0, t - 3) + "..." : e;
    }
    function fr(e, t, a) {
      var i = 120 - 2 * a;
      if (t === null)
        return Mc(a) + or(e, i) + `
`;
      if (typeof t == "string") {
        for (var o = 0; o < t.length && o < e.length && t.charCodeAt(o) === e.charCodeAt(o); o++) ;
        return o > i - 8 && 10 < o && (e = "..." + e.slice(o - 8), t = "..." + t.slice(o - 8)), Mc(a) + or(e, i) + `
` + Ia(a) + or(t, i) + `
`;
      }
      return Ca(a) + or(e, i) + `
`;
    }
    function md(e) {
      return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(t, a) {
        return a;
      });
    }
    function rr(e, t) {
      switch (typeof e) {
        case "string":
          return e = JSON.stringify(e), e.length > t ? 5 > t ? '"..."' : e.slice(0, t - 4) + '..."' : e;
        case "object":
          if (e === null) return "null";
          if (zl(e)) return "[...]";
          if (e.$$typeof === Hn)
            return (t = at(e.type)) ? "<" + t + ">" : "<...>";
          var a = md(e);
          if (a === "Object") {
            a = "", t -= 2;
            for (var i in e)
              if (e.hasOwnProperty(i)) {
                var o = JSON.stringify(i);
                if (o !== '"' + i + '"' && (i = o), t -= i.length - 2, o = rr(
                  e[i],
                  15 > t ? t : 15
                ), t -= o.length, 0 > t) {
                  a += a === "" ? "..." : ", ...";
                  break;
                }
                a += (a === "" ? "" : ",") + i + ":" + o;
              }
            return "{" + a + "}";
          }
          return a;
        case "function":
          return (t = e.displayName || e.name) ? "function " + t : "function";
        default:
          return String(e);
      }
    }
    function oi(e, t) {
      return typeof e != "string" || m.test(e) ? "{" + rr(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? '"..."' : '"' + e.slice(0, t - 5) + '..."' : '"' + e + '"';
    }
    function wo(e, t, a) {
      var i = 120 - a.length - e.length, o = [], f;
      for (f in t)
        if (t.hasOwnProperty(f) && f !== "children") {
          var d = oi(
            t[f],
            120 - a.length - f.length - 1
          );
          i -= f.length + d.length + 2, o.push(f + "=" + d);
        }
      return o.length === 0 ? a + "<" + e + `>
` : 0 < i ? a + "<" + e + " " + o.join(" ") + `>
` : a + "<" + e + `
` + a + "  " + o.join(`
` + a + "  ") + `
` + a + `>
`;
    }
    function fi(e, t, a) {
      var i = "", o = Je({}, t), f;
      for (f in e)
        if (e.hasOwnProperty(f)) {
          delete o[f];
          var d = 120 - 2 * a - f.length - 2, h = rr(e[f], d);
          t.hasOwnProperty(f) ? (d = rr(t[f], d), i += Mc(a) + f + ": " + h + `
`, i += Ia(a) + f + ": " + d + `
`) : i += Mc(a) + f + ": " + h + `
`;
        }
      for (var y in o)
        o.hasOwnProperty(y) && (e = rr(
          o[y],
          120 - 2 * a - y.length - 2
        ), i += Ia(a) + y + ": " + e + `
`);
      return i;
    }
    function bn(e, t, a, i) {
      var o = "", f = /* @__PURE__ */ new Map();
      for (p in a)
        a.hasOwnProperty(p) && f.set(
          p.toLowerCase(),
          p
        );
      if (f.size === 1 && f.has("children"))
        o += wo(
          e,
          t,
          Ca(i)
        );
      else {
        for (var d in t)
          if (t.hasOwnProperty(d) && d !== "children") {
            var h = 120 - 2 * (i + 1) - d.length - 1, y = f.get(d.toLowerCase());
            if (y !== void 0) {
              f.delete(d.toLowerCase());
              var p = t[d];
              y = a[y];
              var z = oi(
                p,
                h
              );
              h = oi(
                y,
                h
              ), typeof p == "object" && p !== null && typeof y == "object" && y !== null && md(p) === "Object" && md(y) === "Object" && (2 < Object.keys(p).length || 2 < Object.keys(y).length || -1 < z.indexOf("...") || -1 < h.indexOf("...")) ? o += Ca(i + 1) + d + `={{
` + fi(
                p,
                y,
                i + 2
              ) + Ca(i + 1) + `}}
` : (o += Mc(i + 1) + d + "=" + z + `
`, o += Ia(i + 1) + d + "=" + h + `
`);
            } else
              o += Ca(i + 1) + d + "=" + oi(t[d], h) + `
`;
          }
        f.forEach(function(R) {
          if (R !== "children") {
            var S = 120 - 2 * (i + 1) - R.length - 1;
            o += Ia(i + 1) + R + "=" + oi(a[R], S) + `
`;
          }
        }), o = o === "" ? Ca(i) + "<" + e + `>
` : Ca(i) + "<" + e + `
` + o + Ca(i) + `>
`;
      }
      return e = a.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (f = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (f = "" + t), o += fr(f, "" + e, i + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (o = e == null ? o + fr("" + t, null, i + 1) : o + fr("" + t, void 0, i + 1)), o;
    }
    function Bm(e, t) {
      var a = Cc(e);
      if (a === null) {
        for (a = "", e = e.child; e; )
          a += Bm(e, t), e = e.sibling;
        return a;
      }
      return Ca(t) + "<" + a + `>
`;
    }
    function qm(e, t) {
      var a = Ol(e, t);
      if (a !== e && (e.children.length !== 1 || e.children[0] !== a))
        return Ca(t) + `...
` + qm(a, t + 1);
      a = "";
      var i = e.fiber._debugInfo;
      if (i)
        for (var o = 0; o < i.length; o++) {
          var f = i[o].name;
          typeof f == "string" && (a += Ca(t) + "<" + f + `>
`, t++);
        }
      if (i = "", o = e.fiber.pendingProps, e.fiber.tag === 6)
        i = fr(o, e.serverProps, t), t++;
      else if (f = Cc(e.fiber), f !== null)
        if (e.serverProps === void 0) {
          i = t;
          var d = 120 - 2 * i - f.length - 2, h = "";
          for (p in o)
            if (o.hasOwnProperty(p) && p !== "children") {
              var y = oi(o[p], 15);
              if (d -= p.length + y.length + 2, 0 > d) {
                h += " ...";
                break;
              }
              h += " " + p + "=" + y;
            }
          i = Ca(i) + "<" + f + h + `>
`, t++;
        } else
          e.serverProps === null ? (i = wo(
            f,
            o,
            Mc(t)
          ), t++) : typeof e.serverProps == "string" ? console.error(
            "Should not have matched a non HostText fiber to a Text node. This is a bug in React."
          ) : (i = bn(
            f,
            o,
            e.serverProps,
            t
          ), t++);
      var p = "";
      for (o = e.fiber.child, f = 0; o && f < e.children.length; )
        d = e.children[f], d.fiber === o ? (p += qm(d, t), f++) : p += Bm(o, t), o = o.sibling;
      for (o && 0 < e.children.length && (p += Ca(t) + `...
`), o = e.serverTail, e.serverProps === null && t--, e = 0; e < o.length; e++)
        f = o[e], p = typeof f == "string" ? p + (Ia(t) + or(f, 120 - 2 * t) + `
`) : p + wo(
          f.type,
          f.props,
          Ia(t)
        );
      return a + i + p;
    }
    function sr(e) {
      try {
        return `

` + qm(e, 0);
      } catch {
        return "";
      }
    }
    function Ym(e, t, a) {
      for (var i = t, o = null, f = 0; i; )
        i === e && (f = 0), o = {
          fiber: i,
          children: o !== null ? [o] : [],
          serverProps: i === t ? a : i === e ? null : void 0,
          serverTail: [],
          distanceFromLeaf: f
        }, f++, i = i.return;
      return o !== null ? sr(o).replaceAll(/^[+-]/gm, ">") : "";
    }
    function dr(e, t) {
      var a = Je({}, e || F), i = { tag: t };
      return T.indexOf(t) !== -1 && (a.aTagInScope = null, a.buttonTagInScope = null, a.nobrTagInScope = null), N.indexOf(t) !== -1 && (a.pTagInButtonScope = null), v.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (a.listItemTagAutoclosing = null, a.dlItemTagAutoclosing = null), a.current = i, t === "form" && (a.formTag = i), t === "a" && (a.aTagInScope = i), t === "button" && (a.buttonTagInScope = i), t === "nobr" && (a.nobrTagInScope = i), t === "p" && (a.pTagInButtonScope = i), t === "li" && (a.listItemTagAutoclosing = i), (t === "dd" || t === "dt") && (a.dlItemTagAutoclosing = i), t === "#document" || t === "html" ? a.containerTagInScope = null : a.containerTagInScope || (a.containerTagInScope = i), e !== null || t !== "#document" && t !== "html" && t !== "body" ? a.implicitRootScope === !0 && (a.implicitRootScope = !1) : a.implicitRootScope = !0, a;
    }
    function N0(e, t, a) {
      switch (t) {
        case "select":
          return e === "hr" || e === "option" || e === "optgroup" || e === "script" || e === "template" || e === "#text";
        case "optgroup":
          return e === "option" || e === "#text";
        case "option":
          return e === "#text";
        case "tr":
          return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
        case "tbody":
        case "thead":
        case "tfoot":
          return e === "tr" || e === "style" || e === "script" || e === "template";
        case "colgroup":
          return e === "col" || e === "template";
        case "table":
          return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
        case "head":
          return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
        case "html":
          if (a) break;
          return e === "head" || e === "body" || e === "frameset";
        case "frameset":
          return e === "frame";
        case "#document":
          if (!a) return e === "html";
      }
      switch (e) {
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
        case "rp":
        case "rt":
          return J.indexOf(t) === -1;
        case "caption":
        case "col":
        case "colgroup":
        case "frameset":
        case "frame":
        case "tbody":
        case "td":
        case "tfoot":
        case "th":
        case "thead":
        case "tr":
          return t == null;
        case "head":
          return a || t === null;
        case "html":
          return a && t === "#document" || t === null;
        case "body":
          return a && (t === "#document" || t === "html") || t === null;
      }
      return !0;
    }
    function Sn(e, t) {
      switch (e) {
        case "address":
        case "article":
        case "aside":
        case "blockquote":
        case "center":
        case "details":
        case "dialog":
        case "dir":
        case "div":
        case "dl":
        case "fieldset":
        case "figcaption":
        case "figure":
        case "footer":
        case "header":
        case "hgroup":
        case "main":
        case "menu":
        case "nav":
        case "ol":
        case "p":
        case "section":
        case "summary":
        case "ul":
        case "pre":
        case "listing":
        case "table":
        case "hr":
        case "xmp":
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6":
          return t.pTagInButtonScope;
        case "form":
          return t.formTag || t.pTagInButtonScope;
        case "li":
          return t.listItemTagAutoclosing;
        case "dd":
        case "dt":
          return t.dlItemTagAutoclosing;
        case "button":
          return t.buttonTagInScope;
        case "a":
          return t.aTagInScope;
        case "nobr":
          return t.nobrTagInScope;
      }
      return null;
    }
    function yd(e, t) {
      for (; e; ) {
        switch (e.tag) {
          case 5:
          case 26:
          case 27:
            if (e.type === t) return e;
        }
        e = e.return;
      }
      return null;
    }
    function pd(e, t) {
      t = t || F;
      var a = t.current;
      if (t = (a = N0(
        e,
        a && a.tag,
        t.implicitRootScope
      ) ? null : a) ? null : Sn(e, t), t = a || t, !t) return !0;
      var i = t.tag;
      if (t = String(!!a) + "|" + e + "|" + i, B[t]) return !1;
      B[t] = !0;
      var o = (t = rn) ? yd(t.return, i) : null, f = t !== null && o !== null ? Ym(o, t, null) : "", d = "<" + e + ">";
      return a ? (a = "", i === "table" && e === "tr" && (a += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error(
        `In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`,
        d,
        i,
        a,
        f
      )) : console.error(
        `In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`,
        d,
        i,
        f
      ), t && (e = t.return, o === null || e === null || o === e && e._debugOwner === t._debugOwner || re(o, function() {
        console.error(
          `<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`,
          i,
          d
        );
      })), !1;
    }
    function Xo(e, t, a) {
      if (a || N0("#text", t, !1))
        return !0;
      if (a = "#text|" + t, B[a]) return !1;
      B[a] = !0;
      var i = (a = rn) ? yd(a, t) : null;
      return a = a !== null && i !== null ? Ym(
        i,
        a,
        a.tag !== 6 ? { children: null } : null
      ) : "", /\S/.test(e) ? console.error(
        `In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`,
        t,
        a
      ) : console.error(
        `In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`,
        t,
        a
      ), !1;
    }
    function fu(e, t) {
      if (t) {
        var a = e.firstChild;
        if (a && a === e.lastChild && a.nodeType === 3) {
          a.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    function j0(e) {
      return e.replace(D, function(t, a) {
        return a.toUpperCase();
      });
    }
    function Gm(e, t, a) {
      var i = t.indexOf("--") === 0;
      i || (-1 < t.indexOf("-") ? $.hasOwnProperty(t) && $[t] || ($[t] = !0, console.error(
        "Unsupported style property %s. Did you mean %s?",
        t,
        j0(t.replace(C, "ms-"))
      )) : qt.test(t) ? $.hasOwnProperty(t) && $[t] || ($[t] = !0, console.error(
        "Unsupported vendor-prefixed style property %s. Did you mean %s?",
        t,
        t.charAt(0).toUpperCase() + t.slice(1)
      )) : !H.test(a) || Ee.hasOwnProperty(a) && Ee[a] || (Ee[a] = !0, console.error(
        `Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`,
        t,
        a.replace(H, "")
      )), typeof a == "number" && (isNaN(a) ? gt || (gt = !0, console.error(
        "`NaN` is an invalid value for the `%s` css style property.",
        t
      )) : isFinite(a) || ve || (ve = !0, console.error(
        "`Infinity` is an invalid value for the `%s` css style property.",
        t
      )))), a == null || typeof a == "boolean" || a === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Ve.has(t) ? t === "float" ? e.cssFloat = a : (wl(a, t), e[t] = ("" + a).trim()) : e[t] = a + "px";
    }
    function Uc(e, t, a) {
      if (t != null && typeof t != "object")
        throw Error(
          "The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX."
        );
      if (t && Object.freeze(t), e = e.style, a != null) {
        if (t) {
          var i = {};
          if (a) {
            for (var o in a)
              if (a.hasOwnProperty(o) && !t.hasOwnProperty(o))
                for (var f = w[o] || [o], d = 0; d < f.length; d++)
                  i[f[d]] = o;
          }
          for (var h in t)
            if (t.hasOwnProperty(h) && (!a || a[h] !== t[h]))
              for (o = w[h] || [h], f = 0; f < o.length; f++)
                i[o[f]] = h;
          h = {};
          for (var y in t)
            for (o = w[y] || [y], f = 0; f < o.length; f++)
              h[o[f]] = y;
          y = {};
          for (var p in i)
            if (o = i[p], (f = h[p]) && o !== f && (d = o + "," + f, !y[d])) {
              y[d] = !0, d = console;
              var z = t[o];
              d.error.call(
                d,
                "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.",
                z == null || typeof z == "boolean" || z === "" ? "Removing" : "Updating",
                o,
                f
              );
            }
        }
        for (var R in a)
          !a.hasOwnProperty(R) || t != null && t.hasOwnProperty(R) || (R.indexOf("--") === 0 ? e.setProperty(R, "") : R === "float" ? e.cssFloat = "" : e[R] = "");
        for (var S in t)
          p = t[S], t.hasOwnProperty(S) && a[S] !== p && Gm(e, S, p);
      } else
        for (i in t)
          t.hasOwnProperty(i) && Gm(e, i, t[i]);
    }
    function hr(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    function wm(e) {
      return gc.get(e) || e;
    }
    function B0(e, t) {
      if (Pn.call(tm, t) && tm[t])
        return !0;
      if (lT.test(t)) {
        if (e = "aria-" + t.slice(4).toLowerCase(), e = _1.hasOwnProperty(e) ? e : null, e == null)
          return console.error(
            "Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.",
            t
          ), tm[t] = !0;
        if (t !== e)
          return console.error(
            "Invalid ARIA attribute `%s`. Did you mean `%s`?",
            t,
            e
          ), tm[t] = !0;
      }
      if (tT.test(t)) {
        if (e = t.toLowerCase(), e = _1.hasOwnProperty(e) ? e : null, e == null) return tm[t] = !0, !1;
        t !== e && (console.error(
          "Unknown ARIA attribute `%s`. Did you mean `%s`?",
          t,
          e
        ), tm[t] = !0);
      }
      return !0;
    }
    function Xm(e, t) {
      var a = [], i;
      for (i in t)
        B0(e, i) || a.push(i);
      t = a.map(function(o) {
        return "`" + o + "`";
      }).join(", "), a.length === 1 ? console.error(
        "Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",
        t,
        e
      ) : 1 < a.length && console.error(
        "Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props",
        t,
        e
      );
    }
    function kv(e, t, a, i) {
      if (Pn.call(dn, t) && dn[t])
        return !0;
      var o = t.toLowerCase();
      if (o === "onfocusin" || o === "onfocusout")
        return console.error(
          "React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."
        ), dn[t] = !0;
      if (typeof a == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction"))
        return !0;
      if (i != null) {
        if (e = i.possibleRegistrationNames, i.registrationNameDependencies.hasOwnProperty(t))
          return !0;
        if (i = e.hasOwnProperty(o) ? e[o] : null, i != null)
          return console.error(
            "Invalid event handler property `%s`. Did you mean `%s`?",
            t,
            i
          ), dn[t] = !0;
        if (D1.test(t))
          return console.error(
            "Unknown event handler property `%s`. It will be ignored.",
            t
          ), dn[t] = !0;
      } else if (D1.test(t))
        return aT.test(t) && console.error(
          "Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.",
          t
        ), dn[t] = !0;
      if (nT.test(t) || uT.test(t)) return !0;
      if (o === "innerhtml")
        return console.error(
          "Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."
        ), dn[t] = !0;
      if (o === "aria")
        return console.error(
          "The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."
        ), dn[t] = !0;
      if (o === "is" && a !== null && a !== void 0 && typeof a != "string")
        return console.error(
          "Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.",
          typeof a
        ), dn[t] = !0;
      if (typeof a == "number" && isNaN(a))
        return console.error(
          "Received NaN for the `%s` attribute. If this is expected, cast the value to a string.",
          t
        ), dn[t] = !0;
      if (em.hasOwnProperty(o)) {
        if (o = em[o], o !== t)
          return console.error(
            "Invalid DOM property `%s`. Did you mean `%s`?",
            t,
            o
          ), dn[t] = !0;
      } else if (t !== o)
        return console.error(
          "React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.",
          t,
          o
        ), dn[t] = !0;
      switch (t) {
        case "dangerouslySetInnerHTML":
        case "children":
        case "style":
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          return !0;
        case "innerText":
        case "textContent":
          return !0;
      }
      switch (typeof a) {
        case "boolean":
          switch (t) {
            case "autoFocus":
            case "checked":
            case "multiple":
            case "muted":
            case "selected":
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
            case "capture":
            case "download":
            case "inert":
              return !0;
            default:
              return o = t.toLowerCase().slice(0, 5), o === "data-" || o === "aria-" ? !0 : (a ? console.error(
                'Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.',
                a,
                t,
                t,
                a,
                t
              ) : console.error(
                'Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.',
                a,
                t,
                t,
                a,
                t,
                t,
                t
              ), dn[t] = !0);
          }
        case "function":
        case "symbol":
          return dn[t] = !0, !1;
        case "string":
          if (a === "false" || a === "true") {
            switch (t) {
              case "checked":
              case "selected":
              case "multiple":
              case "muted":
              case "allowFullScreen":
              case "async":
              case "autoPlay":
              case "controls":
              case "default":
              case "defer":
              case "disabled":
              case "disablePictureInPicture":
              case "disableRemotePlayback":
              case "formNoValidate":
              case "hidden":
              case "loop":
              case "noModule":
              case "noValidate":
              case "open":
              case "playsInline":
              case "readOnly":
              case "required":
              case "reversed":
              case "scoped":
              case "seamless":
              case "itemScope":
              case "inert":
                break;
              default:
                return !0;
            }
            console.error(
              "Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?",
              a,
              t,
              a === "false" ? "The browser will interpret it as a truthy value." : 'Although this works, it will not work as expected if you pass the string "false".',
              t,
              a
            ), dn[t] = !0;
          }
      }
      return !0;
    }
    function Wv(e, t, a) {
      var i = [], o;
      for (o in t)
        kv(e, o, t[o], a) || i.push(o);
      t = i.map(function(f) {
        return "`" + f + "`";
      }).join(", "), i.length === 1 ? console.error(
        "Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ",
        t,
        e
      ) : 1 < i.length && console.error(
        "Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ",
        t,
        e
      );
    }
    function Vi(e) {
      return iT.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
    }
    function Ql() {
    }
    function mr(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
    }
    function gd(e) {
      var t = le(e);
      if (t && (e = t.stateNode)) {
        var a = e[sa] || null;
        e: switch (e = t.stateNode, t.type) {
          case "input":
            if (cr(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name
            ), t = a.name, a.type === "radio" && t != null) {
              for (a = e; a.parentNode; ) a = a.parentNode;
              for (Mt(t, "name"), a = a.querySelectorAll(
                'input[name="' + Kt(
                  "" + t
                ) + '"][type="radio"]'
              ), t = 0; t < a.length; t++) {
                var i = a[t];
                if (i !== e && i.form === e.form) {
                  var o = i[sa] || null;
                  if (!o)
                    throw Error(
                      "ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported."
                    );
                  cr(
                    i,
                    o.value,
                    o.defaultValue,
                    o.defaultValue,
                    o.checked,
                    o.defaultChecked,
                    o.type,
                    o.name
                  );
                }
              }
              for (t = 0; t < a.length; t++)
                i = a[t], i.form === e.form && ci(i);
            }
            break e;
          case "textarea":
            Go(e, a.value, a.defaultValue);
            break e;
          case "select":
            t = a.value, t != null && Li(e, !!a.multiple, t, !1);
        }
      }
    }
    function Hc(e, t, a) {
      if (db) return e(t, a);
      db = !0;
      try {
        var i = e(t);
        return i;
      } finally {
        if (db = !1, (lm !== null || am !== null) && (no(), lm && (t = lm, e = am, am = lm = null, gd(t), e)))
          for (t = 0; t < e.length; t++) gd(e[t]);
      }
    }
    function ru(e, t) {
      var a = e.stateNode;
      if (a === null) return null;
      var i = a[sa] || null;
      if (i === null) return null;
      a = i[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (a && typeof a != "function")
        throw Error(
          "Expected `" + t + "` listener to be a function, instead got a value of `" + typeof a + "` type."
        );
      return a;
    }
    function Qm() {
      if (Jg) return Jg;
      var e, t = mb, a = t.length, i, o = "value" in Hf ? Hf.value : Hf.textContent, f = o.length;
      for (e = 0; e < a && t[e] === o[e]; e++) ;
      var d = a - e;
      for (i = 1; i <= d && t[a - i] === o[f - i]; i++) ;
      return Jg = o.slice(e, 1 < i ? 1 - i : void 0);
    }
    function Qo(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
    }
    function yr() {
      return !0;
    }
    function Lo() {
      return !1;
    }
    function il(e) {
      function t(a, i, o, f, d) {
        this._reactName = a, this._targetInst = o, this.type = i, this.nativeEvent = f, this.target = d, this.currentTarget = null;
        for (var h in e)
          e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(f) : f[h]);
        return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? yr : Lo, this.isPropagationStopped = Lo, this;
      }
      return Je(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = yr);
        },
        stopPropagation: function() {
          var a = this.nativeEvent;
          a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = yr);
        },
        persist: function() {
        },
        isPersistent: yr
      }), t;
    }
    function Lm(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = bT[e]) ? !!t[e] : !1;
    }
    function xc() {
      return Lm;
    }
    function ri(e, t) {
      switch (e) {
        case "keyup":
          return UT.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== U1;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function vd(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
    }
    function bd(e, t) {
      switch (e) {
        case "compositionend":
          return vd(t);
        case "keypress":
          return t.which !== x1 ? null : (j1 = !0, N1);
        case "textInput":
          return e = t.data, e === N1 && j1 ? null : e;
        default:
          return null;
      }
    }
    function q0(e, t) {
      if (nm)
        return e === "compositionend" || !vb && ri(e, t) ? (e = Qm(), Jg = mb = Hf = null, nm = !1, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
              return t.char;
            if (t.which)
              return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return H1 && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    function pr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!xT[e.type] : t === "textarea";
    }
    function Sd(e) {
      if (!vc) return !1;
      e = "on" + e;
      var t = e in document;
      return t || (t = document.createElement("div"), t.setAttribute(e, "return;"), t = typeof t[e] == "function"), t;
    }
    function Vm(e, t, a, i) {
      lm ? am ? am.push(i) : am = [i] : lm = i, t = Qu(t, "onChange"), 0 < t.length && (a = new Kg(
        "onChange",
        "change",
        null,
        a,
        i
      ), e.push({ event: a, listeners: t }));
    }
    function Ua(e) {
      Qa(e, 0);
    }
    function su(e) {
      var t = he(e);
      if (ci(t)) return e;
    }
    function gr(e, t) {
      if (e === "change") return t;
    }
    function Vo() {
      Xp && (Xp.detachEvent("onpropertychange", Y0), Qp = Xp = null);
    }
    function Y0(e) {
      if (e.propertyName === "value" && su(Qp)) {
        var t = [];
        Vm(
          t,
          Qp,
          e,
          mr(e)
        ), Hc(Ua, t);
      }
    }
    function Zm(e, t, a) {
      e === "focusin" ? (Vo(), Xp = t, Qp = a, Xp.attachEvent("onpropertychange", Y0)) : e === "focusout" && Vo();
    }
    function Jm(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return su(Qp);
    }
    function vr(e, t) {
      if (e === "click") return su(t);
    }
    function Ed(e, t) {
      if (e === "input" || e === "change")
        return su(t);
    }
    function G0(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
    }
    function br(e, t) {
      if (hn(e, t)) return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
      var a = Object.keys(e), i = Object.keys(t);
      if (a.length !== i.length) return !1;
      for (i = 0; i < a.length; i++) {
        var o = a[i];
        if (!Pn.call(t, o) || !hn(e[o], t[o]))
          return !1;
      }
      return !0;
    }
    function w0(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function X0(e, t) {
      var a = w0(e);
      e = 0;
      for (var i; a; ) {
        if (a.nodeType === 3) {
          if (i = e + a.textContent.length, e <= t && i >= t)
            return { node: a, offset: t - e };
          e = i;
        }
        e: {
          for (; a; ) {
            if (a.nextSibling) {
              a = a.nextSibling;
              break e;
            }
            a = a.parentNode;
          }
          a = void 0;
        }
        a = w0(a);
      }
    }
    function Td(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Td(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
    }
    function Q0(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = bl(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var a = typeof t.contentWindow.location.href == "string";
        } catch {
          a = !1;
        }
        if (a) e = t.contentWindow;
        else break;
        t = bl(e.document);
      }
      return t;
    }
    function Km(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
    }
    function L0(e, t, a) {
      var i = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
      Sb || um == null || um !== bl(i) || (i = um, "selectionStart" in i && Km(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
        anchorNode: i.anchorNode,
        anchorOffset: i.anchorOffset,
        focusNode: i.focusNode,
        focusOffset: i.focusOffset
      }), Lp && br(Lp, i) || (Lp = i, i = Qu(bb, "onSelect"), 0 < i.length && (t = new Kg(
        "onSelect",
        "select",
        null,
        t,
        a
      ), e.push({ event: t, listeners: i }), t.target = um)));
    }
    function Nc(e, t) {
      var a = {};
      return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
    }
    function jc(e) {
      if (Eb[e]) return Eb[e];
      if (!im[e]) return e;
      var t = im[e], a;
      for (a in t)
        if (t.hasOwnProperty(a) && a in q1)
          return Eb[e] = t[a];
      return e;
    }
    function En(e, t) {
      Q1.set(e, t), rt(t, [e]);
    }
    function Fv(e) {
      for (var t = kg, a = 0; a < e.length; a++) {
        var i = e[a];
        if (typeof i == "object" && i !== null)
          if (zl(i) && i.length === 2 && typeof i[0] == "string") {
            if (t !== kg && t !== zb)
              return Ob;
            t = zb;
          } else return Ob;
        else {
          if (typeof i == "function" || typeof i == "string" && 50 < i.length || t !== kg && t !== _b)
            return Ob;
          t = _b;
        }
      }
      return t;
    }
    function $m(e, t, a, i) {
      for (var o in e)
        Pn.call(e, o) && o[0] !== "_" && du(o, e[o], t, a, i);
    }
    function du(e, t, a, i, o) {
      switch (typeof t) {
        case "object":
          if (t === null) {
            t = "null";
            break;
          } else {
            if (t.$$typeof === Hn) {
              var f = at(t.type) || "…", d = t.key;
              t = t.props;
              var h = Object.keys(t), y = h.length;
              if (d == null && y === 0) {
                t = "<" + f + " />";
                break;
              }
              if (3 > i || y === 1 && h[0] === "children" && d == null) {
                t = "<" + f + " … />";
                break;
              }
              a.push([
                o + "  ".repeat(i) + e,
                "<" + f
              ]), d !== null && du(
                "key",
                d,
                a,
                i + 1,
                o
              ), e = !1;
              for (var p in t)
                p === "children" ? t.children != null && (!zl(t.children) || 0 < t.children.length) && (e = !0) : Pn.call(t, p) && p[0] !== "_" && du(
                  p,
                  t[p],
                  a,
                  i + 1,
                  o
                );
              a.push([
                "",
                e ? ">…</" + f + ">" : "/>"
              ]);
              return;
            }
            if (f = Object.prototype.toString.call(t), f = f.slice(8, f.length - 1), f === "Array") {
              if (p = Fv(t), p === _b || p === kg) {
                t = JSON.stringify(t);
                break;
              } else if (p === zb) {
                for (a.push([
                  o + "  ".repeat(i) + e,
                  ""
                ]), e = 0; e < t.length; e++)
                  f = t[e], du(
                    f[0],
                    f[1],
                    a,
                    i + 1,
                    o
                  );
                return;
              }
            }
            if (f === "Promise") {
              if (t.status === "fulfilled") {
                if (f = a.length, du(
                  e,
                  t.value,
                  a,
                  i,
                  o
                ), a.length > f) {
                  a = a[f], a[1] = "Promise<" + (a[1] || "Object") + ">";
                  return;
                }
              } else if (t.status === "rejected" && (f = a.length, du(
                e,
                t.reason,
                a,
                i,
                o
              ), a.length > f)) {
                a = a[f], a[1] = "Rejected Promise<" + a[1] + ">";
                return;
              }
              a.push([
                "  ".repeat(i) + e,
                "Promise"
              ]);
              return;
            }
            f === "Object" && (p = Object.getPrototypeOf(t)) && typeof p.constructor == "function" && (f = p.constructor.name), a.push([
              o + "  ".repeat(i) + e,
              f === "Object" ? 3 > i ? "" : "…" : f
            ]), 3 > i && $m(t, a, i + 1, o);
            return;
          }
        case "function":
          t = t.name === "" ? "() => {}" : t.name + "() {}";
          break;
        case "string":
          t = t === wT ? "…" : JSON.stringify(t);
          break;
        case "undefined":
          t = "undefined";
          break;
        case "boolean":
          t = t ? "true" : "false";
          break;
        default:
          t = String(t);
      }
      a.push([
        o + "  ".repeat(i) + e,
        t
      ]);
    }
    function V0(e, t, a, i) {
      var o = !0;
      for (d in e)
        d in t || (a.push([
          Wg + "  ".repeat(i) + d,
          "…"
        ]), o = !1);
      for (var f in t)
        if (f in e) {
          var d = e[f], h = t[f];
          if (d !== h) {
            if (i === 0 && f === "children")
              o = "  ".repeat(i) + f, a.push(
                [Wg + o, "…"],
                [Fg + o, "…"]
              );
            else {
              if (!(3 <= i)) {
                if (typeof d == "object" && typeof h == "object" && d !== null && h !== null && d.$$typeof === h.$$typeof)
                  if (h.$$typeof === Hn) {
                    if (d.type === h.type && d.key === h.key) {
                      d = at(h.type) || "…", o = "  ".repeat(i) + f, d = "<" + d + " … />", a.push(
                        [Wg + o, d],
                        [Fg + o, d]
                      ), o = !1;
                      continue;
                    }
                  } else {
                    var y = Object.prototype.toString.call(d), p = Object.prototype.toString.call(h);
                    if (y === p && (p === "[object Object]" || p === "[object Array]")) {
                      y = [
                        Z1 + "  ".repeat(i) + f,
                        p === "[object Array]" ? "Array" : ""
                      ], a.push(y), p = a.length, V0(
                        d,
                        h,
                        a,
                        i + 1
                      ) ? p === a.length && (y[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : o = !1;
                      continue;
                    }
                  }
                else if (typeof d == "function" && typeof h == "function" && d.name === h.name && d.length === h.length && (y = Function.prototype.toString.call(d), p = Function.prototype.toString.call(h), y === p)) {
                  d = h.name === "" ? "() => {}" : h.name + "() {}", a.push([
                    Z1 + "  ".repeat(i) + f,
                    d + " Referentially unequal function closure. Consider memoization."
                  ]);
                  continue;
                }
              }
              du(f, d, a, i, Wg), du(f, h, a, i, Fg);
            }
            o = !1;
          }
        } else
          a.push([
            Fg + "  ".repeat(i) + f,
            "…"
          ]), o = !1;
      return o;
    }
    function Pa(e) {
      mt = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
    }
    function hu(e, t, a, i) {
      It && (Nf.start = t, Nf.end = a, bo.color = "warning", bo.tooltipText = i, bo.properties = null, (e = e._debugTask) ? e.run(
        performance.measure.bind(
          performance,
          i,
          Nf
        )
      ) : performance.measure(i, Nf));
    }
    function Ad(e, t, a) {
      hu(e, t, a, "Reconnect");
    }
    function Od(e, t, a, i, o) {
      var f = de(e);
      if (f !== null && It) {
        var d = e.alternate, h = e.actualDuration;
        if (d === null || d.child !== e.child)
          for (var y = e.child; y !== null; y = y.sibling)
            h -= y.actualDuration;
        i = 0.5 > h ? i ? "tertiary-light" : "primary-light" : 10 > h ? i ? "tertiary" : "primary" : 100 > h ? i ? "tertiary-dark" : "primary-dark" : "error";
        var p = e.memoizedProps;
        h = e._debugTask, p !== null && d !== null && d.memoizedProps !== p ? (y = [XT], p = V0(
          d.memoizedProps,
          p,
          y,
          0
        ), 1 < y.length && (p && !xf && (d.lanes & o) === 0 && 100 < e.actualDuration ? (xf = !0, y[0] = QT, bo.color = "warning", bo.tooltipText = J1) : (bo.color = i, bo.tooltipText = f), bo.properties = y, Nf.start = t, Nf.end = a, h != null ? h.run(
          performance.measure.bind(
            performance,
            "​" + f,
            Nf
          )
        ) : performance.measure(
          "​" + f,
          Nf
        ))) : h != null ? h.run(
          console.timeStamp.bind(
            console,
            f,
            t,
            a,
            $u,
            void 0,
            i
          )
        ) : console.timeStamp(
          f,
          t,
          a,
          $u,
          void 0,
          i
        );
      }
    }
    function _d(e, t, a, i) {
      if (It) {
        var o = de(e);
        if (o !== null) {
          for (var f = null, d = [], h = 0; h < i.length; h++) {
            var y = i[h];
            f == null && y.source !== null && (f = y.source._debugTask), y = y.value, d.push([
              "Error",
              typeof y == "object" && y !== null && typeof y.message == "string" ? String(y.message) : String(y)
            ]);
          }
          e.key !== null && du("key", e.key, d, 0, ""), e.memoizedProps !== null && $m(e.memoizedProps, d, 0, ""), f == null && (f = e._debugTask), e = {
            start: t,
            end: a,
            detail: {
              devtools: {
                color: "error",
                track: $u,
                tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
                properties: d
              }
            }
          }, f ? f.run(
            performance.measure.bind(performance, "​" + o, e)
          ) : performance.measure("​" + o, e);
        }
      }
    }
    function mu(e, t, a, i, o) {
      if (o !== null) {
        if (It) {
          var f = de(e);
          if (f !== null) {
            i = [];
            for (var d = 0; d < o.length; d++) {
              var h = o[d].value;
              i.push([
                "Error",
                typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h)
              ]);
            }
            e.key !== null && du("key", e.key, i, 0, ""), e.memoizedProps !== null && $m(e.memoizedProps, i, 0, ""), t = {
              start: t,
              end: a,
              detail: {
                devtools: {
                  color: "error",
                  track: $u,
                  tooltipText: "A lifecycle or effect errored",
                  properties: i
                }
              }
            }, (e = e._debugTask) ? e.run(
              performance.measure.bind(
                performance,
                "​" + f,
                t
              )
            ) : performance.measure("​" + f, t);
          }
        }
      } else
        f = de(e), f !== null && It && (o = 1 > i ? "secondary-light" : 100 > i ? "secondary" : 500 > i ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(
          console.timeStamp.bind(
            console,
            f,
            t,
            a,
            $u,
            void 0,
            o
          )
        ) : console.timeStamp(
          f,
          t,
          a,
          $u,
          void 0,
          o
        ));
    }
    function Iv(e, t, a, i) {
      if (It && !(t <= e)) {
        var o = (a & 738197653) === a ? "tertiary-dark" : "primary-dark";
        a = (a & 536870912) === a ? "Prepared" : (a & 201326741) === a ? "Hydrated" : "Render", i ? i.run(
          console.timeStamp.bind(
            console,
            a,
            e,
            t,
            mt,
            dt,
            o
          )
        ) : console.timeStamp(
          a,
          e,
          t,
          mt,
          dt,
          o
        );
      }
    }
    function Z0(e, t, a, i) {
      !It || t <= e || (a = (a & 738197653) === a ? "tertiary-dark" : "primary-dark", i ? i.run(
        console.timeStamp.bind(
          console,
          "Prewarm",
          e,
          t,
          mt,
          dt,
          a
        )
      ) : console.timeStamp(
        "Prewarm",
        e,
        t,
        mt,
        dt,
        a
      ));
    }
    function J0(e, t, a, i) {
      !It || t <= e || (a = (a & 738197653) === a ? "tertiary-dark" : "primary-dark", i ? i.run(
        console.timeStamp.bind(
          console,
          "Suspended",
          e,
          t,
          mt,
          dt,
          a
        )
      ) : console.timeStamp(
        "Suspended",
        e,
        t,
        mt,
        dt,
        a
      ));
    }
    function Pv(e, t, a, i, o, f) {
      if (It && !(t <= e)) {
        a = [];
        for (var d = 0; d < i.length; d++) {
          var h = i[d].value;
          a.push([
            "Recoverable Error",
            typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h)
          ]);
        }
        e = {
          start: e,
          end: t,
          detail: {
            devtools: {
              color: "primary-dark",
              track: mt,
              trackGroup: dt,
              tooltipText: o ? "Hydration Failed" : "Recovered after Error",
              properties: a
            }
          }
        }, f ? f.run(
          performance.measure.bind(performance, "Recovered", e)
        ) : performance.measure("Recovered", e);
      }
    }
    function km(e, t, a, i) {
      !It || t <= e || (i ? i.run(
        console.timeStamp.bind(
          console,
          "Errored",
          e,
          t,
          mt,
          dt,
          "error"
        )
      ) : console.timeStamp(
        "Errored",
        e,
        t,
        mt,
        dt,
        "error"
      ));
    }
    function eb(e, t, a, i) {
      !It || t <= e || (i ? i.run(
        console.timeStamp.bind(
          console,
          a,
          e,
          t,
          mt,
          dt,
          "secondary-light"
        )
      ) : console.timeStamp(
        a,
        e,
        t,
        mt,
        dt,
        "secondary-light"
      ));
    }
    function K0(e, t, a, i, o) {
      if (It && !(t <= e)) {
        for (var f = [], d = 0; d < a.length; d++) {
          var h = a[d].value;
          f.push([
            "Error",
            typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h)
          ]);
        }
        e = {
          start: e,
          end: t,
          detail: {
            devtools: {
              color: "error",
              track: mt,
              trackGroup: dt,
              tooltipText: i ? "Remaining Effects Errored" : "Commit Errored",
              properties: f
            }
          }
        }, o ? o.run(
          performance.measure.bind(performance, "Errored", e)
        ) : performance.measure("Errored", e);
      }
    }
    function Wm(e, t, a) {
      !It || t <= e || console.timeStamp(
        "Animating",
        e,
        t,
        mt,
        dt,
        "secondary-dark"
      );
    }
    function Zo() {
      for (var e = cm, t = Db = cm = 0; t < e; ) {
        var a = ku[t];
        ku[t++] = null;
        var i = ku[t];
        ku[t++] = null;
        var o = ku[t];
        ku[t++] = null;
        var f = ku[t];
        if (ku[t++] = null, i !== null && o !== null) {
          var d = i.pending;
          d === null ? o.next = o : (o.next = d.next, d.next = o), i.pending = o;
        }
        f !== 0 && Im(a, o, f);
      }
    }
    function Zi(e, t, a, i) {
      ku[cm++] = e, ku[cm++] = t, ku[cm++] = a, ku[cm++] = i, Db |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
    }
    function Fm(e, t, a, i) {
      return Zi(e, t, a, i), Sr(e);
    }
    function Ll(e, t) {
      return Zi(e, null, null, t), Sr(e);
    }
    function Im(e, t, a) {
      e.lanes |= a;
      var i = e.alternate;
      i !== null && (i.lanes |= a);
      for (var o = !1, f = e.return; f !== null; )
        f.childLanes |= a, i = f.alternate, i !== null && (i.childLanes |= a), f.tag === 22 && (e = f.stateNode, e === null || e._visibility & Vp || (o = !0)), e = f, f = f.return;
      return e.tag === 3 ? (f = e.stateNode, o && t !== null && (o = 31 - Fl(a), e = f.hiddenUpdates, i = e[o], i === null ? e[o] = [t] : i.push(t), t.lane = a | 536870912), f) : null;
    }
    function Sr(e) {
      if (g0 > nA)
        throw ad = g0 = 0, v0 = i1 = null, Error(
          "Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops."
        );
      ad > uA && (ad = 0, v0 = null, console.error(
        "Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render."
      )), e.alternate === null && (e.flags & 4098) !== 0 && ep(e);
      for (var t = e, a = t.return; a !== null; )
        t.alternate === null && (t.flags & 4098) !== 0 && ep(e), t = a, a = t.return;
      return t.tag === 3 ? t.stateNode : null;
    }
    function Ji(e) {
      if (Wu === null) return e;
      var t = Wu(e);
      return t === void 0 ? e : t.current;
    }
    function zd(e) {
      if (Wu === null) return e;
      var t = Wu(e);
      return t === void 0 ? e != null && typeof e.render == "function" && (t = Ji(e.render), e.render !== t) ? (t = { $$typeof: Ri, render: t }, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
    }
    function Bc(e, t) {
      if (Wu === null) return !1;
      var a = e.elementType;
      t = t.type;
      var i = !1, o = typeof t == "object" && t !== null ? t.$$typeof : null;
      switch (e.tag) {
        case 1:
          typeof t == "function" && (i = !0);
          break;
        case 0:
          (typeof t == "function" || o === pl) && (i = !0);
          break;
        case 11:
          (o === Ri || o === pl) && (i = !0);
          break;
        case 14:
        case 15:
          (o === yo || o === pl) && (i = !0);
          break;
        default:
          return !1;
      }
      return !!(i && (e = Wu(a), e !== void 0 && e === Wu(t)));
    }
    function $0(e) {
      Wu !== null && typeof WeakSet == "function" && (om === null && (om = /* @__PURE__ */ new WeakSet()), om.add(e));
    }
    function k0(e, t, a) {
      do {
        var i = e, o = i.alternate, f = i.child, d = i.sibling, h = i.tag;
        i = i.type;
        var y = null;
        switch (h) {
          case 0:
          case 15:
          case 1:
            y = i;
            break;
          case 11:
            y = i.render;
        }
        if (Wu === null)
          throw Error("Expected resolveFamily to be set during hot reload.");
        var p = !1;
        if (i = !1, y !== null && (y = Wu(y), y !== void 0 && (a.has(y) ? i = !0 : t.has(y) && (h === 1 ? i = !0 : p = !0))), om !== null && (om.has(e) || o !== null && om.has(o)) && (i = !0), i && (e._debugNeedsRemount = !0), (i || p) && (o = Ll(e, 2), o !== null && al(o, e, 2)), f === null || i || k0(
          f,
          t,
          a
        ), d === null) break;
        e = d;
      } while (!0);
    }
    function tb(e, t, a, i) {
      this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, K1 || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
    }
    function Dd(e) {
      return e = e.prototype, !(!e || !e.isReactComponent);
    }
    function yu(e, t) {
      var a = e.alternate;
      switch (a === null ? (a = x(
        e.tag,
        t,
        e.key,
        e.mode
      ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a._debugOwner = e._debugOwner, a._debugStack = e._debugStack, a._debugTask = e._debugTask, a._debugHookTypes = e._debugHookTypes, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null, a.actualDuration = -0, a.actualStartTime = -1.1), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext,
        _debugThenableState: t._debugThenableState
      }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a.selfBaseDuration = e.selfBaseDuration, a.treeBaseDuration = e.treeBaseDuration, a._debugInfo = e._debugInfo, a._debugNeedsRemount = e._debugNeedsRemount, a.tag) {
        case 0:
        case 15:
          a.type = Ji(e.type);
          break;
        case 1:
          a.type = Ji(e.type);
          break;
        case 11:
          a.type = zd(e.type);
      }
      return a;
    }
    function Jo(e, t) {
      e.flags &= 65011714;
      var a = e.alternate;
      return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext,
        _debugThenableState: t._debugThenableState
      }, e.selfBaseDuration = a.selfBaseDuration, e.treeBaseDuration = a.treeBaseDuration), e;
    }
    function qc(e, t, a, i, o, f) {
      var d = 0, h = e;
      if (typeof e == "function")
        Dd(e) && (d = 1), h = Ji(h);
      else if (typeof e == "string")
        d = ee(), d = ut(e, a, d) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else
        e: switch (e) {
          case Dp:
            return t = x(31, a, t, o), t.elementType = Dp, t.lanes = f, t;
          case Wl:
            return pu(
              a.children,
              o,
              f,
              t
            );
          case Df:
            d = 8, o |= $a, o |= Hi;
            break;
          case Gh:
            return e = a, i = o, typeof e.id != "string" && console.error(
              'Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.',
              typeof e.id
            ), t = x(12, e, t, i | $e), t.elementType = Gh, t.lanes = f, t.stateNode = { effectDuration: 0, passiveEffectDuration: 0 }, t;
          case Ka:
            return t = x(13, a, t, o), t.elementType = Ka, t.lanes = f, t;
          case Xh:
            return t = x(19, a, t, o), t.elementType = Xh, t.lanes = f, t;
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case In:
                  d = 10;
                  break e;
                case wh:
                  d = 9;
                  break e;
                case Ri:
                  d = 11, h = zd(h);
                  break e;
                case yo:
                  d = 14;
                  break e;
                case pl:
                  d = 16, h = null;
                  break e;
              }
            h = "", (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (h += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? a = "null" : zl(e) ? a = "array" : e !== void 0 && e.$$typeof === Hn ? (a = "<" + (at(e.type) || "Unknown") + " />", h = " Did you accidentally export a JSX literal instead of a component?") : a = typeof e, (d = i ? Jt(i) : null) && (h += `

Check the render method of \`` + d + "`."), d = 29, a = Error(
              "Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (a + "." + h)
            ), h = null;
        }
      return t = x(d, a, t, o), t.elementType = e, t.type = h, t.lanes = f, t._debugOwner = i, t;
    }
    function Rd(e, t, a) {
      return t = qc(
        e.type,
        e.key,
        e.props,
        e._owner,
        t,
        a
      ), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
    }
    function pu(e, t, a, i) {
      return e = x(7, e, i, t), e.lanes = a, e;
    }
    function Md(e, t, a) {
      return e = x(6, e, null, t), e.lanes = a, e;
    }
    function Pm(e) {
      var t = x(18, null, null, He);
      return t.stateNode = e, t;
    }
    function Er(e, t, a) {
      return t = x(
        4,
        e.children !== null ? e.children : [],
        e.key,
        t
      ), t.lanes = a, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t;
    }
    function ya(e, t) {
      if (typeof e == "object" && e !== null) {
        var a = Rb.get(e);
        return a !== void 0 ? a : (t = {
          value: e,
          source: t,
          stack: Pe(t)
        }, Rb.set(e, t), t);
      }
      return {
        value: e,
        source: t,
        stack: Pe(t)
      };
    }
    function gu(e, t) {
      Ki(), fm[rm++] = Zp, fm[rm++] = Ig, Ig = e, Zp = t;
    }
    function ey(e, t, a) {
      Ki(), Fu[Iu++] = Eo, Fu[Iu++] = To, Fu[Iu++] = Qs, Qs = e;
      var i = Eo;
      e = To;
      var o = 32 - Fl(i) - 1;
      i &= ~(1 << o), a += 1;
      var f = 32 - Fl(t) + o;
      if (30 < f) {
        var d = o - o % 5;
        f = (i & (1 << d) - 1).toString(32), i >>= d, o -= d, Eo = 1 << 32 - Fl(t) + o | a << o | i, To = f + e;
      } else
        Eo = 1 << f | a << o | i, To = e;
    }
    function Cd(e) {
      Ki(), e.return !== null && (gu(e, 1), ey(e, 1, 0));
    }
    function ty(e) {
      for (; e === Ig; )
        Ig = fm[--rm], fm[rm] = null, Zp = fm[--rm], fm[rm] = null;
      for (; e === Qs; )
        Qs = Fu[--Iu], Fu[Iu] = null, To = Fu[--Iu], Fu[Iu] = null, Eo = Fu[--Iu], Fu[Iu] = null;
    }
    function W0() {
      return Ki(), Qs !== null ? { id: Eo, overflow: To } : null;
    }
    function F0(e, t) {
      Ki(), Fu[Iu++] = Eo, Fu[Iu++] = To, Fu[Iu++] = Qs, Eo = t.id, To = t.overflow, Qs = e;
    }
    function Ki() {
      ft || console.error(
        "Expected to be hydrating. This is a bug in React. Please file an issue."
      );
    }
    function Yc(e, t) {
      if (e.return === null) {
        if (tu === null)
          tu = {
            fiber: e,
            children: [],
            serverProps: void 0,
            serverTail: [],
            distanceFromLeaf: t
          };
        else {
          if (tu.fiber !== e)
            throw Error(
              "Saw multiple hydration diff roots in a pass. This is a bug in React."
            );
          tu.distanceFromLeaf > t && (tu.distanceFromLeaf = t);
        }
        return tu;
      }
      var a = Yc(
        e.return,
        t + 1
      ).children;
      return 0 < a.length && a[a.length - 1].fiber === e ? (a = a[a.length - 1], a.distanceFromLeaf > t && (a.distanceFromLeaf = t), a) : (t = {
        fiber: e,
        children: [],
        serverProps: void 0,
        serverTail: [],
        distanceFromLeaf: t
      }, a.push(t), t);
    }
    function Ha() {
      ft && console.error(
        "We should not be hydrating here. This is a bug in React. Please file a bug."
      );
    }
    function $i(e, t) {
      bc || (e = Yc(e, 0), e.serverProps = null, t !== null && (t = Mg(t), e.serverTail.push(t)));
    }
    function si(e) {
      var t = 1 < arguments.length && arguments[1] !== void 0 ? arguments[1] : !1, a = "", i = tu;
      throw i !== null && (tu = null, a = sr(i)), vu(
        ya(
          Error(
            "Hydration failed because the server rendered " + (t ? "text" : "HTML") + ` didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch` + a
          ),
          e
        )
      ), Mb;
    }
    function ly(e) {
      var t = e.stateNode, a = e.type, i = e.memoizedProps;
      switch (t[Pl] = e, t[sa] = i, dc(a, i), a) {
        case "dialog":
          we("cancel", t), we("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          we("load", t);
          break;
        case "video":
        case "audio":
          for (a = 0; a < b0.length; a++)
            we(b0[a], t);
          break;
        case "source":
          we("error", t);
          break;
        case "img":
        case "image":
        case "link":
          we("error", t), we("load", t);
          break;
        case "details":
          we("toggle", t);
          break;
        case "input":
          Xl("input", i), we("invalid", t), _c(t, i), x0(
            t,
            i.value,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name,
            !0
          );
          break;
        case "option":
          jm(t, i);
          break;
        case "select":
          Xl("select", i), we("invalid", t), zc(t, i);
          break;
        case "textarea":
          Xl("textarea", i), we("invalid", t), Dc(t, i), Rc(
            t,
            i.value,
            i.defaultValue,
            i.children
          );
      }
      a = i.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || i.suppressHydrationWarning === !0 || gs(t.textContent, a) ? (i.popover != null && (we("beforetoggle", t), we("toggle", t)), i.onScroll != null && we("scroll", t), i.onScrollEnd != null && we("scrollend", t), i.onClick != null && (t.onclick = Ql), t = !0) : t = !1, t || si(e, !0);
    }
    function ay(e) {
      for (za = e.return; za; )
        switch (za.tag) {
          case 5:
          case 31:
          case 13:
            Pu = !1;
            return;
          case 27:
          case 3:
            Pu = !0;
            return;
          default:
            za = za.return;
        }
    }
    function Gc(e) {
      if (e !== za) return !1;
      if (!ft)
        return ay(e), ft = !0, !1;
      var t = e.tag, a;
      if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || bs(e.type, e.memoizedProps)), a = !a), a && Pt) {
        for (a = Pt; a; ) {
          var i = Yc(e, 0), o = Mg(a);
          i.serverTail.push(o), a = o.type === "Suspense" ? mc(a) : fn(a.nextSibling);
        }
        si(e);
      }
      if (ay(e), t === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
          throw Error(
            "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
          );
        Pt = mc(e);
      } else if (t === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
          throw Error(
            "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
          );
        Pt = mc(e);
      } else
        t === 27 ? (t = Pt, Di(e.type) ? (e = v1, v1 = null, Pt = e) : Pt = t) : Pt = za ? fn(e.stateNode.nextSibling) : null;
      return !0;
    }
    function di() {
      Pt = za = null, bc = ft = !1;
    }
    function ny() {
      var e = Bf;
      return e !== null && (gn === null ? gn = e : gn.push.apply(
        gn,
        e
      ), Bf = null), e;
    }
    function vu(e) {
      Bf === null ? Bf = [e] : Bf.push(e);
    }
    function Tr() {
      var e = tu;
      if (e !== null) {
        tu = null;
        for (var t = sr(e); 0 < e.children.length; )
          e = e.children[0];
        re(e.fiber, function() {
          console.error(
            `A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`,
            "https://react.dev/link/hydration-mismatch",
            t
          );
        });
      }
    }
    function ki() {
      sm = Pg = null, dm = !1;
    }
    function bu(e, t, a) {
      Ne(Cb, t._currentValue, e), t._currentValue = a, Ne(Ub, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== k1 && console.error(
        "Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."
      ), t._currentRenderer = k1;
    }
    function Su(e, t) {
      e._currentValue = Cb.current;
      var a = Ub.current;
      Oe(Ub, t), e._currentRenderer = a, Oe(Cb, t);
    }
    function hi(e, t, a) {
      for (; e !== null; ) {
        var i = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === a) break;
        e = e.return;
      }
      e !== a && console.error(
        "Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function Wi(e, t, a, i) {
      var o = e.child;
      for (o !== null && (o.return = e); o !== null; ) {
        var f = o.dependencies;
        if (f !== null) {
          var d = o.child;
          f = f.firstContext;
          e: for (; f !== null; ) {
            var h = f;
            f = o;
            for (var y = 0; y < t.length; y++)
              if (h.context === t[y]) {
                f.lanes |= a, h = f.alternate, h !== null && (h.lanes |= a), hi(
                  f.return,
                  a,
                  e
                ), i || (d = null);
                break e;
              }
            f = h.next;
          }
        } else if (o.tag === 18) {
          if (d = o.return, d === null)
            throw Error(
              "We just came from a parent so we must have had a parent. This is a bug in React."
            );
          d.lanes |= a, f = d.alternate, f !== null && (f.lanes |= a), hi(
            d,
            a,
            e
          ), d = null;
        } else d = o.child;
        if (d !== null) d.return = o;
        else
          for (d = o; d !== null; ) {
            if (d === e) {
              d = null;
              break;
            }
            if (o = d.sibling, o !== null) {
              o.return = d.return, d = o;
              break;
            }
            d = d.return;
          }
        o = d;
      }
    }
    function Fi(e, t, a, i) {
      e = null;
      for (var o = t, f = !1; o !== null; ) {
        if (!f) {
          if ((o.flags & 524288) !== 0) f = !0;
          else if ((o.flags & 262144) !== 0) break;
        }
        if (o.tag === 10) {
          var d = o.alternate;
          if (d === null)
            throw Error("Should have a current fiber. This is a bug in React.");
          if (d = d.memoizedProps, d !== null) {
            var h = o.type;
            hn(o.pendingProps.value, d.value) || (e !== null ? e.push(h) : e = [h]);
          }
        } else if (o === Us.current) {
          if (d = o.alternate, d === null)
            throw Error("Should have a current fiber. This is a bug in React.");
          d.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(O0) : e = [O0]);
        }
        o = o.return;
      }
      e !== null && Wi(
        t,
        e,
        a,
        i
      ), t.flags |= 262144;
    }
    function Ar(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!hn(
          e.context._currentValue,
          e.memoizedValue
        ))
          return !0;
        e = e.next;
      }
      return !1;
    }
    function en(e) {
      Pg = e, sm = null, e = e.dependencies, e !== null && (e.firstContext = null);
    }
    function Xt(e) {
      return dm && console.error(
        "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
      ), uy(Pg, e);
    }
    function Or(e, t) {
      return Pg === null && en(e), uy(e, t);
    }
    function uy(e, t) {
      var a = t._currentValue;
      if (t = { context: t, memoizedValue: a, next: null }, sm === null) {
        if (e === null)
          throw Error(
            "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
          );
        sm = t, e.dependencies = {
          lanes: 0,
          firstContext: t,
          _debugThenableState: null
        }, e.flags |= 524288;
      } else sm = sm.next = t;
      return a;
    }
    function iy() {
      return {
        controller: new ZT(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function wc(e) {
      e.controller.signal.aborted && console.warn(
        "A cache instance was retained after it was already freed. This likely indicates a bug in React."
      ), e.refCount++;
    }
    function _r(e) {
      e.refCount--, 0 > e.refCount && console.warn(
        "A cache instance was released after it was already freed. This likely indicates a bug in React."
      ), e.refCount === 0 && JT(KT, function() {
        e.controller.abort();
      });
    }
    function Xn(e, t, a) {
      (e & 127) !== 0 ? 0 > Sc && (Sc = Nl(), Kp = ev(t), Hb = t, a != null && (xb = de(a)), (vt & (ta | nu)) !== ma && (gl = !0, Yf = Jp), e = vf(), t = gf(), e !== hm || t !== $p ? hm = -1.1 : t !== null && (Yf = Jp), Zs = e, $p = t) : (e & 4194048) !== 0 && 0 > ei && (ei = Nl(), kp = ev(t), W1 = t, a != null && (F1 = de(a)), 0 > zo) && (e = vf(), t = gf(), (e !== wf || t !== Js) && (wf = -1.1), Gf = e, Js = t);
    }
    function I0(e) {
      if (0 > Sc) {
        Sc = Nl(), Kp = e._debugTask != null ? e._debugTask : null, (vt & (ta | nu)) !== ma && (Yf = Jp);
        var t = vf(), a = gf();
        t !== hm || a !== $p ? hm = -1.1 : a !== null && (Yf = Jp), Zs = t, $p = a;
      }
      0 > ei && (ei = Nl(), kp = e._debugTask != null ? e._debugTask : null, 0 > zo) && (e = vf(), t = gf(), (e !== wf || t !== Js) && (wf = -1.1), Gf = e, Js = t);
    }
    function Qn() {
      var e = Ls;
      return Ls = 0, e;
    }
    function xa(e) {
      var t = Ls;
      return Ls = e, t;
    }
    function Ii(e) {
      var t = Ls;
      return Ls += e, t;
    }
    function pa() {
      Ce = _e = -1.1;
    }
    function Ul() {
      var e = _e;
      return _e = -1.1, e;
    }
    function ga(e) {
      0 <= e && (_e = e);
    }
    function tn() {
      var e = hl;
      return hl = -0, e;
    }
    function ln(e) {
      0 <= e && (hl = e);
    }
    function Tn() {
      var e = nl;
      return nl = null, e;
    }
    function aa() {
      var e = gl;
      return gl = !1, e;
    }
    function Ud(e) {
      mn = Nl(), 0 > e.actualStartTime && (e.actualStartTime = mn);
    }
    function Ko(e) {
      if (0 <= mn) {
        var t = Nl() - mn;
        e.actualDuration += t, e.selfBaseDuration = t, mn = -1;
      }
    }
    function Xc(e) {
      if (0 <= mn) {
        var t = Nl() - mn;
        e.actualDuration += t, mn = -1;
      }
    }
    function Eu() {
      if (0 <= mn) {
        var e = Nl(), t = e - mn;
        mn = -1, Ls += t, hl += t, Ce = e;
      }
    }
    function Na(e) {
      nl === null && (nl = []), nl.push(e), Oo === null && (Oo = []), Oo.push(e);
    }
    function An() {
      mn = Nl(), 0 > _e && (_e = mn);
    }
    function an(e) {
      for (var t = e.child; t; )
        e.actualDuration += t.actualDuration, t = t.sibling;
    }
    function P0(e, t) {
      if (Fp === null) {
        var a = Fp = [];
        jb = 0, Ks = pt(), mm = {
          status: "pending",
          value: void 0,
          then: function(i) {
            a.push(i);
          }
        };
      }
      return jb++, t.then(zr, zr), t;
    }
    function zr() {
      if (--jb === 0 && (-1 < ei || (zo = -1.1), Fp !== null)) {
        mm !== null && (mm.status = "fulfilled");
        var e = Fp;
        Fp = null, Ks = 0, mm = null;
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Qc(e, t) {
      var a = [], i = {
        status: "pending",
        value: null,
        reason: null,
        then: function(o) {
          a.push(o);
        }
      };
      return e.then(
        function() {
          i.status = "fulfilled", i.value = t;
          for (var o = 0; o < a.length; o++) (0, a[o])(t);
        },
        function(o) {
          for (i.status = "rejected", i.reason = o, o = 0; o < a.length; o++)
            (0, a[o])(void 0);
        }
      ), i;
    }
    function Dr() {
      var e = $s.current;
      return e !== null ? e : Zt.pooledCache;
    }
    function Rr(e, t) {
      t === null ? Ne($s, $s.current, e) : Ne($s, t.pool, e);
    }
    function Hd() {
      var e = Dr();
      return e === null ? null : { parent: xl._currentValue, pool: e };
    }
    function cy() {
      return { didWarnAboutUncachedPromise: !1, thenables: [] };
    }
    function nn(e) {
      return e = e.status, e === "fulfilled" || e === "rejected";
    }
    function Lc(e, t, a) {
      X.actQueue !== null && (X.didUsePromise = !0);
      var i = e.thenables;
      if (a = i[a], a === void 0 ? i.push(t) : a !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error(
        "A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework."
      )), t.then(Ql, Ql), t = a), t._debugInfo === void 0) {
        e = performance.now(), i = t.displayName;
        var o = {
          name: typeof i == "string" ? i : "Promise",
          start: e,
          end: e,
          value: t
        };
        t._debugInfo = [{ awaited: o }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
          o.end = performance.now();
        }, t.then(e, e));
      }
      switch (t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw e = t.reason, $o(e), e;
        default:
          if (typeof t.status == "string")
            t.then(Ql, Ql);
          else {
            if (e = Zt, e !== null && 100 < e.shellSuspendCounter)
              throw Error(
                "An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
              );
            e = t, e.status = "pending", e.then(
              function(f) {
                if (t.status === "pending") {
                  var d = t;
                  d.status = "fulfilled", d.value = f;
                }
              },
              function(f) {
                if (t.status === "pending") {
                  var d = t;
                  d.status = "rejected", d.reason = f;
                }
              }
            );
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw e = t.reason, $o(e), e;
          }
          throw Ws = t, n0 = !0, ym;
      }
    }
    function un(e) {
      try {
        return IT(e);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function" ? (Ws = t, n0 = !0, ym) : t;
      }
    }
    function Mr() {
      if (Ws === null)
        throw Error(
          "Expected a suspended thenable. This is a bug in React. Please file an issue."
        );
      var e = Ws;
      return Ws = null, n0 = !1, e;
    }
    function $o(e) {
      if (e === ym || e === ov)
        throw Error(
          "Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
        );
    }
    function jt(e) {
      var t = ke;
      return e != null && (ke = t === null ? e : t.concat(e)), t;
    }
    function ja() {
      var e = ke;
      if (e != null) {
        for (var t = e.length - 1; 0 <= t; t--)
          if (e[t].name != null) {
            var a = e[t].debugTask;
            if (a != null) return a;
          }
      }
      return null;
    }
    function Ln(e, t, a) {
      for (var i = Object.keys(e.props), o = 0; o < i.length; o++) {
        var f = i[o];
        if (f !== "children" && f !== "key") {
          t === null && (t = Rd(e, a.mode, 0), t._debugInfo = ke, t.return = a), re(
            t,
            function(d) {
              console.error(
                "Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.",
                d
              );
            },
            f
          );
          break;
        }
      }
    }
    function cn(e) {
      var t = u0;
      return u0 += 1, pm === null && (pm = cy()), Lc(pm, e, t);
    }
    function Ba(e, t) {
      t = t.props.ref, e.ref = t !== void 0 ? t : null;
    }
    function Tu(e, t) {
      throw t.$$typeof === zp ? Error(
        `A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`
      ) : (e = Object.prototype.toString.call(t), Error(
        "Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."
      ));
    }
    function Cr(e, t) {
      var a = ja();
      a !== null ? a.run(
        Tu.bind(null, e, t)
      ) : Tu(e, t);
    }
    function xd(e, t) {
      var a = de(e) || "Component";
      gS[a] || (gS[a] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error(
        `Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`,
        t,
        t,
        t
      ) : console.error(
        `Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`,
        t,
        t,
        a,
        t,
        a
      ));
    }
    function ko(e, t) {
      var a = ja();
      a !== null ? a.run(
        xd.bind(null, e, t)
      ) : xd(e, t);
    }
    function oy(e, t) {
      var a = de(e) || "Component";
      vS[a] || (vS[a] = !0, t = String(t), e.tag === 3 ? console.error(
        `Symbols are not valid as a React child.
  root.render(%s)`,
        t
      ) : console.error(
        `Symbols are not valid as a React child.
  <%s>%s</%s>`,
        a,
        t,
        a
      ));
    }
    function Sl(e, t) {
      var a = ja();
      a !== null ? a.run(
        oy.bind(null, e, t)
      ) : oy(e, t);
    }
    function Qt(e) {
      function t(b, E) {
        if (e) {
          var _ = b.deletions;
          _ === null ? (b.deletions = [E], b.flags |= 16) : _.push(E);
        }
      }
      function a(b, E) {
        if (!e) return null;
        for (; E !== null; )
          t(b, E), E = E.sibling;
        return null;
      }
      function i(b) {
        for (var E = /* @__PURE__ */ new Map(); b !== null; )
          b.key !== null ? E.set(b.key, b) : E.set(b.index, b), b = b.sibling;
        return E;
      }
      function o(b, E) {
        return b = yu(b, E), b.index = 0, b.sibling = null, b;
      }
      function f(b, E, _) {
        return b.index = _, e ? (_ = b.alternate, _ !== null ? (_ = _.index, _ < E ? (b.flags |= 67108866, E) : _) : (b.flags |= 67108866, E)) : (b.flags |= 1048576, E);
      }
      function d(b) {
        return e && b.alternate === null && (b.flags |= 67108866), b;
      }
      function h(b, E, _, K) {
        return E === null || E.tag !== 6 ? (E = Md(
          _,
          b.mode,
          K
        ), E.return = b, E._debugOwner = b, E._debugTask = b._debugTask, E._debugInfo = ke, E) : (E = o(E, _), E.return = b, E._debugInfo = ke, E);
      }
      function y(b, E, _, K) {
        var ie = _.type;
        return ie === Wl ? (E = z(
          b,
          E,
          _.props.children,
          K,
          _.key
        ), Ln(_, E, b), E) : E !== null && (E.elementType === ie || Bc(E, _) || typeof ie == "object" && ie !== null && ie.$$typeof === pl && un(ie) === E.type) ? (E = o(E, _.props), Ba(E, _), E.return = b, E._debugOwner = _._owner, E._debugInfo = ke, E) : (E = Rd(_, b.mode, K), Ba(E, _), E.return = b, E._debugInfo = ke, E);
      }
      function p(b, E, _, K) {
        return E === null || E.tag !== 4 || E.stateNode.containerInfo !== _.containerInfo || E.stateNode.implementation !== _.implementation ? (E = Er(_, b.mode, K), E.return = b, E._debugInfo = ke, E) : (E = o(E, _.children || []), E.return = b, E._debugInfo = ke, E);
      }
      function z(b, E, _, K, ie) {
        return E === null || E.tag !== 7 ? (E = pu(
          _,
          b.mode,
          K,
          ie
        ), E.return = b, E._debugOwner = b, E._debugTask = b._debugTask, E._debugInfo = ke, E) : (E = o(E, _), E.return = b, E._debugInfo = ke, E);
      }
      function R(b, E, _) {
        if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
          return E = Md(
            "" + E,
            b.mode,
            _
          ), E.return = b, E._debugOwner = b, E._debugTask = b._debugTask, E._debugInfo = ke, E;
        if (typeof E == "object" && E !== null) {
          switch (E.$$typeof) {
            case Hn:
              return _ = Rd(
                E,
                b.mode,
                _
              ), Ba(_, E), _.return = b, b = jt(E._debugInfo), _._debugInfo = ke, ke = b, _;
            case zf:
              return E = Er(
                E,
                b.mode,
                _
              ), E.return = b, E._debugInfo = ke, E;
            case pl:
              var K = jt(E._debugInfo);
              return E = un(E), b = R(b, E, _), ke = K, b;
          }
          if (zl(E) || Ct(E))
            return _ = pu(
              E,
              b.mode,
              _,
              null
            ), _.return = b, _._debugOwner = b, _._debugTask = b._debugTask, b = jt(E._debugInfo), _._debugInfo = ke, ke = b, _;
          if (typeof E.then == "function")
            return K = jt(E._debugInfo), b = R(
              b,
              cn(E),
              _
            ), ke = K, b;
          if (E.$$typeof === In)
            return R(
              b,
              Or(b, E),
              _
            );
          Cr(b, E);
        }
        return typeof E == "function" && ko(b, E), typeof E == "symbol" && Sl(b, E), null;
      }
      function S(b, E, _, K) {
        var ie = E !== null ? E.key : null;
        if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
          return ie !== null ? null : h(b, E, "" + _, K);
        if (typeof _ == "object" && _ !== null) {
          switch (_.$$typeof) {
            case Hn:
              return _.key === ie ? (ie = jt(_._debugInfo), b = y(
                b,
                E,
                _,
                K
              ), ke = ie, b) : null;
            case zf:
              return _.key === ie ? p(b, E, _, K) : null;
            case pl:
              return ie = jt(_._debugInfo), _ = un(_), b = S(
                b,
                E,
                _,
                K
              ), ke = ie, b;
          }
          if (zl(_) || Ct(_))
            return ie !== null ? null : (ie = jt(_._debugInfo), b = z(
              b,
              E,
              _,
              K,
              null
            ), ke = ie, b);
          if (typeof _.then == "function")
            return ie = jt(_._debugInfo), b = S(
              b,
              E,
              cn(_),
              K
            ), ke = ie, b;
          if (_.$$typeof === In)
            return S(
              b,
              E,
              Or(b, _),
              K
            );
          Cr(b, _);
        }
        return typeof _ == "function" && ko(b, _), typeof _ == "symbol" && Sl(b, _), null;
      }
      function Y(b, E, _, K, ie) {
        if (typeof K == "string" && K !== "" || typeof K == "number" || typeof K == "bigint")
          return b = b.get(_) || null, h(E, b, "" + K, ie);
        if (typeof K == "object" && K !== null) {
          switch (K.$$typeof) {
            case Hn:
              return _ = b.get(
                K.key === null ? _ : K.key
              ) || null, b = jt(K._debugInfo), E = y(
                E,
                _,
                K,
                ie
              ), ke = b, E;
            case zf:
              return b = b.get(
                K.key === null ? _ : K.key
              ) || null, p(E, b, K, ie);
            case pl:
              var Ye = jt(K._debugInfo);
              return K = un(K), E = Y(
                b,
                E,
                _,
                K,
                ie
              ), ke = Ye, E;
          }
          if (zl(K) || Ct(K))
            return _ = b.get(_) || null, b = jt(K._debugInfo), E = z(
              E,
              _,
              K,
              ie,
              null
            ), ke = b, E;
          if (typeof K.then == "function")
            return Ye = jt(K._debugInfo), E = Y(
              b,
              E,
              _,
              cn(K),
              ie
            ), ke = Ye, E;
          if (K.$$typeof === In)
            return Y(
              b,
              E,
              _,
              Or(E, K),
              ie
            );
          Cr(E, K);
        }
        return typeof K == "function" && ko(E, K), typeof K == "symbol" && Sl(E, K), null;
      }
      function ne(b, E, _, K) {
        if (typeof _ != "object" || _ === null) return K;
        switch (_.$$typeof) {
          case Hn:
          case zf:
            me(b, E, _);
            var ie = _.key;
            if (typeof ie != "string") break;
            if (K === null) {
              K = /* @__PURE__ */ new Set(), K.add(ie);
              break;
            }
            if (!K.has(ie)) {
              K.add(ie);
              break;
            }
            re(E, function() {
              console.error(
                "Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.",
                ie
              );
            });
            break;
          case pl:
            _ = un(_), ne(b, E, _, K);
        }
        return K;
      }
      function fe(b, E, _, K) {
        for (var ie = null, Ye = null, Ae = null, be = E, Ke = E = 0, el = null; be !== null && Ke < _.length; Ke++) {
          be.index > Ke ? (el = be, be = null) : el = be.sibling;
          var Ml = S(
            b,
            be,
            _[Ke],
            K
          );
          if (Ml === null) {
            be === null && (be = el);
            break;
          }
          ie = ne(
            b,
            Ml,
            _[Ke],
            ie
          ), e && be && Ml.alternate === null && t(b, be), E = f(Ml, E, Ke), Ae === null ? Ye = Ml : Ae.sibling = Ml, Ae = Ml, be = el;
        }
        if (Ke === _.length)
          return a(b, be), ft && gu(b, Ke), Ye;
        if (be === null) {
          for (; Ke < _.length; Ke++)
            be = R(b, _[Ke], K), be !== null && (ie = ne(
              b,
              be,
              _[Ke],
              ie
            ), E = f(
              be,
              E,
              Ke
            ), Ae === null ? Ye = be : Ae.sibling = be, Ae = be);
          return ft && gu(b, Ke), Ye;
        }
        for (be = i(be); Ke < _.length; Ke++)
          el = Y(
            be,
            b,
            Ke,
            _[Ke],
            K
          ), el !== null && (ie = ne(
            b,
            el,
            _[Ke],
            ie
          ), e && el.alternate !== null && be.delete(
            el.key === null ? Ke : el.key
          ), E = f(
            el,
            E,
            Ke
          ), Ae === null ? Ye = el : Ae.sibling = el, Ae = el);
        return e && be.forEach(function(No) {
          return t(b, No);
        }), ft && gu(b, Ke), Ye;
      }
      function kt(b, E, _, K) {
        if (_ == null)
          throw Error("An iterable object provided no iterator.");
        for (var ie = null, Ye = null, Ae = E, be = E = 0, Ke = null, el = null, Ml = _.next(); Ae !== null && !Ml.done; be++, Ml = _.next()) {
          Ae.index > be ? (Ke = Ae, Ae = null) : Ke = Ae.sibling;
          var No = S(b, Ae, Ml.value, K);
          if (No === null) {
            Ae === null && (Ae = Ke);
            break;
          }
          el = ne(
            b,
            No,
            Ml.value,
            el
          ), e && Ae && No.alternate === null && t(b, Ae), E = f(No, E, be), Ye === null ? ie = No : Ye.sibling = No, Ye = No, Ae = Ke;
        }
        if (Ml.done)
          return a(b, Ae), ft && gu(b, be), ie;
        if (Ae === null) {
          for (; !Ml.done; be++, Ml = _.next())
            Ae = R(b, Ml.value, K), Ae !== null && (el = ne(
              b,
              Ae,
              Ml.value,
              el
            ), E = f(
              Ae,
              E,
              be
            ), Ye === null ? ie = Ae : Ye.sibling = Ae, Ye = Ae);
          return ft && gu(b, be), ie;
        }
        for (Ae = i(Ae); !Ml.done; be++, Ml = _.next())
          Ke = Y(
            Ae,
            b,
            be,
            Ml.value,
            K
          ), Ke !== null && (el = ne(
            b,
            Ke,
            Ml.value,
            el
          ), e && Ke.alternate !== null && Ae.delete(
            Ke.key === null ? be : Ke.key
          ), E = f(
            Ke,
            E,
            be
          ), Ye === null ? ie = Ke : Ye.sibling = Ke, Ye = Ke);
        return e && Ae.forEach(function(TA) {
          return t(b, TA);
        }), ft && gu(b, be), ie;
      }
      function ht(b, E, _, K) {
        if (typeof _ == "object" && _ !== null && _.type === Wl && _.key === null && (Ln(_, null, b), _ = _.props.children), typeof _ == "object" && _ !== null) {
          switch (_.$$typeof) {
            case Hn:
              var ie = jt(_._debugInfo);
              e: {
                for (var Ye = _.key; E !== null; ) {
                  if (E.key === Ye) {
                    if (Ye = _.type, Ye === Wl) {
                      if (E.tag === 7) {
                        a(
                          b,
                          E.sibling
                        ), K = o(
                          E,
                          _.props.children
                        ), K.return = b, K._debugOwner = _._owner, K._debugInfo = ke, Ln(_, K, b), b = K;
                        break e;
                      }
                    } else if (E.elementType === Ye || Bc(
                      E,
                      _
                    ) || typeof Ye == "object" && Ye !== null && Ye.$$typeof === pl && un(Ye) === E.type) {
                      a(
                        b,
                        E.sibling
                      ), K = o(E, _.props), Ba(K, _), K.return = b, K._debugOwner = _._owner, K._debugInfo = ke, b = K;
                      break e;
                    }
                    a(b, E);
                    break;
                  } else t(b, E);
                  E = E.sibling;
                }
                _.type === Wl ? (K = pu(
                  _.props.children,
                  b.mode,
                  K,
                  _.key
                ), K.return = b, K._debugOwner = b, K._debugTask = b._debugTask, K._debugInfo = ke, Ln(_, K, b), b = K) : (K = Rd(
                  _,
                  b.mode,
                  K
                ), Ba(K, _), K.return = b, K._debugInfo = ke, b = K);
              }
              return b = d(b), ke = ie, b;
            case zf:
              e: {
                for (ie = _, _ = ie.key; E !== null; ) {
                  if (E.key === _)
                    if (E.tag === 4 && E.stateNode.containerInfo === ie.containerInfo && E.stateNode.implementation === ie.implementation) {
                      a(
                        b,
                        E.sibling
                      ), K = o(
                        E,
                        ie.children || []
                      ), K.return = b, b = K;
                      break e;
                    } else {
                      a(b, E);
                      break;
                    }
                  else t(b, E);
                  E = E.sibling;
                }
                K = Er(
                  ie,
                  b.mode,
                  K
                ), K.return = b, b = K;
              }
              return d(b);
            case pl:
              return ie = jt(_._debugInfo), _ = un(_), b = ht(
                b,
                E,
                _,
                K
              ), ke = ie, b;
          }
          if (zl(_))
            return ie = jt(_._debugInfo), b = fe(
              b,
              E,
              _,
              K
            ), ke = ie, b;
          if (Ct(_)) {
            if (ie = jt(_._debugInfo), Ye = Ct(_), typeof Ye != "function")
              throw Error(
                "An object is not an iterable. This error is likely caused by a bug in React. Please file an issue."
              );
            var Ae = Ye.call(_);
            return Ae === _ ? (b.tag !== 0 || Object.prototype.toString.call(b.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(Ae) !== "[object Generator]") && (yS || console.error(
              "Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."
            ), yS = !0) : _.entries !== Ye || Gb || (console.error(
              "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
            ), Gb = !0), b = kt(
              b,
              E,
              Ae,
              K
            ), ke = ie, b;
          }
          if (typeof _.then == "function")
            return ie = jt(_._debugInfo), b = ht(
              b,
              E,
              cn(_),
              K
            ), ke = ie, b;
          if (_.$$typeof === In)
            return ht(
              b,
              E,
              Or(b, _),
              K
            );
          Cr(b, _);
        }
        return typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint" ? (ie = "" + _, E !== null && E.tag === 6 ? (a(
          b,
          E.sibling
        ), K = o(E, ie), K.return = b, b = K) : (a(b, E), K = Md(
          ie,
          b.mode,
          K
        ), K.return = b, K._debugOwner = b, K._debugTask = b._debugTask, K._debugInfo = ke, b = K), d(b)) : (typeof _ == "function" && ko(b, _), typeof _ == "symbol" && Sl(b, _), a(b, E));
      }
      return function(b, E, _, K) {
        var ie = ke;
        ke = null;
        try {
          u0 = 0;
          var Ye = ht(
            b,
            E,
            _,
            K
          );
          return pm = null, Ye;
        } catch (el) {
          if (el === ym || el === ov) throw el;
          var Ae = x(29, el, null, b.mode);
          Ae.lanes = K, Ae.return = b;
          var be = Ae._debugInfo = ke;
          if (Ae._debugOwner = b._debugOwner, Ae._debugTask = b._debugTask, be != null) {
            for (var Ke = be.length - 1; 0 <= Ke; Ke--)
              if (typeof be[Ke].stack == "string") {
                Ae._debugOwner = be[Ke], Ae._debugTask = be[Ke].debugTask;
                break;
              }
          }
          return Ae;
        } finally {
          ke = ie;
        }
      };
    }
    function ct(e, t) {
      var a = zl(e);
      return e = !a && typeof Ct(e) == "function", a || e ? (a = a ? "array" : "iterable", console.error(
        "A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>",
        a,
        t,
        a
      ), !1) : !0;
    }
    function Au(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function qa(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      });
    }
    function Ou(e) {
      return {
        lane: e,
        tag: SS,
        payload: null,
        callback: null,
        next: null
      };
    }
    function va(e, t, a) {
      var i = e.updateQueue;
      if (i === null) return null;
      if (i = i.shared, Xb === i && !AS) {
        var o = de(e);
        console.error(
          `An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`,
          o
        ), AS = !0;
      }
      return (vt & ta) !== ma ? (o = i.pending, o === null ? t.next = t : (t.next = o.next, o.next = t), i.pending = t, t = Sr(e), Im(e, null, a), t) : (Zi(e, i, t, a), Sr(e));
    }
    function Wo(e, t, a) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
        var i = t.lanes;
        i &= e.pendingLanes, a |= i, t.lanes = a, ur(e, a);
      }
    }
    function Ur(e, t) {
      var a = e.updateQueue, i = e.alternate;
      if (i !== null && (i = i.updateQueue, a === i)) {
        var o = null, f = null;
        if (a = a.firstBaseUpdate, a !== null) {
          do {
            var d = {
              lane: a.lane,
              tag: a.tag,
              payload: a.payload,
              callback: null,
              next: null
            };
            f === null ? o = f = d : f = f.next = d, a = a.next;
          } while (a !== null);
          f === null ? o = f = t : f = f.next = t;
        } else o = f = t;
        a = {
          baseState: i.baseState,
          firstBaseUpdate: o,
          lastBaseUpdate: f,
          shared: i.shared,
          callbacks: i.callbacks
        }, e.updateQueue = a;
        return;
      }
      e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
    }
    function _u() {
      if (Qb) {
        var e = mm;
        if (e !== null) throw e;
      }
    }
    function Vn(e, t, a, i) {
      Qb = !1;
      var o = e.updateQueue;
      Xf = !1, Xb = o.shared;
      var f = o.firstBaseUpdate, d = o.lastBaseUpdate, h = o.shared.pending;
      if (h !== null) {
        o.shared.pending = null;
        var y = h, p = y.next;
        y.next = null, d === null ? f = p : d.next = p, d = y;
        var z = e.alternate;
        z !== null && (z = z.updateQueue, h = z.lastBaseUpdate, h !== d && (h === null ? z.firstBaseUpdate = p : h.next = p, z.lastBaseUpdate = y));
      }
      if (f !== null) {
        var R = o.baseState;
        d = 0, z = p = y = null, h = f;
        do {
          var S = h.lane & -536870913, Y = S !== h.lane;
          if (Y ? (We & S) === S : (i & S) === S) {
            S !== 0 && S === Ks && (Qb = !0), z !== null && (z = z.next = {
              lane: 0,
              tag: h.tag,
              payload: h.payload,
              callback: null,
              next: null
            });
            e: {
              S = e;
              var ne = h, fe = t, kt = a;
              switch (ne.tag) {
                case ES:
                  if (ne = ne.payload, typeof ne == "function") {
                    dm = !0;
                    var ht = ne.call(
                      kt,
                      R,
                      fe
                    );
                    if (S.mode & $a) {
                      pe(!0);
                      try {
                        ne.call(kt, R, fe);
                      } finally {
                        pe(!1);
                      }
                    }
                    dm = !1, R = ht;
                    break e;
                  }
                  R = ne;
                  break e;
                case wb:
                  S.flags = S.flags & -65537 | 128;
                case SS:
                  if (ht = ne.payload, typeof ht == "function") {
                    if (dm = !0, ne = ht.call(
                      kt,
                      R,
                      fe
                    ), S.mode & $a) {
                      pe(!0);
                      try {
                        ht.call(kt, R, fe);
                      } finally {
                        pe(!1);
                      }
                    }
                    dm = !1;
                  } else ne = ht;
                  if (ne == null) break e;
                  R = Je({}, R, ne);
                  break e;
                case TS:
                  Xf = !0;
              }
            }
            S = h.callback, S !== null && (e.flags |= 64, Y && (e.flags |= 8192), Y = o.callbacks, Y === null ? o.callbacks = [S] : Y.push(S));
          } else
            Y = {
              lane: S,
              tag: h.tag,
              payload: h.payload,
              callback: h.callback,
              next: null
            }, z === null ? (p = z = Y, y = R) : z = z.next = Y, d |= S;
          if (h = h.next, h === null) {
            if (h = o.shared.pending, h === null)
              break;
            Y = h, h = Y.next, Y.next = null, o.lastBaseUpdate = Y, o.shared.pending = null;
          }
        } while (!0);
        z === null && (y = R), o.baseState = y, o.firstBaseUpdate = p, o.lastBaseUpdate = z, f === null && (o.shared.lanes = 0), Vf |= d, e.lanes = d, e.memoizedState = R;
      }
      Xb = null;
    }
    function Nd(e, t) {
      if (typeof e != "function")
        throw Error(
          "Invalid argument passed as callback. Expected a function. Instead received: " + e
        );
      e.call(t);
    }
    function Hr(e, t) {
      var a = e.shared.hiddenCallbacks;
      if (a !== null)
        for (e.shared.hiddenCallbacks = null, e = 0; e < a.length; e++)
          Nd(a[e], t);
    }
    function jd(e, t) {
      var a = e.callbacks;
      if (a !== null)
        for (e.callbacks = null, e = 0; e < a.length; e++)
          Nd(a[e], t);
    }
    function Pi(e, t) {
      var a = Tc;
      Ne(rv, a, e), Ne(gm, t, e), Tc = a | t.baseLanes;
    }
    function Zn(e) {
      Ne(rv, Tc, e), Ne(
        gm,
        gm.current,
        e
      );
    }
    function zu(e) {
      Tc = rv.current, Oe(gm, e), Oe(rv, e);
    }
    function na(e) {
      var t = e.alternate;
      Ne(
        Rl,
        Rl.current & vm,
        e
      ), Ne(lu, e, e), ti === null && (t === null || gm.current !== null || t.memoizedState !== null) && (ti = e);
    }
    function xr(e) {
      Ne(Rl, Rl.current, e), Ne(lu, e, e), ti === null && (ti = e);
    }
    function Bd(e) {
      e.tag === 22 ? (Ne(Rl, Rl.current, e), Ne(lu, e, e), ti === null && (ti = e)) : on(e);
    }
    function on(e) {
      Ne(Rl, Rl.current, e), Ne(
        lu,
        lu.current,
        e
      );
    }
    function ua(e) {
      Oe(lu, e), ti === e && (ti = null), Oe(Rl, e);
    }
    function Du(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var a = t.memoizedState;
          if (a !== null && (a = a.dehydrated, a === null || rp(a) || zh(a)))
            return t;
        } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
      return null;
    }
    function Te() {
      var e = G;
      ai === null ? ai = [e] : ai.push(e);
    }
    function I() {
      var e = G;
      if (ai !== null && (Mo++, ai[Mo] !== e)) {
        var t = de(qe);
        if (!OS.has(t) && (OS.add(t), ai !== null)) {
          for (var a = "", i = 0; i <= Mo; i++) {
            var o = ai[i], f = i === Mo ? e : o;
            for (o = i + 1 + ". " + o; 30 > o.length; )
              o += " ";
            o += f + `
`, a += o;
          }
          console.error(
            `React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`,
            t,
            a
          );
        }
      }
    }
    function Vc(e) {
      e == null || zl(e) || console.error(
        "%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.",
        G,
        typeof e
      );
    }
    function qd() {
      var e = de(qe);
      zS.has(e) || (zS.add(e), console.error(
        "ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.",
        e
      ));
    }
    function cl() {
      throw Error(
        `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
      );
    }
    function fy(e, t) {
      if (o0) return !1;
      if (t === null)
        return console.error(
          "%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.",
          G
        ), !1;
      e.length !== t.length && console.error(
        `The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`,
        G,
        "[" + t.join(", ") + "]",
        "[" + e.join(", ") + "]"
      );
      for (var a = 0; a < t.length && a < e.length; a++)
        if (!hn(e[a], t[a])) return !1;
      return !0;
    }
    function ol(e, t, a, i, o, f) {
      Do = f, qe = t, ai = e !== null ? e._debugHookTypes : null, Mo = -1, o0 = e !== null && e.type !== t.type, (Object.prototype.toString.call(a) === "[object AsyncFunction]" || Object.prototype.toString.call(a) === "[object AsyncGeneratorFunction]") && (f = de(qe), Lb.has(f) || (Lb.add(f), console.error(
        "%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.",
        f === null ? "An unknown Component" : "<" + f + ">"
      ))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, X.H = e !== null && e.memoizedState !== null ? Zb : ai !== null ? DS : Vb, Is = f = (t.mode & $a) !== He;
      var d = Bb(a, i, o);
      if (Is = !1, Sm && (d = Zc(
        t,
        a,
        i,
        o
      )), f) {
        pe(!0);
        try {
          d = Zc(
            t,
            a,
            i,
            o
          );
        } finally {
          pe(!1);
        }
      }
      return Yd(e, t), d;
    }
    function Yd(e, t) {
      t._debugHookTypes = ai, t.dependencies === null ? Ro !== null && (t.dependencies = {
        lanes: 0,
        firstContext: null,
        _debugThenableState: Ro
      }) : t.dependencies._debugThenableState = Ro, X.H = f0;
      var a = Vt !== null && Vt.next !== null;
      if (Do = 0, ai = G = jl = Vt = qe = null, Mo = -1, e !== null && (e.flags & 65011712) !== (t.flags & 65011712) && console.error(
        "Internal React error: Expected static flag was missing. Please notify the React team."
      ), dv = !1, c0 = 0, Ro = null, a)
        throw Error(
          "Rendered fewer hooks than expected. This may be caused by an accidental early return statement."
        );
      e === null || Bl || (e = e.dependencies, e !== null && Ar(e) && (Bl = !0)), n0 ? (n0 = !1, e = !0) : e = !1, e && (t = de(t) || "Unknown", _S.has(t) || Lb.has(t) || (_S.add(t), console.error(
        "`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary."
      )));
    }
    function Zc(e, t, a, i) {
      qe = e;
      var o = 0;
      do {
        if (Sm && (Ro = null), c0 = 0, Sm = !1, o >= eA)
          throw Error(
            "Too many re-renders. React limits the number of renders to prevent an infinite loop."
          );
        if (o += 1, o0 = !1, jl = Vt = null, e.updateQueue != null) {
          var f = e.updateQueue;
          f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
        }
        Mo = -1, X.H = RS, f = Bb(t, a, i);
      } while (Sm);
      return f;
    }
    function Nr() {
      var e = X.H, t = e.useState()[0];
      return t = typeof t.then == "function" ? Fo(t) : t, e = e.useState()[0], (Vt !== null ? Vt.memoizedState : null) !== e && (qe.flags |= 1024), t;
    }
    function jr() {
      var e = hv !== 0;
      return hv = 0, e;
    }
    function ec(e, t, a) {
      t.updateQueue = e.updateQueue, t.flags = (t.mode & Hi) !== He ? t.flags & -402655237 : t.flags & -2053, e.lanes &= ~a;
    }
    function tc(e) {
      if (dv) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next;
        }
        dv = !1;
      }
      Do = 0, ai = jl = Vt = qe = null, Mo = -1, G = null, Sm = !1, c0 = hv = 0, Ro = null;
    }
    function ba() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return jl === null ? qe.memoizedState = jl = e : jl = jl.next = e, jl;
    }
    function zt() {
      if (Vt === null) {
        var e = qe.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Vt.next;
      var t = jl === null ? qe.memoizedState : jl.next;
      if (t !== null)
        jl = t, Vt = e;
      else {
        if (e === null)
          throw qe.alternate === null ? Error(
            "Update hook called on initial render. This is likely a bug in React. Please file an issue."
          ) : Error("Rendered more hooks than during the previous render.");
        Vt = e, e = {
          memoizedState: Vt.memoizedState,
          baseState: Vt.baseState,
          baseQueue: Vt.baseQueue,
          queue: Vt.queue,
          next: null
        }, jl === null ? qe.memoizedState = jl = e : jl = jl.next = e;
      }
      return jl;
    }
    function Gd() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Fo(e) {
      var t = c0;
      return c0 += 1, Ro === null && (Ro = cy()), e = Lc(Ro, e, t), t = qe, (jl === null ? t.memoizedState : jl.next) === null && (t = t.alternate, X.H = t !== null && t.memoizedState !== null ? Zb : Vb), e;
    }
    function Ya(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Fo(e);
        if (e.$$typeof === In) return Xt(e);
      }
      throw Error("An unsupported type was passed to use(): " + String(e));
    }
    function mi(e) {
      var t = null, a = qe.updateQueue;
      if (a !== null && (t = a.memoCache), t == null) {
        var i = qe.alternate;
        i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
          data: i.data.map(function(o) {
            return o.slice();
          }),
          index: 0
        })));
      }
      if (t == null && (t = { data: [], index: 0 }), a === null && (a = Gd(), qe.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0 || o0)
        for (a = t.data[t.index] = Array(e), i = 0; i < e; i++)
          a[i] = ob;
      else
        a.length !== e && console.error(
          "Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.",
          a.length,
          e
        );
      return t.index++, a;
    }
    function Ga(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function wd(e, t, a) {
      var i = ba();
      if (a !== void 0) {
        var o = a(t);
        if (Is) {
          pe(!0);
          try {
            a(t);
          } finally {
            pe(!1);
          }
        }
      } else o = t;
      return i.memoizedState = i.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, i.queue = e, e = e.dispatch = gy.bind(
        null,
        qe,
        e
      ), [i.memoizedState, e];
    }
    function Jn(e) {
      var t = zt();
      return Br(t, Vt, e);
    }
    function Br(e, t, a) {
      var i = e.queue;
      if (i === null)
        throw Error(
          "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
        );
      i.lastRenderedReducer = a;
      var o = e.baseQueue, f = i.pending;
      if (f !== null) {
        if (o !== null) {
          var d = o.next;
          o.next = f.next, f.next = d;
        }
        t.baseQueue !== o && console.error(
          "Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."
        ), t.baseQueue = o = f, i.pending = null;
      }
      if (f = e.baseState, o === null) e.memoizedState = f;
      else {
        t = o.next;
        var h = d = null, y = null, p = t, z = !1;
        do {
          var R = p.lane & -536870913;
          if (R !== p.lane ? (We & R) === R : (Do & R) === R) {
            var S = p.revertLane;
            if (S === 0)
              y !== null && (y = y.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: p.action,
                hasEagerState: p.hasEagerState,
                eagerState: p.eagerState,
                next: null
              }), R === Ks && (z = !0);
            else if ((Do & S) === S) {
              p = p.next, S === Ks && (z = !0);
              continue;
            } else
              R = {
                lane: 0,
                revertLane: p.revertLane,
                gesture: null,
                action: p.action,
                hasEagerState: p.hasEagerState,
                eagerState: p.eagerState,
                next: null
              }, y === null ? (h = y = R, d = f) : y = y.next = R, qe.lanes |= S, Vf |= S;
            R = p.action, Is && a(f, R), f = p.hasEagerState ? p.eagerState : a(f, R);
          } else
            S = {
              lane: R,
              revertLane: p.revertLane,
              gesture: p.gesture,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, y === null ? (h = y = S, d = f) : y = y.next = S, qe.lanes |= R, Vf |= R;
          p = p.next;
        } while (p !== null && p !== t);
        if (y === null ? d = f : y.next = h, !hn(f, e.memoizedState) && (Bl = !0, z && (a = mm, a !== null)))
          throw a;
        e.memoizedState = f, e.baseState = d, e.baseQueue = y, i.lastRenderedState = f;
      }
      return o === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
    }
    function lc(e) {
      var t = zt(), a = t.queue;
      if (a === null)
        throw Error(
          "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
        );
      a.lastRenderedReducer = e;
      var i = a.dispatch, o = a.pending, f = t.memoizedState;
      if (o !== null) {
        a.pending = null;
        var d = o = o.next;
        do
          f = e(f, d.action), d = d.next;
        while (d !== o);
        hn(f, t.memoizedState) || (Bl = !0), t.memoizedState = f, t.baseQueue === null && (t.baseState = f), a.lastRenderedState = f;
      }
      return [f, i];
    }
    function Io(e, t, a) {
      var i = qe, o = ba();
      if (ft) {
        if (a === void 0)
          throw Error(
            "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
          );
        var f = a();
        bm || f === a() || (console.error(
          "The result of getServerSnapshot should be cached to avoid an infinite loop"
        ), bm = !0);
      } else {
        if (f = t(), bm || (a = t(), hn(f, a) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), bm = !0)), Zt === null)
          throw Error(
            "Expected a work-in-progress root. This is a bug in React. Please file an issue."
          );
        (We & 127) !== 0 || ry(i, t, f);
      }
      return o.memoizedState = f, a = { value: f, getSnapshot: t }, o.queue = a, Xr(
        nc.bind(null, i, a, e),
        [e]
      ), i.flags |= 2048, $c(
        li | pn,
        { destroy: void 0 },
        ac.bind(
          null,
          i,
          a,
          f,
          t
        ),
        null
      ), f;
    }
    function qr(e, t, a) {
      var i = qe, o = zt(), f = ft;
      if (f) {
        if (a === void 0)
          throw Error(
            "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
          );
        a = a();
      } else if (a = t(), !bm) {
        var d = t();
        hn(a, d) || (console.error(
          "The result of getSnapshot should be cached to avoid an infinite loop"
        ), bm = !0);
      }
      (d = !hn(
        (Vt || o).memoizedState,
        a
      )) && (o.memoizedState = a, Bl = !0), o = o.queue;
      var h = nc.bind(null, i, o, e);
      if (Vl(2048, pn, h, [e]), o.getSnapshot !== t || d || jl !== null && jl.memoizedState.tag & li) {
        if (i.flags |= 2048, $c(
          li | pn,
          { destroy: void 0 },
          ac.bind(
            null,
            i,
            o,
            a,
            t
          ),
          null
        ), Zt === null)
          throw Error(
            "Expected a work-in-progress root. This is a bug in React. Please file an issue."
          );
        f || (Do & 127) !== 0 || ry(i, t, a);
      }
      return a;
    }
    function ry(e, t, a) {
      e.flags |= 16384, e = { getSnapshot: t, value: a }, t = qe.updateQueue, t === null ? (t = Gd(), qe.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
    }
    function ac(e, t, a, i) {
      t.value = a, t.getSnapshot = i, sy(t) && dy(e);
    }
    function nc(e, t, a) {
      return a(function() {
        sy(t) && (Xn(2, "updateSyncExternalStore()", e), dy(e));
      });
    }
    function sy(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var a = t();
        return !hn(e, a);
      } catch {
        return !0;
      }
    }
    function dy(e) {
      var t = Ll(e, 2);
      t !== null && al(t, e, 2);
    }
    function uc(e) {
      var t = ba();
      if (typeof e == "function") {
        var a = e;
        if (e = a(), Is) {
          pe(!0);
          try {
            a();
          } finally {
            pe(!1);
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ga,
        lastRenderedState: e
      }, t;
    }
    function Jc(e) {
      e = uc(e);
      var t = e.queue, a = Kd.bind(null, qe, t);
      return t.dispatch = a, [e.memoizedState, a];
    }
    function Po(e) {
      var t = ba();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = Zl.bind(
        null,
        qe,
        !0,
        a
      ), a.dispatch = t, [e, t];
    }
    function ef(e, t) {
      var a = zt();
      return Yr(a, Vt, e, t);
    }
    function Yr(e, t, a, i) {
      return e.baseState = a, Br(
        e,
        Vt,
        typeof i == "function" ? i : Ga
      );
    }
    function hy(e, t) {
      var a = zt();
      return Vt !== null ? Yr(a, Vt, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    }
    function Kc(e, t, a, i, o) {
      if (Wt(e))
        throw Error("Cannot update form state while rendering.");
      if (e = t.action, e !== null) {
        var f = {
          payload: o,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(d) {
            f.listeners.push(d);
          }
        };
        X.T !== null ? a(!0) : f.isTransition = !1, i(f), a = t.pending, a === null ? (f.next = t.pending = f, my(t, f)) : (f.next = a.next, t.pending = a.next = f);
      }
    }
    function my(e, t) {
      var a = t.action, i = t.payload, o = e.state;
      if (t.isTransition) {
        var f = X.T, d = {};
        d._updatedFibers = /* @__PURE__ */ new Set(), X.T = d;
        try {
          var h = a(o, i), y = X.S;
          y !== null && y(d, h), yi(e, t, h);
        } catch (p) {
          Gr(e, t, p);
        } finally {
          f !== null && d.types !== null && (f.types !== null && f.types !== d.types && console.error(
            "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
          ), f.types = d.types), X.T = f, f === null && d._updatedFibers && (e = d._updatedFibers.size, d._updatedFibers.clear(), 10 < e && console.warn(
            "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
          ));
        }
      } else
        try {
          d = a(o, i), yi(e, t, d);
        } catch (p) {
          Gr(e, t, p);
        }
    }
    function yi(e, t, a) {
      a !== null && typeof a == "object" && typeof a.then == "function" ? (X.asyncTransitions++, a.then(bi, bi), a.then(
        function(i) {
          Xd(e, t, i);
        },
        function(i) {
          return Gr(e, t, i);
        }
      ), t.isTransition || console.error(
        "An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop."
      )) : Xd(e, t, a);
    }
    function Xd(e, t, a) {
      t.status = "fulfilled", t.value = a, pi(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, my(e, a)));
    }
    function Gr(e, t, a) {
      var i = e.pending;
      if (e.pending = null, i !== null) {
        i = i.next;
        do
          t.status = "rejected", t.reason = a, pi(t), t = t.next;
        while (t !== i);
      }
      e.action = null;
    }
    function pi(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function gi(e, t) {
      return t;
    }
    function Ru(e, t) {
      if (ft) {
        var a = Zt.formState;
        if (a !== null) {
          e: {
            var i = qe;
            if (ft) {
              if (Pt) {
                t: {
                  for (var o = Pt, f = Pu; o.nodeType !== 8; ) {
                    if (!f) {
                      o = null;
                      break t;
                    }
                    if (o = fn(
                      o.nextSibling
                    ), o === null) {
                      o = null;
                      break t;
                    }
                  }
                  f = o.data, o = f === m1 || f === hE ? o : null;
                }
                if (o) {
                  Pt = fn(
                    o.nextSibling
                  ), i = o.data === m1;
                  break e;
                }
              }
              si(i);
            }
            i = !1;
          }
          i && (t = a[0]);
        }
      }
      return a = ba(), a.memoizedState = a.baseState = t, i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: gi,
        lastRenderedState: t
      }, a.queue = i, a = Kd.bind(
        null,
        qe,
        i
      ), i.dispatch = a, i = uc(!1), f = Zl.bind(
        null,
        qe,
        !1,
        i.queue
      ), i = ba(), o = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      }, i.queue = o, a = Kc.bind(
        null,
        qe,
        o,
        f,
        a
      ), o.dispatch = a, i.memoizedState = e, [t, a, !1];
    }
    function tf(e) {
      var t = zt();
      return Qd(t, Vt, e);
    }
    function Qd(e, t, a) {
      if (t = Br(
        e,
        t,
        gi
      )[0], e = Jn(Ga)[0], typeof t == "object" && t !== null && typeof t.then == "function")
        try {
          var i = Fo(t);
        } catch (d) {
          throw d === ym ? ov : d;
        }
      else i = t;
      t = zt();
      var o = t.queue, f = o.dispatch;
      return a !== t.memoizedState && (qe.flags |= 2048, $c(
        li | pn,
        { destroy: void 0 },
        wr.bind(null, o, a),
        null
      )), [i, f, e];
    }
    function wr(e, t) {
      e.action = t;
    }
    function ic(e) {
      var t = zt(), a = Vt;
      if (a !== null)
        return Qd(t, a, e);
      zt(), t = t.memoizedState, a = zt();
      var i = a.queue.dispatch;
      return a.memoizedState = e, [t, i, !1];
    }
    function $c(e, t, a, i) {
      return e = { tag: e, create: a, deps: i, inst: t, next: null }, t = qe.updateQueue, t === null && (t = Gd(), qe.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (i = a.next, a.next = e, e.next = i, t.lastEffect = e), e;
    }
    function Ld(e) {
      var t = ba();
      return e = { current: e }, t.memoizedState = e;
    }
    function On(e, t, a, i) {
      var o = ba();
      qe.flags |= e, o.memoizedState = $c(
        li | t,
        { destroy: void 0 },
        a,
        i === void 0 ? null : i
      );
    }
    function Vl(e, t, a, i) {
      var o = zt();
      i = i === void 0 ? null : i;
      var f = o.memoizedState.inst;
      Vt !== null && i !== null && fy(i, Vt.memoizedState.deps) ? o.memoizedState = $c(t, f, a, i) : (qe.flags |= e, o.memoizedState = $c(
        li | t,
        f,
        a,
        i
      ));
    }
    function Xr(e, t) {
      (qe.mode & Hi) !== He ? On(276826112, pn, e, t) : On(8390656, pn, e, t);
    }
    function yy(e) {
      qe.flags |= 4;
      var t = qe.updateQueue;
      if (t === null)
        t = Gd(), qe.updateQueue = t, t.events = [e];
      else {
        var a = t.events;
        a === null ? t.events = [e] : a.push(e);
      }
    }
    function Qr(e) {
      var t = ba(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((vt & ta) !== ma)
          throw Error(
            "A function wrapped in useEffectEvent can't be called during rendering."
          );
        return a.impl.apply(void 0, arguments);
      };
    }
    function ia(e) {
      var t = zt().memoizedState;
      return yy({ ref: t, nextImpl: e }), function() {
        if ((vt & ta) !== ma)
          throw Error(
            "A function wrapped in useEffectEvent can't be called during rendering."
          );
        return t.impl.apply(void 0, arguments);
      };
    }
    function wa(e, t) {
      var a = 4194308;
      return (qe.mode & Hi) !== He && (a |= 134217728), On(a, au, e, t);
    }
    function vi(e, t) {
      if (typeof t == "function") {
        e = e();
        var a = t(e);
        return function() {
          typeof a == "function" ? a() : t(null);
        };
      }
      if (t != null)
        return t.hasOwnProperty("current") || console.error(
          "Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.",
          "an object with keys {" + Object.keys(t).join(", ") + "}"
        ), e = e(), t.current = e, function() {
          t.current = null;
        };
    }
    function Lr(e, t, a) {
      typeof t != "function" && console.error(
        "Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",
        t !== null ? typeof t : "null"
      ), a = a != null ? a.concat([e]) : null;
      var i = 4194308;
      (qe.mode & Hi) !== He && (i |= 134217728), On(
        i,
        au,
        vi.bind(null, t, e),
        a
      );
    }
    function Vr(e, t, a) {
      typeof t != "function" && console.error(
        "Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.",
        t !== null ? typeof t : "null"
      ), a = a != null ? a.concat([e]) : null, Vl(
        4,
        au,
        vi.bind(null, t, e),
        a
      );
    }
    function Mu(e, t) {
      return ba().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    }
    function ca(e, t) {
      var a = zt();
      t = t === void 0 ? null : t;
      var i = a.memoizedState;
      return t !== null && fy(t, i[1]) ? i[0] : (a.memoizedState = [e, t], e);
    }
    function tl(e, t) {
      var a = ba();
      t = t === void 0 ? null : t;
      var i = e();
      if (Is) {
        pe(!0);
        try {
          e();
        } finally {
          pe(!1);
        }
      }
      return a.memoizedState = [i, t], i;
    }
    function kc(e, t) {
      var a = zt();
      t = t === void 0 ? null : t;
      var i = a.memoizedState;
      if (t !== null && fy(t, i[1]))
        return i[0];
      if (i = e(), Is) {
        pe(!0);
        try {
          e();
        } finally {
          pe(!1);
        }
      }
      return a.memoizedState = [i, t], i;
    }
    function Kn(e, t) {
      var a = ba();
      return fl(a, e, t);
    }
    function Qe(e, t) {
      var a = zt();
      return Zr(
        a,
        Vt.memoizedState,
        e,
        t
      );
    }
    function Ut(e, t) {
      var a = zt();
      return Vt === null ? fl(a, e, t) : Zr(
        a,
        Vt.memoizedState,
        e,
        t
      );
    }
    function fl(e, t, a) {
      return a === void 0 || (Do & 1073741824) !== 0 && (We & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = Lt(), qe.lanes |= e, Vf |= e, a);
    }
    function Zr(e, t, a, i) {
      return hn(a, t) ? a : gm.current !== null ? (e = fl(e, a, i), hn(e, t) || (Bl = !0), e) : (Do & 42) === 0 || (Do & 1073741824) !== 0 && (We & 261930) === 0 ? (Bl = !0, e.memoizedState = a) : (e = Lt(), qe.lanes |= e, Vf |= e, t);
    }
    function bi() {
      X.asyncTransitions--;
    }
    function cc(e, t, a, i, o) {
      var f = Rt.p;
      Rt.p = f !== 0 && f < Il ? f : Il;
      var d = X.T, h = {};
      h._updatedFibers = /* @__PURE__ */ new Set(), X.T = h, Zl(e, !1, t, a);
      try {
        var y = o(), p = X.S;
        if (p !== null && p(h, y), y !== null && typeof y == "object" && typeof y.then == "function") {
          X.asyncTransitions++, y.then(bi, bi);
          var z = Qc(
            y,
            i
          );
          Fc(
            e,
            t,
            z,
            $l(e)
          );
        } else
          Fc(
            e,
            t,
            i,
            $l(e)
          );
      } catch (R) {
        Fc(
          e,
          t,
          { then: function() {
          }, status: "rejected", reason: R },
          $l(e)
        );
      } finally {
        Rt.p = f, d !== null && h.types !== null && (d.types !== null && d.types !== h.types && console.error(
          "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
        ), d.types = h.types), X.T = d, d === null && h._updatedFibers && (e = h._updatedFibers.size, h._updatedFibers.clear(), 10 < e && console.warn(
          "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
        ));
      }
    }
    function lf(e, t, a, i) {
      if (e.tag !== 5)
        throw Error(
          "Expected the form instance to be a HostComponent. This is a bug in React."
        );
      var o = af(e).queue;
      I0(e), cc(
        e,
        o,
        t,
        fd,
        a === null ? Xe : function() {
          return Wc(e), a(i);
        }
      );
    }
    function af(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: fd,
        baseState: fd,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ga,
          lastRenderedState: fd
        },
        next: null
      };
      var a = {};
      return t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ga,
          lastRenderedState: a
        },
        next: null
      }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
    }
    function Wc(e) {
      X.T === null && console.error(
        "requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition."
      );
      var t = af(e);
      t.next === null && (t = e.alternate.memoizedState), Fc(
        e,
        t.next.queue,
        {},
        $l(e)
      );
    }
    function py() {
      var e = uc(!1);
      return e = cc.bind(
        null,
        qe,
        e.queue,
        !0,
        !1
      ), ba().memoizedState = e, [!1, e];
    }
    function ll() {
      var e = Jn(Ga)[0], t = zt().memoizedState;
      return [
        typeof e == "boolean" ? e : Fo(e),
        t
      ];
    }
    function Vd() {
      var e = lc(Ga)[0], t = zt().memoizedState;
      return [
        typeof e == "boolean" ? e : Fo(e),
        t
      ];
    }
    function Si() {
      return Xt(O0);
    }
    function Zd() {
      var e = ba(), t = Zt.identifierPrefix;
      if (ft) {
        var a = To, i = Eo;
        a = (i & ~(1 << 32 - Fl(i) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = hv++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = PT++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    }
    function Jd() {
      return ba().memoizedState = lb.bind(
        null,
        qe
      );
    }
    function lb(e, t) {
      for (var a = e.return; a !== null; ) {
        switch (a.tag) {
          case 24:
          case 3:
            var i = $l(a), o = Ou(i), f = va(a, o, i);
            f !== null && (Xn(i, "refresh()", e), al(f, a, i), Wo(f, a, i)), e = iy(), t != null && f !== null && console.error(
              "The seed argument is not enabled outside experimental channels."
            ), o.payload = { cache: e };
            return;
        }
        a = a.return;
      }
    }
    function gy(e, t, a) {
      var i = arguments;
      typeof i[3] == "function" && console.error(
        "State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."
      ), i = $l(e);
      var o = {
        lane: i,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      Wt(e) ? Jr(t, o) : (o = Fm(e, t, o, i), o !== null && (Xn(i, "dispatch()", e), al(o, e, i), nf(o, t, i)));
    }
    function Kd(e, t, a) {
      var i = arguments;
      typeof i[3] == "function" && console.error(
        "State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."
      ), i = $l(e), Fc(e, t, a, i) && Xn(i, "setState()", e);
    }
    function Fc(e, t, a, i) {
      var o = {
        lane: i,
        revertLane: 0,
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Wt(e)) Jr(t, o);
      else {
        var f = e.alternate;
        if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = t.lastRenderedReducer, f !== null)) {
          var d = X.H;
          X.H = Ni;
          try {
            var h = t.lastRenderedState, y = f(h, a);
            if (o.hasEagerState = !0, o.eagerState = y, hn(y, h))
              return Zi(e, t, o, 0), Zt === null && Zo(), !1;
          } catch {
          } finally {
            X.H = d;
          }
        }
        if (a = Fm(e, t, o, i), a !== null)
          return al(a, e, i), nf(a, t, i), !0;
      }
      return !1;
    }
    function Zl(e, t, a, i) {
      if (X.T === null && Ks === 0 && console.error(
        "An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."
      ), i = {
        lane: 2,
        revertLane: pt(),
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Wt(e)) {
        if (t)
          throw Error("Cannot update optimistic state while rendering.");
        console.error("Cannot call startTransition while rendering.");
      } else
        t = Fm(
          e,
          a,
          i,
          2
        ), t !== null && (Xn(2, "setOptimistic()", e), al(t, e, 2));
    }
    function Wt(e) {
      var t = e.alternate;
      return e === qe || t !== null && t === qe;
    }
    function Jr(e, t) {
      Sm = dv = !0;
      var a = e.pending;
      a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
    }
    function nf(e, t, a) {
      if ((a & 4194048) !== 0) {
        var i = t.lanes;
        i &= e.pendingLanes, a |= i, t.lanes = a, ur(e, a);
      }
    }
    function uf(e) {
      if (e !== null && typeof e != "function") {
        var t = String(e);
        GS.has(t) || (GS.add(t), console.error(
          "Expected the last optional `callback` argument to be a function. Instead received: %s.",
          e
        ));
      }
    }
    function Kr(e, t, a, i) {
      var o = e.memoizedState, f = a(i, o);
      if (e.mode & $a) {
        pe(!0);
        try {
          f = a(i, o);
        } finally {
          pe(!1);
        }
      }
      f === void 0 && (t = at(t) || "Component", jS.has(t) || (jS.add(t), console.error(
        "%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.",
        t
      ))), o = f == null ? o : Je({}, o, f), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
    }
    function Cu(e, t, a, i, o, f, d) {
      var h = e.stateNode;
      if (typeof h.shouldComponentUpdate == "function") {
        if (a = h.shouldComponentUpdate(
          i,
          f,
          d
        ), e.mode & $a) {
          pe(!0);
          try {
            a = h.shouldComponentUpdate(
              i,
              f,
              d
            );
          } finally {
            pe(!1);
          }
        }
        return a === void 0 && console.error(
          "%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.",
          at(t) || "Component"
        ), a;
      }
      return t.prototype && t.prototype.isPureReactComponent ? !br(a, i) || !br(o, f) : !0;
    }
    function $r(e, t, a, i) {
      var o = t.state;
      typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, i), t.state !== o && (e = de(e) || "Component", CS.has(e) || (CS.add(e), console.error(
        "%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",
        e
      )), Jb.enqueueReplaceState(
        t,
        t.state,
        null
      ));
    }
    function Ei(e, t) {
      var a = t;
      if ("ref" in t) {
        a = {};
        for (var i in t)
          i !== "ref" && (a[i] = t[i]);
      }
      if (e = e.defaultProps) {
        a === t && (a = Je({}, a));
        for (var o in e)
          a[o] === void 0 && (a[o] = e[o]);
      }
      return a;
    }
    function $d(e) {
      Ab(e), console.warn(
        `%s

%s
`,
        Em ? "An error occurred in the <" + Em + "> component." : "An error occurred in one of your React components.",
        `Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`
      );
    }
    function vy(e) {
      var t = Em ? "The above error occurred in the <" + Em + "> component." : "The above error occurred in one of your React components.", a = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((Kb || "Anonymous") + ".");
      if (typeof e == "object" && e !== null && typeof e.environmentName == "string") {
        var i = e.environmentName;
        e = [
          `%o

%s

%s
`,
          e,
          t,
          a
        ].slice(0), typeof e[0] == "string" ? e.splice(
          0,
          1,
          EE + " " + e[0],
          TE,
          Yv + i + Yv,
          AE
        ) : e.splice(
          0,
          0,
          EE,
          TE,
          Yv + i + Yv,
          AE
        ), e.unshift(console), i = SA.apply(console.error, e), i();
      } else
        console.error(
          `%o

%s

%s
`,
          e,
          t,
          a
        );
    }
    function by(e) {
      Ab(e);
    }
    function kr(e, t) {
      try {
        Em = t.source ? de(t.source) : null, Kb = null;
        var a = t.value;
        if (X.actQueue !== null)
          X.thrownErrors.push(a);
        else {
          var i = e.onUncaughtError;
          i(a, { componentStack: t.stack });
        }
      } catch (o) {
        setTimeout(function() {
          throw o;
        });
      }
    }
    function Sy(e, t, a) {
      try {
        Em = a.source ? de(a.source) : null, Kb = de(t);
        var i = e.onCaughtError;
        i(a.value, {
          componentStack: a.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        });
      } catch (o) {
        setTimeout(function() {
          throw o;
        });
      }
    }
    function kd(e, t, a) {
      return a = Ou(a), a.tag = wb, a.payload = { element: null }, a.callback = function() {
        re(t.source, kr, e, t);
      }, a;
    }
    function Wd(e) {
      return e = Ou(e), e.tag = wb, e;
    }
    function Wr(e, t, a, i) {
      var o = a.type.getDerivedStateFromError;
      if (typeof o == "function") {
        var f = i.value;
        e.payload = function() {
          return o(f);
        }, e.callback = function() {
          $0(a), re(
            i.source,
            Sy,
            t,
            a,
            i
          );
        };
      }
      var d = a.stateNode;
      d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
        $0(a), re(
          i.source,
          Sy,
          t,
          a,
          i
        ), typeof o != "function" && (Jf === null ? Jf = /* @__PURE__ */ new Set([this]) : Jf.add(this)), kT(this, i), typeof o == "function" || (a.lanes & 2) === 0 && console.error(
          "%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.",
          de(a) || "Unknown"
        );
      });
    }
    function eg(e, t, a, i, o) {
      if (a.flags |= 32768, jn && wu(e, o), i !== null && typeof i == "object" && typeof i.then == "function") {
        if (t = a.alternate, t !== null && Fi(
          t,
          a,
          o,
          !0
        ), ft && (bc = !0), a = lu.current, a !== null) {
          switch (a.tag) {
            case 31:
            case 13:
              return ti === null ? uo() : a.alternate === null && ml === Uo && (ml = pv), a.flags &= -257, a.flags |= 65536, a.lanes = o, i === fv ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), fa(e, i, o)), !1;
            case 22:
              return a.flags |= 65536, i === fv ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([i])
              }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : a.add(i)), fa(e, i, o)), !1;
          }
          throw Error(
            "Unexpected Suspense handler tag (" + a.tag + "). This is a bug in React."
          );
        }
        return fa(e, i, o), uo(), !1;
      }
      if (ft)
        return bc = !0, t = lu.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, i !== Mb && vu(
          ya(
            Error(
              "There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.",
              { cause: i }
            ),
            a
          )
        )) : (i !== Mb && vu(
          ya(
            Error(
              "There was an error while hydrating but React was able to recover by instead client rendering the entire root.",
              { cause: i }
            ),
            a
          )
        ), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, i = ya(i, a), o = kd(
          e.stateNode,
          i,
          o
        ), Ur(e, o), ml !== Qf && (ml = Ps)), !1;
      var f = ya(
        Error(
          "There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.",
          { cause: i }
        ),
        a
      );
      if (y0 === null ? y0 = [f] : y0.push(f), ml !== Qf && (ml = Ps), t === null) return !0;
      i = ya(i, a), a = t;
      do {
        switch (a.tag) {
          case 3:
            return a.flags |= 65536, e = o & -o, a.lanes |= e, e = kd(
              a.stateNode,
              i,
              e
            ), Ur(a, e), !1;
          case 1:
            if (t = a.type, f = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (Jf === null || !Jf.has(f))))
              return a.flags |= 65536, o &= -o, a.lanes |= o, o = Wd(o), Wr(
                o,
                e,
                a,
                i
              ), Ur(a, o), !1;
        }
        a = a.return;
      } while (a !== null);
      return !1;
    }
    function Jl(e, t, a, i) {
      t.child = e === null ? bS(t, null, a, i) : Fs(
        t,
        e.child,
        a,
        i
      );
    }
    function Ey(e, t, a, i, o) {
      a = a.render;
      var f = t.ref;
      if ("ref" in i) {
        var d = {};
        for (var h in i)
          h !== "ref" && (d[h] = i[h]);
      } else d = i;
      return en(t), i = ol(
        e,
        t,
        a,
        d,
        f,
        o
      ), h = jr(), e !== null && !Bl ? (ec(e, t, o), Uu(e, t, o)) : (ft && h && Cd(t), t.flags |= 1, Jl(e, t, i, o), t.child);
    }
    function Ty(e, t, a, i, o) {
      if (e === null) {
        var f = a.type;
        return typeof f == "function" && !Dd(f) && f.defaultProps === void 0 && a.compare === null ? (a = Ji(f), t.tag = 15, t.type = a, of(t, f), Ay(
          e,
          t,
          a,
          i,
          o
        )) : (e = qc(
          a.type,
          null,
          i,
          t,
          t.mode,
          o
        ), e.ref = t.ref, e.return = t, t.child = e);
      }
      if (f = e.child, !uh(e, o)) {
        var d = f.memoizedProps;
        if (a = a.compare, a = a !== null ? a : br, a(d, i) && e.ref === t.ref)
          return Uu(
            e,
            t,
            o
          );
      }
      return t.flags |= 1, e = yu(f, i), e.ref = t.ref, e.return = t, t.child = e;
    }
    function Ay(e, t, a, i, o) {
      if (e !== null) {
        var f = e.memoizedProps;
        if (br(f, i) && e.ref === t.ref && t.type === e.type)
          if (Bl = !1, t.pendingProps = i = f, uh(e, o))
            (e.flags & 131072) !== 0 && (Bl = !0);
          else
            return t.lanes = e.lanes, Uu(e, t, o);
      }
      return Pd(
        e,
        t,
        a,
        i,
        o
      );
    }
    function Fd(e, t, a, i) {
      var o = i.children, f = e !== null ? e.memoizedState : null;
      if (e === null && t.stateNode === null && (t.stateNode = {
        _visibility: Vp,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), i.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (f = f !== null ? f.baseLanes | a : a, e !== null) {
            for (i = t.child = e.child, o = 0; i !== null; )
              o = o | i.lanes | i.childLanes, i = i.sibling;
            i = o & ~f;
          } else i = 0, t.child = null;
          return Oy(
            e,
            t,
            f,
            a,
            i
          );
        }
        if ((a & 536870912) !== 0)
          t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Rr(
            t,
            f !== null ? f.cachePool : null
          ), f !== null ? Pi(t, f) : Zn(t), Bd(t);
        else
          return i = t.lanes = 536870912, Oy(
            e,
            t,
            f !== null ? f.baseLanes | a : a,
            a,
            i
          );
      } else
        f !== null ? (Rr(t, f.cachePool), Pi(t, f), on(t), t.memoizedState = null) : (e !== null && Rr(t, null), Zn(t), on(t));
      return Jl(e, t, o, a), t.child;
    }
    function cf(e, t) {
      return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
        _visibility: Vp,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), t.sibling;
    }
    function Oy(e, t, a, i, o) {
      var f = Dr();
      return f = f === null ? null : {
        parent: xl._currentValue,
        pool: f
      }, t.memoizedState = {
        baseLanes: a,
        cachePool: f
      }, e !== null && Rr(t, null), Zn(t), Bd(t), e !== null && Fi(e, t, i, !0), t.childLanes = o, null;
    }
    function Fr(e, t) {
      var a = t.hidden;
      return a !== void 0 && console.error(
        `<Activity> doesn't accept a hidden prop. Use mode="hidden" instead.
- <Activity %s>
+ <Activity %s>`,
        a === !0 ? "hidden" : a === !1 ? "hidden={false}" : "hidden={...}",
        a ? 'mode="hidden"' : 'mode="visible"'
      ), t = es(
        { mode: t.mode, children: t.children },
        e.mode
      ), t.ref = e.ref, e.child = t, t.return = e, t;
    }
    function _y(e, t, a) {
      return Fs(t, e.child, null, a), e = Fr(
        t,
        t.pendingProps
      ), e.flags |= 2, ua(t), t.memoizedState = null, e;
    }
    function tg(e, t, a) {
      var i = t.pendingProps, o = (t.flags & 128) !== 0;
      if (t.flags &= -129, e === null) {
        if (ft) {
          if (i.mode === "hidden")
            return e = Fr(t, i), t.lanes = 536870912, cf(null, e);
          if (xr(t), (e = Pt) ? (a = _h(
            e,
            Pu
          ), a = a !== null && a.data === ud ? a : null, a !== null && (i = {
            dehydrated: a,
            treeContext: W0(),
            retryLane: 536870912,
            hydrationErrors: null
          }, t.memoizedState = i, i = Pm(a), i.return = t, t.child = i, za = t, Pt = null)) : a = null, a === null)
            throw $i(t, e), si(t);
          return t.lanes = 536870912, null;
        }
        return Fr(t, i);
      }
      var f = e.memoizedState;
      if (f !== null) {
        var d = f.dehydrated;
        if (xr(t), o)
          if (t.flags & 256)
            t.flags &= -257, t = _y(
              e,
              t,
              a
            );
          else if (t.memoizedState !== null)
            t.child = e.child, t.flags |= 128, t = null;
          else
            throw Error(
              "Client rendering an Activity suspended it again. This is a bug in React."
            );
        else if (Ha(), (a & 536870912) !== 0 && mf(t), Bl || Fi(
          e,
          t,
          a,
          !1
        ), o = (a & e.childLanes) !== 0, Bl || o) {
          if (i = Zt, i !== null && (d = wn(
            i,
            a
          ), d !== 0 && d !== f.retryLane))
            throw f.retryLane = d, Ll(e, d), al(i, e, d), $b;
          uo(), t = _y(
            e,
            t,
            a
          );
        } else
          e = f.treeContext, Pt = fn(
            d.nextSibling
          ), za = t, ft = !0, Bf = null, bc = !1, tu = null, Pu = !1, e !== null && F0(t, e), t = Fr(t, i), t.flags |= 4096;
        return t;
      }
      return f = e.child, i = { mode: i.mode, children: i.children }, (a & 536870912) !== 0 && (a & e.lanes) !== 0 && mf(t), e = yu(f, i), e.ref = t.ref, t.child = e, e.return = t, e;
    }
    function Id(e, t) {
      var a = t.ref;
      if (a === null)
        e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof a != "function" && typeof a != "object")
          throw Error(
            "Expected ref to be a function, an object returned by React.createRef(), or undefined/null."
          );
        (e === null || e.ref !== a) && (t.flags |= 4194816);
      }
    }
    function Pd(e, t, a, i, o) {
      if (a.prototype && typeof a.prototype.render == "function") {
        var f = at(a) || "Unknown";
        wS[f] || (console.error(
          "The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.",
          f,
          f
        ), wS[f] = !0);
      }
      return t.mode & $a && xi.recordLegacyContextWarning(
        t,
        null
      ), e === null && (of(t, t.type), a.contextTypes && (f = at(a) || "Unknown", QS[f] || (QS[f] = !0, console.error(
        "%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)",
        f
      )))), en(t), a = ol(
        e,
        t,
        a,
        i,
        void 0,
        o
      ), i = jr(), e !== null && !Bl ? (ec(e, t, o), Uu(e, t, o)) : (ft && i && Cd(t), t.flags |= 1, Jl(e, t, a, o), t.child);
    }
    function Ic(e, t, a, i, o, f) {
      return en(t), Mo = -1, o0 = e !== null && e.type !== t.type, t.updateQueue = null, a = Zc(
        t,
        i,
        a,
        o
      ), Yd(e, t), i = jr(), e !== null && !Bl ? (ec(e, t, f), Uu(e, t, f)) : (ft && i && Cd(t), t.flags |= 1, Jl(e, t, a, f), t.child);
    }
    function zy(e, t, a, i, o) {
      switch (yt(t)) {
        case !1:
          var f = t.stateNode, d = new t.type(
            t.memoizedProps,
            f.context
          ).state;
          f.updater.enqueueSetState(f, d, null);
          break;
        case !0:
          t.flags |= 128, t.flags |= 65536, f = Error("Simulated error coming from DevTools");
          var h = o & -o;
          if (t.lanes |= h, d = Zt, d === null)
            throw Error(
              "Expected a work-in-progress root. This is a bug in React. Please file an issue."
            );
          h = Wd(h), Wr(
            h,
            d,
            t,
            ya(f, t)
          ), Ur(t, h);
      }
      if (en(t), t.stateNode === null) {
        if (d = jf, f = a.contextType, "contextType" in a && f !== null && (f === void 0 || f.$$typeof !== In) && !YS.has(a) && (YS.add(a), h = f === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof f != "object" ? " However, it is set to a " + typeof f + "." : f.$$typeof === wh ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(f).join(", ") + "}.", console.error(
          "%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s",
          at(a) || "Component",
          h
        )), typeof f == "object" && f !== null && (d = Xt(f)), f = new a(i, d), t.mode & $a) {
          pe(!0);
          try {
            f = new a(i, d);
          } finally {
            pe(!1);
          }
        }
        if (d = t.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = Jb, t.stateNode = f, f._reactInternals = t, f._reactInternalInstance = MS, typeof a.getDerivedStateFromProps == "function" && d === null && (d = at(a) || "Component", US.has(d) || (US.add(d), console.error(
          "`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.",
          d,
          f.state === null ? "null" : "undefined",
          d
        ))), typeof a.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function") {
          var y = h = d = null;
          if (typeof f.componentWillMount == "function" && f.componentWillMount.__suppressDeprecationWarning !== !0 ? d = "componentWillMount" : typeof f.UNSAFE_componentWillMount == "function" && (d = "UNSAFE_componentWillMount"), typeof f.componentWillReceiveProps == "function" && f.componentWillReceiveProps.__suppressDeprecationWarning !== !0 ? h = "componentWillReceiveProps" : typeof f.UNSAFE_componentWillReceiveProps == "function" && (h = "UNSAFE_componentWillReceiveProps"), typeof f.componentWillUpdate == "function" && f.componentWillUpdate.__suppressDeprecationWarning !== !0 ? y = "componentWillUpdate" : typeof f.UNSAFE_componentWillUpdate == "function" && (y = "UNSAFE_componentWillUpdate"), d !== null || h !== null || y !== null) {
            f = at(a) || "Component";
            var p = typeof a.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
            xS.has(f) || (xS.add(f), console.error(
              `Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`,
              f,
              p,
              d !== null ? `
  ` + d : "",
              h !== null ? `
  ` + h : "",
              y !== null ? `
  ` + y : ""
            ));
          }
        }
        f = t.stateNode, d = at(a) || "Component", f.render || (a.prototype && typeof a.prototype.render == "function" ? console.error(
          "No `render` method found on the %s instance: did you accidentally return an object from the constructor?",
          d
        ) : console.error(
          "No `render` method found on the %s instance: you may have forgotten to define `render`.",
          d
        )), !f.getInitialState || f.getInitialState.isReactClassApproved || f.state || console.error(
          "getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?",
          d
        ), f.getDefaultProps && !f.getDefaultProps.isReactClassApproved && console.error(
          "getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.",
          d
        ), f.contextType && console.error(
          "contextType was defined as an instance property on %s. Use a static property to define contextType instead.",
          d
        ), a.childContextTypes && !qS.has(a) && (qS.add(a), console.error(
          "%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)",
          d
        )), a.contextTypes && !BS.has(a) && (BS.add(a), console.error(
          "%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)",
          d
        )), typeof f.componentShouldUpdate == "function" && console.error(
          "%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.",
          d
        ), a.prototype && a.prototype.isPureReactComponent && typeof f.shouldComponentUpdate < "u" && console.error(
          "%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.",
          at(a) || "A pure component"
        ), typeof f.componentDidUnmount == "function" && console.error(
          "%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?",
          d
        ), typeof f.componentDidReceiveProps == "function" && console.error(
          "%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().",
          d
        ), typeof f.componentWillRecieveProps == "function" && console.error(
          "%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?",
          d
        ), typeof f.UNSAFE_componentWillRecieveProps == "function" && console.error(
          "%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?",
          d
        ), h = f.props !== i, f.props !== void 0 && h && console.error(
          "When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.",
          d
        ), f.defaultProps && console.error(
          "Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.",
          d,
          d
        ), typeof f.getSnapshotBeforeUpdate != "function" || typeof f.componentDidUpdate == "function" || HS.has(a) || (HS.add(a), console.error(
          "%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.",
          at(a)
        )), typeof f.getDerivedStateFromProps == "function" && console.error(
          "%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.",
          d
        ), typeof f.getDerivedStateFromError == "function" && console.error(
          "%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.",
          d
        ), typeof a.getSnapshotBeforeUpdate == "function" && console.error(
          "%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.",
          d
        ), (h = f.state) && (typeof h != "object" || zl(h)) && console.error("%s.state: must be set to an object or null", d), typeof f.getChildContext == "function" && typeof a.childContextTypes != "object" && console.error(
          "%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().",
          d
        ), f = t.stateNode, f.props = i, f.state = t.memoizedState, f.refs = {}, Au(t), d = a.contextType, f.context = typeof d == "object" && d !== null ? Xt(d) : jf, f.state === i && (d = at(a) || "Component", NS.has(d) || (NS.add(d), console.error(
          "%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.",
          d
        ))), t.mode & $a && xi.recordLegacyContextWarning(
          t,
          f
        ), xi.recordUnsafeLifecycleWarnings(
          t,
          f
        ), f.state = t.memoizedState, d = a.getDerivedStateFromProps, typeof d == "function" && (Kr(
          t,
          a,
          d,
          i
        ), f.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (d = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), d !== f.state && (console.error(
          "%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.",
          de(t) || "Component"
        ), Jb.enqueueReplaceState(
          f,
          f.state,
          null
        )), Vn(t, i, f, o), _u(), f.state = t.memoizedState), typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hi) !== He && (t.flags |= 134217728), f = !0;
      } else if (e === null) {
        f = t.stateNode;
        var z = t.memoizedProps;
        h = Ei(a, z), f.props = h;
        var R = f.context;
        y = a.contextType, d = jf, typeof y == "object" && y !== null && (d = Xt(y)), p = a.getDerivedStateFromProps, y = typeof p == "function" || typeof f.getSnapshotBeforeUpdate == "function", z = t.pendingProps !== z, y || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (z || R !== d) && $r(
          t,
          f,
          i,
          d
        ), Xf = !1;
        var S = t.memoizedState;
        f.state = S, Vn(t, i, f, o), _u(), R = t.memoizedState, z || S !== R || Xf ? (typeof p == "function" && (Kr(
          t,
          a,
          p,
          i
        ), R = t.memoizedState), (h = Xf || Cu(
          t,
          a,
          h,
          i,
          S,
          R,
          d
        )) ? (y || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hi) !== He && (t.flags |= 134217728)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hi) !== He && (t.flags |= 134217728), t.memoizedProps = i, t.memoizedState = R), f.props = i, f.state = R, f.context = d, f = h) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hi) !== He && (t.flags |= 134217728), f = !1);
      } else {
        f = t.stateNode, qa(e, t), d = t.memoizedProps, y = Ei(a, d), f.props = y, p = t.pendingProps, S = f.context, R = a.contextType, h = jf, typeof R == "object" && R !== null && (h = Xt(R)), z = a.getDerivedStateFromProps, (R = typeof z == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (d !== p || S !== h) && $r(
          t,
          f,
          i,
          h
        ), Xf = !1, S = t.memoizedState, f.state = S, Vn(t, i, f, o), _u();
        var Y = t.memoizedState;
        d !== p || S !== Y || Xf || e !== null && e.dependencies !== null && Ar(e.dependencies) ? (typeof z == "function" && (Kr(
          t,
          a,
          z,
          i
        ), Y = t.memoizedState), (y = Xf || Cu(
          t,
          a,
          y,
          i,
          S,
          Y,
          h
        ) || e !== null && e.dependencies !== null && Ar(e.dependencies)) ? (R || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(i, Y, h), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
          i,
          Y,
          h
        )), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || d === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = Y), f.props = i, f.state = Y, f.context = h, f = y) : (typeof f.componentDidUpdate != "function" || d === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), f = !1);
      }
      if (h = f, Id(e, t), d = (t.flags & 128) !== 0, h || d) {
        if (h = t.stateNode, Ac(t), d && typeof a.getDerivedStateFromError != "function")
          a = null, mn = -1;
        else if (a = uS(h), t.mode & $a) {
          pe(!0);
          try {
            uS(h);
          } finally {
            pe(!1);
          }
        }
        t.flags |= 1, e !== null && d ? (t.child = Fs(
          t,
          e.child,
          null,
          o
        ), t.child = Fs(
          t,
          null,
          a,
          o
        )) : Jl(e, t, a, o), t.memoizedState = h.state, e = t.child;
      } else
        e = Uu(
          e,
          t,
          o
        );
      return o = t.stateNode, f && o.props !== i && (Tm || console.error(
        "It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.",
        de(t) || "a component"
      ), Tm = !0), e;
    }
    function Ir(e, t, a, i) {
      return di(), t.flags |= 256, Jl(e, t, a, i), t.child;
    }
    function of(e, t) {
      t && t.childContextTypes && console.error(
        `childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`,
        t.displayName || t.name || "Component"
      ), typeof t.getDerivedStateFromProps == "function" && (e = at(t) || "Unknown", LS[e] || (console.error(
        "%s: Function components do not support getDerivedStateFromProps.",
        e
      ), LS[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = at(t) || "Unknown", XS[t] || (console.error(
        "%s: Function components do not support contextType.",
        t
      ), XS[t] = !0));
    }
    function eh(e) {
      return { baseLanes: e, cachePool: Hd() };
    }
    function Pr(e, t, a) {
      return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Gn), e;
    }
    function lg(e, t, a) {
      var i, o = t.pendingProps;
      xe(t) && (t.flags |= 128);
      var f = !1, d = (t.flags & 128) !== 0;
      if ((i = d) || (i = e !== null && e.memoizedState === null ? !1 : (Rl.current & i0) !== 0), i && (f = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
        if (ft) {
          if (f ? na(t) : on(t), (e = Pt) ? (a = _h(
            e,
            Pu
          ), a = a !== null && a.data !== ud ? a : null, a !== null && (i = {
            dehydrated: a,
            treeContext: W0(),
            retryLane: 536870912,
            hydrationErrors: null
          }, t.memoizedState = i, i = Pm(a), i.return = t, t.child = i, za = t, Pt = null)) : a = null, a === null)
            throw $i(t, e), si(t);
          return zh(a) ? t.lanes = 32 : t.lanes = 536870912, null;
        }
        var h = o.children;
        if (o = o.fallback, f) {
          on(t);
          var y = t.mode;
          return h = es(
            { mode: "hidden", children: h },
            y
          ), o = pu(
            o,
            y,
            a,
            null
          ), h.return = t, o.return = t, h.sibling = o, t.child = h, o = t.child, o.memoizedState = eh(a), o.childLanes = Pr(
            e,
            i,
            a
          ), t.memoizedState = kb, cf(
            null,
            o
          );
        }
        return na(t), th(
          t,
          h
        );
      }
      var p = e.memoizedState;
      if (p !== null) {
        var z = p.dehydrated;
        if (z !== null) {
          if (d)
            t.flags & 256 ? (na(t), t.flags &= -257, t = lh(
              e,
              t,
              a
            )) : t.memoizedState !== null ? (on(t), t.child = e.child, t.flags |= 128, t = null) : (on(t), h = o.fallback, y = t.mode, o = es(
              {
                mode: "visible",
                children: o.children
              },
              y
            ), h = pu(
              h,
              y,
              a,
              null
            ), h.flags |= 2, o.return = t, h.return = t, o.sibling = h, t.child = o, Fs(
              t,
              e.child,
              null,
              a
            ), o = t.child, o.memoizedState = eh(a), o.childLanes = Pr(
              e,
              i,
              a
            ), t.memoizedState = kb, t = cf(
              null,
              o
            ));
          else if (na(t), Ha(), (a & 536870912) !== 0 && mf(t), zh(
            z
          )) {
            if (i = z.nextSibling && z.nextSibling.dataset, i) {
              h = i.dgst;
              var R = i.msg;
              y = i.stck;
              var S = i.cstck;
            }
            f = R, i = h, o = y, z = S, h = f, y = z, h = Error(h || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), h.stack = o || "", h.digest = i, i = y === void 0 ? null : y, o = {
              value: h,
              source: null,
              stack: i
            }, typeof i == "string" && Rb.set(
              h,
              o
            ), vu(o), t = lh(
              e,
              t,
              a
            );
          } else if (Bl || Fi(
            e,
            t,
            a,
            !1
          ), i = (a & e.childLanes) !== 0, Bl || i) {
            if (i = Zt, i !== null && (o = wn(
              i,
              a
            ), o !== 0 && o !== p.retryLane))
              throw p.retryLane = o, Ll(
                e,
                o
              ), al(
                i,
                e,
                o
              ), $b;
            rp(
              z
            ) || uo(), t = lh(
              e,
              t,
              a
            );
          } else
            rp(
              z
            ) ? (t.flags |= 192, t.child = e.child, t = null) : (e = p.treeContext, Pt = fn(
              z.nextSibling
            ), za = t, ft = !0, Bf = null, bc = !1, tu = null, Pu = !1, e !== null && F0(t, e), t = th(
              t,
              o.children
            ), t.flags |= 4096);
          return t;
        }
      }
      return f ? (on(t), h = o.fallback, y = t.mode, S = e.child, z = S.sibling, o = yu(
        S,
        {
          mode: "hidden",
          children: o.children
        }
      ), o.subtreeFlags = S.subtreeFlags & 65011712, z !== null ? h = yu(
        z,
        h
      ) : (h = pu(
        h,
        y,
        a,
        null
      ), h.flags |= 2), h.return = t, o.return = t, o.sibling = h, t.child = o, cf(null, o), o = t.child, h = e.child.memoizedState, h === null ? h = eh(a) : (y = h.cachePool, y !== null ? (S = xl._currentValue, y = y.parent !== S ? { parent: S, pool: S } : y) : y = Hd(), h = {
        baseLanes: h.baseLanes | a,
        cachePool: y
      }), o.memoizedState = h, o.childLanes = Pr(
        e,
        i,
        a
      ), t.memoizedState = kb, cf(
        e.child,
        o
      )) : (p !== null && (a & 62914560) === a && (a & e.lanes) !== 0 && mf(t), na(t), a = e.child, e = a.sibling, a = yu(a, {
        mode: "visible",
        children: o.children
      }), a.return = t, a.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = a, t.memoizedState = null, a);
    }
    function th(e, t) {
      return t = es(
        { mode: "visible", children: t },
        e.mode
      ), t.return = e, e.child = t;
    }
    function es(e, t) {
      return e = x(22, e, null, t), e.lanes = 0, e;
    }
    function lh(e, t, a) {
      return Fs(t, e.child, null, a), e = th(
        t,
        t.pendingProps.children
      ), e.flags |= 2, t.memoizedState = null, e;
    }
    function Dy(e, t, a) {
      e.lanes |= t;
      var i = e.alternate;
      i !== null && (i.lanes |= t), hi(
        e.return,
        t,
        a
      );
    }
    function ah(e, t, a, i, o, f) {
      var d = e.memoizedState;
      d === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: a,
        tailMode: o,
        treeForkCount: f
      } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = i, d.tail = a, d.tailMode = o, d.treeForkCount = f);
    }
    function nh(e, t, a) {
      var i = t.pendingProps, o = i.revealOrder, f = i.tail, d = i.children, h = Rl.current;
      if ((i = (h & i0) !== 0) ? (h = h & vm | i0, t.flags |= 128) : h &= vm, Ne(Rl, h, t), h = o ?? "null", o !== "forwards" && o !== "unstable_legacy-backwards" && o !== "together" && o !== "independent" && !VS[h])
        if (VS[h] = !0, o == null)
          console.error(
            'The default for the <SuspenseList revealOrder="..."> prop is changing. To be future compatible you must explictly specify either "independent" (the current default), "together", "forwards" or "legacy_unstable-backwards".'
          );
        else if (o === "backwards")
          console.error(
            'The rendering order of <SuspenseList revealOrder="backwards"> is changing. To be future compatible you must specify revealOrder="legacy_unstable-backwards" instead.'
          );
        else if (typeof o == "string")
          switch (o.toLowerCase()) {
            case "together":
            case "forwards":
            case "backwards":
            case "independent":
              console.error(
                '"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.',
                o,
                o.toLowerCase()
              );
              break;
            case "forward":
            case "backward":
              console.error(
                '"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.',
                o,
                o.toLowerCase()
              );
              break;
            default:
              console.error(
                '"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?',
                o
              );
          }
        else
          console.error(
            '%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?',
            o
          );
      h = f ?? "null", yv[h] || (f == null ? (o === "forwards" || o === "backwards" || o === "unstable_legacy-backwards") && (yv[h] = !0, console.error(
        'The default for the <SuspenseList tail="..."> prop is changing. To be future compatible you must explictly specify either "visible" (the current default), "collapsed" or "hidden".'
      )) : f !== "visible" && f !== "collapsed" && f !== "hidden" ? (yv[h] = !0, console.error(
        '"%s" is not a supported value for tail on <SuspenseList />. Did you mean "visible", "collapsed" or "hidden"?',
        f
      )) : o !== "forwards" && o !== "backwards" && o !== "unstable_legacy-backwards" && (yv[h] = !0, console.error(
        '<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" or "backwards". Did you mean to specify revealOrder="forwards"?',
        f
      )));
      e: if ((o === "forwards" || o === "backwards" || o === "unstable_legacy-backwards") && d !== void 0 && d !== null && d !== !1)
        if (zl(d)) {
          for (h = 0; h < d.length; h++)
            if (!ct(
              d[h],
              h
            ))
              break e;
        } else if (h = Ct(d), typeof h == "function") {
          if (h = h.call(d))
            for (var y = h.next(), p = 0; !y.done; y = h.next()) {
              if (!ct(y.value, p)) break e;
              p++;
            }
        } else
          console.error(
            'A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?',
            o
          );
      if (Jl(e, t, d, a), ft ? (Ki(), d = Zp) : d = 0, !i && e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && Dy(e, a, t);
          else if (e.tag === 19)
            Dy(e, a, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t)
              break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
      switch (o) {
        case "forwards":
          for (a = t.child, o = null; a !== null; )
            e = a.alternate, e !== null && Du(e) === null && (o = a), a = a.sibling;
          a = o, a === null ? (o = t.child, t.child = null) : (o = a.sibling, a.sibling = null), ah(
            t,
            !1,
            o,
            a,
            f,
            d
          );
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (a = null, o = t.child, t.child = null; o !== null; ) {
            if (e = o.alternate, e !== null && Du(e) === null) {
              t.child = o;
              break;
            }
            e = o.sibling, o.sibling = a, a = o, o = e;
          }
          ah(
            t,
            !0,
            a,
            null,
            f,
            d
          );
          break;
        case "together":
          ah(
            t,
            !1,
            null,
            null,
            void 0,
            d
          );
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function Uu(e, t, a) {
      if (e !== null && (t.dependencies = e.dependencies), mn = -1, Vf |= t.lanes, (a & t.childLanes) === 0)
        if (e !== null) {
          if (Fi(
            e,
            t,
            a,
            !1
          ), (a & t.childLanes) === 0)
            return null;
        } else return null;
      if (e !== null && t.child !== e.child)
        throw Error("Resuming work not yet implemented.");
      if (t.child !== null) {
        for (e = t.child, a = yu(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
          e = e.sibling, a = a.sibling = yu(e, e.pendingProps), a.return = t;
        a.sibling = null;
      }
      return t.child;
    }
    function uh(e, t) {
      return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ar(e)));
    }
    function Ry(e, t, a) {
      switch (t.tag) {
        case 3:
          L(
            t,
            t.stateNode.containerInfo
          ), bu(
            t,
            xl,
            e.memoizedState.cache
          ), di();
          break;
        case 27:
        case 5:
          ce(t);
          break;
        case 4:
          L(
            t,
            t.stateNode.containerInfo
          );
          break;
        case 10:
          bu(
            t,
            t.type,
            t.memoizedProps.value
          );
          break;
        case 12:
          (a & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
          var i = t.stateNode;
          i.effectDuration = -0, i.passiveEffectDuration = -0;
          break;
        case 31:
          if (t.memoizedState !== null)
            return t.flags |= 128, xr(t), null;
          break;
        case 13:
          if (i = t.memoizedState, i !== null)
            return i.dehydrated !== null ? (na(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? lg(
              e,
              t,
              a
            ) : (na(t), e = Uu(
              e,
              t,
              a
            ), e !== null ? e.sibling : null);
          na(t);
          break;
        case 19:
          var o = (e.flags & 128) !== 0;
          if (i = (a & t.childLanes) !== 0, i || (Fi(
            e,
            t,
            a,
            !1
          ), i = (a & t.childLanes) !== 0), o) {
            if (i)
              return nh(
                e,
                t,
                a
              );
            t.flags |= 128;
          }
          if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Ne(
            Rl,
            Rl.current,
            t
          ), i) break;
          return null;
        case 22:
          return t.lanes = 0, Fd(
            e,
            t,
            a,
            t.pendingProps
          );
        case 24:
          bu(
            t,
            xl,
            e.memoizedState.cache
          );
      }
      return Uu(e, t, a);
    }
    function ih(e, t, a) {
      if (t._debugNeedsRemount && e !== null) {
        a = qc(
          t.type,
          t.key,
          t.pendingProps,
          t._debugOwner || null,
          t.mode,
          t.lanes
        ), a._debugStack = t._debugStack, a._debugTask = t._debugTask;
        var i = t.return;
        if (i === null) throw Error("Cannot swap the root fiber.");
        if (e.alternate = null, t.alternate = null, a.index = t.index, a.sibling = t.sibling, a.return = t.return, a.ref = t.ref, a._debugInfo = t._debugInfo, t === i.child)
          i.child = a;
        else {
          var o = i.child;
          if (o === null)
            throw Error("Expected parent to have a child.");
          for (; o.sibling !== t; )
            if (o = o.sibling, o === null)
              throw Error("Expected to find the previous sibling.");
          o.sibling = a;
        }
        return t = i.deletions, t === null ? (i.deletions = [e], i.flags |= 16) : t.push(e), a.flags |= 2, a;
      }
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || t.type !== e.type)
          Bl = !0;
        else {
          if (!uh(e, a) && (t.flags & 128) === 0)
            return Bl = !1, Ry(
              e,
              t,
              a
            );
          Bl = (e.flags & 131072) !== 0;
        }
      else
        Bl = !1, (i = ft) && (Ki(), i = (t.flags & 1048576) !== 0), i && (i = t.index, Ki(), ey(t, Zp, i));
      switch (t.lanes = 0, t.tag) {
        case 16:
          e: if (i = t.pendingProps, e = un(t.elementType), t.type = e, typeof e == "function")
            Dd(e) ? (i = Ei(
              e,
              i
            ), t.tag = 1, t.type = e = Ji(e), t = zy(
              null,
              t,
              e,
              i,
              a
            )) : (t.tag = 0, of(t, e), t.type = e = Ji(e), t = Pd(
              null,
              t,
              e,
              i,
              a
            ));
          else {
            if (e != null) {
              if (o = e.$$typeof, o === Ri) {
                t.tag = 11, t.type = e = zd(e), t = Ey(
                  null,
                  t,
                  e,
                  i,
                  a
                );
                break e;
              } else if (o === yo) {
                t.tag = 14, t = Ty(
                  null,
                  t,
                  e,
                  i,
                  a
                );
                break e;
              }
            }
            throw t = "", e !== null && typeof e == "object" && e.$$typeof === pl && (t = " Did you wrap a component in React.lazy() more than once?"), a = at(e) || e, Error(
              "Element type is invalid. Received a promise that resolves to: " + a + ". Lazy element type must resolve to a class or function." + t
            );
          }
          return t;
        case 0:
          return Pd(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 1:
          return i = t.type, o = Ei(
            i,
            t.pendingProps
          ), zy(
            e,
            t,
            i,
            o,
            a
          );
        case 3:
          e: {
            if (L(
              t,
              t.stateNode.containerInfo
            ), e === null)
              throw Error(
                "Should have a current fiber. This is a bug in React."
              );
            i = t.pendingProps;
            var f = t.memoizedState;
            o = f.element, qa(e, t), Vn(t, i, null, a);
            var d = t.memoizedState;
            if (i = d.cache, bu(t, xl, i), i !== f.cache && Wi(
              t,
              [xl],
              a,
              !0
            ), _u(), i = d.element, f.isDehydrated)
              if (f = {
                element: i,
                isDehydrated: !1,
                cache: d.cache
              }, t.updateQueue.baseState = f, t.memoizedState = f, t.flags & 256) {
                t = Ir(
                  e,
                  t,
                  i,
                  a
                );
                break e;
              } else if (i !== o) {
                o = ya(
                  Error(
                    "This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."
                  ),
                  t
                ), vu(o), t = Ir(
                  e,
                  t,
                  i,
                  a
                );
                break e;
              } else {
                switch (e = t.stateNode.containerInfo, e.nodeType) {
                  case 9:
                    e = e.body;
                    break;
                  default:
                    e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
                }
                for (Pt = fn(e.firstChild), za = t, ft = !0, Bf = null, bc = !1, tu = null, Pu = !0, a = bS(
                  t,
                  null,
                  i,
                  a
                ), t.child = a; a; )
                  a.flags = a.flags & -3 | 4096, a = a.sibling;
              }
            else {
              if (di(), i === o) {
                t = Uu(
                  e,
                  t,
                  a
                );
                break e;
              }
              Jl(
                e,
                t,
                i,
                a
              );
            }
            t = t.child;
          }
          return t;
        case 26:
          return Id(e, t), e === null ? (a = hp(
            t.type,
            null,
            t.pendingProps,
            null
          )) ? t.memoizedState = a : ft || (a = t.type, e = t.pendingProps, i = wt(
            xn.current
          ), i = Eh(
            i
          ).createElement(a), i[Pl] = t, i[sa] = e, st(i, a, e), ge(i), t.stateNode = i) : t.memoizedState = hp(
            t.type,
            e.memoizedProps,
            t.pendingProps,
            e.memoizedState
          ), null;
        case 27:
          return ce(t), e === null && ft && (i = wt(xn.current), o = ee(), i = t.stateNode = Fn(
            t.type,
            t.pendingProps,
            i,
            o,
            !1
          ), bc || (o = ip(
            i,
            t.type,
            t.pendingProps,
            o
          ), o !== null && (Yc(t, 0).serverProps = o)), za = t, Pu = !0, o = Pt, Di(t.type) ? (v1 = o, Pt = fn(
            i.firstChild
          )) : Pt = o), Jl(
            e,
            t,
            t.pendingProps.children,
            a
          ), Id(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && ft && (f = ee(), i = pd(
            t.type,
            f.ancestorInfo
          ), o = Pt, (d = !o) || (d = Rg(
            o,
            t.type,
            t.pendingProps,
            Pu
          ), d !== null ? (t.stateNode = d, bc || (f = ip(
            d,
            t.type,
            t.pendingProps,
            f
          ), f !== null && (Yc(t, 0).serverProps = f)), za = t, Pt = fn(
            d.firstChild
          ), Pu = !1, f = !0) : f = !1, d = !f), d && (i && $i(t, o), si(t))), ce(t), o = t.type, f = t.pendingProps, d = e !== null ? e.memoizedProps : null, i = f.children, bs(o, f) ? i = null : d !== null && bs(o, d) && (t.flags |= 32), t.memoizedState !== null && (o = ol(
            e,
            t,
            Nr,
            null,
            null,
            a
          ), O0._currentValue = o), Id(e, t), Jl(
            e,
            t,
            i,
            a
          ), t.child;
        case 6:
          return e === null && ft && (a = t.pendingProps, e = ee(), i = e.ancestorInfo.current, a = i != null ? Xo(
            a,
            i.tag,
            e.ancestorInfo.implicitRootScope
          ) : !0, e = Pt, (i = !e) || (i = xt(
            e,
            t.pendingProps,
            Pu
          ), i !== null ? (t.stateNode = i, za = t, Pt = null, i = !0) : i = !1, i = !i), i && (a && $i(t, e), si(t))), null;
        case 13:
          return lg(e, t, a);
        case 4:
          return L(
            t,
            t.stateNode.containerInfo
          ), i = t.pendingProps, e === null ? t.child = Fs(
            t,
            null,
            i,
            a
          ) : Jl(
            e,
            t,
            i,
            a
          ), t.child;
        case 11:
          return Ey(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 7:
          return Jl(
            e,
            t,
            t.pendingProps,
            a
          ), t.child;
        case 8:
          return Jl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 12:
          return t.flags |= 4, t.flags |= 2048, i = t.stateNode, i.effectDuration = -0, i.passiveEffectDuration = -0, Jl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 10:
          return i = t.type, o = t.pendingProps, f = o.value, "value" in o || ZS || (ZS = !0, console.error(
            "The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?"
          )), bu(t, i, f), Jl(
            e,
            t,
            o.children,
            a
          ), t.child;
        case 9:
          return o = t.type._context, i = t.pendingProps.children, typeof i != "function" && console.error(
            "A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."
          ), en(t), o = Xt(o), i = Bb(
            i,
            o,
            void 0
          ), t.flags |= 1, Jl(
            e,
            t,
            i,
            a
          ), t.child;
        case 14:
          return Ty(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 15:
          return Ay(
            e,
            t,
            t.type,
            t.pendingProps,
            a
          );
        case 19:
          return nh(
            e,
            t,
            a
          );
        case 31:
          return tg(e, t, a);
        case 22:
          return Fd(
            e,
            t,
            a,
            t.pendingProps
          );
        case 24:
          return en(t), i = Xt(xl), e === null ? (o = Dr(), o === null && (o = Zt, f = iy(), o.pooledCache = f, wc(f), f !== null && (o.pooledCacheLanes |= a), o = f), t.memoizedState = {
            parent: i,
            cache: o
          }, Au(t), bu(t, xl, o)) : ((e.lanes & a) !== 0 && (qa(e, t), Vn(t, null, null, a), _u()), o = e.memoizedState, f = t.memoizedState, o.parent !== i ? (o = {
            parent: i,
            cache: i
          }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), bu(t, xl, i)) : (i = f.cache, bu(t, xl, i), i !== o.cache && Wi(
            t,
            [xl],
            a,
            !0
          ))), Jl(
            e,
            t,
            t.pendingProps.children,
            a
          ), t.child;
        case 29:
          throw t.pendingProps;
      }
      throw Error(
        "Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function Hu(e) {
      e.flags |= 4;
    }
    function My(e, t, a, i, o) {
      if ((t = (e.mode & VT) !== He) && (t = !1), t) {
        if (e.flags |= 16777216, (o & 335544128) === o)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (yh()) e.flags |= 8192;
          else
            throw Ws = fv, Yb;
      } else e.flags &= -16777217;
    }
    function ch(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & ni) !== od)
        e.flags &= -16777217;
      else if (e.flags |= 16777216, !Uh(t))
        if (yh()) e.flags |= 8192;
        else
          throw Ws = fv, Yb;
    }
    function ts(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Bo() : 536870912, e.lanes |= t, ld |= t);
    }
    function ff(e, t) {
      if (!ft)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var a = null; t !== null; )
              t.alternate !== null && (a = t), t = t.sibling;
            a === null ? e.tail = null : a.sibling = null;
            break;
          case "collapsed":
            a = e.tail;
            for (var i = null; a !== null; )
              a.alternate !== null && (i = a), a = a.sibling;
            i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
        }
    }
    function Ht(e) {
      var t = e.alternate !== null && e.alternate.child === e.child, a = 0, i = 0;
      if (t)
        if ((e.mode & $e) !== He) {
          for (var o = e.selfBaseDuration, f = e.child; f !== null; )
            a |= f.lanes | f.childLanes, i |= f.subtreeFlags & 65011712, i |= f.flags & 65011712, o += f.treeBaseDuration, f = f.sibling;
          e.treeBaseDuration = o;
        } else
          for (o = e.child; o !== null; )
            a |= o.lanes | o.childLanes, i |= o.subtreeFlags & 65011712, i |= o.flags & 65011712, o.return = e, o = o.sibling;
      else if ((e.mode & $e) !== He) {
        o = e.actualDuration, f = e.selfBaseDuration;
        for (var d = e.child; d !== null; )
          a |= d.lanes | d.childLanes, i |= d.subtreeFlags, i |= d.flags, o += d.actualDuration, f += d.treeBaseDuration, d = d.sibling;
        e.actualDuration = o, e.treeBaseDuration = f;
      } else
        for (o = e.child; o !== null; )
          a |= o.lanes | o.childLanes, i |= o.subtreeFlags, i |= o.flags, o.return = e, o = o.sibling;
      return e.subtreeFlags |= i, e.childLanes = a, t;
    }
    function ag(e, t, a) {
      var i = t.pendingProps;
      switch (ty(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Ht(t), null;
        case 1:
          return Ht(t), null;
        case 3:
          return a = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Su(xl, t), q(t), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Gc(t) ? (Tr(), Hu(t)) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ny())), Ht(t), null;
        case 26:
          var o = t.type, f = t.memoizedState;
          return e === null ? (Hu(t), f !== null ? (Ht(t), ch(
            t,
            f
          )) : (Ht(t), My(
            t,
            o,
            null,
            i,
            a
          ))) : f ? f !== e.memoizedState ? (Hu(t), Ht(t), ch(
            t,
            f
          )) : (Ht(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && Hu(t), Ht(t), My(
            t,
            o,
            e,
            i,
            a
          )), null;
        case 27:
          if (Se(t), a = wt(xn.current), o = t.type, e !== null && t.stateNode != null)
            e.memoizedProps !== i && Hu(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw Error(
                  "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
                );
              return Ht(t), null;
            }
            e = ee(), Gc(t) ? ly(t) : (e = Fn(
              o,
              i,
              a,
              e,
              !0
            ), t.stateNode = e, Hu(t));
          }
          return Ht(t), null;
        case 5:
          if (Se(t), o = t.type, e !== null && t.stateNode != null)
            e.memoizedProps !== i && Hu(t);
          else {
            if (!i) {
              if (t.stateNode === null)
                throw Error(
                  "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
                );
              return Ht(t), null;
            }
            var d = ee();
            if (Gc(t))
              ly(t);
            else {
              switch (f = wt(xn.current), pd(o, d.ancestorInfo), d = d.context, f = Eh(f), d) {
                case Cm:
                  f = f.createElementNS(
                    it,
                    o
                  );
                  break;
                case jv:
                  f = f.createElementNS(
                    et,
                    o
                  );
                  break;
                default:
                  switch (o) {
                    case "svg":
                      f = f.createElementNS(
                        it,
                        o
                      );
                      break;
                    case "math":
                      f = f.createElementNS(
                        et,
                        o
                      );
                      break;
                    case "script":
                      f = f.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                        f.firstChild
                      );
                      break;
                    case "select":
                      f = typeof i.is == "string" ? f.createElement("select", {
                        is: i.is
                      }) : f.createElement("select"), i.multiple ? f.multiple = !0 : i.size && (f.size = i.size);
                      break;
                    default:
                      f = typeof i.is == "string" ? f.createElement(o, {
                        is: i.is
                      }) : f.createElement(o), o.indexOf("-") === -1 && (o !== o.toLowerCase() && console.error(
                        "<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.",
                        o
                      ), Object.prototype.toString.call(f) !== "[object HTMLUnknownElement]" || Pn.call(yE, o) || (yE[o] = !0, console.error(
                        "The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.",
                        o
                      )));
                  }
              }
              f[Pl] = t, f[sa] = i;
              e: for (d = t.child; d !== null; ) {
                if (d.tag === 5 || d.tag === 6)
                  f.appendChild(d.stateNode);
                else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                  d.child.return = d, d = d.child;
                  continue;
                }
                if (d === t) break e;
                for (; d.sibling === null; ) {
                  if (d.return === null || d.return === t)
                    break e;
                  d = d.return;
                }
                d.sibling.return = d.return, d = d.sibling;
              }
              t.stateNode = f;
              e: switch (st(f, o, i), o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
              i && Hu(t);
            }
          }
          return Ht(t), My(
            t,
            t.type,
            e === null ? null : e.memoizedProps,
            t.pendingProps,
            a
          ), null;
        case 6:
          if (e && t.stateNode != null)
            e.memoizedProps !== i && Hu(t);
          else {
            if (typeof i != "string" && t.stateNode === null)
              throw Error(
                "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
              );
            if (e = wt(xn.current), a = ee(), Gc(t)) {
              if (e = t.stateNode, a = t.memoizedProps, o = !bc, i = null, f = za, f !== null)
                switch (f.tag) {
                  case 3:
                    o && (o = Es(
                      e,
                      a,
                      i
                    ), o !== null && (Yc(t, 0).serverProps = o));
                    break;
                  case 27:
                  case 5:
                    i = f.memoizedProps, o && (o = Es(
                      e,
                      a,
                      i
                    ), o !== null && (Yc(
                      t,
                      0
                    ).serverProps = o));
                }
              e[Pl] = t, e = !!(e.nodeValue === a || i !== null && i.suppressHydrationWarning === !0 || gs(e.nodeValue, a)), e || si(t, !0);
            } else
              o = a.ancestorInfo.current, o != null && Xo(
                i,
                o.tag,
                a.ancestorInfo.implicitRootScope
              ), e = Eh(e).createTextNode(
                i
              ), e[Pl] = t, t.stateNode = e;
          }
          return Ht(t), null;
        case 31:
          if (a = t.memoizedState, e === null || e.memoizedState !== null) {
            if (i = Gc(t), a !== null) {
              if (e === null) {
                if (!i)
                  throw Error(
                    "A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React."
                  );
                if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e)
                  throw Error(
                    "Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue."
                  );
                e[Pl] = t, Ht(t), (t.mode & $e) !== He && a !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
              } else
                Tr(), di(), (t.flags & 128) === 0 && (a = t.memoizedState = null), t.flags |= 4, Ht(t), (t.mode & $e) !== He && a !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
              e = !1;
            } else
              a = ny(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
            if (!e)
              return t.flags & 256 ? (ua(t), t) : (ua(t), null);
            if ((t.flags & 128) !== 0)
              throw Error(
                "Client rendering an Activity suspended it again. This is a bug in React."
              );
          }
          return Ht(t), null;
        case 13:
          if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (o = i, f = Gc(t), o !== null && o.dehydrated !== null) {
              if (e === null) {
                if (!f)
                  throw Error(
                    "A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React."
                  );
                if (f = t.memoizedState, f = f !== null ? f.dehydrated : null, !f)
                  throw Error(
                    "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
                  );
                f[Pl] = t, Ht(t), (t.mode & $e) !== He && o !== null && (o = t.child, o !== null && (t.treeBaseDuration -= o.treeBaseDuration));
              } else
                Tr(), di(), (t.flags & 128) === 0 && (o = t.memoizedState = null), t.flags |= 4, Ht(t), (t.mode & $e) !== He && o !== null && (o = t.child, o !== null && (t.treeBaseDuration -= o.treeBaseDuration));
              o = !1;
            } else
              o = ny(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
            if (!o)
              return t.flags & 256 ? (ua(t), t) : (ua(t), null);
          }
          return ua(t), (t.flags & 128) !== 0 ? (t.lanes = a, (t.mode & $e) !== He && an(t), t) : (a = i !== null, e = e !== null && e.memoizedState !== null, a && (i = t.child, o = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (o = i.alternate.memoizedState.cachePool.pool), f = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (f = i.memoizedState.cachePool.pool), f !== o && (i.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), ts(t, t.updateQueue), Ht(t), (t.mode & $e) !== He && a && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
        case 4:
          return q(t), e === null && ys(
            t.stateNode.containerInfo
          ), Ht(t), null;
        case 10:
          return Su(t.type, t), Ht(t), null;
        case 19:
          if (Oe(Rl, t), i = t.memoizedState, i === null) return Ht(t), null;
          if (o = (t.flags & 128) !== 0, f = i.rendering, f === null)
            if (o) ff(i, !1);
            else {
              if (ml !== Uo || e !== null && (e.flags & 128) !== 0)
                for (e = t.child; e !== null; ) {
                  if (f = Du(e), f !== null) {
                    for (t.flags |= 128, ff(i, !1), e = f.updateQueue, t.updateQueue = e, ts(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                      Jo(a, e), a = a.sibling;
                    return Ne(
                      Rl,
                      Rl.current & vm | i0,
                      t
                    ), ft && gu(t, i.treeForkCount), t.child;
                  }
                  e = e.sibling;
                }
              i.tail !== null && dl() > Tv && (t.flags |= 128, o = !0, ff(i, !1), t.lanes = 4194304);
            }
          else {
            if (!o)
              if (e = Du(f), e !== null) {
                if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, ts(t, e), ff(i, !0), i.tail === null && i.tailMode === "hidden" && !f.alternate && !ft)
                  return Ht(t), null;
              } else
                2 * dl() - i.renderingStartTime > Tv && a !== 536870912 && (t.flags |= 128, o = !0, ff(i, !1), t.lanes = 4194304);
            i.isBackwards ? (f.sibling = t.child, t.child = f) : (e = i.last, e !== null ? e.sibling = f : t.child = f, i.last = f);
          }
          return i.tail !== null ? (e = i.tail, i.rendering = e, i.tail = e.sibling, i.renderingStartTime = dl(), e.sibling = null, a = Rl.current, a = o ? a & vm | i0 : a & vm, Ne(Rl, a, t), ft && gu(t, i.treeForkCount), e) : (Ht(t), null);
        case 22:
        case 23:
          return ua(t), zu(t), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Ht(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ht(t), a = t.updateQueue, a !== null && ts(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== a && (t.flags |= 2048), e !== null && Oe($s, t), null;
        case 24:
          return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Su(xl, t), Ht(t), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(
        "Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue."
      );
    }
    function ng(e, t) {
      switch (ty(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & $e) !== He && an(t), t) : null;
        case 3:
          return Su(xl, t), q(t), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return Se(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if (ua(t), t.alternate === null)
              throw Error(
                "Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue."
              );
            di();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & $e) !== He && an(t), t) : null;
        case 13:
          if (ua(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
              throw Error(
                "Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue."
              );
            di();
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & $e) !== He && an(t), t) : null;
        case 19:
          return Oe(Rl, t), null;
        case 4:
          return q(t), null;
        case 10:
          return Su(t.type, t), null;
        case 22:
        case 23:
          return ua(t), zu(t), e !== null && Oe($s, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & $e) !== He && an(t), t) : null;
        case 24:
          return Su(xl, t), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function ug(e, t) {
      switch (ty(t), t.tag) {
        case 3:
          Su(xl, t), q(t);
          break;
        case 26:
        case 27:
        case 5:
          Se(t);
          break;
        case 4:
          q(t);
          break;
        case 31:
          t.memoizedState !== null && ua(t);
          break;
        case 13:
          ua(t);
          break;
        case 19:
          Oe(Rl, t);
          break;
        case 10:
          Su(t.type, t);
          break;
        case 22:
        case 23:
          ua(t), zu(t), e !== null && Oe($s, t);
          break;
        case 24:
          Su(xl, t);
      }
    }
    function xu(e) {
      return (e.mode & $e) !== He;
    }
    function Cy(e, t) {
      xu(e) ? (An(), eo(t, e), Eu()) : eo(t, e);
    }
    function Pc(e, t, a) {
      xu(e) ? (An(), Ti(
        a,
        e,
        t
      ), Eu()) : Ti(
        a,
        e,
        t
      );
    }
    function eo(e, t) {
      try {
        var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
        if (i !== null) {
          var o = i.next;
          a = o;
          do {
            if ((a.tag & e) === e && (i = void 0, (e & yn) !== sv && (Dm = !0), i = re(
              t,
              WT,
              a
            ), (e & yn) !== sv && (Dm = !1), i !== void 0 && typeof i != "function")) {
              var f = void 0;
              f = (a.tag & au) !== 0 ? "useLayoutEffect" : (a.tag & yn) !== 0 ? "useInsertionEffect" : "useEffect";
              var d = void 0;
              d = i === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof i.then == "function" ? `

It looks like you wrote ` + f + `(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

` + f + `(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching` : " You returned: " + i, re(
                t,
                function(h, y) {
                  console.error(
                    "%s must not return anything besides a function, which is used for clean-up.%s",
                    h,
                    y
                  );
                },
                f,
                d
              );
            }
            a = a.next;
          } while (a !== o);
        }
      } catch (h) {
        Et(t, t.return, h);
      }
    }
    function Ti(e, t, a) {
      try {
        var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
        if (o !== null) {
          var f = o.next;
          i = f;
          do {
            if ((i.tag & e) === e) {
              var d = i.inst, h = d.destroy;
              h !== void 0 && (d.destroy = void 0, (e & yn) !== sv && (Dm = !0), o = t, re(
                o,
                FT,
                o,
                a,
                h
              ), (e & yn) !== sv && (Dm = !1));
            }
            i = i.next;
          } while (i !== f);
        }
      } catch (y) {
        Et(t, t.return, y);
      }
    }
    function Uy(e, t) {
      xu(e) ? (An(), eo(t, e), Eu()) : eo(t, e);
    }
    function oh(e, t, a) {
      xu(e) ? (An(), Ti(
        a,
        e,
        t
      ), Eu()) : Ti(
        a,
        e,
        t
      );
    }
    function rf(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var a = e.stateNode;
        e.type.defaultProps || "ref" in e.memoizedProps || Tm || (a.props !== e.memoizedProps && console.error(
          "Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
          de(e) || "instance"
        ), a.state !== e.memoizedState && console.error(
          "Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
          de(e) || "instance"
        ));
        try {
          re(
            e,
            jd,
            t,
            a
          );
        } catch (i) {
          Et(e, e.return, i);
        }
      }
    }
    function ig(e, t, a) {
      return e.getSnapshotBeforeUpdate(t, a);
    }
    function Hy(e, t) {
      var a = t.memoizedProps, i = t.memoizedState;
      t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || Tm || (t.props !== e.memoizedProps && console.error(
        "Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
        de(e) || "instance"
      ), t.state !== e.memoizedState && console.error(
        "Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
        de(e) || "instance"
      ));
      try {
        var o = Ei(
          e.type,
          a
        ), f = re(
          e,
          ig,
          t,
          o,
          i
        );
        a = JS, f !== void 0 || a.has(e.type) || (a.add(e.type), re(e, function() {
          console.error(
            "%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.",
            de(e)
          );
        })), t.__reactInternalSnapshotBeforeUpdate = f;
      } catch (d) {
        Et(e, e.return, d);
      }
    }
    function xy(e, t, a) {
      a.props = Ei(
        e.type,
        e.memoizedProps
      ), a.state = e.memoizedState, xu(e) ? (An(), re(
        e,
        sS,
        e,
        t,
        a
      ), Eu()) : re(
        e,
        sS,
        e,
        t,
        a
      );
    }
    function Ny(e) {
      var t = e.ref;
      if (t !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        if (typeof t == "function")
          if (xu(e))
            try {
              An(), e.refCleanup = t(a);
            } finally {
              Eu();
            }
          else e.refCleanup = t(a);
        else
          typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error(
            "Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().",
            de(e)
          ), t.current = a;
      }
    }
    function to(e, t) {
      try {
        re(e, Ny, e);
      } catch (a) {
        Et(e, t, a);
      }
    }
    function $n(e, t) {
      var a = e.ref, i = e.refCleanup;
      if (a !== null)
        if (typeof i == "function")
          try {
            if (xu(e))
              try {
                An(), re(e, i);
              } finally {
                Eu(e);
              }
            else re(e, i);
          } catch (o) {
            Et(e, t, o);
          } finally {
            e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
          }
        else if (typeof a == "function")
          try {
            if (xu(e))
              try {
                An(), re(e, a, null);
              } finally {
                Eu(e);
              }
            else re(e, a, null);
          } catch (o) {
            Et(e, t, o);
          }
        else a.current = null;
    }
    function jy(e, t, a, i) {
      var o = e.memoizedProps, f = o.id, d = o.onCommit;
      o = o.onRender, t = t === null ? "mount" : "update", uv && (t = "nested-update"), typeof o == "function" && o(
        f,
        t,
        e.actualDuration,
        e.treeBaseDuration,
        e.actualStartTime,
        a
      ), typeof d == "function" && d(f, t, i, a);
    }
    function lo(e, t, a, i) {
      var o = e.memoizedProps;
      e = o.id, o = o.onPostCommit, t = t === null ? "mount" : "update", uv && (t = "nested-update"), typeof o == "function" && o(
        e,
        t,
        i,
        a
      );
    }
    function By(e) {
      var t = e.type, a = e.memoizedProps, i = e.stateNode;
      try {
        re(
          e,
          bg,
          i,
          t,
          a,
          e
        );
      } catch (o) {
        Et(e, e.return, o);
      }
    }
    function fh(e, t, a) {
      try {
        re(
          e,
          op,
          e.stateNode,
          e.type,
          a,
          t,
          e
        );
      } catch (i) {
        Et(e, e.return, i);
      }
    }
    function qy(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Di(e.type) || e.tag === 4;
    }
    function sf(e) {
      e: for (; ; ) {
        for (; e.sibling === null; ) {
          if (e.return === null || qy(e.return)) return null;
          e = e.return;
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
          if (e.tag === 27 && Di(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child;
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function rh(e, t, a) {
      var i = e.tag;
      if (i === 5 || i === 6)
        e = e.stateNode, t ? (Eg(a), (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t)) : (Eg(a), t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Ql));
      else if (i !== 4 && (i === 27 && Di(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
        for (rh(e, t, a), e = e.sibling; e !== null; )
          rh(e, t, a), e = e.sibling;
    }
    function df(e, t, a) {
      var i = e.tag;
      if (i === 5 || i === 6)
        e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
      else if (i !== 4 && (i === 27 && Di(e.type) && (a = e.stateNode), e = e.child, e !== null))
        for (df(e, t, a), e = e.sibling; e !== null; )
          df(e, t, a), e = e.sibling;
    }
    function cg(e) {
      for (var t, a = e.return; a !== null; ) {
        if (qy(a)) {
          t = a;
          break;
        }
        a = a.return;
      }
      if (t == null)
        throw Error(
          "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
        );
      switch (t.tag) {
        case 27:
          t = t.stateNode, a = sf(e), df(
            e,
            a,
            t
          );
          break;
        case 5:
          a = t.stateNode, t.flags & 32 && (Sg(a), t.flags &= -33), t = sf(e), df(
            e,
            t,
            a
          );
          break;
        case 3:
        case 4:
          t = t.stateNode.containerInfo, a = sf(e), rh(
            e,
            a,
            t
          );
          break;
        default:
          throw Error(
            "Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue."
          );
      }
    }
    function Yy(e) {
      var t = e.stateNode, a = e.memoizedProps;
      try {
        re(
          e,
          Ts,
          e.type,
          a,
          t,
          e
        );
      } catch (i) {
        Et(e, e.return, i);
      }
    }
    function og(e, t) {
      return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 ? e.memoizedState.isDehydrated && (t.flags & 256) === 0 : !1;
    }
    function Gy(e, t) {
      if (e = e.containerInfo, y1 = Gv, e = Q0(e), Km(e)) {
        if ("selectionStart" in e)
          var a = {
            start: e.selectionStart,
            end: e.selectionEnd
          };
        else
          e: {
            a = (a = e.ownerDocument) && a.defaultView || window;
            var i = a.getSelection && a.getSelection();
            if (i && i.rangeCount !== 0) {
              a = i.anchorNode;
              var o = i.anchorOffset, f = i.focusNode;
              i = i.focusOffset;
              try {
                a.nodeType, f.nodeType;
              } catch {
                a = null;
                break e;
              }
              var d = 0, h = -1, y = -1, p = 0, z = 0, R = e, S = null;
              t: for (; ; ) {
                for (var Y; R !== a || o !== 0 && R.nodeType !== 3 || (h = d + o), R !== f || i !== 0 && R.nodeType !== 3 || (y = d + i), R.nodeType === 3 && (d += R.nodeValue.length), (Y = R.firstChild) !== null; )
                  S = R, R = Y;
                for (; ; ) {
                  if (R === e) break t;
                  if (S === a && ++p === o && (h = d), S === f && ++z === i && (y = d), (Y = R.nextSibling) !== null) break;
                  R = S, S = R.parentNode;
                }
                R = Y;
              }
              a = h === -1 || y === -1 ? null : { start: h, end: y };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (p1 = {
        focusedElem: e,
        selectionRange: a
      }, Gv = !1, ha = t; ha !== null; )
        if (t = ha, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
          e.return = t, ha = e;
        else
          for (; ha !== null; ) {
            switch (e = t = ha, a = e.alternate, o = e.flags, e.tag) {
              case 0:
                if ((o & 4) !== 0 && (e = e.updateQueue, e = e !== null ? e.events : null, e !== null))
                  for (a = 0; a < e.length; a++)
                    o = e[a], o.ref.impl = o.nextImpl;
                break;
              case 11:
              case 15:
                break;
              case 1:
                (o & 1024) !== 0 && a !== null && Hy(e, a);
                break;
              case 3:
                if ((o & 1024) !== 0) {
                  if (e = e.stateNode.containerInfo, a = e.nodeType, a === 9)
                    Oh(e);
                  else if (a === 1)
                    switch (e.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        Oh(e);
                        break;
                      default:
                        e.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((o & 1024) !== 0)
                  throw Error(
                    "This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue."
                  );
            }
            if (e = t.sibling, e !== null) {
              e.return = t.return, ha = e;
              break;
            }
            ha = t.return;
          }
    }
    function yl(e, t, a) {
      var i = Ul(), o = tn(), f = Tn(), d = aa(), h = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          _n(e, a), h & 4 && Cy(a, au | li);
          break;
        case 1:
          if (_n(e, a), h & 4)
            if (e = a.stateNode, t === null)
              a.type.defaultProps || "ref" in a.memoizedProps || Tm || (e.props !== a.memoizedProps && console.error(
                "Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
                de(a) || "instance"
              ), e.state !== a.memoizedState && console.error(
                "Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
                de(a) || "instance"
              )), xu(a) ? (An(), re(
                a,
                qb,
                a,
                e
              ), Eu()) : re(
                a,
                qb,
                a,
                e
              );
            else {
              var y = Ei(
                a.type,
                t.memoizedProps
              );
              t = t.memoizedState, a.type.defaultProps || "ref" in a.memoizedProps || Tm || (e.props !== a.memoizedProps && console.error(
                "Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",
                de(a) || "instance"
              ), e.state !== a.memoizedState && console.error(
                "Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",
                de(a) || "instance"
              )), xu(a) ? (An(), re(
                a,
                oS,
                a,
                e,
                y,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              ), Eu()) : re(
                a,
                oS,
                a,
                e,
                y,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            }
          h & 64 && rf(a), h & 512 && to(a, a.return);
          break;
        case 3:
          if (t = Qn(), _n(e, a), h & 64 && (h = a.updateQueue, h !== null)) {
            if (y = null, a.child !== null)
              switch (a.child.tag) {
                case 27:
                case 5:
                  y = a.child.stateNode;
                  break;
                case 1:
                  y = a.child.stateNode;
              }
            try {
              re(
                a,
                jd,
                h,
                y
              );
            } catch (z) {
              Et(a, a.return, z);
            }
          }
          e.effectDuration += xa(t);
          break;
        case 27:
          t === null && h & 4 && Yy(a);
        case 26:
        case 5:
          if (_n(e, a), t === null) {
            if (h & 4) By(a);
            else if (h & 64) {
              e = a.type, t = a.memoizedProps, y = a.stateNode;
              try {
                re(
                  a,
                  Th,
                  y,
                  e,
                  t,
                  a
                );
              } catch (z) {
                Et(
                  a,
                  a.return,
                  z
                );
              }
            }
          }
          h & 512 && to(a, a.return);
          break;
        case 12:
          if (h & 4) {
            h = Qn(), _n(e, a), e = a.stateNode, e.effectDuration += Ii(h);
            try {
              re(
                a,
                jy,
                a,
                t,
                qf,
                e.effectDuration
              );
            } catch (z) {
              Et(a, a.return, z);
            }
          } else _n(e, a);
          break;
        case 31:
          _n(e, a), h & 4 && Xy(e, a);
          break;
        case 13:
          _n(e, a), h & 4 && Qy(e, a), h & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (h = co.bind(
            null,
            a
          ), ub(e, h))));
          break;
        case 22:
          if (h = a.memoizedState !== null || Co, !h) {
            t = t !== null && t.memoizedState !== null || ql, y = Co;
            var p = ql;
            Co = h, (ql = t) && !p ? (zn(
              e,
              a,
              (a.subtreeFlags & 8772) !== 0
            ), (a.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && Ad(
              a,
              _e,
              Ce
            )) : _n(e, a), Co = y, ql = p;
          }
          break;
        case 30:
          break;
        default:
          _n(e, a);
      }
      (a.mode & $e) !== He && 0 <= _e && 0 <= Ce && ((gl || 0.05 < hl) && mu(
        a,
        _e,
        Ce,
        hl,
        nl
      ), a.alternate === null && a.return !== null && a.return.alternate !== null && 0.05 < Ce - _e && (og(
        a.return.alternate,
        a.return
      ) || hu(
        a,
        _e,
        Ce,
        "Mount"
      ))), ga(i), ln(o), nl = f, gl = d;
    }
    function Hl(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, Hl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && M(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
    }
    function Nu(e, t, a) {
      for (a = a.child; a !== null; )
        wy(
          e,
          t,
          a
        ), a = a.sibling;
    }
    function wy(e, t, a) {
      if (ra && typeof ra.onCommitFiberUnmount == "function")
        try {
          ra.onCommitFiberUnmount(Ui, a);
        } catch (p) {
          Ju || (Ju = !0, console.error(
            "React instrumentation encountered an error: %o",
            p
          ));
        }
      var i = Ul(), o = tn(), f = Tn(), d = aa();
      switch (a.tag) {
        case 26:
          ql || $n(a, t), Nu(
            e,
            t,
            a
          ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (e = a.stateNode, e.parentNode.removeChild(e));
          break;
        case 27:
          ql || $n(a, t);
          var h = Yl, y = qn;
          Di(a.type) && (Yl = a.stateNode, qn = !1), Nu(
            e,
            t,
            a
          ), re(
            a,
            As,
            a.stateNode
          ), Yl = h, qn = y;
          break;
        case 5:
          ql || $n(a, t);
        case 6:
          if (h = Yl, y = qn, Yl = null, Nu(
            e,
            t,
            a
          ), Yl = h, qn = y, Yl !== null)
            if (qn)
              try {
                re(
                  a,
                  bf,
                  Yl,
                  a.stateNode
                );
              } catch (p) {
                Et(
                  a,
                  t,
                  p
                );
              }
            else
              try {
                re(
                  a,
                  Tg,
                  Yl,
                  a.stateNode
                );
              } catch (p) {
                Et(
                  a,
                  t,
                  p
                );
              }
          break;
        case 18:
          Yl !== null && (qn ? (e = Yl, Ss(
            e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            a.stateNode
          ), _f(e)) : Ss(Yl, a.stateNode));
          break;
        case 4:
          h = Yl, y = qn, Yl = a.stateNode.containerInfo, qn = !0, Nu(
            e,
            t,
            a
          ), Yl = h, qn = y;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Ti(
            yn,
            a,
            t
          ), ql || Pc(
            a,
            t,
            au
          ), Nu(
            e,
            t,
            a
          );
          break;
        case 1:
          ql || ($n(a, t), h = a.stateNode, typeof h.componentWillUnmount == "function" && xy(
            a,
            t,
            h
          )), Nu(
            e,
            t,
            a
          );
          break;
        case 21:
          Nu(
            e,
            t,
            a
          );
          break;
        case 22:
          ql = (h = ql) || a.memoizedState !== null, Nu(
            e,
            t,
            a
          ), ql = h;
          break;
        default:
          Nu(
            e,
            t,
            a
          );
      }
      (a.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        a,
        _e,
        Ce,
        hl,
        nl
      ), ga(i), ln(o), nl = f, gl = d;
    }
    function Xy(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          re(
            t,
            sp,
            e
          );
        } catch (a) {
          Et(t, t.return, a);
        }
      }
    }
    function Qy(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
        try {
          re(
            t,
            yc,
            e
          );
        } catch (a) {
          Et(t, t.return, a);
        }
    }
    function ls(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new KS()), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new KS()), t;
        default:
          throw Error(
            "Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React."
          );
      }
    }
    function as(e, t) {
      var a = ls(e);
      t.forEach(function(i) {
        if (!a.has(i)) {
          if (a.add(i), jn)
            if (Am !== null && Om !== null)
              wu(Om, Am);
            else
              throw Error(
                "Expected finished root and lanes to be set. This is a bug in React."
              );
          var o = Oi.bind(null, e, i);
          i.then(o, o);
        }
      });
    }
    function Kl(e, t) {
      var a = t.deletions;
      if (a !== null)
        for (var i = 0; i < a.length; i++) {
          var o = e, f = t, d = a[i], h = Ul(), y = f;
          e: for (; y !== null; ) {
            switch (y.tag) {
              case 27:
                if (Di(y.type)) {
                  Yl = y.stateNode, qn = !1;
                  break e;
                }
                break;
              case 5:
                Yl = y.stateNode, qn = !1;
                break e;
              case 3:
              case 4:
                Yl = y.stateNode.containerInfo, qn = !0;
                break e;
            }
            y = y.return;
          }
          if (Yl === null)
            throw Error(
              "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
            );
          wy(o, f, d), Yl = null, qn = !1, (d.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && hu(
            d,
            _e,
            Ce,
            "Unmount"
          ), ga(h), o = d, f = o.alternate, f !== null && (f.return = null), o.return = null;
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; )
          Ly(t, e), t = t.sibling;
    }
    function Ly(e, t) {
      var a = Ul(), i = tn(), o = Tn(), f = aa(), d = e.alternate, h = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Kl(t, e), Xa(e), h & 4 && (Ti(
            yn | li,
            e,
            e.return
          ), eo(yn | li, e), Pc(
            e,
            e.return,
            au | li
          ));
          break;
        case 1:
          if (Kl(t, e), Xa(e), h & 512 && (ql || d === null || $n(d, d.return)), h & 64 && Co && (h = e.updateQueue, h !== null && (d = h.callbacks, d !== null))) {
            var y = h.shared.hiddenCallbacks;
            h.shared.hiddenCallbacks = y === null ? d : y.concat(d);
          }
          break;
        case 26:
          if (y = ji, Kl(t, e), Xa(e), h & 512 && (ql || d === null || $n(d, d.return)), h & 4) {
            var p = d !== null ? d.memoizedState : null;
            if (h = e.memoizedState, d === null)
              if (h === null)
                if (e.stateNode === null) {
                  e: {
                    h = e.type, d = e.memoizedProps, y = y.ownerDocument || y;
                    t: switch (h) {
                      case "title":
                        p = y.getElementsByTagName(
                          "title"
                        )[0], (!p || p[qs] || p[Pl] || p.namespaceURI === it || p.hasAttribute("itemprop")) && (p = y.createElement(h), y.head.insertBefore(
                          p,
                          y.querySelector(
                            "head > title"
                          )
                        )), st(p, h, d), p[Pl] = e, ge(p), h = p;
                        break e;
                      case "link":
                        var z = Ug(
                          "link",
                          "href",
                          y
                        ).get(h + (d.href || ""));
                        if (z) {
                          for (var R = 0; R < z.length; R++)
                            if (p = z[R], p.getAttribute("href") === (d.href == null || d.href === "" ? null : d.href) && p.getAttribute("rel") === (d.rel == null ? null : d.rel) && p.getAttribute("title") === (d.title == null ? null : d.title) && p.getAttribute("crossorigin") === (d.crossOrigin == null ? null : d.crossOrigin)) {
                              z.splice(R, 1);
                              break t;
                            }
                        }
                        p = y.createElement(h), st(p, h, d), y.head.appendChild(
                          p
                        );
                        break;
                      case "meta":
                        if (z = Ug(
                          "meta",
                          "content",
                          y
                        ).get(h + (d.content || ""))) {
                          for (R = 0; R < z.length; R++)
                            if (p = z[R], Mt(
                              d.content,
                              "content"
                            ), p.getAttribute("content") === (d.content == null ? null : "" + d.content) && p.getAttribute("name") === (d.name == null ? null : d.name) && p.getAttribute("property") === (d.property == null ? null : d.property) && p.getAttribute("http-equiv") === (d.httpEquiv == null ? null : d.httpEquiv) && p.getAttribute("charset") === (d.charSet == null ? null : d.charSet)) {
                              z.splice(R, 1);
                              break t;
                            }
                        }
                        p = y.createElement(h), st(p, h, d), y.head.appendChild(
                          p
                        );
                        break;
                      default:
                        throw Error(
                          'getNodesForType encountered a type it did not expect: "' + h + '". This is a bug in React.'
                        );
                    }
                    p[Pl] = e, ge(p), h = p;
                  }
                  e.stateNode = h;
                } else
                  pp(
                    y,
                    e.type,
                    e.stateNode
                  );
              else
                e.stateNode = Mh(
                  y,
                  h,
                  e.memoizedProps
                );
            else
              p !== h ? (p === null ? d.stateNode !== null && (d = d.stateNode, d.parentNode.removeChild(d)) : p.count--, h === null ? pp(
                y,
                e.type,
                e.stateNode
              ) : Mh(
                y,
                h,
                e.memoizedProps
              )) : h === null && e.stateNode !== null && fh(
                e,
                e.memoizedProps,
                d.memoizedProps
              );
          }
          break;
        case 27:
          Kl(t, e), Xa(e), h & 512 && (ql || d === null || $n(d, d.return)), d !== null && h & 4 && fh(
            e,
            e.memoizedProps,
            d.memoizedProps
          );
          break;
        case 5:
          if (Kl(t, e), Xa(e), h & 512 && (ql || d === null || $n(d, d.return)), e.flags & 32) {
            y = e.stateNode;
            try {
              re(
                e,
                Sg,
                y
              );
            } catch (fe) {
              Et(e, e.return, fe);
            }
          }
          h & 4 && e.stateNode != null && (y = e.memoizedProps, fh(
            e,
            y,
            d !== null ? d.memoizedProps : y
          )), h & 1024 && (Wb = !0, e.type !== "form" && console.error(
            "Unexpected host component type. Expected a form. This is a bug in React."
          ));
          break;
        case 6:
          if (Kl(t, e), Xa(e), h & 4) {
            if (e.stateNode === null)
              throw Error(
                "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
              );
            h = e.memoizedProps, d = d !== null ? d.memoizedProps : h, y = e.stateNode;
            try {
              re(
                e,
                nb,
                y,
                d,
                h
              );
            } catch (fe) {
              Et(e, e.return, fe);
            }
          }
          break;
        case 3:
          if (y = Qn(), Bv = null, p = ji, ji = Os(t.containerInfo), Kl(t, e), ji = p, Xa(e), h & 4 && d !== null && d.memoizedState.isDehydrated)
            try {
              re(
                e,
                Rh,
                t.containerInfo
              );
            } catch (fe) {
              Et(e, e.return, fe);
            }
          Wb && (Wb = !1, ns(e)), t.effectDuration += xa(
            y
          );
          break;
        case 4:
          h = ji, ji = Os(
            e.stateNode.containerInfo
          ), Kl(t, e), Xa(e), ji = h;
          break;
        case 12:
          h = Qn(), Kl(t, e), Xa(e), e.stateNode.effectDuration += Ii(h);
          break;
        case 31:
          Kl(t, e), Xa(e), h & 4 && (h = e.updateQueue, h !== null && (e.updateQueue = null, as(e, h)));
          break;
        case 13:
          Kl(t, e), Xa(e), e.child.flags & 8192 && e.memoizedState !== null != (d !== null && d.memoizedState !== null) && (Ev = dl()), h & 4 && (h = e.updateQueue, h !== null && (e.updateQueue = null, as(e, h)));
          break;
        case 22:
          y = e.memoizedState !== null;
          var S = d !== null && d.memoizedState !== null, Y = Co, ne = ql;
          if (Co = Y || y, ql = ne || S, Kl(t, e), ql = ne, Co = Y, S && !y && !Y && !ne && (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && Ad(
            e,
            _e,
            Ce
          ), Xa(e), h & 8192)
            e: for (t = e.stateNode, t._visibility = y ? t._visibility & ~Vp : t._visibility | Vp, !y || d === null || S || Co || ql || (oc(e), (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && hu(
              e,
              _e,
              Ce,
              "Disconnect"
            )), d = null, t = e; ; ) {
              if (t.tag === 5 || t.tag === 26) {
                if (d === null) {
                  S = d = t;
                  try {
                    p = S.stateNode, y ? re(
                      S,
                      Og,
                      p
                    ) : re(
                      S,
                      Dg,
                      S.stateNode,
                      S.memoizedProps
                    );
                  } catch (fe) {
                    Et(S, S.return, fe);
                  }
                }
              } else if (t.tag === 6) {
                if (d === null) {
                  S = t;
                  try {
                    z = S.stateNode, y ? re(
                      S,
                      _g,
                      z
                    ) : re(
                      S,
                      Ah,
                      z,
                      S.memoizedProps
                    );
                  } catch (fe) {
                    Et(S, S.return, fe);
                  }
                }
              } else if (t.tag === 18) {
                if (d === null) {
                  S = t;
                  try {
                    R = S.stateNode, y ? re(
                      S,
                      Ag,
                      R
                    ) : re(
                      S,
                      zg,
                      S.stateNode
                    );
                  } catch (fe) {
                    Et(S, S.return, fe);
                  }
                }
              } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                t.child.return = t, t = t.child;
                continue;
              }
              if (t === e) break e;
              for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                  break e;
                d === t && (d = null), t = t.return;
              }
              d === t && (d = null), t.sibling.return = t.return, t = t.sibling;
            }
          h & 4 && (h = e.updateQueue, h !== null && (d = h.retryQueue, d !== null && (h.retryQueue = null, as(e, d))));
          break;
        case 19:
          Kl(t, e), Xa(e), h & 4 && (h = e.updateQueue, h !== null && (e.updateQueue = null, as(e, h)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Kl(t, e), Xa(e);
      }
      (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && ((gl || 0.05 < hl) && mu(
        e,
        _e,
        Ce,
        hl,
        nl
      ), e.alternate === null && e.return !== null && e.return.alternate !== null && 0.05 < Ce - _e && (og(
        e.return.alternate,
        e.return
      ) || hu(
        e,
        _e,
        Ce,
        "Mount"
      ))), ga(a), ln(i), nl = o, gl = f;
    }
    function Xa(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          re(e, cg, e);
        } catch (a) {
          Et(e, e.return, a);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function ns(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          ns(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
        }
    }
    function _n(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          yl(e, t.alternate, t), t = t.sibling;
    }
    function Vy(e) {
      var t = Ul(), a = tn(), i = Tn(), o = aa();
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Pc(
            e,
            e.return,
            au
          ), oc(e);
          break;
        case 1:
          $n(e, e.return);
          var f = e.stateNode;
          typeof f.componentWillUnmount == "function" && xy(
            e,
            e.return,
            f
          ), oc(e);
          break;
        case 27:
          re(
            e,
            As,
            e.stateNode
          );
        case 26:
        case 5:
          $n(e, e.return), oc(e);
          break;
        case 22:
          e.memoizedState === null && oc(e);
          break;
        case 30:
          oc(e);
          break;
        default:
          oc(e);
      }
      (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        e,
        _e,
        Ce,
        hl,
        nl
      ), ga(t), ln(a), nl = i, gl = o;
    }
    function oc(e) {
      for (e = e.child; e !== null; )
        Vy(e), e = e.sibling;
    }
    function Zy(e, t, a, i) {
      var o = Ul(), f = tn(), d = Tn(), h = aa(), y = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          zn(
            e,
            a,
            i
          ), Cy(a, au);
          break;
        case 1:
          if (zn(
            e,
            a,
            i
          ), t = a.stateNode, typeof t.componentDidMount == "function" && re(
            a,
            qb,
            a,
            t
          ), t = a.updateQueue, t !== null) {
            e = a.stateNode;
            try {
              re(
                a,
                Hr,
                t,
                e
              );
            } catch (p) {
              Et(a, a.return, p);
            }
          }
          i && y & 64 && rf(a), to(a, a.return);
          break;
        case 27:
          Yy(a);
        case 26:
        case 5:
          zn(
            e,
            a,
            i
          ), i && t === null && y & 4 && By(a), to(a, a.return);
          break;
        case 12:
          if (i && y & 4) {
            y = Qn(), zn(
              e,
              a,
              i
            ), i = a.stateNode, i.effectDuration += Ii(y);
            try {
              re(
                a,
                jy,
                a,
                t,
                qf,
                i.effectDuration
              );
            } catch (p) {
              Et(a, a.return, p);
            }
          } else
            zn(
              e,
              a,
              i
            );
          break;
        case 31:
          zn(
            e,
            a,
            i
          ), i && y & 4 && Xy(e, a);
          break;
        case 13:
          zn(
            e,
            a,
            i
          ), i && y & 4 && Qy(e, a);
          break;
        case 22:
          a.memoizedState === null && zn(
            e,
            a,
            i
          ), to(a, a.return);
          break;
        case 30:
          break;
        default:
          zn(
            e,
            a,
            i
          );
      }
      (a.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        a,
        _e,
        Ce,
        hl,
        nl
      ), ga(o), ln(f), nl = d, gl = h;
    }
    function zn(e, t, a) {
      for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; )
        Zy(
          e,
          t.alternate,
          t,
          a
        ), t = t.sibling;
    }
    function us(e, t) {
      var a = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && wc(e), a != null && _r(a));
    }
    function is(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (wc(t), e != null && _r(e));
    }
    function Dn(e, t, a, i, o) {
      if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child))
        for (t = t.child; t !== null; ) {
          var f = t.sibling;
          sh(
            e,
            t,
            a,
            i,
            f !== null ? f.actualStartTime : o
          ), t = f;
        }
    }
    function sh(e, t, a, i, o) {
      var f = Ul(), d = tn(), h = Tn(), y = aa(), p = xf, z = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (t.mode & $e) !== He && 0 < t.actualStartTime && (t.flags & 1) !== 0 && Od(
            t,
            t.actualStartTime,
            o,
            ea,
            a
          ), Dn(
            e,
            t,
            a,
            i,
            o
          ), z & 2048 && Uy(t, pn | li);
          break;
        case 1:
          (t.mode & $e) !== He && 0 < t.actualStartTime && ((t.flags & 128) !== 0 ? _d(
            t,
            t.actualStartTime,
            o,
            []
          ) : (t.flags & 1) !== 0 && Od(
            t,
            t.actualStartTime,
            o,
            ea,
            a
          )), Dn(
            e,
            t,
            a,
            i,
            o
          );
          break;
        case 3:
          var R = Qn(), S = ea;
          ea = t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) === 0, Dn(
            e,
            t,
            a,
            i,
            o
          ), ea = S, z & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), i = t.memoizedState.cache, i !== a && (wc(i), a != null && _r(a))), e.passiveEffectDuration += xa(
            R
          );
          break;
        case 12:
          if (z & 2048) {
            z = Qn(), Dn(
              e,
              t,
              a,
              i,
              o
            ), e = t.stateNode, e.passiveEffectDuration += Ii(z);
            try {
              re(
                t,
                lo,
                t,
                t.alternate,
                qf,
                e.passiveEffectDuration
              );
            } catch (Y) {
              Et(t, t.return, Y);
            }
          } else
            Dn(
              e,
              t,
              a,
              i,
              o
            );
          break;
        case 31:
          z = ea, R = t.alternate !== null ? t.alternate.memoizedState : null, S = t.memoizedState, R !== null && S === null ? (S = t.deletions, S !== null && 0 < S.length && S[0].tag === 18 ? (ea = !1, R = R.hydrationErrors, R !== null && _d(
            t,
            t.actualStartTime,
            o,
            R
          )) : ea = !0) : ea = !1, Dn(
            e,
            t,
            a,
            i,
            o
          ), ea = z;
          break;
        case 13:
          z = ea, R = t.alternate !== null ? t.alternate.memoizedState : null, S = t.memoizedState, R === null || R.dehydrated === null || S !== null && S.dehydrated !== null ? ea = !1 : (S = t.deletions, S !== null && 0 < S.length && S[0].tag === 18 ? (ea = !1, R = R.hydrationErrors, R !== null && _d(
            t,
            t.actualStartTime,
            o,
            R
          )) : ea = !0), Dn(
            e,
            t,
            a,
            i,
            o
          ), ea = z;
          break;
        case 23:
          break;
        case 22:
          S = t.stateNode, R = t.alternate, t.memoizedState !== null ? S._visibility & So ? Dn(
            e,
            t,
            a,
            i,
            o
          ) : hf(
            e,
            t,
            a,
            i,
            o
          ) : S._visibility & So ? Dn(
            e,
            t,
            a,
            i,
            o
          ) : (S._visibility |= So, Ai(
            e,
            t,
            a,
            i,
            (t.subtreeFlags & 10256) !== 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child),
            o
          ), (t.mode & $e) === He || ea || (e = t.actualStartTime, 0 <= e && 0.05 < o - e && Ad(t, e, o), 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && Ad(
            t,
            _e,
            Ce
          ))), z & 2048 && us(
            R,
            t
          );
          break;
        case 24:
          Dn(
            e,
            t,
            a,
            i,
            o
          ), z & 2048 && is(t.alternate, t);
          break;
        default:
          Dn(
            e,
            t,
            a,
            i,
            o
          );
      }
      (t.mode & $e) !== He && ((e = !ea && t.alternate === null && t.return !== null && t.return.alternate !== null) && (a = t.actualStartTime, 0 <= a && 0.05 < o - a && hu(
        t,
        a,
        o,
        "Mount"
      )), 0 <= _e && 0 <= Ce && ((gl || 0.05 < hl) && mu(
        t,
        _e,
        Ce,
        hl,
        nl
      ), e && 0.05 < Ce - _e && hu(
        t,
        _e,
        Ce,
        "Mount"
      ))), ga(f), ln(d), nl = h, gl = y, xf = p;
    }
    function Ai(e, t, a, i, o, f) {
      for (o = o && ((t.subtreeFlags & 10256) !== 0 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)), t = t.child; t !== null; ) {
        var d = t.sibling;
        dh(
          e,
          t,
          a,
          i,
          o,
          d !== null ? d.actualStartTime : f
        ), t = d;
      }
    }
    function dh(e, t, a, i, o, f) {
      var d = Ul(), h = tn(), y = Tn(), p = aa(), z = xf;
      o && (t.mode & $e) !== He && 0 < t.actualStartTime && (t.flags & 1) !== 0 && Od(
        t,
        t.actualStartTime,
        f,
        ea,
        a
      );
      var R = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          Ai(
            e,
            t,
            a,
            i,
            o,
            f
          ), Uy(t, pn);
          break;
        case 23:
          break;
        case 22:
          var S = t.stateNode;
          t.memoizedState !== null ? S._visibility & So ? Ai(
            e,
            t,
            a,
            i,
            o,
            f
          ) : hf(
            e,
            t,
            a,
            i,
            f
          ) : (S._visibility |= So, Ai(
            e,
            t,
            a,
            i,
            o,
            f
          )), o && R & 2048 && us(
            t.alternate,
            t
          );
          break;
        case 24:
          Ai(
            e,
            t,
            a,
            i,
            o,
            f
          ), o && R & 2048 && is(t.alternate, t);
          break;
        default:
          Ai(
            e,
            t,
            a,
            i,
            o,
            f
          );
      }
      (t.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        t,
        _e,
        Ce,
        hl,
        nl
      ), ga(d), ln(h), nl = y, gl = p, xf = z;
    }
    function hf(e, t, a, i, o) {
      if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child))
        for (var f = t.child; f !== null; ) {
          t = f.sibling;
          var d = e, h = a, y = i, p = t !== null ? t.actualStartTime : o, z = xf;
          (f.mode & $e) !== He && 0 < f.actualStartTime && (f.flags & 1) !== 0 && Od(
            f,
            f.actualStartTime,
            p,
            ea,
            h
          );
          var R = f.flags;
          switch (f.tag) {
            case 22:
              hf(
                d,
                f,
                h,
                y,
                p
              ), R & 2048 && us(f.alternate, f);
              break;
            case 24:
              hf(
                d,
                f,
                h,
                y,
                p
              ), R & 2048 && is(f.alternate, f);
              break;
            default:
              hf(
                d,
                f,
                h,
                y,
                p
              );
          }
          xf = z, f = t;
        }
    }
    function fc(e, t, a) {
      if (e.subtreeFlags & r0)
        for (e = e.child; e !== null; )
          Jy(
            e,
            t,
            a
          ), e = e.sibling;
    }
    function Jy(e, t, a) {
      switch (e.tag) {
        case 26:
          fc(
            e,
            t,
            a
          ), e.flags & r0 && e.memoizedState !== null && Hh(
            a,
            ji,
            e.memoizedState,
            e.memoizedProps
          );
          break;
        case 5:
          fc(
            e,
            t,
            a
          );
          break;
        case 3:
        case 4:
          var i = ji;
          ji = Os(
            e.stateNode.containerInfo
          ), fc(
            e,
            t,
            a
          ), ji = i;
          break;
        case 22:
          e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = r0, r0 = 16777216, fc(
            e,
            t,
            a
          ), r0 = i) : fc(
            e,
            t,
            a
          ));
          break;
        default:
          fc(
            e,
            t,
            a
          );
      }
    }
    function ju(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do
          t = e.sibling, e.sibling = null, e = t;
        while (e !== null);
      }
    }
    function ao(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var i = t[a], o = Ul();
            ha = i, hh(
              i,
              e
            ), (i.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && hu(
              i,
              _e,
              Ce,
              "Unmount"
            ), ga(o);
          }
        ju(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; )
          fg(e), e = e.sibling;
    }
    function fg(e) {
      var t = Ul(), a = tn(), i = Tn(), o = aa();
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          ao(e), e.flags & 2048 && oh(
            e,
            e.return,
            pn | li
          );
          break;
        case 3:
          var f = Qn();
          ao(e), e.stateNode.passiveEffectDuration += xa(f);
          break;
        case 12:
          f = Qn(), ao(e), e.stateNode.passiveEffectDuration += Ii(f);
          break;
        case 22:
          f = e.stateNode, e.memoizedState !== null && f._visibility & So && (e.return === null || e.return.tag !== 13) ? (f._visibility &= ~So, cs(e), (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && hu(
            e,
            _e,
            Ce,
            "Disconnect"
          )) : ao(e);
          break;
        default:
          ao(e);
      }
      (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        e,
        _e,
        Ce,
        hl,
        nl
      ), ga(t), ln(a), gl = o, nl = i;
    }
    function cs(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var a = 0; a < t.length; a++) {
            var i = t[a], o = Ul();
            ha = i, hh(
              i,
              e
            ), (i.mode & $e) !== He && 0 <= _e && 0 <= Ce && 0.05 < Ce - _e && hu(
              i,
              _e,
              Ce,
              "Unmount"
            ), ga(o);
          }
        ju(e);
      }
      for (e = e.child; e !== null; )
        Bu(e), e = e.sibling;
    }
    function Bu(e) {
      var t = Ul(), a = tn(), i = Tn(), o = aa();
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          oh(
            e,
            e.return,
            pn
          ), cs(e);
          break;
        case 22:
          var f = e.stateNode;
          f._visibility & So && (f._visibility &= ~So, cs(e));
          break;
        default:
          cs(e);
      }
      (e.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
        e,
        _e,
        Ce,
        hl,
        nl
      ), ga(t), ln(a), gl = o, nl = i;
    }
    function hh(e, t) {
      for (; ha !== null; ) {
        var a = ha, i = a, o = t, f = Ul(), d = tn(), h = Tn(), y = aa();
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            oh(
              i,
              o,
              pn
            );
            break;
          case 23:
          case 22:
            i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool, o != null && wc(o));
            break;
          case 24:
            _r(i.memoizedState.cache);
        }
        if ((i.mode & $e) !== He && 0 <= _e && 0 <= Ce && (gl || 0.05 < hl) && mu(
          i,
          _e,
          Ce,
          hl,
          nl
        ), ga(f), ln(d), gl = y, nl = h, i = a.child, i !== null) i.return = a, ha = i;
        else
          e: for (a = e; ha !== null; ) {
            if (i = ha, f = i.sibling, d = i.return, Hl(i), i === a) {
              ha = null;
              break e;
            }
            if (f !== null) {
              f.return = d, ha = f;
              break e;
            }
            ha = d;
          }
      }
    }
    function rg() {
      lA.forEach(function(e) {
        return e();
      });
    }
    function os() {
      var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
      return e || X.actQueue === null || console.error(
        "The current testing environment is not configured to support act(...)"
      ), e;
    }
    function $l(e) {
      if ((vt & ta) !== ma && We !== 0)
        return We & -We;
      var t = X.T;
      return t !== null ? (t._updatedFibers || (t._updatedFibers = /* @__PURE__ */ new Set()), t._updatedFibers.add(e), pt()) : Qi();
    }
    function Lt() {
      if (Gn === 0)
        if ((We & 536870912) === 0 || ft) {
          var e = Cf;
          Cf <<= 1, (Cf & 3932160) === 0 && (Cf = 262144), Gn = e;
        } else Gn = 536870912;
      return e = lu.current, e !== null && (e.flags |= 32), Gn;
    }
    function al(e, t, a) {
      if (Dm && console.error("useInsertionEffect must not schedule updates."), c1 && (_v = !0), (e === Zt && (Yt === ed || Yt === td) || e.cancelPendingCommit !== null) && (Ea(e, 0), Sa(
        e,
        We,
        Gn,
        !1
      )), Xi(e, a), (vt & ta) !== ma && e === Zt) {
        if (Nn)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              e = tt && de(tt) || "Unknown", oE.has(e) || (oE.add(e), t = de(t) || "Unknown", console.error(
                "Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render",
                t,
                e,
                e
              ));
              break;
            case 1:
              cE || (console.error(
                "Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."
              ), cE = !0);
          }
      } else
        jn && Da(e, t, a), hs(t), e === Zt && ((vt & ta) === ma && (Zf |= a), ml === Qf && Sa(
          e,
          We,
          Gn,
          !1
        )), Aa(e);
    }
    function sg(e, t, a) {
      if ((vt & (ta | nu)) !== ma)
        throw Error("Should not already be working.");
      if (We !== 0 && tt !== null) {
        var i = tt, o = dl();
        switch (eS) {
          case h0:
          case ed:
            var f = Wp;
            It && ((i = i._debugTask) ? i.run(
              console.timeStamp.bind(
                console,
                "Suspended",
                f,
                o,
                $u,
                void 0,
                "primary-light"
              )
            ) : console.timeStamp(
              "Suspended",
              f,
              o,
              $u,
              void 0,
              "primary-light"
            ));
            break;
          case td:
            f = Wp, It && ((i = i._debugTask) ? i.run(
              console.timeStamp.bind(
                console,
                "Action",
                f,
                o,
                $u,
                void 0,
                "primary-light"
              )
            ) : console.timeStamp(
              "Action",
              f,
              o,
              $u,
              void 0,
              "primary-light"
            ));
            break;
          default:
            It && (i = o - Wp, 3 > i || console.timeStamp(
              "Blocked",
              Wp,
              o,
              $u,
              void 0,
              5 > i ? "primary-light" : 10 > i ? "primary" : 100 > i ? "primary-dark" : "error"
            ));
        }
      }
      f = (a = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Gi(e, t)) ? El(e, t) : gh(e, t, !0);
      var d = a;
      do {
        if (f === Uo) {
          _m && !a && Sa(e, t, 0, !1), t = Yt, Wp = Nl(), eS = t;
          break;
        } else {
          if (i = dl(), o = e.current.alternate, d && !fs(o)) {
            Pa(t), o = da, f = i, !It || f <= o || (Tl ? Tl.run(
              console.timeStamp.bind(
                console,
                "Teared Render",
                o,
                f,
                mt,
                dt,
                "error"
              )
            ) : console.timeStamp(
              "Teared Render",
              o,
              f,
              mt,
              dt,
              "error"
            )), kn(t, i), f = gh(e, t, !1), d = !1;
            continue;
          }
          if (f === Ps) {
            if (d = t, e.errorRecoveryDisabledLanes & d)
              var h = 0;
            else
              h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
            if (h !== 0) {
              Pa(t), km(
                da,
                i,
                t,
                Tl
              ), kn(t, i), t = h;
              e: {
                i = e, f = d, d = y0;
                var y = i.current.memoizedState.isDehydrated;
                if (y && (Ea(i, h).flags |= 256), h = gh(
                  i,
                  h,
                  !1
                ), h !== Ps) {
                  if (Pb && !y) {
                    i.errorRecoveryDisabledLanes |= f, Zf |= f, f = Qf;
                    break e;
                  }
                  i = gn, gn = d, i !== null && (gn === null ? gn = i : gn.push.apply(
                    gn,
                    i
                  ));
                }
                f = h;
              }
              if (d = !1, f !== Ps) continue;
              i = dl();
            }
          }
          if (f === d0) {
            Pa(t), km(
              da,
              i,
              t,
              Tl
            ), kn(t, i), Ea(e, 0), Sa(e, t, 0, !0);
            break;
          }
          e: {
            switch (a = e, f) {
              case Uo:
              case d0:
                throw Error("Root did not complete. This is a bug in React.");
              case Qf:
                if ((t & 4194048) !== t) break;
              case gv:
                Pa(t), Z0(
                  da,
                  i,
                  t,
                  Tl
                ), kn(t, i), o = t, (o & 127) !== 0 ? lv = i : (o & 4194048) !== 0 && (av = i), Sa(
                  a,
                  t,
                  Gn,
                  !Lf
                );
                break e;
              case Ps:
                gn = null;
                break;
              case pv:
              case $S:
                break;
              default:
                throw Error("Unknown root exit status.");
            }
            if (X.actQueue !== null)
              oa(
                a,
                o,
                t,
                gn,
                p0,
                Sv,
                Gn,
                Zf,
                ld,
                f,
                null,
                null,
                da,
                i
              );
            else {
              if ((t & 62914560) === t && (d = Ev + FS - dl(), 10 < d)) {
                if (Sa(
                  a,
                  t,
                  Gn,
                  !Lf
                ), Al(a, 0, !0) !== 0) break e;
                Bi = t, a.timeoutHandle = pE(
                  Ky.bind(
                    null,
                    a,
                    o,
                    gn,
                    p0,
                    Sv,
                    t,
                    Gn,
                    Zf,
                    ld,
                    Lf,
                    f,
                    "Throttled",
                    da,
                    i
                  ),
                  d
                );
                break e;
              }
              Ky(
                a,
                o,
                gn,
                p0,
                Sv,
                t,
                Gn,
                Zf,
                ld,
                Lf,
                f,
                null,
                da,
                i
              );
            }
          }
        }
        break;
      } while (!0);
      Aa(e);
    }
    function Ky(e, t, a, i, o, f, d, h, y, p, z, R, S, Y) {
      e.timeoutHandle = cd;
      var ne = t.subtreeFlags, fe = null;
      if ((ne & 8192 || (ne & 16785408) === 16785408) && (fe = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ql
      }, Jy(t, f, fe), ne = (f & 62914560) === f ? Ev - dl() : (f & 4194048) === f ? WS - dl() : 0, ne = gp(fe, ne), ne !== null)) {
        Bi = f, e.cancelPendingCommit = ne(
          oa.bind(
            null,
            e,
            t,
            f,
            a,
            i,
            o,
            d,
            h,
            y,
            z,
            fe,
            fe.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < fe.count ? 0 < fe.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : fe.imgCount === 1 ? "Suspended on an Image" : 0 < fe.imgCount ? "Suspended on Images" : null,
            S,
            Y
          )
        ), Sa(
          e,
          f,
          d,
          !p
        );
        return;
      }
      oa(
        e,
        t,
        f,
        a,
        i,
        o,
        d,
        h,
        y,
        z,
        fe,
        R,
        S,
        Y
      );
    }
    function fs(e) {
      for (var t = e; ; ) {
        var a = t.tag;
        if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
          for (var i = 0; i < a.length; i++) {
            var o = a[i], f = o.getSnapshot;
            o = o.value;
            try {
              if (!hn(f(), o)) return !1;
            } catch {
              return !1;
            }
          }
        if (a = t.child, t.subtreeFlags & 16384 && a !== null)
          a.return = t, t = a;
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      }
      return !0;
    }
    function Sa(e, t, a, i) {
      t &= ~e1, t &= ~Zf, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
      for (var o = t; 0 < o; ) {
        var f = 31 - Fl(o), d = 1 << f;
        i[f] = -1, o &= ~d;
      }
      a !== 0 && nr(e, a, t);
    }
    function no() {
      return (vt & (ta | nu)) === ma ? (yf(0), !1) : !0;
    }
    function mh() {
      if (tt !== null) {
        if (Yt === Yn)
          var e = tt.return;
        else
          e = tt, ki(), tc(e), pm = null, u0 = 0, e = tt;
        for (; e !== null; )
          ug(e.alternate, e), e = e.return;
        tt = null;
      }
    }
    function kn(e, t) {
      (e & 127) !== 0 && (Vs = t), (e & 4194048) !== 0 && (_o = t), (e & 62914560) !== 0 && (I1 = t), (e & 2080374784) !== 0 && (P1 = t);
    }
    function Ea(e, t) {
      It && (console.timeStamp(
        "Blocking Track",
        3e-3,
        3e-3,
        "Blocking",
        dt,
        "primary-light"
      ), console.timeStamp(
        "Transition Track",
        3e-3,
        3e-3,
        "Transition",
        dt,
        "primary-light"
      ), console.timeStamp(
        "Suspense Track",
        3e-3,
        3e-3,
        "Suspense",
        dt,
        "primary-light"
      ), console.timeStamp(
        "Idle Track",
        3e-3,
        3e-3,
        "Idle",
        dt,
        "primary-light"
      ));
      var a = da;
      if (da = Nl(), We !== 0 && 0 < a) {
        if (Pa(We), ml === pv || ml === Qf)
          Z0(
            a,
            da,
            t,
            Tl
          );
        else {
          var i = da, o = Tl;
          if (It && !(i <= a)) {
            var f = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", d = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
            o ? o.run(
              console.timeStamp.bind(
                console,
                d,
                a,
                i,
                mt,
                dt,
                f
              )
            ) : console.timeStamp(
              d,
              a,
              i,
              mt,
              dt,
              f
            );
          }
        }
        kn(We, da);
      }
      if (a = Tl, Tl = null, (t & 127) !== 0) {
        Tl = Kp, o = 0 <= Sc && Sc < Vs ? Vs : Sc, i = 0 <= Zs && Zs < Vs ? Vs : Zs, f = 0 <= i ? i : 0 <= o ? o : da, 0 <= lv ? (Pa(2), J0(
          lv,
          f,
          t,
          a
        )) : nv & 127, a = o;
        var h = i, y = $p, p = 0 < hm, z = Yf === Jp, R = Yf === tv;
        if (o = da, i = Kp, f = Hb, d = xb, It) {
          if (mt = "Blocking", 0 < a ? a > o && (a = o) : a = o, 0 < h ? h > a && (h = a) : h = a, y !== null && a > h) {
            var S = p ? "secondary-light" : "warning";
            i ? i.run(
              console.timeStamp.bind(
                console,
                p ? "Consecutive" : "Event: " + y,
                h,
                a,
                mt,
                dt,
                S
              )
            ) : console.timeStamp(
              p ? "Consecutive" : "Event: " + y,
              h,
              a,
              mt,
              dt,
              S
            );
          }
          o > a && (h = z ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", z = R ? "Promise Resolved" : z ? "Cascading Update" : 5 < o - a ? "Update Blocked" : "Update", R = [], d != null && R.push(["Component name", d]), f != null && R.push(["Method name", f]), a = {
            start: a,
            end: o,
            detail: {
              devtools: {
                properties: R,
                track: mt,
                trackGroup: dt,
                color: h
              }
            }
          }, i ? i.run(
            performance.measure.bind(
              performance,
              z,
              a
            )
          ) : performance.measure(z, a));
        }
        Sc = -1.1, Yf = 0, xb = Hb = null, lv = -1.1, hm = Zs, Zs = -1.1, Vs = Nl();
      }
      if ((t & 4194048) !== 0 && (Tl = kp, o = 0 <= zo && zo < _o ? _o : zo, a = 0 <= ei && ei < _o ? _o : ei, i = 0 <= Gf && Gf < _o ? _o : Gf, f = 0 <= i ? i : 0 <= a ? a : da, 0 <= av ? (Pa(256), J0(
        av,
        f,
        t,
        Tl
      )) : nv & 4194048, R = i, h = Js, y = 0 < wf, p = Nb === tv, f = da, i = kp, d = W1, z = F1, It && (mt = "Transition", 0 < a ? a > f && (a = f) : a = f, 0 < o ? o > a && (o = a) : o = a, 0 < R ? R > o && (R = o) : R = o, o > R && h !== null && (S = y ? "secondary-light" : "warning", i ? i.run(
        console.timeStamp.bind(
          console,
          y ? "Consecutive" : "Event: " + h,
          R,
          o,
          mt,
          dt,
          S
        )
      ) : console.timeStamp(
        y ? "Consecutive" : "Event: " + h,
        R,
        o,
        mt,
        dt,
        S
      )), a > o && (i ? i.run(
        console.timeStamp.bind(
          console,
          "Action",
          o,
          a,
          mt,
          dt,
          "primary-dark"
        )
      ) : console.timeStamp(
        "Action",
        o,
        a,
        mt,
        dt,
        "primary-dark"
      )), f > a && (o = p ? "Promise Resolved" : 5 < f - a ? "Update Blocked" : "Update", R = [], z != null && R.push(["Component name", z]), d != null && R.push(["Method name", d]), a = {
        start: a,
        end: f,
        detail: {
          devtools: {
            properties: R,
            track: mt,
            trackGroup: dt,
            color: "primary-light"
          }
        }
      }, i ? i.run(
        performance.measure.bind(
          performance,
          o,
          a
        )
      ) : performance.measure(o, a))), ei = zo = -1.1, Nb = 0, av = -1.1, wf = Gf, Gf = -1.1, _o = Nl()), (t & 62914560) !== 0 && (nv & 62914560) !== 0 && (Pa(4194304), Wm(I1, da)), (t & 2080374784) !== 0 && (nv & 2080374784) !== 0 && (Pa(268435456), Wm(P1, da)), a = e.timeoutHandle, a !== cd && (e.timeoutHandle = cd, yA(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), Bi = 0, mh(), Zt = e, tt = a = yu(
        e.current,
        null
      ), We = t, Yt = Yn, uu = null, Lf = !1, _m = Gi(e, t), Pb = !1, ml = Uo, ld = Gn = e1 = Zf = Vf = 0, gn = y0 = null, Sv = !1, (t & 8) !== 0 && (t |= t & 32), i = e.entangledLanes, i !== 0)
        for (e = e.entanglements, i &= t; 0 < i; )
          o = 31 - Fl(i), f = 1 << o, t |= e[o], i &= ~f;
      return Tc = t, Zo(), e = V1(), 1e3 < e - L1 && (X.recentlyCreatedOwnerStacks = 0, L1 = e), xi.discardPendingWarnings(), a;
    }
    function $y(e, t) {
      qe = null, X.H = f0, X.getCurrentStack = null, Nn = !1, rn = null, t === ym || t === ov ? (t = Mr(), Yt = h0) : t === Yb ? (t = Mr(), Yt = kS) : Yt = t === $b ? Ib : t !== null && typeof t == "object" && typeof t.then == "function" ? m0 : vv, uu = t;
      var a = tt;
      a === null ? (ml = d0, kr(
        e,
        ya(t, e.current)
      )) : a.mode & $e && Ko(a);
    }
    function yh() {
      var e = lu.current;
      return e === null ? !0 : (We & 4194048) === We ? ti === null : (We & 62914560) === We || (We & 536870912) !== 0 ? e === ti : !1;
    }
    function ky() {
      var e = X.H;
      return X.H = f0, e === null ? f0 : e;
    }
    function ph() {
      var e = X.A;
      return X.A = tA, e;
    }
    function mf(e) {
      Tl === null && (Tl = e._debugTask == null ? null : e._debugTask);
    }
    function uo() {
      ml = Qf, Lf || (We & 4194048) !== We && lu.current !== null || (_m = !0), (Vf & 134217727) === 0 && (Zf & 134217727) === 0 || Zt === null || Sa(
        Zt,
        We,
        Gn,
        !1
      );
    }
    function gh(e, t, a) {
      var i = vt;
      vt |= ta;
      var o = ky(), f = ph();
      if (Zt !== e || We !== t) {
        if (jn) {
          var d = e.memoizedUpdaters;
          0 < d.size && (wu(e, We), d.clear()), Cl(e, t);
        }
        p0 = null, Ea(e, t);
      }
      t = !1, d = ml;
      e: do
        try {
          if (Yt !== Yn && tt !== null) {
            var h = tt, y = uu;
            switch (Yt) {
              case Ib:
                mh(), d = gv;
                break e;
              case h0:
              case ed:
              case td:
              case m0:
                lu.current === null && (t = !0);
                var p = Yt;
                if (Yt = Yn, uu = null, io(e, h, y, p), a && _m) {
                  d = Uo;
                  break e;
                }
                break;
              default:
                p = Yt, Yt = Yn, uu = null, io(e, h, y, p);
            }
          }
          qu(), d = ml;
          break;
        } catch (z) {
          $y(e, z);
        }
      while (!0);
      return t && e.shellSuspendCounter++, ki(), vt = i, X.H = o, X.A = f, tt === null && (Zt = null, We = 0, Zo()), d;
    }
    function qu() {
      for (; tt !== null; ) Fy(tt);
    }
    function El(e, t) {
      var a = vt;
      vt |= ta;
      var i = ky(), o = ph();
      if (Zt !== e || We !== t) {
        if (jn) {
          var f = e.memoizedUpdaters;
          0 < f.size && (wu(e, We), f.clear()), Cl(e, t);
        }
        p0 = null, Tv = dl() + IS, Ea(e, t);
      } else
        _m = Gi(
          e,
          t
        );
      e: do
        try {
          if (Yt !== Yn && tt !== null)
            t: switch (t = tt, f = uu, Yt) {
              case vv:
                Yt = Yn, uu = null, io(
                  e,
                  t,
                  f,
                  vv
                );
                break;
              case ed:
              case td:
                if (nn(f)) {
                  Yt = Yn, uu = null, _l(t);
                  break;
                }
                t = function() {
                  Yt !== ed && Yt !== td || Zt !== e || (Yt = bv), Aa(e);
                }, f.then(t, t);
                break e;
              case h0:
                Yt = bv;
                break e;
              case kS:
                Yt = Fb;
                break e;
              case bv:
                nn(f) ? (Yt = Yn, uu = null, _l(t)) : (Yt = Yn, uu = null, io(
                  e,
                  t,
                  f,
                  bv
                ));
                break;
              case Fb:
                var d = null;
                switch (tt.tag) {
                  case 26:
                    d = tt.memoizedState;
                  case 5:
                  case 27:
                    var h = tt;
                    if (d ? Uh(d) : h.stateNode.complete) {
                      Yt = Yn, uu = null;
                      var y = h.sibling;
                      if (y !== null) tt = y;
                      else {
                        var p = h.return;
                        p !== null ? (tt = p, rs(p)) : tt = null;
                      }
                      break t;
                    }
                    break;
                  default:
                    console.error(
                      "Unexpected type of fiber triggered a suspensey commit. This is a bug in React."
                    );
                }
                Yt = Yn, uu = null, io(
                  e,
                  t,
                  f,
                  Fb
                );
                break;
              case m0:
                Yt = Yn, uu = null, io(
                  e,
                  t,
                  f,
                  m0
                );
                break;
              case Ib:
                mh(), ml = gv;
                break e;
              default:
                throw Error(
                  "Unexpected SuspendedReason. This is a bug in React."
                );
            }
          X.actQueue !== null ? qu() : Wy();
          break;
        } catch (z) {
          $y(e, z);
        }
      while (!0);
      return ki(), X.H = i, X.A = o, vt = a, tt !== null ? Uo : (Zt = null, We = 0, Zo(), ml);
    }
    function Wy() {
      for (; tt !== null && !Kh(); )
        Fy(tt);
    }
    function Fy(e) {
      var t = e.alternate;
      (e.mode & $e) !== He ? (Ud(e), t = re(
        e,
        ih,
        t,
        e,
        Tc
      ), Ko(e)) : t = re(
        e,
        ih,
        t,
        e,
        Tc
      ), e.memoizedProps = e.pendingProps, t === null ? rs(e) : tt = t;
    }
    function _l(e) {
      var t = re(e, ab, e);
      e.memoizedProps = e.pendingProps, t === null ? rs(e) : tt = t;
    }
    function ab(e) {
      var t = e.alternate, a = (e.mode & $e) !== He;
      switch (a && Ud(e), e.tag) {
        case 15:
        case 0:
          t = Ic(
            t,
            e,
            e.pendingProps,
            e.type,
            void 0,
            We
          );
          break;
        case 11:
          t = Ic(
            t,
            e,
            e.pendingProps,
            e.type.render,
            e.ref,
            We
          );
          break;
        case 5:
          tc(e);
        default:
          ug(t, e), e = tt = Jo(e, Tc), t = ih(t, e, Tc);
      }
      return a && Ko(e), t;
    }
    function io(e, t, a, i) {
      ki(), tc(t), pm = null, u0 = 0;
      var o = t.return;
      try {
        if (eg(
          e,
          o,
          t,
          a,
          We
        )) {
          ml = d0, kr(
            e,
            ya(a, e.current)
          ), tt = null;
          return;
        }
      } catch (f) {
        if (o !== null) throw tt = o, f;
        ml = d0, kr(
          e,
          ya(a, e.current)
        ), tt = null;
        return;
      }
      t.flags & 32768 ? (ft || i === vv ? e = !0 : _m || (We & 536870912) !== 0 ? e = !1 : (Lf = e = !0, (i === ed || i === td || i === h0 || i === m0) && (i = lu.current, i !== null && i.tag === 13 && (i.flags |= 16384))), $t(t, e)) : rs(t);
    }
    function rs(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          $t(
            t,
            Lf
          );
          return;
        }
        var a = t.alternate;
        if (e = t.return, Ud(t), a = re(
          t,
          ag,
          a,
          t,
          Tc
        ), (t.mode & $e) !== He && Xc(t), a !== null) {
          tt = a;
          return;
        }
        if (t = t.sibling, t !== null) {
          tt = t;
          return;
        }
        tt = t = e;
      } while (t !== null);
      ml === Uo && (ml = $S);
    }
    function $t(e, t) {
      do {
        var a = ng(e.alternate, e);
        if (a !== null) {
          a.flags &= 32767, tt = a;
          return;
        }
        if ((e.mode & $e) !== He) {
          Xc(e), a = e.actualDuration;
          for (var i = e.child; i !== null; )
            a += i.actualDuration, i = i.sibling;
          e.actualDuration = a;
        }
        if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
          tt = e;
          return;
        }
        tt = e = a;
      } while (e !== null);
      ml = gv, tt = null;
    }
    function oa(e, t, a, i, o, f, d, h, y, p, z, R, S, Y) {
      e.cancelPendingCommit = null;
      do
        rc();
      while (Gl !== Kf);
      if (xi.flushLegacyContextWarning(), xi.flushPendingUnsafeLifecycleWarnings(), (vt & (ta | nu)) !== ma)
        throw Error("Should not already be working.");
      if (Pa(a), p === Ps ? km(
        S,
        Y,
        a,
        Tl
      ) : i !== null ? Pv(
        S,
        Y,
        a,
        i,
        t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && (t.flags & 256) !== 0,
        Tl
      ) : Iv(
        S,
        Y,
        a,
        Tl
      ), t !== null) {
        if (a === 0 && console.error(
          "finishedLanes should not be empty during a commit. This is a bug in React."
        ), t === e.current)
          throw Error(
            "Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue."
          );
        if (f = t.lanes | t.childLanes, f |= Db, ar(
          e,
          a,
          f,
          d,
          h,
          y
        ), e === Zt && (tt = Zt = null, We = 0), zm = t, $f = e, Bi = a, a1 = f, u1 = o, nE = i, n1 = Y, uE = R, qi = Av, iE = null, t.actualDuration !== 0 || (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, ds(vo, function() {
          return T0 = window.event, qi === Av && (qi = l1), Ta(), null;
        })) : (e.callbackNode = null, e.callbackPriority = 0), Oo = null, qf = Nl(), R !== null && eb(
          Y,
          qf,
          R,
          Tl
        ), i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
          i = X.T, X.T = null, o = Rt.p, Rt.p = Dl, d = vt, vt |= nu;
          try {
            Gy(e, t, a);
          } finally {
            vt = d, Rt.p = o, X.T = i;
          }
        }
        Gl = eE, Yu(), Iy(), Py();
      }
    }
    function Yu() {
      if (Gl === eE) {
        Gl = Kf;
        var e = $f, t = zm, a = Bi, i = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || i) {
          i = X.T, X.T = null;
          var o = Rt.p;
          Rt.p = Dl;
          var f = vt;
          vt |= nu;
          try {
            Am = a, Om = e, pa(), Ly(t, e), Om = Am = null, a = p1;
            var d = Q0(e.containerInfo), h = a.focusedElem, y = a.selectionRange;
            if (d !== h && h && h.ownerDocument && Td(
              h.ownerDocument.documentElement,
              h
            )) {
              if (y !== null && Km(h)) {
                var p = y.start, z = y.end;
                if (z === void 0 && (z = p), "selectionStart" in h)
                  h.selectionStart = p, h.selectionEnd = Math.min(
                    z,
                    h.value.length
                  );
                else {
                  var R = h.ownerDocument || document, S = R && R.defaultView || window;
                  if (S.getSelection) {
                    var Y = S.getSelection(), ne = h.textContent.length, fe = Math.min(
                      y.start,
                      ne
                    ), kt = y.end === void 0 ? fe : Math.min(y.end, ne);
                    !Y.extend && fe > kt && (d = kt, kt = fe, fe = d);
                    var ht = X0(
                      h,
                      fe
                    ), b = X0(
                      h,
                      kt
                    );
                    if (ht && b && (Y.rangeCount !== 1 || Y.anchorNode !== ht.node || Y.anchorOffset !== ht.offset || Y.focusNode !== b.node || Y.focusOffset !== b.offset)) {
                      var E = R.createRange();
                      E.setStart(ht.node, ht.offset), Y.removeAllRanges(), fe > kt ? (Y.addRange(E), Y.extend(b.node, b.offset)) : (E.setEnd(b.node, b.offset), Y.addRange(E));
                    }
                  }
                }
              }
              for (R = [], Y = h; Y = Y.parentNode; )
                Y.nodeType === 1 && R.push({
                  element: Y,
                  left: Y.scrollLeft,
                  top: Y.scrollTop
                });
              for (typeof h.focus == "function" && h.focus(), h = 0; h < R.length; h++) {
                var _ = R[h];
                _.element.scrollLeft = _.left, _.element.scrollTop = _.top;
              }
            }
            Gv = !!y1, p1 = y1 = null;
          } finally {
            vt = f, Rt.p = o, X.T = i;
          }
        }
        e.current = t, Gl = tE;
      }
    }
    function Iy() {
      if (Gl === tE) {
        Gl = Kf;
        var e = iE;
        if (e !== null) {
          qf = Nl();
          var t = Ao, a = qf;
          !It || a <= t || console.timeStamp(
            e,
            t,
            a,
            mt,
            dt,
            "secondary-light"
          );
        }
        e = $f, t = zm, a = Bi;
        var i = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || i) {
          i = X.T, X.T = null;
          var o = Rt.p;
          Rt.p = Dl;
          var f = vt;
          vt |= nu;
          try {
            Am = a, Om = e, pa(), yl(
              e,
              t.alternate,
              t
            ), Om = Am = null;
          } finally {
            vt = f, Rt.p = o, X.T = i;
          }
        }
        e = n1, t = uE, Ao = Nl(), e = t === null ? e : qf, t = Ao, a = qi === t1, i = Tl, Oo !== null ? K0(
          e,
          t,
          Oo,
          !1,
          i
        ) : !It || t <= e || (i ? i.run(
          console.timeStamp.bind(
            console,
            a ? "Commit Interrupted View Transition" : "Commit",
            e,
            t,
            mt,
            dt,
            a ? "error" : "secondary-dark"
          )
        ) : console.timeStamp(
          a ? "Commit Interrupted View Transition" : "Commit",
          e,
          t,
          mt,
          dt,
          a ? "error" : "secondary-dark"
        )), Gl = lE;
      }
    }
    function Py() {
      if (Gl === aE || Gl === lE) {
        if (Gl === aE) {
          var e = Ao;
          Ao = Nl();
          var t = Ao, a = qi === t1;
          !It || t <= e || console.timeStamp(
            a ? "Interrupted View Transition" : "Starting Animation",
            e,
            t,
            mt,
            dt,
            a ? " error" : "secondary-light"
          ), qi !== t1 && (qi = PS);
        }
        Gl = Kf, rb(), e = $f;
        var i = zm;
        t = Bi, a = nE;
        var o = i.actualDuration !== 0 || (i.subtreeFlags & 10256) !== 0 || (i.flags & 10256) !== 0;
        o ? Gl = Ov : (Gl = Kf, zm = $f = null, hg(
          e,
          e.pendingLanes
        ), ad = 0, v0 = null);
        var f = e.pendingLanes;
        if (f === 0 && (Jf = null), o || Mn(e), f = qo(t), i = i.stateNode, ra && typeof ra.onCommitFiberRoot == "function")
          try {
            var d = (i.current.flags & 128) === 128;
            switch (f) {
              case Dl:
                var h = $h;
                break;
              case Il:
                h = kh;
                break;
              case sn:
                h = vo;
                break;
              case pc:
                h = js;
                break;
              default:
                h = vo;
            }
            ra.onCommitFiberRoot(
              Ui,
              i,
              h,
              d
            );
          } catch (R) {
            Ju || (Ju = !0, console.error(
              "React instrumentation encountered an error: %o",
              R
            ));
          }
        if (jn && e.memoizedUpdaters.clear(), rg(), a !== null) {
          d = X.T, h = Rt.p, Rt.p = Dl, X.T = null;
          try {
            var y = e.onRecoverableError;
            for (i = 0; i < a.length; i++) {
              var p = a[i], z = dg(p.stack);
              re(
                p.source,
                y,
                p.value,
                z
              );
            }
          } finally {
            X.T = d, Rt.p = h;
          }
        }
        (Bi & 3) !== 0 && rc(), Aa(e), f = e.pendingLanes, (t & 261930) !== 0 && (f & 42) !== 0 ? (iv = !0, e === i1 ? g0++ : (g0 = 0, i1 = e)) : g0 = 0, o || kn(t, Ao), yf(0);
      }
    }
    function dg(e) {
      return e = { componentStack: e }, Object.defineProperty(e, "digest", {
        get: function() {
          console.error(
            'You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.'
          );
        }
      }), e;
    }
    function hg(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, _r(t)));
    }
    function rc() {
      return Yu(), Iy(), Py(), Ta();
    }
    function Ta() {
      if (Gl !== Ov) return !1;
      var e = $f, t = a1;
      a1 = 0;
      var a = qo(Bi), i = sn > a ? sn : a;
      a = X.T;
      var o = Rt.p;
      try {
        Rt.p = i, X.T = null;
        var f = u1;
        u1 = null, i = $f;
        var d = Bi;
        if (Gl = Kf, zm = $f = null, Bi = 0, (vt & (ta | nu)) !== ma)
          throw Error("Cannot flush passive effects while already rendering.");
        Pa(d), c1 = !0, _v = !1;
        var h = 0;
        if (Oo = null, h = dl(), qi === PS)
          Wm(
            Ao,
            h,
            $T
          );
        else {
          var y = Ao, p = h, z = qi === l1;
          !It || p <= y || (Tl ? Tl.run(
            console.timeStamp.bind(
              console,
              z ? "Waiting for Paint" : "Waiting",
              y,
              p,
              mt,
              dt,
              "secondary-light"
            )
          ) : console.timeStamp(
            z ? "Waiting for Paint" : "Waiting",
            y,
            p,
            mt,
            dt,
            "secondary-light"
          ));
        }
        y = vt, vt |= nu;
        var R = i.current;
        pa(), fg(R);
        var S = i.current;
        R = n1, pa(), sh(
          i,
          S,
          d,
          f,
          R
        ), Mn(i), vt = y;
        var Y = dl();
        if (S = h, R = Tl, Oo !== null ? K0(
          S,
          Y,
          Oo,
          !0,
          R
        ) : !It || Y <= S || (R ? R.run(
          console.timeStamp.bind(
            console,
            "Remaining Effects",
            S,
            Y,
            mt,
            dt,
            "secondary-dark"
          )
        ) : console.timeStamp(
          "Remaining Effects",
          S,
          Y,
          mt,
          dt,
          "secondary-dark"
        )), kn(d, Y), yf(0, !1), _v ? i === v0 ? ad++ : (ad = 0, v0 = i) : ad = 0, _v = c1 = !1, ra && typeof ra.onPostCommitFiberRoot == "function")
          try {
            ra.onPostCommitFiberRoot(Ui, i);
          } catch (fe) {
            Ju || (Ju = !0, console.error(
              "React instrumentation encountered an error: %o",
              fe
            ));
          }
        var ne = i.current.stateNode;
        return ne.effectDuration = 0, ne.passiveEffectDuration = 0, !0;
      } finally {
        Rt.p = o, X.T = a, hg(e, t);
      }
    }
    function Rn(e, t, a) {
      t = ya(a, t), Na(t), t = kd(e.stateNode, t, 2), e = va(e, t, 2), e !== null && (Xi(e, 2), Aa(e));
    }
    function Et(e, t, a) {
      if (Dm = !1, e.tag === 3)
        Rn(e, e, a);
      else {
        for (; t !== null; ) {
          if (t.tag === 3) {
            Rn(
              t,
              e,
              a
            );
            return;
          }
          if (t.tag === 1) {
            var i = t.stateNode;
            if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Jf === null || !Jf.has(i))) {
              e = ya(a, e), Na(e), a = Wd(2), i = va(t, a, 2), i !== null && (Wr(
                a,
                i,
                t,
                e
              ), Xi(i, 2), Aa(i));
              return;
            }
          }
          t = t.return;
        }
        console.error(
          `Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`,
          a
        );
      }
    }
    function fa(e, t, a) {
      var i = e.pingCache;
      if (i === null) {
        i = e.pingCache = new aA();
        var o = /* @__PURE__ */ new Set();
        i.set(t, o);
      } else
        o = i.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), i.set(t, o));
      o.has(a) || (Pb = !0, o.add(a), i = mg.bind(null, e, t, a), jn && wu(e, a), t.then(i, i));
    }
    function mg(e, t, a) {
      var i = e.pingCache;
      i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, (a & 127) !== 0 ? 0 > Sc && (Vs = Sc = Nl(), Kp = ev("Promise Resolved"), Yf = tv) : (a & 4194048) !== 0 && 0 > ei && (_o = ei = Nl(), kp = ev("Promise Resolved"), Nb = tv), os() && X.actQueue === null && console.error(
        `A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`
      ), Zt === e && (We & a) === a && (ml === Qf || ml === pv && (We & 62914560) === We && dl() - Ev < FS ? (vt & ta) === ma && Ea(e, 0) : e1 |= a, ld === We && (ld = 0)), Aa(e);
    }
    function Gu(e, t) {
      t === 0 && (t = Bo()), e = Ll(e, t), e !== null && (Xi(e, t), Aa(e));
    }
    function co(e) {
      var t = e.memoizedState, a = 0;
      t !== null && (a = t.retryLane), Gu(e, a);
    }
    function Oi(e, t) {
      var a = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var i = e.stateNode, o = e.memoizedState;
          o !== null && (a = o.retryLane);
          break;
        case 19:
          i = e.stateNode;
          break;
        case 22:
          i = e.stateNode._retryCache;
          break;
        default:
          throw Error(
            "Pinged unknown suspense boundary type. This is probably a bug in React."
          );
      }
      i !== null && i.delete(t), Gu(e, a);
    }
    function ss(e, t, a) {
      if ((t.subtreeFlags & 67117056) !== 0)
        for (t = t.child; t !== null; ) {
          var i = e, o = t, f = o.type === Df;
          f = a || f, o.tag !== 22 ? o.flags & 67108864 ? f && re(
            o,
            vh,
            i,
            o
          ) : ss(
            i,
            o,
            f
          ) : o.memoizedState === null && (f && o.flags & 8192 ? re(
            o,
            vh,
            i,
            o
          ) : o.subtreeFlags & 67108864 && re(
            o,
            ss,
            i,
            o,
            f
          )), t = t.sibling;
        }
    }
    function vh(e, t) {
      pe(!0);
      try {
        Vy(t), Bu(t), Zy(e, t.alternate, t, !1), dh(e, t, 0, null, !1, 0);
      } finally {
        pe(!1);
      }
    }
    function Mn(e) {
      var t = !0;
      e.current.mode & ($a | Hi) || (t = !1), ss(
        e,
        e.current,
        t
      );
    }
    function ep(e) {
      if ((vt & ta) === ma) {
        var t = e.tag;
        if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
          if (t = de(e) || "ReactComponent", zv !== null) {
            if (zv.has(t)) return;
            zv.add(t);
          } else zv = /* @__PURE__ */ new Set([t]);
          re(e, function() {
            console.error(
              "Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead."
            );
          });
        }
      }
    }
    function wu(e, t) {
      jn && e.memoizedUpdaters.forEach(function(a) {
        Da(e, a, t);
      });
    }
    function ds(e, t) {
      var a = X.actQueue;
      return a !== null ? (a.push(t), iA) : Mf(e, t);
    }
    function hs(e) {
      os() && X.actQueue === null && re(e, function() {
        console.error(
          `An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`,
          de(e)
        );
      });
    }
    function Aa(e) {
      e !== Rm && e.next === null && (Rm === null ? Dv = Rm = e : Rm = Rm.next = e), Rv = !0, X.actQueue !== null ? f1 || (f1 = !0, pg()) : o1 || (o1 = !0, pg());
    }
    function yf(e, t) {
      if (!r1 && Rv) {
        r1 = !0;
        do
          for (var a = !1, i = Dv; i !== null; ) {
            if (e !== 0) {
              var o = i.pendingLanes;
              if (o === 0) var f = 0;
              else {
                var d = i.suspendedLanes, h = i.pingedLanes;
                f = (1 << 31 - Fl(42 | e) + 1) - 1, f &= o & ~(d & ~h), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
              }
              f !== 0 && (a = !0, lp(i, f));
            } else
              f = We, f = Al(
                i,
                i === Zt ? f : 0,
                i.cancelPendingCommit !== null || i.timeoutHandle !== cd
              ), (f & 3) === 0 || Gi(i, f) || (a = !0, lp(i, f));
            i = i.next;
          }
        while (a);
        r1 = !1;
      }
    }
    function yg() {
      T0 = window.event, oo();
    }
    function oo() {
      Rv = f1 = o1 = !1;
      var e = 0;
      kf !== 0 && pf() && (e = kf);
      for (var t = dl(), a = null, i = Dv; i !== null; ) {
        var o = i.next, f = tp(i, t);
        f === 0 ? (i.next = null, a === null ? Dv = o : a.next = o, o === null && (Rm = a)) : (a = i, (e !== 0 || (f & 3) !== 0) && (Rv = !0)), i = o;
      }
      Gl !== Kf && Gl !== Ov || yf(e), kf !== 0 && (kf = 0);
    }
    function tp(e, t) {
      for (var a = e.suspendedLanes, i = e.pingedLanes, o = e.expirationTimes, f = e.pendingLanes & -62914561; 0 < f; ) {
        var d = 31 - Fl(f), h = 1 << d, y = o[d];
        y === -1 ? ((h & a) === 0 || (h & i) !== 0) && (o[d] = lr(h, t)) : y <= t && (e.expiredLanes |= h), f &= ~h;
      }
      if (t = Zt, a = We, a = Al(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== cd
      ), i = e.callbackNode, a === 0 || e === t && (Yt === ed || Yt === td) || e.cancelPendingCommit !== null)
        return i !== null && ap(i), e.callbackNode = null, e.callbackPriority = 0;
      if ((a & 3) === 0 || Gi(e, a)) {
        if (t = a & -a, t !== e.callbackPriority || X.actQueue !== null && i !== s1)
          ap(i);
        else return t;
        switch (qo(a)) {
          case Dl:
          case Il:
            a = kh;
            break;
          case sn:
            a = vo;
            break;
          case pc:
            a = js;
            break;
          default:
            a = vo;
        }
        return i = ms.bind(null, e), X.actQueue !== null ? (X.actQueue.push(i), a = s1) : a = Mf(a, i), e.callbackPriority = t, e.callbackNode = a, t;
      }
      return i !== null && ap(i), e.callbackPriority = 2, e.callbackNode = null, 2;
    }
    function ms(e, t) {
      if (iv = uv = !1, T0 = window.event, Gl !== Kf && Gl !== Ov)
        return e.callbackNode = null, e.callbackPriority = 0, null;
      var a = e.callbackNode;
      if (qi === Av && (qi = l1), rc() && e.callbackNode !== a)
        return null;
      var i = We;
      return i = Al(
        e,
        e === Zt ? i : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== cd
      ), i === 0 ? null : (sg(
        e,
        i,
        t
      ), tp(e, dl()), e.callbackNode != null && e.callbackNode === a ? ms.bind(null, e) : null);
    }
    function lp(e, t) {
      if (rc()) return null;
      uv = iv, iv = !1, sg(e, t, !0);
    }
    function ap(e) {
      e !== s1 && e !== null && Jh(e);
    }
    function pg() {
      X.actQueue !== null && X.actQueue.push(function() {
        return oo(), null;
      }), pA(function() {
        (vt & (ta | nu)) !== ma ? Mf(
          $h,
          yg
        ) : oo();
      });
    }
    function pt() {
      if (kf === 0) {
        var e = Ks;
        e === 0 && (e = Bs, Bs <<= 1, (Bs & 261888) === 0 && (Bs = 256)), kf = e;
      }
      return kf;
    }
    function Bt(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (Mt(e, "action"), Vi("" + e));
    }
    function lt(e, t) {
      var a = t.ownerDocument.createElement("input");
      return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
    }
    function ot(e, t, a, i, o) {
      if (t === "submit" && a && a.stateNode === o) {
        var f = Bt(
          (o[sa] || null).action
        ), d = i.submitter;
        d && (t = (t = d[sa] || null) ? Bt(t.formAction) : d.getAttribute("formAction"), t !== null && (f = t, d = null));
        var h = new Kg(
          "action",
          "action",
          null,
          i,
          o
        );
        e.push({
          event: h,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (i.defaultPrevented) {
                  if (kf !== 0) {
                    var y = d ? lt(
                      o,
                      d
                    ) : new FormData(o), p = {
                      pending: !0,
                      data: y,
                      method: o.method,
                      action: f
                    };
                    Object.freeze(p), lf(
                      a,
                      p,
                      null,
                      y
                    );
                  }
                } else
                  typeof f == "function" && (h.preventDefault(), y = d ? lt(
                    o,
                    d
                  ) : new FormData(o), p = {
                    pending: !0,
                    data: y,
                    method: o.method,
                    action: f
                  }, Object.freeze(p), lf(
                    a,
                    p,
                    f,
                    y
                  ));
              },
              currentTarget: o
            }
          ]
        });
      }
    }
    function Tt(e, t, a) {
      e.currentTarget = a;
      try {
        t(e);
      } catch (i) {
        Ab(i);
      }
      e.currentTarget = null;
    }
    function Qa(e, t) {
      t = (t & 4) !== 0;
      for (var a = 0; a < e.length; a++) {
        var i = e[a];
        e: {
          var o = void 0, f = i.event;
          if (i = i.listeners, t)
            for (var d = i.length - 1; 0 <= d; d--) {
              var h = i[d], y = h.instance, p = h.currentTarget;
              if (h = h.listener, y !== o && f.isPropagationStopped())
                break e;
              y !== null ? re(
                y,
                Tt,
                f,
                h,
                p
              ) : Tt(f, h, p), o = y;
            }
          else
            for (d = 0; d < i.length; d++) {
              if (h = i[d], y = h.instance, p = h.currentTarget, h = h.listener, y !== o && f.isPropagationStopped())
                break e;
              y !== null ? re(
                y,
                Tt,
                f,
                h,
                p
              ) : Tt(f, h, p), o = y;
            }
        }
      }
    }
    function we(e, t) {
      d1.has(e) || console.error(
        'Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.',
        e
      );
      var a = t[Np];
      a === void 0 && (a = t[Np] = /* @__PURE__ */ new Set());
      var i = e + "__bubble";
      a.has(i) || (Xu(t, e, 2, !1), a.add(i));
    }
    function sc(e, t, a) {
      d1.has(e) && !t && console.error(
        'Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.',
        e
      );
      var i = 0;
      t && (i |= 4), Xu(
        a,
        e,
        i,
        t
      );
    }
    function ys(e) {
      if (!e[Mv]) {
        e[Mv] = !0, Ys.forEach(function(a) {
          a !== "selectionchange" && (d1.has(a) || sc(a, !1, e), sc(a, !0, e));
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Mv] || (t[Mv] = !0, sc("selectionchange", !1, t));
      }
    }
    function Xu(e, t, a, i) {
      switch (Bh(t)) {
        case Dl:
          var o = kl;
          break;
        case Il:
          o = ib;
          break;
        default:
          o = jh;
      }
      a = o.bind(
        null,
        t,
        a,
        e
      ), o = void 0, !hb || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), i ? o !== void 0 ? e.addEventListener(t, a, {
        capture: !0,
        passive: o
      }) : e.addEventListener(t, a, !0) : o !== void 0 ? e.addEventListener(t, a, {
        passive: o
      }) : e.addEventListener(
        t,
        a,
        !1
      );
    }
    function Ft(e, t, a, i, o) {
      var f = i;
      if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
        e: for (; ; ) {
          if (i === null) return;
          var d = i.tag;
          if (d === 3 || d === 4) {
            var h = i.stateNode.containerInfo;
            if (h === o) break;
            if (d === 4)
              for (d = i.return; d !== null; ) {
                var y = d.tag;
                if ((y === 3 || y === 4) && d.stateNode.containerInfo === o)
                  return;
                d = d.return;
              }
            for (; h !== null; ) {
              if (d = P(h), d === null) return;
              if (y = d.tag, y === 5 || y === 6 || y === 26 || y === 27) {
                i = f = d;
                continue e;
              }
              h = h.parentNode;
            }
          }
          i = i.return;
        }
      Hc(function() {
        var p = f, z = mr(a), R = [];
        e: {
          var S = Q1.get(e);
          if (S !== void 0) {
            var Y = Kg, ne = e;
            switch (e) {
              case "keypress":
                if (Qo(a) === 0) break e;
              case "keydown":
              case "keyup":
                Y = ET;
                break;
              case "focusin":
                ne = "focus", Y = gb;
                break;
              case "focusout":
                ne = "blur", Y = gb;
                break;
              case "beforeblur":
              case "afterblur":
                Y = gb;
                break;
              case "click":
                if (a.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                Y = R1;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                Y = fT;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                Y = OT;
                break;
              case Y1:
              case G1:
              case w1:
                Y = dT;
                break;
              case X1:
                Y = zT;
                break;
              case "scroll":
              case "scrollend":
                Y = cT;
                break;
              case "wheel":
                Y = RT;
                break;
              case "copy":
              case "cut":
              case "paste":
                Y = mT;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                Y = C1;
                break;
              case "toggle":
              case "beforetoggle":
                Y = CT;
            }
            var fe = (t & 4) !== 0, kt = !fe && (e === "scroll" || e === "scrollend"), ht = fe ? S !== null ? S + "Capture" : null : S;
            fe = [];
            for (var b = p, E; b !== null; ) {
              var _ = b;
              if (E = _.stateNode, _ = _.tag, _ !== 5 && _ !== 26 && _ !== 27 || E === null || ht === null || (_ = ru(b, ht), _ != null && fe.push(
                Cn(
                  b,
                  _,
                  E
                )
              )), kt) break;
              b = b.return;
            }
            0 < fe.length && (S = new Y(
              S,
              ne,
              null,
              a,
              z
            ), R.push({
              event: S,
              listeners: fe
            }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (S = e === "mouseover" || e === "pointerover", Y = e === "mouseout" || e === "pointerout", S && a !== Bp && (ne = a.relatedTarget || a.fromElement) && (P(ne) || ne[Bn]))
              break e;
            if ((Y || S) && (S = z.window === z ? z : (S = z.ownerDocument) ? S.defaultView || S.parentWindow : window, Y ? (ne = a.relatedTarget || a.toElement, Y = p, ne = ne ? P(ne) : null, ne !== null && (kt = Fe(ne), fe = ne.tag, ne !== kt || fe !== 5 && fe !== 27 && fe !== 6) && (ne = null)) : (Y = null, ne = p), Y !== ne)) {
              if (fe = R1, _ = "onMouseLeave", ht = "onMouseEnter", b = "mouse", (e === "pointerout" || e === "pointerover") && (fe = C1, _ = "onPointerLeave", ht = "onPointerEnter", b = "pointer"), kt = Y == null ? S : he(Y), E = ne == null ? S : he(ne), S = new fe(
                _,
                b + "leave",
                Y,
                a,
                z
              ), S.target = kt, S.relatedTarget = E, _ = null, P(z) === p && (fe = new fe(
                ht,
                b + "enter",
                ne,
                a,
                z
              ), fe.target = E, fe.relatedTarget = kt, _ = fe), kt = _, Y && ne)
                t: {
                  for (fe = np, ht = Y, b = ne, E = 0, _ = ht; _; _ = fe(_))
                    E++;
                  _ = 0;
                  for (var K = b; K; K = fe(K))
                    _++;
                  for (; 0 < E - _; )
                    ht = fe(ht), E--;
                  for (; 0 < _ - E; )
                    b = fe(b), _--;
                  for (; E--; ) {
                    if (ht === b || b !== null && ht === b.alternate) {
                      fe = ht;
                      break t;
                    }
                    ht = fe(ht), b = fe(b);
                  }
                  fe = null;
                }
              else fe = null;
              Y !== null && La(
                R,
                S,
                Y,
                fe,
                !1
              ), ne !== null && kt !== null && La(
                R,
                kt,
                ne,
                fe,
                !0
              );
            }
          }
          e: {
            if (S = p ? he(p) : window, Y = S.nodeName && S.nodeName.toLowerCase(), Y === "select" || Y === "input" && S.type === "file")
              var ie = gr;
            else if (pr(S))
              if (B1)
                ie = Ed;
              else {
                ie = Jm;
                var Ye = Zm;
              }
            else
              Y = S.nodeName, !Y || Y.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? p && hr(p.elementType) && (ie = gr) : ie = vr;
            if (ie && (ie = ie(e, p))) {
              Vm(
                R,
                ie,
                a,
                z
              );
              break e;
            }
            Ye && Ye(e, S, p), e === "focusout" && p && S.type === "number" && p.memoizedProps.value != null && Nm(S, "number", S.value);
          }
          switch (Ye = p ? he(p) : window, e) {
            case "focusin":
              (pr(Ye) || Ye.contentEditable === "true") && (um = Ye, bb = p, Lp = null);
              break;
            case "focusout":
              Lp = bb = um = null;
              break;
            case "mousedown":
              Sb = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              Sb = !1, L0(
                R,
                a,
                z
              );
              break;
            case "selectionchange":
              if (NT) break;
            case "keydown":
            case "keyup":
              L0(
                R,
                a,
                z
              );
          }
          var Ae;
          if (vb)
            e: {
              switch (e) {
                case "compositionstart":
                  var be = "onCompositionStart";
                  break e;
                case "compositionend":
                  be = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  be = "onCompositionUpdate";
                  break e;
              }
              be = void 0;
            }
          else
            nm ? ri(e, a) && (be = "onCompositionEnd") : e === "keydown" && a.keyCode === U1 && (be = "onCompositionStart");
          be && (H1 && a.locale !== "ko" && (nm || be !== "onCompositionStart" ? be === "onCompositionEnd" && nm && (Ae = Qm()) : (Hf = z, mb = "value" in Hf ? Hf.value : Hf.textContent, nm = !0)), Ye = Qu(
            p,
            be
          ), 0 < Ye.length && (be = new M1(
            be,
            e,
            null,
            a,
            z
          ), R.push({
            event: be,
            listeners: Ye
          }), Ae ? be.data = Ae : (Ae = vd(a), Ae !== null && (be.data = Ae)))), (Ae = HT ? bd(e, a) : q0(e, a)) && (be = Qu(
            p,
            "onBeforeInput"
          ), 0 < be.length && (Ye = new pT(
            "onBeforeInput",
            "beforeinput",
            null,
            a,
            z
          ), R.push({
            event: Ye,
            listeners: be
          }), Ye.data = Ae)), ot(
            R,
            e,
            p,
            a,
            z
          );
        }
        Qa(R, t);
      });
    }
    function Cn(e, t, a) {
      return {
        instance: e,
        listener: t,
        currentTarget: a
      };
    }
    function Qu(e, t) {
      for (var a = t + "Capture", i = []; e !== null; ) {
        var o = e, f = o.stateNode;
        if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || f === null || (o = ru(e, a), o != null && i.unshift(
          Cn(e, o, f)
        ), o = ru(e, t), o != null && i.push(
          Cn(e, o, f)
        )), e.tag === 3) return i;
        e = e.return;
      }
      return [];
    }
    function np(e) {
      if (e === null) return null;
      do
        e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function La(e, t, a, i, o) {
      for (var f = t._reactName, d = []; a !== null && a !== i; ) {
        var h = a, y = h.alternate, p = h.stateNode;
        if (h = h.tag, y !== null && y === i) break;
        h !== 5 && h !== 26 && h !== 27 || p === null || (y = p, o ? (p = ru(a, f), p != null && d.unshift(
          Cn(a, p, y)
        )) : o || (p = ru(a, f), p != null && d.push(
          Cn(a, p, y)
        ))), a = a.return;
      }
      d.length !== 0 && e.push({ event: t, listeners: d });
    }
    function dc(e, t) {
      Xm(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || z1 || (z1 = !0, e === "select" && t.multiple ? console.error(
        "`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.",
        e
      ) : console.error(
        "`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.",
        e
      ));
      var a = {
        registrationNameDependencies: Ku,
        possibleRegistrationNames: Ih
      };
      hr(e) || typeof t.is == "string" || Wv(e, t, a), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error(
        "A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional."
      );
    }
    function rl(e, t, a, i) {
      t !== a && (a = _i(a), _i(t) !== a && (i[e] = t));
    }
    function Va(e, t, a) {
      t.forEach(function(i) {
        a[fo(i)] = i === "style" ? Wn(e) : e.getAttribute(i);
      });
    }
    function Un(e, t) {
      t === !1 ? console.error(
        "Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.",
        e,
        e,
        e
      ) : console.error(
        "Expected `%s` listener to be a function, instead got a value of `%s` type.",
        e,
        typeof t
      );
    }
    function ps(e, t) {
      return e = e.namespaceURI === et || e.namespaceURI === it ? e.ownerDocument.createElementNS(
        e.namespaceURI,
        e.tagName
      ) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
    }
    function _i(e) {
      return ii(e) && (console.error(
        "The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.",
        Fa(e)
      ), iu(e)), (typeof e == "string" ? e : "" + e).replace(cA, `
`).replace(oA, "");
    }
    function gs(e, t) {
      return t = _i(t), _i(e) === t;
    }
    function Dt(e, t, a, i, o, f) {
      switch (a) {
        case "children":
          typeof i == "string" ? (Xo(i, t, !1), t === "body" || t === "textarea" && i === "" || fu(e, i)) : (typeof i == "number" || typeof i == "bigint") && (Xo("" + i, t, !1), t !== "body" && fu(e, "" + i));
          break;
        case "className":
          ir(e, "class", i);
          break;
        case "tabIndex":
          ir(e, "tabindex", i);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          ir(e, a, i);
          break;
        case "style":
          Uc(e, i, f);
          break;
        case "data":
          if (t !== "object") {
            ir(e, "data", i);
            break;
          }
        case "src":
        case "href":
          if (i === "" && (t !== "a" || a !== "href")) {
            console.error(
              a === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',
              a,
              a
            ), e.removeAttribute(a);
            break;
          }
          if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
            e.removeAttribute(a);
            break;
          }
          Mt(i, a), i = Vi("" + i), e.setAttribute(a, i);
          break;
        case "action":
        case "formAction":
          if (i != null && (t === "form" ? a === "formAction" ? console.error(
            "You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>."
          ) : typeof i == "function" && (o.encType == null && o.method == null || Hv || (Hv = !0, console.error(
            "Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden."
          )), o.target == null || Uv || (Uv = !0, console.error(
            "Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."
          ))) : t === "input" || t === "button" ? a === "action" ? console.error(
            "You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>."
          ) : t !== "input" || o.type === "submit" || o.type === "image" || Cv ? t !== "button" || o.type == null || o.type === "submit" || Cv ? typeof i == "function" && (o.name == null || sE || (sE = !0, console.error(
            'Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.'
          )), o.formEncType == null && o.formMethod == null || Hv || (Hv = !0, console.error(
            "Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden."
          )), o.formTarget == null || Uv || (Uv = !0, console.error(
            "Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."
          ))) : (Cv = !0, console.error(
            'A button can only specify a formAction along with type="submit" or no type.'
          )) : (Cv = !0, console.error(
            'An input can only specify a formAction along with type="submit" or type="image".'
          )) : console.error(
            a === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>."
          )), typeof i == "function") {
            e.setAttribute(
              a,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof f == "function" && (a === "formAction" ? (t !== "input" && Dt(e, t, "name", o.name, o, null), Dt(
              e,
              t,
              "formEncType",
              o.formEncType,
              o,
              null
            ), Dt(
              e,
              t,
              "formMethod",
              o.formMethod,
              o,
              null
            ), Dt(
              e,
              t,
              "formTarget",
              o.formTarget,
              o,
              null
            )) : (Dt(
              e,
              t,
              "encType",
              o.encType,
              o,
              null
            ), Dt(e, t, "method", o.method, o, null), Dt(
              e,
              t,
              "target",
              o.target,
              o,
              null
            )));
          if (i == null || typeof i == "symbol" || typeof i == "boolean") {
            e.removeAttribute(a);
            break;
          }
          Mt(i, a), i = Vi("" + i), e.setAttribute(a, i);
          break;
        case "onClick":
          i != null && (typeof i != "function" && Un(a, i), e.onclick = Ql);
          break;
        case "onScroll":
          i != null && (typeof i != "function" && Un(a, i), we("scroll", e));
          break;
        case "onScrollEnd":
          i != null && (typeof i != "function" && Un(a, i), we("scrollend", e));
          break;
        case "dangerouslySetInnerHTML":
          if (i != null) {
            if (typeof i != "object" || !("__html" in i))
              throw Error(
                "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
              );
            if (a = i.__html, a != null) {
              if (o.children != null)
                throw Error(
                  "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
                );
              e.innerHTML = a;
            }
          }
          break;
        case "multiple":
          e.multiple = i && typeof i != "function" && typeof i != "symbol";
          break;
        case "muted":
          e.muted = i && typeof i != "function" && typeof i != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
            e.removeAttribute("xlink:href");
            break;
          }
          Mt(i, a), a = Vi("" + i), e.setAttributeNS(nd, "xlink:href", a);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          i != null && typeof i != "function" && typeof i != "symbol" ? (Mt(i, a), e.setAttribute(a, "" + i)) : e.removeAttribute(a);
          break;
        case "inert":
          i !== "" || xv[a] || (xv[a] = !0, console.error(
            "Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",
            a
          ));
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
          break;
        case "capture":
        case "download":
          i === !0 ? e.setAttribute(a, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? (Mt(i, a), e.setAttribute(a, i)) : e.removeAttribute(a);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? (Mt(i, a), e.setAttribute(a, i)) : e.removeAttribute(a);
          break;
        case "rowSpan":
        case "start":
          i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(a) : (Mt(i, a), e.setAttribute(a, i));
          break;
        case "popover":
          we("beforetoggle", e), we("toggle", e), Oc(e, "popover", i);
          break;
        case "xlinkActuate":
          ou(
            e,
            nd,
            "xlink:actuate",
            i
          );
          break;
        case "xlinkArcrole":
          ou(
            e,
            nd,
            "xlink:arcrole",
            i
          );
          break;
        case "xlinkRole":
          ou(
            e,
            nd,
            "xlink:role",
            i
          );
          break;
        case "xlinkShow":
          ou(
            e,
            nd,
            "xlink:show",
            i
          );
          break;
        case "xlinkTitle":
          ou(
            e,
            nd,
            "xlink:title",
            i
          );
          break;
        case "xlinkType":
          ou(
            e,
            nd,
            "xlink:type",
            i
          );
          break;
        case "xmlBase":
          ou(
            e,
            h1,
            "xml:base",
            i
          );
          break;
        case "xmlLang":
          ou(
            e,
            h1,
            "xml:lang",
            i
          );
          break;
        case "xmlSpace":
          ou(
            e,
            h1,
            "xml:space",
            i
          );
          break;
        case "is":
          f != null && console.error(
            'Cannot update the "is" prop after it has been initialized.'
          ), Oc(e, "is", i);
          break;
        case "innerText":
        case "textContent":
          break;
        case "popoverTarget":
          dE || i == null || typeof i != "object" || (dE = !0, console.error(
            "The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.",
            i
          ));
        default:
          !(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N" ? (a = wm(a), Oc(e, a, i)) : Ku.hasOwnProperty(a) && i != null && typeof i != "function" && Un(a, i);
      }
    }
    function Lu(e, t, a, i, o, f) {
      switch (a) {
        case "style":
          Uc(e, i, f);
          break;
        case "dangerouslySetInnerHTML":
          if (i != null) {
            if (typeof i != "object" || !("__html" in i))
              throw Error(
                "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
              );
            if (a = i.__html, a != null) {
              if (o.children != null)
                throw Error(
                  "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
                );
              e.innerHTML = a;
            }
          }
          break;
        case "children":
          typeof i == "string" ? fu(e, i) : (typeof i == "number" || typeof i == "bigint") && fu(e, "" + i);
          break;
        case "onScroll":
          i != null && (typeof i != "function" && Un(a, i), we("scroll", e));
          break;
        case "onScrollEnd":
          i != null && (typeof i != "function" && Un(a, i), we("scrollend", e));
          break;
        case "onClick":
          i != null && (typeof i != "function" && Un(a, i), e.onclick = Ql);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (Ku.hasOwnProperty(a))
            i != null && typeof i != "function" && Un(a, i);
          else
            e: {
              if (a[0] === "o" && a[1] === "n" && (o = a.endsWith("Capture"), t = a.slice(2, o ? a.length - 7 : void 0), f = e[sa] || null, f = f != null ? f[a] : null, typeof f == "function" && e.removeEventListener(t, f, o), typeof i == "function")) {
                typeof f != "function" && f !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, i, o);
                break e;
              }
              a in e ? e[a] = i : i === !0 ? e.setAttribute(a, "") : Oc(e, a, i);
            }
      }
    }
    function st(e, t, a) {
      switch (dc(t, a), t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          we("error", e), we("load", e);
          var i = !1, o = !1, f;
          for (f in a)
            if (a.hasOwnProperty(f)) {
              var d = a[f];
              if (d != null)
                switch (f) {
                  case "src":
                    i = !0;
                    break;
                  case "srcSet":
                    o = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  default:
                    Dt(e, t, f, d, a, null);
                }
            }
          o && Dt(e, t, "srcSet", a.srcSet, a, null), i && Dt(e, t, "src", a.src, a, null);
          return;
        case "input":
          Xl("input", a), we("invalid", e);
          var h = f = d = o = null, y = null, p = null;
          for (i in a)
            if (a.hasOwnProperty(i)) {
              var z = a[i];
              if (z != null)
                switch (i) {
                  case "name":
                    o = z;
                    break;
                  case "type":
                    d = z;
                    break;
                  case "checked":
                    y = z;
                    break;
                  case "defaultChecked":
                    p = z;
                    break;
                  case "value":
                    f = z;
                    break;
                  case "defaultValue":
                    h = z;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (z != null)
                      throw Error(
                        t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                      );
                    break;
                  default:
                    Dt(e, t, i, z, a, null);
                }
            }
          _c(e, a), x0(
            e,
            f,
            h,
            y,
            p,
            d,
            o,
            !1
          );
          return;
        case "select":
          Xl("select", a), we("invalid", e), i = d = f = null;
          for (o in a)
            if (a.hasOwnProperty(o) && (h = a[o], h != null))
              switch (o) {
                case "value":
                  f = h;
                  break;
                case "defaultValue":
                  d = h;
                  break;
                case "multiple":
                  i = h;
                default:
                  Dt(
                    e,
                    t,
                    o,
                    h,
                    a,
                    null
                  );
              }
          zc(e, a), t = f, a = d, e.multiple = !!i, t != null ? Li(e, !!i, t, !1) : a != null && Li(e, !!i, a, !0);
          return;
        case "textarea":
          Xl("textarea", a), we("invalid", e), f = o = i = null;
          for (d in a)
            if (a.hasOwnProperty(d) && (h = a[d], h != null))
              switch (d) {
                case "value":
                  i = h;
                  break;
                case "defaultValue":
                  o = h;
                  break;
                case "children":
                  f = h;
                  break;
                case "dangerouslySetInnerHTML":
                  if (h != null)
                    throw Error(
                      "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                    );
                  break;
                default:
                  Dt(
                    e,
                    t,
                    d,
                    h,
                    a,
                    null
                  );
              }
          Dc(e, a), Rc(e, i, o, f);
          return;
        case "option":
          jm(e, a);
          for (y in a)
            if (a.hasOwnProperty(y) && (i = a[y], i != null))
              switch (y) {
                case "selected":
                  e.selected = i && typeof i != "function" && typeof i != "symbol";
                  break;
                default:
                  Dt(e, t, y, i, a, null);
              }
          return;
        case "dialog":
          we("beforetoggle", e), we("toggle", e), we("cancel", e), we("close", e);
          break;
        case "iframe":
        case "object":
          we("load", e);
          break;
        case "video":
        case "audio":
          for (i = 0; i < b0.length; i++)
            we(b0[i], e);
          break;
        case "image":
          we("error", e), we("load", e);
          break;
        case "details":
          we("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          we("error", e), we("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (p in a)
            if (a.hasOwnProperty(p) && (i = a[p], i != null))
              switch (p) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(
                    t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                  );
                default:
                  Dt(e, t, p, i, a, null);
              }
          return;
        default:
          if (hr(t)) {
            for (z in a)
              a.hasOwnProperty(z) && (i = a[z], i !== void 0 && Lu(
                e,
                t,
                z,
                i,
                a,
                void 0
              ));
            return;
          }
      }
      for (h in a)
        a.hasOwnProperty(h) && (i = a[h], i != null && Dt(e, t, h, i, a, null));
    }
    function hc(e, t, a, i) {
      switch (dc(t, i), t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var o = null, f = null, d = null, h = null, y = null, p = null, z = null;
          for (Y in a) {
            var R = a[Y];
            if (a.hasOwnProperty(Y) && R != null)
              switch (Y) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  y = R;
                default:
                  i.hasOwnProperty(Y) || Dt(
                    e,
                    t,
                    Y,
                    null,
                    i,
                    R
                  );
              }
          }
          for (var S in i) {
            var Y = i[S];
            if (R = a[S], i.hasOwnProperty(S) && (Y != null || R != null))
              switch (S) {
                case "type":
                  f = Y;
                  break;
                case "name":
                  o = Y;
                  break;
                case "checked":
                  p = Y;
                  break;
                case "defaultChecked":
                  z = Y;
                  break;
                case "value":
                  d = Y;
                  break;
                case "defaultValue":
                  h = Y;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Y != null)
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  break;
                default:
                  Y !== R && Dt(
                    e,
                    t,
                    S,
                    Y,
                    i,
                    R
                  );
              }
          }
          t = a.type === "checkbox" || a.type === "radio" ? a.checked != null : a.value != null, i = i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null, t || !i || rE || (console.error(
            "A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"
          ), rE = !0), !t || i || fE || (console.error(
            "A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"
          ), fE = !0), cr(
            e,
            d,
            h,
            y,
            p,
            z,
            f,
            o
          );
          return;
        case "select":
          Y = d = h = S = null;
          for (f in a)
            if (y = a[f], a.hasOwnProperty(f) && y != null)
              switch (f) {
                case "value":
                  break;
                case "multiple":
                  Y = y;
                default:
                  i.hasOwnProperty(f) || Dt(
                    e,
                    t,
                    f,
                    null,
                    i,
                    y
                  );
              }
          for (o in i)
            if (f = i[o], y = a[o], i.hasOwnProperty(o) && (f != null || y != null))
              switch (o) {
                case "value":
                  S = f;
                  break;
                case "defaultValue":
                  h = f;
                  break;
                case "multiple":
                  d = f;
                default:
                  f !== y && Dt(
                    e,
                    t,
                    o,
                    f,
                    i,
                    y
                  );
              }
          i = h, t = d, a = Y, S != null ? Li(e, !!t, S, !1) : !!a != !!t && (i != null ? Li(e, !!t, i, !0) : Li(e, !!t, t ? [] : "", !1));
          return;
        case "textarea":
          Y = S = null;
          for (h in a)
            if (o = a[h], a.hasOwnProperty(h) && o != null && !i.hasOwnProperty(h))
              switch (h) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Dt(e, t, h, null, i, o);
              }
          for (d in i)
            if (o = i[d], f = a[d], i.hasOwnProperty(d) && (o != null || f != null))
              switch (d) {
                case "value":
                  S = o;
                  break;
                case "defaultValue":
                  Y = o;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (o != null)
                    throw Error(
                      "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                    );
                  break;
                default:
                  o !== f && Dt(e, t, d, o, i, f);
              }
          Go(e, S, Y);
          return;
        case "option":
          for (var ne in a)
            if (S = a[ne], a.hasOwnProperty(ne) && S != null && !i.hasOwnProperty(ne))
              switch (ne) {
                case "selected":
                  e.selected = !1;
                  break;
                default:
                  Dt(
                    e,
                    t,
                    ne,
                    null,
                    i,
                    S
                  );
              }
          for (y in i)
            if (S = i[y], Y = a[y], i.hasOwnProperty(y) && S !== Y && (S != null || Y != null))
              switch (y) {
                case "selected":
                  e.selected = S && typeof S != "function" && typeof S != "symbol";
                  break;
                default:
                  Dt(
                    e,
                    t,
                    y,
                    S,
                    i,
                    Y
                  );
              }
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var fe in a)
            S = a[fe], a.hasOwnProperty(fe) && S != null && !i.hasOwnProperty(fe) && Dt(
              e,
              t,
              fe,
              null,
              i,
              S
            );
          for (p in i)
            if (S = i[p], Y = a[p], i.hasOwnProperty(p) && S !== Y && (S != null || Y != null))
              switch (p) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(
                      t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`."
                    );
                  break;
                default:
                  Dt(
                    e,
                    t,
                    p,
                    S,
                    i,
                    Y
                  );
              }
          return;
        default:
          if (hr(t)) {
            for (var kt in a)
              S = a[kt], a.hasOwnProperty(kt) && S !== void 0 && !i.hasOwnProperty(kt) && Lu(
                e,
                t,
                kt,
                void 0,
                i,
                S
              );
            for (z in i)
              S = i[z], Y = a[z], !i.hasOwnProperty(z) || S === Y || S === void 0 && Y === void 0 || Lu(
                e,
                t,
                z,
                S,
                i,
                Y
              );
            return;
          }
      }
      for (var ht in a)
        S = a[ht], a.hasOwnProperty(ht) && S != null && !i.hasOwnProperty(ht) && Dt(e, t, ht, null, i, S);
      for (R in i)
        S = i[R], Y = a[R], !i.hasOwnProperty(R) || S === Y || S == null && Y == null || Dt(e, t, R, S, i, Y);
    }
    function fo(e) {
      switch (e) {
        case "class":
          return "className";
        case "for":
          return "htmlFor";
        default:
          return e;
      }
    }
    function Wn(e) {
      var t = {};
      e = e.style;
      for (var a = 0; a < e.length; a++) {
        var i = e[a];
        t[i] = e.getPropertyValue(i);
      }
      return t;
    }
    function bh(e, t, a) {
      if (t != null && typeof t != "object")
        console.error(
          "The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX."
        );
      else {
        var i, o = i = "", f;
        for (f in t)
          if (t.hasOwnProperty(f)) {
            var d = t[f];
            d != null && typeof d != "boolean" && d !== "" && (f.indexOf("--") === 0 ? (wl(d, f), i += o + f + ":" + ("" + d).trim()) : typeof d != "number" || d === 0 || Ve.has(f) ? (wl(d, f), i += o + f.replace(ye, "-$1").toLowerCase().replace(De, "-ms-") + ":" + ("" + d).trim()) : i += o + f.replace(ye, "-$1").toLowerCase().replace(De, "-ms-") + ":" + d + "px", o = ";");
          }
        i = i || null, t = e.getAttribute("style"), t !== i && (i = _i(i), _i(t) !== i && (a.style = Wn(e)));
      }
    }
    function Za(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (Mt(i, t), e === "" + i)
              return;
        }
      rl(t, e, i, f);
    }
    function up(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null) {
        switch (typeof i) {
          case "function":
          case "symbol":
            return;
        }
        if (!i) return;
      } else
        switch (typeof i) {
          case "function":
          case "symbol":
            break;
          default:
            if (i) return;
        }
      rl(t, e, i, f);
    }
    function ro(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
            break;
          default:
            if (Mt(i, a), e === "" + i)
              return;
        }
      rl(t, e, i, f);
    }
    function Sh(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
          default:
            if (isNaN(i)) return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (!isNaN(i) && (Mt(i, t), e === "" + i))
              return;
        }
      rl(t, e, i, f);
    }
    function Oa(e, t, a, i, o, f) {
      if (o.delete(a), e = e.getAttribute(a), e === null)
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            return;
        }
      else if (i != null)
        switch (typeof i) {
          case "function":
          case "symbol":
          case "boolean":
            break;
          default:
            if (Mt(i, t), a = Vi("" + i), e === a)
              return;
        }
      rl(t, e, i, f);
    }
    function ip(e, t, a, i) {
      for (var o = {}, f = /* @__PURE__ */ new Set(), d = e.attributes, h = 0; h < d.length; h++)
        switch (d[h].name.toLowerCase()) {
          case "value":
            break;
          case "checked":
            break;
          case "selected":
            break;
          default:
            f.add(d[h].name);
        }
      if (hr(t)) {
        for (var y in a)
          if (a.hasOwnProperty(y)) {
            var p = a[y];
            if (p != null) {
              if (Ku.hasOwnProperty(y))
                typeof p != "function" && Un(y, p);
              else if (a.suppressHydrationWarning !== !0)
                switch (y) {
                  case "children":
                    typeof p != "string" && typeof p != "number" || rl(
                      "children",
                      e.textContent,
                      p,
                      o
                    );
                    continue;
                  case "suppressContentEditableWarning":
                  case "suppressHydrationWarning":
                  case "defaultValue":
                  case "defaultChecked":
                  case "innerHTML":
                  case "ref":
                    continue;
                  case "dangerouslySetInnerHTML":
                    d = e.innerHTML, p = p ? p.__html : void 0, p != null && (p = ps(e, p), rl(
                      y,
                      d,
                      p,
                      o
                    ));
                    continue;
                  case "style":
                    f.delete(y), bh(e, p, o);
                    continue;
                  case "offsetParent":
                  case "offsetTop":
                  case "offsetLeft":
                  case "offsetWidth":
                  case "offsetHeight":
                  case "isContentEditable":
                  case "outerText":
                  case "outerHTML":
                    f.delete(y.toLowerCase()), console.error(
                      "Assignment to read-only property will result in a no-op: `%s`",
                      y
                    );
                    continue;
                  case "className":
                    f.delete("class"), d = sd(
                      e,
                      "class",
                      p
                    ), rl(
                      "className",
                      d,
                      p,
                      o
                    );
                    continue;
                  default:
                    i.context === Ho && t !== "svg" && t !== "math" ? f.delete(y.toLowerCase()) : f.delete(y), d = sd(
                      e,
                      y,
                      p
                    ), rl(
                      y,
                      d,
                      p,
                      o
                    );
                }
            }
          }
      } else
        for (p in a)
          if (a.hasOwnProperty(p) && (y = a[p], y != null)) {
            if (Ku.hasOwnProperty(p))
              typeof y != "function" && Un(p, y);
            else if (a.suppressHydrationWarning !== !0)
              switch (p) {
                case "children":
                  typeof y != "string" && typeof y != "number" || rl(
                    "children",
                    e.textContent,
                    y,
                    o
                  );
                  continue;
                case "suppressContentEditableWarning":
                case "suppressHydrationWarning":
                case "value":
                case "checked":
                case "selected":
                case "defaultValue":
                case "defaultChecked":
                case "innerHTML":
                case "ref":
                  continue;
                case "dangerouslySetInnerHTML":
                  d = e.innerHTML, y = y ? y.__html : void 0, y != null && (y = ps(e, y), d !== y && (o[p] = { __html: d }));
                  continue;
                case "className":
                  Za(
                    e,
                    p,
                    "class",
                    y,
                    f,
                    o
                  );
                  continue;
                case "tabIndex":
                  Za(
                    e,
                    p,
                    "tabindex",
                    y,
                    f,
                    o
                  );
                  continue;
                case "style":
                  f.delete(p), bh(e, y, o);
                  continue;
                case "multiple":
                  f.delete(p), rl(
                    p,
                    e.multiple,
                    y,
                    o
                  );
                  continue;
                case "muted":
                  f.delete(p), rl(
                    p,
                    e.muted,
                    y,
                    o
                  );
                  continue;
                case "autoFocus":
                  f.delete("autofocus"), rl(
                    p,
                    e.autofocus,
                    y,
                    o
                  );
                  continue;
                case "data":
                  if (t !== "object") {
                    f.delete(p), d = e.getAttribute("data"), rl(
                      p,
                      d,
                      y,
                      o
                    );
                    continue;
                  }
                case "src":
                case "href":
                  if (!(y !== "" || t === "a" && p === "href" || t === "object" && p === "data")) {
                    console.error(
                      p === "src" ? 'An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.' : 'An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.',
                      p,
                      p
                    );
                    continue;
                  }
                  Oa(
                    e,
                    p,
                    p,
                    y,
                    f,
                    o
                  );
                  continue;
                case "action":
                case "formAction":
                  if (d = e.getAttribute(p), typeof y == "function") {
                    f.delete(p.toLowerCase()), p === "formAction" ? (f.delete("name"), f.delete("formenctype"), f.delete("formmethod"), f.delete("formtarget")) : (f.delete("enctype"), f.delete("method"), f.delete("target"));
                    continue;
                  } else if (d === fA) {
                    f.delete(p.toLowerCase()), rl(
                      p,
                      "function",
                      y,
                      o
                    );
                    continue;
                  }
                  Oa(
                    e,
                    p,
                    p.toLowerCase(),
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkHref":
                  Oa(
                    e,
                    p,
                    "xlink:href",
                    y,
                    f,
                    o
                  );
                  continue;
                case "contentEditable":
                  ro(
                    e,
                    p,
                    "contenteditable",
                    y,
                    f,
                    o
                  );
                  continue;
                case "spellCheck":
                  ro(
                    e,
                    p,
                    "spellcheck",
                    y,
                    f,
                    o
                  );
                  continue;
                case "draggable":
                case "autoReverse":
                case "externalResourcesRequired":
                case "focusable":
                case "preserveAlpha":
                  ro(
                    e,
                    p,
                    p,
                    y,
                    f,
                    o
                  );
                  continue;
                case "allowFullScreen":
                case "async":
                case "autoPlay":
                case "controls":
                case "default":
                case "defer":
                case "disabled":
                case "disablePictureInPicture":
                case "disableRemotePlayback":
                case "formNoValidate":
                case "hidden":
                case "loop":
                case "noModule":
                case "noValidate":
                case "open":
                case "playsInline":
                case "readOnly":
                case "required":
                case "reversed":
                case "scoped":
                case "seamless":
                case "itemScope":
                  up(
                    e,
                    p,
                    p.toLowerCase(),
                    y,
                    f,
                    o
                  );
                  continue;
                case "capture":
                case "download":
                  e: {
                    h = e;
                    var z = d = p, R = o;
                    if (f.delete(z), h = h.getAttribute(z), h === null)
                      switch (typeof y) {
                        case "undefined":
                        case "function":
                        case "symbol":
                          break e;
                        default:
                          if (y === !1) break e;
                      }
                    else if (y != null)
                      switch (typeof y) {
                        case "function":
                        case "symbol":
                          break;
                        case "boolean":
                          if (y === !0 && h === "") break e;
                          break;
                        default:
                          if (Mt(y, d), h === "" + y)
                            break e;
                      }
                    rl(
                      d,
                      h,
                      y,
                      R
                    );
                  }
                  continue;
                case "cols":
                case "rows":
                case "size":
                case "span":
                  e: {
                    if (h = e, z = d = p, R = o, f.delete(z), h = h.getAttribute(z), h === null)
                      switch (typeof y) {
                        case "undefined":
                        case "function":
                        case "symbol":
                        case "boolean":
                          break e;
                        default:
                          if (isNaN(y) || 1 > y) break e;
                      }
                    else if (y != null)
                      switch (typeof y) {
                        case "function":
                        case "symbol":
                        case "boolean":
                          break;
                        default:
                          if (!(isNaN(y) || 1 > y) && (Mt(y, d), h === "" + y))
                            break e;
                      }
                    rl(
                      d,
                      h,
                      y,
                      R
                    );
                  }
                  continue;
                case "rowSpan":
                  Sh(
                    e,
                    p,
                    "rowspan",
                    y,
                    f,
                    o
                  );
                  continue;
                case "start":
                  Sh(
                    e,
                    p,
                    p,
                    y,
                    f,
                    o
                  );
                  continue;
                case "xHeight":
                  Za(
                    e,
                    p,
                    "x-height",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkActuate":
                  Za(
                    e,
                    p,
                    "xlink:actuate",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkArcrole":
                  Za(
                    e,
                    p,
                    "xlink:arcrole",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkRole":
                  Za(
                    e,
                    p,
                    "xlink:role",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkShow":
                  Za(
                    e,
                    p,
                    "xlink:show",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkTitle":
                  Za(
                    e,
                    p,
                    "xlink:title",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xlinkType":
                  Za(
                    e,
                    p,
                    "xlink:type",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xmlBase":
                  Za(
                    e,
                    p,
                    "xml:base",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xmlLang":
                  Za(
                    e,
                    p,
                    "xml:lang",
                    y,
                    f,
                    o
                  );
                  continue;
                case "xmlSpace":
                  Za(
                    e,
                    p,
                    "xml:space",
                    y,
                    f,
                    o
                  );
                  continue;
                case "inert":
                  y !== "" || xv[p] || (xv[p] = !0, console.error(
                    "Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",
                    p
                  )), up(
                    e,
                    p,
                    p,
                    y,
                    f,
                    o
                  );
                  continue;
                default:
                  if (!(2 < p.length) || p[0] !== "o" && p[0] !== "O" || p[1] !== "n" && p[1] !== "N") {
                    h = wm(p), d = !1, i.context === Ho && t !== "svg" && t !== "math" ? f.delete(h.toLowerCase()) : (z = p.toLowerCase(), z = em.hasOwnProperty(
                      z
                    ) && em[z] || null, z !== null && z !== p && (d = !0, f.delete(z)), f.delete(h));
                    e: if (z = e, R = h, h = y, Ra(R))
                      if (z.hasAttribute(R))
                        z = z.getAttribute(
                          R
                        ), Mt(
                          h,
                          R
                        ), h = z === "" + h ? h : z;
                      else {
                        switch (typeof h) {
                          case "function":
                          case "symbol":
                            break e;
                          case "boolean":
                            if (z = R.toLowerCase().slice(0, 5), z !== "data-" && z !== "aria-")
                              break e;
                        }
                        h = h === void 0 ? void 0 : null;
                      }
                    else h = void 0;
                    d || rl(
                      p,
                      h,
                      y,
                      o
                    );
                  }
              }
          }
      return 0 < f.size && a.suppressHydrationWarning !== !0 && Va(e, f, o), Object.keys(o).length === 0 ? null : o;
    }
    function Ja(e, t) {
      switch (e.length) {
        case 0:
          return "";
        case 1:
          return e[0];
        case 2:
          return e[0] + " " + t + " " + e[1];
        default:
          return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
      }
    }
    function cp(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function gg() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), i = 0; i < a.length; i++) {
          var o = a[i], f = o.transferSize, d = o.initiatorType, h = o.duration;
          if (f && h && cp(d)) {
            for (d = 0, h = o.responseEnd, i += 1; i < a.length; i++) {
              var y = a[i], p = y.startTime;
              if (p > h) break;
              var z = y.transferSize, R = y.initiatorType;
              z && cp(R) && (y = y.responseEnd, d += z * (y < h ? 1 : (h - p) / (y - p)));
            }
            if (--i, t += 8 * (f + d) / (o.duration / 1e3), e++, 10 < e) break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
    }
    function Eh(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function zi(e) {
      switch (e) {
        case it:
          return Cm;
        case et:
          return jv;
        default:
          return Ho;
      }
    }
    function vs(e, t) {
      if (e === Ho)
        switch (t) {
          case "svg":
            return Cm;
          case "math":
            return jv;
          default:
            return Ho;
        }
      return e === Cm && t === "foreignObject" ? Ho : e;
    }
    function bs(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
    }
    function pf() {
      var e = window.event;
      return e && e.type === "popstate" ? e === g1 ? !1 : (g1 = e, !0) : (g1 = null, !1);
    }
    function gf() {
      var e = window.event;
      return e && e !== T0 ? e.type : null;
    }
    function vf() {
      var e = window.event;
      return e && e !== T0 ? e.timeStamp : -1.1;
    }
    function vg(e) {
      setTimeout(function() {
        throw e;
      });
    }
    function bg(e, t, a) {
      switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    }
    function Th() {
    }
    function op(e, t, a, i) {
      hc(e, t, a, i), e[sa] = i;
    }
    function Sg(e) {
      fu(e, "");
    }
    function nb(e, t, a) {
      e.nodeValue = a;
    }
    function Eg(e) {
      if (!e.__reactWarnedAboutChildrenConflict) {
        var t = e[sa] || null;
        if (t !== null) {
          var a = le(e);
          a !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, re(a, function() {
            console.error(
              'Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "children" text content using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.'
            );
          })) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, re(a, function() {
            console.error(
              'Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "dangerouslySetInnerHTML" using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.'
            );
          })));
        }
      }
    }
    function Di(e) {
      return e === "head";
    }
    function Tg(e, t) {
      e.removeChild(t);
    }
    function bf(e, t) {
      (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
    }
    function Ss(e, t) {
      var a = t, i = 0;
      do {
        var o = a.nextSibling;
        if (e.removeChild(a), o && o.nodeType === 8)
          if (a = o.data, a === E0 || a === Nv) {
            if (i === 0) {
              e.removeChild(o), _f(t);
              return;
            }
            i--;
          } else if (a === S0 || a === Wf || a === id || a === Mm || a === ud)
            i++;
          else if (a === sA)
            As(
              e.ownerDocument.documentElement
            );
          else if (a === hA) {
            a = e.ownerDocument.head, As(a);
            for (var f = a.firstChild; f; ) {
              var d = f.nextSibling, h = f.nodeName;
              f[qs] || h === "SCRIPT" || h === "STYLE" || h === "LINK" && f.rel.toLowerCase() === "stylesheet" || a.removeChild(f), f = d;
            }
          } else
            a === dA && As(e.ownerDocument.body);
        a = o;
      } while (a);
      _f(t);
    }
    function fp(e, t) {
      var a = e;
      e = 0;
      do {
        var i = a.nextSibling;
        if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), i && i.nodeType === 8)
          if (a = i.data, a === E0) {
            if (e === 0) break;
            e--;
          } else
            a !== S0 && a !== Wf && a !== id && a !== Mm || e++;
        a = i;
      } while (a);
    }
    function Ag(e) {
      fp(e, !0);
    }
    function Og(e) {
      e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
    }
    function _g(e) {
      e.nodeValue = "";
    }
    function zg(e) {
      fp(e, !1);
    }
    function Dg(e, t) {
      t = t[mA], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
    }
    function Ah(e, t) {
      e.nodeValue = t;
    }
    function Oh(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var a = t;
        switch (t = t.nextSibling, a.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            Oh(a), M(a);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (a.rel.toLowerCase() === "stylesheet") continue;
        }
        e.removeChild(a);
      }
    }
    function Rg(e, t, a, i) {
      for (; e.nodeType === 1; ) {
        var o = a;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
            break;
        } else if (i) {
          if (!e[qs])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (f = e.getAttribute("rel"), f === "stylesheet" && e.hasAttribute("data-precedence"))
                  break;
                if (f !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (f = e.getAttribute("src"), (f !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && f && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          Mt(o.name, "name");
          var f = o.name == null ? null : "" + o.name;
          if (o.type === "hidden" && e.getAttribute("name") === f)
            return e;
        } else return e;
        if (e = fn(e.nextSibling), e === null) break;
      }
      return null;
    }
    function xt(e, t, a) {
      if (t === "") return null;
      for (; e.nodeType !== 3; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = fn(e.nextSibling), e === null)) return null;
      return e;
    }
    function _h(e, t) {
      for (; e.nodeType !== 8; )
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = fn(e.nextSibling), e === null)) return null;
      return e;
    }
    function rp(e) {
      return e.data === Wf || e.data === id;
    }
    function zh(e) {
      return e.data === Mm || e.data === Wf && e.ownerDocument.readyState !== mE;
    }
    function ub(e, t) {
      var a = e.ownerDocument;
      if (e.data === id)
        e._reactRetry = t;
      else if (e.data !== Wf || a.readyState !== mE)
        t();
      else {
        var i = function() {
          t(), a.removeEventListener("DOMContentLoaded", i);
        };
        a.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
      }
    }
    function fn(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === S0 || t === Mm || t === Wf || t === id || t === ud || t === m1 || t === hE)
            break;
          if (t === E0 || t === Nv)
            return null;
        }
      }
      return e;
    }
    function Mg(e) {
      if (e.nodeType === 1) {
        for (var t = e.nodeName.toLowerCase(), a = {}, i = e.attributes, o = 0; o < i.length; o++) {
          var f = i[o];
          a[fo(f.name)] = f.name.toLowerCase() === "style" ? Wn(e) : f.value;
        }
        return { type: t, props: a };
      }
      return e.nodeType === 8 ? e.data === ud ? { type: "Activity", props: {} } : { type: "Suspense", props: {} } : e.nodeValue;
    }
    function Es(e, t, a) {
      return a === null || a[rA] !== !0 ? (e.nodeValue === t ? e = null : (t = _i(t), e = _i(e.nodeValue) === t ? null : e.nodeValue), e) : null;
    }
    function mc(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === E0 || a === Nv) {
            if (t === 0)
              return fn(e.nextSibling);
            t--;
          } else
            a !== S0 && a !== Mm && a !== Wf && a !== id && a !== ud || t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function Dh(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var a = e.data;
          if (a === S0 || a === Mm || a === Wf || a === id || a === ud) {
            if (t === 0) return e;
            t--;
          } else
            a !== E0 && a !== Nv || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function Rh(e) {
      _f(e);
    }
    function sp(e) {
      _f(e);
    }
    function yc(e) {
      _f(e);
    }
    function Fn(e, t, a, i, o) {
      switch (o && pd(e, i.ancestorInfo), t = Eh(a), e) {
        case "html":
          if (e = t.documentElement, !e)
            throw Error(
              "React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        case "head":
          if (e = t.head, !e)
            throw Error(
              "React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        case "body":
          if (e = t.body, !e)
            throw Error(
              "React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page."
            );
          return e;
        default:
          throw Error(
            "resolveSingletonInstance was called with an element type that is not supported. This is a bug in React."
          );
      }
    }
    function Ts(e, t, a, i) {
      if (!a[Bn] && le(a)) {
        var o = a.tagName.toLowerCase();
        console.error(
          "You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.",
          o,
          o,
          o
        );
      }
      switch (e) {
        case "html":
        case "head":
        case "body":
          break;
        default:
          console.error(
            "acquireSingletonInstance was called with an element type that is not supported. This is a bug in React."
          );
      }
      for (o = a.attributes; o.length; )
        a.removeAttributeNode(o[0]);
      st(a, e, t), a[Pl] = i, a[sa] = t;
    }
    function As(e) {
      for (var t = e.attributes; t.length; )
        e.removeAttributeNode(t[0]);
      M(e);
    }
    function Os(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
    }
    function dp(e, t, a) {
      var i = Um;
      if (i && typeof t == "string" && t) {
        var o = Kt(t);
        o = 'link[rel="' + e + '"][href="' + o + '"]', typeof a == "string" && (o += '[crossorigin="' + a + '"]'), SE.has(o) || (SE.add(o), e = { rel: e, crossOrigin: a, href: t }, i.querySelector(o) === null && (t = i.createElement("link"), st(t, "link", e), ge(t), i.head.appendChild(t)));
      }
    }
    function hp(e, t, a, i) {
      var o = (o = xn.current) ? Os(o) : null;
      if (!o)
        throw Error(
          '"resourceRoot" was expected to exist. This is a bug in React.'
        );
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof a.precedence == "string" && typeof a.href == "string" ? (a = Sf(a.href), t = je(o).hoistableStyles, i = t.get(a), i || (i = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, i)), i) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
            e = Sf(a.href);
            var f = je(o).hoistableStyles, d = f.get(e);
            if (!d && (o = o.ownerDocument || o, d = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: od, preload: null }
            }, f.set(e, d), (f = o.querySelector(
              so(e)
            )) && !f._p && (d.instance = f, d.state.loading = A0 | ni), !ui.has(e))) {
              var h = {
                rel: "preload",
                as: "style",
                href: a.href,
                crossOrigin: a.crossOrigin,
                integrity: a.integrity,
                media: a.media,
                hrefLang: a.hrefLang,
                referrerPolicy: a.referrerPolicy
              };
              ui.set(e, h), f || Cg(
                o,
                e,
                h,
                d.state
              );
            }
            if (t && i === null)
              throw a = `

  - ` + _s(t) + `
  + ` + _s(a), Error(
                "Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + a
              );
            return d;
          }
          if (t && i !== null)
            throw a = `

  - ` + _s(t) + `
  + ` + _s(a), Error(
              "Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + a
            );
          return null;
        case "script":
          return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (a = Ef(a), t = je(o).hoistableScripts, i = t.get(a), i || (i = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, t.set(a, i)), i) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(
            'getResource encountered a type it did not expect: "' + e + '". this is a bug in React.'
          );
      }
    }
    function _s(e) {
      var t = 0, a = "<link";
      return typeof e.rel == "string" ? (t++, a += ' rel="' + e.rel + '"') : Pn.call(e, "rel") && (t++, a += ' rel="' + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + '"'), typeof e.href == "string" ? (t++, a += ' href="' + e.href + '"') : Pn.call(e, "href") && (t++, a += ' href="' + (e.href === null ? "null" : "invalid type " + typeof e.href) + '"'), typeof e.precedence == "string" ? (t++, a += ' precedence="' + e.precedence + '"') : Pn.call(e, "precedence") && (t++, a += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (a += " ..."), a + " />";
    }
    function Sf(e) {
      return 'href="' + Kt(e) + '"';
    }
    function so(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function mp(e) {
      return Je({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      });
    }
    function Cg(e, t, a, i) {
      e.querySelector(
        'link[rel="preload"][as="style"][' + t + "]"
      ) ? i.loading = A0 : (t = e.createElement("link"), i.preload = t, t.addEventListener("load", function() {
        return i.loading |= A0;
      }), t.addEventListener("error", function() {
        return i.loading |= vE;
      }), st(t, "link", a), ge(t), e.head.appendChild(t));
    }
    function Ef(e) {
      return '[src="' + Kt(e) + '"]';
    }
    function ho(e) {
      return "script[async]" + e;
    }
    function Mh(e, t, a) {
      if (t.count++, t.instance === null)
        switch (t.type) {
          case "style":
            var i = e.querySelector(
              'style[data-href~="' + Kt(a.href) + '"]'
            );
            if (i)
              return t.instance = i, ge(i), i;
            var o = Je({}, a, {
              "data-href": a.href,
              "data-precedence": a.precedence,
              href: null,
              precedence: null
            });
            return i = (e.ownerDocument || e).createElement("style"), ge(i), st(i, "style", o), Ch(i, a.precedence, e), t.instance = i;
          case "stylesheet":
            o = Sf(a.href);
            var f = e.querySelector(
              so(o)
            );
            if (f)
              return t.state.loading |= ni, t.instance = f, ge(f), f;
            i = mp(a), (o = ui.get(o)) && yp(i, o), f = (e.ownerDocument || e).createElement("link"), ge(f);
            var d = f;
            return d._p = new Promise(function(h, y) {
              d.onload = h, d.onerror = y;
            }), st(f, "link", i), t.state.loading |= ni, Ch(f, a.precedence, e), t.instance = f;
          case "script":
            return f = Ef(a.src), (o = e.querySelector(
              ho(f)
            )) ? (t.instance = o, ge(o), o) : (i = a, (o = ui.get(f)) && (i = Je({}, a), mo(i, o)), e = e.ownerDocument || e, o = e.createElement("script"), ge(o), st(o, "link", i), e.head.appendChild(o), t.instance = o);
          case "void":
            return null;
          default:
            throw Error(
              'acquireResource encountered a resource type it did not expect: "' + t.type + '". this is a bug in React.'
            );
        }
      else
        t.type === "stylesheet" && (t.state.loading & ni) === od && (i = t.instance, t.state.loading |= ni, Ch(i, a.precedence, e));
      return t.instance;
    }
    function Ch(e, t, a) {
      for (var i = a.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), o = i.length ? i[i.length - 1] : null, f = o, d = 0; d < i.length; d++) {
        var h = i[d];
        if (h.dataset.precedence === t) f = h;
        else if (f !== o) break;
      }
      f ? f.parentNode.insertBefore(e, f.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
    }
    function yp(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
    }
    function mo(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
    }
    function Ug(e, t, a) {
      if (Bv === null) {
        var i = /* @__PURE__ */ new Map(), o = Bv = /* @__PURE__ */ new Map();
        o.set(a, i);
      } else
        o = Bv, i = o.get(a), i || (i = /* @__PURE__ */ new Map(), o.set(a, i));
      if (i.has(e)) return i;
      for (i.set(e, null), a = a.getElementsByTagName(e), o = 0; o < a.length; o++) {
        var f = a[o];
        if (!(f[qs] || f[Pl] || e === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== it) {
          var d = f.getAttribute(t) || "";
          d = e + d;
          var h = i.get(d);
          h ? h.push(f) : i.set(d, [f]);
        }
      }
      return i;
    }
    function pp(e, t, a) {
      e = e.ownerDocument || e, e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null
      );
    }
    function ut(e, t, a) {
      var i = !a.ancestorInfo.containerTagInScope;
      if (a.context === Cm || t.itemProp != null)
        return !i || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error(
          "Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.",
          e,
          e
        ), !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
            i && console.error(
              'Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.'
            );
            break;
          }
          return !0;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
            if (t.rel === "stylesheet" && typeof t.precedence == "string") {
              e = t.href;
              var o = t.onError, f = t.disabled;
              a = [], t.onLoad && a.push("`onLoad`"), o && a.push("`onError`"), f != null && a.push("`disabled`"), o = Ja(a, "and"), o += a.length === 1 ? " prop" : " props", f = a.length === 1 ? "an " + o : "the " + o, a.length && console.error(
                'React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.',
                e,
                f,
                o
              );
            }
            i && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error(
              "Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag"
            ) : (t.onError || t.onLoad) && console.error(
              "Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."
            ));
            break;
          }
          switch (t.rel) {
            case "stylesheet":
              return e = t.precedence, t = t.disabled, typeof e != "string" && i && console.error(
                'Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.'
              ), typeof e == "string" && t == null;
            default:
              return !0;
          }
        case "script":
          if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
            i && (e ? t.onLoad || t.onError ? console.error(
              "Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."
            ) : console.error(
              "Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>."
            ) : console.error(
              'Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.'
            ));
            break;
          }
          return !0;
        case "noscript":
        case "template":
          i && console.error(
            "Cannot render <%s> outside the main document. Try moving it into the root <head> tag.",
            e
          );
      }
      return !1;
    }
    function Uh(e) {
      return !(e.type === "stylesheet" && (e.state.loading & bE) === od);
    }
    function Hh(e, t, a, i) {
      if (a.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (a.state.loading & ni) === od) {
        if (a.instance === null) {
          var o = Sf(i.href), f = t.querySelector(
            so(o)
          );
          if (f) {
            t = f._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = zs.bind(e), t.then(e, e)), a.state.loading |= ni, a.instance = f, ge(f);
            return;
          }
          f = t.ownerDocument || t, i = mp(i), (o = ui.get(o)) && yp(i, o), f = f.createElement("link"), ge(f);
          var d = f;
          d._p = new Promise(function(h, y) {
            d.onload = h, d.onerror = y;
          }), st(f, "link", i), a.instance = f;
        }
        e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & bE) === od && (e.count++, a = zs.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
      }
    }
    function gp(e, t) {
      return e.stylesheets && e.count === 0 && Tf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
        var i = setTimeout(function() {
          if (e.stylesheets && Tf(e, e.stylesheets), e.unsuspend) {
            var f = e.unsuspend;
            e.unsuspend = null, f();
          }
        }, gA + t);
        0 < e.imgBytes && b1 === 0 && (b1 = 125 * gg() * bA);
        var o = setTimeout(
          function() {
            if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Tf(e, e.stylesheets), e.unsuspend)) {
              var f = e.unsuspend;
              e.unsuspend = null, f();
            }
          },
          (e.imgBytes > b1 ? 50 : vA) + t
        );
        return e.unsuspend = a, function() {
          e.unsuspend = null, clearTimeout(i), clearTimeout(o);
        };
      } : null;
    }
    function zs() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets)
          Tf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e();
        }
      }
    }
    function Tf(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, qv = /* @__PURE__ */ new Map(), t.forEach(Ds, e), qv = null, zs.call(e));
    }
    function Ds(e, t) {
      if (!(t.state.loading & ni)) {
        var a = qv.get(e);
        if (a) var i = a.get(S1);
        else {
          a = /* @__PURE__ */ new Map(), qv.set(e, a);
          for (var o = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), f = 0; f < o.length; f++) {
            var d = o[f];
            (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (a.set(d.dataset.precedence, d), i = d);
          }
          i && a.set(S1, i);
        }
        o = t.instance, d = o.getAttribute("data-precedence"), f = a.get(d) || i, f === i && a.set(S1, o), a.set(d, o), this.count++, i = zs.bind(this), o.addEventListener("load", i), o.addEventListener("error", i), f ? f.parentNode.insertBefore(o, f.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= ni;
      }
    }
    function xh(e, t, a, i, o, f, d, h, y) {
      for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = cd, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wi(0), this.hiddenUpdates = wi(null), this.identifierPrefix = i, this.onUncaughtError = o, this.onCaughtError = f, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = y, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
      this._debugRootType = a ? "hydrateRoot()" : "createRoot()";
    }
    function Hg(e, t, a, i, o, f, d, h, y, p, z, R) {
      return e = new xh(
        e,
        t,
        a,
        d,
        y,
        p,
        z,
        R,
        h
      ), t = LT, f === !0 && (t |= $a | Hi), t |= $e, f = x(3, null, null, t), e.current = f, f.stateNode = e, t = iy(), wc(t), e.pooledCache = t, wc(t), f.memoizedState = {
        element: i,
        isDehydrated: a,
        cache: t
      }, Au(f), e;
    }
    function vp(e) {
      return e ? (e = jf, e) : jf;
    }
    function bp(e, t, a, i, o, f) {
      if (ra && typeof ra.onScheduleFiberRoot == "function")
        try {
          ra.onScheduleFiberRoot(Ui, i, a);
        } catch (d) {
          Ju || (Ju = !0, console.error(
            "React instrumentation encountered an error: %o",
            d
          ));
        }
      o = vp(o), i.context === null ? i.context = o : i.pendingContext = o, Nn && rn !== null && !OE && (OE = !0, console.error(
        `Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`,
        de(rn) || "Unknown"
      )), i = Ou(t), i.payload = { element: a }, f = f === void 0 ? null : f, f !== null && (typeof f != "function" && console.error(
        "Expected the last optional `callback` argument to be a function. Instead received: %s.",
        f
      ), i.callback = f), a = va(e, i, t), a !== null && (Xn(t, "root.render()", null), al(a, e, t), Wo(a, e, t));
    }
    function xg(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var a = e.retryLane;
        e.retryLane = a !== 0 && a < t ? a : t;
      }
    }
    function Nh(e, t) {
      xg(e, t), (e = e.alternate) && xg(e, t);
    }
    function Sp(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Ll(e, 67108864);
        t !== null && al(t, e, 67108864), Nh(e, 67108864);
      }
    }
    function Nt(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = $l(e);
        t = vl(t);
        var a = Ll(e, t);
        a !== null && al(a, e, t), Nh(e, t);
      }
    }
    function Ep() {
      return rn;
    }
    function kl(e, t, a, i) {
      var o = X.T;
      X.T = null;
      var f = Rt.p;
      try {
        Rt.p = Dl, jh(e, t, a, i);
      } finally {
        Rt.p = f, X.T = o;
      }
    }
    function ib(e, t, a, i) {
      var o = X.T;
      X.T = null;
      var f = Rt.p;
      try {
        Rt.p = Il, jh(e, t, a, i);
      } finally {
        Rt.p = f, X.T = o;
      }
    }
    function jh(e, t, a, i) {
      if (Gv) {
        var o = Tp(i);
        if (o === null)
          Ft(
            e,
            t,
            i,
            wv,
            a
          ), Ms(e, i);
        else if (Ng(
          o,
          e,
          t,
          a,
          i
        ))
          i.stopPropagation();
        else if (Ms(e, i), t & 4 && -1 < EA.indexOf(e)) {
          for (; o !== null; ) {
            var f = le(o);
            if (f !== null)
              switch (f.tag) {
                case 3:
                  if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                    var d = cu(f.pendingLanes);
                    if (d !== 0) {
                      var h = f;
                      for (h.pendingLanes |= 2, h.entangledLanes |= 2; d; ) {
                        var y = 1 << 31 - Fl(d);
                        h.entanglements[1] |= y, d &= ~y;
                      }
                      Aa(f), (vt & (ta | nu)) === ma && (Tv = dl() + IS, yf(0));
                    }
                  }
                  break;
                case 31:
                case 13:
                  h = Ll(f, 2), h !== null && al(h, f, 2), no(), Nh(f, 2);
              }
            if (f = Tp(i), f === null && Ft(
              e,
              t,
              i,
              wv,
              a
            ), f === o) break;
            o = f;
          }
          o !== null && i.stopPropagation();
        } else
          Ft(
            e,
            t,
            i,
            null,
            a
          );
      }
    }
    function Tp(e) {
      return e = mr(e), Rs(e);
    }
    function Rs(e) {
      if (wv = null, e = P(e), e !== null) {
        var t = Fe(e);
        if (t === null) e = null;
        else {
          var a = t.tag;
          if (a === 13) {
            if (e = St(t), e !== null) return e;
            e = null;
          } else if (a === 31) {
            if (e = Ie(t), e !== null) return e;
            e = null;
          } else if (a === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return wv = e, null;
    }
    function Bh(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return Dl;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return Il;
        case "message":
          switch (sb()) {
            case $h:
              return Dl;
            case kh:
              return Il;
            case vo:
            case Gg:
              return sn;
            case js:
              return pc;
            default:
              return sn;
          }
        default:
          return sn;
      }
    }
    function Ms(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Ff = null;
          break;
        case "dragenter":
        case "dragleave":
          If = null;
          break;
        case "mouseover":
        case "mouseout":
          Pf = null;
          break;
        case "pointerover":
        case "pointerout":
          _0.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          z0.delete(t.pointerId);
      }
    }
    function Af(e, t, a, i, o, f) {
      return e === null || e.nativeEvent !== f ? (e = {
        blockedOn: t,
        domEventName: a,
        eventSystemFlags: i,
        nativeEvent: f,
        targetContainers: [o]
      }, t !== null && (t = le(t), t !== null && Sp(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
    }
    function Ng(e, t, a, i, o) {
      switch (t) {
        case "focusin":
          return Ff = Af(
            Ff,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "dragenter":
          return If = Af(
            If,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "mouseover":
          return Pf = Af(
            Pf,
            e,
            t,
            a,
            i,
            o
          ), !0;
        case "pointerover":
          var f = o.pointerId;
          return _0.set(
            f,
            Af(
              _0.get(f) || null,
              e,
              t,
              a,
              i,
              o
            )
          ), !0;
        case "gotpointercapture":
          return f = o.pointerId, z0.set(
            f,
            Af(
              z0.get(f) || null,
              e,
              t,
              a,
              i,
              o
            )
          ), !0;
      }
      return !1;
    }
    function qh(e) {
      var t = P(e.target);
      if (t !== null) {
        var a = Fe(t);
        if (a !== null) {
          if (t = a.tag, t === 13) {
            if (t = St(a), t !== null) {
              e.blockedOn = t, g(e.priority, function() {
                Nt(a);
              });
              return;
            }
          } else if (t === 31) {
            if (t = Ie(a), t !== null) {
              e.blockedOn = t, g(e.priority, function() {
                Nt(a);
              });
              return;
            }
          } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Of(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var a = Tp(e.nativeEvent);
        if (a === null) {
          a = e.nativeEvent;
          var i = new a.constructor(
            a.type,
            a
          ), o = i;
          Bp !== null && console.error(
            "Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."
          ), Bp = o, a.target.dispatchEvent(i), Bp === null && console.error(
            "Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."
          ), Bp = null;
        } else
          return t = le(a), t !== null && Sp(t), e.blockedOn = a, !1;
        t.shift();
      }
      return !0;
    }
    function jg(e, t, a) {
      Of(e) && a.delete(t);
    }
    function Bg() {
      E1 = !1, Ff !== null && Of(Ff) && (Ff = null), If !== null && Of(If) && (If = null), Pf !== null && Of(Pf) && (Pf = null), _0.forEach(jg), z0.forEach(jg);
    }
    function Yh(e, t) {
      e.blockedOn === t && (e.blockedOn = null, E1 || (E1 = !0, sl.unstable_scheduleCallback(
        sl.unstable_NormalPriority,
        Bg
      )));
    }
    function Ap(e) {
      Xv !== e && (Xv = e, sl.unstable_scheduleCallback(
        sl.unstable_NormalPriority,
        function() {
          Xv === e && (Xv = null);
          for (var t = 0; t < e.length; t += 3) {
            var a = e[t], i = e[t + 1], o = e[t + 2];
            if (typeof i != "function") {
              if (Rs(i || a) === null)
                continue;
              break;
            }
            var f = le(a);
            f !== null && (e.splice(t, 3), t -= 3, a = {
              pending: !0,
              data: o,
              method: a.method,
              action: i
            }, Object.freeze(a), lf(
              f,
              a,
              i,
              o
            ));
          }
        }
      ));
    }
    function _f(e) {
      function t(y) {
        return Yh(y, e);
      }
      Ff !== null && Yh(Ff, e), If !== null && Yh(If, e), Pf !== null && Yh(Pf, e), _0.forEach(t), z0.forEach(t);
      for (var a = 0; a < er.length; a++) {
        var i = er[a];
        i.blockedOn === e && (i.blockedOn = null);
      }
      for (; 0 < er.length && (a = er[0], a.blockedOn === null); )
        qh(a), a.blockedOn === null && er.shift();
      if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
        for (i = 0; i < a.length; i += 3) {
          var o = a[i], f = a[i + 1], d = o[sa] || null;
          if (typeof f == "function")
            d || Ap(a);
          else if (d) {
            var h = null;
            if (f && f.hasAttribute("formAction")) {
              if (o = f, d = f[sa] || null)
                h = d.formAction;
              else if (Rs(o) !== null) continue;
            } else h = d.action;
            typeof h == "function" ? a[i + 1] = h : (a.splice(i, 3), i -= 3), Ap(a);
          }
        }
    }
    function qg() {
      function e(f) {
        f.canIntercept && f.info === "react-transition" && f.intercept({
          handler: function() {
            return new Promise(function(d) {
              return o = d;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function t() {
        o !== null && (o(), o = null), i || setTimeout(a, 20);
      }
      function a() {
        if (!i && !navigation.transition) {
          var f = navigation.currentEntry;
          f && f.url != null && navigation.navigate(f.url, {
            state: f.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var i = !1, o = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
          i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener(
            "navigatesuccess",
            t
          ), navigation.removeEventListener(
            "navigateerror",
            t
          ), o !== null && (o(), o = null);
        };
      }
    }
    function Vu(e) {
      this._internalRoot = e;
    }
    function Cs(e) {
      this._internalRoot = e;
    }
    function Op(e) {
      e[Bn] && (e._reactRootContainer ? console.error(
        "You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported."
      ) : console.error(
        "You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."
      ));
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var sl = PE(), _p = xm(), cb = eT(), Je = Object.assign, zp = Symbol.for("react.element"), Hn = Symbol.for("react.transitional.element"), zf = Symbol.for("react.portal"), Wl = Symbol.for("react.fragment"), Df = Symbol.for("react.strict_mode"), Gh = Symbol.for("react.profiler"), wh = Symbol.for("react.consumer"), In = Symbol.for("react.context"), Ri = Symbol.for("react.forward_ref"), Ka = Symbol.for("react.suspense"), Xh = Symbol.for("react.suspense_list"), yo = Symbol.for("react.memo"), pl = Symbol.for("react.lazy"), Dp = Symbol.for("react.activity"), ob = Symbol.for("react.memo_cache_sentinel"), po = Symbol.iterator, Yg = Symbol.for("react.client.reference"), zl = Array.isArray, X = _p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Rt = cb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, fb = Object.freeze({
      pending: !1,
      data: null,
      method: null,
      action: null
    }), Rp = [], Mp = [], Mi = -1, Ci = Ot(null), Zu = Ot(null), xn = Ot(null), Us = Ot(null), Hs = 0, go, Rf, Cp, xs, Qh, Lh, Ns;
    O.__reactDisabledLog = !0;
    var Vh, Up, Hp = !1, Zh = new (typeof WeakMap == "function" ? WeakMap : Map)(), rn = null, Nn = !1, Pn = Object.prototype.hasOwnProperty, Mf = sl.unstable_scheduleCallback, Jh = sl.unstable_cancelCallback, Kh = sl.unstable_shouldYield, rb = sl.unstable_requestPaint, dl = sl.unstable_now, sb = sl.unstable_getCurrentPriorityLevel, $h = sl.unstable_ImmediatePriority, kh = sl.unstable_UserBlockingPriority, vo = sl.unstable_NormalPriority, Gg = sl.unstable_LowPriority, js = sl.unstable_IdlePriority, wg = sl.log, Xg = sl.unstable_setDisableYieldValue, Ui = null, ra = null, Ju = !1, jn = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Fl = Math.clz32 ? Math.clz32 : jo, Wh = Math.log, xp = Math.LN2, Bs = 256, Cf = 262144, eu = 4194304, Dl = 2, Il = 8, sn = 32, pc = 268435456, _a = Math.random().toString(36).slice(2), Pl = "__reactFiber$" + _a, sa = "__reactProps$" + _a, Bn = "__reactContainer$" + _a, Np = "__reactEvents$" + _a, Qg = "__reactListeners$" + _a, Fh = "__reactHandles$" + _a, jp = "__reactResources$" + _a, qs = "__reactMarker$" + _a, Ys = /* @__PURE__ */ new Set(), Ku = {}, Ih = {}, Uf = {
      button: !0,
      checkbox: !0,
      image: !0,
      hidden: !0,
      radio: !0,
      reset: !0,
      submit: !0
    }, Lg = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), Ph = {}, Gs = {}, Vg = /[\n"\\]/g, Zg = !1, ws = !1, l = !1, n = !1, u = !1, c = !1, r = ["value", "defaultValue"], s = !1, m = /["'&<>\n\t]|^\s|\s$/, v = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(
      " "
    ), T = "applet caption html table td th marquee object template foreignObject desc title".split(
      " "
    ), N = T.concat(["button"]), J = "dd dt li option optgroup p rp rt".split(" "), F = {
      current: null,
      formTag: null,
      aTagInScope: null,
      buttonTagInScope: null,
      nobrTagInScope: null,
      pTagInButtonScope: null,
      listItemTagAutoclosing: null,
      dlItemTagAutoclosing: null,
      containerTagInScope: null,
      implicitRootScope: !1
    }, B = {}, w = {
      animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(
        " "
      ),
      background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(
        " "
      ),
      backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
      border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(
        " "
      ),
      borderBlockEnd: [
        "borderBlockEndColor",
        "borderBlockEndStyle",
        "borderBlockEndWidth"
      ],
      borderBlockStart: [
        "borderBlockStartColor",
        "borderBlockStartStyle",
        "borderBlockStartWidth"
      ],
      borderBottom: [
        "borderBottomColor",
        "borderBottomStyle",
        "borderBottomWidth"
      ],
      borderColor: [
        "borderBottomColor",
        "borderLeftColor",
        "borderRightColor",
        "borderTopColor"
      ],
      borderImage: [
        "borderImageOutset",
        "borderImageRepeat",
        "borderImageSlice",
        "borderImageSource",
        "borderImageWidth"
      ],
      borderInlineEnd: [
        "borderInlineEndColor",
        "borderInlineEndStyle",
        "borderInlineEndWidth"
      ],
      borderInlineStart: [
        "borderInlineStartColor",
        "borderInlineStartStyle",
        "borderInlineStartWidth"
      ],
      borderLeft: ["borderLeftColor", "borderLeftStyle", "borderLeftWidth"],
      borderRadius: [
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
        "borderTopLeftRadius",
        "borderTopRightRadius"
      ],
      borderRight: [
        "borderRightColor",
        "borderRightStyle",
        "borderRightWidth"
      ],
      borderStyle: [
        "borderBottomStyle",
        "borderLeftStyle",
        "borderRightStyle",
        "borderTopStyle"
      ],
      borderTop: ["borderTopColor", "borderTopStyle", "borderTopWidth"],
      borderWidth: [
        "borderBottomWidth",
        "borderLeftWidth",
        "borderRightWidth",
        "borderTopWidth"
      ],
      columnRule: ["columnRuleColor", "columnRuleStyle", "columnRuleWidth"],
      columns: ["columnCount", "columnWidth"],
      flex: ["flexBasis", "flexGrow", "flexShrink"],
      flexFlow: ["flexDirection", "flexWrap"],
      font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(
        " "
      ),
      fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(
        " "
      ),
      gap: ["columnGap", "rowGap"],
      grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(
        " "
      ),
      gridArea: [
        "gridColumnEnd",
        "gridColumnStart",
        "gridRowEnd",
        "gridRowStart"
      ],
      gridColumn: ["gridColumnEnd", "gridColumnStart"],
      gridColumnGap: ["columnGap"],
      gridGap: ["columnGap", "rowGap"],
      gridRow: ["gridRowEnd", "gridRowStart"],
      gridRowGap: ["rowGap"],
      gridTemplate: [
        "gridTemplateAreas",
        "gridTemplateColumns",
        "gridTemplateRows"
      ],
      listStyle: ["listStyleImage", "listStylePosition", "listStyleType"],
      margin: ["marginBottom", "marginLeft", "marginRight", "marginTop"],
      marker: ["markerEnd", "markerMid", "markerStart"],
      mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(
        " "
      ),
      maskPosition: ["maskPositionX", "maskPositionY"],
      outline: ["outlineColor", "outlineStyle", "outlineWidth"],
      overflow: ["overflowX", "overflowY"],
      padding: ["paddingBottom", "paddingLeft", "paddingRight", "paddingTop"],
      placeContent: ["alignContent", "justifyContent"],
      placeItems: ["alignItems", "justifyItems"],
      placeSelf: ["alignSelf", "justifySelf"],
      textDecoration: [
        "textDecorationColor",
        "textDecorationLine",
        "textDecorationStyle"
      ],
      textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
      transition: [
        "transitionDelay",
        "transitionDuration",
        "transitionProperty",
        "transitionTimingFunction"
      ],
      wordWrap: ["overflowWrap"]
    }, ye = /([A-Z])/g, De = /^ms-/, qt = /^(?:webkit|moz|o)[A-Z]/, C = /^-ms-/, D = /-(.)/g, H = /;\s*$/, $ = {}, Ee = {}, gt = !1, ve = !1, Ve = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    ), et = "http://www.w3.org/1998/Math/MathML", it = "http://www.w3.org/2000/svg", gc = /* @__PURE__ */ new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"]
    ]), em = {
      accept: "accept",
      acceptcharset: "acceptCharset",
      "accept-charset": "acceptCharset",
      accesskey: "accessKey",
      action: "action",
      allowfullscreen: "allowFullScreen",
      alt: "alt",
      as: "as",
      async: "async",
      autocapitalize: "autoCapitalize",
      autocomplete: "autoComplete",
      autocorrect: "autoCorrect",
      autofocus: "autoFocus",
      autoplay: "autoPlay",
      autosave: "autoSave",
      capture: "capture",
      cellpadding: "cellPadding",
      cellspacing: "cellSpacing",
      challenge: "challenge",
      charset: "charSet",
      checked: "checked",
      children: "children",
      cite: "cite",
      class: "className",
      classid: "classID",
      classname: "className",
      cols: "cols",
      colspan: "colSpan",
      content: "content",
      contenteditable: "contentEditable",
      contextmenu: "contextMenu",
      controls: "controls",
      controlslist: "controlsList",
      coords: "coords",
      crossorigin: "crossOrigin",
      dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
      data: "data",
      datetime: "dateTime",
      default: "default",
      defaultchecked: "defaultChecked",
      defaultvalue: "defaultValue",
      defer: "defer",
      dir: "dir",
      disabled: "disabled",
      disablepictureinpicture: "disablePictureInPicture",
      disableremoteplayback: "disableRemotePlayback",
      download: "download",
      draggable: "draggable",
      enctype: "encType",
      enterkeyhint: "enterKeyHint",
      fetchpriority: "fetchPriority",
      for: "htmlFor",
      form: "form",
      formmethod: "formMethod",
      formaction: "formAction",
      formenctype: "formEncType",
      formnovalidate: "formNoValidate",
      formtarget: "formTarget",
      frameborder: "frameBorder",
      headers: "headers",
      height: "height",
      hidden: "hidden",
      high: "high",
      href: "href",
      hreflang: "hrefLang",
      htmlfor: "htmlFor",
      httpequiv: "httpEquiv",
      "http-equiv": "httpEquiv",
      icon: "icon",
      id: "id",
      imagesizes: "imageSizes",
      imagesrcset: "imageSrcSet",
      inert: "inert",
      innerhtml: "innerHTML",
      inputmode: "inputMode",
      integrity: "integrity",
      is: "is",
      itemid: "itemID",
      itemprop: "itemProp",
      itemref: "itemRef",
      itemscope: "itemScope",
      itemtype: "itemType",
      keyparams: "keyParams",
      keytype: "keyType",
      kind: "kind",
      label: "label",
      lang: "lang",
      list: "list",
      loop: "loop",
      low: "low",
      manifest: "manifest",
      marginwidth: "marginWidth",
      marginheight: "marginHeight",
      max: "max",
      maxlength: "maxLength",
      media: "media",
      mediagroup: "mediaGroup",
      method: "method",
      min: "min",
      minlength: "minLength",
      multiple: "multiple",
      muted: "muted",
      name: "name",
      nomodule: "noModule",
      nonce: "nonce",
      novalidate: "noValidate",
      open: "open",
      optimum: "optimum",
      pattern: "pattern",
      placeholder: "placeholder",
      playsinline: "playsInline",
      poster: "poster",
      preload: "preload",
      profile: "profile",
      radiogroup: "radioGroup",
      readonly: "readOnly",
      referrerpolicy: "referrerPolicy",
      rel: "rel",
      required: "required",
      reversed: "reversed",
      role: "role",
      rows: "rows",
      rowspan: "rowSpan",
      sandbox: "sandbox",
      scope: "scope",
      scoped: "scoped",
      scrolling: "scrolling",
      seamless: "seamless",
      selected: "selected",
      shape: "shape",
      size: "size",
      sizes: "sizes",
      span: "span",
      spellcheck: "spellCheck",
      src: "src",
      srcdoc: "srcDoc",
      srclang: "srcLang",
      srcset: "srcSet",
      start: "start",
      step: "step",
      style: "style",
      summary: "summary",
      tabindex: "tabIndex",
      target: "target",
      title: "title",
      type: "type",
      usemap: "useMap",
      value: "value",
      width: "width",
      wmode: "wmode",
      wrap: "wrap",
      about: "about",
      accentheight: "accentHeight",
      "accent-height": "accentHeight",
      accumulate: "accumulate",
      additive: "additive",
      alignmentbaseline: "alignmentBaseline",
      "alignment-baseline": "alignmentBaseline",
      allowreorder: "allowReorder",
      alphabetic: "alphabetic",
      amplitude: "amplitude",
      arabicform: "arabicForm",
      "arabic-form": "arabicForm",
      ascent: "ascent",
      attributename: "attributeName",
      attributetype: "attributeType",
      autoreverse: "autoReverse",
      azimuth: "azimuth",
      basefrequency: "baseFrequency",
      baselineshift: "baselineShift",
      "baseline-shift": "baselineShift",
      baseprofile: "baseProfile",
      bbox: "bbox",
      begin: "begin",
      bias: "bias",
      by: "by",
      calcmode: "calcMode",
      capheight: "capHeight",
      "cap-height": "capHeight",
      clip: "clip",
      clippath: "clipPath",
      "clip-path": "clipPath",
      clippathunits: "clipPathUnits",
      cliprule: "clipRule",
      "clip-rule": "clipRule",
      color: "color",
      colorinterpolation: "colorInterpolation",
      "color-interpolation": "colorInterpolation",
      colorinterpolationfilters: "colorInterpolationFilters",
      "color-interpolation-filters": "colorInterpolationFilters",
      colorprofile: "colorProfile",
      "color-profile": "colorProfile",
      colorrendering: "colorRendering",
      "color-rendering": "colorRendering",
      contentscripttype: "contentScriptType",
      contentstyletype: "contentStyleType",
      cursor: "cursor",
      cx: "cx",
      cy: "cy",
      d: "d",
      datatype: "datatype",
      decelerate: "decelerate",
      descent: "descent",
      diffuseconstant: "diffuseConstant",
      direction: "direction",
      display: "display",
      divisor: "divisor",
      dominantbaseline: "dominantBaseline",
      "dominant-baseline": "dominantBaseline",
      dur: "dur",
      dx: "dx",
      dy: "dy",
      edgemode: "edgeMode",
      elevation: "elevation",
      enablebackground: "enableBackground",
      "enable-background": "enableBackground",
      end: "end",
      exponent: "exponent",
      externalresourcesrequired: "externalResourcesRequired",
      fill: "fill",
      fillopacity: "fillOpacity",
      "fill-opacity": "fillOpacity",
      fillrule: "fillRule",
      "fill-rule": "fillRule",
      filter: "filter",
      filterres: "filterRes",
      filterunits: "filterUnits",
      floodopacity: "floodOpacity",
      "flood-opacity": "floodOpacity",
      floodcolor: "floodColor",
      "flood-color": "floodColor",
      focusable: "focusable",
      fontfamily: "fontFamily",
      "font-family": "fontFamily",
      fontsize: "fontSize",
      "font-size": "fontSize",
      fontsizeadjust: "fontSizeAdjust",
      "font-size-adjust": "fontSizeAdjust",
      fontstretch: "fontStretch",
      "font-stretch": "fontStretch",
      fontstyle: "fontStyle",
      "font-style": "fontStyle",
      fontvariant: "fontVariant",
      "font-variant": "fontVariant",
      fontweight: "fontWeight",
      "font-weight": "fontWeight",
      format: "format",
      from: "from",
      fx: "fx",
      fy: "fy",
      g1: "g1",
      g2: "g2",
      glyphname: "glyphName",
      "glyph-name": "glyphName",
      glyphorientationhorizontal: "glyphOrientationHorizontal",
      "glyph-orientation-horizontal": "glyphOrientationHorizontal",
      glyphorientationvertical: "glyphOrientationVertical",
      "glyph-orientation-vertical": "glyphOrientationVertical",
      glyphref: "glyphRef",
      gradienttransform: "gradientTransform",
      gradientunits: "gradientUnits",
      hanging: "hanging",
      horizadvx: "horizAdvX",
      "horiz-adv-x": "horizAdvX",
      horizoriginx: "horizOriginX",
      "horiz-origin-x": "horizOriginX",
      ideographic: "ideographic",
      imagerendering: "imageRendering",
      "image-rendering": "imageRendering",
      in2: "in2",
      in: "in",
      inlist: "inlist",
      intercept: "intercept",
      k1: "k1",
      k2: "k2",
      k3: "k3",
      k4: "k4",
      k: "k",
      kernelmatrix: "kernelMatrix",
      kernelunitlength: "kernelUnitLength",
      kerning: "kerning",
      keypoints: "keyPoints",
      keysplines: "keySplines",
      keytimes: "keyTimes",
      lengthadjust: "lengthAdjust",
      letterspacing: "letterSpacing",
      "letter-spacing": "letterSpacing",
      lightingcolor: "lightingColor",
      "lighting-color": "lightingColor",
      limitingconeangle: "limitingConeAngle",
      local: "local",
      markerend: "markerEnd",
      "marker-end": "markerEnd",
      markerheight: "markerHeight",
      markermid: "markerMid",
      "marker-mid": "markerMid",
      markerstart: "markerStart",
      "marker-start": "markerStart",
      markerunits: "markerUnits",
      markerwidth: "markerWidth",
      mask: "mask",
      maskcontentunits: "maskContentUnits",
      maskunits: "maskUnits",
      mathematical: "mathematical",
      mode: "mode",
      numoctaves: "numOctaves",
      offset: "offset",
      opacity: "opacity",
      operator: "operator",
      order: "order",
      orient: "orient",
      orientation: "orientation",
      origin: "origin",
      overflow: "overflow",
      overlineposition: "overlinePosition",
      "overline-position": "overlinePosition",
      overlinethickness: "overlineThickness",
      "overline-thickness": "overlineThickness",
      paintorder: "paintOrder",
      "paint-order": "paintOrder",
      panose1: "panose1",
      "panose-1": "panose1",
      pathlength: "pathLength",
      patterncontentunits: "patternContentUnits",
      patterntransform: "patternTransform",
      patternunits: "patternUnits",
      pointerevents: "pointerEvents",
      "pointer-events": "pointerEvents",
      points: "points",
      pointsatx: "pointsAtX",
      pointsaty: "pointsAtY",
      pointsatz: "pointsAtZ",
      popover: "popover",
      popovertarget: "popoverTarget",
      popovertargetaction: "popoverTargetAction",
      prefix: "prefix",
      preservealpha: "preserveAlpha",
      preserveaspectratio: "preserveAspectRatio",
      primitiveunits: "primitiveUnits",
      property: "property",
      r: "r",
      radius: "radius",
      refx: "refX",
      refy: "refY",
      renderingintent: "renderingIntent",
      "rendering-intent": "renderingIntent",
      repeatcount: "repeatCount",
      repeatdur: "repeatDur",
      requiredextensions: "requiredExtensions",
      requiredfeatures: "requiredFeatures",
      resource: "resource",
      restart: "restart",
      result: "result",
      results: "results",
      rotate: "rotate",
      rx: "rx",
      ry: "ry",
      scale: "scale",
      security: "security",
      seed: "seed",
      shaperendering: "shapeRendering",
      "shape-rendering": "shapeRendering",
      slope: "slope",
      spacing: "spacing",
      specularconstant: "specularConstant",
      specularexponent: "specularExponent",
      speed: "speed",
      spreadmethod: "spreadMethod",
      startoffset: "startOffset",
      stddeviation: "stdDeviation",
      stemh: "stemh",
      stemv: "stemv",
      stitchtiles: "stitchTiles",
      stopcolor: "stopColor",
      "stop-color": "stopColor",
      stopopacity: "stopOpacity",
      "stop-opacity": "stopOpacity",
      strikethroughposition: "strikethroughPosition",
      "strikethrough-position": "strikethroughPosition",
      strikethroughthickness: "strikethroughThickness",
      "strikethrough-thickness": "strikethroughThickness",
      string: "string",
      stroke: "stroke",
      strokedasharray: "strokeDasharray",
      "stroke-dasharray": "strokeDasharray",
      strokedashoffset: "strokeDashoffset",
      "stroke-dashoffset": "strokeDashoffset",
      strokelinecap: "strokeLinecap",
      "stroke-linecap": "strokeLinecap",
      strokelinejoin: "strokeLinejoin",
      "stroke-linejoin": "strokeLinejoin",
      strokemiterlimit: "strokeMiterlimit",
      "stroke-miterlimit": "strokeMiterlimit",
      strokewidth: "strokeWidth",
      "stroke-width": "strokeWidth",
      strokeopacity: "strokeOpacity",
      "stroke-opacity": "strokeOpacity",
      suppresscontenteditablewarning: "suppressContentEditableWarning",
      suppresshydrationwarning: "suppressHydrationWarning",
      surfacescale: "surfaceScale",
      systemlanguage: "systemLanguage",
      tablevalues: "tableValues",
      targetx: "targetX",
      targety: "targetY",
      textanchor: "textAnchor",
      "text-anchor": "textAnchor",
      textdecoration: "textDecoration",
      "text-decoration": "textDecoration",
      textlength: "textLength",
      textrendering: "textRendering",
      "text-rendering": "textRendering",
      to: "to",
      transform: "transform",
      transformorigin: "transformOrigin",
      "transform-origin": "transformOrigin",
      typeof: "typeof",
      u1: "u1",
      u2: "u2",
      underlineposition: "underlinePosition",
      "underline-position": "underlinePosition",
      underlinethickness: "underlineThickness",
      "underline-thickness": "underlineThickness",
      unicode: "unicode",
      unicodebidi: "unicodeBidi",
      "unicode-bidi": "unicodeBidi",
      unicoderange: "unicodeRange",
      "unicode-range": "unicodeRange",
      unitsperem: "unitsPerEm",
      "units-per-em": "unitsPerEm",
      unselectable: "unselectable",
      valphabetic: "vAlphabetic",
      "v-alphabetic": "vAlphabetic",
      values: "values",
      vectoreffect: "vectorEffect",
      "vector-effect": "vectorEffect",
      version: "version",
      vertadvy: "vertAdvY",
      "vert-adv-y": "vertAdvY",
      vertoriginx: "vertOriginX",
      "vert-origin-x": "vertOriginX",
      vertoriginy: "vertOriginY",
      "vert-origin-y": "vertOriginY",
      vhanging: "vHanging",
      "v-hanging": "vHanging",
      videographic: "vIdeographic",
      "v-ideographic": "vIdeographic",
      viewbox: "viewBox",
      viewtarget: "viewTarget",
      visibility: "visibility",
      vmathematical: "vMathematical",
      "v-mathematical": "vMathematical",
      vocab: "vocab",
      widths: "widths",
      wordspacing: "wordSpacing",
      "word-spacing": "wordSpacing",
      writingmode: "writingMode",
      "writing-mode": "writingMode",
      x1: "x1",
      x2: "x2",
      x: "x",
      xchannelselector: "xChannelSelector",
      xheight: "xHeight",
      "x-height": "xHeight",
      xlinkactuate: "xlinkActuate",
      "xlink:actuate": "xlinkActuate",
      xlinkarcrole: "xlinkArcrole",
      "xlink:arcrole": "xlinkArcrole",
      xlinkhref: "xlinkHref",
      "xlink:href": "xlinkHref",
      xlinkrole: "xlinkRole",
      "xlink:role": "xlinkRole",
      xlinkshow: "xlinkShow",
      "xlink:show": "xlinkShow",
      xlinktitle: "xlinkTitle",
      "xlink:title": "xlinkTitle",
      xlinktype: "xlinkType",
      "xlink:type": "xlinkType",
      xmlbase: "xmlBase",
      "xml:base": "xmlBase",
      xmllang: "xmlLang",
      "xml:lang": "xmlLang",
      xmlns: "xmlns",
      "xml:space": "xmlSpace",
      xmlnsxlink: "xmlnsXlink",
      "xmlns:xlink": "xmlnsXlink",
      xmlspace: "xmlSpace",
      y1: "y1",
      y2: "y2",
      y: "y",
      ychannelselector: "yChannelSelector",
      z: "z",
      zoomandpan: "zoomAndPan"
    }, _1 = {
      "aria-current": 0,
      "aria-description": 0,
      "aria-details": 0,
      "aria-disabled": 0,
      "aria-hidden": 0,
      "aria-invalid": 0,
      "aria-keyshortcuts": 0,
      "aria-label": 0,
      "aria-roledescription": 0,
      "aria-autocomplete": 0,
      "aria-checked": 0,
      "aria-expanded": 0,
      "aria-haspopup": 0,
      "aria-level": 0,
      "aria-modal": 0,
      "aria-multiline": 0,
      "aria-multiselectable": 0,
      "aria-orientation": 0,
      "aria-placeholder": 0,
      "aria-pressed": 0,
      "aria-readonly": 0,
      "aria-required": 0,
      "aria-selected": 0,
      "aria-sort": 0,
      "aria-valuemax": 0,
      "aria-valuemin": 0,
      "aria-valuenow": 0,
      "aria-valuetext": 0,
      "aria-atomic": 0,
      "aria-busy": 0,
      "aria-live": 0,
      "aria-relevant": 0,
      "aria-dropeffect": 0,
      "aria-grabbed": 0,
      "aria-activedescendant": 0,
      "aria-colcount": 0,
      "aria-colindex": 0,
      "aria-colspan": 0,
      "aria-controls": 0,
      "aria-describedby": 0,
      "aria-errormessage": 0,
      "aria-flowto": 0,
      "aria-labelledby": 0,
      "aria-owns": 0,
      "aria-posinset": 0,
      "aria-rowcount": 0,
      "aria-rowindex": 0,
      "aria-rowspan": 0,
      "aria-setsize": 0,
      "aria-braillelabel": 0,
      "aria-brailleroledescription": 0,
      "aria-colindextext": 0,
      "aria-rowindextext": 0
    }, tm = {}, tT = RegExp(
      "^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), lT = RegExp(
      "^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), z1 = !1, dn = {}, D1 = /^on./, aT = /^on[^A-Z]/, nT = RegExp(
      "^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), uT = RegExp(
      "^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), iT = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Bp = null, lm = null, am = null, db = !1, vc = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hb = !1;
    if (vc)
      try {
        var qp = {};
        Object.defineProperty(qp, "passive", {
          get: function() {
            hb = !0;
          }
        }), window.addEventListener("test", qp, qp), window.removeEventListener("test", qp, qp);
      } catch {
        hb = !1;
      }
    var Hf = null, mb = null, Jg = null, Xs = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, Kg = il(Xs), Yp = Je({}, Xs, { view: 0, detail: 0 }), cT = il(Yp), yb, pb, Gp, $g = Je({}, Yp, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: xc,
      button: 0,
      buttons: 0,
      relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
      },
      movementX: function(e) {
        return "movementX" in e ? e.movementX : (e !== Gp && (Gp && e.type === "mousemove" ? (yb = e.screenX - Gp.screenX, pb = e.screenY - Gp.screenY) : pb = yb = 0, Gp = e), yb);
      },
      movementY: function(e) {
        return "movementY" in e ? e.movementY : pb;
      }
    }), R1 = il($g), oT = Je({}, $g, { dataTransfer: 0 }), fT = il(oT), rT = Je({}, Yp, { relatedTarget: 0 }), gb = il(rT), sT = Je({}, Xs, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), dT = il(sT), hT = Je({}, Xs, {
      clipboardData: function(e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }), mT = il(hT), yT = Je({}, Xs, { data: 0 }), M1 = il(
      yT
    ), pT = M1, gT = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, vT = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, bT = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    }, ST = Je({}, Yp, {
      key: function(e) {
        if (e.key) {
          var t = gT[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress" ? (e = Qo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vT[e.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: xc,
      charCode: function(e) {
        return e.type === "keypress" ? Qo(e) : 0;
      },
      keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function(e) {
        return e.type === "keypress" ? Qo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      }
    }), ET = il(ST), TT = Je({}, $g, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), C1 = il(TT), AT = Je({}, Yp, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: xc
    }), OT = il(AT), _T = Je({}, Xs, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), zT = il(_T), DT = Je({}, $g, {
      deltaX: function(e) {
        return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
      },
      deltaY: function(e) {
        return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), RT = il(DT), MT = Je({}, Xs, {
      newState: 0,
      oldState: 0
    }), CT = il(MT), UT = [9, 13, 27, 32], U1 = 229, vb = vc && "CompositionEvent" in window, wp = null;
    vc && "documentMode" in document && (wp = document.documentMode);
    var HT = vc && "TextEvent" in window && !wp, H1 = vc && (!vb || wp && 8 < wp && 11 >= wp), x1 = 32, N1 = String.fromCharCode(x1), j1 = !1, nm = !1, xT = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    }, Xp = null, Qp = null, B1 = !1;
    vc && (B1 = Sd("input") && (!document.documentMode || 9 < document.documentMode));
    var hn = typeof Object.is == "function" ? Object.is : G0, NT = vc && "documentMode" in document && 11 >= document.documentMode, um = null, bb = null, Lp = null, Sb = !1, im = {
      animationend: Nc("Animation", "AnimationEnd"),
      animationiteration: Nc("Animation", "AnimationIteration"),
      animationstart: Nc("Animation", "AnimationStart"),
      transitionrun: Nc("Transition", "TransitionRun"),
      transitionstart: Nc("Transition", "TransitionStart"),
      transitioncancel: Nc("Transition", "TransitionCancel"),
      transitionend: Nc("Transition", "TransitionEnd")
    }, Eb = {}, q1 = {};
    vc && (q1 = document.createElement("div").style, "AnimationEvent" in window || (delete im.animationend.animation, delete im.animationiteration.animation, delete im.animationstart.animation), "TransitionEvent" in window || delete im.transitionend.transition);
    var Y1 = jc("animationend"), G1 = jc("animationiteration"), w1 = jc("animationstart"), jT = jc("transitionrun"), BT = jc("transitionstart"), qT = jc("transitioncancel"), X1 = jc("transitionend"), Q1 = /* @__PURE__ */ new Map(), Tb = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    Tb.push("scrollEnd");
    var L1 = 0;
    if (typeof performance == "object" && typeof performance.now == "function")
      var YT = performance, V1 = function() {
        return YT.now();
      };
    else {
      var GT = Date;
      V1 = function() {
        return GT.now();
      };
    }
    var Ab = typeof reportError == "function" ? reportError : function(e) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var t = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
          error: e
        });
        if (!window.dispatchEvent(t)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", e);
        return;
      }
      console.error(e);
    }, wT = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", kg = 0, Ob = 1, _b = 2, zb = 3, Wg = "– ", Fg = "+ ", Z1 = "  ", It = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", $u = "Components ⚛", dt = "Scheduler ⚛", mt = "Blocking", xf = !1, bo = {
      color: "primary",
      properties: null,
      tooltipText: "",
      track: $u
    }, Nf = {
      start: -0,
      end: -0,
      detail: { devtools: bo }
    }, XT = ["Changed Props", ""], J1 = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", QT = ["Changed Props", J1], Vp = 1, So = 2, ku = [], cm = 0, Db = 0, jf = {};
    Object.freeze(jf);
    var Wu = null, om = null, He = 0, LT = 1, $e = 2, $a = 8, Hi = 16, VT = 32, K1 = !1;
    try {
      var $1 = Object.preventExtensions({});
    } catch {
      K1 = !0;
    }
    var Rb = /* @__PURE__ */ new WeakMap(), fm = [], rm = 0, Ig = null, Zp = 0, Fu = [], Iu = 0, Qs = null, Eo = 1, To = "", za = null, Pt = null, ft = !1, bc = !1, tu = null, Bf = null, Pu = !1, Mb = Error(
      "Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
    ), Cb = Ot(null), Ub = Ot(null), k1 = {}, Pg = null, sm = null, dm = !1, ZT = typeof AbortController < "u" ? AbortController : function() {
      var e = [], t = this.signal = {
        aborted: !1,
        addEventListener: function(a, i) {
          e.push(i);
        }
      };
      this.abort = function() {
        t.aborted = !0, e.forEach(function(a) {
          return a();
        });
      };
    }, JT = sl.unstable_scheduleCallback, KT = sl.unstable_NormalPriority, xl = {
      $$typeof: In,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
      _currentRenderer: null,
      _currentRenderer2: null
    }, Nl = sl.unstable_now, ev = console.createTask ? console.createTask : function() {
      return null;
    }, Jp = 1, tv = 2, da = -0, qf = -0, Ao = -0, Oo = null, mn = -1.1, Ls = -0, hl = -0, _e = -1.1, Ce = -1.1, nl = null, gl = !1, Vs = -0, Sc = -1.1, Kp = null, Yf = 0, Hb = null, xb = null, Zs = -1.1, $p = null, hm = -1.1, lv = -1.1, _o = -0, zo = -1.1, ei = -1.1, Nb = 0, kp = null, W1 = null, F1 = null, Gf = -1.1, Js = null, wf = -1.1, av = -1.1, I1 = -0, P1 = -0, nv = 0, $T = null, eS = 0, Wp = -1.1, uv = !1, iv = !1, Fp = null, jb = 0, Ks = 0, mm = null, tS = X.S;
    X.S = function(e, t) {
      if (WS = dl(), typeof t == "object" && t !== null && typeof t.then == "function") {
        if (0 > zo && 0 > ei) {
          zo = Nl();
          var a = vf(), i = gf();
          (a !== wf || i !== Js) && (wf = -1.1), Gf = a, Js = i;
        }
        P0(e, t);
      }
      tS !== null && tS(e, t);
    };
    var $s = Ot(null), xi = {
      recordUnsafeLifecycleWarnings: function() {
      },
      flushPendingUnsafeLifecycleWarnings: function() {
      },
      recordLegacyContextWarning: function() {
      },
      flushLegacyContextWarning: function() {
      },
      discardPendingWarnings: function() {
      }
    }, Ip = [], Pp = [], e0 = [], t0 = [], l0 = [], a0 = [], ks = /* @__PURE__ */ new Set();
    xi.recordUnsafeLifecycleWarnings = function(e, t) {
      ks.has(e.type) || (typeof t.componentWillMount == "function" && t.componentWillMount.__suppressDeprecationWarning !== !0 && Ip.push(e), e.mode & $a && typeof t.UNSAFE_componentWillMount == "function" && Pp.push(e), typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps.__suppressDeprecationWarning !== !0 && e0.push(e), e.mode & $a && typeof t.UNSAFE_componentWillReceiveProps == "function" && t0.push(e), typeof t.componentWillUpdate == "function" && t.componentWillUpdate.__suppressDeprecationWarning !== !0 && l0.push(e), e.mode & $a && typeof t.UNSAFE_componentWillUpdate == "function" && a0.push(e));
    }, xi.flushPendingUnsafeLifecycleWarnings = function() {
      var e = /* @__PURE__ */ new Set();
      0 < Ip.length && (Ip.forEach(function(h) {
        e.add(
          de(h) || "Component"
        ), ks.add(h.type);
      }), Ip = []);
      var t = /* @__PURE__ */ new Set();
      0 < Pp.length && (Pp.forEach(function(h) {
        t.add(
          de(h) || "Component"
        ), ks.add(h.type);
      }), Pp = []);
      var a = /* @__PURE__ */ new Set();
      0 < e0.length && (e0.forEach(function(h) {
        a.add(
          de(h) || "Component"
        ), ks.add(h.type);
      }), e0 = []);
      var i = /* @__PURE__ */ new Set();
      0 < t0.length && (t0.forEach(
        function(h) {
          i.add(
            de(h) || "Component"
          ), ks.add(h.type);
        }
      ), t0 = []);
      var o = /* @__PURE__ */ new Set();
      0 < l0.length && (l0.forEach(function(h) {
        o.add(
          de(h) || "Component"
        ), ks.add(h.type);
      }), l0 = []);
      var f = /* @__PURE__ */ new Set();
      if (0 < a0.length && (a0.forEach(function(h) {
        f.add(
          de(h) || "Component"
        ), ks.add(h.type);
      }), a0 = []), 0 < t.size) {
        var d = W(
          t
        );
        console.error(
          `Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`,
          d
        );
      }
      0 < i.size && (d = W(
        i
      ), console.error(
        `Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`,
        d
      )), 0 < f.size && (d = W(
        f
      ), console.error(
        `Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`,
        d
      )), 0 < e.size && (d = W(e), console.warn(
        `componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      )), 0 < a.size && (d = W(
        a
      ), console.warn(
        `componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      )), 0 < o.size && (d = W(o), console.warn(
        `componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,
        d
      ));
    };
    var cv = /* @__PURE__ */ new Map(), lS = /* @__PURE__ */ new Set();
    xi.recordLegacyContextWarning = function(e, t) {
      for (var a = null, i = e; i !== null; )
        i.mode & $a && (a = i), i = i.return;
      a === null ? console.error(
        "Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue."
      ) : !lS.has(e.type) && (i = cv.get(a), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (i === void 0 && (i = [], cv.set(a, i)), i.push(e));
    }, xi.flushLegacyContextWarning = function() {
      cv.forEach(function(e) {
        if (e.length !== 0) {
          var t = e[0], a = /* @__PURE__ */ new Set();
          e.forEach(function(o) {
            a.add(de(o) || "Component"), lS.add(o.type);
          });
          var i = W(a);
          re(t, function() {
            console.error(
              `Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`,
              i
            );
          });
        }
      });
    }, xi.discardPendingWarnings = function() {
      Ip = [], Pp = [], e0 = [], t0 = [], l0 = [], a0 = [], cv = /* @__PURE__ */ new Map();
    };
    var aS = {
      react_stack_bottom_frame: function(e, t, a) {
        var i = Nn;
        Nn = !0;
        try {
          return e(t, a);
        } finally {
          Nn = i;
        }
      }
    }, Bb = aS.react_stack_bottom_frame.bind(aS), nS = {
      react_stack_bottom_frame: function(e) {
        var t = Nn;
        Nn = !0;
        try {
          return e.render();
        } finally {
          Nn = t;
        }
      }
    }, uS = nS.react_stack_bottom_frame.bind(nS), iS = {
      react_stack_bottom_frame: function(e, t) {
        try {
          t.componentDidMount();
        } catch (a) {
          Et(e, e.return, a);
        }
      }
    }, qb = iS.react_stack_bottom_frame.bind(
      iS
    ), cS = {
      react_stack_bottom_frame: function(e, t, a, i, o) {
        try {
          t.componentDidUpdate(a, i, o);
        } catch (f) {
          Et(e, e.return, f);
        }
      }
    }, oS = cS.react_stack_bottom_frame.bind(
      cS
    ), fS = {
      react_stack_bottom_frame: function(e, t) {
        var a = t.stack;
        e.componentDidCatch(t.value, {
          componentStack: a !== null ? a : ""
        });
      }
    }, kT = fS.react_stack_bottom_frame.bind(
      fS
    ), rS = {
      react_stack_bottom_frame: function(e, t, a) {
        try {
          a.componentWillUnmount();
        } catch (i) {
          Et(e, t, i);
        }
      }
    }, sS = rS.react_stack_bottom_frame.bind(
      rS
    ), dS = {
      react_stack_bottom_frame: function(e) {
        var t = e.create;
        return e = e.inst, t = t(), e.destroy = t;
      }
    }, WT = dS.react_stack_bottom_frame.bind(dS), hS = {
      react_stack_bottom_frame: function(e, t, a) {
        try {
          a();
        } catch (i) {
          Et(e, t, i);
        }
      }
    }, FT = hS.react_stack_bottom_frame.bind(hS), mS = {
      react_stack_bottom_frame: function(e) {
        var t = e._init;
        return t(e._payload);
      }
    }, IT = mS.react_stack_bottom_frame.bind(mS), ym = Error(
      "Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."
    ), Yb = Error(
      "Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
    ), ov = Error(
      "Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."
    ), fv = {
      then: function() {
        console.error(
          'Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.'
        );
      }
    }, Ws = null, n0 = !1, pm = null, u0 = 0, ke = null, Gb, yS = Gb = !1, pS = {}, gS = {}, vS = {};
    me = function(e, t, a) {
      if (a !== null && typeof a == "object" && a._store && (!a._store.validated && a.key == null || a._store.validated === 2)) {
        if (typeof a._store != "object")
          throw Error(
            "React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue."
          );
        a._store.validated = 1;
        var i = de(e), o = i || "null";
        if (!pS[o]) {
          pS[o] = !0, a = a._owner, e = e._debugOwner;
          var f = "";
          e && typeof e.tag == "number" && (o = de(e)) && (f = `

Check the render method of \`` + o + "`."), f || i && (f = `

Check the top-level render call using <` + i + ">.");
          var d = "";
          a != null && e !== a && (i = null, typeof a.tag == "number" ? i = de(a) : typeof a.name == "string" && (i = a.name), i && (d = " It was passed a child from " + i + ".")), re(t, function() {
            console.error(
              'Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.',
              f,
              d
            );
          });
        }
      }
    };
    var Fs = Qt(!0), bS = Qt(!1), SS = 0, ES = 1, TS = 2, wb = 3, Xf = !1, AS = !1, Xb = null, Qb = !1, gm = Ot(null), rv = Ot(0), lu = Ot(null), ti = null, vm = 1, i0 = 2, Rl = Ot(0), sv = 0, li = 1, yn = 2, au = 4, pn = 8, bm, OS = /* @__PURE__ */ new Set(), _S = /* @__PURE__ */ new Set(), Lb = /* @__PURE__ */ new Set(), zS = /* @__PURE__ */ new Set(), Do = 0, qe = null, Vt = null, jl = null, dv = !1, Sm = !1, Is = !1, hv = 0, c0 = 0, Ro = null, PT = 0, eA = 25, G = null, ai = null, Mo = -1, o0 = !1, f0 = {
      readContext: Xt,
      use: Ya,
      useCallback: cl,
      useContext: cl,
      useEffect: cl,
      useImperativeHandle: cl,
      useLayoutEffect: cl,
      useInsertionEffect: cl,
      useMemo: cl,
      useReducer: cl,
      useRef: cl,
      useState: cl,
      useDebugValue: cl,
      useDeferredValue: cl,
      useTransition: cl,
      useSyncExternalStore: cl,
      useId: cl,
      useHostTransitionStatus: cl,
      useFormState: cl,
      useActionState: cl,
      useOptimistic: cl,
      useMemoCache: cl,
      useCacheRefresh: cl
    };
    f0.useEffectEvent = cl;
    var Vb = null, DS = null, Zb = null, RS = null, Ec = null, Ni = null, mv = null;
    Vb = {
      readContext: function(e) {
        return Xt(e);
      },
      use: Ya,
      useCallback: function(e, t) {
        return G = "useCallback", Te(), Vc(t), Mu(e, t);
      },
      useContext: function(e) {
        return G = "useContext", Te(), Xt(e);
      },
      useEffect: function(e, t) {
        return G = "useEffect", Te(), Vc(t), Xr(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", Te(), Vc(a), Lr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        G = "useInsertionEffect", Te(), Vc(t), On(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", Te(), Vc(t), wa(e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", Te(), Vc(t);
        var a = X.H;
        X.H = Ec;
        try {
          return tl(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", Te();
        var i = X.H;
        X.H = Ec;
        try {
          return wd(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function(e) {
        return G = "useRef", Te(), Ld(e);
      },
      useState: function(e) {
        G = "useState", Te();
        var t = X.H;
        X.H = Ec;
        try {
          return Jc(e);
        } finally {
          X.H = t;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", Te();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", Te(), Kn(e, t);
      },
      useTransition: function() {
        return G = "useTransition", Te(), py();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", Te(), Io(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", Te(), Zd();
      },
      useFormState: function(e, t) {
        return G = "useFormState", Te(), qd(), Ru(e, t);
      },
      useActionState: function(e, t) {
        return G = "useActionState", Te(), Ru(e, t);
      },
      useOptimistic: function(e) {
        return G = "useOptimistic", Te(), Po(e);
      },
      useHostTransitionStatus: Si,
      useMemoCache: mi,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", Te(), Jd();
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", Te(), Qr(e);
      }
    }, DS = {
      readContext: function(e) {
        return Xt(e);
      },
      use: Ya,
      useCallback: function(e, t) {
        return G = "useCallback", I(), Mu(e, t);
      },
      useContext: function(e) {
        return G = "useContext", I(), Xt(e);
      },
      useEffect: function(e, t) {
        return G = "useEffect", I(), Xr(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", I(), Lr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        G = "useInsertionEffect", I(), On(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", I(), wa(e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", I();
        var a = X.H;
        X.H = Ec;
        try {
          return tl(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", I();
        var i = X.H;
        X.H = Ec;
        try {
          return wd(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function(e) {
        return G = "useRef", I(), Ld(e);
      },
      useState: function(e) {
        G = "useState", I();
        var t = X.H;
        X.H = Ec;
        try {
          return Jc(e);
        } finally {
          X.H = t;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", I();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", I(), Kn(e, t);
      },
      useTransition: function() {
        return G = "useTransition", I(), py();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", I(), Io(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", I(), Zd();
      },
      useActionState: function(e, t) {
        return G = "useActionState", I(), Ru(e, t);
      },
      useFormState: function(e, t) {
        return G = "useFormState", I(), qd(), Ru(e, t);
      },
      useOptimistic: function(e) {
        return G = "useOptimistic", I(), Po(e);
      },
      useHostTransitionStatus: Si,
      useMemoCache: mi,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", I(), Jd();
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", I(), Qr(e);
      }
    }, Zb = {
      readContext: function(e) {
        return Xt(e);
      },
      use: Ya,
      useCallback: function(e, t) {
        return G = "useCallback", I(), ca(e, t);
      },
      useContext: function(e) {
        return G = "useContext", I(), Xt(e);
      },
      useEffect: function(e, t) {
        G = "useEffect", I(), Vl(2048, pn, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", I(), Vr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return G = "useInsertionEffect", I(), Vl(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", I(), Vl(4, au, e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", I();
        var a = X.H;
        X.H = Ni;
        try {
          return kc(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", I();
        var i = X.H;
        X.H = Ni;
        try {
          return Jn(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function() {
        return G = "useRef", I(), zt().memoizedState;
      },
      useState: function() {
        G = "useState", I();
        var e = X.H;
        X.H = Ni;
        try {
          return Jn(Ga);
        } finally {
          X.H = e;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", I();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", I(), Qe(e, t);
      },
      useTransition: function() {
        return G = "useTransition", I(), ll();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", I(), qr(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", I(), zt().memoizedState;
      },
      useFormState: function(e) {
        return G = "useFormState", I(), qd(), tf(e);
      },
      useActionState: function(e) {
        return G = "useActionState", I(), tf(e);
      },
      useOptimistic: function(e, t) {
        return G = "useOptimistic", I(), ef(e, t);
      },
      useHostTransitionStatus: Si,
      useMemoCache: mi,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", I(), zt().memoizedState;
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", I(), ia(e);
      }
    }, RS = {
      readContext: function(e) {
        return Xt(e);
      },
      use: Ya,
      useCallback: function(e, t) {
        return G = "useCallback", I(), ca(e, t);
      },
      useContext: function(e) {
        return G = "useContext", I(), Xt(e);
      },
      useEffect: function(e, t) {
        G = "useEffect", I(), Vl(2048, pn, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", I(), Vr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return G = "useInsertionEffect", I(), Vl(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", I(), Vl(4, au, e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", I();
        var a = X.H;
        X.H = mv;
        try {
          return kc(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", I();
        var i = X.H;
        X.H = mv;
        try {
          return lc(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function() {
        return G = "useRef", I(), zt().memoizedState;
      },
      useState: function() {
        G = "useState", I();
        var e = X.H;
        X.H = mv;
        try {
          return lc(Ga);
        } finally {
          X.H = e;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", I();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", I(), Ut(e, t);
      },
      useTransition: function() {
        return G = "useTransition", I(), Vd();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", I(), qr(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", I(), zt().memoizedState;
      },
      useFormState: function(e) {
        return G = "useFormState", I(), qd(), ic(e);
      },
      useActionState: function(e) {
        return G = "useActionState", I(), ic(e);
      },
      useOptimistic: function(e, t) {
        return G = "useOptimistic", I(), hy(e, t);
      },
      useHostTransitionStatus: Si,
      useMemoCache: mi,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", I(), zt().memoizedState;
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", I(), ia(e);
      }
    }, Ec = {
      readContext: function(e) {
        return Z(), Xt(e);
      },
      use: function(e) {
        return V(), Ya(e);
      },
      useCallback: function(e, t) {
        return G = "useCallback", V(), Te(), Mu(e, t);
      },
      useContext: function(e) {
        return G = "useContext", V(), Te(), Xt(e);
      },
      useEffect: function(e, t) {
        return G = "useEffect", V(), Te(), Xr(e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", V(), Te(), Lr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        G = "useInsertionEffect", V(), Te(), On(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", V(), Te(), wa(e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", V(), Te();
        var a = X.H;
        X.H = Ec;
        try {
          return tl(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", V(), Te();
        var i = X.H;
        X.H = Ec;
        try {
          return wd(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function(e) {
        return G = "useRef", V(), Te(), Ld(e);
      },
      useState: function(e) {
        G = "useState", V(), Te();
        var t = X.H;
        X.H = Ec;
        try {
          return Jc(e);
        } finally {
          X.H = t;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", V(), Te();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", V(), Te(), Kn(e, t);
      },
      useTransition: function() {
        return G = "useTransition", V(), Te(), py();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", V(), Te(), Io(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", V(), Te(), Zd();
      },
      useFormState: function(e, t) {
        return G = "useFormState", V(), Te(), Ru(e, t);
      },
      useActionState: function(e, t) {
        return G = "useActionState", V(), Te(), Ru(e, t);
      },
      useOptimistic: function(e) {
        return G = "useOptimistic", V(), Te(), Po(e);
      },
      useMemoCache: function(e) {
        return V(), mi(e);
      },
      useHostTransitionStatus: Si,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", Te(), Jd();
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", V(), Te(), Qr(e);
      }
    }, Ni = {
      readContext: function(e) {
        return Z(), Xt(e);
      },
      use: function(e) {
        return V(), Ya(e);
      },
      useCallback: function(e, t) {
        return G = "useCallback", V(), I(), ca(e, t);
      },
      useContext: function(e) {
        return G = "useContext", V(), I(), Xt(e);
      },
      useEffect: function(e, t) {
        G = "useEffect", V(), I(), Vl(2048, pn, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", V(), I(), Vr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return G = "useInsertionEffect", V(), I(), Vl(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", V(), I(), Vl(4, au, e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", V(), I();
        var a = X.H;
        X.H = Ni;
        try {
          return kc(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", V(), I();
        var i = X.H;
        X.H = Ni;
        try {
          return Jn(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function() {
        return G = "useRef", V(), I(), zt().memoizedState;
      },
      useState: function() {
        G = "useState", V(), I();
        var e = X.H;
        X.H = Ni;
        try {
          return Jn(Ga);
        } finally {
          X.H = e;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", V(), I();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", V(), I(), Qe(e, t);
      },
      useTransition: function() {
        return G = "useTransition", V(), I(), ll();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", V(), I(), qr(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", V(), I(), zt().memoizedState;
      },
      useFormState: function(e) {
        return G = "useFormState", V(), I(), tf(e);
      },
      useActionState: function(e) {
        return G = "useActionState", V(), I(), tf(e);
      },
      useOptimistic: function(e, t) {
        return G = "useOptimistic", V(), I(), ef(e, t);
      },
      useMemoCache: function(e) {
        return V(), mi(e);
      },
      useHostTransitionStatus: Si,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", I(), zt().memoizedState;
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", V(), I(), ia(e);
      }
    }, mv = {
      readContext: function(e) {
        return Z(), Xt(e);
      },
      use: function(e) {
        return V(), Ya(e);
      },
      useCallback: function(e, t) {
        return G = "useCallback", V(), I(), ca(e, t);
      },
      useContext: function(e) {
        return G = "useContext", V(), I(), Xt(e);
      },
      useEffect: function(e, t) {
        G = "useEffect", V(), I(), Vl(2048, pn, e, t);
      },
      useImperativeHandle: function(e, t, a) {
        return G = "useImperativeHandle", V(), I(), Vr(e, t, a);
      },
      useInsertionEffect: function(e, t) {
        return G = "useInsertionEffect", V(), I(), Vl(4, yn, e, t);
      },
      useLayoutEffect: function(e, t) {
        return G = "useLayoutEffect", V(), I(), Vl(4, au, e, t);
      },
      useMemo: function(e, t) {
        G = "useMemo", V(), I();
        var a = X.H;
        X.H = Ni;
        try {
          return kc(e, t);
        } finally {
          X.H = a;
        }
      },
      useReducer: function(e, t, a) {
        G = "useReducer", V(), I();
        var i = X.H;
        X.H = Ni;
        try {
          return lc(e, t, a);
        } finally {
          X.H = i;
        }
      },
      useRef: function() {
        return G = "useRef", V(), I(), zt().memoizedState;
      },
      useState: function() {
        G = "useState", V(), I();
        var e = X.H;
        X.H = Ni;
        try {
          return lc(Ga);
        } finally {
          X.H = e;
        }
      },
      useDebugValue: function() {
        G = "useDebugValue", V(), I();
      },
      useDeferredValue: function(e, t) {
        return G = "useDeferredValue", V(), I(), Ut(e, t);
      },
      useTransition: function() {
        return G = "useTransition", V(), I(), Vd();
      },
      useSyncExternalStore: function(e, t, a) {
        return G = "useSyncExternalStore", V(), I(), qr(
          e,
          t,
          a
        );
      },
      useId: function() {
        return G = "useId", V(), I(), zt().memoizedState;
      },
      useFormState: function(e) {
        return G = "useFormState", V(), I(), ic(e);
      },
      useActionState: function(e) {
        return G = "useActionState", V(), I(), ic(e);
      },
      useOptimistic: function(e, t) {
        return G = "useOptimistic", V(), I(), hy(e, t);
      },
      useMemoCache: function(e) {
        return V(), mi(e);
      },
      useHostTransitionStatus: Si,
      useCacheRefresh: function() {
        return G = "useCacheRefresh", I(), zt().memoizedState;
      },
      useEffectEvent: function(e) {
        return G = "useEffectEvent", V(), I(), ia(e);
      }
    };
    var MS = {}, CS = /* @__PURE__ */ new Set(), US = /* @__PURE__ */ new Set(), HS = /* @__PURE__ */ new Set(), xS = /* @__PURE__ */ new Set(), NS = /* @__PURE__ */ new Set(), jS = /* @__PURE__ */ new Set(), BS = /* @__PURE__ */ new Set(), qS = /* @__PURE__ */ new Set(), YS = /* @__PURE__ */ new Set(), GS = /* @__PURE__ */ new Set();
    Object.freeze(MS);
    var Jb = {
      enqueueSetState: function(e, t, a) {
        e = e._reactInternals;
        var i = $l(e), o = Ou(i);
        o.payload = t, a != null && (uf(a), o.callback = a), t = va(e, o, i), t !== null && (Xn(i, "this.setState()", e), al(t, e, i), Wo(t, e, i));
      },
      enqueueReplaceState: function(e, t, a) {
        e = e._reactInternals;
        var i = $l(e), o = Ou(i);
        o.tag = ES, o.payload = t, a != null && (uf(a), o.callback = a), t = va(e, o, i), t !== null && (Xn(i, "this.replaceState()", e), al(t, e, i), Wo(t, e, i));
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var a = $l(e), i = Ou(a);
        i.tag = TS, t != null && (uf(t), i.callback = t), t = va(e, i, a), t !== null && (Xn(a, "this.forceUpdate()", e), al(t, e, a), Wo(t, e, a));
      }
    }, Em = null, Kb = null, $b = Error(
      "This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."
    ), Bl = !1, wS = {}, XS = {}, QS = {}, LS = {}, Tm = !1, VS = {}, yv = {}, kb = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    }, ZS = !1, JS = null;
    JS = /* @__PURE__ */ new Set();
    var Co = !1, ql = !1, Wb = !1, KS = typeof WeakSet == "function" ? WeakSet : Set, ha = null, Am = null, Om = null, Yl = null, qn = !1, ji = null, ea = !1, r0 = 8192, tA = {
      getCacheForType: function(e) {
        var t = Xt(xl), a = t.data.get(e);
        return a === void 0 && (a = e(), t.data.set(e, a)), a;
      },
      cacheSignal: function() {
        return Xt(xl).controller.signal;
      },
      getOwner: function() {
        return rn;
      }
    };
    if (typeof Symbol == "function" && Symbol.for) {
      var s0 = Symbol.for;
      s0("selector.component"), s0("selector.has_pseudo_class"), s0("selector.role"), s0("selector.test_id"), s0("selector.text");
    }
    var lA = [], aA = typeof WeakMap == "function" ? WeakMap : Map, ma = 0, ta = 2, nu = 4, Uo = 0, d0 = 1, Ps = 2, pv = 3, Qf = 4, gv = 6, $S = 5, vt = ma, Zt = null, tt = null, We = 0, Yn = 0, vv = 1, ed = 2, h0 = 3, kS = 4, Fb = 5, m0 = 6, bv = 7, Ib = 8, td = 9, Yt = Yn, uu = null, Lf = !1, _m = !1, Pb = !1, Tc = 0, ml = Uo, Vf = 0, Zf = 0, e1 = 0, Gn = 0, ld = 0, y0 = null, gn = null, Sv = !1, Ev = 0, WS = 0, FS = 300, Tv = 1 / 0, IS = 500, p0 = null, Tl = null, Jf = null, Av = 0, t1 = 1, l1 = 2, PS = 3, Kf = 0, eE = 1, tE = 2, lE = 3, aE = 4, Ov = 5, Gl = 0, $f = null, zm = null, Bi = 0, a1 = 0, n1 = -0, u1 = null, nE = null, uE = null, qi = Av, iE = null, nA = 50, g0 = 0, i1 = null, c1 = !1, _v = !1, uA = 50, ad = 0, v0 = null, Dm = !1, zv = null, cE = !1, oE = /* @__PURE__ */ new Set(), iA = {}, Dv = null, Rm = null, o1 = !1, f1 = !1, Rv = !1, r1 = !1, kf = 0, s1 = {};
    (function() {
      for (var e = 0; e < Tb.length; e++) {
        var t = Tb[e], a = t.toLowerCase();
        t = t[0].toUpperCase() + t.slice(1), En(a, "on" + t);
      }
      En(Y1, "onAnimationEnd"), En(G1, "onAnimationIteration"), En(w1, "onAnimationStart"), En("dblclick", "onDoubleClick"), En("focusin", "onFocus"), En("focusout", "onBlur"), En(jT, "onTransitionRun"), En(BT, "onTransitionStart"), En(qT, "onTransitionCancel"), En(X1, "onTransitionEnd");
    })(), Ge("onMouseEnter", ["mouseout", "mouseover"]), Ge("onMouseLeave", ["mouseout", "mouseover"]), Ge("onPointerEnter", ["pointerout", "pointerover"]), Ge("onPointerLeave", ["pointerout", "pointerover"]), rt(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ), rt(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ), rt("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]), rt(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ), rt(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ), rt(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var b0 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), d1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(b0)
    ), Mv = "_reactListening" + Math.random().toString(36).slice(2), fE = !1, rE = !1, Cv = !1, sE = !1, Uv = !1, Hv = !1, dE = !1, xv = {}, cA = /\r\n?/g, oA = /\u0000|\uFFFD/g, nd = "http://www.w3.org/1999/xlink", h1 = "http://www.w3.org/XML/1998/namespace", fA = "javascript:throw new Error('React form unexpectedly submitted.')", rA = "suppressHydrationWarning", ud = "&", Nv = "/&", S0 = "$", E0 = "/$", Wf = "$?", id = "$~", Mm = "$!", sA = "html", dA = "body", hA = "head", m1 = "F!", hE = "F", mE = "loading", mA = "style", Ho = 0, Cm = 1, jv = 2, y1 = null, p1 = null, yE = { dialog: !0, webview: !0 }, g1 = null, T0 = void 0, pE = typeof setTimeout == "function" ? setTimeout : void 0, yA = typeof clearTimeout == "function" ? clearTimeout : void 0, cd = -1, gE = typeof Promise == "function" ? Promise : void 0, pA = typeof queueMicrotask == "function" ? queueMicrotask : typeof gE < "u" ? function(e) {
      return gE.resolve(null).then(e).catch(vg);
    } : pE, v1 = null, od = 0, A0 = 1, vE = 2, bE = 3, ni = 4, ui = /* @__PURE__ */ new Map(), SE = /* @__PURE__ */ new Set(), xo = Rt.d;
    Rt.d = {
      f: function() {
        var e = xo.f(), t = no();
        return e || t;
      },
      r: function(e) {
        var t = le(e);
        t !== null && t.tag === 5 && t.type === "form" ? Wc(t) : xo.r(e);
      },
      D: function(e) {
        xo.D(e), dp("dns-prefetch", e, null);
      },
      C: function(e, t) {
        xo.C(e, t), dp("preconnect", e, t);
      },
      L: function(e, t, a) {
        xo.L(e, t, a);
        var i = Um;
        if (i && e && t) {
          var o = 'link[rel="preload"][as="' + Kt(t) + '"]';
          t === "image" && a && a.imageSrcSet ? (o += '[imagesrcset="' + Kt(
            a.imageSrcSet
          ) + '"]', typeof a.imageSizes == "string" && (o += '[imagesizes="' + Kt(
            a.imageSizes
          ) + '"]')) : o += '[href="' + Kt(e) + '"]';
          var f = o;
          switch (t) {
            case "style":
              f = Sf(e);
              break;
            case "script":
              f = Ef(e);
          }
          ui.has(f) || (e = Je(
            {
              rel: "preload",
              href: t === "image" && a && a.imageSrcSet ? void 0 : e,
              as: t
            },
            a
          ), ui.set(f, e), i.querySelector(o) !== null || t === "style" && i.querySelector(
            so(f)
          ) || t === "script" && i.querySelector(ho(f)) || (t = i.createElement("link"), st(t, "link", e), ge(t), i.head.appendChild(t)));
        }
      },
      m: function(e, t) {
        xo.m(e, t);
        var a = Um;
        if (a && e) {
          var i = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Kt(i) + '"][href="' + Kt(e) + '"]', f = o;
          switch (i) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              f = Ef(e);
          }
          if (!ui.has(f) && (e = Je({ rel: "modulepreload", href: e }, t), ui.set(f, e), a.querySelector(o) === null)) {
            switch (i) {
              case "audioworklet":
              case "paintworklet":
              case "serviceworker":
              case "sharedworker":
              case "worker":
              case "script":
                if (a.querySelector(ho(f)))
                  return;
            }
            i = a.createElement("link"), st(i, "link", e), ge(i), a.head.appendChild(i);
          }
        }
      },
      X: function(e, t) {
        xo.X(e, t);
        var a = Um;
        if (a && e) {
          var i = je(a).hoistableScripts, o = Ef(e), f = i.get(o);
          f || (f = a.querySelector(
            ho(o)
          ), f || (e = Je({ src: e, async: !0 }, t), (t = ui.get(o)) && mo(e, t), f = a.createElement("script"), ge(f), st(f, "link", e), a.head.appendChild(f)), f = {
            type: "script",
            instance: f,
            count: 1,
            state: null
          }, i.set(o, f));
        }
      },
      S: function(e, t, a) {
        xo.S(e, t, a);
        var i = Um;
        if (i && e) {
          var o = je(i).hoistableStyles, f = Sf(e);
          t = t || "default";
          var d = o.get(f);
          if (!d) {
            var h = { loading: od, preload: null };
            if (d = i.querySelector(
              so(f)
            ))
              h.loading = A0 | ni;
            else {
              e = Je(
                {
                  rel: "stylesheet",
                  href: e,
                  "data-precedence": t
                },
                a
              ), (a = ui.get(f)) && yp(e, a);
              var y = d = i.createElement("link");
              ge(y), st(y, "link", e), y._p = new Promise(function(p, z) {
                y.onload = p, y.onerror = z;
              }), y.addEventListener("load", function() {
                h.loading |= A0;
              }), y.addEventListener("error", function() {
                h.loading |= vE;
              }), h.loading |= ni, Ch(d, t, i);
            }
            d = {
              type: "stylesheet",
              instance: d,
              count: 1,
              state: h
            }, o.set(f, d);
          }
        }
      },
      M: function(e, t) {
        xo.M(e, t);
        var a = Um;
        if (a && e) {
          var i = je(a).hoistableScripts, o = Ef(e), f = i.get(o);
          f || (f = a.querySelector(
            ho(o)
          ), f || (e = Je({ src: e, async: !0, type: "module" }, t), (t = ui.get(o)) && mo(e, t), f = a.createElement("script"), ge(f), st(f, "link", e), a.head.appendChild(f)), f = {
            type: "script",
            instance: f,
            count: 1,
            state: null
          }, i.set(o, f));
        }
      }
    };
    var Um = typeof document > "u" ? null : document, Bv = null, gA = 6e4, vA = 800, bA = 500, b1 = 0, S1 = null, qv = null, fd = fb, O0 = {
      $$typeof: In,
      Provider: null,
      Consumer: null,
      _currentValue: fd,
      _currentValue2: fd,
      _threadCount: 0
    }, EE = "%c%s%c", TE = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", AE = "", Yv = " ", SA = Function.prototype.bind, OE = !1, _E = null, zE = null, DE = null, RE = null, ME = null, CE = null, UE = null, HE = null, xE = null, NE = null;
    _E = function(e, t, a, i) {
      t = U(e, t), t !== null && (a = oe(t.memoizedState, a, 0, i), t.memoizedState = a, t.baseState = a, e.memoizedProps = Je({}, e.memoizedProps), a = Ll(e, 2), a !== null && al(a, e, 2));
    }, zE = function(e, t, a) {
      t = U(e, t), t !== null && (a = Ue(t.memoizedState, a, 0), t.memoizedState = a, t.baseState = a, e.memoizedProps = Je({}, e.memoizedProps), a = Ll(e, 2), a !== null && al(a, e, 2));
    }, DE = function(e, t, a, i) {
      t = U(e, t), t !== null && (a = j(t.memoizedState, a, i), t.memoizedState = a, t.baseState = a, e.memoizedProps = Je({}, e.memoizedProps), a = Ll(e, 2), a !== null && al(a, e, 2));
    }, RE = function(e, t, a) {
      e.pendingProps = oe(e.memoizedProps, t, 0, a), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ll(e, 2), t !== null && al(t, e, 2);
    }, ME = function(e, t) {
      e.pendingProps = Ue(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ll(e, 2), t !== null && al(t, e, 2);
    }, CE = function(e, t, a) {
      e.pendingProps = j(
        e.memoizedProps,
        t,
        a
      ), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Ll(e, 2), t !== null && al(t, e, 2);
    }, UE = function(e) {
      var t = Ll(e, 2);
      t !== null && al(t, e, 2);
    }, HE = function(e) {
      var t = Bo(), a = Ll(e, t);
      a !== null && al(a, e, t);
    }, xE = function(e) {
      yt = e;
    }, NE = function(e) {
      xe = e;
    };
    var Gv = !0, wv = null, E1 = !1, Ff = null, If = null, Pf = null, _0 = /* @__PURE__ */ new Map(), z0 = /* @__PURE__ */ new Map(), er = [], EA = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    ), Xv = null;
    if (Cs.prototype.render = Vu.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error("Cannot update an unmounted root.");
      var a = arguments;
      typeof a[1] == "function" ? console.error(
        "does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."
      ) : Le(a[1]) ? console.error(
        "You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root."
      ) : typeof a[1] < "u" && console.error(
        "You passed a second argument to root.render(...) but it only accepts one argument."
      ), a = e;
      var i = t.current, o = $l(i);
      bp(i, o, a, t, null, null);
    }, Cs.prototype.unmount = Vu.prototype.unmount = function() {
      var e = arguments;
      if (typeof e[0] == "function" && console.error(
        "does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."
      ), e = this._internalRoot, e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (vt & (ta | nu)) !== ma && console.error(
          "Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."
        ), bp(e.current, 2, null, e, null, null), no(), t[Bn] = null;
      }
    }, Cs.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = Qi();
        e = { blockedOn: null, target: e, priority: t };
        for (var a = 0; a < er.length && t !== 0 && t < er[a].priority; a++) ;
        er.splice(a, 0, e), a === 0 && qh(e);
      }
    }, (function() {
      var e = _p.version;
      if (e !== "19.2.1")
        throw Error(
          `Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      ` + (e + `
  - react-dom:  19.2.1
Learn more: https://react.dev/warnings/version-mismatch`)
        );
    })(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error(
      "React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"
    ), Rt.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error(
          "Argument appears to not be a ReactComponent. Keys: " + e
        ));
      return e = At(t), e = e !== null ? Be(e) : null, e = e === null ? null : e.stateNode, e;
    }, !(function() {
      var e = {
        bundleType: 1,
        version: "19.2.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: X,
        reconcilerVersion: "19.2.1"
      };
      return e.overrideHookState = _E, e.overrideHookStateDeletePath = zE, e.overrideHookStateRenamePath = DE, e.overrideProps = RE, e.overridePropsDeletePath = ME, e.overridePropsRenamePath = CE, e.scheduleUpdate = UE, e.scheduleRetry = HE, e.setErrorHandler = xE, e.setSuspenseHandler = NE, e.scheduleRefresh = se, e.scheduleRoot = ue, e.setRefreshHandler = bt, e.getCurrentFiber = Ep, tr(e);
    })() && vc && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
      var jE = window.location.protocol;
      /^(https?|file):$/.test(jE) && console.info(
        "%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (jE === "file:" ? `
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq` : ""),
        "font-weight:bold"
      );
    }
    C0.createRoot = function(e, t) {
      if (!Le(e))
        throw Error("Target container is not a DOM element.");
      Op(e);
      var a = !1, i = "", o = $d, f = vy, d = by;
      return t != null && (t.hydrate ? console.warn(
        "hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead."
      ) : typeof t == "object" && t !== null && t.$$typeof === Hn && console.error(
        `You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`
      ), t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (f = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = Hg(
        e,
        1,
        !1,
        null,
        null,
        a,
        i,
        null,
        o,
        f,
        d,
        qg
      ), e[Bn] = t.current, ys(e), new Vu(t);
    }, C0.hydrateRoot = function(e, t, a) {
      if (!Le(e))
        throw Error("Target container is not a DOM element.");
      Op(e), t === void 0 && console.error(
        "Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)"
      );
      var i = !1, o = "", f = $d, d = vy, h = by, y = null;
      return a != null && (a.unstable_strictMode === !0 && (i = !0), a.identifierPrefix !== void 0 && (o = a.identifierPrefix), a.onUncaughtError !== void 0 && (f = a.onUncaughtError), a.onCaughtError !== void 0 && (d = a.onCaughtError), a.onRecoverableError !== void 0 && (h = a.onRecoverableError), a.formState !== void 0 && (y = a.formState)), t = Hg(
        e,
        1,
        !0,
        t,
        a ?? null,
        i,
        o,
        y,
        f,
        d,
        h,
        qg
      ), t.context = vp(null), a = t.current, i = $l(a), i = vl(i), o = Ou(i), o.callback = null, va(a, o, i), Xn(i, "hydrateRoot()", null), a = i, t.current.lanes = a, Xi(t, a), Aa(t), e[Bn] = t.current, ys(e), new Cs(t);
    }, C0.version = "19.2.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })(), C0;
}
var WE;
function NA() {
  if (WE) return Vv.exports;
  WE = 1;
  var Q = {};
  function U() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) {
      if (Q.NODE_ENV !== "production")
        throw new Error("^_^");
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(U);
      } catch (oe) {
        console.error(oe);
      }
    }
  }
  return Q.NODE_ENV === "production" ? (U(), Vv.exports = HA()) : Vv.exports = xA(), Vv.exports;
}
var FE = NA();
class jA {
  config = null;
  widgets = [];
  isModalOpen = !1;
  activeGroup = null;
  currentProductId = null;
  currentProductConfig = null;
  availableGroups = [];
  listeners = /* @__PURE__ */ new Set();
  constructor() {
    if (typeof localStorage < "u") {
      const U = localStorage.getItem("cobuy_active_group");
      if (U)
        try {
          this.activeGroup = JSON.parse(U);
        } catch (oe) {
          console.error("Failed to parse saved group", oe);
        }
    }
  }
  init(U) {
    this.config = U, this.notify();
  }
  addWidget(U) {
    this.widgets.push(U), this.notify();
  }
  setModalOpen(U) {
    this.isModalOpen = U, this.notify();
  }
  setActiveGroup(U) {
    this.activeGroup = U, typeof localStorage < "u" && (U ? localStorage.setItem("cobuy_active_group", JSON.stringify(U)) : localStorage.removeItem("cobuy_active_group")), this.notify();
  }
  setCurrentProductId(U) {
    this.currentProductId = U, this.notify();
  }
  setCurrentProductConfig(U) {
    this.currentProductConfig = U, this.notify();
  }
  setAvailableGroups(U) {
    this.availableGroups = U, this.notify();
  }
  subscribe(U) {
    return this.listeners.add(U), () => {
      this.listeners.delete(U);
    };
  }
  notify() {
    this.listeners.forEach((U) => U());
  }
}
const ul = new jA();
var rd = xm();
const BA = ({ productId: Q }) => {
  const U = async () => {
    ul.setCurrentProductId(Q), ul.setModalOpen(!0);
  };
  return /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-widget", children: [
    /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-widget-text", children: [
      "Save up to ",
      /* @__PURE__ */ Re.jsx("span", { className: "cobuy-highlight", children: "30%" }),
      " with CoBuy"
    ] }),
    /* @__PURE__ */ Re.jsx("button", { className: "cobuy-widget-button", onClick: U, children: "Buy with CoBuy" })
  ] });
};
function qA() {
  const [Q, U] = rd.useState({
    isModalOpen: ul.isModalOpen,
    activeGroup: ul.activeGroup,
    config: ul.config,
    currentProductId: ul.currentProductId,
    currentProductConfig: ul.currentProductConfig,
    availableGroups: ul.availableGroups
  });
  return rd.useEffect(() => {
    const oe = () => {
      U({
        isModalOpen: ul.isModalOpen,
        activeGroup: ul.activeGroup,
        config: ul.config,
        currentProductId: ul.currentProductId,
        currentProductConfig: ul.currentProductConfig,
        availableGroups: ul.availableGroups
      });
    };
    return oe(), ul.subscribe(oe);
  }, []), Q;
}
const IE = {
  prod_headphones_001: { discount: "30%", requiredMembers: 3, image: "/examples/vanilla-js-app/headphones.jpg" },
  other_product: { discount: "20%", requiredMembers: 3, image: "/examples/vanilla-js-app/other.jpg" }
}, Kv = [
  {
    groupId: "group-demo-1",
    productId: "prod_headphones_001",
    currentMembers: 2,
    requiredMembers: 3,
    discount: "30%",
    expiresAt: Date.now() + 18e5
    // 30 mins
  },
  {
    groupId: "group-demo-2",
    productId: "prod_headphones_001",
    currentMembers: 1,
    requiredMembers: 3,
    discount: "30%",
    expiresAt: Date.now() + 72e5
    // 2 hours
  },
  {
    groupId: "group-demo-3",
    productId: "other_product",
    currentMembers: 1,
    requiredMembers: 3,
    discount: "20%",
    expiresAt: Date.now() + 36e5
  }
], Hm = {
  async getProductConfig(Q) {
    return await new Promise((U) => setTimeout(U, 200)), IE[Q] || { discount: "10%", requiredMembers: 5 };
  },
  async getGroups(Q) {
    return await new Promise((U) => setTimeout(U, 800)), Kv.filter((U) => U.productId === Q);
  },
  async getGroup(Q) {
    const U = await this.getGroups(Q);
    return U.length > 0 ? U[0] : null;
  },
  async createGroup(Q) {
    await new Promise((j) => setTimeout(j, 800));
    const U = IE[Q] || { discount: "10%", requiredMembers: 5 }, oe = {
      groupId: "group-" + Math.random().toString(36).substr(2, 9),
      productId: Q,
      currentMembers: 1,
      requiredMembers: U.requiredMembers,
      discount: U.discount,
      expiresAt: Date.now() + 36e5
      // 1 hour
    };
    return Kv.push(oe), oe;
  },
  async joinGroup(Q) {
    await new Promise((oe) => setTimeout(oe, 800));
    const U = Kv.find((oe) => oe.groupId === Q);
    if (!U) throw new Error("Group not found");
    return U.currentMembers < U.requiredMembers && (U.currentMembers += 1), { ...U };
  },
  async leaveGroup(Q) {
    await new Promise((oe) => setTimeout(oe, 500));
    const U = Kv.find((oe) => oe.groupId === Q);
    U && U.currentMembers > 0 && (U.currentMembers -= 1);
  }
}, YA = () => {
  const { isModalOpen: Q, activeGroup: U, currentProductId: oe, availableGroups: j, currentProductConfig: Me } = qA(), [Ue, xe] = rd.useState(!1), [yt, V] = rd.useState(!1), [Z, Xe] = rd.useState(Date.now());
  rd.useEffect(() => {
    Q && oe && !U && me();
  }, [Q, oe, U]);
  const me = async () => {
    if (oe) {
      V(!0);
      try {
        const [se, bt] = await Promise.all([
          Hm.getGroups(oe),
          Hm.getProductConfig(oe)
        ]);
        ul.setAvailableGroups(se), ul.setCurrentProductConfig(bt);
      } catch (se) {
        console.error("Failed to load groups", se);
      } finally {
        V(!1);
      }
    }
  };
  rd.useEffect(() => {
    const se = setInterval(() => Xe(Date.now()), 1e3);
    return () => clearInterval(se);
  }, []);
  const W = async () => {
    if (oe) {
      V(!0);
      try {
        const se = await Hm.createGroup(oe);
        ul.setActiveGroup(se), xe(!0);
      } catch (se) {
        console.error("Failed to create group", se);
      } finally {
        V(!1);
      }
    }
  }, x = async (se) => {
    V(!0);
    try {
      const bt = await Hm.joinGroup(se);
      ul.setActiveGroup(bt), xe(!0);
    } catch (bt) {
      console.error("Failed to join group", bt);
    } finally {
      V(!1);
    }
  };
  if (!Q) return null;
  const ue = () => {
    ul.setModalOpen(!1);
  };
  if (U) {
    const se = async () => {
      try {
        const Ie = await Hm.joinGroup(U.groupId);
        xe(!0), ul.setActiveGroup(Ie);
      } catch (Ie) {
        console.error("Failed to join group:", Ie);
      }
    }, bt = async () => {
      try {
        await Hm.leaveGroup(U.groupId), ul.setActiveGroup(null), xe(!1);
      } catch (Ie) {
        console.error("Failed to leave group:", Ie);
      }
    }, Le = () => {
      console.log("Proceeding to checkout", U);
      const Ie = ul.widgets.find((Gt) => Gt.productId === U.productId);
      Ie && Ie.onCheckout && Ie.onCheckout({
        groupId: U.groupId,
        productId: U.productId
      }), ue();
    }, Fe = U.currentMembers >= U.requiredMembers, St = U.currentMembers / U.requiredMembers * 100;
    return /* @__PURE__ */ Re.jsx("div", { className: "cobuy-modal-overlay", onClick: ue, children: /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-modal-content", onClick: (Ie) => Ie.stopPropagation(), children: [
      /* @__PURE__ */ Re.jsx("button", { className: "cobuy-modal-close", onClick: ue, children: "×" }),
      /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-modal-header", children: [
        /* @__PURE__ */ Re.jsx("h2", { children: "Group Buy Lobby" }),
        /* @__PURE__ */ Re.jsxs("p", { children: [
          "Save ",
          U.discount,
          " when the group fills up!"
        ] })
      ] }),
      /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-group-status", children: [
        /* @__PURE__ */ Re.jsx("div", { className: "cobuy-progress-bar", children: /* @__PURE__ */ Re.jsx("div", { className: "cobuy-progress-fill", style: { width: `${St}%` } }) }),
        /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-progress-text", children: [
          U.currentMembers,
          " / ",
          U.requiredMembers,
          " members joined"
        ] })
      ] }),
      /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-timer", children: [
        /* @__PURE__ */ Re.jsx("span", { children: "Expires in: " }),
        /* @__PURE__ */ Re.jsx("strong", { children: "00:59:59" })
      ] }),
      /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-actions", children: [
        !Ue && !Fe && /* @__PURE__ */ Re.jsx("button", { className: "cobuy-btn-primary", onClick: se, children: "Join Group" }),
        Ue && !Fe && /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-waiting-msg", children: [
          /* @__PURE__ */ Re.jsx("p", { children: "You've joined! Waiting for more members..." }),
          /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-share-buttons", children: [
            /* @__PURE__ */ Re.jsx("button", { children: "Share on WhatsApp" }),
            /* @__PURE__ */ Re.jsx("button", { children: "Copy Link" })
          ] }),
          /* @__PURE__ */ Re.jsx("button", { className: "cobuy-btn-text", onClick: bt, children: "Leave Group" })
        ] }),
        Fe && /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-success-msg", children: [
          /* @__PURE__ */ Re.jsx("p", { children: "Group Complete! Discount Unlocked." }),
          /* @__PURE__ */ Re.jsx("button", { className: "cobuy-btn-primary", onClick: Le, children: "Proceed to Checkout" })
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ Re.jsx("div", { className: "cobuy-modal-overlay", onClick: ue, children: /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-modal-content", onClick: (se) => se.stopPropagation(), children: [
    /* @__PURE__ */ Re.jsx("button", { className: "cobuy-modal-close", onClick: ue, children: "×" }),
    /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-modal-header", children: [
      /* @__PURE__ */ Re.jsx("h2", { children: "Available Groups" }),
      Me ? /* @__PURE__ */ Re.jsxs("p", { children: [
        "Save ",
        Me.discount,
        "!"
      ] }) : /* @__PURE__ */ Re.jsx("p", { children: "Join an existing group or create a new one to save!" })
    ] }),
    yt && /* @__PURE__ */ Re.jsx("div", { className: "cobuy-loading", children: "Loading..." }),
    !yt && /* @__PURE__ */ Re.jsx("div", { className: "cobuy-group-list", children: j.length === 0 ? /* @__PURE__ */ Re.jsx("p", { className: "cobuy-empty-state", children: "No active groups found. Be the first!" }) : j.map((se) => {
      const bt = Math.min(100, se.currentMembers / se.requiredMembers * 100), Le = se.expiresAt - Z, Fe = (St) => {
        if (St <= 0) return "Expired";
        const Ie = Math.floor(St / 1e3), Gt = Math.floor(Ie / 3600), At = Math.floor(Ie % 3600 / 60), Be = Ie % 60;
        return Gt > 0 ? `${Gt}h ${At}m` : At > 0 ? `${At}m ${Be}s` : `${Be}s`;
      };
      return /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-group-item", children: [
        /* @__PURE__ */ Re.jsx(
          "img",
          {
            className: "cobuy-group-image",
            src: Me && Me.image ? Me.image : "/examples/vanilla-js-app/default.jpg",
            alt: "group"
          }
        ),
        /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-group-info", children: [
          /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-group-meta", children: [
            /* @__PURE__ */ Re.jsxs("span", { className: "cobuy-members-count", children: [
              se.currentMembers,
              "/",
              se.requiredMembers,
              " members"
            ] }),
            /* @__PURE__ */ Re.jsxs("span", { className: "cobuy-expiry", children: [
              "Expires in ",
              Fe(Le)
            ] })
          ] }),
          /* @__PURE__ */ Re.jsx("div", { className: "cobuy-progress-bar small", children: /* @__PURE__ */ Re.jsx("div", { className: "cobuy-progress-fill", style: { width: `${bt}%` } }) })
        ] }),
        /* @__PURE__ */ Re.jsx(
          "button",
          {
            className: "cobuy-btn-secondary",
            onClick: () => x(se.groupId),
            disabled: se.currentMembers >= se.requiredMembers,
            children: se.currentMembers >= se.requiredMembers ? "Full" : "Join"
          }
        )
      ] }, se.groupId);
    }) }),
    /* @__PURE__ */ Re.jsxs("div", { className: "cobuy-actions", children: [
      /* @__PURE__ */ Re.jsx("div", { className: "cobuy-divider", children: /* @__PURE__ */ Re.jsx("span", { children: "OR" }) }),
      /* @__PURE__ */ Re.jsx("button", { className: "cobuy-btn-primary", onClick: W, disabled: yt, children: "Create New Group" })
    ] })
  ] }) });
}, GA = ".cobuy-widget{border:1px solid #e0e0e0;border-radius:var(--cobuy-border-radius);padding:12px;display:inline-flex;flex-direction:column;gap:8px;font-family:var(--cobuy-font-family);background:var(--cobuy-bg-color);box-shadow:0 2px 4px #0000000d;max-width:300px}.cobuy-widget-text{font-size:14px;color:var(--cobuy-text-color)}.cobuy-highlight{color:var(--cobuy-primary-color);font-weight:700}.cobuy-widget-button{background-color:var(--cobuy-primary-color);color:#fff;border:none;padding:8px 16px;border-radius:6px;font-weight:600;cursor:pointer;transition:background-color .2s}.cobuy-widget-button:hover{background-color:var(--cobuy-primary-hover)}", wA = '.cobuy-modal-overlay{position:fixed;inset:0;background-color:#00000080;display:flex;align-items:center;justify-content:center;z-index:9999;font-family:var(--cobuy-font-family)}.cobuy-modal-content{background:var(--cobuy-bg-color);padding:24px;border-radius:12px;width:90%;max-width:400px;position:relative;box-shadow:0 4px 20px #00000026;animation:cobuy-fade-in .2s ease-out}@keyframes cobuy-fade-in{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.cobuy-modal-close{position:absolute;top:12px;right:12px;background:none;border:none;font-size:24px;cursor:pointer;color:#666}.cobuy-modal-header h2{margin:0 0 8px;color:var(--cobuy-text-color)}.cobuy-modal-header p{margin:0 0 20px;color:#666}.cobuy-group-status{margin-bottom:20px}.cobuy-progress-bar{height:8px;background-color:#eee;border-radius:4px;overflow:hidden;margin-bottom:8px}.cobuy-progress-fill{height:100%;background-color:var(--cobuy-primary-color);transition:width .3s ease}.cobuy-progress-text{font-size:14px;color:#444;text-align:center}.cobuy-timer{text-align:center;margin-bottom:20px;font-size:14px;color:#666}.cobuy-actions{display:flex;flex-direction:column;gap:12px}.cobuy-btn-primary{background-color:var(--cobuy-primary-color);color:#fff;border:none;padding:12px;border-radius:var(--cobuy-border-radius);font-weight:600;font-size:16px;cursor:pointer;width:100%}.cobuy-btn-primary:hover{background-color:var(--cobuy-primary-hover)}.cobuy-waiting-msg{text-align:center}.cobuy-share-buttons{display:flex;gap:8px;justify-content:center;margin-top:12px}.cobuy-share-buttons button{padding:8px 12px;border:1px solid #ddd;background:#fff;border-radius:6px;cursor:pointer;font-size:13px}.cobuy-success-msg{text-align:center;color:var(--cobuy-primary-color)}.cobuy-group-list{max-height:300px;overflow-y:auto;margin-bottom:20px}.cobuy-group-item{display:flex;justify-content:space-between;align-items:center;padding:12px;border:1px solid #eee;border-radius:8px;margin-bottom:8px}.cobuy-group-info{display:flex;flex-direction:column;gap:4px}.cobuy-members-count{font-weight:700;color:var(--cobuy-text-color)}.cobuy-discount-badge{font-size:.8em;background:#e6f7ff;color:#0070f3;padding:2px 6px;border-radius:4px;display:inline-block}.cobuy-btn-secondary{background:transparent;border:1px solid var(--cobuy-primary-color);color:var(--cobuy-primary-color);padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:600;transition:all .2s}.cobuy-btn-secondary:hover{background:var(--cobuy-primary-color);color:#fff}.cobuy-btn-secondary:disabled{border-color:#ccc;color:#ccc;cursor:not-allowed;background:transparent}.cobuy-empty-state{text-align:center;color:#666;padding:20px 0}.cobuy-loading{text-align:center;padding:20px;color:#666}.cobuy-btn-text{background:none;border:none;color:#666;text-decoration:underline;cursor:pointer;font-size:14px;margin-top:12px;padding:4px}.cobuy-btn-text:hover{color:var(--cobuy-text-color)}.cobuy-divider{display:flex;align-items:center;text-align:center;color:#999;font-size:12px;margin:10px 0}.cobuy-divider:before,.cobuy-divider:after{content:"";flex:1;border-bottom:1px solid #eee}.cobuy-divider span{padding:0 10px}.cobuy-group-image{width:56px;height:56px;object-fit:cover;border-radius:8px;margin-right:12px;flex-shrink:0;box-shadow:0 6px 18px #00000014;transform-origin:center;animation:cobuy-bob 3s ease-in-out infinite}@keyframes cobuy-bob{0%{transform:translateY(0)}50%{transform:translateY(-4px) scale(1.01)}to{transform:translateY(0)}}.cobuy-group-meta{display:flex;gap:10px;align-items:center}.cobuy-expiry{font-size:12px;color:#888}.cobuy-progress-bar.small{height:6px;border-radius:6px;background:#f3f3f3;overflow:hidden;margin-top:6px}', XA = ':root{--cobuy-primary-color: #10b981;--cobuy-primary-hover: #059669;--cobuy-text-color: #333;--cobuy-bg-color: #fff;--cobuy-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;--cobuy-border-radius: 8px}';
function QA() {
  const Q = "cobuy-sdk-styles";
  if (document.getElementById(Q)) return;
  const U = document.createElement("style");
  U.id = Q, U.textContent = `
    ${XA}
    ${GA}
    ${wA}
  `, document.head.appendChild(U);
}
let O1 = !1, $v = null;
const LA = {
  init: (Q) => {
    if (O1) {
      console.warn("CoBuy already initialized");
      return;
    }
    if (QA(), ul.init(Q), Q.theme) {
      const oe = document.documentElement;
      Q.theme.primaryColor && oe.style.setProperty("--cobuy-primary-color", Q.theme.primaryColor), Q.theme.primaryHoverColor && oe.style.setProperty("--cobuy-primary-hover", Q.theme.primaryHoverColor), Q.theme.textColor && oe.style.setProperty("--cobuy-text-color", Q.theme.textColor), Q.theme.borderRadius && oe.style.setProperty("--cobuy-border-radius", Q.theme.borderRadius);
    }
    $v = document.createElement("div"), $v.id = "cobuy-modal-root", document.body.appendChild($v), FE.createRoot($v).render(/* @__PURE__ */ Re.jsx(YA, {})), O1 = !0;
  },
  renderWidget: (Q) => {
    if (!O1) {
      console.error("CoBuy.init() must be called before renderWidget");
      return;
    }
    let U = null;
    if (typeof Q.container == "string" ? U = document.querySelector(Q.container) : U = Q.container, !U) {
      console.error("CoBuy widget container not found:", Q.container);
      return;
    }
    ul.addWidget(Q), FE.createRoot(U).render(/* @__PURE__ */ Re.jsx(BA, { productId: Q.productId }));
  }
};
typeof window < "u" && (window.CoBuy = LA);
export {
  LA as default
};
