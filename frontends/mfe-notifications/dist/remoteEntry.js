var nf = Object.defineProperty;
var rf = (e, t, n) => t in e ? nf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Fi = (e, t, n) => rf(e, typeof t != "symbol" ? t + "" : t, n);
var Pu = { exports: {} }, vi = {}, Ru = { exports: {} }, R = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ir = Symbol.for("react.element"), of = Symbol.for("react.portal"), lf = Symbol.for("react.fragment"), sf = Symbol.for("react.strict_mode"), uf = Symbol.for("react.profiler"), af = Symbol.for("react.provider"), cf = Symbol.for("react.context"), ff = Symbol.for("react.forward_ref"), df = Symbol.for("react.suspense"), pf = Symbol.for("react.memo"), hf = Symbol.for("react.lazy"), ps = Symbol.iterator;
function mf(e) {
  return e === null || typeof e != "object" ? null : (e = ps && e[ps] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ou = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Lu = Object.assign, zu = {};
function dn(e, t, n) {
  this.props = e, this.context = t, this.refs = zu, this.updater = n || Ou;
}
dn.prototype.isReactComponent = {};
dn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
dn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Au() {
}
Au.prototype = dn.prototype;
function pl(e, t, n) {
  this.props = e, this.context = t, this.refs = zu, this.updater = n || Ou;
}
var hl = pl.prototype = new Au();
hl.constructor = pl;
Lu(hl, dn.prototype);
hl.isPureReactComponent = !0;
var hs = Array.isArray, Du = Object.prototype.hasOwnProperty, ml = { current: null }, Iu = { key: !0, ref: !0, __self: !0, __source: !0 };
function Bu(e, t, n) {
  var r, i = {}, o = null, l = null;
  if (t != null) for (r in t.ref !== void 0 && (l = t.ref), t.key !== void 0 && (o = "" + t.key), t) Du.call(t, r) && !Iu.hasOwnProperty(r) && (i[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) i.children = n;
  else if (1 < s) {
    for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
    i.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) i[r] === void 0 && (i[r] = s[r]);
  return { $$typeof: ir, type: e, key: o, ref: l, props: i, _owner: ml.current };
}
function yf(e, t) {
  return { $$typeof: ir, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function yl(e) {
  return typeof e == "object" && e !== null && e.$$typeof === ir;
}
function vf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var ms = /\/+/g;
function Ui(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? vf("" + e.key) : t.toString(36);
}
function Or(e, t, n, r, i) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var l = !1;
  if (e === null) l = !0;
  else switch (o) {
    case "string":
    case "number":
      l = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case ir:
        case of:
          l = !0;
      }
  }
  if (l) return l = e, i = i(l), e = r === "" ? "." + Ui(l, 0) : r, hs(i) ? (n = "", e != null && (n = e.replace(ms, "$&/") + "/"), Or(i, t, n, "", function(c) {
    return c;
  })) : i != null && (yl(i) && (i = yf(i, n + (!i.key || l && l.key === i.key ? "" : ("" + i.key).replace(ms, "$&/") + "/") + e)), t.push(i)), 1;
  if (l = 0, r = r === "" ? "." : r + ":", hs(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var u = r + Ui(o, s);
    l += Or(o, t, n, u, i);
  }
  else if (u = mf(e), typeof u == "function") for (e = u.call(e), s = 0; !(o = e.next()).done; ) o = o.value, u = r + Ui(o, s++), l += Or(o, t, n, u, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return l;
}
function fr(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return Or(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function gf(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ae = { current: null }, Lr = { transition: null }, wf = { ReactCurrentDispatcher: ae, ReactCurrentBatchConfig: Lr, ReactCurrentOwner: ml };
function Mu() {
  throw Error("act(...) is not supported in production builds of React.");
}
R.Children = { map: fr, forEach: function(e, t, n) {
  fr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return fr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return fr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!yl(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
R.Component = dn;
R.Fragment = lf;
R.Profiler = uf;
R.PureComponent = pl;
R.StrictMode = sf;
R.Suspense = df;
R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = wf;
R.act = Mu;
R.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Lu({}, e.props), i = e.key, o = e.ref, l = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, l = ml.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Du.call(t, u) && !Iu.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: ir, type: e.type, key: i, ref: o, props: r, _owner: l };
};
R.createContext = function(e) {
  return e = { $$typeof: cf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: af, _context: e }, e.Consumer = e;
};
R.createElement = Bu;
R.createFactory = function(e) {
  var t = Bu.bind(null, e);
  return t.type = e, t;
};
R.createRef = function() {
  return { current: null };
};
R.forwardRef = function(e) {
  return { $$typeof: ff, render: e };
};
R.isValidElement = yl;
R.lazy = function(e) {
  return { $$typeof: hf, _payload: { _status: -1, _result: e }, _init: gf };
};
R.memo = function(e, t) {
  return { $$typeof: pf, type: e, compare: t === void 0 ? null : t };
};
R.startTransition = function(e) {
  var t = Lr.transition;
  Lr.transition = {};
  try {
    e();
  } finally {
    Lr.transition = t;
  }
};
R.unstable_act = Mu;
R.useCallback = function(e, t) {
  return ae.current.useCallback(e, t);
};
R.useContext = function(e) {
  return ae.current.useContext(e);
};
R.useDebugValue = function() {
};
R.useDeferredValue = function(e) {
  return ae.current.useDeferredValue(e);
};
R.useEffect = function(e, t) {
  return ae.current.useEffect(e, t);
};
R.useId = function() {
  return ae.current.useId();
};
R.useImperativeHandle = function(e, t, n) {
  return ae.current.useImperativeHandle(e, t, n);
};
R.useInsertionEffect = function(e, t) {
  return ae.current.useInsertionEffect(e, t);
};
R.useLayoutEffect = function(e, t) {
  return ae.current.useLayoutEffect(e, t);
};
R.useMemo = function(e, t) {
  return ae.current.useMemo(e, t);
};
R.useReducer = function(e, t, n) {
  return ae.current.useReducer(e, t, n);
};
R.useRef = function(e) {
  return ae.current.useRef(e);
};
R.useState = function(e) {
  return ae.current.useState(e);
};
R.useSyncExternalStore = function(e, t, n) {
  return ae.current.useSyncExternalStore(e, t, n);
};
R.useTransition = function() {
  return ae.current.useTransition();
};
R.version = "18.3.1";
Ru.exports = R;
var Qe = Ru.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kf = Qe, _f = Symbol.for("react.element"), Sf = Symbol.for("react.fragment"), Ef = Object.prototype.hasOwnProperty, xf = kf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Cf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Fu(e, t, n) {
  var r, i = {}, o = null, l = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (l = t.ref);
  for (r in t) Ef.call(t, r) && !Cf.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: _f, type: e, key: o, ref: l, props: i, _owner: xf.current };
}
vi.Fragment = Sf;
vi.jsx = Fu;
vi.jsxs = Fu;
Pu.exports = vi;
var Q = Pu.exports;
const We = /* @__PURE__ */ Object.create(null);
We.open = "0";
We.close = "1";
We.ping = "2";
We.pong = "3";
We.message = "4";
We.upgrade = "5";
We.noop = "6";
const zr = /* @__PURE__ */ Object.create(null);
Object.keys(We).forEach((e) => {
  zr[We[e]] = e;
});
const yo = { type: "error", data: "parser error" }, Uu = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", ju = typeof ArrayBuffer == "function", $u = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, vl = ({ type: e, data: t }, n, r) => Uu && t instanceof Blob ? n ? r(t) : ys(t, r) : ju && (t instanceof ArrayBuffer || $u(t)) ? n ? r(t) : ys(new Blob([t]), r) : r(We[e] + (t || "")), ys = (e, t) => {
  const n = new FileReader();
  return n.onload = function() {
    const r = n.result.split(",")[1];
    t("b" + (r || ""));
  }, n.readAsDataURL(e);
};
function vs(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
let ji;
function Nf(e, t) {
  if (Uu && e.data instanceof Blob)
    return e.data.arrayBuffer().then(vs).then(t);
  if (ju && (e.data instanceof ArrayBuffer || $u(e.data)))
    return t(vs(e.data));
  vl(e, !1, (n) => {
    ji || (ji = new TextEncoder()), t(ji.encode(n));
  });
}
const gs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Tn = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < gs.length; e++)
  Tn[gs.charCodeAt(e)] = e;
const Tf = (e) => {
  let t = e.length * 0.75, n = e.length, r, i = 0, o, l, s, u;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const c = new ArrayBuffer(t), h = new Uint8Array(c);
  for (r = 0; r < n; r += 4)
    o = Tn[e.charCodeAt(r)], l = Tn[e.charCodeAt(r + 1)], s = Tn[e.charCodeAt(r + 2)], u = Tn[e.charCodeAt(r + 3)], h[i++] = o << 2 | l >> 4, h[i++] = (l & 15) << 4 | s >> 2, h[i++] = (s & 3) << 6 | u & 63;
  return c;
}, Pf = typeof ArrayBuffer == "function", gl = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: Vu(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: Rf(e.substring(1), t)
  } : zr[n] ? e.length > 1 ? {
    type: zr[n],
    data: e.substring(1)
  } : {
    type: zr[n]
  } : yo;
}, Rf = (e, t) => {
  if (Pf) {
    const n = Tf(e);
    return Vu(n, t);
  } else
    return { base64: !0, data: e };
}, Vu = (e, t) => {
  switch (t) {
    case "blob":
      return e instanceof Blob ? e : new Blob([e]);
    case "arraybuffer":
    default:
      return e instanceof ArrayBuffer ? e : e.buffer;
  }
}, Hu = "", Of = (e, t) => {
  const n = e.length, r = new Array(n);
  let i = 0;
  e.forEach((o, l) => {
    vl(o, !1, (s) => {
      r[l] = s, ++i === n && t(r.join(Hu));
    });
  });
}, Lf = (e, t) => {
  const n = e.split(Hu), r = [];
  for (let i = 0; i < n.length; i++) {
    const o = gl(n[i], t);
    if (r.push(o), o.type === "error")
      break;
  }
  return r;
};
function zf() {
  return new TransformStream({
    transform(e, t) {
      Nf(e, (n) => {
        const r = n.length;
        let i;
        if (r < 126)
          i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, r);
        else if (r < 65536) {
          i = new Uint8Array(3);
          const o = new DataView(i.buffer);
          o.setUint8(0, 126), o.setUint16(1, r);
        } else {
          i = new Uint8Array(9);
          const o = new DataView(i.buffer);
          o.setUint8(0, 127), o.setBigUint64(1, BigInt(r));
        }
        e.data && typeof e.data != "string" && (i[0] |= 128), t.enqueue(i), t.enqueue(n);
      });
    }
  });
}
let $i;
function dr(e) {
  return e.reduce((t, n) => t + n.length, 0);
}
function pr(e, t) {
  if (e[0].length === t)
    return e.shift();
  const n = new Uint8Array(t);
  let r = 0;
  for (let i = 0; i < t; i++)
    n[i] = e[0][r++], r === e[0].length && (e.shift(), r = 0);
  return e.length && r < e[0].length && (e[0] = e[0].slice(r)), n;
}
function Af(e, t) {
  $i || ($i = new TextDecoder());
  const n = [];
  let r = 0, i = -1, o = !1;
  return new TransformStream({
    transform(l, s) {
      for (n.push(l); ; ) {
        if (r === 0) {
          if (dr(n) < 1)
            break;
          const u = pr(n, 1);
          o = (u[0] & 128) === 128, i = u[0] & 127, i < 126 ? r = 3 : i === 126 ? r = 1 : r = 2;
        } else if (r === 1) {
          if (dr(n) < 2)
            break;
          const u = pr(n, 2);
          i = new DataView(u.buffer, u.byteOffset, u.length).getUint16(0), r = 3;
        } else if (r === 2) {
          if (dr(n) < 8)
            break;
          const u = pr(n, 8), c = new DataView(u.buffer, u.byteOffset, u.length), h = c.getUint32(0);
          if (h > Math.pow(2, 21) - 1) {
            s.enqueue(yo);
            break;
          }
          i = h * Math.pow(2, 32) + c.getUint32(4), r = 3;
        } else {
          if (dr(n) < i)
            break;
          const u = pr(n, i);
          s.enqueue(gl(o ? u : $i.decode(u), t)), r = 0;
        }
        if (i === 0 || i > e) {
          s.enqueue(yo);
          break;
        }
      }
    }
  });
}
const Wu = 4;
function q(e) {
  if (e) return Df(e);
}
function Df(e) {
  for (var t in q.prototype)
    e[t] = q.prototype[t];
  return e;
}
q.prototype.on = q.prototype.addEventListener = function(e, t) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e] = this._callbacks["$" + e] || []).push(t), this;
};
q.prototype.once = function(e, t) {
  function n() {
    this.off(e, n), t.apply(this, arguments);
  }
  return n.fn = t, this.on(e, n), this;
};
q.prototype.off = q.prototype.removeListener = q.prototype.removeAllListeners = q.prototype.removeEventListener = function(e, t) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var n = this._callbacks["$" + e];
  if (!n) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + e], this;
  for (var r, i = 0; i < n.length; i++)
    if (r = n[i], r === t || r.fn === t) {
      n.splice(i, 1);
      break;
    }
  return n.length === 0 && delete this._callbacks["$" + e], this;
};
q.prototype.emit = function(e) {
  this._callbacks = this._callbacks || {};
  for (var t = new Array(arguments.length - 1), n = this._callbacks["$" + e], r = 1; r < arguments.length; r++)
    t[r - 1] = arguments[r];
  if (n) {
    n = n.slice(0);
    for (var r = 0, i = n.length; r < i; ++r)
      n[r].apply(this, t);
  }
  return this;
};
q.prototype.emitReserved = q.prototype.emit;
q.prototype.listeners = function(e) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + e] || [];
};
q.prototype.hasListeners = function(e) {
  return !!this.listeners(e).length;
};
const gi = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), Se = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), If = "arraybuffer";
function Qu(e, ...t) {
  return t.reduce((n, r) => (e.hasOwnProperty(r) && (n[r] = e[r]), n), {});
}
const Bf = Se.setTimeout, Mf = Se.clearTimeout;
function wi(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = Bf.bind(Se), e.clearTimeoutFn = Mf.bind(Se)) : (e.setTimeoutFn = Se.setTimeout.bind(Se), e.clearTimeoutFn = Se.clearTimeout.bind(Se));
}
const Ff = 1.33;
function Uf(e) {
  return typeof e == "string" ? jf(e) : Math.ceil((e.byteLength || e.size) * Ff);
}
function jf(e) {
  let t = 0, n = 0;
  for (let r = 0, i = e.length; r < i; r++)
    t = e.charCodeAt(r), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (r++, n += 4);
  return n;
}
function Ku() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function $f(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function Vf(e) {
  let t = {}, n = e.split("&");
  for (let r = 0, i = n.length; r < i; r++) {
    let o = n[r].split("=");
    t[decodeURIComponent(o[0])] = decodeURIComponent(o.slice(1).join("="));
  }
  return t;
}
class Hf extends Error {
  constructor(t, n, r) {
    super(t), this.description = n, this.context = r, this.type = "TransportError";
  }
}
class wl extends q {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(t) {
    super(), this.writable = !1, wi(this, t), this.opts = t, this.query = t.query, this.socket = t.socket, this.supportsBinary = !t.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(t, n, r) {
    return super.emitReserved("error", new Hf(t, n, r)), this;
  }
  /**
   * Opens the transport.
   */
  open() {
    return this.readyState = "opening", this.doOpen(), this;
  }
  /**
   * Closes the transport.
   */
  close() {
    return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(), this.onClose()), this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(t) {
    this.readyState === "open" && this.write(t);
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open", this.writable = !0, super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(t) {
    const n = gl(t, this.socket.binaryType);
    this.onPacket(n);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(t) {
    super.emitReserved("packet", t);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(t) {
    this.readyState = "closed", super.emitReserved("close", t);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(t) {
  }
  createUri(t, n = {}) {
    return t + "://" + this._hostname() + this._port() + this.opts.path + this._query(n);
  }
  _hostname() {
    const t = this.opts.hostname;
    return t.indexOf(":") === -1 ? t : "[" + t + "]";
  }
  _port() {
    return this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : "";
  }
  _query(t) {
    const n = $f(t);
    return n.length ? "?" + n : "";
  }
}
class Wf extends wl {
  constructor() {
    super(...arguments), this._polling = !1;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(t) {
    this.readyState = "pausing";
    const n = () => {
      this.readyState = "paused", t();
    };
    if (this._polling || !this.writable) {
      let r = 0;
      this._polling && (r++, this.once("pollComplete", function() {
        --r || n();
      })), this.writable || (r++, this.once("drain", function() {
        --r || n();
      }));
    } else
      n();
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = !0, this.doPoll(), this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(t) {
    const n = (r) => {
      if (this.readyState === "opening" && r.type === "open" && this.onOpen(), r.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(r);
    };
    Lf(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const t = () => {
      this.write([{ type: "close" }]);
    };
    this.readyState === "open" ? t() : this.once("open", t);
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(t) {
    this.writable = !1, Of(t, (n) => {
      this.doWrite(n, () => {
        this.writable = !0, this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const t = this.opts.secure ? "https" : "http", n = this.query || {};
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = Ku()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n);
  }
}
let Yu = !1;
try {
  Yu = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const Qf = Yu;
function Kf() {
}
class Yf extends Wf {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(t) {
    if (super(t), typeof location < "u") {
      const n = location.protocol === "https:";
      let r = location.port;
      r || (r = n ? "443" : "80"), this.xd = typeof location < "u" && t.hostname !== location.hostname || r !== t.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data - data to send.
   * @param {Function} fn - called upon flush.
   * @private
   */
  doWrite(t, n) {
    const r = this.request({
      method: "POST",
      data: t
    });
    r.on("success", n), r.on("error", (i, o) => {
      this.onError("xhr post error", i, o);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const t = this.request();
    t.on("data", this.onData.bind(this)), t.on("error", (n, r) => {
      this.onError("xhr poll error", n, r);
    }), this.pollXhr = t;
  }
}
class $e extends q {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(t, n, r) {
    super(), this.createRequest = t, wi(this, r), this._opts = r, this._method = r.method || "GET", this._uri = n, this._data = r.data !== void 0 ? r.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var t;
    const n = Qu(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    n.xdomain = !!this._opts.xd;
    const r = this._xhr = this.createRequest(n);
    try {
      r.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          r.setDisableHeaderCheck && r.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(i) && r.setRequestHeader(i, this._opts.extraHeaders[i]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          r.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        r.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (t = this._opts.cookieJar) === null || t === void 0 || t.addCookies(r), "withCredentials" in r && (r.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (r.timeout = this._opts.requestTimeout), r.onreadystatechange = () => {
        var i;
        r.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(
          // @ts-ignore
          r.getResponseHeader("set-cookie")
        )), r.readyState === 4 && (r.status === 200 || r.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof r.status == "number" ? r.status : 0);
        }, 0));
      }, r.send(this._data);
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = $e.requestsCount++, $e.requests[this._index] = this);
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(t) {
    this.emitReserved("error", t, this._xhr), this._cleanup(!0);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(t) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = Kf, t)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete $e.requests[this._index], this._xhr = null;
    }
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const t = this._xhr.responseText;
    t !== null && (this.emitReserved("data", t), this.emitReserved("success"), this._cleanup());
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
$e.requestsCount = 0;
$e.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", ws);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in Se ? "pagehide" : "unload";
    addEventListener(e, ws, !1);
  }
}
function ws() {
  for (let e in $e.requests)
    $e.requests.hasOwnProperty(e) && $e.requests[e].abort();
}
const qf = function() {
  const e = qu({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class Xf extends Yf {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = qf && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new $e(qu, this.uri(), t);
  }
}
function qu(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || Qf))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new Se[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const Xu = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class Gf extends wl {
  get name() {
    return "websocket";
  }
  doOpen() {
    const t = this.uri(), n = this.opts.protocols, r = Xu ? {} : Qu(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (r.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(t, n, r);
    } catch (i) {
      return this.emitReserved("error", i);
    }
    this.ws.binaryType = this.socket.binaryType, this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
    }, this.ws.onclose = (t) => this.onClose({
      description: "websocket connection closed",
      context: t
    }), this.ws.onmessage = (t) => this.onData(t.data), this.ws.onerror = (t) => this.onError("websocket error", t);
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const r = t[n], i = n === t.length - 1;
      vl(r, this.supportsBinary, (o) => {
        try {
          this.doWrite(r, o);
        } catch {
        }
        i && gi(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    typeof this.ws < "u" && (this.ws.onerror = () => {
    }, this.ws.close(), this.ws = null);
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const t = this.opts.secure ? "wss" : "ws", n = this.query || {};
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = Ku()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n);
  }
}
const Vi = Se.WebSocket || Se.MozWebSocket;
class Jf extends Gf {
  createSocket(t, n, r) {
    return Xu ? new Vi(t, n, r) : n ? new Vi(t, n) : new Vi(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class Zf extends wl {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (t) {
      return this.emitReserved("error", t);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((t) => {
      this.onError("webtransport error", t);
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((t) => {
        const n = Af(Number.MAX_SAFE_INTEGER, this.socket.binaryType), r = t.readable.pipeThrough(n).getReader(), i = zf();
        i.readable.pipeTo(t.writable), this._writer = i.writable.getWriter();
        const o = () => {
          r.read().then(({ done: s, value: u }) => {
            s || (this.onPacket(u), o());
          }).catch((s) => {
          });
        };
        o();
        const l = { type: "open" };
        this.query.sid && (l.data = `{"sid":"${this.query.sid}"}`), this._writer.write(l).then(() => this.onOpen());
      });
    });
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const r = t[n], i = n === t.length - 1;
      this._writer.write(r).then(() => {
        i && gi(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    var t;
    (t = this._transport) === null || t === void 0 || t.close();
  }
}
const bf = {
  websocket: Jf,
  webtransport: Zf,
  polling: Xf
}, ed = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, td = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function vo(e) {
  if (e.length > 8e3)
    throw "URI too long";
  const t = e, n = e.indexOf("["), r = e.indexOf("]");
  n != -1 && r != -1 && (e = e.substring(0, n) + e.substring(n, r).replace(/:/g, ";") + e.substring(r, e.length));
  let i = ed.exec(e || ""), o = {}, l = 14;
  for (; l--; )
    o[td[l]] = i[l] || "";
  return n != -1 && r != -1 && (o.source = t, o.host = o.host.substring(1, o.host.length - 1).replace(/;/g, ":"), o.authority = o.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), o.ipv6uri = !0), o.pathNames = nd(o, o.path), o.queryKey = rd(o, o.query), o;
}
function nd(e, t) {
  const n = /\/{2,9}/g, r = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && r.splice(0, 1), t.slice(-1) == "/" && r.splice(r.length - 1, 1), r;
}
function rd(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(r, i, o) {
    i && (n[i] = o);
  }), n;
}
const go = typeof addEventListener == "function" && typeof removeEventListener == "function", Ar = [];
go && addEventListener("offline", () => {
  Ar.forEach((e) => e());
}, !1);
let Gu = class Ut extends q {
  constructor(t, n = {}) {
    var r, i;
    if (super(), this.binaryType = If, this.writeBuffer = [], this._prevBufferLen = 0, this._upgrades = [], this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const o = vo(t);
      n.hostname = o.host, n.secure = o.protocol === "https" || o.protocol === "wss", n.port = o.port, o.query && (n.query = o.query);
    } else n.host && (n.hostname = vo(n.host).host);
    if (wi(this, n), this.secure = n.secure != null ? n.secure : typeof location < "u" && location.protocol === "https:", n.hostname && !n.port && (n.port = this.secure ? "443" : "80"), this.hostname = n.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = n.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), n.transportImplementations && n.transports)
      throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
    n.transportImplementations || !((r = n.transports) === null || r === void 0) && r.length && typeof n.transports[0] == "function" ? (this.transports = [], this._transportsByName = /* @__PURE__ */ Object.create(null), ((i = n.transportImplementations) !== null && i !== void 0 ? i : n.transports).forEach((o) => {
      const l = o.prototype.name;
      this.transports.push(l), this._transportsByName[l] = o;
    })) : (this.transports = n.transports ? [...n.transports] : ["polling", "websocket", "webtransport"], this._transportsByName = bf), this.opts = Object.assign({
      path: "/engine.io",
      agent: !1,
      withCredentials: !1,
      upgrade: !0,
      timestampParam: "t",
      rememberUpgrade: !1,
      addTrailingSlash: !0,
      rejectUnauthorized: !0,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: !1
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = Vf(this.opts.query)), go && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Ar.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(t) {
    const n = Object.assign({}, this.opts.query);
    n.EIO = Wu, n.transport = t, this.id && (n.sid = this.id);
    const r = Object.assign({}, this.opts, {
      query: n,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[t]);
    return new this._transportsByName[t](r);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const t = this.opts.rememberUpgrade && Ut.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const n = this.createTransport(t);
    n.open(), this.setTransport(n);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(t) {
    this.transport && this.transport.removeAllListeners(), this.transport = t, t.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (n) => this._onClose("transport close", n));
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(t) {
    let n = this.createTransport(t), r = !1;
    Ut.priorWebsocketSuccess = !1;
    const i = () => {
      r || (n.send([{ type: "ping", data: "probe" }]), n.once("packet", (m) => {
        if (!r)
          if (m.type === "pong" && m.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n)
              return;
            Ut.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
              r || this.readyState !== "closed" && (h(), this.setTransport(n), n.send([{ type: "upgrade" }]), this.emitReserved("upgrade", n), n = null, this.upgrading = !1, this.flush());
            });
          } else {
            const p = new Error("probe error");
            p.transport = n.name, this.emitReserved("upgradeError", p);
          }
      }));
    };
    function o() {
      r || (r = !0, h(), n.close(), n = null);
    }
    const l = (m) => {
      const p = new Error("probe error: " + m);
      p.transport = n.name, o(), this.emitReserved("upgradeError", p);
    };
    function s() {
      l("transport closed");
    }
    function u() {
      l("socket closed");
    }
    function c(m) {
      n && m.name !== n.name && o();
    }
    const h = () => {
      n.removeListener("open", i), n.removeListener("error", l), n.removeListener("close", s), this.off("close", u), this.off("upgrading", c);
    };
    n.once("open", i), n.once("error", l), n.once("close", s), this.once("close", u), this.once("upgrading", c), this._upgrades.indexOf("webtransport") !== -1 && t !== "webtransport" ? this.setTimeoutFn(() => {
      r || n.open();
    }, 200) : n.open();
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    if (this.readyState = "open", Ut.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush(), this.readyState === "open" && this.opts.upgrade)
      for (let t = 0; t < this._upgrades.length; t++)
        this._probe(this._upgrades[t]);
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(t) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
      switch (this.emitReserved("packet", t), this.emitReserved("heartbeat"), t.type) {
        case "open":
          this.onHandshake(JSON.parse(t.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          const n = new Error("server error");
          n.code = t.data, this._onError(n);
          break;
        case "message":
          this.emitReserved("data", t.data), this.emitReserved("message", t.data);
          break;
      }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(t) {
    this.emitReserved("handshake", t), this.id = t.sid, this.transport.query.sid = t.sid, this._upgrades = this._filterUpgrades(t.upgrades), this._pingInterval = t.pingInterval, this._pingTimeout = t.pingTimeout, this._maxPayload = t.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const t = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + t, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, t), this.opts.autoUnref && this._pingTimeoutTimer.unref();
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush();
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const t = this._getWritablePackets();
      this.transport.send(t), this._prevBufferLen = t.length, this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1))
      return this.writeBuffer;
    let n = 1;
    for (let r = 0; r < this.writeBuffer.length; r++) {
      const i = this.writeBuffer[r].data;
      if (i && (n += Uf(i)), r > 0 && n > this._maxPayload)
        return this.writeBuffer.slice(0, r);
      n += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return !0;
    const t = Date.now() > this._pingTimeoutTime;
    return t && (this._pingTimeoutTime = 0, gi(() => {
      this._onClose("ping timeout");
    }, this.setTimeoutFn)), t;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(t, n, r) {
    return this._sendPacket("message", t, n, r), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(t, n, r) {
    return this._sendPacket("message", t, n, r), this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type - packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(t, n, r, i) {
    if (typeof n == "function" && (i = n, n = void 0), typeof r == "function" && (i = r, r = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    r = r || {}, r.compress = r.compress !== !1;
    const o = {
      type: t,
      data: n,
      options: r
    };
    this.emitReserved("packetCreate", o), this.writeBuffer.push(o), i && this.once("flush", i), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const t = () => {
      this._onClose("forced close"), this.transport.close();
    }, n = () => {
      this.off("upgrade", n), this.off("upgradeError", n), t();
    }, r = () => {
      this.once("upgrade", n), this.once("upgradeError", n);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? r() : t();
    }) : this.upgrading ? r() : t()), this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(t) {
    if (Ut.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
      return this.transports.shift(), this._open();
    this.emitReserved("error", t), this._onClose("transport error", t);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(t, n) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), go && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const r = Ar.indexOf(this._offlineEventListener);
        r !== -1 && Ar.splice(r, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(t) {
    const n = [];
    for (let r = 0; r < t.length; r++)
      ~this.transports.indexOf(t[r]) && n.push(t[r]);
    return n;
  }
};
Gu.protocol = Wu;
function id(e, t = "", n) {
  let r = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), r = vo(e)), r.port || (/^(http|ws)$/.test(r.protocol) ? r.port = "80" : /^(http|ws)s$/.test(r.protocol) && (r.port = "443")), r.path = r.path || "/";
  const o = r.host.indexOf(":") !== -1 ? "[" + r.host + "]" : r.host;
  return r.id = r.protocol + "://" + o + ":" + r.port + t, r.href = r.protocol + "://" + o + (n && n.port === r.port ? "" : ":" + r.port), r;
}
const od = typeof ArrayBuffer == "function", ld = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, Ju = Object.prototype.toString, sd = typeof Blob == "function" || typeof Blob < "u" && Ju.call(Blob) === "[object BlobConstructor]", ud = typeof File == "function" || typeof File < "u" && Ju.call(File) === "[object FileConstructor]";
function kl(e) {
  return od && (e instanceof ArrayBuffer || ld(e)) || sd && e instanceof Blob || ud && e instanceof File;
}
function Dr(e, t) {
  if (!e || typeof e != "object")
    return !1;
  if (Array.isArray(e)) {
    for (let n = 0, r = e.length; n < r; n++)
      if (Dr(e[n]))
        return !0;
    return !1;
  }
  if (kl(e))
    return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1)
    return Dr(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && Dr(e[n]))
      return !0;
  return !1;
}
function ad(e) {
  const t = [], n = e.data, r = e;
  return r.data = Ir(n, t), r.attachments = t.length, { packet: r, buffers: t };
}
function Ir(e, t, n) {
  if (!e)
    return e;
  if (kl(e)) {
    const r = { _placeholder: !0, num: t.length };
    return t.push(e), r;
  } else if (Array.isArray(e)) {
    const r = new Array(e.length);
    for (let i = 0; i < e.length; i++)
      r[i] = Ir(e[i], t);
    return r;
  } else if (typeof e == "object" && !(e instanceof Date)) {
    if (e.toJSON && typeof e.toJSON == "function" && !n)
      return Ir(e.toJSON(), t, !0);
    const r = {};
    for (const i in e)
      Object.prototype.hasOwnProperty.call(e, i) && (r[i] = Ir(e[i], t));
    return r;
  }
  return e;
}
function cd(e, t) {
  return e.data = wo(e.data, t), delete e.attachments, e;
}
function wo(e, t) {
  if (!e)
    return e;
  if (e && e._placeholder === !0) {
    if (typeof e.num == "number" && e.num >= 0 && e.num < t.length)
      return t[e.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
      e[n] = wo(e[n], t);
  else if (typeof e == "object")
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (e[n] = wo(e[n], t));
  return e;
}
const fd = [
  "connect",
  // used on the client side
  "connect_error",
  // used on the client side
  "disconnect",
  // used on both sides
  "disconnecting",
  // used on the server side
  "newListener",
  // used by the Node.js EventEmitter
  "removeListener"
  // used by the Node.js EventEmitter
];
var L;
(function(e) {
  e[e.CONNECT = 0] = "CONNECT", e[e.DISCONNECT = 1] = "DISCONNECT", e[e.EVENT = 2] = "EVENT", e[e.ACK = 3] = "ACK", e[e.CONNECT_ERROR = 4] = "CONNECT_ERROR", e[e.BINARY_EVENT = 5] = "BINARY_EVENT", e[e.BINARY_ACK = 6] = "BINARY_ACK";
})(L || (L = {}));
class dd {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(t) {
    this.replacer = t;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(t) {
    return (t.type === L.EVENT || t.type === L.ACK) && Dr(t) ? this.encodeAsBinary({
      type: t.type === L.EVENT ? L.BINARY_EVENT : L.BINARY_ACK,
      nsp: t.nsp,
      data: t.data,
      id: t.id
    }) : [this.encodeAsString(t)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(t) {
    let n = "" + t.type;
    return (t.type === L.BINARY_EVENT || t.type === L.BINARY_ACK) && (n += t.attachments + "-"), t.nsp && t.nsp !== "/" && (n += t.nsp + ","), t.id != null && (n += t.id), t.data != null && (n += JSON.stringify(t.data, this.replacer)), n;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(t) {
    const n = ad(t), r = this.encodeAsString(n.packet), i = n.buffers;
    return i.unshift(r), i;
  }
}
class _l extends q {
  /**
   * Decoder constructor
   */
  constructor(t) {
    super(), this.opts = Object.assign({
      reviver: void 0,
      maxAttachments: 10
    }, typeof t == "function" ? { reviver: t } : t);
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(t) {
    let n;
    if (typeof t == "string") {
      if (this.reconstructor)
        throw new Error("got plaintext data when reconstructing a packet");
      n = this.decodeString(t);
      const r = n.type === L.BINARY_EVENT;
      r || n.type === L.BINARY_ACK ? (n.type = r ? L.EVENT : L.ACK, this.reconstructor = new pd(n)) : super.emitReserved("decoded", n);
    } else if (kl(t) || t.base64)
      if (this.reconstructor)
        n = this.reconstructor.takeBinaryData(t), n && (this.reconstructor = null, super.emitReserved("decoded", n));
      else
        throw new Error("got binary data when not reconstructing a packet");
    else
      throw new Error("Unknown type: " + t);
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(t) {
    let n = 0;
    const r = {
      type: Number(t.charAt(0))
    };
    if (L[r.type] === void 0)
      throw new Error("unknown packet type " + r.type);
    if (r.type === L.BINARY_EVENT || r.type === L.BINARY_ACK) {
      const o = n + 1;
      for (; t.charAt(++n) !== "-" && n != t.length; )
        ;
      const l = t.substring(o, n);
      if (l != Number(l) || t.charAt(n) !== "-")
        throw new Error("Illegal attachments");
      const s = Number(l);
      if (!hd(s) || s < 1)
        throw new Error("Illegal attachments");
      if (s > this.opts.maxAttachments)
        throw new Error("too many attachments");
      r.attachments = s;
    }
    if (t.charAt(n + 1) === "/") {
      const o = n + 1;
      for (; ++n && !(t.charAt(n) === "," || n === t.length); )
        ;
      r.nsp = t.substring(o, n);
    } else
      r.nsp = "/";
    const i = t.charAt(n + 1);
    if (i !== "" && Number(i) == i) {
      const o = n + 1;
      for (; ++n; ) {
        const l = t.charAt(n);
        if (l == null || Number(l) != l) {
          --n;
          break;
        }
        if (n === t.length)
          break;
      }
      r.id = Number(t.substring(o, n + 1));
    }
    if (t.charAt(++n)) {
      const o = this.tryParse(t.substr(n));
      if (_l.isPayloadValid(r.type, o))
        r.data = o;
      else
        throw new Error("invalid payload");
    }
    return r;
  }
  tryParse(t) {
    try {
      return JSON.parse(t, this.opts.reviver);
    } catch {
      return !1;
    }
  }
  static isPayloadValid(t, n) {
    switch (t) {
      case L.CONNECT:
        return ks(n);
      case L.DISCONNECT:
        return n === void 0;
      case L.CONNECT_ERROR:
        return typeof n == "string" || ks(n);
      case L.EVENT:
      case L.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && fd.indexOf(n[0]) === -1);
      case L.ACK:
      case L.BINARY_ACK:
        return Array.isArray(n);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
  }
}
class pd {
  constructor(t) {
    this.packet = t, this.buffers = [], this.reconPack = t;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(t) {
    if (this.buffers.push(t), this.buffers.length === this.reconPack.attachments) {
      const n = cd(this.reconPack, this.buffers);
      return this.finishedReconstruction(), n;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null, this.buffers = [];
  }
}
const hd = Number.isInteger || function(e) {
  return typeof e == "number" && isFinite(e) && Math.floor(e) === e;
};
function ks(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
const md = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: _l,
  Encoder: dd,
  get PacketType() {
    return L;
  }
}, Symbol.toStringTag, { value: "Module" }));
function ze(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const yd = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Zu extends q {
  /**
   * `Socket` constructor.
   */
  constructor(t, n, r) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = t, this.nsp = n, r && r.auth && (this.auth = r.auth), this._opts = Object.assign({}, r), this.io._autoConnect && this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const t = this.io;
    this.subs = [
      ze(t, "open", this.onopen.bind(this)),
      ze(t, "packet", this.onpacket.bind(this)),
      ze(t, "error", this.onerror.bind(this)),
      ze(t, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    return this.connected ? this : (this.subEvents(), this.io._reconnecting || this.io.open(), this.io._readyState === "open" && this.onopen(), this);
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...t) {
    return t.unshift("message"), this.emit.apply(this, t), this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(t, ...n) {
    var r, i, o;
    if (yd.hasOwnProperty(t))
      throw new Error('"' + t.toString() + '" is a reserved event name');
    if (n.unshift(t), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(n), this;
    const l = {
      type: L.EVENT,
      data: n
    };
    if (l.options = {}, l.options.compress = this.flags.compress !== !1, typeof n[n.length - 1] == "function") {
      const h = this.ids++, m = n.pop();
      this._registerAckCallback(h, m), l.id = h;
    }
    const s = (i = (r = this.io.engine) === null || r === void 0 ? void 0 : r.transport) === null || i === void 0 ? void 0 : i.writable, u = this.connected && !(!((o = this.io.engine) === null || o === void 0) && o._hasPingExpired());
    return this.flags.volatile && !s || (u ? (this.notifyOutgoingListeners(l), this.packet(l)) : this.sendBuffer.push(l)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(t, n) {
    var r;
    const i = (r = this.flags.timeout) !== null && r !== void 0 ? r : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[t] = n;
      return;
    }
    const o = this.io.setTimeoutFn(() => {
      delete this.acks[t];
      for (let s = 0; s < this.sendBuffer.length; s++)
        this.sendBuffer[s].id === t && this.sendBuffer.splice(s, 1);
      n.call(this, new Error("operation has timed out"));
    }, i), l = (...s) => {
      this.io.clearTimeoutFn(o), n.apply(this, s);
    };
    l.withError = !0, this.acks[t] = l;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(t, ...n) {
    return new Promise((r, i) => {
      const o = (l, s) => l ? i(l) : r(s);
      o.withError = !0, n.push(o), this.emit(t, ...n);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(t) {
    let n;
    typeof t[t.length - 1] == "function" && (n = t.pop());
    const r = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: t,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    t.push((i, ...o) => (this._queue[0], i !== null ? r.tryCount > this._opts.retries && (this._queue.shift(), n && n(i)) : (this._queue.shift(), n && n(null, ...o)), r.pending = !1, this._drainQueue())), this._queue.push(r), this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(t = !1) {
    if (!this.connected || this._queue.length === 0)
      return;
    const n = this._queue[0];
    n.pending && !t || (n.pending = !0, n.tryCount++, this.flags = n.flags, this.emit.apply(this, n.args));
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(t) {
    t.nsp = this.nsp, this.io._packet(t);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    typeof this.auth == "function" ? this.auth((t) => {
      this._sendConnectPacket(t);
    }) : this._sendConnectPacket(this.auth);
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(t) {
    this.packet({
      type: L.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, t) : t
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(t) {
    this.connected || this.emitReserved("connect_error", t);
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(t, n) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", t, n), this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((t) => {
      if (!this.sendBuffer.some((r) => String(r.id) === t)) {
        const r = this.acks[t];
        delete this.acks[t], r.withError && r.call(this, new Error("socket has been disconnected"));
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(t) {
    if (t.nsp === this.nsp)
      switch (t.type) {
        case L.CONNECT:
          t.data && t.data.sid ? this.onconnect(t.data.sid, t.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case L.EVENT:
        case L.BINARY_EVENT:
          this.onevent(t);
          break;
        case L.ACK:
        case L.BINARY_ACK:
          this.onack(t);
          break;
        case L.DISCONNECT:
          this.ondisconnect();
          break;
        case L.CONNECT_ERROR:
          this.destroy();
          const r = new Error(t.data.message);
          r.data = t.data.data, this.emitReserved("connect_error", r);
          break;
      }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(t) {
    const n = t.data || [];
    t.id != null && n.push(this.ack(t.id)), this.connected ? this.emitEvent(n) : this.receiveBuffer.push(Object.freeze(n));
  }
  emitEvent(t) {
    if (this._anyListeners && this._anyListeners.length) {
      const n = this._anyListeners.slice();
      for (const r of n)
        r.apply(this, t);
    }
    super.emit.apply(this, t), this._pid && t.length && typeof t[t.length - 1] == "string" && (this._lastOffset = t[t.length - 1]);
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(t) {
    const n = this;
    let r = !1;
    return function(...i) {
      r || (r = !0, n.packet({
        type: L.ACK,
        id: t,
        data: i
      }));
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(t) {
    const n = this.acks[t.id];
    typeof n == "function" && (delete this.acks[t.id], n.withError && t.data.unshift(null), n.apply(this, t.data));
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(t, n) {
    this.id = t, this.recovered = n && this._pid === n, this._pid = n, this.connected = !0, this.emitBuffered(), this._drainQueue(!0), this.emitReserved("connect");
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((t) => this.emitEvent(t)), this.receiveBuffer = [], this.sendBuffer.forEach((t) => {
      this.notifyOutgoingListeners(t), this.packet(t);
    }), this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy(), this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    this.subs && (this.subs.forEach((t) => t()), this.subs = void 0), this.io._destroy(this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    return this.connected && this.packet({ type: L.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(t) {
    return this.flags.compress = t, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    return this.flags.volatile = !0, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(t) {
    return this.flags.timeout = t, this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(t), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(t), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(t) {
    if (!this._anyListeners)
      return this;
    if (t) {
      const n = this._anyListeners;
      for (let r = 0; r < n.length; r++)
        if (t === n[r])
          return n.splice(r, 1), this;
    } else
      this._anyListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(t), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(t), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(t) {
    if (!this._anyOutgoingListeners)
      return this;
    if (t) {
      const n = this._anyOutgoingListeners;
      for (let r = 0; r < n.length; r++)
        if (t === n[r])
          return n.splice(r, 1), this;
    } else
      this._anyOutgoingListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(t) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const n = this._anyOutgoingListeners.slice();
      for (const r of n)
        r.apply(this, t.data);
    }
  }
}
function pn(e) {
  e = e || {}, this.ms = e.min || 100, this.max = e.max || 1e4, this.factor = e.factor || 2, this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0, this.attempts = 0;
}
pn.prototype.duration = function() {
  var e = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var t = Math.random(), n = Math.floor(t * this.jitter * e);
    e = Math.floor(t * 10) & 1 ? e + n : e - n;
  }
  return Math.min(e, this.max) | 0;
};
pn.prototype.reset = function() {
  this.attempts = 0;
};
pn.prototype.setMin = function(e) {
  this.ms = e;
};
pn.prototype.setMax = function(e) {
  this.max = e;
};
pn.prototype.setJitter = function(e) {
  this.jitter = e;
};
class ko extends q {
  constructor(t, n) {
    var r;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, wi(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((r = n.randomizationFactor) !== null && r !== void 0 ? r : 0.5), this.backoff = new pn({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || md;
    this.encoder = new i.Encoder(), this.decoder = new i.Decoder(), this._autoConnect = n.autoConnect !== !1, this._autoConnect && this.open();
  }
  reconnection(t) {
    return arguments.length ? (this._reconnection = !!t, t || (this.skipReconnect = !0), this) : this._reconnection;
  }
  reconnectionAttempts(t) {
    return t === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = t, this);
  }
  reconnectionDelay(t) {
    var n;
    return t === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = t, (n = this.backoff) === null || n === void 0 || n.setMin(t), this);
  }
  randomizationFactor(t) {
    var n;
    return t === void 0 ? this._randomizationFactor : (this._randomizationFactor = t, (n = this.backoff) === null || n === void 0 || n.setJitter(t), this);
  }
  reconnectionDelayMax(t) {
    var n;
    return t === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = t, (n = this.backoff) === null || n === void 0 || n.setMax(t), this);
  }
  timeout(t) {
    return arguments.length ? (this._timeout = t, this) : this._timeout;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect();
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(t) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Gu(this.uri, this.opts);
    const n = this.engine, r = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = ze(n, "open", function() {
      r.onopen(), t && t();
    }), o = (s) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", s), t ? t(s) : this.maybeReconnectOnOpen();
    }, l = ze(n, "error", o);
    if (this._timeout !== !1) {
      const s = this._timeout, u = this.setTimeoutFn(() => {
        i(), o(new Error("timeout")), n.close();
      }, s);
      this.opts.autoUnref && u.unref(), this.subs.push(() => {
        this.clearTimeoutFn(u);
      });
    }
    return this.subs.push(i), this.subs.push(l), this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(t) {
    return this.open(t);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const t = this.engine;
    this.subs.push(
      ze(t, "ping", this.onping.bind(this)),
      ze(t, "data", this.ondata.bind(this)),
      ze(t, "error", this.onerror.bind(this)),
      ze(t, "close", this.onclose.bind(this)),
      // @ts-ignore
      ze(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(t) {
    try {
      this.decoder.add(t);
    } catch (n) {
      this.onclose("parse error", n);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(t) {
    gi(() => {
      this.emitReserved("packet", t);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(t) {
    this.emitReserved("error", t);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(t, n) {
    let r = this.nsps[t];
    return r ? this._autoConnect && !r.active && r.connect() : (r = new Zu(this, t, n), this.nsps[t] = r), r;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(t) {
    const n = Object.keys(this.nsps);
    for (const r of n)
      if (this.nsps[r].active)
        return;
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(t) {
    const n = this.encoder.encode(t);
    for (let r = 0; r < n.length; r++)
      this.engine.write(n[r], t.options);
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((t) => t()), this.subs.length = 0, this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = !0, this._reconnecting = !1, this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(t, n) {
    var r;
    this.cleanup(), (r = this.engine) === null || r === void 0 || r.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", t, n), this._reconnection && !this.skipReconnect && this.reconnect();
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const t = this;
    if (this.backoff.attempts >= this._reconnectionAttempts)
      this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const n = this.backoff.duration();
      this._reconnecting = !0;
      const r = this.setTimeoutFn(() => {
        t.skipReconnect || (this.emitReserved("reconnect_attempt", t.backoff.attempts), !t.skipReconnect && t.open((i) => {
          i ? (t._reconnecting = !1, t.reconnect(), this.emitReserved("reconnect_error", i)) : t.onreconnect();
        }));
      }, n);
      this.opts.autoUnref && r.unref(), this.subs.push(() => {
        this.clearTimeoutFn(r);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const t = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", t);
  }
}
const gn = {};
function Br(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = id(e, t.path || "/socket.io"), r = n.source, i = n.id, o = n.path, l = gn[i] && o in gn[i].nsps, s = t.forceNew || t["force new connection"] || t.multiplex === !1 || l;
  let u;
  return s ? u = new ko(r, t) : (gn[i] || (gn[i] = new ko(r, t)), u = gn[i]), n.query && !t.query && (t.query = n.queryKey), u.socket(n.path, t);
}
Object.assign(Br, {
  Manager: ko,
  Socket: Zu,
  io: Br,
  connect: Br
});
class vd extends Error {
  constructor(t, n) {
    super(n), this.status = t;
  }
}
async function Hi(e, t, n = {}) {
  var l, s;
  const r = await fetch(`/api${t}`, {
    method: n.method ?? "GET",
    headers: {
      Authorization: `Bearer ${e}`,
      ...n.body !== void 0 ? { "Content-Type": "application/json" } : {}
    },
    body: n.body !== void 0 ? JSON.stringify(n.body) : void 0
  });
  r.status === 401 && window.dispatchEvent(new CustomEvent("mesteri:unauthorized"));
  const i = await r.text(), o = i ? JSON.parse(i) : null;
  if (!r.ok) throw new vd(r.status, ((s = (l = o == null ? void 0 : o.details) == null ? void 0 : l[0]) == null ? void 0 : s.message) ?? (o == null ? void 0 : o.error) ?? r.statusText);
  return { data: o, headers: r.headers };
}
const _s = (e, t) => window.dispatchEvent(new CustomEvent(e, { detail: t }));
var bu = { exports: {} }, ke = {}, ea = { exports: {} }, ta = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(E, T) {
    var P = E.length;
    E.push(T);
    e: for (; 0 < P; ) {
      var W = P - 1 >>> 1, J = E[W];
      if (0 < i(J, T)) E[W] = T, E[P] = J, P = W;
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function r(E) {
    if (E.length === 0) return null;
    var T = E[0], P = E.pop();
    if (P !== T) {
      E[0] = P;
      e: for (var W = 0, J = E.length, ar = J >>> 1; W < ar; ) {
        var St = 2 * (W + 1) - 1, Mi = E[St], Et = St + 1, cr = E[Et];
        if (0 > i(Mi, P)) Et < J && 0 > i(cr, Mi) ? (E[W] = cr, E[Et] = P, W = Et) : (E[W] = Mi, E[St] = P, W = St);
        else if (Et < J && 0 > i(cr, P)) E[W] = cr, E[Et] = P, W = Et;
        else break e;
      }
    }
    return T;
  }
  function i(E, T) {
    var P = E.sortIndex - T.sortIndex;
    return P !== 0 ? P : E.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var l = Date, s = l.now();
    e.unstable_now = function() {
      return l.now() - s;
    };
  }
  var u = [], c = [], h = 1, m = null, p = 3, y = !1, w = !1, k = !1, D = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(E) {
    for (var T = n(c); T !== null; ) {
      if (T.callback === null) r(c);
      else if (T.startTime <= E) r(c), T.sortIndex = T.expirationTime, t(u, T);
      else break;
      T = n(c);
    }
  }
  function v(E) {
    if (k = !1, d(E), !w) if (n(u) !== null) w = !0, Ii(S);
    else {
      var T = n(c);
      T !== null && Bi(v, T.startTime - E);
    }
  }
  function S(E, T) {
    w = !1, k && (k = !1, f(N), N = -1), y = !0;
    var P = p;
    try {
      for (d(T), m = n(u); m !== null && (!(m.expirationTime > T) || E && !Re()); ) {
        var W = m.callback;
        if (typeof W == "function") {
          m.callback = null, p = m.priorityLevel;
          var J = W(m.expirationTime <= T);
          T = e.unstable_now(), typeof J == "function" ? m.callback = J : m === n(u) && r(u), d(T);
        } else r(u);
        m = n(u);
      }
      if (m !== null) var ar = !0;
      else {
        var St = n(c);
        St !== null && Bi(v, St.startTime - T), ar = !1;
      }
      return ar;
    } finally {
      m = null, p = P, y = !1;
    }
  }
  var x = !1, C = null, N = -1, H = 5, O = -1;
  function Re() {
    return !(e.unstable_now() - O < H);
  }
  function yn() {
    if (C !== null) {
      var E = e.unstable_now();
      O = E;
      var T = !0;
      try {
        T = C(!0, E);
      } finally {
        T ? vn() : (x = !1, C = null);
      }
    } else x = !1;
  }
  var vn;
  if (typeof a == "function") vn = function() {
    a(yn);
  };
  else if (typeof MessageChannel < "u") {
    var ds = new MessageChannel(), tf = ds.port2;
    ds.port1.onmessage = yn, vn = function() {
      tf.postMessage(null);
    };
  } else vn = function() {
    D(yn, 0);
  };
  function Ii(E) {
    C = E, x || (x = !0, vn());
  }
  function Bi(E, T) {
    N = D(function() {
      E(e.unstable_now());
    }, T);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(E) {
    E.callback = null;
  }, e.unstable_continueExecution = function() {
    w || y || (w = !0, Ii(S));
  }, e.unstable_forceFrameRate = function(E) {
    0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < E ? Math.floor(1e3 / E) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(E) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var T = 3;
        break;
      default:
        T = p;
    }
    var P = p;
    p = T;
    try {
      return E();
    } finally {
      p = P;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(E, T) {
    switch (E) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        E = 3;
    }
    var P = p;
    p = E;
    try {
      return T();
    } finally {
      p = P;
    }
  }, e.unstable_scheduleCallback = function(E, T, P) {
    var W = e.unstable_now();
    switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? W + P : W) : P = W, E) {
      case 1:
        var J = -1;
        break;
      case 2:
        J = 250;
        break;
      case 5:
        J = 1073741823;
        break;
      case 4:
        J = 1e4;
        break;
      default:
        J = 5e3;
    }
    return J = P + J, E = { id: h++, callback: T, priorityLevel: E, startTime: P, expirationTime: J, sortIndex: -1 }, P > W ? (E.sortIndex = P, t(c, E), n(u) === null && E === n(c) && (k ? (f(N), N = -1) : k = !0, Bi(v, P - W))) : (E.sortIndex = J, t(u, E), w || y || (w = !0, Ii(S))), E;
  }, e.unstable_shouldYield = Re, e.unstable_wrapCallback = function(E) {
    var T = p;
    return function() {
      var P = p;
      p = T;
      try {
        return E.apply(this, arguments);
      } finally {
        p = P;
      }
    };
  };
})(ta);
ea.exports = ta;
var gd = ea.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wd = Qe, we = gd;
function g(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var na = /* @__PURE__ */ new Set(), $n = {};
function Bt(e, t) {
  on(e, t), on(e + "Capture", t);
}
function on(e, t) {
  for ($n[e] = t, e = 0; e < t.length; e++) na.add(t[e]);
}
var Je = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), _o = Object.prototype.hasOwnProperty, kd = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ss = {}, Es = {};
function _d(e) {
  return _o.call(Es, e) ? !0 : _o.call(Ss, e) ? !1 : kd.test(e) ? Es[e] = !0 : (Ss[e] = !0, !1);
}
function Sd(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Ed(e, t, n, r) {
  if (t === null || typeof t > "u" || Sd(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ce(e, t, n, r, i, o, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = l;
}
var ne = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ne[e] = new ce(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ne[t] = new ce(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ne[e] = new ce(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ne[e] = new ce(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ne[e] = new ce(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ne[e] = new ce(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ne[e] = new ce(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ne[e] = new ce(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ne[e] = new ce(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Sl = /[\-:]([a-z])/g;
function El(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Sl,
    El
  );
  ne[t] = new ce(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Sl, El);
  ne[t] = new ce(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Sl, El);
  ne[t] = new ce(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ne[e] = new ce(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ne.xlinkHref = new ce("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ne[e] = new ce(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function xl(e, t, n, r) {
  var i = ne.hasOwnProperty(t) ? ne[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Ed(t, n, i, r) && (n = null), r || i === null ? _d(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var tt = wd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, hr = Symbol.for("react.element"), jt = Symbol.for("react.portal"), $t = Symbol.for("react.fragment"), Cl = Symbol.for("react.strict_mode"), So = Symbol.for("react.profiler"), ra = Symbol.for("react.provider"), ia = Symbol.for("react.context"), Nl = Symbol.for("react.forward_ref"), Eo = Symbol.for("react.suspense"), xo = Symbol.for("react.suspense_list"), Tl = Symbol.for("react.memo"), rt = Symbol.for("react.lazy"), oa = Symbol.for("react.offscreen"), xs = Symbol.iterator;
function wn(e) {
  return e === null || typeof e != "object" ? null : (e = xs && e[xs] || e["@@iterator"], typeof e == "function" ? e : null);
}
var $ = Object.assign, Wi;
function Pn(e) {
  if (Wi === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Wi = t && t[1] || "";
  }
  return `
` + Wi + e;
}
var Qi = !1;
function Ki(e, t) {
  if (!e || Qi) return "";
  Qi = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (c) {
        var r = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        r = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (var i = c.stack.split(`
`), o = r.stack.split(`
`), l = i.length - 1, s = o.length - 1; 1 <= l && 0 <= s && i[l] !== o[s]; ) s--;
      for (; 1 <= l && 0 <= s; l--, s--) if (i[l] !== o[s]) {
        if (l !== 1 || s !== 1)
          do
            if (l--, s--, 0 > s || i[l] !== o[s]) {
              var u = `
` + i[l].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= l && 0 <= s);
        break;
      }
    }
  } finally {
    Qi = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Pn(e) : "";
}
function xd(e) {
  switch (e.tag) {
    case 5:
      return Pn(e.type);
    case 16:
      return Pn("Lazy");
    case 13:
      return Pn("Suspense");
    case 19:
      return Pn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ki(e.type, !1), e;
    case 11:
      return e = Ki(e.type.render, !1), e;
    case 1:
      return e = Ki(e.type, !0), e;
    default:
      return "";
  }
}
function Co(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case $t:
      return "Fragment";
    case jt:
      return "Portal";
    case So:
      return "Profiler";
    case Cl:
      return "StrictMode";
    case Eo:
      return "Suspense";
    case xo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case ia:
      return (e.displayName || "Context") + ".Consumer";
    case ra:
      return (e._context.displayName || "Context") + ".Provider";
    case Nl:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Tl:
      return t = e.displayName || null, t !== null ? t : Co(e.type) || "Memo";
    case rt:
      t = e._payload, e = e._init;
      try {
        return Co(e(t));
      } catch {
      }
  }
  return null;
}
function Cd(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Co(t);
    case 8:
      return t === Cl ? "StrictMode" : "Mode";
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
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function vt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function la(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Nd(e) {
  var t = la(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return i.call(this);
    }, set: function(l) {
      r = "" + l, o.call(this, l);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(l) {
      r = "" + l;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function mr(e) {
  e._valueTracker || (e._valueTracker = Nd(e));
}
function sa(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = la(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Yr(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function No(e, t) {
  var n = t.checked;
  return $({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Cs(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = vt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ua(e, t) {
  t = t.checked, t != null && xl(e, "checked", t, !1);
}
function To(e, t) {
  ua(e, t);
  var n = vt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Po(e, t.type, n) : t.hasOwnProperty("defaultValue") && Po(e, t.type, vt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Ns(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Po(e, t, n) {
  (t !== "number" || Yr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Rn = Array.isArray;
function Zt(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + vt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ro(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(g(91));
  return $({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ts(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(g(92));
      if (Rn(n)) {
        if (1 < n.length) throw Error(g(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: vt(n) };
}
function aa(e, t) {
  var n = vt(t.value), r = vt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ps(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ca(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Oo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? ca(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var yr, fa = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (yr = yr || document.createElement("div"), yr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = yr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Vn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var zn = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Td = ["Webkit", "ms", "Moz", "O"];
Object.keys(zn).forEach(function(e) {
  Td.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), zn[t] = zn[e];
  });
});
function da(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || zn.hasOwnProperty(e) && zn[e] ? ("" + t).trim() : t + "px";
}
function pa(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = da(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var Pd = $({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Lo(e, t) {
  if (t) {
    if (Pd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(g(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(g(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(g(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(g(62));
  }
}
function zo(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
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
var Ao = null;
function Pl(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Do = null, bt = null, en = null;
function Rs(e) {
  if (e = sr(e)) {
    if (typeof Do != "function") throw Error(g(280));
    var t = e.stateNode;
    t && (t = xi(t), Do(e.stateNode, e.type, t));
  }
}
function ha(e) {
  bt ? en ? en.push(e) : en = [e] : bt = e;
}
function ma() {
  if (bt) {
    var e = bt, t = en;
    if (en = bt = null, Rs(e), t) for (e = 0; e < t.length; e++) Rs(t[e]);
  }
}
function ya(e, t) {
  return e(t);
}
function va() {
}
var Yi = !1;
function ga(e, t, n) {
  if (Yi) return e(t, n);
  Yi = !0;
  try {
    return ya(e, t, n);
  } finally {
    Yi = !1, (bt !== null || en !== null) && (va(), ma());
  }
}
function Hn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = xi(n);
  if (r === null) return null;
  n = r[t];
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
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(g(231, t, typeof n));
  return n;
}
var Io = !1;
if (Je) try {
  var kn = {};
  Object.defineProperty(kn, "passive", { get: function() {
    Io = !0;
  } }), window.addEventListener("test", kn, kn), window.removeEventListener("test", kn, kn);
} catch {
  Io = !1;
}
function Rd(e, t, n, r, i, o, l, s, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var An = !1, qr = null, Xr = !1, Bo = null, Od = { onError: function(e) {
  An = !0, qr = e;
} };
function Ld(e, t, n, r, i, o, l, s, u) {
  An = !1, qr = null, Rd.apply(Od, arguments);
}
function zd(e, t, n, r, i, o, l, s, u) {
  if (Ld.apply(this, arguments), An) {
    if (An) {
      var c = qr;
      An = !1, qr = null;
    } else throw Error(g(198));
    Xr || (Xr = !0, Bo = c);
  }
}
function Mt(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function wa(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Os(e) {
  if (Mt(e) !== e) throw Error(g(188));
}
function Ad(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Mt(e), t === null) throw Error(g(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var o = i.alternate;
    if (o === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === o.child) {
      for (o = i.child; o; ) {
        if (o === n) return Os(i), e;
        if (o === r) return Os(i), t;
        o = o.sibling;
      }
      throw Error(g(188));
    }
    if (n.return !== r.return) n = i, r = o;
    else {
      for (var l = !1, s = i.child; s; ) {
        if (s === n) {
          l = !0, n = i, r = o;
          break;
        }
        if (s === r) {
          l = !0, r = i, n = o;
          break;
        }
        s = s.sibling;
      }
      if (!l) {
        for (s = o.child; s; ) {
          if (s === n) {
            l = !0, n = o, r = i;
            break;
          }
          if (s === r) {
            l = !0, r = o, n = i;
            break;
          }
          s = s.sibling;
        }
        if (!l) throw Error(g(189));
      }
    }
    if (n.alternate !== r) throw Error(g(190));
  }
  if (n.tag !== 3) throw Error(g(188));
  return n.stateNode.current === n ? e : t;
}
function ka(e) {
  return e = Ad(e), e !== null ? _a(e) : null;
}
function _a(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = _a(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Sa = we.unstable_scheduleCallback, Ls = we.unstable_cancelCallback, Dd = we.unstable_shouldYield, Id = we.unstable_requestPaint, K = we.unstable_now, Bd = we.unstable_getCurrentPriorityLevel, Rl = we.unstable_ImmediatePriority, Ea = we.unstable_UserBlockingPriority, Gr = we.unstable_NormalPriority, Md = we.unstable_LowPriority, xa = we.unstable_IdlePriority, ki = null, Ve = null;
function Fd(e) {
  if (Ve && typeof Ve.onCommitFiberRoot == "function") try {
    Ve.onCommitFiberRoot(ki, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Ie = Math.clz32 ? Math.clz32 : $d, Ud = Math.log, jd = Math.LN2;
function $d(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Ud(e) / jd | 0) | 0;
}
var vr = 64, gr = 4194304;
function On(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Jr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, o = e.pingedLanes, l = n & 268435455;
  if (l !== 0) {
    var s = l & ~i;
    s !== 0 ? r = On(s) : (o &= l, o !== 0 && (r = On(o)));
  } else l = n & ~i, l !== 0 ? r = On(l) : o !== 0 && (r = On(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ie(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function Vd(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Hd(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var l = 31 - Ie(o), s = 1 << l, u = i[l];
    u === -1 ? (!(s & n) || s & r) && (i[l] = Vd(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function Mo(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Ca() {
  var e = vr;
  return vr <<= 1, !(vr & 4194240) && (vr = 64), e;
}
function qi(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function or(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ie(t), e[t] = n;
}
function Wd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Ie(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function Ol(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Ie(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var A = 0;
function Na(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ta, Ll, Pa, Ra, Oa, Fo = !1, wr = [], at = null, ct = null, ft = null, Wn = /* @__PURE__ */ new Map(), Qn = /* @__PURE__ */ new Map(), ot = [], Qd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function zs(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      at = null;
      break;
    case "dragenter":
    case "dragleave":
      ct = null;
      break;
    case "mouseover":
    case "mouseout":
      ft = null;
      break;
    case "pointerover":
    case "pointerout":
      Wn.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Qn.delete(t.pointerId);
  }
}
function _n(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = sr(t), t !== null && Ll(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Kd(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return at = _n(at, e, t, n, r, i), !0;
    case "dragenter":
      return ct = _n(ct, e, t, n, r, i), !0;
    case "mouseover":
      return ft = _n(ft, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return Wn.set(o, _n(Wn.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, Qn.set(o, _n(Qn.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function La(e) {
  var t = Nt(e.target);
  if (t !== null) {
    var n = Mt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = wa(n), t !== null) {
          e.blockedOn = t, Oa(e.priority, function() {
            Pa(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Mr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Uo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ao = r, n.target.dispatchEvent(r), Ao = null;
    } else return t = sr(n), t !== null && Ll(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function As(e, t, n) {
  Mr(e) && n.delete(t);
}
function Yd() {
  Fo = !1, at !== null && Mr(at) && (at = null), ct !== null && Mr(ct) && (ct = null), ft !== null && Mr(ft) && (ft = null), Wn.forEach(As), Qn.forEach(As);
}
function Sn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Fo || (Fo = !0, we.unstable_scheduleCallback(we.unstable_NormalPriority, Yd)));
}
function Kn(e) {
  function t(i) {
    return Sn(i, e);
  }
  if (0 < wr.length) {
    Sn(wr[0], e);
    for (var n = 1; n < wr.length; n++) {
      var r = wr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (at !== null && Sn(at, e), ct !== null && Sn(ct, e), ft !== null && Sn(ft, e), Wn.forEach(t), Qn.forEach(t), n = 0; n < ot.length; n++) r = ot[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < ot.length && (n = ot[0], n.blockedOn === null); ) La(n), n.blockedOn === null && ot.shift();
}
var tn = tt.ReactCurrentBatchConfig, Zr = !0;
function qd(e, t, n, r) {
  var i = A, o = tn.transition;
  tn.transition = null;
  try {
    A = 1, zl(e, t, n, r);
  } finally {
    A = i, tn.transition = o;
  }
}
function Xd(e, t, n, r) {
  var i = A, o = tn.transition;
  tn.transition = null;
  try {
    A = 4, zl(e, t, n, r);
  } finally {
    A = i, tn.transition = o;
  }
}
function zl(e, t, n, r) {
  if (Zr) {
    var i = Uo(e, t, n, r);
    if (i === null) io(e, t, r, br, n), zs(e, r);
    else if (Kd(i, e, t, n, r)) r.stopPropagation();
    else if (zs(e, r), t & 4 && -1 < Qd.indexOf(e)) {
      for (; i !== null; ) {
        var o = sr(i);
        if (o !== null && Ta(o), o = Uo(e, t, n, r), o === null && io(e, t, r, br, n), o === i) break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else io(e, t, r, null, n);
  }
}
var br = null;
function Uo(e, t, n, r) {
  if (br = null, e = Pl(r), e = Nt(e), e !== null) if (t = Mt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = wa(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return br = e, null;
}
function za(e) {
  switch (e) {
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
      return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Bd()) {
        case Rl:
          return 1;
        case Ea:
          return 4;
        case Gr:
        case Md:
          return 16;
        case xa:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var st = null, Al = null, Fr = null;
function Aa() {
  if (Fr) return Fr;
  var e, t = Al, n = t.length, r, i = "value" in st ? st.value : st.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var l = n - e;
  for (r = 1; r <= l && t[n - r] === i[o - r]; r++) ;
  return Fr = i.slice(e, 1 < r ? 1 - r : void 0);
}
function Ur(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function kr() {
  return !0;
}
function Ds() {
  return !1;
}
function _e(e) {
  function t(n, r, i, o, l) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = l, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? kr : Ds, this.isPropagationStopped = Ds, this;
  }
  return $(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = kr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = kr);
  }, persist: function() {
  }, isPersistent: kr }), t;
}
var hn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Dl = _e(hn), lr = $({}, hn, { view: 0, detail: 0 }), Gd = _e(lr), Xi, Gi, En, _i = $({}, lr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Il, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== En && (En && e.type === "mousemove" ? (Xi = e.screenX - En.screenX, Gi = e.screenY - En.screenY) : Gi = Xi = 0, En = e), Xi);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Gi;
} }), Is = _e(_i), Jd = $({}, _i, { dataTransfer: 0 }), Zd = _e(Jd), bd = $({}, lr, { relatedTarget: 0 }), Ji = _e(bd), ep = $({}, hn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), tp = _e(ep), np = $({}, hn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), rp = _e(np), ip = $({}, hn, { data: 0 }), Bs = _e(ip), op = {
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
}, lp = {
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
}, sp = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function up(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = sp[e]) ? !!t[e] : !1;
}
function Il() {
  return up;
}
var ap = $({}, lr, { key: function(e) {
  if (e.key) {
    var t = op[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Ur(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lp[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Il, charCode: function(e) {
  return e.type === "keypress" ? Ur(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ur(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), cp = _e(ap), fp = $({}, _i, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ms = _e(fp), dp = $({}, lr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Il }), pp = _e(dp), hp = $({}, hn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), mp = _e(hp), yp = $({}, _i, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), vp = _e(yp), gp = [9, 13, 27, 32], Bl = Je && "CompositionEvent" in window, Dn = null;
Je && "documentMode" in document && (Dn = document.documentMode);
var wp = Je && "TextEvent" in window && !Dn, Da = Je && (!Bl || Dn && 8 < Dn && 11 >= Dn), Fs = " ", Us = !1;
function Ia(e, t) {
  switch (e) {
    case "keyup":
      return gp.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ba(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Vt = !1;
function kp(e, t) {
  switch (e) {
    case "compositionend":
      return Ba(t);
    case "keypress":
      return t.which !== 32 ? null : (Us = !0, Fs);
    case "textInput":
      return e = t.data, e === Fs && Us ? null : e;
    default:
      return null;
  }
}
function _p(e, t) {
  if (Vt) return e === "compositionend" || !Bl && Ia(e, t) ? (e = Aa(), Fr = Al = st = null, Vt = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Da && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Sp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function js(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Sp[e.type] : t === "textarea";
}
function Ma(e, t, n, r) {
  ha(r), t = ei(t, "onChange"), 0 < t.length && (n = new Dl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var In = null, Yn = null;
function Ep(e) {
  qa(e, 0);
}
function Si(e) {
  var t = Qt(e);
  if (sa(t)) return e;
}
function xp(e, t) {
  if (e === "change") return t;
}
var Fa = !1;
if (Je) {
  var Zi;
  if (Je) {
    var bi = "oninput" in document;
    if (!bi) {
      var $s = document.createElement("div");
      $s.setAttribute("oninput", "return;"), bi = typeof $s.oninput == "function";
    }
    Zi = bi;
  } else Zi = !1;
  Fa = Zi && (!document.documentMode || 9 < document.documentMode);
}
function Vs() {
  In && (In.detachEvent("onpropertychange", Ua), Yn = In = null);
}
function Ua(e) {
  if (e.propertyName === "value" && Si(Yn)) {
    var t = [];
    Ma(t, Yn, e, Pl(e)), ga(Ep, t);
  }
}
function Cp(e, t, n) {
  e === "focusin" ? (Vs(), In = t, Yn = n, In.attachEvent("onpropertychange", Ua)) : e === "focusout" && Vs();
}
function Np(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Si(Yn);
}
function Tp(e, t) {
  if (e === "click") return Si(t);
}
function Pp(e, t) {
  if (e === "input" || e === "change") return Si(t);
}
function Rp(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Me = typeof Object.is == "function" ? Object.is : Rp;
function qn(e, t) {
  if (Me(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!_o.call(t, i) || !Me(e[i], t[i])) return !1;
  }
  return !0;
}
function Hs(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Ws(e, t) {
  var n = Hs(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Hs(n);
  }
}
function ja(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ja(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function $a() {
  for (var e = window, t = Yr(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Yr(e.document);
  }
  return t;
}
function Ml(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Op(e) {
  var t = $a(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && ja(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ml(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Ws(n, o);
        var l = Ws(
          n,
          r
        );
        i && l && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Lp = Je && "documentMode" in document && 11 >= document.documentMode, Ht = null, jo = null, Bn = null, $o = !1;
function Qs(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  $o || Ht == null || Ht !== Yr(r) || (r = Ht, "selectionStart" in r && Ml(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Bn && qn(Bn, r) || (Bn = r, r = ei(jo, "onSelect"), 0 < r.length && (t = new Dl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ht)));
}
function _r(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Wt = { animationend: _r("Animation", "AnimationEnd"), animationiteration: _r("Animation", "AnimationIteration"), animationstart: _r("Animation", "AnimationStart"), transitionend: _r("Transition", "TransitionEnd") }, eo = {}, Va = {};
Je && (Va = document.createElement("div").style, "AnimationEvent" in window || (delete Wt.animationend.animation, delete Wt.animationiteration.animation, delete Wt.animationstart.animation), "TransitionEvent" in window || delete Wt.transitionend.transition);
function Ei(e) {
  if (eo[e]) return eo[e];
  if (!Wt[e]) return e;
  var t = Wt[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Va) return eo[e] = t[n];
  return e;
}
var Ha = Ei("animationend"), Wa = Ei("animationiteration"), Qa = Ei("animationstart"), Ka = Ei("transitionend"), Ya = /* @__PURE__ */ new Map(), Ks = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function wt(e, t) {
  Ya.set(e, t), Bt(t, [e]);
}
for (var to = 0; to < Ks.length; to++) {
  var no = Ks[to], zp = no.toLowerCase(), Ap = no[0].toUpperCase() + no.slice(1);
  wt(zp, "on" + Ap);
}
wt(Ha, "onAnimationEnd");
wt(Wa, "onAnimationIteration");
wt(Qa, "onAnimationStart");
wt("dblclick", "onDoubleClick");
wt("focusin", "onFocus");
wt("focusout", "onBlur");
wt(Ka, "onTransitionEnd");
on("onMouseEnter", ["mouseout", "mouseover"]);
on("onMouseLeave", ["mouseout", "mouseover"]);
on("onPointerEnter", ["pointerout", "pointerover"]);
on("onPointerLeave", ["pointerout", "pointerover"]);
Bt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Bt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Bt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Bt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Bt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Bt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ln = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Dp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ln));
function Ys(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, zd(r, t, void 0, e), e.currentTarget = null;
}
function qa(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var l = r.length - 1; 0 <= l; l--) {
        var s = r[l], u = s.instance, c = s.currentTarget;
        if (s = s.listener, u !== o && i.isPropagationStopped()) break e;
        Ys(i, s, c), o = u;
      }
      else for (l = 0; l < r.length; l++) {
        if (s = r[l], u = s.instance, c = s.currentTarget, s = s.listener, u !== o && i.isPropagationStopped()) break e;
        Ys(i, s, c), o = u;
      }
    }
  }
  if (Xr) throw e = Bo, Xr = !1, Bo = null, e;
}
function B(e, t) {
  var n = t[Ko];
  n === void 0 && (n = t[Ko] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Xa(t, e, 2, !1), n.add(r));
}
function ro(e, t, n) {
  var r = 0;
  t && (r |= 4), Xa(n, e, r, t);
}
var Sr = "_reactListening" + Math.random().toString(36).slice(2);
function Xn(e) {
  if (!e[Sr]) {
    e[Sr] = !0, na.forEach(function(n) {
      n !== "selectionchange" && (Dp.has(n) || ro(n, !1, e), ro(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Sr] || (t[Sr] = !0, ro("selectionchange", !1, t));
  }
}
function Xa(e, t, n, r) {
  switch (za(t)) {
    case 1:
      var i = qd;
      break;
    case 4:
      i = Xd;
      break;
    default:
      i = zl;
  }
  n = i.bind(null, t, n, e), i = void 0, !Io || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function io(e, t, n, r, i) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var l = r.tag;
    if (l === 3 || l === 4) {
      var s = r.stateNode.containerInfo;
      if (s === i || s.nodeType === 8 && s.parentNode === i) break;
      if (l === 4) for (l = r.return; l !== null; ) {
        var u = l.tag;
        if ((u === 3 || u === 4) && (u = l.stateNode.containerInfo, u === i || u.nodeType === 8 && u.parentNode === i)) return;
        l = l.return;
      }
      for (; s !== null; ) {
        if (l = Nt(s), l === null) return;
        if (u = l.tag, u === 5 || u === 6) {
          r = o = l;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  ga(function() {
    var c = o, h = Pl(n), m = [];
    e: {
      var p = Ya.get(e);
      if (p !== void 0) {
        var y = Dl, w = e;
        switch (e) {
          case "keypress":
            if (Ur(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = cp;
            break;
          case "focusin":
            w = "focus", y = Ji;
            break;
          case "focusout":
            w = "blur", y = Ji;
            break;
          case "beforeblur":
          case "afterblur":
            y = Ji;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Is;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Zd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = pp;
            break;
          case Ha:
          case Wa:
          case Qa:
            y = tp;
            break;
          case Ka:
            y = mp;
            break;
          case "scroll":
            y = Gd;
            break;
          case "wheel":
            y = vp;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = rp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ms;
        }
        var k = (t & 4) !== 0, D = !k && e === "scroll", f = k ? p !== null ? p + "Capture" : null : p;
        k = [];
        for (var a = c, d; a !== null; ) {
          d = a;
          var v = d.stateNode;
          if (d.tag === 5 && v !== null && (d = v, f !== null && (v = Hn(a, f), v != null && k.push(Gn(a, v, d)))), D) break;
          a = a.return;
        }
        0 < k.length && (p = new y(p, w, null, n, h), m.push({ event: p, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", p && n !== Ao && (w = n.relatedTarget || n.fromElement) && (Nt(w) || w[Ze])) break e;
        if ((y || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, y ? (w = n.relatedTarget || n.toElement, y = c, w = w ? Nt(w) : null, w !== null && (D = Mt(w), w !== D || w.tag !== 5 && w.tag !== 6) && (w = null)) : (y = null, w = c), y !== w)) {
          if (k = Is, v = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (k = Ms, v = "onPointerLeave", f = "onPointerEnter", a = "pointer"), D = y == null ? p : Qt(y), d = w == null ? p : Qt(w), p = new k(v, a + "leave", y, n, h), p.target = D, p.relatedTarget = d, v = null, Nt(h) === c && (k = new k(f, a + "enter", w, n, h), k.target = d, k.relatedTarget = D, v = k), D = v, y && w) t: {
            for (k = y, f = w, a = 0, d = k; d; d = Ft(d)) a++;
            for (d = 0, v = f; v; v = Ft(v)) d++;
            for (; 0 < a - d; ) k = Ft(k), a--;
            for (; 0 < d - a; ) f = Ft(f), d--;
            for (; a--; ) {
              if (k === f || f !== null && k === f.alternate) break t;
              k = Ft(k), f = Ft(f);
            }
            k = null;
          }
          else k = null;
          y !== null && qs(m, p, y, k, !1), w !== null && D !== null && qs(m, D, w, k, !0);
        }
      }
      e: {
        if (p = c ? Qt(c) : window, y = p.nodeName && p.nodeName.toLowerCase(), y === "select" || y === "input" && p.type === "file") var S = xp;
        else if (js(p)) if (Fa) S = Pp;
        else {
          S = Np;
          var x = Cp;
        }
        else (y = p.nodeName) && y.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (S = Tp);
        if (S && (S = S(e, c))) {
          Ma(m, S, n, h);
          break e;
        }
        x && x(e, p, c), e === "focusout" && (x = p._wrapperState) && x.controlled && p.type === "number" && Po(p, "number", p.value);
      }
      switch (x = c ? Qt(c) : window, e) {
        case "focusin":
          (js(x) || x.contentEditable === "true") && (Ht = x, jo = c, Bn = null);
          break;
        case "focusout":
          Bn = jo = Ht = null;
          break;
        case "mousedown":
          $o = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          $o = !1, Qs(m, n, h);
          break;
        case "selectionchange":
          if (Lp) break;
        case "keydown":
        case "keyup":
          Qs(m, n, h);
      }
      var C;
      if (Bl) e: {
        switch (e) {
          case "compositionstart":
            var N = "onCompositionStart";
            break e;
          case "compositionend":
            N = "onCompositionEnd";
            break e;
          case "compositionupdate":
            N = "onCompositionUpdate";
            break e;
        }
        N = void 0;
      }
      else Vt ? Ia(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Da && n.locale !== "ko" && (Vt || N !== "onCompositionStart" ? N === "onCompositionEnd" && Vt && (C = Aa()) : (st = h, Al = "value" in st ? st.value : st.textContent, Vt = !0)), x = ei(c, N), 0 < x.length && (N = new Bs(N, e, null, n, h), m.push({ event: N, listeners: x }), C ? N.data = C : (C = Ba(n), C !== null && (N.data = C)))), (C = wp ? kp(e, n) : _p(e, n)) && (c = ei(c, "onBeforeInput"), 0 < c.length && (h = new Bs("onBeforeInput", "beforeinput", null, n, h), m.push({ event: h, listeners: c }), h.data = C));
    }
    qa(m, t);
  });
}
function Gn(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ei(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = Hn(e, n), o != null && r.unshift(Gn(e, o, i)), o = Hn(e, t), o != null && r.push(Gn(e, o, i))), e = e.return;
  }
  return r;
}
function Ft(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function qs(e, t, n, r, i) {
  for (var o = t._reactName, l = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, c = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && c !== null && (s = c, i ? (u = Hn(n, o), u != null && l.unshift(Gn(n, u, s))) : i || (u = Hn(n, o), u != null && l.push(Gn(n, u, s)))), n = n.return;
  }
  l.length !== 0 && e.push({ event: t, listeners: l });
}
var Ip = /\r\n?/g, Bp = /\u0000|\uFFFD/g;
function Xs(e) {
  return (typeof e == "string" ? e : "" + e).replace(Ip, `
`).replace(Bp, "");
}
function Er(e, t, n) {
  if (t = Xs(t), Xs(e) !== t && n) throw Error(g(425));
}
function ti() {
}
var Vo = null, Ho = null;
function Wo(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Qo = typeof setTimeout == "function" ? setTimeout : void 0, Mp = typeof clearTimeout == "function" ? clearTimeout : void 0, Gs = typeof Promise == "function" ? Promise : void 0, Fp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gs < "u" ? function(e) {
  return Gs.resolve(null).then(e).catch(Up);
} : Qo;
function Up(e) {
  setTimeout(function() {
    throw e;
  });
}
function oo(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), Kn(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  Kn(t);
}
function dt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Js(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var mn = Math.random().toString(36).slice(2), je = "__reactFiber$" + mn, Jn = "__reactProps$" + mn, Ze = "__reactContainer$" + mn, Ko = "__reactEvents$" + mn, jp = "__reactListeners$" + mn, $p = "__reactHandles$" + mn;
function Nt(e) {
  var t = e[je];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ze] || n[je]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Js(e); e !== null; ) {
        if (n = e[je]) return n;
        e = Js(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function sr(e) {
  return e = e[je] || e[Ze], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Qt(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(g(33));
}
function xi(e) {
  return e[Jn] || null;
}
var Yo = [], Kt = -1;
function kt(e) {
  return { current: e };
}
function M(e) {
  0 > Kt || (e.current = Yo[Kt], Yo[Kt] = null, Kt--);
}
function I(e, t) {
  Kt++, Yo[Kt] = e.current, e.current = t;
}
var gt = {}, le = kt(gt), pe = kt(!1), Lt = gt;
function ln(e, t) {
  var n = e.type.contextTypes;
  if (!n) return gt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, o;
  for (o in n) i[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function he(e) {
  return e = e.childContextTypes, e != null;
}
function ni() {
  M(pe), M(le);
}
function Zs(e, t, n) {
  if (le.current !== gt) throw Error(g(168));
  I(le, t), I(pe, n);
}
function Ga(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(g(108, Cd(e) || "Unknown", i));
  return $({}, n, r);
}
function ri(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || gt, Lt = le.current, I(le, e), I(pe, pe.current), !0;
}
function bs(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(g(169));
  n ? (e = Ga(e, t, Lt), r.__reactInternalMemoizedMergedChildContext = e, M(pe), M(le), I(le, e)) : M(pe), I(pe, n);
}
var Ye = null, Ci = !1, lo = !1;
function Ja(e) {
  Ye === null ? Ye = [e] : Ye.push(e);
}
function Vp(e) {
  Ci = !0, Ja(e);
}
function _t() {
  if (!lo && Ye !== null) {
    lo = !0;
    var e = 0, t = A;
    try {
      var n = Ye;
      for (A = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ye = null, Ci = !1;
    } catch (i) {
      throw Ye !== null && (Ye = Ye.slice(e + 1)), Sa(Rl, _t), i;
    } finally {
      A = t, lo = !1;
    }
  }
  return null;
}
var Yt = [], qt = 0, ii = null, oi = 0, Ee = [], xe = 0, zt = null, qe = 1, Xe = "";
function xt(e, t) {
  Yt[qt++] = oi, Yt[qt++] = ii, ii = e, oi = t;
}
function Za(e, t, n) {
  Ee[xe++] = qe, Ee[xe++] = Xe, Ee[xe++] = zt, zt = e;
  var r = qe;
  e = Xe;
  var i = 32 - Ie(r) - 1;
  r &= ~(1 << i), n += 1;
  var o = 32 - Ie(t) + i;
  if (30 < o) {
    var l = i - i % 5;
    o = (r & (1 << l) - 1).toString(32), r >>= l, i -= l, qe = 1 << 32 - Ie(t) + i | n << i | r, Xe = o + e;
  } else qe = 1 << o | n << i | r, Xe = e;
}
function Fl(e) {
  e.return !== null && (xt(e, 1), Za(e, 1, 0));
}
function Ul(e) {
  for (; e === ii; ) ii = Yt[--qt], Yt[qt] = null, oi = Yt[--qt], Yt[qt] = null;
  for (; e === zt; ) zt = Ee[--xe], Ee[xe] = null, Xe = Ee[--xe], Ee[xe] = null, qe = Ee[--xe], Ee[xe] = null;
}
var ge = null, ve = null, F = !1, De = null;
function ba(e, t) {
  var n = Ce(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function eu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ge = e, ve = dt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ge = e, ve = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = zt !== null ? { id: qe, overflow: Xe } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ce(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ge = e, ve = null, !0) : !1;
    default:
      return !1;
  }
}
function qo(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Xo(e) {
  if (F) {
    var t = ve;
    if (t) {
      var n = t;
      if (!eu(e, t)) {
        if (qo(e)) throw Error(g(418));
        t = dt(n.nextSibling);
        var r = ge;
        t && eu(e, t) ? ba(r, n) : (e.flags = e.flags & -4097 | 2, F = !1, ge = e);
      }
    } else {
      if (qo(e)) throw Error(g(418));
      e.flags = e.flags & -4097 | 2, F = !1, ge = e;
    }
  }
}
function tu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  ge = e;
}
function xr(e) {
  if (e !== ge) return !1;
  if (!F) return tu(e), F = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Wo(e.type, e.memoizedProps)), t && (t = ve)) {
    if (qo(e)) throw ec(), Error(g(418));
    for (; t; ) ba(e, t), t = dt(t.nextSibling);
  }
  if (tu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(g(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ve = dt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      ve = null;
    }
  } else ve = ge ? dt(e.stateNode.nextSibling) : null;
  return !0;
}
function ec() {
  for (var e = ve; e; ) e = dt(e.nextSibling);
}
function sn() {
  ve = ge = null, F = !1;
}
function jl(e) {
  De === null ? De = [e] : De.push(e);
}
var Hp = tt.ReactCurrentBatchConfig;
function xn(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(g(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(g(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(l) {
        var s = i.refs;
        l === null ? delete s[o] : s[o] = l;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(g(284));
    if (!n._owner) throw Error(g(290, e));
  }
  return e;
}
function Cr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(g(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function nu(e) {
  var t = e._init;
  return t(e._payload);
}
function tc(e) {
  function t(f, a) {
    if (e) {
      var d = f.deletions;
      d === null ? (f.deletions = [a], f.flags |= 16) : d.push(a);
    }
  }
  function n(f, a) {
    if (!e) return null;
    for (; a !== null; ) t(f, a), a = a.sibling;
    return null;
  }
  function r(f, a) {
    for (f = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? f.set(a.key, a) : f.set(a.index, a), a = a.sibling;
    return f;
  }
  function i(f, a) {
    return f = yt(f, a), f.index = 0, f.sibling = null, f;
  }
  function o(f, a, d) {
    return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < a ? (f.flags |= 2, a) : d) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
  }
  function l(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, a, d, v) {
    return a === null || a.tag !== 6 ? (a = ho(d, f.mode, v), a.return = f, a) : (a = i(a, d), a.return = f, a);
  }
  function u(f, a, d, v) {
    var S = d.type;
    return S === $t ? h(f, a, d.props.children, v, d.key) : a !== null && (a.elementType === S || typeof S == "object" && S !== null && S.$$typeof === rt && nu(S) === a.type) ? (v = i(a, d.props), v.ref = xn(f, a, d), v.return = f, v) : (v = Kr(d.type, d.key, d.props, null, f.mode, v), v.ref = xn(f, a, d), v.return = f, v);
  }
  function c(f, a, d, v) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = mo(d, f.mode, v), a.return = f, a) : (a = i(a, d.children || []), a.return = f, a);
  }
  function h(f, a, d, v, S) {
    return a === null || a.tag !== 7 ? (a = Ot(d, f.mode, v, S), a.return = f, a) : (a = i(a, d), a.return = f, a);
  }
  function m(f, a, d) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = ho("" + a, f.mode, d), a.return = f, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case hr:
          return d = Kr(a.type, a.key, a.props, null, f.mode, d), d.ref = xn(f, null, a), d.return = f, d;
        case jt:
          return a = mo(a, f.mode, d), a.return = f, a;
        case rt:
          var v = a._init;
          return m(f, v(a._payload), d);
      }
      if (Rn(a) || wn(a)) return a = Ot(a, f.mode, d, null), a.return = f, a;
      Cr(f, a);
    }
    return null;
  }
  function p(f, a, d, v) {
    var S = a !== null ? a.key : null;
    if (typeof d == "string" && d !== "" || typeof d == "number") return S !== null ? null : s(f, a, "" + d, v);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case hr:
          return d.key === S ? u(f, a, d, v) : null;
        case jt:
          return d.key === S ? c(f, a, d, v) : null;
        case rt:
          return S = d._init, p(
            f,
            a,
            S(d._payload),
            v
          );
      }
      if (Rn(d) || wn(d)) return S !== null ? null : h(f, a, d, v, null);
      Cr(f, d);
    }
    return null;
  }
  function y(f, a, d, v, S) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return f = f.get(d) || null, s(a, f, "" + v, S);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case hr:
          return f = f.get(v.key === null ? d : v.key) || null, u(a, f, v, S);
        case jt:
          return f = f.get(v.key === null ? d : v.key) || null, c(a, f, v, S);
        case rt:
          var x = v._init;
          return y(f, a, d, x(v._payload), S);
      }
      if (Rn(v) || wn(v)) return f = f.get(d) || null, h(a, f, v, S, null);
      Cr(a, v);
    }
    return null;
  }
  function w(f, a, d, v) {
    for (var S = null, x = null, C = a, N = a = 0, H = null; C !== null && N < d.length; N++) {
      C.index > N ? (H = C, C = null) : H = C.sibling;
      var O = p(f, C, d[N], v);
      if (O === null) {
        C === null && (C = H);
        break;
      }
      e && C && O.alternate === null && t(f, C), a = o(O, a, N), x === null ? S = O : x.sibling = O, x = O, C = H;
    }
    if (N === d.length) return n(f, C), F && xt(f, N), S;
    if (C === null) {
      for (; N < d.length; N++) C = m(f, d[N], v), C !== null && (a = o(C, a, N), x === null ? S = C : x.sibling = C, x = C);
      return F && xt(f, N), S;
    }
    for (C = r(f, C); N < d.length; N++) H = y(C, f, N, d[N], v), H !== null && (e && H.alternate !== null && C.delete(H.key === null ? N : H.key), a = o(H, a, N), x === null ? S = H : x.sibling = H, x = H);
    return e && C.forEach(function(Re) {
      return t(f, Re);
    }), F && xt(f, N), S;
  }
  function k(f, a, d, v) {
    var S = wn(d);
    if (typeof S != "function") throw Error(g(150));
    if (d = S.call(d), d == null) throw Error(g(151));
    for (var x = S = null, C = a, N = a = 0, H = null, O = d.next(); C !== null && !O.done; N++, O = d.next()) {
      C.index > N ? (H = C, C = null) : H = C.sibling;
      var Re = p(f, C, O.value, v);
      if (Re === null) {
        C === null && (C = H);
        break;
      }
      e && C && Re.alternate === null && t(f, C), a = o(Re, a, N), x === null ? S = Re : x.sibling = Re, x = Re, C = H;
    }
    if (O.done) return n(
      f,
      C
    ), F && xt(f, N), S;
    if (C === null) {
      for (; !O.done; N++, O = d.next()) O = m(f, O.value, v), O !== null && (a = o(O, a, N), x === null ? S = O : x.sibling = O, x = O);
      return F && xt(f, N), S;
    }
    for (C = r(f, C); !O.done; N++, O = d.next()) O = y(C, f, N, O.value, v), O !== null && (e && O.alternate !== null && C.delete(O.key === null ? N : O.key), a = o(O, a, N), x === null ? S = O : x.sibling = O, x = O);
    return e && C.forEach(function(yn) {
      return t(f, yn);
    }), F && xt(f, N), S;
  }
  function D(f, a, d, v) {
    if (typeof d == "object" && d !== null && d.type === $t && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case hr:
          e: {
            for (var S = d.key, x = a; x !== null; ) {
              if (x.key === S) {
                if (S = d.type, S === $t) {
                  if (x.tag === 7) {
                    n(f, x.sibling), a = i(x, d.props.children), a.return = f, f = a;
                    break e;
                  }
                } else if (x.elementType === S || typeof S == "object" && S !== null && S.$$typeof === rt && nu(S) === x.type) {
                  n(f, x.sibling), a = i(x, d.props), a.ref = xn(f, x, d), a.return = f, f = a;
                  break e;
                }
                n(f, x);
                break;
              } else t(f, x);
              x = x.sibling;
            }
            d.type === $t ? (a = Ot(d.props.children, f.mode, v, d.key), a.return = f, f = a) : (v = Kr(d.type, d.key, d.props, null, f.mode, v), v.ref = xn(f, a, d), v.return = f, f = v);
          }
          return l(f);
        case jt:
          e: {
            for (x = d.key; a !== null; ) {
              if (a.key === x) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                n(f, a.sibling), a = i(a, d.children || []), a.return = f, f = a;
                break e;
              } else {
                n(f, a);
                break;
              }
              else t(f, a);
              a = a.sibling;
            }
            a = mo(d, f.mode, v), a.return = f, f = a;
          }
          return l(f);
        case rt:
          return x = d._init, D(f, a, x(d._payload), v);
      }
      if (Rn(d)) return w(f, a, d, v);
      if (wn(d)) return k(f, a, d, v);
      Cr(f, d);
    }
    return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = i(a, d), a.return = f, f = a) : (n(f, a), a = ho(d, f.mode, v), a.return = f, f = a), l(f)) : n(f, a);
  }
  return D;
}
var un = tc(!0), nc = tc(!1), li = kt(null), si = null, Xt = null, $l = null;
function Vl() {
  $l = Xt = si = null;
}
function Hl(e) {
  var t = li.current;
  M(li), e._currentValue = t;
}
function Go(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function nn(e, t) {
  si = e, $l = Xt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (de = !0), e.firstContext = null);
}
function Te(e) {
  var t = e._currentValue;
  if ($l !== e) if (e = { context: e, memoizedValue: t, next: null }, Xt === null) {
    if (si === null) throw Error(g(308));
    Xt = e, si.dependencies = { lanes: 0, firstContext: e };
  } else Xt = Xt.next = e;
  return t;
}
var Tt = null;
function Wl(e) {
  Tt === null ? Tt = [e] : Tt.push(e);
}
function rc(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Wl(t)) : (n.next = i.next, i.next = n), t.interleaved = n, be(e, r);
}
function be(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var it = !1;
function Ql(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function ic(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ge(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function pt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, z & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, be(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Wl(r)) : (t.next = i.next, i.next = t), r.interleaved = t, be(e, n);
}
function jr(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ol(e, n);
  }
}
function ru(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? i = o = l : o = o.next = l, n = n.next;
      } while (n !== null);
      o === null ? i = o = t : o = o.next = t;
    } else i = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function ui(e, t, n, r) {
  var i = e.updateQueue;
  it = !1;
  var o = i.firstBaseUpdate, l = i.lastBaseUpdate, s = i.shared.pending;
  if (s !== null) {
    i.shared.pending = null;
    var u = s, c = u.next;
    u.next = null, l === null ? o = c : l.next = c, l = u;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, s = h.lastBaseUpdate, s !== l && (s === null ? h.firstBaseUpdate = c : s.next = c, h.lastBaseUpdate = u));
  }
  if (o !== null) {
    var m = i.baseState;
    l = 0, h = c = u = null, s = o;
    do {
      var p = s.lane, y = s.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = {
          eventTime: y,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var w = e, k = s;
          switch (p = t, y = n, k.tag) {
            case 1:
              if (w = k.payload, typeof w == "function") {
                m = w.call(y, m, p);
                break e;
              }
              m = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = k.payload, p = typeof w == "function" ? w.call(y, m, p) : w, p == null) break e;
              m = $({}, m, p);
              break e;
            case 2:
              it = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, p = i.effects, p === null ? i.effects = [s] : p.push(s));
      } else y = { eventTime: y, lane: p, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, h === null ? (c = h = y, u = m) : h = h.next = y, l |= p;
      if (s = s.next, s === null) {
        if (s = i.shared.pending, s === null) break;
        p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
      }
    } while (!0);
    if (h === null && (u = m), i.baseState = u, i.firstBaseUpdate = c, i.lastBaseUpdate = h, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        l |= i.lane, i = i.next;
      while (i !== t);
    } else o === null && (i.shared.lanes = 0);
    Dt |= l, e.lanes = l, e.memoizedState = m;
  }
}
function iu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(g(191, i));
      i.call(r);
    }
  }
}
var ur = {}, He = kt(ur), Zn = kt(ur), bn = kt(ur);
function Pt(e) {
  if (e === ur) throw Error(g(174));
  return e;
}
function Kl(e, t) {
  switch (I(bn, t), I(Zn, e), I(He, ur), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Oo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Oo(t, e);
  }
  M(He), I(He, t);
}
function an() {
  M(He), M(Zn), M(bn);
}
function oc(e) {
  Pt(bn.current);
  var t = Pt(He.current), n = Oo(t, e.type);
  t !== n && (I(Zn, e), I(He, n));
}
function Yl(e) {
  Zn.current === e && (M(He), M(Zn));
}
var U = kt(0);
function ai(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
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
var so = [];
function ql() {
  for (var e = 0; e < so.length; e++) so[e]._workInProgressVersionPrimary = null;
  so.length = 0;
}
var $r = tt.ReactCurrentDispatcher, uo = tt.ReactCurrentBatchConfig, At = 0, j = null, X = null, Z = null, ci = !1, Mn = !1, er = 0, Wp = 0;
function re() {
  throw Error(g(321));
}
function Xl(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Me(e[n], t[n])) return !1;
  return !0;
}
function Gl(e, t, n, r, i, o) {
  if (At = o, j = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $r.current = e === null || e.memoizedState === null ? qp : Xp, e = n(r, i), Mn) {
    o = 0;
    do {
      if (Mn = !1, er = 0, 25 <= o) throw Error(g(301));
      o += 1, Z = X = null, t.updateQueue = null, $r.current = Gp, e = n(r, i);
    } while (Mn);
  }
  if ($r.current = fi, t = X !== null && X.next !== null, At = 0, Z = X = j = null, ci = !1, t) throw Error(g(300));
  return e;
}
function Jl() {
  var e = er !== 0;
  return er = 0, e;
}
function Ue() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Z === null ? j.memoizedState = Z = e : Z = Z.next = e, Z;
}
function Pe() {
  if (X === null) {
    var e = j.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = X.next;
  var t = Z === null ? j.memoizedState : Z.next;
  if (t !== null) Z = t, X = e;
  else {
    if (e === null) throw Error(g(310));
    X = e, e = { memoizedState: X.memoizedState, baseState: X.baseState, baseQueue: X.baseQueue, queue: X.queue, next: null }, Z === null ? j.memoizedState = Z = e : Z = Z.next = e;
  }
  return Z;
}
function tr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ao(e) {
  var t = Pe(), n = t.queue;
  if (n === null) throw Error(g(311));
  n.lastRenderedReducer = e;
  var r = X, i = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (i !== null) {
      var l = i.next;
      i.next = o.next, o.next = l;
    }
    r.baseQueue = i = o, n.pending = null;
  }
  if (i !== null) {
    o = i.next, r = r.baseState;
    var s = l = null, u = null, c = o;
    do {
      var h = c.lane;
      if ((At & h) === h) u !== null && (u = u.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var m = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        u === null ? (s = u = m, l = r) : u = u.next = m, j.lanes |= h, Dt |= h;
      }
      c = c.next;
    } while (c !== null && c !== o);
    u === null ? l = r : u.next = s, Me(r, t.memoizedState) || (de = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, j.lanes |= o, Dt |= o, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function co(e) {
  var t = Pe(), n = t.queue;
  if (n === null) throw Error(g(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var l = i = i.next;
    do
      o = e(o, l.action), l = l.next;
    while (l !== i);
    Me(o, t.memoizedState) || (de = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function lc() {
}
function sc(e, t) {
  var n = j, r = Pe(), i = t(), o = !Me(r.memoizedState, i);
  if (o && (r.memoizedState = i, de = !0), r = r.queue, Zl(cc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Z !== null && Z.memoizedState.tag & 1) {
    if (n.flags |= 2048, nr(9, ac.bind(null, n, r, i, t), void 0, null), b === null) throw Error(g(349));
    At & 30 || uc(n, t, i);
  }
  return i;
}
function uc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = j.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, j.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ac(e, t, n, r) {
  t.value = n, t.getSnapshot = r, fc(t) && dc(e);
}
function cc(e, t, n) {
  return n(function() {
    fc(t) && dc(e);
  });
}
function fc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Me(e, n);
  } catch {
    return !0;
  }
}
function dc(e) {
  var t = be(e, 1);
  t !== null && Be(t, e, 1, -1);
}
function ou(e) {
  var t = Ue();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: tr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Yp.bind(null, j, e), [t.memoizedState, e];
}
function nr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = j.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, j.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function pc() {
  return Pe().memoizedState;
}
function Vr(e, t, n, r) {
  var i = Ue();
  j.flags |= e, i.memoizedState = nr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Ni(e, t, n, r) {
  var i = Pe();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (X !== null) {
    var l = X.memoizedState;
    if (o = l.destroy, r !== null && Xl(r, l.deps)) {
      i.memoizedState = nr(t, n, o, r);
      return;
    }
  }
  j.flags |= e, i.memoizedState = nr(1 | t, n, o, r);
}
function lu(e, t) {
  return Vr(8390656, 8, e, t);
}
function Zl(e, t) {
  return Ni(2048, 8, e, t);
}
function hc(e, t) {
  return Ni(4, 2, e, t);
}
function mc(e, t) {
  return Ni(4, 4, e, t);
}
function yc(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function vc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ni(4, 4, yc.bind(null, t, e), n);
}
function bl() {
}
function gc(e, t) {
  var n = Pe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Xl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function wc(e, t) {
  var n = Pe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Xl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function kc(e, t, n) {
  return At & 21 ? (Me(n, t) || (n = Ca(), j.lanes |= n, Dt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, de = !0), e.memoizedState = n);
}
function Qp(e, t) {
  var n = A;
  A = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = uo.transition;
  uo.transition = {};
  try {
    e(!1), t();
  } finally {
    A = n, uo.transition = r;
  }
}
function _c() {
  return Pe().memoizedState;
}
function Kp(e, t, n) {
  var r = mt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Sc(e)) Ec(t, n);
  else if (n = rc(e, t, n, r), n !== null) {
    var i = ue();
    Be(n, e, r, i), xc(n, t, r);
  }
}
function Yp(e, t, n) {
  var r = mt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Sc(e)) Ec(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var l = t.lastRenderedState, s = o(l, n);
      if (i.hasEagerState = !0, i.eagerState = s, Me(s, l)) {
        var u = t.interleaved;
        u === null ? (i.next = i, Wl(t)) : (i.next = u.next, u.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = rc(e, t, i, r), n !== null && (i = ue(), Be(n, e, r, i), xc(n, t, r));
  }
}
function Sc(e) {
  var t = e.alternate;
  return e === j || t !== null && t === j;
}
function Ec(e, t) {
  Mn = ci = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function xc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ol(e, n);
  }
}
var fi = { readContext: Te, useCallback: re, useContext: re, useEffect: re, useImperativeHandle: re, useInsertionEffect: re, useLayoutEffect: re, useMemo: re, useReducer: re, useRef: re, useState: re, useDebugValue: re, useDeferredValue: re, useTransition: re, useMutableSource: re, useSyncExternalStore: re, useId: re, unstable_isNewReconciler: !1 }, qp = { readContext: Te, useCallback: function(e, t) {
  return Ue().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Te, useEffect: lu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Vr(
    4194308,
    4,
    yc.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Vr(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Vr(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ue();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ue();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Kp.bind(null, j, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ue();
  return e = { current: e }, t.memoizedState = e;
}, useState: ou, useDebugValue: bl, useDeferredValue: function(e) {
  return Ue().memoizedState = e;
}, useTransition: function() {
  var e = ou(!1), t = e[0];
  return e = Qp.bind(null, e[1]), Ue().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = j, i = Ue();
  if (F) {
    if (n === void 0) throw Error(g(407));
    n = n();
  } else {
    if (n = t(), b === null) throw Error(g(349));
    At & 30 || uc(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, lu(cc.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, nr(9, ac.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Ue(), t = b.identifierPrefix;
  if (F) {
    var n = Xe, r = qe;
    n = (r & ~(1 << 32 - Ie(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = er++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Wp++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Xp = {
  readContext: Te,
  useCallback: gc,
  useContext: Te,
  useEffect: Zl,
  useImperativeHandle: vc,
  useInsertionEffect: hc,
  useLayoutEffect: mc,
  useMemo: wc,
  useReducer: ao,
  useRef: pc,
  useState: function() {
    return ao(tr);
  },
  useDebugValue: bl,
  useDeferredValue: function(e) {
    var t = Pe();
    return kc(t, X.memoizedState, e);
  },
  useTransition: function() {
    var e = ao(tr)[0], t = Pe().memoizedState;
    return [e, t];
  },
  useMutableSource: lc,
  useSyncExternalStore: sc,
  useId: _c,
  unstable_isNewReconciler: !1
}, Gp = { readContext: Te, useCallback: gc, useContext: Te, useEffect: Zl, useImperativeHandle: vc, useInsertionEffect: hc, useLayoutEffect: mc, useMemo: wc, useReducer: co, useRef: pc, useState: function() {
  return co(tr);
}, useDebugValue: bl, useDeferredValue: function(e) {
  var t = Pe();
  return X === null ? t.memoizedState = e : kc(t, X.memoizedState, e);
}, useTransition: function() {
  var e = co(tr)[0], t = Pe().memoizedState;
  return [e, t];
}, useMutableSource: lc, useSyncExternalStore: sc, useId: _c, unstable_isNewReconciler: !1 };
function Le(e, t) {
  if (e && e.defaultProps) {
    t = $({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Jo(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : $({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ti = { isMounted: function(e) {
  return (e = e._reactInternals) ? Mt(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ue(), i = mt(e), o = Ge(r, i);
  o.payload = t, n != null && (o.callback = n), t = pt(e, o, i), t !== null && (Be(t, e, i, r), jr(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ue(), i = mt(e), o = Ge(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = pt(e, o, i), t !== null && (Be(t, e, i, r), jr(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ue(), r = mt(e), i = Ge(n, r);
  i.tag = 2, t != null && (i.callback = t), t = pt(e, i, r), t !== null && (Be(t, e, r, n), jr(t, e, r));
} };
function su(e, t, n, r, i, o, l) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, l) : t.prototype && t.prototype.isPureReactComponent ? !qn(n, r) || !qn(i, o) : !0;
}
function Cc(e, t, n) {
  var r = !1, i = gt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Te(o) : (i = he(t) ? Lt : le.current, r = t.contextTypes, o = (r = r != null) ? ln(e, i) : gt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ti, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function uu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ti.enqueueReplaceState(t, t.state, null);
}
function Zo(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, Ql(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Te(o) : (o = he(t) ? Lt : le.current, i.context = ln(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Jo(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ti.enqueueReplaceState(i, i.state, null), ui(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function cn(e, t) {
  try {
    var n = "", r = t;
    do
      n += xd(r), r = r.return;
    while (r);
    var i = n;
  } catch (o) {
    i = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function fo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function bo(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Jp = typeof WeakMap == "function" ? WeakMap : Map;
function Nc(e, t, n) {
  n = Ge(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    pi || (pi = !0, al = r), bo(e, t);
  }, n;
}
function Tc(e, t, n) {
  n = Ge(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      bo(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    bo(e, t), typeof r != "function" && (ht === null ? ht = /* @__PURE__ */ new Set([this]) : ht.add(this));
    var l = t.stack;
    this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
  }), n;
}
function au(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Jp();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = fh.bind(null, e, t, n), t.then(e, e));
}
function cu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function fu(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ge(-1, 1), t.tag = 2, pt(n, t, 1))), n.lanes |= 1), e);
}
var Zp = tt.ReactCurrentOwner, de = !1;
function se(e, t, n, r) {
  t.child = e === null ? nc(t, null, n, r) : un(t, e.child, n, r);
}
function du(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return nn(t, i), r = Gl(e, t, n, r, o, i), n = Jl(), e !== null && !de ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, et(e, t, i)) : (F && n && Fl(t), t.flags |= 1, se(e, t, r, i), t.child);
}
function pu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ss(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Pc(e, t, o, r, i)) : (e = Kr(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var l = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : qn, n(l, r) && e.ref === t.ref) return et(e, t, i);
  }
  return t.flags |= 1, e = yt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Pc(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (qn(o, r) && e.ref === t.ref) if (de = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (de = !0);
    else return t.lanes = e.lanes, et(e, t, i);
  }
  return el(e, t, n, r, i);
}
function Rc(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, I(Jt, ye), ye |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, I(Jt, ye), ye |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, I(Jt, ye), ye |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, I(Jt, ye), ye |= r;
  return se(e, t, i, n), t.child;
}
function Oc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function el(e, t, n, r, i) {
  var o = he(n) ? Lt : le.current;
  return o = ln(t, o), nn(t, i), n = Gl(e, t, n, r, o, i), r = Jl(), e !== null && !de ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, et(e, t, i)) : (F && r && Fl(t), t.flags |= 1, se(e, t, n, i), t.child);
}
function hu(e, t, n, r, i) {
  if (he(n)) {
    var o = !0;
    ri(t);
  } else o = !1;
  if (nn(t, i), t.stateNode === null) Hr(e, t), Cc(t, n, r), Zo(t, n, r, i), r = !0;
  else if (e === null) {
    var l = t.stateNode, s = t.memoizedProps;
    l.props = s;
    var u = l.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Te(c) : (c = he(n) ? Lt : le.current, c = ln(t, c));
    var h = n.getDerivedStateFromProps, m = typeof h == "function" || typeof l.getSnapshotBeforeUpdate == "function";
    m || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (s !== r || u !== c) && uu(t, l, r, c), it = !1;
    var p = t.memoizedState;
    l.state = p, ui(t, r, l, i), u = t.memoizedState, s !== r || p !== u || pe.current || it ? (typeof h == "function" && (Jo(t, n, h, r), u = t.memoizedState), (s = it || su(t, n, s, r, p, u, c)) ? (m || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), l.props = r, l.state = u, l.context = c, r = s) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    l = t.stateNode, ic(e, t), s = t.memoizedProps, c = t.type === t.elementType ? s : Le(t.type, s), l.props = c, m = t.pendingProps, p = l.context, u = n.contextType, typeof u == "object" && u !== null ? u = Te(u) : (u = he(n) ? Lt : le.current, u = ln(t, u));
    var y = n.getDerivedStateFromProps;
    (h = typeof y == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (s !== m || p !== u) && uu(t, l, r, u), it = !1, p = t.memoizedState, l.state = p, ui(t, r, l, i);
    var w = t.memoizedState;
    s !== m || p !== w || pe.current || it ? (typeof y == "function" && (Jo(t, n, y, r), w = t.memoizedState), (c = it || su(t, n, c, r, p, w, u) || !1) ? (h || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, w, u), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, w, u)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), l.props = r, l.state = w, l.context = u, r = c) : (typeof l.componentDidUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return tl(e, t, n, r, o, i);
}
function tl(e, t, n, r, i, o) {
  Oc(e, t);
  var l = (t.flags & 128) !== 0;
  if (!r && !l) return i && bs(t, n, !1), et(e, t, o);
  r = t.stateNode, Zp.current = t;
  var s = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && l ? (t.child = un(t, e.child, null, o), t.child = un(t, null, s, o)) : se(e, t, s, o), t.memoizedState = r.state, i && bs(t, n, !0), t.child;
}
function Lc(e) {
  var t = e.stateNode;
  t.pendingContext ? Zs(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Zs(e, t.context, !1), Kl(e, t.containerInfo);
}
function mu(e, t, n, r, i) {
  return sn(), jl(i), t.flags |= 256, se(e, t, n, r), t.child;
}
var nl = { dehydrated: null, treeContext: null, retryLane: 0 };
function rl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function zc(e, t, n) {
  var r = t.pendingProps, i = U.current, o = !1, l = (t.flags & 128) !== 0, s;
  if ((s = l) || (s = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), I(U, i & 1), e === null)
    return Xo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (l = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, l = { mode: "hidden", children: l }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = l) : o = Oi(l, r, 0, null), e = Ot(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = rl(n), t.memoizedState = nl, e) : es(t, l));
  if (i = e.memoizedState, i !== null && (s = i.dehydrated, s !== null)) return bp(e, t, l, r, s, i, n);
  if (o) {
    o = r.fallback, l = t.mode, i = e.child, s = i.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(l & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = yt(i, u), r.subtreeFlags = i.subtreeFlags & 14680064), s !== null ? o = yt(s, o) : (o = Ot(o, l, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, l = e.child.memoizedState, l = l === null ? rl(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, o.memoizedState = l, o.childLanes = e.childLanes & ~n, t.memoizedState = nl, r;
  }
  return o = e.child, e = o.sibling, r = yt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function es(e, t) {
  return t = Oi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Nr(e, t, n, r) {
  return r !== null && jl(r), un(t, e.child, null, n), e = es(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function bp(e, t, n, r, i, o, l) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = fo(Error(g(422))), Nr(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = Oi({ mode: "visible", children: r.children }, i, 0, null), o = Ot(o, i, l, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && un(t, e.child, null, l), t.child.memoizedState = rl(l), t.memoizedState = nl, o);
  if (!(t.mode & 1)) return Nr(e, t, l, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(g(419)), r = fo(o, r, void 0), Nr(e, t, l, r);
  }
  if (s = (l & e.childLanes) !== 0, de || s) {
    if (r = b, r !== null) {
      switch (l & -l) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | l) ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, be(e, i), Be(r, e, i, -1));
    }
    return ls(), r = fo(Error(g(421))), Nr(e, t, l, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = dh.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, ve = dt(i.nextSibling), ge = t, F = !0, De = null, e !== null && (Ee[xe++] = qe, Ee[xe++] = Xe, Ee[xe++] = zt, qe = e.id, Xe = e.overflow, zt = t), t = es(t, r.children), t.flags |= 4096, t);
}
function yu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Go(e.return, t, n);
}
function po(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function Ac(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (se(e, t, r.children, n), r = U.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && yu(e, n, t);
      else if (e.tag === 19) yu(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (I(U, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && ai(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), po(t, !1, i, n, o);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && ai(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      po(t, !0, n, null, o);
      break;
    case "together":
      po(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Hr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function et(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Dt |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(g(153));
  if (t.child !== null) {
    for (e = t.child, n = yt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = yt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function eh(e, t, n) {
  switch (t.tag) {
    case 3:
      Lc(t), sn();
      break;
    case 5:
      oc(t);
      break;
    case 1:
      he(t.type) && ri(t);
      break;
    case 4:
      Kl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      I(li, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (I(U, U.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? zc(e, t, n) : (I(U, U.current & 1), e = et(e, t, n), e !== null ? e.sibling : null);
      I(U, U.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Ac(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), I(U, U.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Rc(e, t, n);
  }
  return et(e, t, n);
}
var Dc, il, Ic, Bc;
Dc = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
il = function() {
};
Ic = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, Pt(He.current);
    var o = null;
    switch (n) {
      case "input":
        i = No(e, i), r = No(e, r), o = [];
        break;
      case "select":
        i = $({}, i, { value: void 0 }), r = $({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = Ro(e, i), r = Ro(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ti);
    }
    Lo(n, r);
    var l;
    n = null;
    for (c in i) if (!r.hasOwnProperty(c) && i.hasOwnProperty(c) && i[c] != null) if (c === "style") {
      var s = i[c];
      for (l in s) s.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && ($n.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (s = i != null ? i[c] : void 0, r.hasOwnProperty(c) && u !== s && (u != null || s != null)) if (c === "style") if (s) {
        for (l in s) !s.hasOwnProperty(l) || u && u.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
        for (l in u) u.hasOwnProperty(l) && s[l] !== u[l] && (n || (n = {}), n[l] = u[l]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = u;
      else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && ($n.hasOwnProperty(c) ? (u != null && c === "onScroll" && B("scroll", e), o || s === u || (o = [])) : (o = o || []).push(c, u));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Bc = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Cn(e, t) {
  if (!F) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function th(e, t, n) {
  var r = t.pendingProps;
  switch (Ul(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ie(t), null;
    case 1:
      return he(t.type) && ni(), ie(t), null;
    case 3:
      return r = t.stateNode, an(), M(pe), M(le), ql(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (xr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, De !== null && (dl(De), De = null))), il(e, t), ie(t), null;
    case 5:
      Yl(t);
      var i = Pt(bn.current);
      if (n = t.type, e !== null && t.stateNode != null) Ic(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(g(166));
          return ie(t), null;
        }
        if (e = Pt(He.current), xr(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[je] = t, r[Jn] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              B("cancel", r), B("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              B("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Ln.length; i++) B(Ln[i], r);
              break;
            case "source":
              B("error", r);
              break;
            case "img":
            case "image":
            case "link":
              B(
                "error",
                r
              ), B("load", r);
              break;
            case "details":
              B("toggle", r);
              break;
            case "input":
              Cs(r, o), B("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, B("invalid", r);
              break;
            case "textarea":
              Ts(r, o), B("invalid", r);
          }
          Lo(n, o), i = null;
          for (var l in o) if (o.hasOwnProperty(l)) {
            var s = o[l];
            l === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Er(r.textContent, s, e), i = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Er(
              r.textContent,
              s,
              e
            ), i = ["children", "" + s]) : $n.hasOwnProperty(l) && s != null && l === "onScroll" && B("scroll", r);
          }
          switch (n) {
            case "input":
              mr(r), Ns(r, o, !0);
              break;
            case "textarea":
              mr(r), Ps(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = ti);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          l = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ca(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[je] = t, e[Jn] = r, Dc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (l = zo(n, r), n) {
              case "dialog":
                B("cancel", e), B("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                B("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < Ln.length; i++) B(Ln[i], e);
                i = r;
                break;
              case "source":
                B("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                B(
                  "error",
                  e
                ), B("load", e), i = r;
                break;
              case "details":
                B("toggle", e), i = r;
                break;
              case "input":
                Cs(e, r), i = No(e, r), B("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = $({}, r, { value: void 0 }), B("invalid", e);
                break;
              case "textarea":
                Ts(e, r), i = Ro(e, r), B("invalid", e);
                break;
              default:
                i = r;
            }
            Lo(n, i), s = i;
            for (o in s) if (s.hasOwnProperty(o)) {
              var u = s[o];
              o === "style" ? pa(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && fa(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Vn(e, u) : typeof u == "number" && Vn(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && ($n.hasOwnProperty(o) ? u != null && o === "onScroll" && B("scroll", e) : u != null && xl(e, o, u, l));
            }
            switch (n) {
              case "input":
                mr(e), Ns(e, r, !1);
                break;
              case "textarea":
                mr(e), Ps(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + vt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Zt(e, !!r.multiple, o, !1) : r.defaultValue != null && Zt(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = ti);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return ie(t), null;
    case 6:
      if (e && t.stateNode != null) Bc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(g(166));
        if (n = Pt(bn.current), Pt(He.current), xr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[je] = t, (o = r.nodeValue !== n) && (e = ge, e !== null)) switch (e.tag) {
            case 3:
              Er(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Er(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[je] = t, t.stateNode = r;
      }
      return ie(t), null;
    case 13:
      if (M(U), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (F && ve !== null && t.mode & 1 && !(t.flags & 128)) ec(), sn(), t.flags |= 98560, o = !1;
        else if (o = xr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(g(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(g(317));
            o[je] = t;
          } else sn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ie(t), o = !1;
        } else De !== null && (dl(De), De = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || U.current & 1 ? G === 0 && (G = 3) : ls())), t.updateQueue !== null && (t.flags |= 4), ie(t), null);
    case 4:
      return an(), il(e, t), e === null && Xn(t.stateNode.containerInfo), ie(t), null;
    case 10:
      return Hl(t.type._context), ie(t), null;
    case 17:
      return he(t.type) && ni(), ie(t), null;
    case 19:
      if (M(U), o = t.memoizedState, o === null) return ie(t), null;
      if (r = (t.flags & 128) !== 0, l = o.rendering, l === null) if (r) Cn(o, !1);
      else {
        if (G !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (l = ai(e), l !== null) {
            for (t.flags |= 128, Cn(o, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, l = o.alternate, l === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = l.childLanes, o.lanes = l.lanes, o.child = l.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = l.memoizedProps, o.memoizedState = l.memoizedState, o.updateQueue = l.updateQueue, o.type = l.type, e = l.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return I(U, U.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && K() > fn && (t.flags |= 128, r = !0, Cn(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = ai(l), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Cn(o, !0), o.tail === null && o.tailMode === "hidden" && !l.alternate && !F) return ie(t), null;
        } else 2 * K() - o.renderingStartTime > fn && n !== 1073741824 && (t.flags |= 128, r = !0, Cn(o, !1), t.lanes = 4194304);
        o.isBackwards ? (l.sibling = t.child, t.child = l) : (n = o.last, n !== null ? n.sibling = l : t.child = l, o.last = l);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = K(), t.sibling = null, n = U.current, I(U, r ? n & 1 | 2 : n & 1), t) : (ie(t), null);
    case 22:
    case 23:
      return os(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ye & 1073741824 && (ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ie(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(g(156, t.tag));
}
function nh(e, t) {
  switch (Ul(t), t.tag) {
    case 1:
      return he(t.type) && ni(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return an(), M(pe), M(le), ql(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Yl(t), null;
    case 13:
      if (M(U), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(g(340));
        sn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return M(U), null;
    case 4:
      return an(), null;
    case 10:
      return Hl(t.type._context), null;
    case 22:
    case 23:
      return os(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Tr = !1, oe = !1, rh = typeof WeakSet == "function" ? WeakSet : Set, _ = null;
function Gt(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    V(e, t, r);
  }
  else n.current = null;
}
function ol(e, t, n) {
  try {
    n();
  } catch (r) {
    V(e, t, r);
  }
}
var vu = !1;
function ih(e, t) {
  if (Vo = Zr, e = $a(), Ml(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var i = r.anchorOffset, o = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, o.nodeType;
        } catch {
          n = null;
          break e;
        }
        var l = 0, s = -1, u = -1, c = 0, h = 0, m = e, p = null;
        t: for (; ; ) {
          for (var y; m !== n || i !== 0 && m.nodeType !== 3 || (s = l + i), m !== o || r !== 0 && m.nodeType !== 3 || (u = l + r), m.nodeType === 3 && (l += m.nodeValue.length), (y = m.firstChild) !== null; )
            p = m, m = y;
          for (; ; ) {
            if (m === e) break t;
            if (p === n && ++c === i && (s = l), p === o && ++h === r && (u = l), (y = m.nextSibling) !== null) break;
            m = p, p = m.parentNode;
          }
          m = y;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ho = { focusedElem: e, selectionRange: n }, Zr = !1, _ = t; _ !== null; ) if (t = _, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, _ = e;
  else for (; _ !== null; ) {
    t = _;
    try {
      var w = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (w !== null) {
            var k = w.memoizedProps, D = w.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? k : Le(t.type, k), D);
            f.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var d = t.stateNode.containerInfo;
          d.nodeType === 1 ? d.textContent = "" : d.nodeType === 9 && d.documentElement && d.removeChild(d.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(g(163));
      }
    } catch (v) {
      V(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, _ = e;
      break;
    }
    _ = t.return;
  }
  return w = vu, vu = !1, w;
}
function Fn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && ol(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function Pi(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function ll(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Mc(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Mc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[je], delete t[Jn], delete t[Ko], delete t[jp], delete t[$p])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Fc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function gu(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Fc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function sl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ti));
  else if (r !== 4 && (e = e.child, e !== null)) for (sl(e, t, n), e = e.sibling; e !== null; ) sl(e, t, n), e = e.sibling;
}
function ul(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ul(e, t, n), e = e.sibling; e !== null; ) ul(e, t, n), e = e.sibling;
}
var ee = null, Ae = !1;
function nt(e, t, n) {
  for (n = n.child; n !== null; ) Uc(e, t, n), n = n.sibling;
}
function Uc(e, t, n) {
  if (Ve && typeof Ve.onCommitFiberUnmount == "function") try {
    Ve.onCommitFiberUnmount(ki, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      oe || Gt(n, t);
    case 6:
      var r = ee, i = Ae;
      ee = null, nt(e, t, n), ee = r, Ae = i, ee !== null && (Ae ? (e = ee, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ee.removeChild(n.stateNode));
      break;
    case 18:
      ee !== null && (Ae ? (e = ee, n = n.stateNode, e.nodeType === 8 ? oo(e.parentNode, n) : e.nodeType === 1 && oo(e, n), Kn(e)) : oo(ee, n.stateNode));
      break;
    case 4:
      r = ee, i = Ae, ee = n.stateNode.containerInfo, Ae = !0, nt(e, t, n), ee = r, Ae = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!oe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var o = i, l = o.destroy;
          o = o.tag, l !== void 0 && (o & 2 || o & 4) && ol(n, t, l), i = i.next;
        } while (i !== r);
      }
      nt(e, t, n);
      break;
    case 1:
      if (!oe && (Gt(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        V(n, t, s);
      }
      nt(e, t, n);
      break;
    case 21:
      nt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (oe = (r = oe) || n.memoizedState !== null, nt(e, t, n), oe = r) : nt(e, t, n);
      break;
    default:
      nt(e, t, n);
  }
}
function wu(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new rh()), t.forEach(function(r) {
      var i = ph.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function Oe(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var o = e, l = t, s = l;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            ee = s.stateNode, Ae = !1;
            break e;
          case 3:
            ee = s.stateNode.containerInfo, Ae = !0;
            break e;
          case 4:
            ee = s.stateNode.containerInfo, Ae = !0;
            break e;
        }
        s = s.return;
      }
      if (ee === null) throw Error(g(160));
      Uc(o, l, i), ee = null, Ae = !1;
      var u = i.alternate;
      u !== null && (u.return = null), i.return = null;
    } catch (c) {
      V(i, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) jc(t, e), t = t.sibling;
}
function jc(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Oe(t, e), Fe(e), r & 4) {
        try {
          Fn(3, e, e.return), Pi(3, e);
        } catch (k) {
          V(e, e.return, k);
        }
        try {
          Fn(5, e, e.return);
        } catch (k) {
          V(e, e.return, k);
        }
      }
      break;
    case 1:
      Oe(t, e), Fe(e), r & 512 && n !== null && Gt(n, n.return);
      break;
    case 5:
      if (Oe(t, e), Fe(e), r & 512 && n !== null && Gt(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          Vn(i, "");
        } catch (k) {
          V(e, e.return, k);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, l = n !== null ? n.memoizedProps : o, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && o.type === "radio" && o.name != null && ua(i, o), zo(s, l);
          var c = zo(s, o);
          for (l = 0; l < u.length; l += 2) {
            var h = u[l], m = u[l + 1];
            h === "style" ? pa(i, m) : h === "dangerouslySetInnerHTML" ? fa(i, m) : h === "children" ? Vn(i, m) : xl(i, h, m, c);
          }
          switch (s) {
            case "input":
              To(i, o);
              break;
            case "textarea":
              aa(i, o);
              break;
            case "select":
              var p = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!o.multiple;
              var y = o.value;
              y != null ? Zt(i, !!o.multiple, y, !1) : p !== !!o.multiple && (o.defaultValue != null ? Zt(
                i,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Zt(i, !!o.multiple, o.multiple ? [] : "", !1));
          }
          i[Jn] = o;
        } catch (k) {
          V(e, e.return, k);
        }
      }
      break;
    case 6:
      if (Oe(t, e), Fe(e), r & 4) {
        if (e.stateNode === null) throw Error(g(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (k) {
          V(e, e.return, k);
        }
      }
      break;
    case 3:
      if (Oe(t, e), Fe(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Kn(t.containerInfo);
      } catch (k) {
        V(e, e.return, k);
      }
      break;
    case 4:
      Oe(t, e), Fe(e);
      break;
    case 13:
      Oe(t, e), Fe(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (rs = K())), r & 4 && wu(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (oe = (c = oe) || h, Oe(t, e), oe = c) : Oe(t, e), Fe(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !h && e.mode & 1) for (_ = e, h = e.child; h !== null; ) {
          for (m = _ = h; _ !== null; ) {
            switch (p = _, y = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Fn(4, p, p.return);
                break;
              case 1:
                Gt(p, p.return);
                var w = p.stateNode;
                if (typeof w.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                  } catch (k) {
                    V(r, n, k);
                  }
                }
                break;
              case 5:
                Gt(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  _u(m);
                  continue;
                }
            }
            y !== null ? (y.return = p, _ = y) : _u(m);
          }
          h = h.sibling;
        }
        e: for (h = null, m = e; ; ) {
          if (m.tag === 5) {
            if (h === null) {
              h = m;
              try {
                i = m.stateNode, c ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = m.stateNode, u = m.memoizedProps.style, l = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = da("display", l));
              } catch (k) {
                V(e, e.return, k);
              }
            }
          } else if (m.tag === 6) {
            if (h === null) try {
              m.stateNode.nodeValue = c ? "" : m.memoizedProps;
            } catch (k) {
              V(e, e.return, k);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            h === m && (h = null), m = m.return;
          }
          h === m && (h = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      Oe(t, e), Fe(e), r & 4 && wu(e);
      break;
    case 21:
      break;
    default:
      Oe(
        t,
        e
      ), Fe(e);
  }
}
function Fe(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Fc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(g(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Vn(i, ""), r.flags &= -33);
          var o = gu(e);
          ul(e, o, i);
          break;
        case 3:
        case 4:
          var l = r.stateNode.containerInfo, s = gu(e);
          sl(e, s, l);
          break;
        default:
          throw Error(g(161));
      }
    } catch (u) {
      V(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function oh(e, t, n) {
  _ = e, $c(e);
}
function $c(e, t, n) {
  for (var r = (e.mode & 1) !== 0; _ !== null; ) {
    var i = _, o = i.child;
    if (i.tag === 22 && r) {
      var l = i.memoizedState !== null || Tr;
      if (!l) {
        var s = i.alternate, u = s !== null && s.memoizedState !== null || oe;
        s = Tr;
        var c = oe;
        if (Tr = l, (oe = u) && !c) for (_ = i; _ !== null; ) l = _, u = l.child, l.tag === 22 && l.memoizedState !== null ? Su(i) : u !== null ? (u.return = l, _ = u) : Su(i);
        for (; o !== null; ) _ = o, $c(o), o = o.sibling;
        _ = i, Tr = s, oe = c;
      }
      ku(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, _ = o) : ku(e);
  }
}
function ku(e) {
  for (; _ !== null; ) {
    var t = _;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            oe || Pi(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !oe) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : Le(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && iu(t, o, r);
            break;
          case 3:
            var l = t.updateQueue;
            if (l !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              iu(t, l, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var c = t.alternate;
              if (c !== null) {
                var h = c.memoizedState;
                if (h !== null) {
                  var m = h.dehydrated;
                  m !== null && Kn(m);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(g(163));
        }
        oe || t.flags & 512 && ll(t);
      } catch (p) {
        V(t, t.return, p);
      }
    }
    if (t === e) {
      _ = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, _ = n;
      break;
    }
    _ = t.return;
  }
}
function _u(e) {
  for (; _ !== null; ) {
    var t = _;
    if (t === e) {
      _ = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, _ = n;
      break;
    }
    _ = t.return;
  }
}
function Su(e) {
  for (; _ !== null; ) {
    var t = _;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Pi(4, t);
          } catch (u) {
            V(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              V(t, i, u);
            }
          }
          var o = t.return;
          try {
            ll(t);
          } catch (u) {
            V(t, o, u);
          }
          break;
        case 5:
          var l = t.return;
          try {
            ll(t);
          } catch (u) {
            V(t, l, u);
          }
      }
    } catch (u) {
      V(t, t.return, u);
    }
    if (t === e) {
      _ = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, _ = s;
      break;
    }
    _ = t.return;
  }
}
var lh = Math.ceil, di = tt.ReactCurrentDispatcher, ts = tt.ReactCurrentOwner, Ne = tt.ReactCurrentBatchConfig, z = 0, b = null, Y = null, te = 0, ye = 0, Jt = kt(0), G = 0, rr = null, Dt = 0, Ri = 0, ns = 0, Un = null, fe = null, rs = 0, fn = 1 / 0, Ke = null, pi = !1, al = null, ht = null, Pr = !1, ut = null, hi = 0, jn = 0, cl = null, Wr = -1, Qr = 0;
function ue() {
  return z & 6 ? K() : Wr !== -1 ? Wr : Wr = K();
}
function mt(e) {
  return e.mode & 1 ? z & 2 && te !== 0 ? te & -te : Hp.transition !== null ? (Qr === 0 && (Qr = Ca()), Qr) : (e = A, e !== 0 || (e = window.event, e = e === void 0 ? 16 : za(e.type)), e) : 1;
}
function Be(e, t, n, r) {
  if (50 < jn) throw jn = 0, cl = null, Error(g(185));
  or(e, n, r), (!(z & 2) || e !== b) && (e === b && (!(z & 2) && (Ri |= n), G === 4 && lt(e, te)), me(e, r), n === 1 && z === 0 && !(t.mode & 1) && (fn = K() + 500, Ci && _t()));
}
function me(e, t) {
  var n = e.callbackNode;
  Hd(e, t);
  var r = Jr(e, e === b ? te : 0);
  if (r === 0) n !== null && Ls(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ls(n), t === 1) e.tag === 0 ? Vp(Eu.bind(null, e)) : Ja(Eu.bind(null, e)), Fp(function() {
      !(z & 6) && _t();
    }), n = null;
    else {
      switch (Na(r)) {
        case 1:
          n = Rl;
          break;
        case 4:
          n = Ea;
          break;
        case 16:
          n = Gr;
          break;
        case 536870912:
          n = xa;
          break;
        default:
          n = Gr;
      }
      n = Xc(n, Vc.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Vc(e, t) {
  if (Wr = -1, Qr = 0, z & 6) throw Error(g(327));
  var n = e.callbackNode;
  if (rn() && e.callbackNode !== n) return null;
  var r = Jr(e, e === b ? te : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = mi(e, r);
  else {
    t = r;
    var i = z;
    z |= 2;
    var o = Wc();
    (b !== e || te !== t) && (Ke = null, fn = K() + 500, Rt(e, t));
    do
      try {
        ah();
        break;
      } catch (s) {
        Hc(e, s);
      }
    while (!0);
    Vl(), di.current = o, z = i, Y !== null ? t = 0 : (b = null, te = 0, t = G);
  }
  if (t !== 0) {
    if (t === 2 && (i = Mo(e), i !== 0 && (r = i, t = fl(e, i))), t === 1) throw n = rr, Rt(e, 0), lt(e, r), me(e, K()), n;
    if (t === 6) lt(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !sh(i) && (t = mi(e, r), t === 2 && (o = Mo(e), o !== 0 && (r = o, t = fl(e, o))), t === 1)) throw n = rr, Rt(e, 0), lt(e, r), me(e, K()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(g(345));
        case 2:
          Ct(e, fe, Ke);
          break;
        case 3:
          if (lt(e, r), (r & 130023424) === r && (t = rs + 500 - K(), 10 < t)) {
            if (Jr(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              ue(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Qo(Ct.bind(null, e, fe, Ke), t);
            break;
          }
          Ct(e, fe, Ke);
          break;
        case 4:
          if (lt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var l = 31 - Ie(r);
            o = 1 << l, l = t[l], l > i && (i = l), r &= ~o;
          }
          if (r = i, r = K() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * lh(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Qo(Ct.bind(null, e, fe, Ke), r);
            break;
          }
          Ct(e, fe, Ke);
          break;
        case 5:
          Ct(e, fe, Ke);
          break;
        default:
          throw Error(g(329));
      }
    }
  }
  return me(e, K()), e.callbackNode === n ? Vc.bind(null, e) : null;
}
function fl(e, t) {
  var n = Un;
  return e.current.memoizedState.isDehydrated && (Rt(e, t).flags |= 256), e = mi(e, t), e !== 2 && (t = fe, fe = n, t !== null && dl(t)), e;
}
function dl(e) {
  fe === null ? fe = e : fe.push.apply(fe, e);
}
function sh(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], o = i.getSnapshot;
        i = i.value;
        try {
          if (!Me(o(), i)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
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
function lt(e, t) {
  for (t &= ~ns, t &= ~Ri, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Ie(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Eu(e) {
  if (z & 6) throw Error(g(327));
  rn();
  var t = Jr(e, 0);
  if (!(t & 1)) return me(e, K()), null;
  var n = mi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Mo(e);
    r !== 0 && (t = r, n = fl(e, r));
  }
  if (n === 1) throw n = rr, Rt(e, 0), lt(e, t), me(e, K()), n;
  if (n === 6) throw Error(g(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ct(e, fe, Ke), me(e, K()), null;
}
function is(e, t) {
  var n = z;
  z |= 1;
  try {
    return e(t);
  } finally {
    z = n, z === 0 && (fn = K() + 500, Ci && _t());
  }
}
function It(e) {
  ut !== null && ut.tag === 0 && !(z & 6) && rn();
  var t = z;
  z |= 1;
  var n = Ne.transition, r = A;
  try {
    if (Ne.transition = null, A = 1, e) return e();
  } finally {
    A = r, Ne.transition = n, z = t, !(z & 6) && _t();
  }
}
function os() {
  ye = Jt.current, M(Jt);
}
function Rt(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Mp(n)), Y !== null) for (n = Y.return; n !== null; ) {
    var r = n;
    switch (Ul(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && ni();
        break;
      case 3:
        an(), M(pe), M(le), ql();
        break;
      case 5:
        Yl(r);
        break;
      case 4:
        an();
        break;
      case 13:
        M(U);
        break;
      case 19:
        M(U);
        break;
      case 10:
        Hl(r.type._context);
        break;
      case 22:
      case 23:
        os();
    }
    n = n.return;
  }
  if (b = e, Y = e = yt(e.current, null), te = ye = t, G = 0, rr = null, ns = Ri = Dt = 0, fe = Un = null, Tt !== null) {
    for (t = 0; t < Tt.length; t++) if (n = Tt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, o = n.pending;
      if (o !== null) {
        var l = o.next;
        o.next = i, r.next = l;
      }
      n.pending = r;
    }
    Tt = null;
  }
  return e;
}
function Hc(e, t) {
  do {
    var n = Y;
    try {
      if (Vl(), $r.current = fi, ci) {
        for (var r = j.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        ci = !1;
      }
      if (At = 0, Z = X = j = null, Mn = !1, er = 0, ts.current = null, n === null || n.return === null) {
        G = 1, rr = t, Y = null;
        break;
      }
      e: {
        var o = e, l = n.return, s = n, u = t;
        if (t = te, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var c = u, h = s, m = h.tag;
          if (!(h.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var y = cu(l);
          if (y !== null) {
            y.flags &= -257, fu(y, l, s, o, t), y.mode & 1 && au(o, c, t), t = y, u = c;
            var w = t.updateQueue;
            if (w === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(u), t.updateQueue = k;
            } else w.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              au(o, c, t), ls();
              break e;
            }
            u = Error(g(426));
          }
        } else if (F && s.mode & 1) {
          var D = cu(l);
          if (D !== null) {
            !(D.flags & 65536) && (D.flags |= 256), fu(D, l, s, o, t), jl(cn(u, s));
            break e;
          }
        }
        o = u = cn(u, s), G !== 4 && (G = 2), Un === null ? Un = [o] : Un.push(o), o = l;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var f = Nc(o, u, t);
              ru(o, f);
              break e;
            case 1:
              s = u;
              var a = o.type, d = o.stateNode;
              if (!(o.flags & 128) && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (ht === null || !ht.has(d)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var v = Tc(o, s, t);
                ru(o, v);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Kc(n);
    } catch (S) {
      t = S, Y === n && n !== null && (Y = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Wc() {
  var e = di.current;
  return di.current = fi, e === null ? fi : e;
}
function ls() {
  (G === 0 || G === 3 || G === 2) && (G = 4), b === null || !(Dt & 268435455) && !(Ri & 268435455) || lt(b, te);
}
function mi(e, t) {
  var n = z;
  z |= 2;
  var r = Wc();
  (b !== e || te !== t) && (Ke = null, Rt(e, t));
  do
    try {
      uh();
      break;
    } catch (i) {
      Hc(e, i);
    }
  while (!0);
  if (Vl(), z = n, di.current = r, Y !== null) throw Error(g(261));
  return b = null, te = 0, G;
}
function uh() {
  for (; Y !== null; ) Qc(Y);
}
function ah() {
  for (; Y !== null && !Dd(); ) Qc(Y);
}
function Qc(e) {
  var t = qc(e.alternate, e, ye);
  e.memoizedProps = e.pendingProps, t === null ? Kc(e) : Y = t, ts.current = null;
}
function Kc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = nh(n, t), n !== null) {
        n.flags &= 32767, Y = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        G = 6, Y = null;
        return;
      }
    } else if (n = th(n, t, ye), n !== null) {
      Y = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Y = t;
      return;
    }
    Y = t = e;
  } while (t !== null);
  G === 0 && (G = 5);
}
function Ct(e, t, n) {
  var r = A, i = Ne.transition;
  try {
    Ne.transition = null, A = 1, ch(e, t, n, r);
  } finally {
    Ne.transition = i, A = r;
  }
  return null;
}
function ch(e, t, n, r) {
  do
    rn();
  while (ut !== null);
  if (z & 6) throw Error(g(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(g(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Wd(e, o), e === b && (Y = b = null, te = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Pr || (Pr = !0, Xc(Gr, function() {
    return rn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Ne.transition, Ne.transition = null;
    var l = A;
    A = 1;
    var s = z;
    z |= 4, ts.current = null, ih(e, n), jc(n, e), Op(Ho), Zr = !!Vo, Ho = Vo = null, e.current = n, oh(n), Id(), z = s, A = l, Ne.transition = o;
  } else e.current = n;
  if (Pr && (Pr = !1, ut = e, hi = i), o = e.pendingLanes, o === 0 && (ht = null), Fd(n.stateNode), me(e, K()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (pi) throw pi = !1, e = al, al = null, e;
  return hi & 1 && e.tag !== 0 && rn(), o = e.pendingLanes, o & 1 ? e === cl ? jn++ : (jn = 0, cl = e) : jn = 0, _t(), null;
}
function rn() {
  if (ut !== null) {
    var e = Na(hi), t = Ne.transition, n = A;
    try {
      if (Ne.transition = null, A = 16 > e ? 16 : e, ut === null) var r = !1;
      else {
        if (e = ut, ut = null, hi = 0, z & 6) throw Error(g(331));
        var i = z;
        for (z |= 4, _ = e.current; _ !== null; ) {
          var o = _, l = o.child;
          if (_.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var c = s[u];
                for (_ = c; _ !== null; ) {
                  var h = _;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Fn(8, h, o);
                  }
                  var m = h.child;
                  if (m !== null) m.return = h, _ = m;
                  else for (; _ !== null; ) {
                    h = _;
                    var p = h.sibling, y = h.return;
                    if (Mc(h), h === c) {
                      _ = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = y, _ = p;
                      break;
                    }
                    _ = y;
                  }
                }
              }
              var w = o.alternate;
              if (w !== null) {
                var k = w.child;
                if (k !== null) {
                  w.child = null;
                  do {
                    var D = k.sibling;
                    k.sibling = null, k = D;
                  } while (k !== null);
                }
              }
              _ = o;
            }
          }
          if (o.subtreeFlags & 2064 && l !== null) l.return = o, _ = l;
          else e: for (; _ !== null; ) {
            if (o = _, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Fn(9, o, o.return);
            }
            var f = o.sibling;
            if (f !== null) {
              f.return = o.return, _ = f;
              break e;
            }
            _ = o.return;
          }
        }
        var a = e.current;
        for (_ = a; _ !== null; ) {
          l = _;
          var d = l.child;
          if (l.subtreeFlags & 2064 && d !== null) d.return = l, _ = d;
          else e: for (l = a; _ !== null; ) {
            if (s = _, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Pi(9, s);
              }
            } catch (S) {
              V(s, s.return, S);
            }
            if (s === l) {
              _ = null;
              break e;
            }
            var v = s.sibling;
            if (v !== null) {
              v.return = s.return, _ = v;
              break e;
            }
            _ = s.return;
          }
        }
        if (z = i, _t(), Ve && typeof Ve.onPostCommitFiberRoot == "function") try {
          Ve.onPostCommitFiberRoot(ki, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      A = n, Ne.transition = t;
    }
  }
  return !1;
}
function xu(e, t, n) {
  t = cn(n, t), t = Nc(e, t, 1), e = pt(e, t, 1), t = ue(), e !== null && (or(e, 1, t), me(e, t));
}
function V(e, t, n) {
  if (e.tag === 3) xu(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      xu(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ht === null || !ht.has(r))) {
        e = cn(n, e), e = Tc(t, e, 1), t = pt(t, e, 1), e = ue(), t !== null && (or(t, 1, e), me(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function fh(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ue(), e.pingedLanes |= e.suspendedLanes & n, b === e && (te & n) === n && (G === 4 || G === 3 && (te & 130023424) === te && 500 > K() - rs ? Rt(e, 0) : ns |= n), me(e, t);
}
function Yc(e, t) {
  t === 0 && (e.mode & 1 ? (t = gr, gr <<= 1, !(gr & 130023424) && (gr = 4194304)) : t = 1);
  var n = ue();
  e = be(e, t), e !== null && (or(e, t, n), me(e, n));
}
function dh(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Yc(e, n);
}
function ph(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(g(314));
  }
  r !== null && r.delete(t), Yc(e, n);
}
var qc;
qc = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || pe.current) de = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return de = !1, eh(e, t, n);
    de = !!(e.flags & 131072);
  }
  else de = !1, F && t.flags & 1048576 && Za(t, oi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Hr(e, t), e = t.pendingProps;
      var i = ln(t, le.current);
      nn(t, n), i = Gl(null, t, r, e, i, n);
      var o = Jl();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, he(r) ? (o = !0, ri(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Ql(t), i.updater = Ti, t.stateNode = i, i._reactInternals = t, Zo(t, r, e, n), t = tl(null, t, r, !0, o, n)) : (t.tag = 0, F && o && Fl(t), se(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Hr(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = mh(r), e = Le(r, e), i) {
          case 0:
            t = el(null, t, r, e, n);
            break e;
          case 1:
            t = hu(null, t, r, e, n);
            break e;
          case 11:
            t = du(null, t, r, e, n);
            break e;
          case 14:
            t = pu(null, t, r, Le(r.type, e), n);
            break e;
        }
        throw Error(g(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Le(r, i), el(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Le(r, i), hu(e, t, r, i, n);
    case 3:
      e: {
        if (Lc(t), e === null) throw Error(g(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, ic(e, t), ui(t, r, null, n);
        var l = t.memoizedState;
        if (r = l.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = cn(Error(g(423)), t), t = mu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = cn(Error(g(424)), t), t = mu(e, t, r, n, i);
          break e;
        } else for (ve = dt(t.stateNode.containerInfo.firstChild), ge = t, F = !0, De = null, n = nc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (sn(), r === i) {
            t = et(e, t, n);
            break e;
          }
          se(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return oc(t), e === null && Xo(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, l = i.children, Wo(r, i) ? l = null : o !== null && Wo(r, o) && (t.flags |= 32), Oc(e, t), se(e, t, l, n), t.child;
    case 6:
      return e === null && Xo(t), null;
    case 13:
      return zc(e, t, n);
    case 4:
      return Kl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = un(t, null, r, n) : se(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Le(r, i), du(e, t, r, i, n);
    case 7:
      return se(e, t, t.pendingProps, n), t.child;
    case 8:
      return se(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return se(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, l = i.value, I(li, r._currentValue), r._currentValue = l, o !== null) if (Me(o.value, l)) {
          if (o.children === i.children && !pe.current) {
            t = et(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            l = o.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (o.tag === 1) {
                  u = Ge(-1, n & -n), u.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var h = c.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), c.pending = u;
                  }
                }
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Go(
                  o.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (o.tag === 10) l = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (l = o.return, l === null) throw Error(g(341));
            l.lanes |= n, s = l.alternate, s !== null && (s.lanes |= n), Go(l, n, t), l = o.sibling;
          } else l = o.child;
          if (l !== null) l.return = o;
          else for (l = o; l !== null; ) {
            if (l === t) {
              l = null;
              break;
            }
            if (o = l.sibling, o !== null) {
              o.return = l.return, l = o;
              break;
            }
            l = l.return;
          }
          o = l;
        }
        se(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, nn(t, n), i = Te(i), r = r(i), t.flags |= 1, se(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = Le(r, t.pendingProps), i = Le(r.type, i), pu(e, t, r, i, n);
    case 15:
      return Pc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Le(r, i), Hr(e, t), t.tag = 1, he(r) ? (e = !0, ri(t)) : e = !1, nn(t, n), Cc(t, r, i), Zo(t, r, i, n), tl(null, t, r, !0, e, n);
    case 19:
      return Ac(e, t, n);
    case 22:
      return Rc(e, t, n);
  }
  throw Error(g(156, t.tag));
};
function Xc(e, t) {
  return Sa(e, t);
}
function hh(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ce(e, t, n, r) {
  return new hh(e, t, n, r);
}
function ss(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function mh(e) {
  if (typeof e == "function") return ss(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Nl) return 11;
    if (e === Tl) return 14;
  }
  return 2;
}
function yt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ce(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Kr(e, t, n, r, i, o) {
  var l = 2;
  if (r = e, typeof e == "function") ss(e) && (l = 1);
  else if (typeof e == "string") l = 5;
  else e: switch (e) {
    case $t:
      return Ot(n.children, i, o, t);
    case Cl:
      l = 8, i |= 8;
      break;
    case So:
      return e = Ce(12, n, t, i | 2), e.elementType = So, e.lanes = o, e;
    case Eo:
      return e = Ce(13, n, t, i), e.elementType = Eo, e.lanes = o, e;
    case xo:
      return e = Ce(19, n, t, i), e.elementType = xo, e.lanes = o, e;
    case oa:
      return Oi(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ra:
          l = 10;
          break e;
        case ia:
          l = 9;
          break e;
        case Nl:
          l = 11;
          break e;
        case Tl:
          l = 14;
          break e;
        case rt:
          l = 16, r = null;
          break e;
      }
      throw Error(g(130, e == null ? e : typeof e, ""));
  }
  return t = Ce(l, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Ot(e, t, n, r) {
  return e = Ce(7, e, r, t), e.lanes = n, e;
}
function Oi(e, t, n, r) {
  return e = Ce(22, e, r, t), e.elementType = oa, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ho(e, t, n) {
  return e = Ce(6, e, null, t), e.lanes = n, e;
}
function mo(e, t, n) {
  return t = Ce(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function yh(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = qi(0), this.expirationTimes = qi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qi(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function us(e, t, n, r, i, o, l, s, u) {
  return e = new yh(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ce(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ql(o), e;
}
function vh(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: jt, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Gc(e) {
  if (!e) return gt;
  e = e._reactInternals;
  e: {
    if (Mt(e) !== e || e.tag !== 1) throw Error(g(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (he(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(g(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (he(n)) return Ga(e, n, t);
  }
  return t;
}
function Jc(e, t, n, r, i, o, l, s, u) {
  return e = us(n, r, !0, e, i, o, l, s, u), e.context = Gc(null), n = e.current, r = ue(), i = mt(n), o = Ge(r, i), o.callback = t ?? null, pt(n, o, i), e.current.lanes = i, or(e, i, r), me(e, r), e;
}
function Li(e, t, n, r) {
  var i = t.current, o = ue(), l = mt(i);
  return n = Gc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ge(o, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = pt(i, t, l), e !== null && (Be(e, i, l, o), jr(e, i, l)), l;
}
function yi(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Cu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function as(e, t) {
  Cu(e, t), (e = e.alternate) && Cu(e, t);
}
function gh() {
  return null;
}
var Zc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function cs(e) {
  this._internalRoot = e;
}
zi.prototype.render = cs.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(g(409));
  Li(e, t, null, null);
};
zi.prototype.unmount = cs.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    It(function() {
      Li(null, e, null, null);
    }), t[Ze] = null;
  }
};
function zi(e) {
  this._internalRoot = e;
}
zi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Ra();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < ot.length && t !== 0 && t < ot[n].priority; n++) ;
    ot.splice(n, 0, e), n === 0 && La(e);
  }
};
function fs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Ai(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Nu() {
}
function wh(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = yi(l);
        o.call(c);
      };
    }
    var l = Jc(t, r, e, 0, null, !1, !1, "", Nu);
    return e._reactRootContainer = l, e[Ze] = l.current, Xn(e.nodeType === 8 ? e.parentNode : e), It(), l;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var c = yi(u);
      s.call(c);
    };
  }
  var u = us(e, 0, !1, null, null, !1, !1, "", Nu);
  return e._reactRootContainer = u, e[Ze] = u.current, Xn(e.nodeType === 8 ? e.parentNode : e), It(function() {
    Li(t, u, n, r);
  }), u;
}
function Di(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var l = o;
    if (typeof i == "function") {
      var s = i;
      i = function() {
        var u = yi(l);
        s.call(u);
      };
    }
    Li(t, l, e, i);
  } else l = wh(n, t, e, i, r);
  return yi(l);
}
Ta = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = On(t.pendingLanes);
        n !== 0 && (Ol(t, n | 1), me(t, K()), !(z & 6) && (fn = K() + 500, _t()));
      }
      break;
    case 13:
      It(function() {
        var r = be(e, 1);
        if (r !== null) {
          var i = ue();
          Be(r, e, 1, i);
        }
      }), as(e, 1);
  }
};
Ll = function(e) {
  if (e.tag === 13) {
    var t = be(e, 134217728);
    if (t !== null) {
      var n = ue();
      Be(t, e, 134217728, n);
    }
    as(e, 134217728);
  }
};
Pa = function(e) {
  if (e.tag === 13) {
    var t = mt(e), n = be(e, t);
    if (n !== null) {
      var r = ue();
      Be(n, e, t, r);
    }
    as(e, t);
  }
};
Ra = function() {
  return A;
};
Oa = function(e, t) {
  var n = A;
  try {
    return A = e, t();
  } finally {
    A = n;
  }
};
Do = function(e, t, n) {
  switch (t) {
    case "input":
      if (To(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = xi(r);
            if (!i) throw Error(g(90));
            sa(r), To(r, i);
          }
        }
      }
      break;
    case "textarea":
      aa(e, n);
      break;
    case "select":
      t = n.value, t != null && Zt(e, !!n.multiple, t, !1);
  }
};
ya = is;
va = It;
var kh = { usingClientEntryPoint: !1, Events: [sr, Qt, xi, ha, ma, is] }, Nn = { findFiberByHostInstance: Nt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, _h = { bundleType: Nn.bundleType, version: Nn.version, rendererPackageName: Nn.rendererPackageName, rendererConfig: Nn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: tt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = ka(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Nn.findFiberByHostInstance || gh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Rr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Rr.isDisabled && Rr.supportsFiber) try {
    ki = Rr.inject(_h), Ve = Rr;
  } catch {
  }
}
ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = kh;
ke.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!fs(t)) throw Error(g(200));
  return vh(e, t, null, n);
};
ke.createRoot = function(e, t) {
  if (!fs(e)) throw Error(g(299));
  var n = !1, r = "", i = Zc;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = us(e, 1, !1, null, null, n, !1, r, i), e[Ze] = t.current, Xn(e.nodeType === 8 ? e.parentNode : e), new cs(t);
};
ke.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(g(188)) : (e = Object.keys(e).join(","), Error(g(268, e)));
  return e = ka(t), e = e === null ? null : e.stateNode, e;
};
ke.flushSync = function(e) {
  return It(e);
};
ke.hydrate = function(e, t, n) {
  if (!Ai(t)) throw Error(g(200));
  return Di(null, e, t, !0, n);
};
ke.hydrateRoot = function(e, t, n) {
  if (!fs(e)) throw Error(g(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", l = Zc;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = Jc(t, null, e, 1, n ?? null, i, !1, o, l), e[Ze] = t.current, Xn(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new zi(t);
};
ke.render = function(e, t, n) {
  if (!Ai(t)) throw Error(g(200));
  return Di(null, e, t, !1, n);
};
ke.unmountComponentAtNode = function(e) {
  if (!Ai(e)) throw Error(g(40));
  return e._reactRootContainer ? (It(function() {
    Di(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ze] = null;
    });
  }), !0) : !1;
};
ke.unstable_batchedUpdates = is;
ke.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Ai(n)) throw Error(g(200));
  if (e == null || e._reactInternals === void 0) throw Error(g(38));
  return Di(e, t, n, !1, r);
};
ke.version = "18.3.1-next-f1338f8080-20240426";
function bc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bc);
    } catch (e) {
      console.error(e);
    }
}
bc(), bu.exports = ke;
var Sh = bu.exports, ef, Tu = Sh;
ef = Tu.createRoot, Tu.hydrateRoot;
function Eh(e, t) {
  var n;
  customElements.get(e) || customElements.define(
    e,
    (n = class extends HTMLElement {
      constructor() {
        super(...arguments);
        Fi(this, "root");
      }
      connectedCallback() {
        this.root = ef(this), this.render();
      }
      attributeChangedCallback() {
        this.render();
      }
      disconnectedCallback() {
        const i = this.root;
        this.root = void 0, queueMicrotask(() => i == null ? void 0 : i.unmount());
      }
      render() {
        const i = this.getAttribute("token"), o = JSON.parse(this.getAttribute("user") ?? "null");
        this.root && i && o && this.root.render(/* @__PURE__ */ Q.jsx(t, { token: i, user: o }));
      }
    }, Fi(n, "observedAttributes", ["token", "user"]), n)
  );
}
function xh({ token: e }) {
  const [t, n] = Qe.useState([]), [r, i] = Qe.useState(!1), [o, l] = Qe.useState(null), [s, u] = Qe.useState({ online: !1 }), c = Qe.useRef();
  Qe.useEffect(() => {
    Hi(e, "/notifications").then((w) => n(w.data)).catch(() => {
    });
    const y = Br({ path: "/socket.io", transports: ["websocket"], auth: { token: e } });
    return c.current = y, y.on("hello", (w) => u({ online: !0, instance: w.instance })), y.on("disconnect", () => u({ online: !1 })), y.on("connect_error", () => u({ online: !1 })), y.on("notification", (w) => {
      n((k) => [w, ...k.filter((D) => D.id !== w.id)].slice(0, 50)), l(w), _s("mesteri:notification", w);
    }), () => {
      y.disconnect();
    };
  }, [e]), Qe.useEffect(() => {
    if (!o) return;
    const y = setTimeout(() => l(null), 5e3);
    return () => clearTimeout(y);
  }, [o]);
  const h = t.filter((y) => !y.read).length;
  async function m(y) {
    y.read || (n((w) => w.map((k) => k.id === y.id ? { ...k, read: !0 } : k)), await Hi(e, `/notifications/${y.id}/read`, { method: "POST" }).catch(() => {
    })), i(!1), _s("mesteri:navigate", { tab: "bookings" });
  }
  async function p() {
    n((y) => y.map((w) => ({ ...w, read: !0 }))), await Hi(e, "/notifications/read-all", { method: "POST" }).catch(() => {
    });
  }
  return /* @__PURE__ */ Q.jsxs("div", { style: { position: "relative" }, children: [
    /* @__PURE__ */ Q.jsxs(
      "button",
      {
        className: "btn btn-ghost",
        onClick: () => i(!r),
        "aria-label": `Notifications, ${h} unread`,
        title: s.online ? `Live via gateway ${s.instance}` : "Offline: reconnecting…",
        style: { position: "relative", padding: "6px 10px" },
        children: [
          "🔔",
          /* @__PURE__ */ Q.jsx(
            "span",
            {
              style: {
                position: "absolute",
                bottom: 4,
                right: 4,
                width: 8,
                height: 8,
                borderRadius: 99,
                background: s.online ? "var(--ok)" : "var(--muted)"
              }
            }
          ),
          h > 0 && /* @__PURE__ */ Q.jsx(
            "span",
            {
              style: {
                position: "absolute",
                top: -4,
                right: -4,
                minWidth: 18,
                height: 18,
                padding: "0 5px",
                borderRadius: 99,
                background: "var(--accent)",
                color: "var(--accent-ink)",
                fontSize: 11,
                lineHeight: "18px",
                fontWeight: 700
              },
              children: h
            }
          )
        ]
      }
    ),
    r && /* @__PURE__ */ Q.jsxs(
      "div",
      {
        className: "card",
        style: {
          position: "absolute",
          right: 0,
          top: "calc(100% + 8px)",
          width: "min(360px, 90vw)",
          maxHeight: 440,
          overflowY: "auto",
          padding: 0,
          zIndex: 40
        },
        children: [
          /* @__PURE__ */ Q.jsxs("div", { className: "row between", style: { padding: "12px 14px", borderBottom: "1px solid var(--border)" }, children: [
            /* @__PURE__ */ Q.jsx("b", { children: "Notifications" }),
            h > 0 && /* @__PURE__ */ Q.jsx("button", { className: "link", style: { margin: 0 }, onClick: p, children: "Mark all read" })
          ] }),
          t.length === 0 && /* @__PURE__ */ Q.jsx("div", { className: "muted small", style: { padding: 14 }, children: "Nothing yet." }),
          t.map((y) => /* @__PURE__ */ Q.jsxs(
            "button",
            {
              onClick: () => m(y),
              style: {
                display: "block",
                width: "100%",
                textAlign: "left",
                border: 0,
                font: "inherit",
                color: "inherit",
                cursor: "pointer",
                padding: "10px 14px",
                borderBottom: "1px solid var(--border)",
                background: y.read ? "transparent" : "var(--accent-soft)"
              },
              children: [
                /* @__PURE__ */ Q.jsx("div", { style: { fontWeight: 600 }, children: y.title }),
                /* @__PURE__ */ Q.jsx("div", { className: "small", children: y.body }),
                /* @__PURE__ */ Q.jsx("div", { className: "muted small", children: new Date(y.createdAt).toLocaleString() })
              ]
            },
            y.id
          )),
          /* @__PURE__ */ Q.jsx("div", { className: "muted small", style: { padding: "8px 14px" }, children: s.online ? /* @__PURE__ */ Q.jsxs(Q.Fragment, { children: [
            "● live · socket on gateway ",
            /* @__PURE__ */ Q.jsx("code", { children: s.instance })
          ] }) : "○ offline, reconnecting…" })
        ]
      }
    ),
    o && /* @__PURE__ */ Q.jsxs(
      "div",
      {
        className: "card",
        role: "status",
        style: { position: "fixed", right: 16, bottom: 16, width: "min(340px, calc(100vw - 32px))", zIndex: 60, borderLeft: "4px solid var(--accent)" },
        children: [
          /* @__PURE__ */ Q.jsx("div", { style: { fontWeight: 600 }, children: o.title }),
          /* @__PURE__ */ Q.jsx("div", { className: "small", children: o.body })
        ]
      }
    )
  ] });
}
Eh("mfe-notifications", xh);
