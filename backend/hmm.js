(function(C, Ee) {
    typeof exports == "object" && typeof module < "u" ? Ee(require("react"), require("react-dom")) : typeof define == "function" && define.amd ? define(["react", "react-dom"], Ee) : (C = typeof globalThis < "u" ? globalThis : C || self,
    Ee(C.React, C.ReactDOM))
}
)(this, function(C, Ee) {
    "use strict";
    var Zf = Object.defineProperty;
    var ep = (C, Ee, We) => Ee in C ? Zf(C, Ee, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: We
    }) : C[Ee] = We;
    var kr = (C, Ee, We) => ep(C, typeof Ee != "symbol" ? Ee + "" : Ee, We);
    function We(e) {
        return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
    }
    var zt = {}, wr;
    function Vo() {
        if (wr)
            return zt;
        wr = 1;
        var e = Ee;
        return zt.createRoot = e.createRoot,
        zt.hydrateRoot = e.hydrateRoot,
        zt
    }
    var $o = Vo();
    function Sr(e, t) {
        return function() {
            return e.apply(t, arguments)
        }
    }
    const {toString: Wo} = Object.prototype
      , {getPrototypeOf: dn} = Object
      , {iterator: Bt, toStringTag: Cr} = Symbol
      , Ut = (e => t => {
        const n = Wo.call(t);
        return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
    }
    )(Object.create(null))
      , Ie = e => (e = e.toLowerCase(),
    t => Ut(t) === e)
      , qt = e => t => typeof t === e
      , {isArray: lt} = Array
      , kt = qt("undefined");
    function Jo(e) {
        return e !== null && !kt(e) && e.constructor !== null && !kt(e.constructor) && ge(e.constructor.isBuffer) && e.constructor.isBuffer(e)
    }
    const Er = Ie("ArrayBuffer");
    function Xo(e) {
        let t;
        return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Er(e.buffer),
        t
    }
    const Ko = qt("string")
      , ge = qt("function")
      , _r = qt("number")
      , jt = e => e !== null && typeof e == "object"
      , Go = e => e === !0 || e === !1
      , Ht = e => {
        if (Ut(e) !== "object")
            return !1;
        const t = dn(e);
        return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Cr in e) && !(Bt in e)
    }
      , Yo = Ie("Date")
      , Qo = Ie("File")
      , Zo = Ie("Blob")
      , es = Ie("FileList")
      , ts = e => jt(e) && ge(e.pipe)
      , ns = e => {
        let t;
        return e && (typeof FormData == "function" && e instanceof FormData || ge(e.append) && ((t = Ut(e)) === "formdata" || t === "object" && ge(e.toString) && e.toString() === "[object FormData]"))
    }
      , rs = Ie("URLSearchParams")
      , [is,os,ss,as] = ["ReadableStream", "Request", "Response", "Headers"].map(Ie)
      , ls = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
    function wt(e, t, {allOwnKeys: n=!1}={}) {
        if (e === null || typeof e > "u")
            return;
        let r, i;
        if (typeof e != "object" && (e = [e]),
        lt(e))
            for (r = 0,
            i = e.length; r < i; r++)
                t.call(null, e[r], r, e);
        else {
            const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e)
              , s = o.length;
            let a;
            for (r = 0; r < s; r++)
                a = o[r],
                t.call(null, e[a], a, e)
        }
    }
    function Tr(e, t) {
        t = t.toLowerCase();
        const n = Object.keys(e);
        let r = n.length, i;
        for (; r-- > 0; )
            if (i = n[r],
            t === i.toLowerCase())
                return i;
        return null
    }
    const et = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global
      , Nr = e => !kt(e) && e !== et;
    function mn() {
        const {caseless: e} = Nr(this) && this || {}
          , t = {}
          , n = (r, i) => {
            const o = e && Tr(t, i) || i;
            Ht(t[o]) && Ht(r) ? t[o] = mn(t[o], r) : Ht(r) ? t[o] = mn({}, r) : lt(r) ? t[o] = r.slice() : t[o] = r
        }
        ;
        for (let r = 0, i = arguments.length; r < i; r++)
            arguments[r] && wt(arguments[r], n);
        return t
    }
    const us = (e, t, n, {allOwnKeys: r}={}) => (wt(t, (i, o) => {
        n && ge(i) ? e[o] = Sr(i, n) : e[o] = i
    }
    , {
        allOwnKeys: r
    }),
    e)
      , cs = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)),
    e)
      , fs = (e, t, n, r) => {
        e.prototype = Object.create(t.prototype, r),
        e.prototype.constructor = e,
        Object.defineProperty(e, "super", {
            value: t.prototype
        }),
        n && Object.assign(e.prototype, n)
    }
      , ps = (e, t, n, r) => {
        let i, o, s;
        const a = {};
        if (t = t || {},
        e == null)
            return t;
        do {
            for (i = Object.getOwnPropertyNames(e),
            o = i.length; o-- > 0; )
                s = i[o],
                (!r || r(s, e, t)) && !a[s] && (t[s] = e[s],
                a[s] = !0);
            e = n !== !1 && dn(e)
        } while (e && (!n || n(e, t)) && e !== Object.prototype);
        return t
    }
      , hs = (e, t, n) => {
        e = String(e),
        (n === void 0 || n > e.length) && (n = e.length),
        n -= t.length;
        const r = e.indexOf(t, n);
        return r !== -1 && r === n
    }
      , ds = e => {
        if (!e)
            return null;
        if (lt(e))
            return e;
        let t = e.length;
        if (!_r(t))
            return null;
        const n = new Array(t);
        for (; t-- > 0; )
            n[t] = e[t];
        return n
    }
      , ms = (e => t => e && t instanceof e)(typeof Uint8Array < "u" && dn(Uint8Array))
      , gs = (e, t) => {
        const r = (e && e[Bt]).call(e);
        let i;
        for (; (i = r.next()) && !i.done; ) {
            const o = i.value;
            t.call(e, o[0], o[1])
        }
    }
      , ys = (e, t) => {
        let n;
        const r = [];
        for (; (n = e.exec(t)) !== null; )
            r.push(n);
        return r
    }
      , bs = Ie("HTMLFormElement")
      , xs = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, i) {
        return r.toUpperCase() + i
    })
      , vr = ( ({hasOwnProperty: e}) => (t, n) => e.call(t, n))(Object.prototype)
      , ks = Ie("RegExp")
      , Ir = (e, t) => {
        const n = Object.getOwnPropertyDescriptors(e)
          , r = {};
        wt(n, (i, o) => {
            let s;
            (s = t(i, o, e)) !== !1 && (r[o] = s || i)
        }
        ),
        Object.defineProperties(e, r)
    }
      , ws = e => {
        Ir(e, (t, n) => {
            if (ge(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
                return !1;
            const r = e[n];
            if (ge(r)) {
                if (t.enumerable = !1,
                "writable"in t) {
                    t.writable = !1;
                    return
                }
                t.set || (t.set = () => {
                    throw Error("Can not rewrite read-only method '" + n + "'")
                }
                )
            }
        }
        )
    }
      , Ss = (e, t) => {
        const n = {}
          , r = i => {
            i.forEach(o => {
                n[o] = !0
            }
            )
        }
        ;
        return lt(e) ? r(e) : r(String(e).split(t)),
        n
    }
      , Cs = () => {}
      , Es = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
    function _s(e) {
        return !!(e && ge(e.append) && e[Cr] === "FormData" && e[Bt])
    }
    const Ts = e => {
        const t = new Array(10)
          , n = (r, i) => {
            if (jt(r)) {
                if (t.indexOf(r) >= 0)
                    return;
                if (!("toJSON"in r)) {
                    t[i] = r;
                    const o = lt(r) ? [] : {};
                    return wt(r, (s, a) => {
                        const c = n(s, i + 1);
                        !kt(c) && (o[a] = c)
                    }
                    ),
                    t[i] = void 0,
                    o
                }
            }
            return r
        }
        ;
        return n(e, 0)
    }
      , Ns = Ie("AsyncFunction")
      , vs = e => e && (jt(e) || ge(e)) && ge(e.then) && ge(e.catch)
      , Ar = ( (e, t) => e ? setImmediate : t ? ( (n, r) => (et.addEventListener("message", ({source: i, data: o}) => {
        i === et && o === n && r.length && r.shift()()
    }
    , !1),
    i => {
        r.push(i),
        et.postMessage(n, "*")
    }
    ))(`axios@${Math.random()}`, []) : n => setTimeout(n))(typeof setImmediate == "function", ge(et.postMessage))
      , Is = typeof queueMicrotask < "u" ? queueMicrotask.bind(et) : typeof process < "u" && process.nextTick || Ar
      , w = {
        isArray: lt,
        isArrayBuffer: Er,
        isBuffer: Jo,
        isFormData: ns,
        isArrayBufferView: Xo,
        isString: Ko,
        isNumber: _r,
        isBoolean: Go,
        isObject: jt,
        isPlainObject: Ht,
        isReadableStream: is,
        isRequest: os,
        isResponse: ss,
        isHeaders: as,
        isUndefined: kt,
        isDate: Yo,
        isFile: Qo,
        isBlob: Zo,
        isRegExp: ks,
        isFunction: ge,
        isStream: ts,
        isURLSearchParams: rs,
        isTypedArray: ms,
        isFileList: es,
        forEach: wt,
        merge: mn,
        extend: us,
        trim: ls,
        stripBOM: cs,
        inherits: fs,
        toFlatObject: ps,
        kindOf: Ut,
        kindOfTest: Ie,
        endsWith: hs,
        toArray: ds,
        forEachEntry: gs,
        matchAll: ys,
        isHTMLForm: bs,
        hasOwnProperty: vr,
        hasOwnProp: vr,
        reduceDescriptors: Ir,
        freezeMethods: ws,
        toObjectSet: Ss,
        toCamelCase: xs,
        noop: Cs,
        toFiniteNumber: Es,
        findKey: Tr,
        global: et,
        isContextDefined: Nr,
        isSpecCompliantForm: _s,
        toJSONObject: Ts,
        isAsyncFn: Ns,
        isThenable: vs,
        setImmediate: Ar,
        asap: Is,
        isIterable: e => e != null && ge(e[Bt])
    };
    function $(e, t, n, r, i) {
        Error.call(this),
        Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack,
        this.message = e,
        this.name = "AxiosError",
        t && (this.code = t),
        n && (this.config = n),
        r && (this.request = r),
        i && (this.response = i,
        this.status = i.status ? i.status : null)
    }
    w.inherits($, Error, {
        toJSON: function() {
            return {
                message: this.message,
                name: this.name,
                description: this.description,
                number: this.number,
                fileName: this.fileName,
                lineNumber: this.lineNumber,
                columnNumber: this.columnNumber,
                stack: this.stack,
                config: w.toJSONObject(this.config),
                code: this.code,
                status: this.status
            }
        }
    });
    const Pr = $.prototype
      , Fr = {};
    ["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach(e => {
        Fr[e] = {
            value: e
        }
    }
    ),
    Object.defineProperties($, Fr),
    Object.defineProperty(Pr, "isAxiosError", {
        value: !0
    }),
    $.from = (e, t, n, r, i, o) => {
        const s = Object.create(Pr);
        return w.toFlatObject(e, s, function(c) {
            return c !== Error.prototype
        }, a => a !== "isAxiosError"),
        $.call(s, e.message, t, n, r, i),
        s.cause = e,
        s.name = e.name,
        o && Object.assign(s, o),
        s
    }
    ;
    const As = null;
    function gn(e) {
        return w.isPlainObject(e) || w.isArray(e)
    }
    function Or(e) {
        return w.endsWith(e, "[]") ? e.slice(0, -2) : e
    }
    function Lr(e, t, n) {
        return e ? e.concat(t).map(function(i, o) {
            return i = Or(i),
            !n && o ? "[" + i + "]" : i
        }).join(n ? "." : "") : t
    }
    function Ps(e) {
        return w.isArray(e) && !e.some(gn)
    }
    const Fs = w.toFlatObject(w, {}, null, function(t) {
        return /^is[A-Z]/.test(t)
    });
    function Vt(e, t, n) {
        if (!w.isObject(e))
            throw new TypeError("target must be an object");
        t = t || new FormData,
        n = w.toFlatObject(n, {
            metaTokens: !0,
            dots: !1,
            indexes: !1
        }, !1, function(k, _) {
            return !w.isUndefined(_[k])
        });
        const r = n.metaTokens
          , i = n.visitor || l
          , o = n.dots
          , s = n.indexes
          , c = (n.Blob || typeof Blob < "u" && Blob) && w.isSpecCompliantForm(t);
        if (!w.isFunction(i))
            throw new TypeError("visitor must be a function");
        function u(x) {
            if (x === null)
                return "";
            if (w.isDate(x))
                return x.toISOString();
            if (w.isBoolean(x))
                return x.toString();
            if (!c && w.isBlob(x))
                throw new $("Blob is not supported. Use a Buffer instead.");
            return w.isArrayBuffer(x) || w.isTypedArray(x) ? c && typeof Blob == "function" ? new Blob([x]) : Buffer.from(x) : x
        }
        function l(x, k, _) {
            let S = x;
            if (x && !_ && typeof x == "object") {
                if (w.endsWith(k, "{}"))
                    k = r ? k : k.slice(0, -2),
                    x = JSON.stringify(x);
                else if (w.isArray(x) && Ps(x) || (w.isFileList(x) || w.endsWith(k, "[]")) && (S = w.toArray(x)))
                    return k = Or(k),
                    S.forEach(function(P, V) {
                        !(w.isUndefined(P) || P === null) && t.append(s === !0 ? Lr([k], V, o) : s === null ? k : k + "[]", u(P))
                    }),
                    !1
            }
            return gn(x) ? !0 : (t.append(Lr(_, k, o), u(x)),
            !1)
        }
        const h = []
          , d = Object.assign(Fs, {
            defaultVisitor: l,
            convertValue: u,
            isVisitable: gn
        });
        function m(x, k) {
            if (!w.isUndefined(x)) {
                if (h.indexOf(x) !== -1)
                    throw Error("Circular reference detected in " + k.join("."));
                h.push(x),
                w.forEach(x, function(S, F) {
                    (!(w.isUndefined(S) || S === null) && i.call(t, S, w.isString(F) ? F.trim() : F, k, d)) === !0 && m(S, k ? k.concat(F) : [F])
                }),
                h.pop()
            }
        }
        if (!w.isObject(e))
            throw new TypeError("data must be an object");
        return m(e),
        t
    }
    function Mr(e) {
        const t = {
            "!": "%21",
            "'": "%27",
            "(": "%28",
            ")": "%29",
            "~": "%7E",
            "%20": "+",
            "%00": "\0"
        };
        return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(r) {
            return t[r]
        })
    }
    function yn(e, t) {
        this._pairs = [],
        e && Vt(e, this, t)
    }
    const Rr = yn.prototype;
    Rr.append = function(t, n) {
        this._pairs.push([t, n])
    }
    ,
    Rr.toString = function(t) {
        const n = t ? function(r) {
            return t.call(this, r, Mr)
        }
        : Mr;
        return this._pairs.map(function(i) {
            return n(i[0]) + "=" + n(i[1])
        }, "").join("&")
    }
    ;
    function Os(e) {
        return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
    }
    function Dr(e, t, n) {
        if (!t)
            return e;
        const r = n && n.encode || Os;
        w.isFunction(n) && (n = {
            serialize: n
        });
        const i = n && n.serialize;
        let o;
        if (i ? o = i(t, n) : o = w.isURLSearchParams(t) ? t.toString() : new yn(t,n).toString(r),
        o) {
            const s = e.indexOf("#");
            s !== -1 && (e = e.slice(0, s)),
            e += (e.indexOf("?") === -1 ? "?" : "&") + o
        }
        return e
    }
    class zr {
        constructor() {
            this.handlers = []
        }
        use(t, n, r) {
            return this.handlers.push({
                fulfilled: t,
                rejected: n,
                synchronous: r ? r.synchronous : !1,
                runWhen: r ? r.runWhen : null
            }),
            this.handlers.length - 1
        }
        eject(t) {
            this.handlers[t] && (this.handlers[t] = null)
        }
        clear() {
            this.handlers && (this.handlers = [])
        }
        forEach(t) {
            w.forEach(this.handlers, function(r) {
                r !== null && t(r)
            })
        }
    }
    const Br = {
        silentJSONParsing: !0,
        forcedJSONParsing: !0,
        clarifyTimeoutError: !1
    }
      , Ls = {
        isBrowser: !0,
        classes: {
            URLSearchParams: typeof URLSearchParams < "u" ? URLSearchParams : yn,
            FormData: typeof FormData < "u" ? FormData : null,
            Blob: typeof Blob < "u" ? Blob : null
        },
        protocols: ["http", "https", "file", "blob", "url", "data"]
    }
      , bn = typeof window < "u" && typeof document < "u"
      , xn = typeof navigator == "object" && navigator || void 0
      , Ms = bn && (!xn || ["ReactNative", "NativeScript", "NS"].indexOf(xn.product) < 0)
      , Rs = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function"
      , Ds = bn && window.location.href || "http://localhost"
      , le = {
        ...Object.freeze(Object.defineProperty({
            __proto__: null,
            hasBrowserEnv: bn,
            hasStandardBrowserEnv: Ms,
            hasStandardBrowserWebWorkerEnv: Rs,
            navigator: xn,
            origin: Ds
        }, Symbol.toStringTag, {
            value: "Module"
        })),
        ...Ls
    };
    function zs(e, t) {
        return Vt(e, new le.classes.URLSearchParams, Object.assign({
            visitor: function(n, r, i, o) {
                return le.isNode && w.isBuffer(n) ? (this.append(r, n.toString("base64")),
                !1) : o.defaultVisitor.apply(this, arguments)
            }
        }, t))
    }
    function Bs(e) {
        return w.matchAll(/\w+|\[(\w*)]/g, e).map(t => t[0] === "[]" ? "" : t[1] || t[0])
    }
    function Us(e) {
        const t = {}
          , n = Object.keys(e);
        let r;
        const i = n.length;
        let o;
        for (r = 0; r < i; r++)
            o = n[r],
            t[o] = e[o];
        return t
    }
    function Ur(e) {
        function t(n, r, i, o) {
            let s = n[o++];
            if (s === "__proto__")
                return !0;
            const a = Number.isFinite(+s)
              , c = o >= n.length;
            return s = !s && w.isArray(i) ? i.length : s,
            c ? (w.hasOwnProp(i, s) ? i[s] = [i[s], r] : i[s] = r,
            !a) : ((!i[s] || !w.isObject(i[s])) && (i[s] = []),
            t(n, r, i[s], o) && w.isArray(i[s]) && (i[s] = Us(i[s])),
            !a)
        }
        if (w.isFormData(e) && w.isFunction(e.entries)) {
            const n = {};
            return w.forEachEntry(e, (r, i) => {
                t(Bs(r), i, n, 0)
            }
            ),
            n
        }
        return null
    }
    function qs(e, t, n) {
        if (w.isString(e))
            try {
                return (t || JSON.parse)(e),
                w.trim(e)
            } catch (r) {
                if (r.name !== "SyntaxError")
                    throw r
            }
        return (n || JSON.stringify)(e)
    }
    const St = {
        transitional: Br,
        adapter: ["xhr", "http", "fetch"],
        transformRequest: [function(t, n) {
            const r = n.getContentType() || ""
              , i = r.indexOf("application/json") > -1
              , o = w.isObject(t);
            if (o && w.isHTMLForm(t) && (t = new FormData(t)),
            w.isFormData(t))
                return i ? JSON.stringify(Ur(t)) : t;
            if (w.isArrayBuffer(t) || w.isBuffer(t) || w.isStream(t) || w.isFile(t) || w.isBlob(t) || w.isReadableStream(t))
                return t;
            if (w.isArrayBufferView(t))
                return t.buffer;
            if (w.isURLSearchParams(t))
                return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1),
                t.toString();
            let a;
            if (o) {
                if (r.indexOf("application/x-www-form-urlencoded") > -1)
                    return zs(t, this.formSerializer).toString();
                if ((a = w.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
                    const c = this.env && this.env.FormData;
                    return Vt(a ? {
                        "files[]": t
                    } : t, c && new c, this.formSerializer)
                }
            }
            return o || i ? (n.setContentType("application/json", !1),
            qs(t)) : t
        }
        ],
        transformResponse: [function(t) {
            const n = this.transitional || St.transitional
              , r = n && n.forcedJSONParsing
              , i = this.responseType === "json";
            if (w.isResponse(t) || w.isReadableStream(t))
                return t;
            if (t && w.isString(t) && (r && !this.responseType || i)) {
                const s = !(n && n.silentJSONParsing) && i;
                try {
                    return JSON.parse(t)
                } catch (a) {
                    if (s)
                        throw a.name === "SyntaxError" ? $.from(a, $.ERR_BAD_RESPONSE, this, null, this.response) : a
                }
            }
            return t
        }
        ],
        timeout: 0,
        xsrfCookieName: "XSRF-TOKEN",
        xsrfHeaderName: "X-XSRF-TOKEN",
        maxContentLength: -1,
        maxBodyLength: -1,
        env: {
            FormData: le.classes.FormData,
            Blob: le.classes.Blob
        },
        validateStatus: function(t) {
            return t >= 200 && t < 300
        },
        headers: {
            common: {
                Accept: "application/json, text/plain, */*",
                "Content-Type": void 0
            }
        }
    };
    w.forEach(["delete", "get", "head", "post", "put", "patch"], e => {
        St.headers[e] = {}
    }
    );
    const js = w.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"])
      , Hs = e => {
        const t = {};
        let n, r, i;
        return e && e.split(`
`).forEach(function(s) {
            i = s.indexOf(":"),
            n = s.substring(0, i).trim().toLowerCase(),
            r = s.substring(i + 1).trim(),
            !(!n || t[n] && js[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r)
        }),
        t
    }
      , qr = Symbol("internals");
    function Ct(e) {
        return e && String(e).trim().toLowerCase()
    }
    function $t(e) {
        return e === !1 || e == null ? e : w.isArray(e) ? e.map($t) : String(e)
    }
    function Vs(e) {
        const t = Object.create(null)
          , n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
        let r;
        for (; r = n.exec(e); )
            t[r[1]] = r[2];
        return t
    }
    const $s = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
    function kn(e, t, n, r, i) {
        if (w.isFunction(r))
            return r.call(this, t, n);
        if (i && (t = n),
        !!w.isString(t)) {
            if (w.isString(r))
                return t.indexOf(r) !== -1;
            if (w.isRegExp(r))
                return r.test(t)
        }
    }
    function Ws(e) {
        return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r)
    }
    function Js(e, t) {
        const n = w.toCamelCase(" " + t);
        ["get", "set", "has"].forEach(r => {
            Object.defineProperty(e, r + n, {
                value: function(i, o, s) {
                    return this[r].call(this, t, i, o, s)
                },
                configurable: !0
            })
        }
        )
    }
    let ye = class {
        constructor(t) {
            t && this.set(t)
        }
        set(t, n, r) {
            const i = this;
            function o(a, c, u) {
                const l = Ct(c);
                if (!l)
                    throw new Error("header name must be a non-empty string");
                const h = w.findKey(i, l);
                (!h || i[h] === void 0 || u === !0 || u === void 0 && i[h] !== !1) && (i[h || c] = $t(a))
            }
            const s = (a, c) => w.forEach(a, (u, l) => o(u, l, c));
            if (w.isPlainObject(t) || t instanceof this.constructor)
                s(t, n);
            else if (w.isString(t) && (t = t.trim()) && !$s(t))
                s(Hs(t), n);
            else if (w.isObject(t) && w.isIterable(t)) {
                let a = {}, c, u;
                for (const l of t) {
                    if (!w.isArray(l))
                        throw TypeError("Object iterator must return a key-value pair");
                    a[u = l[0]] = (c = a[u]) ? w.isArray(c) ? [...c, l[1]] : [c, l[1]] : l[1]
                }
                s(a, n)
            } else
                t != null && o(n, t, r);
            return this
        }
        get(t, n) {
            if (t = Ct(t),
            t) {
                const r = w.findKey(this, t);
                if (r) {
                    const i = this[r];
                    if (!n)
                        return i;
                    if (n === !0)
                        return Vs(i);
                    if (w.isFunction(n))
                        return n.call(this, i, r);
                    if (w.isRegExp(n))
                        return n.exec(i);
                    throw new TypeError("parser must be boolean|regexp|function")
                }
            }
        }
        has(t, n) {
            if (t = Ct(t),
            t) {
                const r = w.findKey(this, t);
                return !!(r && this[r] !== void 0 && (!n || kn(this, this[r], r, n)))
            }
            return !1
        }
        delete(t, n) {
            const r = this;
            let i = !1;
            function o(s) {
                if (s = Ct(s),
                s) {
                    const a = w.findKey(r, s);
                    a && (!n || kn(r, r[a], a, n)) && (delete r[a],
                    i = !0)
                }
            }
            return w.isArray(t) ? t.forEach(o) : o(t),
            i
        }
        clear(t) {
            const n = Object.keys(this);
            let r = n.length
              , i = !1;
            for (; r--; ) {
                const o = n[r];
                (!t || kn(this, this[o], o, t, !0)) && (delete this[o],
                i = !0)
            }
            return i
        }
        normalize(t) {
            const n = this
              , r = {};
            return w.forEach(this, (i, o) => {
                const s = w.findKey(r, o);
                if (s) {
                    n[s] = $t(i),
                    delete n[o];
                    return
                }
                const a = t ? Ws(o) : String(o).trim();
                a !== o && delete n[o],
                n[a] = $t(i),
                r[a] = !0
            }
            ),
            this
        }
        concat(...t) {
            return this.constructor.concat(this, ...t)
        }
        toJSON(t) {
            const n = Object.create(null);
            return w.forEach(this, (r, i) => {
                r != null && r !== !1 && (n[i] = t && w.isArray(r) ? r.join(", ") : r)
            }
            ),
            n
        }
        [Symbol.iterator]() {
            return Object.entries(this.toJSON())[Symbol.iterator]()
        }
        toString() {
            return Object.entries(this.toJSON()).map( ([t,n]) => t + ": " + n).join(`
`)
        }
        getSetCookie() {
            return this.get("set-cookie") || []
        }
        get[Symbol.toStringTag]() {
            return "AxiosHeaders"
        }
        static from(t) {
            return t instanceof this ? t : new this(t)
        }
        static concat(t, ...n) {
            const r = new this(t);
            return n.forEach(i => r.set(i)),
            r
        }
        static accessor(t) {
            const r = (this[qr] = this[qr] = {
                accessors: {}
            }).accessors
              , i = this.prototype;
            function o(s) {
                const a = Ct(s);
                r[a] || (Js(i, s),
                r[a] = !0)
            }
            return w.isArray(t) ? t.forEach(o) : o(t),
            this
        }
    }
    ;
    ye.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]),
    w.reduceDescriptors(ye.prototype, ({value: e}, t) => {
        let n = t[0].toUpperCase() + t.slice(1);
        return {
            get: () => e,
            set(r) {
                this[n] = r
            }
        }
    }
    ),
    w.freezeMethods(ye);
    function wn(e, t) {
        const n = this || St
          , r = t || n
          , i = ye.from(r.headers);
        let o = r.data;
        return w.forEach(e, function(a) {
            o = a.call(n, o, i.normalize(), t ? t.status : void 0)
        }),
        i.normalize(),
        o
    }
    function jr(e) {
        return !!(e && e.__CANCEL__)
    }
    function ut(e, t, n) {
        $.call(this, e ?? "canceled", $.ERR_CANCELED, t, n),
        this.name = "CanceledError"
    }
    w.inherits(ut, $, {
        __CANCEL__: !0
    });
    function Hr(e, t, n) {
        const r = n.config.validateStatus;
        !n.status || !r || r(n.status) ? e(n) : t(new $("Request failed with status code " + n.status,[$.ERR_BAD_REQUEST, $.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],n.config,n.request,n))
    }
    function Xs(e) {
        const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
        return t && t[1] || ""
    }
    function Ks(e, t) {
        e = e || 10;
        const n = new Array(e)
          , r = new Array(e);
        let i = 0, o = 0, s;
        return t = t !== void 0 ? t : 1e3,
        function(c) {
            const u = Date.now()
              , l = r[o];
            s || (s = u),
            n[i] = c,
            r[i] = u;
            let h = o
              , d = 0;
            for (; h !== i; )
                d += n[h++],
                h = h % e;
            if (i = (i + 1) % e,
            i === o && (o = (o + 1) % e),
            u - s < t)
                return;
            const m = l && u - l;
            return m ? Math.round(d * 1e3 / m) : void 0
        }
    }
    function Gs(e, t) {
        let n = 0, r = 1e3 / t, i, o;
        const s = (u, l=Date.now()) => {
            n = l,
            i = null,
            o && (clearTimeout(o),
            o = null),
            e.apply(null, u)
        }
        ;
        return [ (...u) => {
            const l = Date.now()
              , h = l - n;
            h >= r ? s(u, l) : (i = u,
            o || (o = setTimeout( () => {
                o = null,
                s(i)
            }
            , r - h)))
        }
        , () => i && s(i)]
    }
    const Wt = (e, t, n=3) => {
        let r = 0;
        const i = Ks(50, 250);
        return Gs(o => {
            const s = o.loaded
              , a = o.lengthComputable ? o.total : void 0
              , c = s - r
              , u = i(c)
              , l = s <= a;
            r = s;
            const h = {
                loaded: s,
                total: a,
                progress: a ? s / a : void 0,
                bytes: c,
                rate: u || void 0,
                estimated: u && a && l ? (a - s) / u : void 0,
                event: o,
                lengthComputable: a != null,
                [t ? "download" : "upload"]: !0
            };
            e(h)
        }
        , n)
    }
      , Vr = (e, t) => {
        const n = e != null;
        return [r => t[0]({
            lengthComputable: n,
            total: e,
            loaded: r
        }), t[1]]
    }
      , $r = e => (...t) => w.asap( () => e(...t))
      , Ys = le.hasStandardBrowserEnv ? ( (e, t) => n => (n = new URL(n,le.origin),
    e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(le.origin), le.navigator && /(msie|trident)/i.test(le.navigator.userAgent)) : () => !0
      , Qs = le.hasStandardBrowserEnv ? {
        write(e, t, n, r, i, o) {
            const s = [e + "=" + encodeURIComponent(t)];
            w.isNumber(n) && s.push("expires=" + new Date(n).toGMTString()),
            w.isString(r) && s.push("path=" + r),
            w.isString(i) && s.push("domain=" + i),
            o === !0 && s.push("secure"),
            document.cookie = s.join("; ")
        },
        read(e) {
            const t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
            return t ? decodeURIComponent(t[3]) : null
        },
        remove(e) {
            this.write(e, "", Date.now() - 864e5)
        }
    } : {
        write() {},
        read() {
            return null
        },
        remove() {}
    };
    function Zs(e) {
        return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)
    }
    function ea(e, t) {
        return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e
    }
    function Wr(e, t, n) {
        let r = !Zs(t);
        return e && (r || n == !1) ? ea(e, t) : t
    }
    const Jr = e => e instanceof ye ? {
        ...e
    } : e;
    function tt(e, t) {
        t = t || {};
        const n = {};
        function r(u, l, h, d) {
            return w.isPlainObject(u) && w.isPlainObject(l) ? w.merge.call({
                caseless: d
            }, u, l) : w.isPlainObject(l) ? w.merge({}, l) : w.isArray(l) ? l.slice() : l
        }
        function i(u, l, h, d) {
            if (w.isUndefined(l)) {
                if (!w.isUndefined(u))
                    return r(void 0, u, h, d)
            } else
                return r(u, l, h, d)
        }
        function o(u, l) {
            if (!w.isUndefined(l))
                return r(void 0, l)
        }
        function s(u, l) {
            if (w.isUndefined(l)) {
                if (!w.isUndefined(u))
                    return r(void 0, u)
            } else
                return r(void 0, l)
        }
        function a(u, l, h) {
            if (h in t)
                return r(u, l);
            if (h in e)
                return r(void 0, u)
        }
        const c = {
            url: o,
            method: o,
            data: o,
            baseURL: s,
            transformRequest: s,
            transformResponse: s,
            paramsSerializer: s,
            timeout: s,
            timeoutMessage: s,
            withCredentials: s,
            withXSRFToken: s,
            adapter: s,
            responseType: s,
            xsrfCookieName: s,
            xsrfHeaderName: s,
            onUploadProgress: s,
            onDownloadProgress: s,
            decompress: s,
            maxContentLength: s,
            maxBodyLength: s,
            beforeRedirect: s,
            transport: s,
            httpAgent: s,
            httpsAgent: s,
            cancelToken: s,
            socketPath: s,
            responseEncoding: s,
            validateStatus: a,
            headers: (u, l, h) => i(Jr(u), Jr(l), h, !0)
        };
        return w.forEach(Object.keys(Object.assign({}, e, t)), function(l) {
            const h = c[l] || i
              , d = h(e[l], t[l], l);
            w.isUndefined(d) && h !== a || (n[l] = d)
        }),
        n
    }
    const Xr = e => {
        const t = tt({}, e);
        let {data: n, withXSRFToken: r, xsrfHeaderName: i, xsrfCookieName: o, headers: s, auth: a} = t;
        t.headers = s = ye.from(s),
        t.url = Dr(Wr(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer),
        a && s.set("Authorization", "Basic " + btoa((a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")));
        let c;
        if (w.isFormData(n)) {
            if (le.hasStandardBrowserEnv || le.hasStandardBrowserWebWorkerEnv)
                s.setContentType(void 0);
            else if ((c = s.getContentType()) !== !1) {
                const [u,...l] = c ? c.split(";").map(h => h.trim()).filter(Boolean) : [];
                s.setContentType([u || "multipart/form-data", ...l].join("; "))
            }
        }
        if (le.hasStandardBrowserEnv && (r && w.isFunction(r) && (r = r(t)),
        r || r !== !1 && Ys(t.url))) {
            const u = i && o && Qs.read(o);
            u && s.set(i, u)
        }
        return t
    }
      , ta = typeof XMLHttpRequest < "u" && function(e) {
        return new Promise(function(n, r) {
            const i = Xr(e);
            let o = i.data;
            const s = ye.from(i.headers).normalize();
            let {responseType: a, onUploadProgress: c, onDownloadProgress: u} = i, l, h, d, m, x;
            function k() {
                m && m(),
                x && x(),
                i.cancelToken && i.cancelToken.unsubscribe(l),
                i.signal && i.signal.removeEventListener("abort", l)
            }
            let _ = new XMLHttpRequest;
            _.open(i.method.toUpperCase(), i.url, !0),
            _.timeout = i.timeout;
            function S() {
                if (!_)
                    return;
                const P = ye.from("getAllResponseHeaders"in _ && _.getAllResponseHeaders())
                  , B = {
                    data: !a || a === "text" || a === "json" ? _.responseText : _.response,
                    status: _.status,
                    statusText: _.statusText,
                    headers: P,
                    config: e,
                    request: _
                };
                Hr(function(U) {
                    n(U),
                    k()
                }, function(U) {
                    r(U),
                    k()
                }, B),
                _ = null
            }
            "onloadend"in _ ? _.onloadend = S : _.onreadystatechange = function() {
                !_ || _.readyState !== 4 || _.status === 0 && !(_.responseURL && _.responseURL.indexOf("file:") === 0) || setTimeout(S)
            }
            ,
            _.onabort = function() {
                _ && (r(new $("Request aborted",$.ECONNABORTED,e,_)),
                _ = null)
            }
            ,
            _.onerror = function() {
                r(new $("Network Error",$.ERR_NETWORK,e,_)),
                _ = null
            }
            ,
            _.ontimeout = function() {
                let V = i.timeout ? "timeout of " + i.timeout + "ms exceeded" : "timeout exceeded";
                const B = i.transitional || Br;
                i.timeoutErrorMessage && (V = i.timeoutErrorMessage),
                r(new $(V,B.clarifyTimeoutError ? $.ETIMEDOUT : $.ECONNABORTED,e,_)),
                _ = null
            }
            ,
            o === void 0 && s.setContentType(null),
            "setRequestHeader"in _ && w.forEach(s.toJSON(), function(V, B) {
                _.setRequestHeader(B, V)
            }),
            w.isUndefined(i.withCredentials) || (_.withCredentials = !!i.withCredentials),
            a && a !== "json" && (_.responseType = i.responseType),
            u && ([d,x] = Wt(u, !0),
            _.addEventListener("progress", d)),
            c && _.upload && ([h,m] = Wt(c),
            _.upload.addEventListener("progress", h),
            _.upload.addEventListener("loadend", m)),
            (i.cancelToken || i.signal) && (l = P => {
                _ && (r(!P || P.type ? new ut(null,e,_) : P),
                _.abort(),
                _ = null)
            }
            ,
            i.cancelToken && i.cancelToken.subscribe(l),
            i.signal && (i.signal.aborted ? l() : i.signal.addEventListener("abort", l)));
            const F = Xs(i.url);
            if (F && le.protocols.indexOf(F) === -1) {
                r(new $("Unsupported protocol " + F + ":",$.ERR_BAD_REQUEST,e));
                return
            }
            _.send(o || null)
        }
        )
    }
      , na = (e, t) => {
        const {length: n} = e = e ? e.filter(Boolean) : [];
        if (t || n) {
            let r = new AbortController, i;
            const o = function(u) {
                if (!i) {
                    i = !0,
                    a();
                    const l = u instanceof Error ? u : this.reason;
                    r.abort(l instanceof $ ? l : new ut(l instanceof Error ? l.message : l))
                }
            };
            let s = t && setTimeout( () => {
                s = null,
                o(new $(`timeout ${t} of ms exceeded`,$.ETIMEDOUT))
            }
            , t);
            const a = () => {
                e && (s && clearTimeout(s),
                s = null,
                e.forEach(u => {
                    u.unsubscribe ? u.unsubscribe(o) : u.removeEventListener("abort", o)
                }
                ),
                e = null)
            }
            ;
            e.forEach(u => u.addEventListener("abort", o));
            const {signal: c} = r;
            return c.unsubscribe = () => w.asap(a),
            c
        }
    }
      , ra = function*(e, t) {
        let n = e.byteLength;
        if (n < t) {
            yield e;
            return
        }
        let r = 0, i;
        for (; r < n; )
            i = r + t,
            yield e.slice(r, i),
            r = i
    }
      , ia = async function*(e, t) {
        for await(const n of oa(e))
            yield*ra(n, t)
    }
      , oa = async function*(e) {
        if (e[Symbol.asyncIterator]) {
            yield*e;
            return
        }
        const t = e.getReader();
        try {
            for (; ; ) {
                const {done: n, value: r} = await t.read();
                if (n)
                    break;
                yield r
            }
        } finally {
            await t.cancel()
        }
    }
      , Kr = (e, t, n, r) => {
        const i = ia(e, t);
        let o = 0, s, a = c => {
            s || (s = !0,
            r && r(c))
        }
        ;
        return new ReadableStream({
            async pull(c) {
                try {
                    const {done: u, value: l} = await i.next();
                    if (u) {
                        a(),
                        c.close();
                        return
                    }
                    let h = l.byteLength;
                    if (n) {
                        let d = o += h;
                        n(d)
                    }
                    c.enqueue(new Uint8Array(l))
                } catch (u) {
                    throw a(u),
                    u
                }
            },
            cancel(c) {
                return a(c),
                i.return()
            }
        },{
            highWaterMark: 2
        })
    }
      , Jt = typeof fetch == "function" && typeof Request == "function" && typeof Response == "function"
      , Gr = Jt && typeof ReadableStream == "function"
      , sa = Jt && (typeof TextEncoder == "function" ? (e => t => e.encode(t))(new TextEncoder) : async e => new Uint8Array(await new Response(e).arrayBuffer()))
      , Yr = (e, ...t) => {
        try {
            return !!e(...t)
        } catch {
            return !1
        }
    }
      , aa = Gr && Yr( () => {
        let e = !1;
        const t = new Request(le.origin,{
            body: new ReadableStream,
            method: "POST",
            get duplex() {
                return e = !0,
                "half"
            }
        }).headers.has("Content-Type");
        return e && !t
    }
    )
      , Qr = 64 * 1024
      , Sn = Gr && Yr( () => w.isReadableStream(new Response("").body))
      , Xt = {
        stream: Sn && (e => e.body)
    };
    Jt && (e => {
        ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(t => {
            !Xt[t] && (Xt[t] = w.isFunction(e[t]) ? n => n[t]() : (n, r) => {
                throw new $(`Response type '${t}' is not supported`,$.ERR_NOT_SUPPORT,r)
            }
            )
        }
        )
    }
    )(new Response);
    const la = async e => {
        if (e == null)
            return 0;
        if (w.isBlob(e))
            return e.size;
        if (w.isSpecCompliantForm(e))
            return (await new Request(le.origin,{
                method: "POST",
                body: e
            }).arrayBuffer()).byteLength;
        if (w.isArrayBufferView(e) || w.isArrayBuffer(e))
            return e.byteLength;
        if (w.isURLSearchParams(e) && (e = e + ""),
        w.isString(e))
            return (await sa(e)).byteLength
    }
      , ua = async (e, t) => {
        const n = w.toFiniteNumber(e.getContentLength());
        return n ?? la(t)
    }
      , Cn = {
        http: As,
        xhr: ta,
        fetch: Jt && (async e => {
            let {url: t, method: n, data: r, signal: i, cancelToken: o, timeout: s, onDownloadProgress: a, onUploadProgress: c, responseType: u, headers: l, withCredentials: h="same-origin", fetchOptions: d} = Xr(e);
            u = u ? (u + "").toLowerCase() : "text";
            let m = na([i, o && o.toAbortSignal()], s), x;
            const k = m && m.unsubscribe && ( () => {
                m.unsubscribe()
            }
            );
            let _;
            try {
                if (c && aa && n !== "get" && n !== "head" && (_ = await ua(l, r)) !== 0) {
                    let B = new Request(t,{
                        method: "POST",
                        body: r,
                        duplex: "half"
                    }), N;
                    if (w.isFormData(r) && (N = B.headers.get("content-type")) && l.setContentType(N),
                    B.body) {
                        const [U,K] = Vr(_, Wt($r(c)));
                        r = Kr(B.body, Qr, U, K)
                    }
                }
                w.isString(h) || (h = h ? "include" : "omit");
                const S = "credentials"in Request.prototype;
                x = new Request(t,{
                    ...d,
                    signal: m,
                    method: n.toUpperCase(),
                    headers: l.normalize().toJSON(),
                    body: r,
                    duplex: "half",
                    credentials: S ? h : void 0
                });
                let F = await fetch(x, d);
                const P = Sn && (u === "stream" || u === "response");
                if (Sn && (a || P && k)) {
                    const B = {};
                    ["status", "statusText", "headers"].forEach(j => {
                        B[j] = F[j]
                    }
                    );
                    const N = w.toFiniteNumber(F.headers.get("content-length"))
                      , [U,K] = a && Vr(N, Wt($r(a), !0)) || [];
                    F = new Response(Kr(F.body, Qr, U, () => {
                        K && K(),
                        k && k()
                    }
                    ),B)
                }
                u = u || "text";
                let V = await Xt[w.findKey(Xt, u) || "text"](F, e);
                return !P && k && k(),
                await new Promise( (B, N) => {
                    Hr(B, N, {
                        data: V,
                        headers: ye.from(F.headers),
                        status: F.status,
                        statusText: F.statusText,
                        config: e,
                        request: x
                    })
                }
                )
            } catch (S) {
                throw k && k(),
                S && S.name === "TypeError" && /Load failed|fetch/i.test(S.message) ? Object.assign(new $("Network Error",$.ERR_NETWORK,e,x), {
                    cause: S.cause || S
                }) : $.from(S, S && S.code, e, x)
            }
        }
        )
    };
    w.forEach(Cn, (e, t) => {
        if (e) {
            try {
                Object.defineProperty(e, "name", {
                    value: t
                })
            } catch {}
            Object.defineProperty(e, "adapterName", {
                value: t
            })
        }
    }
    );
    const Zr = e => `- ${e}`
      , ca = e => w.isFunction(e) || e === null || e === !1
      , ei = {
        getAdapter: e => {
            e = w.isArray(e) ? e : [e];
            const {length: t} = e;
            let n, r;
            const i = {};
            for (let o = 0; o < t; o++) {
                n = e[o];
                let s;
                if (r = n,
                !ca(n) && (r = Cn[(s = String(n)).toLowerCase()],
                r === void 0))
                    throw new $(`Unknown adapter '${s}'`);
                if (r)
                    break;
                i[s || "#" + o] = r
            }
            if (!r) {
                const o = Object.entries(i).map( ([a,c]) => `adapter ${a} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build"));
                let s = t ? o.length > 1 ? `since :
` + o.map(Zr).join(`
`) : " " + Zr(o[0]) : "as no adapter specified";
                throw new $("There is no suitable adapter to dispatch the request " + s,"ERR_NOT_SUPPORT")
            }
            return r
        }
        ,
        adapters: Cn
    };
    function En(e) {
        if (e.cancelToken && e.cancelToken.throwIfRequested(),
        e.signal && e.signal.aborted)
            throw new ut(null,e)
    }
    function ti(e) {
        return En(e),
        e.headers = ye.from(e.headers),
        e.data = wn.call(e, e.transformRequest),
        ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1),
        ei.getAdapter(e.adapter || St.adapter)(e).then(function(r) {
            return En(e),
            r.data = wn.call(e, e.transformResponse, r),
            r.headers = ye.from(r.headers),
            r
        }, function(r) {
            return jr(r) || (En(e),
            r && r.response && (r.response.data = wn.call(e, e.transformResponse, r.response),
            r.response.headers = ye.from(r.response.headers))),
            Promise.reject(r)
        })
    }
    const ni = "1.10.0"
      , Kt = {};
    ["object", "boolean", "number", "function", "string", "symbol"].forEach( (e, t) => {
        Kt[e] = function(r) {
            return typeof r === e || "a" + (t < 1 ? "n " : " ") + e
        }
    }
    );
    const ri = {};
    Kt.transitional = function(t, n, r) {
        function i(o, s) {
            return "[Axios v" + ni + "] Transitional option '" + o + "'" + s + (r ? ". " + r : "")
        }
        return (o, s, a) => {
            if (t === !1)
                throw new $(i(s, " has been removed" + (n ? " in " + n : "")),$.ERR_DEPRECATED);
            return n && !ri[s] && (ri[s] = !0,
            console.warn(i(s, " has been deprecated since v" + n + " and will be removed in the near future"))),
            t ? t(o, s, a) : !0
        }
    }
    ,
    Kt.spelling = function(t) {
        return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`),
        !0)
    }
    ;
    function fa(e, t, n) {
        if (typeof e != "object")
            throw new $("options must be an object",$.ERR_BAD_OPTION_VALUE);
        const r = Object.keys(e);
        let i = r.length;
        for (; i-- > 0; ) {
            const o = r[i]
              , s = t[o];
            if (s) {
                const a = e[o]
                  , c = a === void 0 || s(a, o, e);
                if (c !== !0)
                    throw new $("option " + o + " must be " + c,$.ERR_BAD_OPTION_VALUE);
                continue
            }
            if (n !== !0)
                throw new $("Unknown option " + o,$.ERR_BAD_OPTION)
        }
    }
    const Gt = {
        assertOptions: fa,
        validators: Kt
    }
      , Le = Gt.validators;
    let nt = class {
        constructor(t) {
            this.defaults = t || {},
            this.interceptors = {
                request: new zr,
                response: new zr
            }
        }
        async request(t, n) {
            try {
                return await this._request(t, n)
            } catch (r) {
                if (r instanceof Error) {
                    let i = {};
                    Error.captureStackTrace ? Error.captureStackTrace(i) : i = new Error;
                    const o = i.stack ? i.stack.replace(/^.+\n/, "") : "";
                    try {
                        r.stack ? o && !String(r.stack).endsWith(o.replace(/^.+\n.+\n/, "")) && (r.stack += `
` + o) : r.stack = o
                    } catch {}
                }
                throw r
            }
        }
        _request(t, n) {
            typeof t == "string" ? (n = n || {},
            n.url = t) : n = t || {},
            n = tt(this.defaults, n);
            const {transitional: r, paramsSerializer: i, headers: o} = n;
            r !== void 0 && Gt.assertOptions(r, {
                silentJSONParsing: Le.transitional(Le.boolean),
                forcedJSONParsing: Le.transitional(Le.boolean),
                clarifyTimeoutError: Le.transitional(Le.boolean)
            }, !1),
            i != null && (w.isFunction(i) ? n.paramsSerializer = {
                serialize: i
            } : Gt.assertOptions(i, {
                encode: Le.function,
                serialize: Le.function
            }, !0)),
            n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0),
            Gt.assertOptions(n, {
                baseUrl: Le.spelling("baseURL"),
                withXsrfToken: Le.spelling("withXSRFToken")
            }, !0),
            n.method = (n.method || this.defaults.method || "get").toLowerCase();
            let s = o && w.merge(o.common, o[n.method]);
            o && w.forEach(["delete", "get", "head", "post", "put", "patch", "common"], x => {
                delete o[x]
            }
            ),
            n.headers = ye.concat(s, o);
            const a = [];
            let c = !0;
            this.interceptors.request.forEach(function(k) {
                typeof k.runWhen == "function" && k.runWhen(n) === !1 || (c = c && k.synchronous,
                a.unshift(k.fulfilled, k.rejected))
            });
            const u = [];
            this.interceptors.response.forEach(function(k) {
                u.push(k.fulfilled, k.rejected)
            });
            let l, h = 0, d;
            if (!c) {
                const x = [ti.bind(this), void 0];
                for (x.unshift.apply(x, a),
                x.push.apply(x, u),
                d = x.length,
                l = Promise.resolve(n); h < d; )
                    l = l.then(x[h++], x[h++]);
                return l
            }
            d = a.length;
            let m = n;
            for (h = 0; h < d; ) {
                const x = a[h++]
                  , k = a[h++];
                try {
                    m = x(m)
                } catch (_) {
                    k.call(this, _);
                    break
                }
            }
            try {
                l = ti.call(this, m)
            } catch (x) {
                return Promise.reject(x)
            }
            for (h = 0,
            d = u.length; h < d; )
                l = l.then(u[h++], u[h++]);
            return l
        }
        getUri(t) {
            t = tt(this.defaults, t);
            const n = Wr(t.baseURL, t.url, t.allowAbsoluteUrls);
            return Dr(n, t.params, t.paramsSerializer)
        }
    }
    ;
    w.forEach(["delete", "get", "head", "options"], function(t) {
        nt.prototype[t] = function(n, r) {
            return this.request(tt(r || {}, {
                method: t,
                url: n,
                data: (r || {}).data
            }))
        }
    }),
    w.forEach(["post", "put", "patch"], function(t) {
        function n(r) {
            return function(o, s, a) {
                return this.request(tt(a || {}, {
                    method: t,
                    headers: r ? {
                        "Content-Type": "multipart/form-data"
                    } : {},
                    url: o,
                    data: s
                }))
            }
        }
        nt.prototype[t] = n(),
        nt.prototype[t + "Form"] = n(!0)
    });
    let pa = class Ho {
        constructor(t) {
            if (typeof t != "function")
                throw new TypeError("executor must be a function.");
            let n;
            this.promise = new Promise(function(o) {
                n = o
            }
            );
            const r = this;
            this.promise.then(i => {
                if (!r._listeners)
                    return;
                let o = r._listeners.length;
                for (; o-- > 0; )
                    r._listeners[o](i);
                r._listeners = null
            }
            ),
            this.promise.then = i => {
                let o;
                const s = new Promise(a => {
                    r.subscribe(a),
                    o = a
                }
                ).then(i);
                return s.cancel = function() {
                    r.unsubscribe(o)
                }
                ,
                s
            }
            ,
            t(function(o, s, a) {
                r.reason || (r.reason = new ut(o,s,a),
                n(r.reason))
            })
        }
        throwIfRequested() {
            if (this.reason)
                throw this.reason
        }
        subscribe(t) {
            if (this.reason) {
                t(this.reason);
                return
            }
            this._listeners ? this._listeners.push(t) : this._listeners = [t]
        }
        unsubscribe(t) {
            if (!this._listeners)
                return;
            const n = this._listeners.indexOf(t);
            n !== -1 && this._listeners.splice(n, 1)
        }
        toAbortSignal() {
            const t = new AbortController
              , n = r => {
                t.abort(r)
            }
            ;
            return this.subscribe(n),
            t.signal.unsubscribe = () => this.unsubscribe(n),
            t.signal
        }
        static source() {
            let t;
            return {
                token: new Ho(function(i) {
                    t = i
                }
                ),
                cancel: t
            }
        }
    }
    ;
    function ha(e) {
        return function(n) {
            return e.apply(null, n)
        }
    }
    function da(e) {
        return w.isObject(e) && e.isAxiosError === !0
    }
    const _n = {
        Continue: 100,
        SwitchingProtocols: 101,
        Processing: 102,
        EarlyHints: 103,
        Ok: 200,
        Created: 201,
        Accepted: 202,
        NonAuthoritativeInformation: 203,
        NoContent: 204,
        ResetContent: 205,
        PartialContent: 206,
        MultiStatus: 207,
        AlreadyReported: 208,
        ImUsed: 226,
        MultipleChoices: 300,
        MovedPermanently: 301,
        Found: 302,
        SeeOther: 303,
        NotModified: 304,
        UseProxy: 305,
        Unused: 306,
        TemporaryRedirect: 307,
        PermanentRedirect: 308,
        BadRequest: 400,
        Unauthorized: 401,
        PaymentRequired: 402,
        Forbidden: 403,
        NotFound: 404,
        MethodNotAllowed: 405,
        NotAcceptable: 406,
        ProxyAuthenticationRequired: 407,
        RequestTimeout: 408,
        Conflict: 409,
        Gone: 410,
        LengthRequired: 411,
        PreconditionFailed: 412,
        PayloadTooLarge: 413,
        UriTooLong: 414,
        UnsupportedMediaType: 415,
        RangeNotSatisfiable: 416,
        ExpectationFailed: 417,
        ImATeapot: 418,
        MisdirectedRequest: 421,
        UnprocessableEntity: 422,
        Locked: 423,
        FailedDependency: 424,
        TooEarly: 425,
        UpgradeRequired: 426,
        PreconditionRequired: 428,
        TooManyRequests: 429,
        RequestHeaderFieldsTooLarge: 431,
        UnavailableForLegalReasons: 451,
        InternalServerError: 500,
        NotImplemented: 501,
        BadGateway: 502,
        ServiceUnavailable: 503,
        GatewayTimeout: 504,
        HttpVersionNotSupported: 505,
        VariantAlsoNegotiates: 506,
        InsufficientStorage: 507,
        LoopDetected: 508,
        NotExtended: 510,
        NetworkAuthenticationRequired: 511
    };
    Object.entries(_n).forEach( ([e,t]) => {
        _n[t] = e
    }
    );
    function ii(e) {
        const t = new nt(e)
          , n = Sr(nt.prototype.request, t);
        return w.extend(n, nt.prototype, t, {
            allOwnKeys: !0
        }),
        w.extend(n, t, null, {
            allOwnKeys: !0
        }),
        n.create = function(i) {
            return ii(tt(e, i))
        }
        ,
        n
    }
    const ie = ii(St);
    ie.Axios = nt,
    ie.CanceledError = ut,
    ie.CancelToken = pa,
    ie.isCancel = jr,
    ie.VERSION = ni,
    ie.toFormData = Vt,
    ie.AxiosError = $,
    ie.Cancel = ie.CanceledError,
    ie.all = function(t) {
        return Promise.all(t)
    }
    ,
    ie.spread = ha,
    ie.isAxiosError = da,
    ie.mergeConfig = tt,
    ie.AxiosHeaders = ye,
    ie.formToJSON = e => Ur(w.isHTMLForm(e) ? new FormData(e) : e),
    ie.getAdapter = ei.getAdapter,
    ie.HttpStatusCode = _n,
    ie.default = ie;
    const {Axios: lp, AxiosError: up, CanceledError: cp, isCancel: fp, CancelToken: pp, VERSION: hp, all: dp, Cancel: mp, isAxiosError: gp, spread: yp, toFormData: bp, AxiosHeaders: xp, HttpStatusCode: kp, formToJSON: wp, getAdapter: Sp, mergeConfig: Cp} = ie;
    class ma extends Error {
        constructor(n, r, i, o, s) {
            super(n);
            kr(this, "name", "Assertion");
            kr(this, "code", "ERR_ASSERTION");
            Error.captureStackTrace && Error.captureStackTrace(this, this.constructor),
            this.actual = r,
            this.expected = i,
            this.generated = s,
            this.operator = o
        }
    }
    function b(e, t) {
        oi(!!e, !1, !0, "ok", "Expected value to be truthy", t)
    }
    function Tn(e) {
        oi(!1, !1, !0, "ok", "Unreachable", e)
    }
    function oi(e, t, n, r, i, o) {
        if (!e)
            throw o instanceof Error ? o : new ma(o || i,t,n,r,!o)
    }
    function ga(e, t) {
        const n = {};
        return (e[e.length - 1] === "" ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")).trim()
    }
    const ya = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u
      , ba = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u
      , xa = {};
    function si(e, t) {
        return (xa.jsx ? ba : ya).test(e)
    }
    const ka = /[ \t\n\f\r]/g;
    function wa(e) {
        return typeof e == "object" ? e.type === "text" ? ai(e.value) : !1 : ai(e)
    }
    function ai(e) {
        return e.replace(ka, "") === ""
    }
    class Et {
        constructor(t, n, r) {
            this.normal = n,
            this.property = t,
            r && (this.space = r)
        }
    }
    Et.prototype.normal = {},
    Et.prototype.property = {},
    Et.prototype.space = void 0;
    function li(e, t) {
        const n = {}
          , r = {};
        for (const i of e)
            Object.assign(n, i.property),
            Object.assign(r, i.normal);
        return new Et(n,r,t)
    }
    function Nn(e) {
        return e.toLowerCase()
    }
    class be {
        constructor(t, n) {
            this.attribute = n,
            this.property = t
        }
    }
    be.prototype.attribute = "",
    be.prototype.booleanish = !1,
    be.prototype.boolean = !1,
    be.prototype.commaOrSpaceSeparated = !1,
    be.prototype.commaSeparated = !1,
    be.prototype.defined = !1,
    be.prototype.mustUseProperty = !1,
    be.prototype.number = !1,
    be.prototype.overloadedBoolean = !1,
    be.prototype.property = "",
    be.prototype.spaceSeparated = !1,
    be.prototype.space = void 0;
    let Sa = 0;
    const W = rt()
      , se = rt()
      , vn = rt()
      , I = rt()
      , Z = rt()
      , ct = rt()
      , _e = rt();
    function rt() {
        return 2 ** ++Sa
    }
    const In = Object.freeze(Object.defineProperty({
        __proto__: null,
        boolean: W,
        booleanish: se,
        commaOrSpaceSeparated: _e,
        commaSeparated: ct,
        number: I,
        overloadedBoolean: vn,
        spaceSeparated: Z
    }, Symbol.toStringTag, {
        value: "Module"
    }))
      , An = Object.keys(In);
    class Pn extends be {
        constructor(t, n, r, i) {
            let o = -1;
            if (super(t, n),
            ui(this, "space", i),
            typeof r == "number")
                for (; ++o < An.length; ) {
                    const s = An[o];
                    ui(this, An[o], (r & In[s]) === In[s])
                }
        }
    }
    Pn.prototype.defined = !0;
    function ui(e, t, n) {
        n && (e[t] = n)
    }
    function ft(e) {
        const t = {}
          , n = {};
        for (const [r,i] of Object.entries(e.properties)) {
            const o = new Pn(r,e.transform(e.attributes || {}, r),i,e.space);
            e.mustUseProperty && e.mustUseProperty.includes(r) && (o.mustUseProperty = !0),
            t[r] = o,
            n[Nn(r)] = r,
            n[Nn(o.attribute)] = r
        }
        return new Et(t,n,e.space)
    }
    const ci = ft({
        properties: {
            ariaActiveDescendant: null,
            ariaAtomic: se,
            ariaAutoComplete: null,
            ariaBusy: se,
            ariaChecked: se,
            ariaColCount: I,
            ariaColIndex: I,
            ariaColSpan: I,
            ariaControls: Z,
            ariaCurrent: null,
            ariaDescribedBy: Z,
            ariaDetails: null,
            ariaDisabled: se,
            ariaDropEffect: Z,
            ariaErrorMessage: null,
            ariaExpanded: se,
            ariaFlowTo: Z,
            ariaGrabbed: se,
            ariaHasPopup: null,
            ariaHidden: se,
            ariaInvalid: null,
            ariaKeyShortcuts: null,
            ariaLabel: null,
            ariaLabelledBy: Z,
            ariaLevel: I,
            ariaLive: null,
            ariaModal: se,
            ariaMultiLine: se,
            ariaMultiSelectable: se,
            ariaOrientation: null,
            ariaOwns: Z,
            ariaPlaceholder: null,
            ariaPosInSet: I,
            ariaPressed: se,
            ariaReadOnly: se,
            ariaRelevant: null,
            ariaRequired: se,
            ariaRoleDescription: Z,
            ariaRowCount: I,
            ariaRowIndex: I,
            ariaRowSpan: I,
            ariaSelected: se,
            ariaSetSize: I,
            ariaSort: null,
            ariaValueMax: I,
            ariaValueMin: I,
            ariaValueNow: I,
            ariaValueText: null,
            role: null
        },
        transform(e, t) {
            return t === "role" ? t : "aria-" + t.slice(4).toLowerCase()
        }
    });
    function fi(e, t) {
        return t in e ? e[t] : t
    }
    function pi(e, t) {
        return fi(e, t.toLowerCase())
    }
    const Ca = ft({
        attributes: {
            acceptcharset: "accept-charset",
            classname: "class",
            htmlfor: "for",
            httpequiv: "http-equiv"
        },
        mustUseProperty: ["checked", "multiple", "muted", "selected"],
        properties: {
            abbr: null,
            accept: ct,
            acceptCharset: Z,
            accessKey: Z,
            action: null,
            allow: null,
            allowFullScreen: W,
            allowPaymentRequest: W,
            allowUserMedia: W,
            alt: null,
            as: null,
            async: W,
            autoCapitalize: null,
            autoComplete: Z,
            autoFocus: W,
            autoPlay: W,
            blocking: Z,
            capture: null,
            charSet: null,
            checked: W,
            cite: null,
            className: Z,
            cols: I,
            colSpan: null,
            content: null,
            contentEditable: se,
            controls: W,
            controlsList: Z,
            coords: I | ct,
            crossOrigin: null,
            data: null,
            dateTime: null,
            decoding: null,
            default: W,
            defer: W,
            dir: null,
            dirName: null,
            disabled: W,
            download: vn,
            draggable: se,
            encType: null,
            enterKeyHint: null,
            fetchPriority: null,
            form: null,
            formAction: null,
            formEncType: null,
            formMethod: null,
            formNoValidate: W,
            formTarget: null,
            headers: Z,
            height: I,
            hidden: vn,
            high: I,
            href: null,
            hrefLang: null,
            htmlFor: Z,
            httpEquiv: Z,
            id: null,
            imageSizes: null,
            imageSrcSet: null,
            inert: W,
            inputMode: null,
            integrity: null,
            is: null,
            isMap: W,
            itemId: null,
            itemProp: Z,
            itemRef: Z,
            itemScope: W,
            itemType: Z,
            kind: null,
            label: null,
            lang: null,
            language: null,
            list: null,
            loading: null,
            loop: W,
            low: I,
            manifest: null,
            max: null,
            maxLength: I,
            media: null,
            method: null,
            min: null,
            minLength: I,
            multiple: W,
            muted: W,
            name: null,
            nonce: null,
            noModule: W,
            noValidate: W,
            onAbort: null,
            onAfterPrint: null,
            onAuxClick: null,
            onBeforeMatch: null,
            onBeforePrint: null,
            onBeforeToggle: null,
            onBeforeUnload: null,
            onBlur: null,
            onCancel: null,
            onCanPlay: null,
            onCanPlayThrough: null,
            onChange: null,
            onClick: null,
            onClose: null,
            onContextLost: null,
            onContextMenu: null,
            onContextRestored: null,
            onCopy: null,
            onCueChange: null,
            onCut: null,
            onDblClick: null,
            onDrag: null,
            onDragEnd: null,
            onDragEnter: null,
            onDragExit: null,
            onDragLeave: null,
            onDragOver: null,
            onDragStart: null,
            onDrop: null,
            onDurationChange: null,
            onEmptied: null,
            onEnded: null,
            onError: null,
            onFocus: null,
            onFormData: null,
            onHashChange: null,
            onInput: null,
            onInvalid: null,
            onKeyDown: null,
            onKeyPress: null,
            onKeyUp: null,
            onLanguageChange: null,
            onLoad: null,
            onLoadedData: null,
            onLoadedMetadata: null,
            onLoadEnd: null,
            onLoadStart: null,
            onMessage: null,
            onMessageError: null,
            onMouseDown: null,
            onMouseEnter: null,
            onMouseLeave: null,
            onMouseMove: null,
            onMouseOut: null,
            onMouseOver: null,
            onMouseUp: null,
            onOffline: null,
            onOnline: null,
            onPageHide: null,
            onPageShow: null,
            onPaste: null,
            onPause: null,
            onPlay: null,
            onPlaying: null,
            onPopState: null,
            onProgress: null,
            onRateChange: null,
            onRejectionHandled: null,
            onReset: null,
            onResize: null,
            onScroll: null,
            onScrollEnd: null,
            onSecurityPolicyViolation: null,
            onSeeked: null,
            onSeeking: null,
            onSelect: null,
            onSlotChange: null,
            onStalled: null,
            onStorage: null,
            onSubmit: null,
            onSuspend: null,
            onTimeUpdate: null,
            onToggle: null,
            onUnhandledRejection: null,
            onUnload: null,
            onVolumeChange: null,
            onWaiting: null,
            onWheel: null,
            open: W,
            optimum: I,
            pattern: null,
            ping: Z,
            placeholder: null,
            playsInline: W,
            popover: null,
            popoverTarget: null,
            popoverTargetAction: null,
            poster: null,
            preload: null,
            readOnly: W,
            referrerPolicy: null,
            rel: Z,
            required: W,
            reversed: W,
            rows: I,
            rowSpan: I,
            sandbox: Z,
            scope: null,
            scoped: W,
            seamless: W,
            selected: W,
            shadowRootClonable: W,
            shadowRootDelegatesFocus: W,
            shadowRootMode: null,
            shape: null,
            size: I,
            sizes: null,
            slot: null,
            span: I,
            spellCheck: se,
            src: null,
            srcDoc: null,
            srcLang: null,
            srcSet: null,
            start: I,
            step: null,
            style: null,
            tabIndex: I,
            target: null,
            title: null,
            translate: null,
            type: null,
            typeMustMatch: W,
            useMap: null,
            value: se,
            width: I,
            wrap: null,
            writingSuggestions: null,
            align: null,
            aLink: null,
            archive: Z,
            axis: null,
            background: null,
            bgColor: null,
            border: I,
            borderColor: null,
            bottomMargin: I,
            cellPadding: null,
            cellSpacing: null,
            char: null,
            charOff: null,
            classId: null,
            clear: null,
            code: null,
            codeBase: null,
            codeType: null,
            color: null,
            compact: W,
            declare: W,
            event: null,
            face: null,
            frame: null,
            frameBorder: null,
            hSpace: I,
            leftMargin: I,
            link: null,
            longDesc: null,
            lowSrc: null,
            marginHeight: I,
            marginWidth: I,
            noResize: W,
            noHref: W,
            noShade: W,
            noWrap: W,
            object: null,
            profile: null,
            prompt: null,
            rev: null,
            rightMargin: I,
            rules: null,
            scheme: null,
            scrolling: se,
            standby: null,
            summary: null,
            text: null,
            topMargin: I,
            valueType: null,
            version: null,
            vAlign: null,
            vLink: null,
            vSpace: I,
            allowTransparency: null,
            autoCorrect: null,
            autoSave: null,
            disablePictureInPicture: W,
            disableRemotePlayback: W,
            prefix: null,
            property: null,
            results: I,
            security: null,
            unselectable: null
        },
        space: "html",
        transform: pi
    })
      , Ea = ft({
        attributes: {
            accentHeight: "accent-height",
            alignmentBaseline: "alignment-baseline",
            arabicForm: "arabic-form",
            baselineShift: "baseline-shift",
            capHeight: "cap-height",
            className: "class",
            clipPath: "clip-path",
            clipRule: "clip-rule",
            colorInterpolation: "color-interpolation",
            colorInterpolationFilters: "color-interpolation-filters",
            colorProfile: "color-profile",
            colorRendering: "color-rendering",
            crossOrigin: "crossorigin",
            dataType: "datatype",
            dominantBaseline: "dominant-baseline",
            enableBackground: "enable-background",
            fillOpacity: "fill-opacity",
            fillRule: "fill-rule",
            floodColor: "flood-color",
            floodOpacity: "flood-opacity",
            fontFamily: "font-family",
            fontSize: "font-size",
            fontSizeAdjust: "font-size-adjust",
            fontStretch: "font-stretch",
            fontStyle: "font-style",
            fontVariant: "font-variant",
            fontWeight: "font-weight",
            glyphName: "glyph-name",
            glyphOrientationHorizontal: "glyph-orientation-horizontal",
            glyphOrientationVertical: "glyph-orientation-vertical",
            hrefLang: "hreflang",
            horizAdvX: "horiz-adv-x",
            horizOriginX: "horiz-origin-x",
            horizOriginY: "horiz-origin-y",
            imageRendering: "image-rendering",
            letterSpacing: "letter-spacing",
            lightingColor: "lighting-color",
            markerEnd: "marker-end",
            markerMid: "marker-mid",
            markerStart: "marker-start",
            navDown: "nav-down",
            navDownLeft: "nav-down-left",
            navDownRight: "nav-down-right",
            navLeft: "nav-left",
            navNext: "nav-next",
            navPrev: "nav-prev",
            navRight: "nav-right",
            navUp: "nav-up",
            navUpLeft: "nav-up-left",
            navUpRight: "nav-up-right",
            onAbort: "onabort",
            onActivate: "onactivate",
            onAfterPrint: "onafterprint",
            onBeforePrint: "onbeforeprint",
            onBegin: "onbegin",
            onCancel: "oncancel",
            onCanPlay: "oncanplay",
            onCanPlayThrough: "oncanplaythrough",
            onChange: "onchange",
            onClick: "onclick",
            onClose: "onclose",
            onCopy: "oncopy",
            onCueChange: "oncuechange",
            onCut: "oncut",
            onDblClick: "ondblclick",
            onDrag: "ondrag",
            onDragEnd: "ondragend",
            onDragEnter: "ondragenter",
            onDragExit: "ondragexit",
            onDragLeave: "ondragleave",
            onDragOver: "ondragover",
            onDragStart: "ondragstart",
            onDrop: "ondrop",
            onDurationChange: "ondurationchange",
            onEmptied: "onemptied",
            onEnd: "onend",
            onEnded: "onended",
            onError: "onerror",
            onFocus: "onfocus",
            onFocusIn: "onfocusin",
            onFocusOut: "onfocusout",
            onHashChange: "onhashchange",
            onInput: "oninput",
            onInvalid: "oninvalid",
            onKeyDown: "onkeydown",
            onKeyPress: "onkeypress",
            onKeyUp: "onkeyup",
            onLoad: "onload",
            onLoadedData: "onloadeddata",
            onLoadedMetadata: "onloadedmetadata",
            onLoadStart: "onloadstart",
            onMessage: "onmessage",
            onMouseDown: "onmousedown",
            onMouseEnter: "onmouseenter",
            onMouseLeave: "onmouseleave",
            onMouseMove: "onmousemove",
            onMouseOut: "onmouseout",
            onMouseOver: "onmouseover",
            onMouseUp: "onmouseup",
            onMouseWheel: "onmousewheel",
            onOffline: "onoffline",
            onOnline: "ononline",
            onPageHide: "onpagehide",
            onPageShow: "onpageshow",
            onPaste: "onpaste",
            onPause: "onpause",
            onPlay: "onplay",
            onPlaying: "onplaying",
            onPopState: "onpopstate",
            onProgress: "onprogress",
            onRateChange: "onratechange",
            onRepeat: "onrepeat",
            onReset: "onreset",
            onResize: "onresize",
            onScroll: "onscroll",
            onSeeked: "onseeked",
            onSeeking: "onseeking",
            onSelect: "onselect",
            onShow: "onshow",
            onStalled: "onstalled",
            onStorage: "onstorage",
            onSubmit: "onsubmit",
            onSuspend: "onsuspend",
            onTimeUpdate: "ontimeupdate",
            onToggle: "ontoggle",
            onUnload: "onunload",
            onVolumeChange: "onvolumechange",
            onWaiting: "onwaiting",
            onZoom: "onzoom",
            overlinePosition: "overline-position",
            overlineThickness: "overline-thickness",
            paintOrder: "paint-order",
            panose1: "panose-1",
            pointerEvents: "pointer-events",
            referrerPolicy: "referrerpolicy",
            renderingIntent: "rendering-intent",
            shapeRendering: "shape-rendering",
            stopColor: "stop-color",
            stopOpacity: "stop-opacity",
            strikethroughPosition: "strikethrough-position",
            strikethroughThickness: "strikethrough-thickness",
            strokeDashArray: "stroke-dasharray",
            strokeDashOffset: "stroke-dashoffset",
            strokeLineCap: "stroke-linecap",
            strokeLineJoin: "stroke-linejoin",
            strokeMiterLimit: "stroke-miterlimit",
            strokeOpacity: "stroke-opacity",
            strokeWidth: "stroke-width",
            tabIndex: "tabindex",
            textAnchor: "text-anchor",
            textDecoration: "text-decoration",
            textRendering: "text-rendering",
            transformOrigin: "transform-origin",
            typeOf: "typeof",
            underlinePosition: "underline-position",
            underlineThickness: "underline-thickness",
            unicodeBidi: "unicode-bidi",
            unicodeRange: "unicode-range",
            unitsPerEm: "units-per-em",
            vAlphabetic: "v-alphabetic",
            vHanging: "v-hanging",
            vIdeographic: "v-ideographic",
            vMathematical: "v-mathematical",
            vectorEffect: "vector-effect",
            vertAdvY: "vert-adv-y",
            vertOriginX: "vert-origin-x",
            vertOriginY: "vert-origin-y",
            wordSpacing: "word-spacing",
            writingMode: "writing-mode",
            xHeight: "x-height",
            playbackOrder: "playbackorder",
            timelineBegin: "timelinebegin"
        },
        properties: {
            about: _e,
            accentHeight: I,
            accumulate: null,
            additive: null,
            alignmentBaseline: null,
            alphabetic: I,
            amplitude: I,
            arabicForm: null,
            ascent: I,
            attributeName: null,
            attributeType: null,
            azimuth: I,
            bandwidth: null,
            baselineShift: null,
            baseFrequency: null,
            baseProfile: null,
            bbox: null,
            begin: null,
            bias: I,
            by: null,
            calcMode: null,
            capHeight: I,
            className: Z,
            clip: null,
            clipPath: null,
            clipPathUnits: null,
            clipRule: null,
            color: null,
            colorInterpolation: null,
            colorInterpolationFilters: null,
            colorProfile: null,
            colorRendering: null,
            content: null,
            contentScriptType: null,
            contentStyleType: null,
            crossOrigin: null,
            cursor: null,
            cx: null,
            cy: null,
            d: null,
            dataType: null,
            defaultAction: null,
            descent: I,
            diffuseConstant: I,
            direction: null,
            display: null,
            dur: null,
            divisor: I,
            dominantBaseline: null,
            download: W,
            dx: null,
            dy: null,
            edgeMode: null,
            editable: null,
            elevation: I,
            enableBackground: null,
            end: null,
            event: null,
            exponent: I,
            externalResourcesRequired: null,
            fill: null,
            fillOpacity: I,
            fillRule: null,
            filter: null,
            filterRes: null,
            filterUnits: null,
            floodColor: null,
            floodOpacity: null,
            focusable: null,
            focusHighlight: null,
            fontFamily: null,
            fontSize: null,
            fontSizeAdjust: null,
            fontStretch: null,
            fontStyle: null,
            fontVariant: null,
            fontWeight: null,
            format: null,
            fr: null,
            from: null,
            fx: null,
            fy: null,
            g1: ct,
            g2: ct,
            glyphName: ct,
            glyphOrientationHorizontal: null,
            glyphOrientationVertical: null,
            glyphRef: null,
            gradientTransform: null,
            gradientUnits: null,
            handler: null,
            hanging: I,
            hatchContentUnits: null,
            hatchUnits: null,
            height: null,
            href: null,
            hrefLang: null,
            horizAdvX: I,
            horizOriginX: I,
            horizOriginY: I,
            id: null,
            ideographic: I,
            imageRendering: null,
            initialVisibility: null,
            in: null,
            in2: null,
            intercept: I,
            k: I,
            k1: I,
            k2: I,
            k3: I,
            k4: I,
            kernelMatrix: _e,
            kernelUnitLength: null,
            keyPoints: null,
            keySplines: null,
            keyTimes: null,
            kerning: null,
            lang: null,
            lengthAdjust: null,
            letterSpacing: null,
            lightingColor: null,
            limitingConeAngle: I,
            local: null,
            markerEnd: null,
            markerMid: null,
            markerStart: null,
            markerHeight: null,
            markerUnits: null,
            markerWidth: null,
            mask: null,
            maskContentUnits: null,
            maskUnits: null,
            mathematical: null,
            max: null,
            media: null,
            mediaCharacterEncoding: null,
            mediaContentEncodings: null,
            mediaSize: I,
            mediaTime: null,
            method: null,
            min: null,
            mode: null,
            name: null,
            navDown: null,
            navDownLeft: null,
            navDownRight: null,
            navLeft: null,
            navNext: null,
            navPrev: null,
            navRight: null,
            navUp: null,
            navUpLeft: null,
            navUpRight: null,
            numOctaves: null,
            observer: null,
            offset: null,
            onAbort: null,
            onActivate: null,
            onAfterPrint: null,
            onBeforePrint: null,
            onBegin: null,
            onCancel: null,
            onCanPlay: null,
            onCanPlayThrough: null,
            onChange: null,
            onClick: null,
            onClose: null,
            onCopy: null,
            onCueChange: null,
            onCut: null,
            onDblClick: null,
            onDrag: null,
            onDragEnd: null,
            onDragEnter: null,
            onDragExit: null,
            onDragLeave: null,
            onDragOver: null,
            onDragStart: null,
            onDrop: null,
            onDurationChange: null,
            onEmptied: null,
            onEnd: null,
            onEnded: null,
            onError: null,
            onFocus: null,
            onFocusIn: null,
            onFocusOut: null,
            onHashChange: null,
            onInput: null,
            onInvalid: null,
            onKeyDown: null,
            onKeyPress: null,
            onKeyUp: null,
            onLoad: null,
            onLoadedData: null,
            onLoadedMetadata: null,
            onLoadStart: null,
            onMessage: null,
            onMouseDown: null,
            onMouseEnter: null,
            onMouseLeave: null,
            onMouseMove: null,
            onMouseOut: null,
            onMouseOver: null,
            onMouseUp: null,
            onMouseWheel: null,
            onOffline: null,
            onOnline: null,
            onPageHide: null,
            onPageShow: null,
            onPaste: null,
            onPause: null,
            onPlay: null,
            onPlaying: null,
            onPopState: null,
            onProgress: null,
            onRateChange: null,
            onRepeat: null,
            onReset: null,
            onResize: null,
            onScroll: null,
            onSeeked: null,
            onSeeking: null,
            onSelect: null,
            onShow: null,
            onStalled: null,
            onStorage: null,
            onSubmit: null,
            onSuspend: null,
            onTimeUpdate: null,
            onToggle: null,
            onUnload: null,
            onVolumeChange: null,
            onWaiting: null,
            onZoom: null,
            opacity: null,
            operator: null,
            order: null,
            orient: null,
            orientation: null,
            origin: null,
            overflow: null,
            overlay: null,
            overlinePosition: I,
            overlineThickness: I,
            paintOrder: null,
            panose1: null,
            path: null,
            pathLength: I,
            patternContentUnits: null,
            patternTransform: null,
            patternUnits: null,
            phase: null,
            ping: Z,
            pitch: null,
            playbackOrder: null,
            pointerEvents: null,
            points: null,
            pointsAtX: I,
            pointsAtY: I,
            pointsAtZ: I,
            preserveAlpha: null,
            preserveAspectRatio: null,
            primitiveUnits: null,
            propagate: null,
            property: _e,
            r: null,
            radius: null,
            referrerPolicy: null,
            refX: null,
            refY: null,
            rel: _e,
            rev: _e,
            renderingIntent: null,
            repeatCount: null,
            repeatDur: null,
            requiredExtensions: _e,
            requiredFeatures: _e,
            requiredFonts: _e,
            requiredFormats: _e,
            resource: null,
            restart: null,
            result: null,
            rotate: null,
            rx: null,
            ry: null,
            scale: null,
            seed: null,
            shapeRendering: null,
            side: null,
            slope: null,
            snapshotTime: null,
            specularConstant: I,
            specularExponent: I,
            spreadMethod: null,
            spacing: null,
            startOffset: null,
            stdDeviation: null,
            stemh: null,
            stemv: null,
            stitchTiles: null,
            stopColor: null,
            stopOpacity: null,
            strikethroughPosition: I,
            strikethroughThickness: I,
            string: null,
            stroke: null,
            strokeDashArray: _e,
            strokeDashOffset: null,
            strokeLineCap: null,
            strokeLineJoin: null,
            strokeMiterLimit: I,
            strokeOpacity: I,
            strokeWidth: null,
            style: null,
            surfaceScale: I,
            syncBehavior: null,
            syncBehaviorDefault: null,
            syncMaster: null,
            syncTolerance: null,
            syncToleranceDefault: null,
            systemLanguage: _e,
            tabIndex: I,
            tableValues: null,
            target: null,
            targetX: I,
            targetY: I,
            textAnchor: null,
            textDecoration: null,
            textRendering: null,
            textLength: null,
            timelineBegin: null,
            title: null,
            transformBehavior: null,
            type: null,
            typeOf: _e,
            to: null,
            transform: null,
            transformOrigin: null,
            u1: null,
            u2: null,
            underlinePosition: I,
            underlineThickness: I,
            unicode: null,
            unicodeBidi: null,
            unicodeRange: null,
            unitsPerEm: I,
            values: null,
            vAlphabetic: I,
            vMathematical: I,
            vectorEffect: null,
            vHanging: I,
            vIdeographic: I,
            version: null,
            vertAdvY: I,
            vertOriginX: I,
            vertOriginY: I,
            viewBox: null,
            viewTarget: null,
            visibility: null,
            width: null,
            widths: null,
            wordSpacing: null,
            writingMode: null,
            x: null,
            x1: null,
            x2: null,
            xChannelSelector: null,
            xHeight: I,
            y: null,
            y1: null,
            y2: null,
            yChannelSelector: null,
            z: null,
            zoomAndPan: null
        },
        space: "svg",
        transform: fi
    })
      , hi = ft({
        properties: {
            xLinkActuate: null,
            xLinkArcRole: null,
            xLinkHref: null,
            xLinkRole: null,
            xLinkShow: null,
            xLinkTitle: null,
            xLinkType: null
        },
        space: "xlink",
        transform(e, t) {
            return "xlink:" + t.slice(5).toLowerCase()
        }
    })
      , di = ft({
        attributes: {
            xmlnsxlink: "xmlns:xlink"
        },
        properties: {
            xmlnsXLink: null,
            xmlns: null
        },
        space: "xmlns",
        transform: pi
    })
      , mi = ft({
        properties: {
            xmlBase: null,
            xmlLang: null,
            xmlSpace: null
        },
        space: "xml",
        transform(e, t) {
            return "xml:" + t.slice(3).toLowerCase()
        }
    })
      , _a = {
        classId: "classID",
        dataType: "datatype",
        itemId: "itemID",
        strokeDashArray: "strokeDasharray",
        strokeDashOffset: "strokeDashoffset",
        strokeLineCap: "strokeLinecap",
        strokeLineJoin: "strokeLinejoin",
        strokeMiterLimit: "strokeMiterlimit",
        typeOf: "typeof",
        xLinkActuate: "xlinkActuate",
        xLinkArcRole: "xlinkArcrole",
        xLinkHref: "xlinkHref",
        xLinkRole: "xlinkRole",
        xLinkShow: "xlinkShow",
        xLinkTitle: "xlinkTitle",
        xLinkType: "xlinkType",
        xmlnsXLink: "xmlnsXlink"
    }
      , Ta = /[A-Z]/g
      , gi = /-[a-z]/g
      , Na = /^data[-\w.:]+$/i;
    function va(e, t) {
        const n = Nn(t);
        let r = t
          , i = be;
        if (n in e.normal)
            return e.property[e.normal[n]];
        if (n.length > 4 && n.slice(0, 4) === "data" && Na.test(t)) {
            if (t.charAt(4) === "-") {
                const o = t.slice(5).replace(gi, Aa);
                r = "data" + o.charAt(0).toUpperCase() + o.slice(1)
            } else {
                const o = t.slice(4);
                if (!gi.test(o)) {
                    let s = o.replace(Ta, Ia);
                    s.charAt(0) !== "-" && (s = "-" + s),
                    t = "data" + s
                }
            }
            i = Pn
        }
        return new i(r,t)
    }
    function Ia(e) {
        return "-" + e.toLowerCase()
    }
    function Aa(e) {
        return e.charAt(1).toUpperCase()
    }
    const Pa = li([ci, Ca, hi, di, mi], "html")
      , Fn = li([ci, Ea, hi, di, mi], "svg");
    function Fa(e) {
        return e.join(" ").trim()
    }
    var pt = {}, On, yi;
    function Oa() {
        if (yi)
            return On;
        yi = 1;
        var e = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g
          , t = /\n/g
          , n = /^\s*/
          , r = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/
          , i = /^:\s*/
          , o = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/
          , s = /^[;\s]*/
          , a = /^\s+|\s+$/g
          , c = `
`
          , u = "/"
          , l = "*"
          , h = ""
          , d = "comment"
          , m = "declaration";
        On = function(k, _) {
            if (typeof k != "string")
                throw new TypeError("First argument must be a string");
            if (!k)
                return [];
            _ = _ || {};
            var S = 1
              , F = 1;
            function P(v) {
                var O = v.match(t);
                O && (S += O.length);
                var z = v.lastIndexOf(c);
                F = ~z ? v.length - z : F + v.length
            }
            function V() {
                var v = {
                    line: S,
                    column: F
                };
                return function(O) {
                    return O.position = new B(v),
                    K(),
                    O
                }
            }
            function B(v) {
                this.start = v,
                this.end = {
                    line: S,
                    column: F
                },
                this.source = _.source
            }
            B.prototype.content = k;
            function N(v) {
                var O = new Error(_.source + ":" + S + ":" + F + ": " + v);
                if (O.reason = v,
                O.filename = _.source,
                O.line = S,
                O.column = F,
                O.source = k,
                !_.silent)
                    throw O
            }
            function U(v) {
                var O = v.exec(k);
                if (O) {
                    var z = O[0];
                    return P(z),
                    k = k.slice(z.length),
                    O
                }
            }
            function K() {
                U(n)
            }
            function j(v) {
                var O;
                for (v = v || []; O = G(); )
                    O !== !1 && v.push(O);
                return v
            }
            function G() {
                var v = V();
                if (!(u != k.charAt(0) || l != k.charAt(1))) {
                    for (var O = 2; h != k.charAt(O) && (l != k.charAt(O) || u != k.charAt(O + 1)); )
                        ++O;
                    if (O += 2,
                    h === k.charAt(O - 1))
                        return N("End of comment missing");
                    var z = k.slice(2, O - 2);
                    return F += 2,
                    P(z),
                    k = k.slice(O),
                    F += 2,
                    v({
                        type: d,
                        comment: z
                    })
                }
            }
            function he() {
                var v = V()
                  , O = U(r);
                if (O) {
                    if (G(),
                    !U(i))
                        return N("property missing ':'");
                    var z = U(o)
                      , Q = v({
                        type: m,
                        property: x(O[0].replace(e, h)),
                        value: z ? x(z[0].replace(e, h)) : h
                    });
                    return U(s),
                    Q
                }
            }
            function Y() {
                var v = [];
                j(v);
                for (var O; O = he(); )
                    O !== !1 && (v.push(O),
                    j(v));
                return v
            }
            return K(),
            Y()
        }
        ;
        function x(k) {
            return k ? k.replace(a, h) : h
        }
        return On
    }
    var bi;
    function La() {
        if (bi)
            return pt;
        bi = 1;
        var e = pt && pt.__importDefault || function(r) {
            return r && r.__esModule ? r : {
                default: r
            }
        }
        ;
        Object.defineProperty(pt, "__esModule", {
            value: !0
        }),
        pt.default = n;
        var t = e(Oa());
        function n(r, i) {
            var o = null;
            if (!r || typeof r != "string")
                return o;
            var s = (0,
            t.default)(r)
              , a = typeof i == "function";
            return s.forEach(function(c) {
                if (c.type === "declaration") {
                    var u = c.property
                      , l = c.value;
                    a ? i(u, l, c) : l && (o = o || {},
                    o[u] = l)
                }
            }),
            o
        }
        return pt
    }
    var _t = {}, xi;
    function Ma() {
        if (xi)
            return _t;
        xi = 1,
        Object.defineProperty(_t, "__esModule", {
            value: !0
        }),
        _t.camelCase = void 0;
        var e = /^--[a-zA-Z0-9_-]+$/
          , t = /-([a-z])/g
          , n = /^[^-]+$/
          , r = /^-(webkit|moz|ms|o|khtml)-/
          , i = /^-(ms)-/
          , o = function(u) {
            return !u || n.test(u) || e.test(u)
        }
          , s = function(u, l) {
            return l.toUpperCase()
        }
          , a = function(u, l) {
            return "".concat(l, "-")
        }
          , c = function(u, l) {
            return l === void 0 && (l = {}),
            o(u) ? u : (u = u.toLowerCase(),
            l.reactCompat ? u = u.replace(i, a) : u = u.replace(r, a),
            u.replace(t, s))
        };
        return _t.camelCase = c,
        _t
    }
    var Tt, ki;
    function Ra() {
        if (ki)
            return Tt;
        ki = 1;
        var e = Tt && Tt.__importDefault || function(i) {
            return i && i.__esModule ? i : {
                default: i
            }
        }
          , t = e(La())
          , n = Ma();
        function r(i, o) {
            var s = {};
            return !i || typeof i != "string" || (0,
            t.default)(i, function(a, c) {
                a && c && (s[(0,
                n.camelCase)(a, o)] = c)
            }),
            s
        }
        return r.default = r,
        Tt = r,
        Tt
    }
    var Da = Ra();
    const za = We(Da)
      , wi = Si("end")
      , Ln = Si("start");
    function Si(e) {
        return t;
        function t(n) {
            const r = n && n.position && n.position[e] || {};
            if (typeof r.line == "number" && r.line > 0 && typeof r.column == "number" && r.column > 0)
                return {
                    line: r.line,
                    column: r.column,
                    offset: typeof r.offset == "number" && r.offset > -1 ? r.offset : void 0
                }
        }
    }
    function Ba(e) {
        const t = Ln(e)
          , n = wi(e);
        if (t && n)
            return {
                start: t,
                end: n
            }
    }
    function Nt(e) {
        return !e || typeof e != "object" ? "" : "position"in e || "type"in e ? Ci(e.position) : "start"in e || "end"in e ? Ci(e) : "line"in e || "column"in e ? Mn(e) : ""
    }
    function Mn(e) {
        return Ei(e && e.line) + ":" + Ei(e && e.column)
    }
    function Ci(e) {
        return Mn(e && e.start) + "-" + Mn(e && e.end)
    }
    function Ei(e) {
        return e && typeof e == "number" ? e : 1
    }
    class ue extends Error {
        constructor(t, n, r) {
            super(),
            typeof n == "string" && (r = n,
            n = void 0);
            let i = ""
              , o = {}
              , s = !1;
            if (n && ("line"in n && "column"in n ? o = {
                place: n
            } : "start"in n && "end"in n ? o = {
                place: n
            } : "type"in n ? o = {
                ancestors: [n],
                place: n.position
            } : o = {
                ...n
            }),
            typeof t == "string" ? i = t : !o.cause && t && (s = !0,
            i = t.message,
            o.cause = t),
            !o.ruleId && !o.source && typeof r == "string") {
                const c = r.indexOf(":");
                c === -1 ? o.ruleId = r : (o.source = r.slice(0, c),
                o.ruleId = r.slice(c + 1))
            }
            if (!o.place && o.ancestors && o.ancestors) {
                const c = o.ancestors[o.ancestors.length - 1];
                c && (o.place = c.position)
            }
            const a = o.place && "start"in o.place ? o.place.start : o.place;
            this.ancestors = o.ancestors || void 0,
            this.cause = o.cause || void 0,
            this.column = a ? a.column : void 0,
            this.fatal = void 0,
            this.file,
            this.message = i,
            this.line = a ? a.line : void 0,
            this.name = Nt(o.place) || "1:1",
            this.place = o.place || void 0,
            this.reason = this.message,
            this.ruleId = o.ruleId || void 0,
            this.source = o.source || void 0,
            this.stack = s && o.cause && typeof o.cause.stack == "string" ? o.cause.stack : "",
            this.actual,
            this.expected,
            this.note,
            this.url
        }
    }
    ue.prototype.file = "",
    ue.prototype.name = "",
    ue.prototype.reason = "",
    ue.prototype.message = "",
    ue.prototype.stack = "",
    ue.prototype.column = void 0,
    ue.prototype.line = void 0,
    ue.prototype.ancestors = void 0,
    ue.prototype.cause = void 0,
    ue.prototype.fatal = void 0,
    ue.prototype.place = void 0,
    ue.prototype.ruleId = void 0,
    ue.prototype.source = void 0;
    const Rn = {}.hasOwnProperty
      , Ua = new Map
      , qa = /[A-Z]/g
      , ja = new Set(["table", "tbody", "thead", "tfoot", "tr"])
      , Ha = new Set(["td", "th"])
      , _i = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
    function Va(e, t) {
        if (!t || t.Fragment === void 0)
            throw new TypeError("Expected `Fragment` in options");
        const n = t.filePath || void 0;
        let r;
        if (t.development) {
            if (typeof t.jsxDEV != "function")
                throw new TypeError("Expected `jsxDEV` in options when `development: true`");
            r = Qa(n, t.jsxDEV)
        } else {
            if (typeof t.jsx != "function")
                throw new TypeError("Expected `jsx` in production options");
            if (typeof t.jsxs != "function")
                throw new TypeError("Expected `jsxs` in production options");
            r = Ya(n, t.jsx, t.jsxs)
        }
        const i = {
            Fragment: t.Fragment,
            ancestors: [],
            components: t.components || {},
            create: r,
            elementAttributeNameCase: t.elementAttributeNameCase || "react",
            evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
            filePath: n,
            ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
            passKeys: t.passKeys !== !1,
            passNode: t.passNode || !1,
            schema: t.space === "svg" ? Fn : Pa,
            stylePropertyNameCase: t.stylePropertyNameCase || "dom",
            tableCellAlignToStyle: t.tableCellAlignToStyle !== !1
        }
          , o = Ti(i, e, void 0);
        return o && typeof o != "string" ? o : i.create(e, i.Fragment, {
            children: o || void 0
        }, void 0)
    }
    function Ti(e, t, n) {
        if (t.type === "element")
            return $a(e, t, n);
        if (t.type === "mdxFlowExpression" || t.type === "mdxTextExpression")
            return Wa(e, t);
        if (t.type === "mdxJsxFlowElement" || t.type === "mdxJsxTextElement")
            return Xa(e, t, n);
        if (t.type === "mdxjsEsm")
            return Ja(e, t);
        if (t.type === "root")
            return Ka(e, t, n);
        if (t.type === "text")
            return Ga(e, t)
    }
    function $a(e, t, n) {
        const r = e.schema;
        let i = r;
        t.tagName.toLowerCase() === "svg" && r.space === "html" && (i = Fn,
        e.schema = i),
        e.ancestors.push(t);
        const o = vi(e, t.tagName, !1)
          , s = Za(e, t);
        let a = zn(e, t);
        return ja.has(t.tagName) && (a = a.filter(function(c) {
            return typeof c == "string" ? !wa(c) : !0
        })),
        Ni(e, s, o, t),
        Dn(s, a),
        e.ancestors.pop(),
        e.schema = r,
        e.create(t, o, s, n)
    }
    function Wa(e, t) {
        if (t.data && t.data.estree && e.evaluater) {
            const r = t.data.estree.body[0];
            return b(r.type === "ExpressionStatement"),
            e.evaluater.evaluateExpression(r.expression)
        }
        vt(e, t.position)
    }
    function Ja(e, t) {
        if (t.data && t.data.estree && e.evaluater)
            return e.evaluater.evaluateProgram(t.data.estree);
        vt(e, t.position)
    }
    function Xa(e, t, n) {
        const r = e.schema;
        let i = r;
        t.name === "svg" && r.space === "html" && (i = Fn,
        e.schema = i),
        e.ancestors.push(t);
        const o = t.name === null ? e.Fragment : vi(e, t.name, !0)
          , s = el(e, t)
          , a = zn(e, t);
        return Ni(e, s, o, t),
        Dn(s, a),
        e.ancestors.pop(),
        e.schema = r,
        e.create(t, o, s, n)
    }
    function Ka(e, t, n) {
        const r = {};
        return Dn(r, zn(e, t)),
        e.create(t, e.Fragment, r, n)
    }
    function Ga(e, t) {
        return t.value
    }
    function Ni(e, t, n, r) {
        typeof n != "string" && n !== e.Fragment && e.passNode && (t.node = r)
    }
    function Dn(e, t) {
        if (t.length > 0) {
            const n = t.length > 1 ? t : t[0];
            n && (e.children = n)
        }
    }
    function Ya(e, t, n) {
        return r;
        function r(i, o, s, a) {
            const u = Array.isArray(s.children) ? n : t;
            return a ? u(o, s, a) : u(o, s)
        }
    }
    function Qa(e, t) {
        return n;
        function n(r, i, o, s) {
            const a = Array.isArray(o.children)
              , c = Ln(r);
            return t(i, o, s, a, {
                columnNumber: c ? c.column - 1 : void 0,
                fileName: e,
                lineNumber: c ? c.line : void 0
            }, void 0)
        }
    }
    function Za(e, t) {
        const n = {};
        let r, i;
        for (i in t.properties)
            if (i !== "children" && Rn.call(t.properties, i)) {
                const o = tl(e, i, t.properties[i]);
                if (o) {
                    const [s,a] = o;
                    e.tableCellAlignToStyle && s === "align" && typeof a == "string" && Ha.has(t.tagName) ? r = a : n[s] = a
                }
            }
        if (r) {
            const o = n.style || (n.style = {});
            o[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r
        }
        return n
    }
    function el(e, t) {
        const n = {};
        for (const r of t.attributes)
            if (r.type === "mdxJsxExpressionAttribute")
                if (r.data && r.data.estree && e.evaluater) {
                    const o = r.data.estree.body[0];
                    b(o.type === "ExpressionStatement");
                    const s = o.expression;
                    b(s.type === "ObjectExpression");
                    const a = s.properties[0];
                    b(a.type === "SpreadElement"),
                    Object.assign(n, e.evaluater.evaluateExpression(a.argument))
                } else
                    vt(e, t.position);
            else {
                const i = r.name;
                let o;
                if (r.value && typeof r.value == "object")
                    if (r.value.data && r.value.data.estree && e.evaluater) {
                        const a = r.value.data.estree.body[0];
                        b(a.type === "ExpressionStatement"),
                        o = e.evaluater.evaluateExpression(a.expression)
                    } else
                        vt(e, t.position);
                else
                    o = r.value === null ? !0 : r.value;
                n[i] = o
            }
        return n
    }
    function zn(e, t) {
        const n = [];
        let r = -1;
        const i = e.passKeys ? new Map : Ua;
        for (; ++r < t.children.length; ) {
            const o = t.children[r];
            let s;
            if (e.passKeys) {
                const c = o.type === "element" ? o.tagName : o.type === "mdxJsxFlowElement" || o.type === "mdxJsxTextElement" ? o.name : void 0;
                if (c) {
                    const u = i.get(c) || 0;
                    s = c + "-" + u,
                    i.set(c, u + 1)
                }
            }
            const a = Ti(e, o, s);
            a !== void 0 && n.push(a)
        }
        return n
    }
    function tl(e, t, n) {
        const r = va(e.schema, t);
        if (!(n == null || typeof n == "number" && Number.isNaN(n))) {
            if (Array.isArray(n) && (n = r.commaSeparated ? ga(n) : Fa(n)),
            r.property === "style") {
                let i = typeof n == "object" ? n : nl(e, String(n));
                return e.stylePropertyNameCase === "css" && (i = rl(i)),
                ["style", i]
            }
            return [e.elementAttributeNameCase === "react" && r.space ? _a[r.property] || r.property : r.attribute, n]
        }
    }
    function nl(e, t) {
        try {
            return za(t, {
                reactCompat: !0
            })
        } catch (n) {
            if (e.ignoreInvalidStyle)
                return {};
            const r = n
              , i = new ue("Cannot parse `style` attribute",{
                ancestors: e.ancestors,
                cause: r,
                ruleId: "style",
                source: "hast-util-to-jsx-runtime"
            });
            throw i.file = e.filePath || void 0,
            i.url = _i + "#cannot-parse-style-attribute",
            i
        }
    }
    function vi(e, t, n) {
        let r;
        if (!n)
            r = {
                type: "Literal",
                value: t
            };
        else if (t.includes(".")) {
            const i = t.split(".");
            let o = -1, s;
            for (; ++o < i.length; ) {
                const a = si(i[o]) ? {
                    type: "Identifier",
                    name: i[o]
                } : {
                    type: "Literal",
                    value: i[o]
                };
                s = s ? {
                    type: "MemberExpression",
                    object: s,
                    property: a,
                    computed: !!(o && a.type === "Literal"),
                    optional: !1
                } : a
            }
            b(s, "always a result"),
            r = s
        } else
            r = si(t) && !/^[a-z]/.test(t) ? {
                type: "Identifier",
                name: t
            } : {
                type: "Literal",
                value: t
            };
        if (r.type === "Literal") {
            const i = r.value;
            return Rn.call(e.components, i) ? e.components[i] : i
        }
        if (e.evaluater)
            return e.evaluater.evaluateExpression(r);
        vt(e)
    }
    function vt(e, t) {
        const n = new ue("Cannot handle MDX estrees without `createEvaluater`",{
            ancestors: e.ancestors,
            place: t,
            ruleId: "mdx-estree",
            source: "hast-util-to-jsx-runtime"
        });
        throw n.file = e.filePath || void 0,
        n.url = _i + "#cannot-handle-mdx-estrees-without-createevaluater",
        n
    }
    function rl(e) {
        const t = {};
        let n;
        for (n in e)
            Rn.call(e, n) && (t[il(n)] = e[n]);
        return t
    }
    function il(e) {
        let t = e.replace(qa, ol);
        return t.slice(0, 3) === "ms-" && (t = "-" + t),
        t
    }
    function ol(e) {
        return "-" + e.toLowerCase()
    }
    const Bn = {
        action: ["form"],
        cite: ["blockquote", "del", "ins", "q"],
        data: ["object"],
        formAction: ["button", "input"],
        href: ["a", "area", "base", "link"],
        icon: ["menuitem"],
        itemId: null,
        manifest: ["html"],
        ping: ["a", "area"],
        poster: ["video"],
        src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"]
    };
    var Un = {
        exports: {}
    }
      , It = {};
    /**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
    var Ii;
    function sl() {
        if (Ii)
            return It;
        Ii = 1;
        var e = C
          , t = Symbol.for("react.element")
          , n = Symbol.for("react.fragment")
          , r = Object.prototype.hasOwnProperty
          , i = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
          , o = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
        };
        function s(a, c, u) {
            var l, h = {}, d = null, m = null;
            u !== void 0 && (d = "" + u),
            c.key !== void 0 && (d = "" + c.key),
            c.ref !== void 0 && (m = c.ref);
            for (l in c)
                r.call(c, l) && !o.hasOwnProperty(l) && (h[l] = c[l]);
            if (a && a.defaultProps)
                for (l in c = a.defaultProps,
                c)
                    h[l] === void 0 && (h[l] = c[l]);
            return {
                $$typeof: t,
                type: a,
                key: d,
                ref: m,
                props: h,
                _owner: i.current
            }
        }
        return It.Fragment = n,
        It.jsx = s,
        It.jsxs = s,
        It
    }
    var Ai;
    function al() {
        return Ai || (Ai = 1,
        Un.exports = sl()),
        Un.exports
    }
    var qn = al();
    const ll = {};
    function ul(e, t) {
        const n = ll
          , r = typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0
          , i = typeof n.includeHtml == "boolean" ? n.includeHtml : !0;
        return Pi(e, r, i)
    }
    function Pi(e, t, n) {
        if (cl(e)) {
            if ("value"in e)
                return e.type === "html" && !n ? "" : e.value;
            if (t && "alt"in e && e.alt)
                return e.alt;
            if ("children"in e)
                return Fi(e.children, t, n)
        }
        return Array.isArray(e) ? Fi(e, t, n) : ""
    }
    function Fi(e, t, n) {
        const r = [];
        let i = -1;
        for (; ++i < e.length; )
            r[i] = Pi(e[i], t, n);
        return r.join("")
    }
    function cl(e) {
        return !!(e && typeof e == "object")
    }
    const Oi = document.createElement("i");
    function jn(e) {
        const t = "&" + e + ";";
        Oi.innerHTML = t;
        const n = Oi.textContent;
        return n.charCodeAt(n.length - 1) === 59 && e !== "semi" || n === t ? !1 : n
    }
    const p = {
        carriageReturn: -5,
        lineFeed: -4,
        carriageReturnLineFeed: -3,
        horizontalTab: -2,
        virtualSpace: -1,
        eof: null,
        nul: 0,
        ht: 9,
        lf: 10,
        vt: 11,
        cr: 13,
        space: 32,
        exclamationMark: 33,
        quotationMark: 34,
        numberSign: 35,
        percentSign: 37,
        ampersand: 38,
        apostrophe: 39,
        leftParenthesis: 40,
        rightParenthesis: 41,
        asterisk: 42,
        plusSign: 43,
        dash: 45,
        dot: 46,
        slash: 47,
        digit0: 48,
        digit1: 49,
        digit2: 50,
        digit3: 51,
        digit4: 52,
        digit5: 53,
        digit6: 54,
        digit7: 55,
        digit8: 56,
        digit9: 57,
        colon: 58,
        semicolon: 59,
        lessThan: 60,
        equalsTo: 61,
        greaterThan: 62,
        questionMark: 63,
        atSign: 64,
        uppercaseX: 88,
        leftSquareBracket: 91,
        backslash: 92,
        rightSquareBracket: 93,
        caret: 94,
        underscore: 95,
        graveAccent: 96,
        lowercaseX: 120,
        tilde: 126,
        del: 127,
        byteOrderMarker: 65279,
        replacementCharacter: 65533
    }
      , L = {
        atxHeadingOpeningFenceSizeMax: 6,
        autolinkDomainSizeMax: 63,
        autolinkSchemeSizeMax: 32,
        cdataOpeningString: "CDATA[",
        characterGroupPunctuation: 2,
        characterGroupWhitespace: 1,
        characterReferenceDecimalSizeMax: 7,
        characterReferenceHexadecimalSizeMax: 6,
        characterReferenceNamedSizeMax: 31,
        codeFencedSequenceSizeMin: 3,
        contentTypeContent: "content",
        contentTypeFlow: "flow",
        contentTypeString: "string",
        contentTypeText: "text",
        hardBreakPrefixSizeMin: 2,
        htmlBasic: 6,
        htmlCdata: 5,
        htmlComment: 2,
        htmlComplete: 7,
        htmlDeclaration: 4,
        htmlInstruction: 3,
        htmlRawSizeMax: 8,
        htmlRaw: 1,
        linkResourceDestinationBalanceMax: 32,
        linkReferenceSizeMax: 999,
        listItemValueSizeMax: 10,
        numericBaseDecimal: 10,
        numericBaseHexadecimal: 16,
        tabSize: 4,
        thematicBreakMarkerCountMin: 3,
        v8MaxSafeChunkSize: 1e4
    }
      , f = {
        data: "data",
        whitespace: "whitespace",
        lineEnding: "lineEnding",
        lineEndingBlank: "lineEndingBlank",
        linePrefix: "linePrefix",
        lineSuffix: "lineSuffix",
        atxHeading: "atxHeading",
        atxHeadingSequence: "atxHeadingSequence",
        atxHeadingText: "atxHeadingText",
        autolink: "autolink",
        autolinkEmail: "autolinkEmail",
        autolinkMarker: "autolinkMarker",
        autolinkProtocol: "autolinkProtocol",
        characterEscape: "characterEscape",
        characterEscapeValue: "characterEscapeValue",
        characterReference: "characterReference",
        characterReferenceMarker: "characterReferenceMarker",
        characterReferenceMarkerNumeric: "characterReferenceMarkerNumeric",
        characterReferenceMarkerHexadecimal: "characterReferenceMarkerHexadecimal",
        characterReferenceValue: "characterReferenceValue",
        codeFenced: "codeFenced",
        codeFencedFence: "codeFencedFence",
        codeFencedFenceSequence: "codeFencedFenceSequence",
        codeFencedFenceInfo: "codeFencedFenceInfo",
        codeFencedFenceMeta: "codeFencedFenceMeta",
        codeFlowValue: "codeFlowValue",
        codeIndented: "codeIndented",
        codeText: "codeText",
        codeTextData: "codeTextData",
        codeTextPadding: "codeTextPadding",
        codeTextSequence: "codeTextSequence",
        content: "content",
        definition: "definition",
        definitionDestination: "definitionDestination",
        definitionDestinationLiteral: "definitionDestinationLiteral",
        definitionDestinationLiteralMarker: "definitionDestinationLiteralMarker",
        definitionDestinationRaw: "definitionDestinationRaw",
        definitionDestinationString: "definitionDestinationString",
        definitionLabel: "definitionLabel",
        definitionLabelMarker: "definitionLabelMarker",
        definitionLabelString: "definitionLabelString",
        definitionMarker: "definitionMarker",
        definitionTitle: "definitionTitle",
        definitionTitleMarker: "definitionTitleMarker",
        definitionTitleString: "definitionTitleString",
        emphasis: "emphasis",
        emphasisSequence: "emphasisSequence",
        emphasisText: "emphasisText",
        escapeMarker: "escapeMarker",
        hardBreakEscape: "hardBreakEscape",
        hardBreakTrailing: "hardBreakTrailing",
        htmlFlow: "htmlFlow",
        htmlFlowData: "htmlFlowData",
        htmlText: "htmlText",
        htmlTextData: "htmlTextData",
        image: "image",
        label: "label",
        labelText: "labelText",
        labelLink: "labelLink",
        labelImage: "labelImage",
        labelMarker: "labelMarker",
        labelImageMarker: "labelImageMarker",
        labelEnd: "labelEnd",
        link: "link",
        paragraph: "paragraph",
        reference: "reference",
        referenceMarker: "referenceMarker",
        referenceString: "referenceString",
        resource: "resource",
        resourceDestination: "resourceDestination",
        resourceDestinationLiteral: "resourceDestinationLiteral",
        resourceDestinationLiteralMarker: "resourceDestinationLiteralMarker",
        resourceDestinationRaw: "resourceDestinationRaw",
        resourceDestinationString: "resourceDestinationString",
        resourceMarker: "resourceMarker",
        resourceTitle: "resourceTitle",
        resourceTitleMarker: "resourceTitleMarker",
        resourceTitleString: "resourceTitleString",
        setextHeading: "setextHeading",
        setextHeadingText: "setextHeadingText",
        setextHeadingLine: "setextHeadingLine",
        setextHeadingLineSequence: "setextHeadingLineSequence",
        strong: "strong",
        strongSequence: "strongSequence",
        strongText: "strongText",
        thematicBreak: "thematicBreak",
        thematicBreakSequence: "thematicBreakSequence",
        blockQuote: "blockQuote",
        blockQuotePrefix: "blockQuotePrefix",
        blockQuoteMarker: "blockQuoteMarker",
        blockQuotePrefixWhitespace: "blockQuotePrefixWhitespace",
        listOrdered: "listOrdered",
        listUnordered: "listUnordered",
        listItemIndent: "listItemIndent",
        listItemMarker: "listItemMarker",
        listItemPrefix: "listItemPrefix",
        listItemPrefixWhitespace: "listItemPrefixWhitespace",
        listItemValue: "listItemValue",
        chunkContent: "chunkContent",
        chunkFlow: "chunkFlow",
        chunkText: "chunkText",
        chunkString: "chunkString"
    }
      , Me = {
        ht: "	",
        lf: `
`,
        cr: "\r",
        space: " ",
        replacementCharacter: "�"
    };
    function Re(e, t, n, r) {
        const i = e.length;
        let o = 0, s;
        if (t < 0 ? t = -t > i ? 0 : i + t : t = t > i ? i : t,
        n = n > 0 ? n : 0,
        r.length < L.v8MaxSafeChunkSize)
            s = Array.from(r),
            s.unshift(t, n),
            e.splice(...s);
        else
            for (n && e.splice(t, n); o < r.length; )
                s = r.slice(o, o + L.v8MaxSafeChunkSize),
                s.unshift(t, 0),
                e.splice(...s),
                o += L.v8MaxSafeChunkSize,
                t += L.v8MaxSafeChunkSize
    }
    function Ne(e, t) {
        return e.length > 0 ? (Re(e, e.length, 0, t),
        e) : t
    }
    const Li = {}.hasOwnProperty;
    function fl(e) {
        const t = {};
        let n = -1;
        for (; ++n < e.length; )
            pl(t, e[n]);
        return t
    }
    function pl(e, t) {
        let n;
        for (n in t) {
            const i = (Li.call(e, n) ? e[n] : void 0) || (e[n] = {})
              , o = t[n];
            let s;
            if (o)
                for (s in o) {
                    Li.call(i, s) || (i[s] = []);
                    const a = o[s];
                    hl(i[s], Array.isArray(a) ? a : a ? [a] : [])
                }
        }
    }
    function hl(e, t) {
        let n = -1;
        const r = [];
        for (; ++n < t.length; )
            (t[n].add === "after" ? e : r).push(t[n]);
        Re(e, 0, 0, r)
    }
    function Mi(e, t) {
        const n = Number.parseInt(e, t);
        return n < p.ht || n === p.vt || n > p.cr && n < p.space || n > p.tilde && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) === 65535 || (n & 65535) === 65534 || n > 1114111 ? Me.replacementCharacter : String.fromCodePoint(n)
    }
    function ht(e) {
        return e.replace(/[\t\n\r ]+/g, Me.space).replace(/^ | $/g, "").toLowerCase().toUpperCase()
    }
    const De = Je(/[A-Za-z]/)
      , Te = Je(/[\dA-Za-z]/)
      , dl = Je(/[#-'*+\--9=?A-Z^-~]/);
    function Hn(e) {
        return e !== null && (e < p.space || e === p.del)
    }
    const Vn = Je(/\d/)
      , ml = Je(/[\dA-Fa-f]/)
      , gl = Je(/[!-/:-@[-`{-~]/);
    function R(e) {
        return e !== null && e < p.horizontalTab
    }
    function xe(e) {
        return e !== null && (e < p.nul || e === p.space)
    }
    function X(e) {
        return e === p.horizontalTab || e === p.virtualSpace || e === p.space
    }
    const yl = Je(new RegExp("\\p{P}|\\p{S}","u"))
      , bl = Je(/\s/);
    function Je(e) {
        return t;
        function t(n) {
            return n !== null && n > -1 && e.test(String.fromCharCode(n))
        }
    }
    function dt(e) {
        const t = [];
        let n = -1
          , r = 0
          , i = 0;
        for (; ++n < e.length; ) {
            const o = e.charCodeAt(n);
            let s = "";
            if (o === p.percentSign && Te(e.charCodeAt(n + 1)) && Te(e.charCodeAt(n + 2)))
                i = 2;
            else if (o < 128)
                /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (s = String.fromCharCode(o));
            else if (o > 55295 && o < 57344) {
                const a = e.charCodeAt(n + 1);
                o < 56320 && a > 56319 && a < 57344 ? (s = String.fromCharCode(o, a),
                i = 1) : s = Me.replacementCharacter
            } else
                s = String.fromCharCode(o);
            s && (t.push(e.slice(r, n), encodeURIComponent(s)),
            r = n + i + 1,
            s = ""),
            i && (n += i,
            i = 0)
        }
        return t.join("") + e.slice(r)
    }
    function ee(e, t, n, r) {
        const i = r ? r - 1 : Number.POSITIVE_INFINITY;
        let o = 0;
        return s;
        function s(c) {
            return X(c) ? (e.enter(n),
            a(c)) : t(c)
        }
        function a(c) {
            return X(c) && o++ < i ? (e.consume(c),
            a) : (e.exit(n),
            t(c))
        }
    }
    const xl = {
        tokenize: kl
    };
    function kl(e) {
        const t = e.attempt(this.parser.constructs.contentInitial, r, i);
        let n;
        return t;
        function r(a) {
            if (b(a === p.eof || R(a), "expected eol or eof"),
            a === p.eof) {
                e.consume(a);
                return
            }
            return e.enter(f.lineEnding),
            e.consume(a),
            e.exit(f.lineEnding),
            ee(e, t, f.linePrefix)
        }
        function i(a) {
            return b(a !== p.eof && !R(a), "expected anything other than a line ending or EOF"),
            e.enter(f.paragraph),
            o(a)
        }
        function o(a) {
            const c = e.enter(f.chunkText, {
                contentType: L.contentTypeText,
                previous: n
            });
            return n && (n.next = c),
            n = c,
            s(a)
        }
        function s(a) {
            if (a === p.eof) {
                e.exit(f.chunkText),
                e.exit(f.paragraph),
                e.consume(a);
                return
            }
            return R(a) ? (e.consume(a),
            e.exit(f.chunkText),
            o) : (e.consume(a),
            s)
        }
    }
    const wl = {
        tokenize: Sl
    }
      , Ri = {
        tokenize: Cl
    };
    function Sl(e) {
        const t = this
          , n = [];
        let r = 0, i, o, s;
        return a;
        function a(P) {
            if (r < n.length) {
                const V = n[r];
                return t.containerState = V[1],
                b(V[0].continuation, "expected `continuation` to be defined on container construct"),
                e.attempt(V[0].continuation, c, u)(P)
            }
            return u(P)
        }
        function c(P) {
            if (b(t.containerState, "expected `containerState` to be defined after continuation"),
            r++,
            t.containerState._closeFlow) {
                t.containerState._closeFlow = void 0,
                i && F();
                const V = t.events.length;
                let B = V, N;
                for (; B--; )
                    if (t.events[B][0] === "exit" && t.events[B][1].type === f.chunkFlow) {
                        N = t.events[B][1].end;
                        break
                    }
                b(N, "could not find previous flow chunk"),
                S(r);
                let U = V;
                for (; U < t.events.length; )
                    t.events[U][1].end = {
                        ...N
                    },
                    U++;
                return Re(t.events, B + 1, 0, t.events.slice(V)),
                t.events.length = U,
                u(P)
            }
            return a(P)
        }
        function u(P) {
            if (r === n.length) {
                if (!i)
                    return d(P);
                if (i.currentConstruct && i.currentConstruct.concrete)
                    return x(P);
                t.interrupt = !!(i.currentConstruct && !i._gfmTableDynamicInterruptHack)
            }
            return t.containerState = {},
            e.check(Ri, l, h)(P)
        }
        function l(P) {
            return i && F(),
            S(r),
            d(P)
        }
        function h(P) {
            return t.parser.lazy[t.now().line] = r !== n.length,
            s = t.now().offset,
            x(P)
        }
        function d(P) {
            return t.containerState = {},
            e.attempt(Ri, m, x)(P)
        }
        function m(P) {
            return b(t.currentConstruct, "expected `currentConstruct` to be defined on tokenizer"),
            b(t.containerState, "expected `containerState` to be defined on tokenizer"),
            r++,
            n.push([t.currentConstruct, t.containerState]),
            d(P)
        }
        function x(P) {
            if (P === p.eof) {
                i && F(),
                S(0),
                e.consume(P);
                return
            }
            return i = i || t.parser.flow(t.now()),
            e.enter(f.chunkFlow, {
                _tokenizer: i,
                contentType: L.contentTypeFlow,
                previous: o
            }),
            k(P)
        }
        function k(P) {
            if (P === p.eof) {
                _(e.exit(f.chunkFlow), !0),
                S(0),
                e.consume(P);
                return
            }
            return R(P) ? (e.consume(P),
            _(e.exit(f.chunkFlow)),
            r = 0,
            t.interrupt = void 0,
            a) : (e.consume(P),
            k)
        }
        function _(P, V) {
            b(i, "expected `childFlow` to be defined when continuing");
            const B = t.sliceStream(P);
            if (V && B.push(null),
            P.previous = o,
            o && (o.next = P),
            o = P,
            i.defineSkip(P.start),
            i.write(B),
            t.parser.lazy[P.start.line]) {
                let N = i.events.length;
                for (; N--; )
                    if (i.events[N][1].start.offset < s && (!i.events[N][1].end || i.events[N][1].end.offset > s))
                        return;
                const U = t.events.length;
                let K = U, j, G;
                for (; K--; )
                    if (t.events[K][0] === "exit" && t.events[K][1].type === f.chunkFlow) {
                        if (j) {
                            G = t.events[K][1].end;
                            break
                        }
                        j = !0
                    }
                for (b(G, "could not find previous flow chunk"),
                S(r),
                N = U; N < t.events.length; )
                    t.events[N][1].end = {
                        ...G
                    },
                    N++;
                Re(t.events, K + 1, 0, t.events.slice(U)),
                t.events.length = N
            }
        }
        function S(P) {
            let V = n.length;
            for (; V-- > P; ) {
                const B = n[V];
                t.containerState = B[1],
                b(B[0].exit, "expected `exit` to be defined on container construct"),
                B[0].exit.call(t, e)
            }
            n.length = P
        }
        function F() {
            b(t.containerState, "expected `containerState` to be defined when closing flow"),
            b(i, "expected `childFlow` to be defined when closing it"),
            i.write([p.eof]),
            o = void 0,
            i = void 0,
            t.containerState._closeFlow = void 0
        }
    }
    function Cl(e, t, n) {
        return b(this.parser.constructs.disable.null, "expected `disable.null` to be populated"),
        ee(e, e.attempt(this.parser.constructs.document, t, n), f.linePrefix, this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize)
    }
    function Di(e) {
        if (e === p.eof || xe(e) || bl(e))
            return L.characterGroupWhitespace;
        if (yl(e))
            return L.characterGroupPunctuation
    }
    function $n(e, t, n) {
        const r = [];
        let i = -1;
        for (; ++i < e.length; ) {
            const o = e[i].resolveAll;
            o && !r.includes(o) && (t = o(t, n),
            r.push(o))
        }
        return t
    }
    const Wn = {
        name: "attention",
        resolveAll: El,
        tokenize: _l
    };
    function El(e, t) {
        let n = -1, r, i, o, s, a, c, u, l;
        for (; ++n < e.length; )
            if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
                for (r = n; r--; )
                    if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && t.sliceSerialize(e[r][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
                        if ((e[r][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3))
                            continue;
                        c = e[r][1].end.offset - e[r][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1;
                        const h = {
                            ...e[r][1].end
                        }
                          , d = {
                            ...e[n][1].start
                        };
                        zi(h, -c),
                        zi(d, c),
                        s = {
                            type: c > 1 ? f.strongSequence : f.emphasisSequence,
                            start: h,
                            end: {
                                ...e[r][1].end
                            }
                        },
                        a = {
                            type: c > 1 ? f.strongSequence : f.emphasisSequence,
                            start: {
                                ...e[n][1].start
                            },
                            end: d
                        },
                        o = {
                            type: c > 1 ? f.strongText : f.emphasisText,
                            start: {
                                ...e[r][1].end
                            },
                            end: {
                                ...e[n][1].start
                            }
                        },
                        i = {
                            type: c > 1 ? f.strong : f.emphasis,
                            start: {
                                ...s.start
                            },
                            end: {
                                ...a.end
                            }
                        },
                        e[r][1].end = {
                            ...s.start
                        },
                        e[n][1].start = {
                            ...a.end
                        },
                        u = [],
                        e[r][1].end.offset - e[r][1].start.offset && (u = Ne(u, [["enter", e[r][1], t], ["exit", e[r][1], t]])),
                        u = Ne(u, [["enter", i, t], ["enter", s, t], ["exit", s, t], ["enter", o, t]]),
                        b(t.parser.constructs.insideSpan.null, "expected `insideSpan` to be populated"),
                        u = Ne(u, $n(t.parser.constructs.insideSpan.null, e.slice(r + 1, n), t)),
                        u = Ne(u, [["exit", o, t], ["enter", a, t], ["exit", a, t], ["exit", i, t]]),
                        e[n][1].end.offset - e[n][1].start.offset ? (l = 2,
                        u = Ne(u, [["enter", e[n][1], t], ["exit", e[n][1], t]])) : l = 0,
                        Re(e, r - 1, n - r + 3, u),
                        n = r + u.length - l - 2;
                        break
                    }
            }
        for (n = -1; ++n < e.length; )
            e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
        return e
    }
    function _l(e, t) {
        const n = this.parser.constructs.attentionMarkers.null
          , r = this.previous
          , i = Di(r);
        let o;
        return s;
        function s(c) {
            return b(c === p.asterisk || c === p.underscore, "expected asterisk or underscore"),
            o = c,
            e.enter("attentionSequence"),
            a(c)
        }
        function a(c) {
            if (c === o)
                return e.consume(c),
                a;
            const u = e.exit("attentionSequence")
              , l = Di(c);
            b(n, "expected `attentionMarkers` to be populated");
            const h = !l || l === L.characterGroupPunctuation && i || n.includes(c)
              , d = !i || i === L.characterGroupPunctuation && l || n.includes(r);
            return u._open = !!(o === p.asterisk ? h : h && (i || !d)),
            u._close = !!(o === p.asterisk ? d : d && (l || !h)),
            t(c)
        }
    }
    function zi(e, t) {
        e.column += t,
        e.offset += t,
        e._bufferIndex += t
    }
    const Tl = {
        name: "autolink",
        tokenize: Nl
    };
    function Nl(e, t, n) {
        let r = 0;
        return i;
        function i(m) {
            return b(m === p.lessThan, "expected `<`"),
            e.enter(f.autolink),
            e.enter(f.autolinkMarker),
            e.consume(m),
            e.exit(f.autolinkMarker),
            e.enter(f.autolinkProtocol),
            o
        }
        function o(m) {
            return De(m) ? (e.consume(m),
            s) : m === p.atSign ? n(m) : u(m)
        }
        function s(m) {
            return m === p.plusSign || m === p.dash || m === p.dot || Te(m) ? (r = 1,
            a(m)) : u(m)
        }
        function a(m) {
            return m === p.colon ? (e.consume(m),
            r = 0,
            c) : (m === p.plusSign || m === p.dash || m === p.dot || Te(m)) && r++ < L.autolinkSchemeSizeMax ? (e.consume(m),
            a) : (r = 0,
            u(m))
        }
        function c(m) {
            return m === p.greaterThan ? (e.exit(f.autolinkProtocol),
            e.enter(f.autolinkMarker),
            e.consume(m),
            e.exit(f.autolinkMarker),
            e.exit(f.autolink),
            t) : m === p.eof || m === p.space || m === p.lessThan || Hn(m) ? n(m) : (e.consume(m),
            c)
        }
        function u(m) {
            return m === p.atSign ? (e.consume(m),
            l) : dl(m) ? (e.consume(m),
            u) : n(m)
        }
        function l(m) {
            return Te(m) ? h(m) : n(m)
        }
        function h(m) {
            return m === p.dot ? (e.consume(m),
            r = 0,
            l) : m === p.greaterThan ? (e.exit(f.autolinkProtocol).type = f.autolinkEmail,
            e.enter(f.autolinkMarker),
            e.consume(m),
            e.exit(f.autolinkMarker),
            e.exit(f.autolink),
            t) : d(m)
        }
        function d(m) {
            if ((m === p.dash || Te(m)) && r++ < L.autolinkDomainSizeMax) {
                const x = m === p.dash ? d : h;
                return e.consume(m),
                x
            }
            return n(m)
        }
    }
    const Yt = {
        partial: !0,
        tokenize: vl
    };
    function vl(e, t, n) {
        return r;
        function r(o) {
            return X(o) ? ee(e, i, f.linePrefix)(o) : i(o)
        }
        function i(o) {
            return o === p.eof || R(o) ? t(o) : n(o)
        }
    }
    const Bi = {
        continuation: {
            tokenize: Al
        },
        exit: Pl,
        name: "blockQuote",
        tokenize: Il
    };
    function Il(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            if (s === p.greaterThan) {
                const a = r.containerState;
                return b(a, "expected `containerState` to be defined in container"),
                a.open || (e.enter(f.blockQuote, {
                    _container: !0
                }),
                a.open = !0),
                e.enter(f.blockQuotePrefix),
                e.enter(f.blockQuoteMarker),
                e.consume(s),
                e.exit(f.blockQuoteMarker),
                o
            }
            return n(s)
        }
        function o(s) {
            return X(s) ? (e.enter(f.blockQuotePrefixWhitespace),
            e.consume(s),
            e.exit(f.blockQuotePrefixWhitespace),
            e.exit(f.blockQuotePrefix),
            t) : (e.exit(f.blockQuotePrefix),
            t(s))
        }
    }
    function Al(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return X(s) ? (b(r.parser.constructs.disable.null, "expected `disable.null` to be populated"),
            ee(e, o, f.linePrefix, r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize)(s)) : o(s)
        }
        function o(s) {
            return e.attempt(Bi, t, n)(s)
        }
    }
    function Pl(e) {
        e.exit(f.blockQuote)
    }
    const Ui = {
        name: "characterEscape",
        tokenize: Fl
    };
    function Fl(e, t, n) {
        return r;
        function r(o) {
            return b(o === p.backslash, "expected `\\`"),
            e.enter(f.characterEscape),
            e.enter(f.escapeMarker),
            e.consume(o),
            e.exit(f.escapeMarker),
            i
        }
        function i(o) {
            return gl(o) ? (e.enter(f.characterEscapeValue),
            e.consume(o),
            e.exit(f.characterEscapeValue),
            e.exit(f.characterEscape),
            t) : n(o)
        }
    }
    const qi = {
        name: "characterReference",
        tokenize: Ol
    };
    function Ol(e, t, n) {
        const r = this;
        let i = 0, o, s;
        return a;
        function a(h) {
            return b(h === p.ampersand, "expected `&`"),
            e.enter(f.characterReference),
            e.enter(f.characterReferenceMarker),
            e.consume(h),
            e.exit(f.characterReferenceMarker),
            c
        }
        function c(h) {
            return h === p.numberSign ? (e.enter(f.characterReferenceMarkerNumeric),
            e.consume(h),
            e.exit(f.characterReferenceMarkerNumeric),
            u) : (e.enter(f.characterReferenceValue),
            o = L.characterReferenceNamedSizeMax,
            s = Te,
            l(h))
        }
        function u(h) {
            return h === p.uppercaseX || h === p.lowercaseX ? (e.enter(f.characterReferenceMarkerHexadecimal),
            e.consume(h),
            e.exit(f.characterReferenceMarkerHexadecimal),
            e.enter(f.characterReferenceValue),
            o = L.characterReferenceHexadecimalSizeMax,
            s = ml,
            l) : (e.enter(f.characterReferenceValue),
            o = L.characterReferenceDecimalSizeMax,
            s = Vn,
            l(h))
        }
        function l(h) {
            if (h === p.semicolon && i) {
                const d = e.exit(f.characterReferenceValue);
                return s === Te && !jn(r.sliceSerialize(d)) ? n(h) : (e.enter(f.characterReferenceMarker),
                e.consume(h),
                e.exit(f.characterReferenceMarker),
                e.exit(f.characterReference),
                t)
            }
            return s(h) && i++ < o ? (e.consume(h),
            l) : n(h)
        }
    }
    const ji = {
        partial: !0,
        tokenize: Ml
    }
      , Hi = {
        concrete: !0,
        name: "codeFenced",
        tokenize: Ll
    };
    function Ll(e, t, n) {
        const r = this
          , i = {
            partial: !0,
            tokenize: B
        };
        let o = 0, s = 0, a;
        return c;
        function c(N) {
            return u(N)
        }
        function u(N) {
            b(N === p.graveAccent || N === p.tilde, "expected `` ` `` or `~`");
            const U = r.events[r.events.length - 1];
            return o = U && U[1].type === f.linePrefix ? U[2].sliceSerialize(U[1], !0).length : 0,
            a = N,
            e.enter(f.codeFenced),
            e.enter(f.codeFencedFence),
            e.enter(f.codeFencedFenceSequence),
            l(N)
        }
        function l(N) {
            return N === a ? (s++,
            e.consume(N),
            l) : s < L.codeFencedSequenceSizeMin ? n(N) : (e.exit(f.codeFencedFenceSequence),
            X(N) ? ee(e, h, f.whitespace)(N) : h(N))
        }
        function h(N) {
            return N === p.eof || R(N) ? (e.exit(f.codeFencedFence),
            r.interrupt ? t(N) : e.check(ji, k, V)(N)) : (e.enter(f.codeFencedFenceInfo),
            e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            d(N))
        }
        function d(N) {
            return N === p.eof || R(N) ? (e.exit(f.chunkString),
            e.exit(f.codeFencedFenceInfo),
            h(N)) : X(N) ? (e.exit(f.chunkString),
            e.exit(f.codeFencedFenceInfo),
            ee(e, m, f.whitespace)(N)) : N === p.graveAccent && N === a ? n(N) : (e.consume(N),
            d)
        }
        function m(N) {
            return N === p.eof || R(N) ? h(N) : (e.enter(f.codeFencedFenceMeta),
            e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            x(N))
        }
        function x(N) {
            return N === p.eof || R(N) ? (e.exit(f.chunkString),
            e.exit(f.codeFencedFenceMeta),
            h(N)) : N === p.graveAccent && N === a ? n(N) : (e.consume(N),
            x)
        }
        function k(N) {
            return b(R(N), "expected eol"),
            e.attempt(i, V, _)(N)
        }
        function _(N) {
            return b(R(N), "expected eol"),
            e.enter(f.lineEnding),
            e.consume(N),
            e.exit(f.lineEnding),
            S
        }
        function S(N) {
            return o > 0 && X(N) ? ee(e, F, f.linePrefix, o + 1)(N) : F(N)
        }
        function F(N) {
            return N === p.eof || R(N) ? e.check(ji, k, V)(N) : (e.enter(f.codeFlowValue),
            P(N))
        }
        function P(N) {
            return N === p.eof || R(N) ? (e.exit(f.codeFlowValue),
            F(N)) : (e.consume(N),
            P)
        }
        function V(N) {
            return e.exit(f.codeFenced),
            t(N)
        }
        function B(N, U, K) {
            let j = 0;
            return G;
            function G(z) {
                return b(R(z), "expected eol"),
                N.enter(f.lineEnding),
                N.consume(z),
                N.exit(f.lineEnding),
                he
            }
            function he(z) {
                return b(r.parser.constructs.disable.null, "expected `disable.null` to be populated"),
                N.enter(f.codeFencedFence),
                X(z) ? ee(N, Y, f.linePrefix, r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize)(z) : Y(z)
            }
            function Y(z) {
                return z === a ? (N.enter(f.codeFencedFenceSequence),
                v(z)) : K(z)
            }
            function v(z) {
                return z === a ? (j++,
                N.consume(z),
                v) : j >= s ? (N.exit(f.codeFencedFenceSequence),
                X(z) ? ee(N, O, f.whitespace)(z) : O(z)) : K(z)
            }
            function O(z) {
                return z === p.eof || R(z) ? (N.exit(f.codeFencedFence),
                U(z)) : K(z)
            }
        }
    }
    function Ml(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return s === p.eof ? n(s) : (b(R(s), "expected eol"),
            e.enter(f.lineEnding),
            e.consume(s),
            e.exit(f.lineEnding),
            o)
        }
        function o(s) {
            return r.parser.lazy[r.now().line] ? n(s) : t(s)
        }
    }
    const Jn = {
        name: "codeIndented",
        tokenize: Dl
    }
      , Rl = {
        partial: !0,
        tokenize: zl
    };
    function Dl(e, t, n) {
        const r = this;
        return i;
        function i(u) {
            return b(X(u)),
            e.enter(f.codeIndented),
            ee(e, o, f.linePrefix, L.tabSize + 1)(u)
        }
        function o(u) {
            const l = r.events[r.events.length - 1];
            return l && l[1].type === f.linePrefix && l[2].sliceSerialize(l[1], !0).length >= L.tabSize ? s(u) : n(u)
        }
        function s(u) {
            return u === p.eof ? c(u) : R(u) ? e.attempt(Rl, s, c)(u) : (e.enter(f.codeFlowValue),
            a(u))
        }
        function a(u) {
            return u === p.eof || R(u) ? (e.exit(f.codeFlowValue),
            s(u)) : (e.consume(u),
            a)
        }
        function c(u) {
            return e.exit(f.codeIndented),
            t(u)
        }
    }
    function zl(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return r.parser.lazy[r.now().line] ? n(s) : R(s) ? (e.enter(f.lineEnding),
            e.consume(s),
            e.exit(f.lineEnding),
            i) : ee(e, o, f.linePrefix, L.tabSize + 1)(s)
        }
        function o(s) {
            const a = r.events[r.events.length - 1];
            return a && a[1].type === f.linePrefix && a[2].sliceSerialize(a[1], !0).length >= L.tabSize ? t(s) : R(s) ? i(s) : n(s)
        }
    }
    const Bl = {
        name: "codeText",
        previous: Vi,
        resolve: Ul,
        tokenize: ql
    };
    function Ul(e) {
        let t = e.length - 4, n = 3, r, i;
        if ((e[n][1].type === f.lineEnding || e[n][1].type === "space") && (e[t][1].type === f.lineEnding || e[t][1].type === "space")) {
            for (r = n; ++r < t; )
                if (e[r][1].type === f.codeTextData) {
                    e[n][1].type = f.codeTextPadding,
                    e[t][1].type = f.codeTextPadding,
                    n += 2,
                    t -= 2;
                    break
                }
        }
        for (r = n - 1,
        t++; ++r <= t; )
            i === void 0 ? r !== t && e[r][1].type !== f.lineEnding && (i = r) : (r === t || e[r][1].type === f.lineEnding) && (e[i][1].type = f.codeTextData,
            r !== i + 2 && (e[i][1].end = e[r - 1][1].end,
            e.splice(i + 2, r - i - 2),
            t -= r - i - 2,
            r = i + 2),
            i = void 0);
        return e
    }
    function Vi(e) {
        return e !== p.graveAccent || this.events[this.events.length - 1][1].type === f.characterEscape
    }
    function ql(e, t, n) {
        const r = this;
        let i = 0, o, s;
        return a;
        function a(d) {
            return b(d === p.graveAccent, "expected `` ` ``"),
            b(Vi.call(r, r.previous), "expected correct previous"),
            e.enter(f.codeText),
            e.enter(f.codeTextSequence),
            c(d)
        }
        function c(d) {
            return d === p.graveAccent ? (e.consume(d),
            i++,
            c) : (e.exit(f.codeTextSequence),
            u(d))
        }
        function u(d) {
            return d === p.eof ? n(d) : d === p.space ? (e.enter("space"),
            e.consume(d),
            e.exit("space"),
            u) : d === p.graveAccent ? (s = e.enter(f.codeTextSequence),
            o = 0,
            h(d)) : R(d) ? (e.enter(f.lineEnding),
            e.consume(d),
            e.exit(f.lineEnding),
            u) : (e.enter(f.codeTextData),
            l(d))
        }
        function l(d) {
            return d === p.eof || d === p.space || d === p.graveAccent || R(d) ? (e.exit(f.codeTextData),
            u(d)) : (e.consume(d),
            l)
        }
        function h(d) {
            return d === p.graveAccent ? (e.consume(d),
            o++,
            h) : o === i ? (e.exit(f.codeTextSequence),
            e.exit(f.codeText),
            t(d)) : (s.type = f.codeTextData,
            l(d))
        }
    }
    class jl {
        constructor(t) {
            this.left = t ? [...t] : [],
            this.right = []
        }
        get(t) {
            if (t < 0 || t >= this.left.length + this.right.length)
                throw new RangeError("Cannot access index `" + t + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
            return t < this.left.length ? this.left[t] : this.right[this.right.length - t + this.left.length - 1]
        }
        get length() {
            return this.left.length + this.right.length
        }
        shift() {
            return this.setCursor(0),
            this.right.pop()
        }
        slice(t, n) {
            const r = n ?? Number.POSITIVE_INFINITY;
            return r < this.left.length ? this.left.slice(t, r) : t > this.left.length ? this.right.slice(this.right.length - r + this.left.length, this.right.length - t + this.left.length).reverse() : this.left.slice(t).concat(this.right.slice(this.right.length - r + this.left.length).reverse())
        }
        splice(t, n, r) {
            const i = n || 0;
            this.setCursor(Math.trunc(t));
            const o = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
            return r && At(this.left, r),
            o.reverse()
        }
        pop() {
            return this.setCursor(Number.POSITIVE_INFINITY),
            this.left.pop()
        }
        push(t) {
            this.setCursor(Number.POSITIVE_INFINITY),
            this.left.push(t)
        }
        pushMany(t) {
            this.setCursor(Number.POSITIVE_INFINITY),
            At(this.left, t)
        }
        unshift(t) {
            this.setCursor(0),
            this.right.push(t)
        }
        unshiftMany(t) {
            this.setCursor(0),
            At(this.right, t.reverse())
        }
        setCursor(t) {
            if (!(t === this.left.length || t > this.left.length && this.right.length === 0 || t < 0 && this.left.length === 0))
                if (t < this.left.length) {
                    const n = this.left.splice(t, Number.POSITIVE_INFINITY);
                    At(this.right, n.reverse())
                } else {
                    const n = this.right.splice(this.left.length + this.right.length - t, Number.POSITIVE_INFINITY);
                    At(this.left, n.reverse())
                }
        }
    }
    function At(e, t) {
        let n = 0;
        if (t.length < L.v8MaxSafeChunkSize)
            e.push(...t);
        else
            for (; n < t.length; )
                e.push(...t.slice(n, n + L.v8MaxSafeChunkSize)),
                n += L.v8MaxSafeChunkSize
    }
    function $i(e) {
        const t = {};
        let n = -1, r, i, o, s, a, c, u;
        const l = new jl(e);
        for (; ++n < l.length; ) {
            for (; n in t; )
                n = t[n];
            if (r = l.get(n),
            n && r[1].type === f.chunkFlow && l.get(n - 1)[1].type === f.listItemPrefix && (b(r[1]._tokenizer, "expected `_tokenizer` on subtokens"),
            c = r[1]._tokenizer.events,
            o = 0,
            o < c.length && c[o][1].type === f.lineEndingBlank && (o += 2),
            o < c.length && c[o][1].type === f.content))
                for (; ++o < c.length && c[o][1].type !== f.content; )
                    c[o][1].type === f.chunkText && (c[o][1]._isInFirstContentOfListItem = !0,
                    o++);
            if (r[0] === "enter")
                r[1].contentType && (Object.assign(t, Hl(l, n)),
                n = t[n],
                u = !0);
            else if (r[1]._container) {
                for (o = n,
                i = void 0; o--; )
                    if (s = l.get(o),
                    s[1].type === f.lineEnding || s[1].type === f.lineEndingBlank)
                        s[0] === "enter" && (i && (l.get(i)[1].type = f.lineEndingBlank),
                        s[1].type = f.lineEnding,
                        i = o);
                    else if (!(s[1].type === f.linePrefix || s[1].type === f.listItemIndent))
                        break;
                i && (r[1].end = {
                    ...l.get(i)[1].start
                },
                a = l.slice(i, n),
                a.unshift(r),
                l.splice(i, n - i + 1, a))
            }
        }
        return Re(e, 0, Number.POSITIVE_INFINITY, l.slice(0)),
        !u
    }
    function Hl(e, t) {
        const n = e.get(t)[1]
          , r = e.get(t)[2];
        let i = t - 1;
        const o = [];
        b(n.contentType, "expected `contentType` on subtokens");
        let s = n._tokenizer;
        s || (s = r.parser[n.contentType](n.start),
        n._contentTypeTextTrailing && (s._contentTypeTextTrailing = !0));
        const a = s.events
          , c = []
          , u = {};
        let l, h, d = -1, m = n, x = 0, k = 0;
        const _ = [k];
        for (; m; ) {
            for (; e.get(++i)[1] !== m; )
                ;
            b(!h || m.previous === h, "expected previous to match"),
            b(!h || h.next === m, "expected next to match"),
            o.push(i),
            m._tokenizer || (l = r.sliceStream(m),
            m.next || l.push(p.eof),
            h && s.defineSkip(m.start),
            m._isInFirstContentOfListItem && (s._gfmTasklistFirstContentOfListItem = !0),
            s.write(l),
            m._isInFirstContentOfListItem && (s._gfmTasklistFirstContentOfListItem = void 0)),
            h = m,
            m = m.next
        }
        for (m = n; ++d < a.length; )
            a[d][0] === "exit" && a[d - 1][0] === "enter" && a[d][1].type === a[d - 1][1].type && a[d][1].start.line !== a[d][1].end.line && (b(m, "expected a current token"),
            k = d + 1,
            _.push(k),
            m._tokenizer = void 0,
            m.previous = void 0,
            m = m.next);
        for (s.events = [],
        m ? (m._tokenizer = void 0,
        m.previous = void 0,
        b(!m.next, "expected no next token")) : _.pop(),
        d = _.length; d--; ) {
            const S = a.slice(_[d], _[d + 1])
              , F = o.pop();
            b(F !== void 0, "expected a start position when splicing"),
            c.push([F, F + S.length - 1]),
            e.splice(F, 2, S)
        }
        for (c.reverse(),
        d = -1; ++d < c.length; )
            u[x + c[d][0]] = x + c[d][1],
            x += c[d][1] - c[d][0] - 1;
        return u
    }
    const Vl = {
        resolve: Wl,
        tokenize: Jl
    }
      , $l = {
        partial: !0,
        tokenize: Xl
    };
    function Wl(e) {
        return $i(e),
        e
    }
    function Jl(e, t) {
        let n;
        return r;
        function r(a) {
            return b(a !== p.eof && !R(a), "expected no eof or eol"),
            e.enter(f.content),
            n = e.enter(f.chunkContent, {
                contentType: L.contentTypeContent
            }),
            i(a)
        }
        function i(a) {
            return a === p.eof ? o(a) : R(a) ? e.check($l, s, o)(a) : (e.consume(a),
            i)
        }
        function o(a) {
            return e.exit(f.chunkContent),
            e.exit(f.content),
            t(a)
        }
        function s(a) {
            return b(R(a), "expected eol"),
            e.consume(a),
            e.exit(f.chunkContent),
            b(n, "expected previous token"),
            n.next = e.enter(f.chunkContent, {
                contentType: L.contentTypeContent,
                previous: n
            }),
            n = n.next,
            i
        }
    }
    function Xl(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return b(R(s), "expected a line ending"),
            e.exit(f.chunkContent),
            e.enter(f.lineEnding),
            e.consume(s),
            e.exit(f.lineEnding),
            ee(e, o, f.linePrefix)
        }
        function o(s) {
            if (s === p.eof || R(s))
                return n(s);
            b(r.parser.constructs.disable.null, "expected `disable.null` to be populated");
            const a = r.events[r.events.length - 1];
            return !r.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === f.linePrefix && a[2].sliceSerialize(a[1], !0).length >= L.tabSize ? t(s) : e.interrupt(r.parser.constructs.flow, n, t)(s)
        }
    }
    function Wi(e, t, n, r, i, o, s, a, c) {
        const u = c || Number.POSITIVE_INFINITY;
        let l = 0;
        return h;
        function h(S) {
            return S === p.lessThan ? (e.enter(r),
            e.enter(i),
            e.enter(o),
            e.consume(S),
            e.exit(o),
            d) : S === p.eof || S === p.space || S === p.rightParenthesis || Hn(S) ? n(S) : (e.enter(r),
            e.enter(s),
            e.enter(a),
            e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            k(S))
        }
        function d(S) {
            return S === p.greaterThan ? (e.enter(o),
            e.consume(S),
            e.exit(o),
            e.exit(i),
            e.exit(r),
            t) : (e.enter(a),
            e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            m(S))
        }
        function m(S) {
            return S === p.greaterThan ? (e.exit(f.chunkString),
            e.exit(a),
            d(S)) : S === p.eof || S === p.lessThan || R(S) ? n(S) : (e.consume(S),
            S === p.backslash ? x : m)
        }
        function x(S) {
            return S === p.lessThan || S === p.greaterThan || S === p.backslash ? (e.consume(S),
            m) : m(S)
        }
        function k(S) {
            return !l && (S === p.eof || S === p.rightParenthesis || xe(S)) ? (e.exit(f.chunkString),
            e.exit(a),
            e.exit(s),
            e.exit(r),
            t(S)) : l < u && S === p.leftParenthesis ? (e.consume(S),
            l++,
            k) : S === p.rightParenthesis ? (e.consume(S),
            l--,
            k) : S === p.eof || S === p.space || S === p.leftParenthesis || Hn(S) ? n(S) : (e.consume(S),
            S === p.backslash ? _ : k)
        }
        function _(S) {
            return S === p.leftParenthesis || S === p.rightParenthesis || S === p.backslash ? (e.consume(S),
            k) : k(S)
        }
    }
    function Ji(e, t, n, r, i, o) {
        const s = this;
        let a = 0, c;
        return u;
        function u(m) {
            return b(m === p.leftSquareBracket, "expected `[`"),
            e.enter(r),
            e.enter(i),
            e.consume(m),
            e.exit(i),
            e.enter(o),
            l
        }
        function l(m) {
            return a > L.linkReferenceSizeMax || m === p.eof || m === p.leftSquareBracket || m === p.rightSquareBracket && !c || m === p.caret && !a && "_hiddenFootnoteSupport"in s.parser.constructs ? n(m) : m === p.rightSquareBracket ? (e.exit(o),
            e.enter(i),
            e.consume(m),
            e.exit(i),
            e.exit(r),
            t) : R(m) ? (e.enter(f.lineEnding),
            e.consume(m),
            e.exit(f.lineEnding),
            l) : (e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            h(m))
        }
        function h(m) {
            return m === p.eof || m === p.leftSquareBracket || m === p.rightSquareBracket || R(m) || a++ > L.linkReferenceSizeMax ? (e.exit(f.chunkString),
            l(m)) : (e.consume(m),
            c || (c = !X(m)),
            m === p.backslash ? d : h)
        }
        function d(m) {
            return m === p.leftSquareBracket || m === p.backslash || m === p.rightSquareBracket ? (e.consume(m),
            a++,
            h) : h(m)
        }
    }
    function Xi(e, t, n, r, i, o) {
        let s;
        return a;
        function a(d) {
            return d === p.quotationMark || d === p.apostrophe || d === p.leftParenthesis ? (e.enter(r),
            e.enter(i),
            e.consume(d),
            e.exit(i),
            s = d === p.leftParenthesis ? p.rightParenthesis : d,
            c) : n(d)
        }
        function c(d) {
            return d === s ? (e.enter(i),
            e.consume(d),
            e.exit(i),
            e.exit(r),
            t) : (e.enter(o),
            u(d))
        }
        function u(d) {
            return d === s ? (e.exit(o),
            c(s)) : d === p.eof ? n(d) : R(d) ? (e.enter(f.lineEnding),
            e.consume(d),
            e.exit(f.lineEnding),
            ee(e, u, f.linePrefix)) : (e.enter(f.chunkString, {
                contentType: L.contentTypeString
            }),
            l(d))
        }
        function l(d) {
            return d === s || d === p.eof || R(d) ? (e.exit(f.chunkString),
            u(d)) : (e.consume(d),
            d === p.backslash ? h : l)
        }
        function h(d) {
            return d === s || d === p.backslash ? (e.consume(d),
            l) : l(d)
        }
    }
    function Pt(e, t) {
        let n;
        return r;
        function r(i) {
            return R(i) ? (e.enter(f.lineEnding),
            e.consume(i),
            e.exit(f.lineEnding),
            n = !0,
            r) : X(i) ? ee(e, r, n ? f.linePrefix : f.lineSuffix)(i) : t(i)
        }
    }
    const Kl = {
        name: "definition",
        tokenize: Yl
    }
      , Gl = {
        partial: !0,
        tokenize: Ql
    };
    function Yl(e, t, n) {
        const r = this;
        let i;
        return o;
        function o(m) {
            return e.enter(f.definition),
            s(m)
        }
        function s(m) {
            return b(m === p.leftSquareBracket, "expected `[`"),
            Ji.call(r, e, a, n, f.definitionLabel, f.definitionLabelMarker, f.definitionLabelString)(m)
        }
        function a(m) {
            return i = ht(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)),
            m === p.colon ? (e.enter(f.definitionMarker),
            e.consume(m),
            e.exit(f.definitionMarker),
            c) : n(m)
        }
        function c(m) {
            return xe(m) ? Pt(e, u)(m) : u(m)
        }
        function u(m) {
            return Wi(e, l, n, f.definitionDestination, f.definitionDestinationLiteral, f.definitionDestinationLiteralMarker, f.definitionDestinationRaw, f.definitionDestinationString)(m)
        }
        function l(m) {
            return e.attempt(Gl, h, h)(m)
        }
        function h(m) {
            return X(m) ? ee(e, d, f.whitespace)(m) : d(m)
        }
        function d(m) {
            return m === p.eof || R(m) ? (e.exit(f.definition),
            r.parser.defined.push(i),
            t(m)) : n(m)
        }
    }
    function Ql(e, t, n) {
        return r;
        function r(a) {
            return xe(a) ? Pt(e, i)(a) : n(a)
        }
        function i(a) {
            return Xi(e, o, n, f.definitionTitle, f.definitionTitleMarker, f.definitionTitleString)(a)
        }
        function o(a) {
            return X(a) ? ee(e, s, f.whitespace)(a) : s(a)
        }
        function s(a) {
            return a === p.eof || R(a) ? t(a) : n(a)
        }
    }
    const Zl = {
        name: "hardBreakEscape",
        tokenize: eu
    };
    function eu(e, t, n) {
        return r;
        function r(o) {
            return b(o === p.backslash, "expected `\\`"),
            e.enter(f.hardBreakEscape),
            e.consume(o),
            i
        }
        function i(o) {
            return R(o) ? (e.exit(f.hardBreakEscape),
            t(o)) : n(o)
        }
    }
    const tu = {
        name: "headingAtx",
        resolve: nu,
        tokenize: ru
    };
    function nu(e, t) {
        let n = e.length - 2, r = 3, i, o;
        return e[r][1].type === f.whitespace && (r += 2),
        n - 2 > r && e[n][1].type === f.whitespace && (n -= 2),
        e[n][1].type === f.atxHeadingSequence && (r === n - 1 || n - 4 > r && e[n - 2][1].type === f.whitespace) && (n -= r + 1 === n ? 2 : 4),
        n > r && (i = {
            type: f.atxHeadingText,
            start: e[r][1].start,
            end: e[n][1].end
        },
        o = {
            type: f.chunkText,
            start: e[r][1].start,
            end: e[n][1].end,
            contentType: L.contentTypeText
        },
        Re(e, r, n - r + 1, [["enter", i, t], ["enter", o, t], ["exit", o, t], ["exit", i, t]])),
        e
    }
    function ru(e, t, n) {
        let r = 0;
        return i;
        function i(l) {
            return e.enter(f.atxHeading),
            o(l)
        }
        function o(l) {
            return b(l === p.numberSign, "expected `#`"),
            e.enter(f.atxHeadingSequence),
            s(l)
        }
        function s(l) {
            return l === p.numberSign && r++ < L.atxHeadingOpeningFenceSizeMax ? (e.consume(l),
            s) : l === p.eof || xe(l) ? (e.exit(f.atxHeadingSequence),
            a(l)) : n(l)
        }
        function a(l) {
            return l === p.numberSign ? (e.enter(f.atxHeadingSequence),
            c(l)) : l === p.eof || R(l) ? (e.exit(f.atxHeading),
            t(l)) : X(l) ? ee(e, a, f.whitespace)(l) : (e.enter(f.atxHeadingText),
            u(l))
        }
        function c(l) {
            return l === p.numberSign ? (e.consume(l),
            c) : (e.exit(f.atxHeadingSequence),
            a(l))
        }
        function u(l) {
            return l === p.eof || l === p.numberSign || xe(l) ? (e.exit(f.atxHeadingText),
            a(l)) : (e.consume(l),
            u)
        }
    }
    const iu = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"]
      , Ki = ["pre", "script", "style", "textarea"]
      , ou = {
        concrete: !0,
        name: "htmlFlow",
        resolveTo: lu,
        tokenize: uu
    }
      , su = {
        partial: !0,
        tokenize: fu
    }
      , au = {
        partial: !0,
        tokenize: cu
    };
    function lu(e) {
        let t = e.length;
        for (; t-- && !(e[t][0] === "enter" && e[t][1].type === f.htmlFlow); )
            ;
        return t > 1 && e[t - 2][1].type === f.linePrefix && (e[t][1].start = e[t - 2][1].start,
        e[t + 1][1].start = e[t - 2][1].start,
        e.splice(t - 2, 2)),
        e
    }
    function uu(e, t, n) {
        const r = this;
        let i, o, s, a, c;
        return u;
        function u(y) {
            return l(y)
        }
        function l(y) {
            return b(y === p.lessThan, "expected `<`"),
            e.enter(f.htmlFlow),
            e.enter(f.htmlFlowData),
            e.consume(y),
            h
        }
        function h(y) {
            return y === p.exclamationMark ? (e.consume(y),
            d) : y === p.slash ? (e.consume(y),
            o = !0,
            k) : y === p.questionMark ? (e.consume(y),
            i = L.htmlInstruction,
            r.interrupt ? t : g) : De(y) ? (b(y !== null),
            e.consume(y),
            s = String.fromCharCode(y),
            _) : n(y)
        }
        function d(y) {
            return y === p.dash ? (e.consume(y),
            i = L.htmlComment,
            m) : y === p.leftSquareBracket ? (e.consume(y),
            i = L.htmlCdata,
            a = 0,
            x) : De(y) ? (e.consume(y),
            i = L.htmlDeclaration,
            r.interrupt ? t : g) : n(y)
        }
        function m(y) {
            return y === p.dash ? (e.consume(y),
            r.interrupt ? t : g) : n(y)
        }
        function x(y) {
            const de = L.cdataOpeningString;
            return y === de.charCodeAt(a++) ? (e.consume(y),
            a === de.length ? r.interrupt ? t : Y : x) : n(y)
        }
        function k(y) {
            return De(y) ? (b(y !== null),
            e.consume(y),
            s = String.fromCharCode(y),
            _) : n(y)
        }
        function _(y) {
            if (y === p.eof || y === p.slash || y === p.greaterThan || xe(y)) {
                const de = y === p.slash
                  , Ke = s.toLowerCase();
                return !de && !o && Ki.includes(Ke) ? (i = L.htmlRaw,
                r.interrupt ? t(y) : Y(y)) : iu.includes(s.toLowerCase()) ? (i = L.htmlBasic,
                de ? (e.consume(y),
                S) : r.interrupt ? t(y) : Y(y)) : (i = L.htmlComplete,
                r.interrupt && !r.parser.lazy[r.now().line] ? n(y) : o ? F(y) : P(y))
            }
            return y === p.dash || Te(y) ? (e.consume(y),
            s += String.fromCharCode(y),
            _) : n(y)
        }
        function S(y) {
            return y === p.greaterThan ? (e.consume(y),
            r.interrupt ? t : Y) : n(y)
        }
        function F(y) {
            return X(y) ? (e.consume(y),
            F) : G(y)
        }
        function P(y) {
            return y === p.slash ? (e.consume(y),
            G) : y === p.colon || y === p.underscore || De(y) ? (e.consume(y),
            V) : X(y) ? (e.consume(y),
            P) : G(y)
        }
        function V(y) {
            return y === p.dash || y === p.dot || y === p.colon || y === p.underscore || Te(y) ? (e.consume(y),
            V) : B(y)
        }
        function B(y) {
            return y === p.equalsTo ? (e.consume(y),
            N) : X(y) ? (e.consume(y),
            B) : P(y)
        }
        function N(y) {
            return y === p.eof || y === p.lessThan || y === p.equalsTo || y === p.greaterThan || y === p.graveAccent ? n(y) : y === p.quotationMark || y === p.apostrophe ? (e.consume(y),
            c = y,
            U) : X(y) ? (e.consume(y),
            N) : K(y)
        }
        function U(y) {
            return y === c ? (e.consume(y),
            c = null,
            j) : y === p.eof || R(y) ? n(y) : (e.consume(y),
            U)
        }
        function K(y) {
            return y === p.eof || y === p.quotationMark || y === p.apostrophe || y === p.slash || y === p.lessThan || y === p.equalsTo || y === p.greaterThan || y === p.graveAccent || xe(y) ? B(y) : (e.consume(y),
            K)
        }
        function j(y) {
            return y === p.slash || y === p.greaterThan || X(y) ? P(y) : n(y)
        }
        function G(y) {
            return y === p.greaterThan ? (e.consume(y),
            he) : n(y)
        }
        function he(y) {
            return y === p.eof || R(y) ? Y(y) : X(y) ? (e.consume(y),
            he) : n(y)
        }
        function Y(y) {
            return y === p.dash && i === L.htmlComment ? (e.consume(y),
            Q) : y === p.lessThan && i === L.htmlRaw ? (e.consume(y),
            re) : y === p.greaterThan && i === L.htmlDeclaration ? (e.consume(y),
            ce) : y === p.questionMark && i === L.htmlInstruction ? (e.consume(y),
            g) : y === p.rightSquareBracket && i === L.htmlCdata ? (e.consume(y),
            Ae) : R(y) && (i === L.htmlBasic || i === L.htmlComplete) ? (e.exit(f.htmlFlowData),
            e.check(su, Se, v)(y)) : y === p.eof || R(y) ? (e.exit(f.htmlFlowData),
            v(y)) : (e.consume(y),
            Y)
        }
        function v(y) {
            return e.check(au, O, Se)(y)
        }
        function O(y) {
            return b(R(y)),
            e.enter(f.lineEnding),
            e.consume(y),
            e.exit(f.lineEnding),
            z
        }
        function z(y) {
            return y === p.eof || R(y) ? v(y) : (e.enter(f.htmlFlowData),
            Y(y))
        }
        function Q(y) {
            return y === p.dash ? (e.consume(y),
            g) : Y(y)
        }
        function re(y) {
            return y === p.slash ? (e.consume(y),
            s = "",
            we) : Y(y)
        }
        function we(y) {
            if (y === p.greaterThan) {
                const de = s.toLowerCase();
                return Ki.includes(de) ? (e.consume(y),
                ce) : Y(y)
            }
            return De(y) && s.length < L.htmlRawSizeMax ? (b(y !== null),
            e.consume(y),
            s += String.fromCharCode(y),
            we) : Y(y)
        }
        function Ae(y) {
            return y === p.rightSquareBracket ? (e.consume(y),
            g) : Y(y)
        }
        function g(y) {
            return y === p.greaterThan ? (e.consume(y),
            ce) : y === p.dash && i === L.htmlComment ? (e.consume(y),
            g) : Y(y)
        }
        function ce(y) {
            return y === p.eof || R(y) ? (e.exit(f.htmlFlowData),
            Se(y)) : (e.consume(y),
            ce)
        }
        function Se(y) {
            return e.exit(f.htmlFlow),
            t(y)
        }
    }
    function cu(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return R(s) ? (e.enter(f.lineEnding),
            e.consume(s),
            e.exit(f.lineEnding),
            o) : n(s)
        }
        function o(s) {
            return r.parser.lazy[r.now().line] ? n(s) : t(s)
        }
    }
    function fu(e, t, n) {
        return r;
        function r(i) {
            return b(R(i), "expected a line ending"),
            e.enter(f.lineEnding),
            e.consume(i),
            e.exit(f.lineEnding),
            e.attempt(Yt, t, n)
        }
    }
    const pu = {
        name: "htmlText",
        tokenize: hu
    };
    function hu(e, t, n) {
        const r = this;
        let i, o, s;
        return a;
        function a(g) {
            return b(g === p.lessThan, "expected `<`"),
            e.enter(f.htmlText),
            e.enter(f.htmlTextData),
            e.consume(g),
            c
        }
        function c(g) {
            return g === p.exclamationMark ? (e.consume(g),
            u) : g === p.slash ? (e.consume(g),
            B) : g === p.questionMark ? (e.consume(g),
            P) : De(g) ? (e.consume(g),
            K) : n(g)
        }
        function u(g) {
            return g === p.dash ? (e.consume(g),
            l) : g === p.leftSquareBracket ? (e.consume(g),
            o = 0,
            x) : De(g) ? (e.consume(g),
            F) : n(g)
        }
        function l(g) {
            return g === p.dash ? (e.consume(g),
            m) : n(g)
        }
        function h(g) {
            return g === p.eof ? n(g) : g === p.dash ? (e.consume(g),
            d) : R(g) ? (s = h,
            re(g)) : (e.consume(g),
            h)
        }
        function d(g) {
            return g === p.dash ? (e.consume(g),
            m) : h(g)
        }
        function m(g) {
            return g === p.greaterThan ? Q(g) : g === p.dash ? d(g) : h(g)
        }
        function x(g) {
            const ce = L.cdataOpeningString;
            return g === ce.charCodeAt(o++) ? (e.consume(g),
            o === ce.length ? k : x) : n(g)
        }
        function k(g) {
            return g === p.eof ? n(g) : g === p.rightSquareBracket ? (e.consume(g),
            _) : R(g) ? (s = k,
            re(g)) : (e.consume(g),
            k)
        }
        function _(g) {
            return g === p.rightSquareBracket ? (e.consume(g),
            S) : k(g)
        }
        function S(g) {
            return g === p.greaterThan ? Q(g) : g === p.rightSquareBracket ? (e.consume(g),
            S) : k(g)
        }
        function F(g) {
            return g === p.eof || g === p.greaterThan ? Q(g) : R(g) ? (s = F,
            re(g)) : (e.consume(g),
            F)
        }
        function P(g) {
            return g === p.eof ? n(g) : g === p.questionMark ? (e.consume(g),
            V) : R(g) ? (s = P,
            re(g)) : (e.consume(g),
            P)
        }
        function V(g) {
            return g === p.greaterThan ? Q(g) : P(g)
        }
        function B(g) {
            return De(g) ? (e.consume(g),
            N) : n(g)
        }
        function N(g) {
            return g === p.dash || Te(g) ? (e.consume(g),
            N) : U(g)
        }
        function U(g) {
            return R(g) ? (s = U,
            re(g)) : X(g) ? (e.consume(g),
            U) : Q(g)
        }
        function K(g) {
            return g === p.dash || Te(g) ? (e.consume(g),
            K) : g === p.slash || g === p.greaterThan || xe(g) ? j(g) : n(g)
        }
        function j(g) {
            return g === p.slash ? (e.consume(g),
            Q) : g === p.colon || g === p.underscore || De(g) ? (e.consume(g),
            G) : R(g) ? (s = j,
            re(g)) : X(g) ? (e.consume(g),
            j) : Q(g)
        }
        function G(g) {
            return g === p.dash || g === p.dot || g === p.colon || g === p.underscore || Te(g) ? (e.consume(g),
            G) : he(g)
        }
        function he(g) {
            return g === p.equalsTo ? (e.consume(g),
            Y) : R(g) ? (s = he,
            re(g)) : X(g) ? (e.consume(g),
            he) : j(g)
        }
        function Y(g) {
            return g === p.eof || g === p.lessThan || g === p.equalsTo || g === p.greaterThan || g === p.graveAccent ? n(g) : g === p.quotationMark || g === p.apostrophe ? (e.consume(g),
            i = g,
            v) : R(g) ? (s = Y,
            re(g)) : X(g) ? (e.consume(g),
            Y) : (e.consume(g),
            O)
        }
        function v(g) {
            return g === i ? (e.consume(g),
            i = void 0,
            z) : g === p.eof ? n(g) : R(g) ? (s = v,
            re(g)) : (e.consume(g),
            v)
        }
        function O(g) {
            return g === p.eof || g === p.quotationMark || g === p.apostrophe || g === p.lessThan || g === p.equalsTo || g === p.graveAccent ? n(g) : g === p.slash || g === p.greaterThan || xe(g) ? j(g) : (e.consume(g),
            O)
        }
        function z(g) {
            return g === p.slash || g === p.greaterThan || xe(g) ? j(g) : n(g)
        }
        function Q(g) {
            return g === p.greaterThan ? (e.consume(g),
            e.exit(f.htmlTextData),
            e.exit(f.htmlText),
            t) : n(g)
        }
        function re(g) {
            return b(s, "expected return state"),
            b(R(g), "expected eol"),
            e.exit(f.htmlTextData),
            e.enter(f.lineEnding),
            e.consume(g),
            e.exit(f.lineEnding),
            we
        }
        function we(g) {
            return b(r.parser.constructs.disable.null, "expected `disable.null` to be populated"),
            X(g) ? ee(e, Ae, f.linePrefix, r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize)(g) : Ae(g)
        }
        function Ae(g) {
            return e.enter(f.htmlTextData),
            s(g)
        }
    }
    const Xn = {
        name: "labelEnd",
        resolveAll: yu,
        resolveTo: bu,
        tokenize: xu
    }
      , du = {
        tokenize: ku
    }
      , mu = {
        tokenize: wu
    }
      , gu = {
        tokenize: Su
    };
    function yu(e) {
        let t = -1;
        const n = [];
        for (; ++t < e.length; ) {
            const r = e[t][1];
            if (n.push(e[t]),
            r.type === f.labelImage || r.type === f.labelLink || r.type === f.labelEnd) {
                const i = r.type === f.labelImage ? 4 : 2;
                r.type = f.data,
                t += i
            }
        }
        return e.length !== n.length && Re(e, 0, e.length, n),
        e
    }
    function bu(e, t) {
        let n = e.length, r = 0, i, o, s, a;
        for (; n--; )
            if (i = e[n][1],
            o) {
                if (i.type === f.link || i.type === f.labelLink && i._inactive)
                    break;
                e[n][0] === "enter" && i.type === f.labelLink && (i._inactive = !0)
            } else if (s) {
                if (e[n][0] === "enter" && (i.type === f.labelImage || i.type === f.labelLink) && !i._balanced && (o = n,
                i.type !== f.labelLink)) {
                    r = 2;
                    break
                }
            } else
                i.type === f.labelEnd && (s = n);
        b(o !== void 0, "`open` is supposed to be found"),
        b(s !== void 0, "`close` is supposed to be found");
        const c = {
            type: e[o][1].type === f.labelLink ? f.link : f.image,
            start: {
                ...e[o][1].start
            },
            end: {
                ...e[e.length - 1][1].end
            }
        }
          , u = {
            type: f.label,
            start: {
                ...e[o][1].start
            },
            end: {
                ...e[s][1].end
            }
        }
          , l = {
            type: f.labelText,
            start: {
                ...e[o + r + 2][1].end
            },
            end: {
                ...e[s - 2][1].start
            }
        };
        return a = [["enter", c, t], ["enter", u, t]],
        a = Ne(a, e.slice(o + 1, o + r + 3)),
        a = Ne(a, [["enter", l, t]]),
        b(t.parser.constructs.insideSpan.null, "expected `insideSpan.null` to be populated"),
        a = Ne(a, $n(t.parser.constructs.insideSpan.null, e.slice(o + r + 4, s - 3), t)),
        a = Ne(a, [["exit", l, t], e[s - 2], e[s - 1], ["exit", u, t]]),
        a = Ne(a, e.slice(s + 1)),
        a = Ne(a, [["exit", c, t]]),
        Re(e, o, e.length, a),
        e
    }
    function xu(e, t, n) {
        const r = this;
        let i = r.events.length, o, s;
        for (; i--; )
            if ((r.events[i][1].type === f.labelImage || r.events[i][1].type === f.labelLink) && !r.events[i][1]._balanced) {
                o = r.events[i][1];
                break
            }
        return a;
        function a(d) {
            return b(d === p.rightSquareBracket, "expected `]`"),
            o ? o._inactive ? h(d) : (s = r.parser.defined.includes(ht(r.sliceSerialize({
                start: o.end,
                end: r.now()
            }))),
            e.enter(f.labelEnd),
            e.enter(f.labelMarker),
            e.consume(d),
            e.exit(f.labelMarker),
            e.exit(f.labelEnd),
            c) : n(d)
        }
        function c(d) {
            return d === p.leftParenthesis ? e.attempt(du, l, s ? l : h)(d) : d === p.leftSquareBracket ? e.attempt(mu, l, s ? u : h)(d) : s ? l(d) : h(d)
        }
        function u(d) {
            return e.attempt(gu, l, h)(d)
        }
        function l(d) {
            return t(d)
        }
        function h(d) {
            return o._balanced = !0,
            n(d)
        }
    }
    function ku(e, t, n) {
        return r;
        function r(h) {
            return b(h === p.leftParenthesis, "expected left paren"),
            e.enter(f.resource),
            e.enter(f.resourceMarker),
            e.consume(h),
            e.exit(f.resourceMarker),
            i
        }
        function i(h) {
            return xe(h) ? Pt(e, o)(h) : o(h)
        }
        function o(h) {
            return h === p.rightParenthesis ? l(h) : Wi(e, s, a, f.resourceDestination, f.resourceDestinationLiteral, f.resourceDestinationLiteralMarker, f.resourceDestinationRaw, f.resourceDestinationString, L.linkResourceDestinationBalanceMax)(h)
        }
        function s(h) {
            return xe(h) ? Pt(e, c)(h) : l(h)
        }
        function a(h) {
            return n(h)
        }
        function c(h) {
            return h === p.quotationMark || h === p.apostrophe || h === p.leftParenthesis ? Xi(e, u, n, f.resourceTitle, f.resourceTitleMarker, f.resourceTitleString)(h) : l(h)
        }
        function u(h) {
            return xe(h) ? Pt(e, l)(h) : l(h)
        }
        function l(h) {
            return h === p.rightParenthesis ? (e.enter(f.resourceMarker),
            e.consume(h),
            e.exit(f.resourceMarker),
            e.exit(f.resource),
            t) : n(h)
        }
    }
    function wu(e, t, n) {
        const r = this;
        return i;
        function i(a) {
            return b(a === p.leftSquareBracket, "expected left bracket"),
            Ji.call(r, e, o, s, f.reference, f.referenceMarker, f.referenceString)(a)
        }
        function o(a) {
            return r.parser.defined.includes(ht(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(a) : n(a)
        }
        function s(a) {
            return n(a)
        }
    }
    function Su(e, t, n) {
        return r;
        function r(o) {
            return b(o === p.leftSquareBracket, "expected left bracket"),
            e.enter(f.reference),
            e.enter(f.referenceMarker),
            e.consume(o),
            e.exit(f.referenceMarker),
            i
        }
        function i(o) {
            return o === p.rightSquareBracket ? (e.enter(f.referenceMarker),
            e.consume(o),
            e.exit(f.referenceMarker),
            e.exit(f.reference),
            t) : n(o)
        }
    }
    const Cu = {
        name: "labelStartImage",
        resolveAll: Xn.resolveAll,
        tokenize: Eu
    };
    function Eu(e, t, n) {
        const r = this;
        return i;
        function i(a) {
            return b(a === p.exclamationMark, "expected `!`"),
            e.enter(f.labelImage),
            e.enter(f.labelImageMarker),
            e.consume(a),
            e.exit(f.labelImageMarker),
            o
        }
        function o(a) {
            return a === p.leftSquareBracket ? (e.enter(f.labelMarker),
            e.consume(a),
            e.exit(f.labelMarker),
            e.exit(f.labelImage),
            s) : n(a)
        }
        function s(a) {
            return a === p.caret && "_hiddenFootnoteSupport"in r.parser.constructs ? n(a) : t(a)
        }
    }
    const _u = {
        name: "labelStartLink",
        resolveAll: Xn.resolveAll,
        tokenize: Tu
    };
    function Tu(e, t, n) {
        const r = this;
        return i;
        function i(s) {
            return b(s === p.leftSquareBracket, "expected `[`"),
            e.enter(f.labelLink),
            e.enter(f.labelMarker),
            e.consume(s),
            e.exit(f.labelMarker),
            e.exit(f.labelLink),
            o
        }
        function o(s) {
            return s === p.caret && "_hiddenFootnoteSupport"in r.parser.constructs ? n(s) : t(s)
        }
    }
    const Kn = {
        name: "lineEnding",
        tokenize: Nu
    };
    function Nu(e, t) {
        return n;
        function n(r) {
            return b(R(r), "expected eol"),
            e.enter(f.lineEnding),
            e.consume(r),
            e.exit(f.lineEnding),
            ee(e, t, f.linePrefix)
        }
    }
    const Qt = {
        name: "thematicBreak",
        tokenize: vu
    };
    function vu(e, t, n) {
        let r = 0, i;
        return o;
        function o(u) {
            return e.enter(f.thematicBreak),
            s(u)
        }
        function s(u) {
            return b(u === p.asterisk || u === p.dash || u === p.underscore, "expected `*`, `-`, or `_`"),
            i = u,
            a(u)
        }
        function a(u) {
            return u === i ? (e.enter(f.thematicBreakSequence),
            c(u)) : r >= L.thematicBreakMarkerCountMin && (u === p.eof || R(u)) ? (e.exit(f.thematicBreak),
            t(u)) : n(u)
        }
        function c(u) {
            return u === i ? (e.consume(u),
            r++,
            c) : (e.exit(f.thematicBreakSequence),
            X(u) ? ee(e, a, f.whitespace)(u) : a(u))
        }
    }
    const ke = {
        continuation: {
            tokenize: Fu
        },
        exit: Lu,
        name: "list",
        tokenize: Pu
    }
      , Iu = {
        partial: !0,
        tokenize: Mu
    }
      , Au = {
        partial: !0,
        tokenize: Ou
    };
    function Pu(e, t, n) {
        const r = this
          , i = r.events[r.events.length - 1];
        let o = i && i[1].type === f.linePrefix ? i[2].sliceSerialize(i[1], !0).length : 0
          , s = 0;
        return a;
        function a(m) {
            b(r.containerState, "expected state");
            const x = r.containerState.type || (m === p.asterisk || m === p.plusSign || m === p.dash ? f.listUnordered : f.listOrdered);
            if (x === f.listUnordered ? !r.containerState.marker || m === r.containerState.marker : Vn(m)) {
                if (r.containerState.type || (r.containerState.type = x,
                e.enter(x, {
                    _container: !0
                })),
                x === f.listUnordered)
                    return e.enter(f.listItemPrefix),
                    m === p.asterisk || m === p.dash ? e.check(Qt, n, u)(m) : u(m);
                if (!r.interrupt || m === p.digit1)
                    return e.enter(f.listItemPrefix),
                    e.enter(f.listItemValue),
                    c(m)
            }
            return n(m)
        }
        function c(m) {
            return b(r.containerState, "expected state"),
            Vn(m) && ++s < L.listItemValueSizeMax ? (e.consume(m),
            c) : (!r.interrupt || s < 2) && (r.containerState.marker ? m === r.containerState.marker : m === p.rightParenthesis || m === p.dot) ? (e.exit(f.listItemValue),
            u(m)) : n(m)
        }
        function u(m) {
            return b(r.containerState, "expected state"),
            b(m !== p.eof, "eof (`null`) is not a marker"),
            e.enter(f.listItemMarker),
            e.consume(m),
            e.exit(f.listItemMarker),
            r.containerState.marker = r.containerState.marker || m,
            e.check(Yt, r.interrupt ? n : l, e.attempt(Iu, d, h))
        }
        function l(m) {
            return b(r.containerState, "expected state"),
            r.containerState.initialBlankLine = !0,
            o++,
            d(m)
        }
        function h(m) {
            return X(m) ? (e.enter(f.listItemPrefixWhitespace),
            e.consume(m),
            e.exit(f.listItemPrefixWhitespace),
            d) : n(m)
        }
        function d(m) {
            return b(r.containerState, "expected state"),
            r.containerState.size = o + r.sliceSerialize(e.exit(f.listItemPrefix), !0).length,
            t(m)
        }
    }
    function Fu(e, t, n) {
        const r = this;
        return b(r.containerState, "expected state"),
        r.containerState._closeFlow = void 0,
        e.check(Yt, i, o);
        function i(a) {
            return b(r.containerState, "expected state"),
            b(typeof r.containerState.size == "number", "expected size"),
            r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine,
            ee(e, t, f.listItemIndent, r.containerState.size + 1)(a)
        }
        function o(a) {
            return b(r.containerState, "expected state"),
            r.containerState.furtherBlankLines || !X(a) ? (r.containerState.furtherBlankLines = void 0,
            r.containerState.initialBlankLine = void 0,
            s(a)) : (r.containerState.furtherBlankLines = void 0,
            r.containerState.initialBlankLine = void 0,
            e.attempt(Au, t, s)(a))
        }
        function s(a) {
            return b(r.containerState, "expected state"),
            r.containerState._closeFlow = !0,
            r.interrupt = void 0,
            b(r.parser.constructs.disable.null, "expected `disable.null` to be populated"),
            ee(e, e.attempt(ke, t, n), f.linePrefix, r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize)(a)
        }
    }
    function Ou(e, t, n) {
        const r = this;
        return b(r.containerState, "expected state"),
        b(typeof r.containerState.size == "number", "expected size"),
        ee(e, i, f.listItemIndent, r.containerState.size + 1);
        function i(o) {
            b(r.containerState, "expected state");
            const s = r.events[r.events.length - 1];
            return s && s[1].type === f.listItemIndent && s[2].sliceSerialize(s[1], !0).length === r.containerState.size ? t(o) : n(o)
        }
    }
    function Lu(e) {
        b(this.containerState, "expected state"),
        b(typeof this.containerState.type == "string", "expected type"),
        e.exit(this.containerState.type)
    }
    function Mu(e, t, n) {
        const r = this;
        return b(r.parser.constructs.disable.null, "expected `disable.null` to be populated"),
        ee(e, i, f.listItemPrefixWhitespace, r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : L.tabSize + 1);
        function i(o) {
            const s = r.events[r.events.length - 1];
            return !X(o) && s && s[1].type === f.listItemPrefixWhitespace ? t(o) : n(o)
        }
    }
    const Gi = {
        name: "setextUnderline",
        resolveTo: Ru,
        tokenize: Du
    };
    function Ru(e, t) {
        let n = e.length, r, i, o;
        for (; n--; )
            if (e[n][0] === "enter") {
                if (e[n][1].type === f.content) {
                    r = n;
                    break
                }
                e[n][1].type === f.paragraph && (i = n)
            } else
                e[n][1].type === f.content && e.splice(n, 1),
                !o && e[n][1].type === f.definition && (o = n);
        b(i !== void 0, "expected a `text` index to be found"),
        b(r !== void 0, "expected a `text` index to be found"),
        b(e[r][2] === t, "enter context should be same"),
        b(e[e.length - 1][2] === t, "enter context should be same");
        const s = {
            type: f.setextHeading,
            start: {
                ...e[r][1].start
            },
            end: {
                ...e[e.length - 1][1].end
            }
        };
        return e[i][1].type = f.setextHeadingText,
        o ? (e.splice(i, 0, ["enter", s, t]),
        e.splice(o + 1, 0, ["exit", e[r][1], t]),
        e[r][1].end = {
            ...e[o][1].end
        }) : e[r][1] = s,
        e.push(["exit", s, t]),
        e
    }
    function Du(e, t, n) {
        const r = this;
        let i;
        return o;
        function o(u) {
            let l = r.events.length, h;
            for (b(u === p.dash || u === p.equalsTo, "expected `=` or `-`"); l--; )
                if (r.events[l][1].type !== f.lineEnding && r.events[l][1].type !== f.linePrefix && r.events[l][1].type !== f.content) {
                    h = r.events[l][1].type === f.paragraph;
                    break
                }
            return !r.parser.lazy[r.now().line] && (r.interrupt || h) ? (e.enter(f.setextHeadingLine),
            i = u,
            s(u)) : n(u)
        }
        function s(u) {
            return e.enter(f.setextHeadingLineSequence),
            a(u)
        }
        function a(u) {
            return u === i ? (e.consume(u),
            a) : (e.exit(f.setextHeadingLineSequence),
            X(u) ? ee(e, c, f.lineSuffix)(u) : c(u))
        }
        function c(u) {
            return u === p.eof || R(u) ? (e.exit(f.setextHeadingLine),
            t(u)) : n(u)
        }
    }
    const zu = {
        tokenize: Bu
    };
    function Bu(e) {
        const t = this
          , n = e.attempt(Yt, r, e.attempt(this.parser.constructs.flowInitial, i, ee(e, e.attempt(this.parser.constructs.flow, i, e.attempt(Vl, i)), f.linePrefix)));
        return n;
        function r(o) {
            if (b(o === p.eof || R(o), "expected eol or eof"),
            o === p.eof) {
                e.consume(o);
                return
            }
            return e.enter(f.lineEndingBlank),
            e.consume(o),
            e.exit(f.lineEndingBlank),
            t.currentConstruct = void 0,
            n
        }
        function i(o) {
            if (b(o === p.eof || R(o), "expected eol or eof"),
            o === p.eof) {
                e.consume(o);
                return
            }
            return e.enter(f.lineEnding),
            e.consume(o),
            e.exit(f.lineEnding),
            t.currentConstruct = void 0,
            n
        }
    }
    const Uu = {
        resolveAll: Qi()
    }
      , qu = Yi("string")
      , ju = Yi("text");
    function Yi(e) {
        return {
            resolveAll: Qi(e === "text" ? Hu : void 0),
            tokenize: t
        };
        function t(n) {
            const r = this
              , i = this.parser.constructs[e]
              , o = n.attempt(i, s, a);
            return s;
            function s(l) {
                return u(l) ? o(l) : a(l)
            }
            function a(l) {
                if (l === p.eof) {
                    n.consume(l);
                    return
                }
                return n.enter(f.data),
                n.consume(l),
                c
            }
            function c(l) {
                return u(l) ? (n.exit(f.data),
                o(l)) : (n.consume(l),
                c)
            }
            function u(l) {
                if (l === p.eof)
                    return !0;
                const h = i[l];
                let d = -1;
                if (h)
                    for (b(Array.isArray(h), "expected `disable.null` to be populated"); ++d < h.length; ) {
                        const m = h[d];
                        if (!m.previous || m.previous.call(r, r.previous))
                            return !0
                    }
                return !1
            }
        }
    }
    function Qi(e) {
        return t;
        function t(n, r) {
            let i = -1, o;
            for (; ++i <= n.length; )
                o === void 0 ? n[i] && n[i][1].type === f.data && (o = i,
                i++) : (!n[i] || n[i][1].type !== f.data) && (i !== o + 2 && (n[o][1].end = n[i - 1][1].end,
                n.splice(o + 2, i - o - 2),
                i = o + 2),
                o = void 0);
            return e ? e(n, r) : n
        }
    }
    function Hu(e, t) {
        let n = 0;
        for (; ++n <= e.length; )
            if ((n === e.length || e[n][1].type === f.lineEnding) && e[n - 1][1].type === f.data) {
                const r = e[n - 1][1]
                  , i = t.sliceStream(r);
                let o = i.length, s = -1, a = 0, c;
                for (; o--; ) {
                    const u = i[o];
                    if (typeof u == "string") {
                        for (s = u.length; u.charCodeAt(s - 1) === p.space; )
                            a++,
                            s--;
                        if (s)
                            break;
                        s = -1
                    } else if (u === p.horizontalTab)
                        c = !0,
                        a++;
                    else if (u !== p.virtualSpace) {
                        o++;
                        break
                    }
                }
                if (t._contentTypeTextTrailing && n === e.length && (a = 0),
                a) {
                    const u = {
                        type: n === e.length || c || a < L.hardBreakPrefixSizeMin ? f.lineSuffix : f.hardBreakTrailing,
                        start: {
                            _bufferIndex: o ? s : r.start._bufferIndex + s,
                            _index: r.start._index + o,
                            line: r.end.line,
                            column: r.end.column - a,
                            offset: r.end.offset - a
                        },
                        end: {
                            ...r.end
                        }
                    };
                    r.end = {
                        ...u.start
                    },
                    r.start.offset === r.end.offset ? Object.assign(r, u) : (e.splice(n, 0, ["enter", u, t], ["exit", u, t]),
                    n += 2)
                }
                n++
            }
        return e
    }
    const Vu = {
        [p.asterisk]: ke,
        [p.plusSign]: ke,
        [p.dash]: ke,
        [p.digit0]: ke,
        [p.digit1]: ke,
        [p.digit2]: ke,
        [p.digit3]: ke,
        [p.digit4]: ke,
        [p.digit5]: ke,
        [p.digit6]: ke,
        [p.digit7]: ke,
        [p.digit8]: ke,
        [p.digit9]: ke,
        [p.greaterThan]: Bi
    }
      , $u = {
        [p.leftSquareBracket]: Kl
    }
      , Wu = {
        [p.horizontalTab]: Jn,
        [p.virtualSpace]: Jn,
        [p.space]: Jn
    }
      , Ju = {
        [p.numberSign]: tu,
        [p.asterisk]: Qt,
        [p.dash]: [Gi, Qt],
        [p.lessThan]: ou,
        [p.equalsTo]: Gi,
        [p.underscore]: Qt,
        [p.graveAccent]: Hi,
        [p.tilde]: Hi
    }
      , Xu = {
        [p.ampersand]: qi,
        [p.backslash]: Ui
    }
      , Ku = {
        [p.carriageReturn]: Kn,
        [p.lineFeed]: Kn,
        [p.carriageReturnLineFeed]: Kn,
        [p.exclamationMark]: Cu,
        [p.ampersand]: qi,
        [p.asterisk]: Wn,
        [p.lessThan]: [Tl, pu],
        [p.leftSquareBracket]: _u,
        [p.backslash]: [Zl, Ui],
        [p.rightSquareBracket]: Xn,
        [p.underscore]: Wn,
        [p.graveAccent]: Bl
    }
      , Gu = {
        null: [Wn, Uu]
    }
      , Yu = {
        null: [p.asterisk, p.underscore]
    }
      , Qu = Object.freeze(Object.defineProperty({
        __proto__: null,
        attentionMarkers: Yu,
        contentInitial: $u,
        disable: {
            null: []
        },
        document: Vu,
        flow: Ju,
        flowInitial: Wu,
        insideSpan: Gu,
        string: Xu,
        text: Ku
    }, Symbol.toStringTag, {
        value: "Module"
    }));
    var Zt = {
        exports: {}
    }, Gn, Zi;
    function Zu() {
        if (Zi)
            return Gn;
        Zi = 1;
        var e = 1e3
          , t = e * 60
          , n = t * 60
          , r = n * 24
          , i = r * 7
          , o = r * 365.25;
        Gn = function(l, h) {
            h = h || {};
            var d = typeof l;
            if (d === "string" && l.length > 0)
                return s(l);
            if (d === "number" && isFinite(l))
                return h.long ? c(l) : a(l);
            throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(l))
        }
        ;
        function s(l) {
            if (l = String(l),
            !(l.length > 100)) {
                var h = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(l);
                if (h) {
                    var d = parseFloat(h[1])
                      , m = (h[2] || "ms").toLowerCase();
                    switch (m) {
                    case "years":
                    case "year":
                    case "yrs":
                    case "yr":
                    case "y":
                        return d * o;
                    case "weeks":
                    case "week":
                    case "w":
                        return d * i;
                    case "days":
                    case "day":
                    case "d":
                        return d * r;
                    case "hours":
                    case "hour":
                    case "hrs":
                    case "hr":
                    case "h":
                        return d * n;
                    case "minutes":
                    case "minute":
                    case "mins":
                    case "min":
                    case "m":
                        return d * t;
                    case "seconds":
                    case "second":
                    case "secs":
                    case "sec":
                    case "s":
                        return d * e;
                    case "milliseconds":
                    case "millisecond":
                    case "msecs":
                    case "msec":
                    case "ms":
                        return d;
                    default:
                        return
                    }
                }
            }
        }
        function a(l) {
            var h = Math.abs(l);
            return h >= r ? Math.round(l / r) + "d" : h >= n ? Math.round(l / n) + "h" : h >= t ? Math.round(l / t) + "m" : h >= e ? Math.round(l / e) + "s" : l + "ms"
        }
        function c(l) {
            var h = Math.abs(l);
            return h >= r ? u(l, h, r, "day") : h >= n ? u(l, h, n, "hour") : h >= t ? u(l, h, t, "minute") : h >= e ? u(l, h, e, "second") : l + " ms"
        }
        function u(l, h, d, m) {
            var x = h >= d * 1.5;
            return Math.round(l / d) + " " + m + (x ? "s" : "")
        }
        return Gn
    }
    var Yn, eo;
    function ec() {
        if (eo)
            return Yn;
        eo = 1;
        function e(t) {
            r.debug = r,
            r.default = r,
            r.coerce = u,
            r.disable = a,
            r.enable = o,
            r.enabled = c,
            r.humanize = Zu(),
            r.destroy = l,
            Object.keys(t).forEach(h => {
                r[h] = t[h]
            }
            ),
            r.names = [],
            r.skips = [],
            r.formatters = {};
            function n(h) {
                let d = 0;
                for (let m = 0; m < h.length; m++)
                    d = (d << 5) - d + h.charCodeAt(m),
                    d |= 0;
                return r.colors[Math.abs(d) % r.colors.length]
            }
            r.selectColor = n;
            function r(h) {
                let d, m = null, x, k;
                function _(...S) {
                    if (!_.enabled)
                        return;
                    const F = _
                      , P = Number(new Date)
                      , V = P - (d || P);
                    F.diff = V,
                    F.prev = d,
                    F.curr = P,
                    d = P,
                    S[0] = r.coerce(S[0]),
                    typeof S[0] != "string" && S.unshift("%O");
                    let B = 0;
                    S[0] = S[0].replace(/%([a-zA-Z%])/g, (U, K) => {
                        if (U === "%%")
                            return "%";
                        B++;
                        const j = r.formatters[K];
                        if (typeof j == "function") {
                            const G = S[B];
                            U = j.call(F, G),
                            S.splice(B, 1),
                            B--
                        }
                        return U
                    }
                    ),
                    r.formatArgs.call(F, S),
                    (F.log || r.log).apply(F, S)
                }
                return _.namespace = h,
                _.useColors = r.useColors(),
                _.color = r.selectColor(h),
                _.extend = i,
                _.destroy = r.destroy,
                Object.defineProperty(_, "enabled", {
                    enumerable: !0,
                    configurable: !1,
                    get: () => m !== null ? m : (x !== r.namespaces && (x = r.namespaces,
                    k = r.enabled(h)),
                    k),
                    set: S => {
                        m = S
                    }
                }),
                typeof r.init == "function" && r.init(_),
                _
            }
            function i(h, d) {
                const m = r(this.namespace + (typeof d > "u" ? ":" : d) + h);
                return m.log = this.log,
                m
            }
            function o(h) {
                r.save(h),
                r.namespaces = h,
                r.names = [],
                r.skips = [];
                const d = (typeof h == "string" ? h : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
                for (const m of d)
                    m[0] === "-" ? r.skips.push(m.slice(1)) : r.names.push(m)
            }
            function s(h, d) {
                let m = 0
                  , x = 0
                  , k = -1
                  , _ = 0;
                for (; m < h.length; )
                    if (x < d.length && (d[x] === h[m] || d[x] === "*"))
                        d[x] === "*" ? (k = x,
                        _ = m,
                        x++) : (m++,
                        x++);
                    else if (k !== -1)
                        x = k + 1,
                        _++,
                        m = _;
                    else
                        return !1;
                for (; x < d.length && d[x] === "*"; )
                    x++;
                return x === d.length
            }
            function a() {
                const h = [...r.names, ...r.skips.map(d => "-" + d)].join(",");
                return r.enable(""),
                h
            }
            function c(h) {
                for (const d of r.skips)
                    if (s(h, d))
                        return !1;
                for (const d of r.names)
                    if (s(h, d))
                        return !0;
                return !1
            }
            function u(h) {
                return h instanceof Error ? h.stack || h.message : h
            }
            function l() {
                console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
            }
            return r.enable(r.load()),
            r
        }
        return Yn = e,
        Yn
    }
    var to;
    function tc() {
        return to || (to = 1,
        function(e, t) {
            t.formatArgs = r,
            t.save = i,
            t.load = o,
            t.useColors = n,
            t.storage = s(),
            t.destroy = ( () => {
                let c = !1;
                return () => {
                    c || (c = !0,
                    console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))
                }
            }
            )(),
            t.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
            function n() {
                if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
                    return !0;
                if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
                    return !1;
                let c;
                return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent && (c = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(c[1], 10) >= 31 || typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)
            }
            function r(c) {
                if (c[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + c[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff),
                !this.useColors)
                    return;
                const u = "color: " + this.color;
                c.splice(1, 0, u, "color: inherit");
                let l = 0
                  , h = 0;
                c[0].replace(/%[a-zA-Z%]/g, d => {
                    d !== "%%" && (l++,
                    d === "%c" && (h = l))
                }
                ),
                c.splice(h, 0, u)
            }
            t.log = console.debug || console.log || ( () => {}
            );
            function i(c) {
                try {
                    c ? t.storage.setItem("debug", c) : t.storage.removeItem("debug")
                } catch {}
            }
            function o() {
                let c;
                try {
                    c = t.storage.getItem("debug") || t.storage.getItem("DEBUG")
                } catch {}
                return !c && typeof process < "u" && "env"in process && (c = process.env.DEBUG),
                c
            }
            function s() {
                try {
                    return localStorage
                } catch {}
            }
            e.exports = ec()(t);
            const {formatters: a} = e.exports;
            a.j = function(c) {
                try {
                    return JSON.stringify(c)
                } catch (u) {
                    return "[UnexpectedJSONParseError]: " + u.message
                }
            }
        }(Zt, Zt.exports)),
        Zt.exports
    }
    var nc = tc();
    const it = We(nc)("micromark");
    function rc(e, t, n) {
        let r = {
            _bufferIndex: -1,
            _index: 0,
            line: n && n.line || 1,
            column: n && n.column || 1,
            offset: n && n.offset || 0
        };
        const i = {}
          , o = [];
        let s = []
          , a = []
          , c = !0;
        const u = {
            attempt: j(U),
            check: j(K),
            consume: V,
            enter: B,
            exit: N,
            interrupt: j(K, {
                interrupt: !0
            })
        }
          , l = {
            code: p.eof,
            containerState: {},
            defineSkip: S,
            events: [],
            now: _,
            parser: e,
            previous: p.eof,
            sliceSerialize: x,
            sliceStream: k,
            write: m
        };
        let h = t.tokenize.call(l, u), d;
        return t.resolveAll && o.push(t),
        l;
        function m(v) {
            return s = Ne(s, v),
            F(),
            s[s.length - 1] !== p.eof ? [] : (G(t, 0),
            l.events = $n(o, l.events, l),
            l.events)
        }
        function x(v, O) {
            return oc(k(v), O)
        }
        function k(v) {
            return ic(s, v)
        }
        function _() {
            const {_bufferIndex: v, _index: O, line: z, column: Q, offset: re} = r;
            return {
                _bufferIndex: v,
                _index: O,
                line: z,
                column: Q,
                offset: re
            }
        }
        function S(v) {
            i[v.line] = v.column,
            Y(),
            it("position: define skip: `%j`", r)
        }
        function F() {
            let v;
            for (; r._index < s.length; ) {
                const O = s[r._index];
                if (typeof O == "string")
                    for (v = r._index,
                    r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === v && r._bufferIndex < O.length; )
                        P(O.charCodeAt(r._bufferIndex));
                else
                    P(O)
            }
        }
        function P(v) {
            b(c === !0, "expected character to be consumed"),
            c = void 0,
            it("main: passing `%s` to %s", v, h && h.name),
            d = v,
            b(typeof h == "function", "expected state"),
            h = h(v)
        }
        function V(v) {
            b(v === d, "expected given code to equal expected code"),
            it("consume: `%s`", v),
            b(c === void 0, "expected code to not have been consumed: this might be because `return x(code)` instead of `return x` was used"),
            b(v === null ? l.events.length === 0 || l.events[l.events.length - 1][0] === "exit" : l.events[l.events.length - 1][0] === "enter", "expected last token to be open"),
            R(v) ? (r.line++,
            r.column = 1,
            r.offset += v === p.carriageReturnLineFeed ? 2 : 1,
            Y(),
            it("position: after eol: `%j`", r)) : v !== p.virtualSpace && (r.column++,
            r.offset++),
            r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++,
            r._bufferIndex === s[r._index].length && (r._bufferIndex = -1,
            r._index++)),
            l.previous = v,
            c = !0
        }
        function B(v, O) {
            const z = O || {};
            return z.type = v,
            z.start = _(),
            b(typeof v == "string", "expected string type"),
            b(v.length > 0, "expected non-empty string"),
            it("enter: `%s`", v),
            l.events.push(["enter", z, l]),
            a.push(z),
            z
        }
        function N(v) {
            b(typeof v == "string", "expected string type"),
            b(v.length > 0, "expected non-empty string");
            const O = a.pop();
            return b(O, "cannot close w/o open tokens"),
            O.end = _(),
            b(v === O.type, "expected exit token to match current token"),
            b(!(O.start._index === O.end._index && O.start._bufferIndex === O.end._bufferIndex), "expected non-empty token (`" + v + "`)"),
            it("exit: `%s`", O.type),
            l.events.push(["exit", O, l]),
            O
        }
        function U(v, O) {
            G(v, O.from)
        }
        function K(v, O) {
            O.restore()
        }
        function j(v, O) {
            return z;
            function z(Q, re, we) {
                let Ae, g, ce, Se;
                return Array.isArray(Q) ? de(Q) : "tokenize"in Q ? de([Q]) : y(Q);
                function y(oe) {
                    return Ye;
                    function Ye(Ue) {
                        const qe = Ue !== null && oe[Ue]
                          , je = Ue !== null && oe.null
                          , yt = [...Array.isArray(qe) ? qe : qe ? [qe] : [], ...Array.isArray(je) ? je : je ? [je] : []];
                        return de(yt)(Ue)
                    }
                }
                function de(oe) {
                    return Ae = oe,
                    g = 0,
                    oe.length === 0 ? (b(we, "expected `bogusState` to be given"),
                    we) : Ke(oe[g])
                }
                function Ke(oe) {
                    return Ye;
                    function Ye(Ue) {
                        return Se = he(),
                        ce = oe,
                        oe.partial || (l.currentConstruct = oe),
                        b(l.parser.constructs.disable.null, "expected `disable.null` to be populated"),
                        oe.name && l.parser.constructs.disable.null.includes(oe.name) ? Be(Ue) : oe.tokenize.call(O ? Object.assign(Object.create(l), O) : l, u, Ge, Be)(Ue)
                    }
                }
                function Ge(oe) {
                    return b(oe === d, "expected code"),
                    c = !0,
                    v(ce, Se),
                    re
                }
                function Be(oe) {
                    return b(oe === d, "expected code"),
                    c = !0,
                    Se.restore(),
                    ++g < Ae.length ? Ke(Ae[g]) : we
                }
            }
        }
        function G(v, O) {
            v.resolveAll && !o.includes(v) && o.push(v),
            v.resolve && Re(l.events, O, l.events.length - O, v.resolve(l.events.slice(O), l)),
            v.resolveTo && (l.events = v.resolveTo(l.events, l)),
            b(v.partial || l.events.length === 0 || l.events[l.events.length - 1][0] === "exit", "expected last token to end")
        }
        function he() {
            const v = _()
              , O = l.previous
              , z = l.currentConstruct
              , Q = l.events.length
              , re = Array.from(a);
            return {
                from: Q,
                restore: we
            };
            function we() {
                r = v,
                l.previous = O,
                l.currentConstruct = z,
                l.events.length = Q,
                a = re,
                Y(),
                it("position: restore: `%j`", r)
            }
        }
        function Y() {
            r.line in i && r.column < 2 && (r.column = i[r.line],
            r.offset += i[r.line] - 1)
        }
    }
    function ic(e, t) {
        const n = t.start._index
          , r = t.start._bufferIndex
          , i = t.end._index
          , o = t.end._bufferIndex;
        let s;
        if (n === i)
            b(o > -1, "expected non-negative end buffer index"),
            b(r > -1, "expected non-negative start buffer index"),
            s = [e[n].slice(r, o)];
        else {
            if (s = e.slice(n, i),
            r > -1) {
                const a = s[0];
                typeof a == "string" ? s[0] = a.slice(r) : (b(r === 0, "expected `startBufferIndex` to be `0`"),
                s.shift())
            }
            o > 0 && s.push(e[i].slice(0, o))
        }
        return s
    }
    function oc(e, t) {
        let n = -1;
        const r = [];
        let i;
        for (; ++n < e.length; ) {
            const o = e[n];
            let s;
            if (typeof o == "string")
                s = o;
            else
                switch (o) {
                case p.carriageReturn:
                    {
                        s = Me.cr;
                        break
                    }
                case p.lineFeed:
                    {
                        s = Me.lf;
                        break
                    }
                case p.carriageReturnLineFeed:
                    {
                        s = Me.cr + Me.lf;
                        break
                    }
                case p.horizontalTab:
                    {
                        s = t ? Me.space : Me.ht;
                        break
                    }
                case p.virtualSpace:
                    {
                        if (!t && i)
                            continue;
                        s = Me.space;
                        break
                    }
                default:
                    b(typeof o == "number", "expected number"),
                    s = String.fromCharCode(o)
                }
            i = o === p.horizontalTab,
            r.push(s)
        }
        return r.join("")
    }
    function sc(e) {
        const r = {
            constructs: fl([Qu, ...(e || {}).extensions || []]),
            content: i(xl),
            defined: [],
            document: i(wl),
            flow: i(zu),
            lazy: {},
            string: i(qu),
            text: i(ju)
        };
        return r;
        function i(o) {
            return s;
            function s(a) {
                return rc(r, o, a)
            }
        }
    }
    function ac(e) {
        for (; !$i(e); )
            ;
        return e
    }
    const no = /[\0\t\n\r]/g;
    function lc() {
        let e = 1, t = "", n = !0, r;
        return i;
        function i(o, s, a) {
            const c = [];
            let u, l, h, d, m;
            for (o = t + (typeof o == "string" ? o.toString() : new TextDecoder(s || void 0).decode(o)),
            h = 0,
            t = "",
            n && (o.charCodeAt(0) === p.byteOrderMarker && h++,
            n = void 0); h < o.length; ) {
                if (no.lastIndex = h,
                u = no.exec(o),
                d = u && u.index !== void 0 ? u.index : o.length,
                m = o.charCodeAt(d),
                !u) {
                    t = o.slice(h);
                    break
                }
                if (m === p.lf && h === d && r)
                    c.push(p.carriageReturnLineFeed),
                    r = void 0;
                else
                    switch (r && (c.push(p.carriageReturn),
                    r = void 0),
                    h < d && (c.push(o.slice(h, d)),
                    e += d - h),
                    m) {
                    case p.nul:
                        {
                            c.push(p.replacementCharacter),
                            e++;
                            break
                        }
                    case p.ht:
                        {
                            for (l = Math.ceil(e / L.tabSize) * L.tabSize,
                            c.push(p.horizontalTab); e++ < l; )
                                c.push(p.virtualSpace);
                            break
                        }
                    case p.lf:
                        {
                            c.push(p.lineFeed),
                            e = 1;
                            break
                        }
                    default:
                        r = !0,
                        e = 1
                    }
                h = d + 1
            }
            return a && (r && c.push(p.carriageReturn),
            t && c.push(t),
            c.push(p.eof)),
            c
        }
    }
    const uc = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
    function cc(e) {
        return e.replace(uc, fc)
    }
    function fc(e, t, n) {
        if (t)
            return t;
        if (n.charCodeAt(0) === p.numberSign) {
            const i = n.charCodeAt(1)
              , o = i === p.lowercaseX || i === p.uppercaseX;
            return Mi(n.slice(o ? 2 : 1), o ? L.numericBaseHexadecimal : L.numericBaseDecimal)
        }
        return jn(n) || e
    }
    const ro = {}.hasOwnProperty;
    function pc(e, t, n) {
        return typeof t != "string" && (n = t,
        t = void 0),
        hc(n)(ac(sc(n).document().write(lc()(e, t, !0))))
    }
    function hc(e) {
        const t = {
            transforms: [],
            canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
            enter: {
                autolink: o(pn),
                autolinkProtocol: j,
                autolinkEmail: j,
                atxHeading: o(cn),
                blockQuote: o(Ue),
                characterEscape: j,
                characterReference: j,
                codeFenced: o(qe),
                codeFencedFenceInfo: s,
                codeFencedFenceMeta: s,
                codeIndented: o(qe, s),
                codeText: o(je, s),
                codeTextData: j,
                data: j,
                codeFlowValue: j,
                definition: o(yt),
                definitionDestinationString: s,
                definitionLabelString: s,
                definitionTitleString: s,
                emphasis: o(un),
                hardBreakEscape: o(fn),
                hardBreakTrailing: o(fn),
                htmlFlow: o(bt, s),
                htmlFlowData: j,
                htmlText: o(bt, s),
                htmlTextData: j,
                image: o(He),
                label: s,
                link: o(pn),
                listItem: o(ot),
                listItemValue: d,
                listOrdered: o(mr, h),
                listUnordered: o(mr),
                paragraph: o(hn),
                reference: y,
                referenceString: s,
                resourceDestinationString: s,
                resourceTitleString: s,
                setextHeading: o(cn),
                strong: o(gr),
                thematicBreak: o(yr)
            },
            exit: {
                atxHeading: c(),
                atxHeadingSequence: B,
                autolink: c(),
                autolinkEmail: Ye,
                autolinkProtocol: oe,
                blockQuote: c(),
                characterEscapeValue: G,
                characterReferenceMarkerHexadecimal: Ke,
                characterReferenceMarkerNumeric: Ke,
                characterReferenceValue: Ge,
                characterReference: Be,
                codeFenced: c(_),
                codeFencedFence: k,
                codeFencedFenceInfo: m,
                codeFencedFenceMeta: x,
                codeFlowValue: G,
                codeIndented: c(S),
                codeText: c(z),
                codeTextData: G,
                data: G,
                definition: c(),
                definitionDestinationString: V,
                definitionLabelString: F,
                definitionTitleString: P,
                emphasis: c(),
                hardBreakEscape: c(Y),
                hardBreakTrailing: c(Y),
                htmlFlow: c(v),
                htmlFlowData: G,
                htmlText: c(O),
                htmlTextData: G,
                image: c(re),
                label: Ae,
                labelText: we,
                lineEnding: he,
                link: c(Q),
                listItem: c(),
                listOrdered: c(),
                listUnordered: c(),
                paragraph: c(),
                referenceString: de,
                resourceDestinationString: g,
                resourceTitleString: ce,
                resource: Se,
                setextHeading: c(K),
                setextHeadingLineSequence: U,
                setextHeadingText: N,
                strong: c(),
                thematicBreak: c()
            }
        };
        io(t, (e || {}).mdastExtensions || []);
        const n = {};
        return r;
        function r(E) {
            let T = {
                type: "root",
                children: []
            };
            const M = {
                stack: [T],
                tokenStack: [],
                config: t,
                enter: a,
                exit: u,
                buffer: s,
                resume: l,
                data: n
            }
              , q = [];
            let J = -1;
            for (; ++J < E.length; )
                if (E[J][1].type === f.listOrdered || E[J][1].type === f.listUnordered)
                    if (E[J][0] === "enter")
                        q.push(J);
                    else {
                        const fe = q.pop();
                        b(typeof fe == "number", "expected list ot be open"),
                        J = i(E, fe, J)
                    }
            for (J = -1; ++J < E.length; ) {
                const fe = t[E[J][0]];
                ro.call(fe, E[J][1].type) && fe[E[J][1].type].call(Object.assign({
                    sliceSerialize: E[J][2].sliceSerialize
                }, M), E[J][1])
            }
            if (M.tokenStack.length > 0) {
                const fe = M.tokenStack[M.tokenStack.length - 1];
                (fe[1] || oo).call(M, void 0, fe[0])
            }
            for (T.position = {
                start: Xe(E.length > 0 ? E[0][1].start : {
                    line: 1,
                    column: 1,
                    offset: 0
                }),
                end: Xe(E.length > 0 ? E[E.length - 2][1].end : {
                    line: 1,
                    column: 1,
                    offset: 0
                })
            },
            J = -1; ++J < t.transforms.length; )
                T = t.transforms[J](T) || T;
            return T
        }
        function i(E, T, M) {
            let q = T - 1, J = -1, fe = !1, Ve, ve, Qe, Ze;
            for (; ++q <= M; ) {
                const me = E[q];
                switch (me[1].type) {
                case f.listUnordered:
                case f.listOrdered:
                case f.blockQuote:
                    {
                        me[0] === "enter" ? J++ : J--,
                        Ze = void 0;
                        break
                    }
                case f.lineEndingBlank:
                    {
                        me[0] === "enter" && (Ve && !Ze && !J && !Qe && (Qe = q),
                        Ze = void 0);
                        break
                    }
                case f.linePrefix:
                case f.listItemValue:
                case f.listItemMarker:
                case f.listItemPrefix:
                case f.listItemPrefixWhitespace:
                    break;
                default:
                    Ze = void 0
                }
                if (!J && me[0] === "enter" && me[1].type === f.listItemPrefix || J === -1 && me[0] === "exit" && (me[1].type === f.listUnordered || me[1].type === f.listOrdered)) {
                    if (Ve) {
                        let Fe = q;
                        for (ve = void 0; Fe--; ) {
                            const Oe = E[Fe];
                            if (Oe[1].type === f.lineEnding || Oe[1].type === f.lineEndingBlank) {
                                if (Oe[0] === "exit")
                                    continue;
                                ve && (E[ve][1].type = f.lineEndingBlank,
                                fe = !0),
                                Oe[1].type = f.lineEnding,
                                ve = Fe
                            } else if (!(Oe[1].type === f.linePrefix || Oe[1].type === f.blockQuotePrefix || Oe[1].type === f.blockQuotePrefixWhitespace || Oe[1].type === f.blockQuoteMarker || Oe[1].type === f.listItemIndent))
                                break
                        }
                        Qe && (!ve || Qe < ve) && (Ve._spread = !0),
                        Ve.end = Object.assign({}, ve ? E[ve][1].start : me[1].end),
                        E.splice(ve || q, 0, ["exit", Ve, me[2]]),
                        q++,
                        M++
                    }
                    if (me[1].type === f.listItemPrefix) {
                        const Fe = {
                            type: "listItem",
                            _spread: !1,
                            start: Object.assign({}, me[1].start),
                            end: void 0
                        };
                        Ve = Fe,
                        E.splice(q, 0, ["enter", Fe, me[2]]),
                        q++,
                        M++,
                        Qe = void 0,
                        Ze = !0
                    }
                }
            }
            return E[T][1]._spread = fe,
            M
        }
        function o(E, T) {
            return M;
            function M(q) {
                a.call(this, E(q), q),
                T && T.call(this, q)
            }
        }
        function s() {
            this.stack.push({
                type: "fragment",
                children: []
            })
        }
        function a(E, T, M) {
            const q = this.stack[this.stack.length - 1];
            b(q, "expected `parent`"),
            b("children"in q, "expected `parent`"),
            q.children.push(E),
            this.stack.push(E),
            this.tokenStack.push([T, M || void 0]),
            E.position = {
                start: Xe(T.start),
                end: void 0
            }
        }
        function c(E) {
            return T;
            function T(M) {
                E && E.call(this, M),
                u.call(this, M)
            }
        }
        function u(E, T) {
            const M = this.stack.pop();
            b(M, "expected `node`");
            const q = this.tokenStack.pop();
            if (q)
                q[0].type !== E.type && (T ? T.call(this, E, q[0]) : (q[1] || oo).call(this, E, q[0]));
            else
                throw new Error("Cannot close `" + E.type + "` (" + Nt({
                    start: E.start,
                    end: E.end
                }) + "): it’s not open");
            b(M.type !== "fragment", "unexpected fragment `exit`ed"),
            b(M.position, "expected `position` to be defined"),
            M.position.end = Xe(E.end)
        }
        function l() {
            return ul(this.stack.pop())
        }
        function h() {
            this.data.expectingFirstListItemValue = !0
        }
        function d(E) {
            if (this.data.expectingFirstListItemValue) {
                const T = this.stack[this.stack.length - 2];
                b(T, "expected nodes on stack"),
                b(T.type === "list", "expected list on stack"),
                T.start = Number.parseInt(this.sliceSerialize(E), L.numericBaseDecimal),
                this.data.expectingFirstListItemValue = void 0
            }
        }
        function m() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "code", "expected code on stack"),
            T.lang = E
        }
        function x() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "code", "expected code on stack"),
            T.meta = E
        }
        function k() {
            this.data.flowCodeInside || (this.buffer(),
            this.data.flowCodeInside = !0)
        }
        function _() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "code", "expected code on stack"),
            T.value = E.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""),
            this.data.flowCodeInside = void 0
        }
        function S() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "code", "expected code on stack"),
            T.value = E.replace(/(\r?\n|\r)$/g, "")
        }
        function F(E) {
            const T = this.resume()
              , M = this.stack[this.stack.length - 1];
            b(M, "expected node on stack"),
            b(M.type === "definition", "expected definition on stack"),
            M.label = T,
            M.identifier = ht(this.sliceSerialize(E)).toLowerCase()
        }
        function P() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "definition", "expected definition on stack"),
            T.title = E
        }
        function V() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "definition", "expected definition on stack"),
            T.url = E
        }
        function B(E) {
            const T = this.stack[this.stack.length - 1];
            if (b(T, "expected node on stack"),
            b(T.type === "heading", "expected heading on stack"),
            !T.depth) {
                const M = this.sliceSerialize(E).length;
                b(M === 1 || M === 2 || M === 3 || M === 4 || M === 5 || M === 6, "expected `depth` between `1` and `6`"),
                T.depth = M
            }
        }
        function N() {
            this.data.setextHeadingSlurpLineEnding = !0
        }
        function U(E) {
            const T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "heading", "expected heading on stack"),
            T.depth = this.sliceSerialize(E).codePointAt(0) === p.equalsTo ? 1 : 2
        }
        function K() {
            this.data.setextHeadingSlurpLineEnding = void 0
        }
        function j(E) {
            const T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b("children"in T, "expected parent on stack");
            const M = T.children;
            let q = M[M.length - 1];
            (!q || q.type !== "text") && (q = Pe(),
            q.position = {
                start: Xe(E.start),
                end: void 0
            },
            M.push(q)),
            this.stack.push(q)
        }
        function G(E) {
            const T = this.stack.pop();
            b(T, "expected a `node` to be on the stack"),
            b("value"in T, "expected a `literal` to be on the stack"),
            b(T.position, "expected `node` to have an open position"),
            T.value += this.sliceSerialize(E),
            T.position.end = Xe(E.end)
        }
        function he(E) {
            const T = this.stack[this.stack.length - 1];
            if (b(T, "expected `node`"),
            this.data.atHardBreak) {
                b("children"in T, "expected `parent`");
                const M = T.children[T.children.length - 1];
                b(M.position, "expected tail to have a starting position"),
                M.position.end = Xe(E.end),
                this.data.atHardBreak = void 0;
                return
            }
            !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(T.type) && (j.call(this, E),
            G.call(this, E))
        }
        function Y() {
            this.data.atHardBreak = !0
        }
        function v() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "html", "expected html on stack"),
            T.value = E
        }
        function O() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "html", "expected html on stack"),
            T.value = E
        }
        function z() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "inlineCode", "expected inline code on stack"),
            T.value = E
        }
        function Q() {
            const E = this.stack[this.stack.length - 1];
            if (b(E, "expected node on stack"),
            b(E.type === "link", "expected link on stack"),
            this.data.inReference) {
                const T = this.data.referenceType || "shortcut";
                E.type += "Reference",
                E.referenceType = T,
                delete E.url,
                delete E.title
            } else
                delete E.identifier,
                delete E.label;
            this.data.referenceType = void 0
        }
        function re() {
            const E = this.stack[this.stack.length - 1];
            if (b(E, "expected node on stack"),
            b(E.type === "image", "expected image on stack"),
            this.data.inReference) {
                const T = this.data.referenceType || "shortcut";
                E.type += "Reference",
                E.referenceType = T,
                delete E.url,
                delete E.title
            } else
                delete E.identifier,
                delete E.label;
            this.data.referenceType = void 0
        }
        function we(E) {
            const T = this.sliceSerialize(E)
              , M = this.stack[this.stack.length - 2];
            b(M, "expected ancestor on stack"),
            b(M.type === "image" || M.type === "link", "expected image or link on stack"),
            M.label = cc(T),
            M.identifier = ht(T).toLowerCase()
        }
        function Ae() {
            const E = this.stack[this.stack.length - 1];
            b(E, "expected node on stack"),
            b(E.type === "fragment", "expected fragment on stack");
            const T = this.resume()
              , M = this.stack[this.stack.length - 1];
            if (b(M, "expected node on stack"),
            b(M.type === "image" || M.type === "link", "expected image or link on stack"),
            this.data.inReference = !0,
            M.type === "link") {
                const q = E.children;
                M.children = q
            } else
                M.alt = T
        }
        function g() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "image" || T.type === "link", "expected image or link on stack"),
            T.url = E
        }
        function ce() {
            const E = this.resume()
              , T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "image" || T.type === "link", "expected image or link on stack"),
            T.title = E
        }
        function Se() {
            this.data.inReference = void 0
        }
        function y() {
            this.data.referenceType = "collapsed"
        }
        function de(E) {
            const T = this.resume()
              , M = this.stack[this.stack.length - 1];
            b(M, "expected node on stack"),
            b(M.type === "image" || M.type === "link", "expected image reference or link reference on stack"),
            M.label = T,
            M.identifier = ht(this.sliceSerialize(E)).toLowerCase(),
            this.data.referenceType = "full"
        }
        function Ke(E) {
            b(E.type === "characterReferenceMarkerNumeric" || E.type === "characterReferenceMarkerHexadecimal"),
            this.data.characterReferenceType = E.type
        }
        function Ge(E) {
            const T = this.sliceSerialize(E)
              , M = this.data.characterReferenceType;
            let q;
            if (M)
                q = Mi(T, M === f.characterReferenceMarkerNumeric ? L.numericBaseDecimal : L.numericBaseHexadecimal),
                this.data.characterReferenceType = void 0;
            else {
                const fe = jn(T);
                b(fe !== !1, "expected reference to decode"),
                q = fe
            }
            const J = this.stack[this.stack.length - 1];
            b(J, "expected `node`"),
            b("value"in J, "expected `node.value`"),
            J.value += q
        }
        function Be(E) {
            const T = this.stack.pop();
            b(T, "expected `node`"),
            b(T.position, "expected `node.position`"),
            T.position.end = Xe(E.end)
        }
        function oe(E) {
            G.call(this, E);
            const T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "link", "expected link on stack"),
            T.url = this.sliceSerialize(E)
        }
        function Ye(E) {
            G.call(this, E);
            const T = this.stack[this.stack.length - 1];
            b(T, "expected node on stack"),
            b(T.type === "link", "expected link on stack"),
            T.url = "mailto:" + this.sliceSerialize(E)
        }
        function Ue() {
            return {
                type: "blockquote",
                children: []
            }
        }
        function qe() {
            return {
                type: "code",
                lang: null,
                meta: null,
                value: ""
            }
        }
        function je() {
            return {
                type: "inlineCode",
                value: ""
            }
        }
        function yt() {
            return {
                type: "definition",
                identifier: "",
                label: null,
                title: null,
                url: ""
            }
        }
        function un() {
            return {
                type: "emphasis",
                children: []
            }
        }
        function cn() {
            return {
                type: "heading",
                depth: 0,
                children: []
            }
        }
        function fn() {
            return {
                type: "break"
            }
        }
        function bt() {
            return {
                type: "html",
                value: ""
            }
        }
        function He() {
            return {
                type: "image",
                title: null,
                url: "",
                alt: null
            }
        }
        function pn() {
            return {
                type: "link",
                title: null,
                url: "",
                children: []
            }
        }
        function mr(E) {
            return {
                type: "list",
                ordered: E.type === "listOrdered",
                start: null,
                spread: E._spread,
                children: []
            }
        }
        function ot(E) {
            return {
                type: "listItem",
                spread: E._spread,
                checked: null,
                children: []
            }
        }
        function hn() {
            return {
                type: "paragraph",
                children: []
            }
        }
        function gr() {
            return {
                type: "strong",
                children: []
            }
        }
        function Pe() {
            return {
                type: "text",
                value: ""
            }
        }
        function yr() {
            return {
                type: "thematicBreak"
            }
        }
    }
    function Xe(e) {
        return {
            line: e.line,
            column: e.column,
            offset: e.offset
        }
    }
    function io(e, t) {
        let n = -1;
        for (; ++n < t.length; ) {
            const r = t[n];
            Array.isArray(r) ? io(e, r) : dc(e, r)
        }
    }
    function dc(e, t) {
        let n;
        for (n in t)
            if (ro.call(t, n))
                switch (n) {
                case "canContainEols":
                    {
                        const r = t[n];
                        r && e[n].push(...r);
                        break
                    }
                case "transforms":
                    {
                        const r = t[n];
                        r && e[n].push(...r);
                        break
                    }
                case "enter":
                case "exit":
                    {
                        const r = t[n];
                        r && Object.assign(e[n], r);
                        break
                    }
                }
    }
    function oo(e, t) {
        throw e ? new Error("Cannot close `" + e.type + "` (" + Nt({
            start: e.start,
            end: e.end
        }) + "): a different token (`" + t.type + "`, " + Nt({
            start: t.start,
            end: t.end
        }) + ") is open") : new Error("Cannot close document, a token (`" + t.type + "`, " + Nt({
            start: t.start,
            end: t.end
        }) + ") is still open")
    }
    function mc(e) {
        const t = this;
        t.parser = n;
        function n(r) {
            return pc(r, {
                ...t.data("settings"),
                ...e,
                extensions: t.data("micromarkExtensions") || [],
                mdastExtensions: t.data("fromMarkdownExtensions") || []
            })
        }
    }
    function gc(e, t) {
        const n = {
            type: "element",
            tagName: "blockquote",
            properties: {},
            children: e.wrap(e.all(t), !0)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function yc(e, t) {
        const n = {
            type: "element",
            tagName: "br",
            properties: {},
            children: []
        };
        return e.patch(t, n),
        [e.applyData(t, n), {
            type: "text",
            value: `
`
        }]
    }
    function bc(e, t) {
        const n = t.value ? t.value + `
` : ""
          , r = {};
        t.lang && (r.className = ["language-" + t.lang]);
        let i = {
            type: "element",
            tagName: "code",
            properties: r,
            children: [{
                type: "text",
                value: n
            }]
        };
        return t.meta && (i.data = {
            meta: t.meta
        }),
        e.patch(t, i),
        i = e.applyData(t, i),
        i = {
            type: "element",
            tagName: "pre",
            properties: {},
            children: [i]
        },
        e.patch(t, i),
        i
    }
    function xc(e, t) {
        const n = {
            type: "element",
            tagName: "del",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function kc(e, t) {
        const n = {
            type: "element",
            tagName: "em",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function wc(e, t) {
        const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-"
          , r = String(t.identifier).toUpperCase()
          , i = dt(r.toLowerCase())
          , o = e.footnoteOrder.indexOf(r);
        let s, a = e.footnoteCounts.get(r);
        a === void 0 ? (a = 0,
        e.footnoteOrder.push(r),
        s = e.footnoteOrder.length) : s = o + 1,
        a += 1,
        e.footnoteCounts.set(r, a);
        const c = {
            type: "element",
            tagName: "a",
            properties: {
                href: "#" + n + "fn-" + i,
                id: n + "fnref-" + i + (a > 1 ? "-" + a : ""),
                dataFootnoteRef: !0,
                ariaDescribedBy: ["footnote-label"]
            },
            children: [{
                type: "text",
                value: String(s)
            }]
        };
        e.patch(t, c);
        const u = {
            type: "element",
            tagName: "sup",
            properties: {},
            children: [c]
        };
        return e.patch(t, u),
        e.applyData(t, u)
    }
    function Sc(e, t) {
        const n = {
            type: "element",
            tagName: "h" + t.depth,
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function Cc(e, t) {
        if (e.options.allowDangerousHtml) {
            const n = {
                type: "raw",
                value: t.value
            };
            return e.patch(t, n),
            e.applyData(t, n)
        }
    }
    function so(e, t) {
        const n = t.referenceType;
        let r = "]";
        if (n === "collapsed" ? r += "[]" : n === "full" && (r += "[" + (t.label || t.identifier) + "]"),
        t.type === "imageReference")
            return [{
                type: "text",
                value: "![" + t.alt + r
            }];
        const i = e.all(t)
          , o = i[0];
        o && o.type === "text" ? o.value = "[" + o.value : i.unshift({
            type: "text",
            value: "["
        });
        const s = i[i.length - 1];
        return s && s.type === "text" ? s.value += r : i.push({
            type: "text",
            value: r
        }),
        i
    }
    function Ec(e, t) {
        const n = String(t.identifier).toUpperCase()
          , r = e.definitionById.get(n);
        if (!r)
            return so(e, t);
        const i = {
            src: dt(r.url || ""),
            alt: t.alt
        };
        r.title !== null && r.title !== void 0 && (i.title = r.title);
        const o = {
            type: "element",
            tagName: "img",
            properties: i,
            children: []
        };
        return e.patch(t, o),
        e.applyData(t, o)
    }
    function _c(e, t) {
        const n = {
            src: dt(t.url)
        };
        t.alt !== null && t.alt !== void 0 && (n.alt = t.alt),
        t.title !== null && t.title !== void 0 && (n.title = t.title);
        const r = {
            type: "element",
            tagName: "img",
            properties: n,
            children: []
        };
        return e.patch(t, r),
        e.applyData(t, r)
    }
    function Tc(e, t) {
        const n = {
            type: "text",
            value: t.value.replace(/\r?\n|\r/g, " ")
        };
        e.patch(t, n);
        const r = {
            type: "element",
            tagName: "code",
            properties: {},
            children: [n]
        };
        return e.patch(t, r),
        e.applyData(t, r)
    }
    function Nc(e, t) {
        const n = String(t.identifier).toUpperCase()
          , r = e.definitionById.get(n);
        if (!r)
            return so(e, t);
        const i = {
            href: dt(r.url || "")
        };
        r.title !== null && r.title !== void 0 && (i.title = r.title);
        const o = {
            type: "element",
            tagName: "a",
            properties: i,
            children: e.all(t)
        };
        return e.patch(t, o),
        e.applyData(t, o)
    }
    function vc(e, t) {
        const n = {
            href: dt(t.url)
        };
        t.title !== null && t.title !== void 0 && (n.title = t.title);
        const r = {
            type: "element",
            tagName: "a",
            properties: n,
            children: e.all(t)
        };
        return e.patch(t, r),
        e.applyData(t, r)
    }
    function Ic(e, t, n) {
        const r = e.all(t)
          , i = n ? Ac(n) : ao(t)
          , o = {}
          , s = [];
        if (typeof t.checked == "boolean") {
            const l = r[0];
            let h;
            l && l.type === "element" && l.tagName === "p" ? h = l : (h = {
                type: "element",
                tagName: "p",
                properties: {},
                children: []
            },
            r.unshift(h)),
            h.children.length > 0 && h.children.unshift({
                type: "text",
                value: " "
            }),
            h.children.unshift({
                type: "element",
                tagName: "input",
                properties: {
                    type: "checkbox",
                    checked: t.checked,
                    disabled: !0
                },
                children: []
            }),
            o.className = ["task-list-item"]
        }
        let a = -1;
        for (; ++a < r.length; ) {
            const l = r[a];
            (i || a !== 0 || l.type !== "element" || l.tagName !== "p") && s.push({
                type: "text",
                value: `
`
            }),
            l.type === "element" && l.tagName === "p" && !i ? s.push(...l.children) : s.push(l)
        }
        const c = r[r.length - 1];
        c && (i || c.type !== "element" || c.tagName !== "p") && s.push({
            type: "text",
            value: `
`
        });
        const u = {
            type: "element",
            tagName: "li",
            properties: o,
            children: s
        };
        return e.patch(t, u),
        e.applyData(t, u)
    }
    function Ac(e) {
        let t = !1;
        if (e.type === "list") {
            t = e.spread || !1;
            const n = e.children;
            let r = -1;
            for (; !t && ++r < n.length; )
                t = ao(n[r])
        }
        return t
    }
    function ao(e) {
        const t = e.spread;
        return t ?? e.children.length > 1
    }
    function Pc(e, t) {
        const n = {}
          , r = e.all(t);
        let i = -1;
        for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++i < r.length; ) {
            const s = r[i];
            if (s.type === "element" && s.tagName === "li" && s.properties && Array.isArray(s.properties.className) && s.properties.className.includes("task-list-item")) {
                n.className = ["contains-task-list"];
                break
            }
        }
        const o = {
            type: "element",
            tagName: t.ordered ? "ol" : "ul",
            properties: n,
            children: e.wrap(r, !0)
        };
        return e.patch(t, o),
        e.applyData(t, o)
    }
    function Fc(e, t) {
        const n = {
            type: "element",
            tagName: "p",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function Oc(e, t) {
        const n = {
            type: "root",
            children: e.wrap(e.all(t))
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function Lc(e, t) {
        const n = {
            type: "element",
            tagName: "strong",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function Mc(e, t) {
        const n = e.all(t)
          , r = n.shift()
          , i = [];
        if (r) {
            const s = {
                type: "element",
                tagName: "thead",
                properties: {},
                children: e.wrap([r], !0)
            };
            e.patch(t.children[0], s),
            i.push(s)
        }
        if (n.length > 0) {
            const s = {
                type: "element",
                tagName: "tbody",
                properties: {},
                children: e.wrap(n, !0)
            }
              , a = Ln(t.children[1])
              , c = wi(t.children[t.children.length - 1]);
            a && c && (s.position = {
                start: a,
                end: c
            }),
            i.push(s)
        }
        const o = {
            type: "element",
            tagName: "table",
            properties: {},
            children: e.wrap(i, !0)
        };
        return e.patch(t, o),
        e.applyData(t, o)
    }
    function Rc(e, t, n) {
        const r = n ? n.children : void 0
          , o = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td"
          , s = n && n.type === "table" ? n.align : void 0
          , a = s ? s.length : t.children.length;
        let c = -1;
        const u = [];
        for (; ++c < a; ) {
            const h = t.children[c]
              , d = {}
              , m = s ? s[c] : void 0;
            m && (d.align = m);
            let x = {
                type: "element",
                tagName: o,
                properties: d,
                children: []
            };
            h && (x.children = e.all(h),
            e.patch(h, x),
            x = e.applyData(h, x)),
            u.push(x)
        }
        const l = {
            type: "element",
            tagName: "tr",
            properties: {},
            children: e.wrap(u, !0)
        };
        return e.patch(t, l),
        e.applyData(t, l)
    }
    function Dc(e, t) {
        const n = {
            type: "element",
            tagName: "td",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    const lo = 9
      , uo = 32;
    function zc(e) {
        const t = String(e)
          , n = /\r?\n|\r/g;
        let r = n.exec(t)
          , i = 0;
        const o = [];
        for (; r; )
            o.push(co(t.slice(i, r.index), i > 0, !0), r[0]),
            i = r.index + r[0].length,
            r = n.exec(t);
        return o.push(co(t.slice(i), i > 0, !1)),
        o.join("")
    }
    function co(e, t, n) {
        let r = 0
          , i = e.length;
        if (t) {
            let o = e.codePointAt(r);
            for (; o === lo || o === uo; )
                r++,
                o = e.codePointAt(r)
        }
        if (n) {
            let o = e.codePointAt(i - 1);
            for (; o === lo || o === uo; )
                i--,
                o = e.codePointAt(i - 1)
        }
        return i > r ? e.slice(r, i) : ""
    }
    function Bc(e, t) {
        const n = {
            type: "text",
            value: zc(String(t.value))
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    function Uc(e, t) {
        const n = {
            type: "element",
            tagName: "hr",
            properties: {},
            children: []
        };
        return e.patch(t, n),
        e.applyData(t, n)
    }
    const qc = {
        blockquote: gc,
        break: yc,
        code: bc,
        delete: xc,
        emphasis: kc,
        footnoteReference: wc,
        heading: Sc,
        html: Cc,
        imageReference: Ec,
        image: _c,
        inlineCode: Tc,
        linkReference: Nc,
        link: vc,
        listItem: Ic,
        list: Pc,
        paragraph: Fc,
        root: Oc,
        strong: Lc,
        table: Mc,
        tableCell: Dc,
        tableRow: Rc,
        text: Bc,
        thematicBreak: Uc,
        toml: en,
        yaml: en,
        definition: en,
        footnoteDefinition: en
    };
    function en() {}
    const fo = -1
      , tn = 0
      , Ft = 1
      , nn = 2
      , Qn = 3
      , Zn = 4
      , er = 5
      , tr = 6
      , po = 7
      , ho = 8
      , mo = typeof self == "object" ? self : globalThis
      , jc = (e, t) => {
        const n = (i, o) => (e.set(o, i),
        i)
          , r = i => {
            if (e.has(i))
                return e.get(i);
            const [o,s] = t[i];
            switch (o) {
            case tn:
            case fo:
                return n(s, i);
            case Ft:
                {
                    const a = n([], i);
                    for (const c of s)
                        a.push(r(c));
                    return a
                }
            case nn:
                {
                    const a = n({}, i);
                    for (const [c,u] of s)
                        a[r(c)] = r(u);
                    return a
                }
            case Qn:
                return n(new Date(s), i);
            case Zn:
                {
                    const {source: a, flags: c} = s;
                    return n(new RegExp(a,c), i)
                }
            case er:
                {
                    const a = n(new Map, i);
                    for (const [c,u] of s)
                        a.set(r(c), r(u));
                    return a
                }
            case tr:
                {
                    const a = n(new Set, i);
                    for (const c of s)
                        a.add(r(c));
                    return a
                }
            case po:
                {
                    const {name: a, message: c} = s;
                    return n(new mo[a](c), i)
                }
            case ho:
                return n(BigInt(s), i);
            case "BigInt":
                return n(Object(BigInt(s)), i);
            case "ArrayBuffer":
                return n(new Uint8Array(s).buffer, s);
            case "DataView":
                {
                    const {buffer: a} = new Uint8Array(s);
                    return n(new DataView(a), s)
                }
            }
            return n(new mo[o](s), i)
        }
        ;
        return r
    }
      , go = e => jc(new Map, e)(0)
      , mt = ""
      , {toString: Hc} = {}
      , {keys: Vc} = Object
      , Ot = e => {
        const t = typeof e;
        if (t !== "object" || !e)
            return [tn, t];
        const n = Hc.call(e).slice(8, -1);
        switch (n) {
        case "Array":
            return [Ft, mt];
        case "Object":
            return [nn, mt];
        case "Date":
            return [Qn, mt];
        case "RegExp":
            return [Zn, mt];
        case "Map":
            return [er, mt];
        case "Set":
            return [tr, mt];
        case "DataView":
            return [Ft, n]
        }
        return n.includes("Array") ? [Ft, n] : n.includes("Error") ? [po, n] : [nn, n]
    }
      , rn = ([e,t]) => e === tn && (t === "function" || t === "symbol")
      , $c = (e, t, n, r) => {
        const i = (s, a) => {
            const c = r.push(s) - 1;
            return n.set(a, c),
            c
        }
          , o = s => {
            if (n.has(s))
                return n.get(s);
            let[a,c] = Ot(s);
            switch (a) {
            case tn:
                {
                    let l = s;
                    switch (c) {
                    case "bigint":
                        a = ho,
                        l = s.toString();
                        break;
                    case "function":
                    case "symbol":
                        if (e)
                            throw new TypeError("unable to serialize " + c);
                        l = null;
                        break;
                    case "undefined":
                        return i([fo], s)
                    }
                    return i([a, l], s)
                }
            case Ft:
                {
                    if (c) {
                        let d = s;
                        return c === "DataView" ? d = new Uint8Array(s.buffer) : c === "ArrayBuffer" && (d = new Uint8Array(s)),
                        i([c, [...d]], s)
                    }
                    const l = []
                      , h = i([a, l], s);
                    for (const d of s)
                        l.push(o(d));
                    return h
                }
            case nn:
                {
                    if (c)
                        switch (c) {
                        case "BigInt":
                            return i([c, s.toString()], s);
                        case "Boolean":
                        case "Number":
                        case "String":
                            return i([c, s.valueOf()], s)
                        }
                    if (t && "toJSON"in s)
                        return o(s.toJSON());
                    const l = []
                      , h = i([a, l], s);
                    for (const d of Vc(s))
                        (e || !rn(Ot(s[d]))) && l.push([o(d), o(s[d])]);
                    return h
                }
            case Qn:
                return i([a, s.toISOString()], s);
            case Zn:
                {
                    const {source: l, flags: h} = s;
                    return i([a, {
                        source: l,
                        flags: h
                    }], s)
                }
            case er:
                {
                    const l = []
                      , h = i([a, l], s);
                    for (const [d,m] of s)
                        (e || !(rn(Ot(d)) || rn(Ot(m)))) && l.push([o(d), o(m)]);
                    return h
                }
            case tr:
                {
                    const l = []
                      , h = i([a, l], s);
                    for (const d of s)
                        (e || !rn(Ot(d))) && l.push(o(d));
                    return h
                }
            }
            const {message: u} = s;
            return i([a, {
                name: c,
                message: u
            }], s)
        }
        ;
        return o
    }
      , yo = (e, {json: t, lossy: n}={}) => {
        const r = [];
        return $c(!(t || n), !!t, new Map, r)(e),
        r
    }
      , on = typeof structuredClone == "function" ? (e, t) => t && ("json"in t || "lossy"in t) ? go(yo(e, t)) : structuredClone(e) : (e, t) => go(yo(e, t));
    function Wc(e, t) {
        const n = [{
            type: "text",
            value: "↩"
        }];
        return t > 1 && n.push({
            type: "element",
            tagName: "sup",
            properties: {},
            children: [{
                type: "text",
                value: String(t)
            }]
        }),
        n
    }
    function Jc(e, t) {
        return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "")
    }
    function Xc(e) {
        const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-"
          , n = e.options.footnoteBackContent || Wc
          , r = e.options.footnoteBackLabel || Jc
          , i = e.options.footnoteLabel || "Footnotes"
          , o = e.options.footnoteLabelTagName || "h2"
          , s = e.options.footnoteLabelProperties || {
            className: ["sr-only"]
        }
          , a = [];
        let c = -1;
        for (; ++c < e.footnoteOrder.length; ) {
            const u = e.footnoteById.get(e.footnoteOrder[c]);
            if (!u)
                continue;
            const l = e.all(u)
              , h = String(u.identifier).toUpperCase()
              , d = dt(h.toLowerCase());
            let m = 0;
            const x = []
              , k = e.footnoteCounts.get(h);
            for (; k !== void 0 && ++m <= k; ) {
                x.length > 0 && x.push({
                    type: "text",
                    value: " "
                });
                let F = typeof n == "string" ? n : n(c, m);
                typeof F == "string" && (F = {
                    type: "text",
                    value: F
                }),
                x.push({
                    type: "element",
                    tagName: "a",
                    properties: {
                        href: "#" + t + "fnref-" + d + (m > 1 ? "-" + m : ""),
                        dataFootnoteBackref: "",
                        ariaLabel: typeof r == "string" ? r : r(c, m),
                        className: ["data-footnote-backref"]
                    },
                    children: Array.isArray(F) ? F : [F]
                })
            }
            const _ = l[l.length - 1];
            if (_ && _.type === "element" && _.tagName === "p") {
                const F = _.children[_.children.length - 1];
                F && F.type === "text" ? F.value += " " : _.children.push({
                    type: "text",
                    value: " "
                }),
                _.children.push(...x)
            } else
                l.push(...x);
            const S = {
                type: "element",
                tagName: "li",
                properties: {
                    id: t + "fn-" + d
                },
                children: e.wrap(l, !0)
            };
            e.patch(u, S),
            a.push(S)
        }
        if (a.length !== 0)
            return {
                type: "element",
                tagName: "section",
                properties: {
                    dataFootnotes: !0,
                    className: ["footnotes"]
                },
                children: [{
                    type: "element",
                    tagName: o,
                    properties: {
                        ...on(s),
                        id: "footnote-label"
                    },
                    children: [{
                        type: "text",
                        value: i
                    }]
                }, {
                    type: "text",
                    value: `
`
                }, {
                    type: "element",
                    tagName: "ol",
                    properties: {},
                    children: e.wrap(a, !0)
                }, {
                    type: "text",
                    value: `
`
                }]
            }
    }
    const bo = function(e) {
        if (e == null)
            return Qc;
        if (typeof e == "function")
            return sn(e);
        if (typeof e == "object")
            return Array.isArray(e) ? Kc(e) : Gc(e);
        if (typeof e == "string")
            return Yc(e);
        throw new Error("Expected function, string, or object as test")
    };
    function Kc(e) {
        const t = [];
        let n = -1;
        for (; ++n < e.length; )
            t[n] = bo(e[n]);
        return sn(r);
        function r(...i) {
            let o = -1;
            for (; ++o < t.length; )
                if (t[o].apply(this, i))
                    return !0;
            return !1
        }
    }
    function Gc(e) {
        const t = e;
        return sn(n);
        function n(r) {
            const i = r;
            let o;
            for (o in e)
                if (i[o] !== t[o])
                    return !1;
            return !0
        }
    }
    function Yc(e) {
        return sn(t);
        function t(n) {
            return n && n.type === e
        }
    }
    function sn(e) {
        return t;
        function t(n, r, i) {
            return !!(Zc(n) && e.call(this, n, typeof r == "number" ? r : void 0, i || void 0))
        }
    }
    function Qc() {
        return !0
    }
    function Zc(e) {
        return e !== null && typeof e == "object" && "type"in e
    }
    function Tp(e) {
        return e
    }
    const xo = []
      , ef = !0
      , ko = !1
      , tf = "skip";
    function nf(e, t, n, r) {
        let i;
        typeof t == "function" && typeof n != "function" ? (r = n,
        n = t) : i = t;
        const o = bo(i)
          , s = r ? -1 : 1;
        a(e, void 0, [])();
        function a(c, u, l) {
            const h = c && typeof c == "object" ? c : {};
            if (typeof h.type == "string") {
                const m = typeof h.tagName == "string" ? h.tagName : typeof h.name == "string" ? h.name : void 0;
                Object.defineProperty(d, "name", {
                    value: "node (" + (c.type + (m ? "<" + m + ">" : "")) + ")"
                })
            }
            return d;
            function d() {
                let m = xo, x, k, _;
                if ((!t || o(c, u, l[l.length - 1] || void 0)) && (m = rf(n(c, l)),
                m[0] === ko))
                    return m;
                if ("children"in c && c.children) {
                    const S = c;
                    if (S.children && m[0] !== tf)
                        for (k = (r ? S.children.length : -1) + s,
                        _ = l.concat(S); k > -1 && k < S.children.length; ) {
                            const F = S.children[k];
                            if (x = a(F, k, _)(),
                            x[0] === ko)
                                return x;
                            k = typeof x[1] == "number" ? x[1] : k + s
                        }
                }
                return m
            }
        }
    }
    function rf(e) {
        return Array.isArray(e) ? e : typeof e == "number" ? [ef, e] : e == null ? xo : [e]
    }
    function wo(e, t, n, r) {
        let i, o, s;
        typeof t == "function" && typeof n != "function" ? (o = void 0,
        s = t,
        i = n) : (o = t,
        s = n,
        i = r),
        nf(e, o, a, i);
        function a(c, u) {
            const l = u[u.length - 1]
              , h = l ? l.children.indexOf(c) : void 0;
            return s(c, h, l)
        }
    }
    const nr = {}.hasOwnProperty
      , of = {};
    function sf(e, t) {
        const n = t || of
          , r = new Map
          , i = new Map
          , o = new Map
          , s = {
            ...qc,
            ...n.handlers
        }
          , a = {
            all: u,
            applyData: lf,
            definitionById: r,
            footnoteById: i,
            footnoteCounts: o,
            footnoteOrder: [],
            handlers: s,
            one: c,
            options: n,
            patch: af,
            wrap: cf
        };
        return wo(e, function(l) {
            if (l.type === "definition" || l.type === "footnoteDefinition") {
                const h = l.type === "definition" ? r : i
                  , d = String(l.identifier).toUpperCase();
                h.has(d) || h.set(d, l)
            }
        }),
        a;
        function c(l, h) {
            const d = l.type
              , m = a.handlers[d];
            if (nr.call(a.handlers, d) && m)
                return m(a, l, h);
            if (a.options.passThrough && a.options.passThrough.includes(d)) {
                if ("children"in l) {
                    const {children: k, ..._} = l
                      , S = on(_);
                    return S.children = a.all(l),
                    S
                }
                return on(l)
            }
            return (a.options.unknownHandler || uf)(a, l, h)
        }
        function u(l) {
            const h = [];
            if ("children"in l) {
                const d = l.children;
                let m = -1;
                for (; ++m < d.length; ) {
                    const x = a.one(d[m], l);
                    if (x) {
                        if (m && d[m - 1].type === "break" && (!Array.isArray(x) && x.type === "text" && (x.value = So(x.value)),
                        !Array.isArray(x) && x.type === "element")) {
                            const k = x.children[0];
                            k && k.type === "text" && (k.value = So(k.value))
                        }
                        Array.isArray(x) ? h.push(...x) : h.push(x)
                    }
                }
            }
            return h
        }
    }
    function af(e, t) {
        e.position && (t.position = Ba(e))
    }
    function lf(e, t) {
        let n = t;
        if (e && e.data) {
            const r = e.data.hName
              , i = e.data.hChildren
              , o = e.data.hProperties;
            if (typeof r == "string")
                if (n.type === "element")
                    n.tagName = r;
                else {
                    const s = "children"in n ? n.children : [n];
                    n = {
                        type: "element",
                        tagName: r,
                        properties: {},
                        children: s
                    }
                }
            n.type === "element" && o && Object.assign(n.properties, on(o)),
            "children"in n && n.children && i !== null && i !== void 0 && (n.children = i)
        }
        return n
    }
    function uf(e, t) {
        const n = t.data || {}
          , r = "value"in t && !(nr.call(n, "hProperties") || nr.call(n, "hChildren")) ? {
            type: "text",
            value: t.value
        } : {
            type: "element",
            tagName: "div",
            properties: {},
            children: e.all(t)
        };
        return e.patch(t, r),
        e.applyData(t, r)
    }
    function cf(e, t) {
        const n = [];
        let r = -1;
        for (t && n.push({
            type: "text",
            value: `
`
        }); ++r < e.length; )
            r && n.push({
                type: "text",
                value: `
`
            }),
            n.push(e[r]);
        return t && e.length > 0 && n.push({
            type: "text",
            value: `
`
        }),
        n
    }
    function So(e) {
        let t = 0
          , n = e.charCodeAt(t);
        for (; n === 9 || n === 32; )
            t++,
            n = e.charCodeAt(t);
        return e.slice(t)
    }
    function Co(e, t) {
        const n = sf(e, t)
          , r = n.one(e, void 0)
          , i = Xc(n)
          , o = Array.isArray(r) ? {
            type: "root",
            children: r
        } : r || {
            type: "root",
            children: []
        };
        return i && (b("children"in o),
        o.children.push({
            type: "text",
            value: `
`
        }, i)),
        o
    }
    function ff(e, t) {
        return e && "run"in e ? async function(n, r) {
            const i = Co(n, {
                file: r,
                ...t
            });
            await e.run(i, r)
        }
        : function(n, r) {
            return Co(n, {
                file: r,
                ...e || t
            })
        }
    }
    function Eo(e) {
        if (e)
            throw e
    }
    var rr, _o;
    function pf() {
        if (_o)
            return rr;
        _o = 1;
        var e = Object.prototype.hasOwnProperty
          , t = Object.prototype.toString
          , n = Object.defineProperty
          , r = Object.getOwnPropertyDescriptor
          , i = function(u) {
            return typeof Array.isArray == "function" ? Array.isArray(u) : t.call(u) === "[object Array]"
        }
          , o = function(u) {
            if (!u || t.call(u) !== "[object Object]")
                return !1;
            var l = e.call(u, "constructor")
              , h = u.constructor && u.constructor.prototype && e.call(u.constructor.prototype, "isPrototypeOf");
            if (u.constructor && !l && !h)
                return !1;
            var d;
            for (d in u)
                ;
            return typeof d > "u" || e.call(u, d)
        }
          , s = function(u, l) {
            n && l.name === "__proto__" ? n(u, l.name, {
                enumerable: !0,
                configurable: !0,
                value: l.newValue,
                writable: !0
            }) : u[l.name] = l.newValue
        }
          , a = function(u, l) {
            if (l === "__proto__")
                if (e.call(u, l)) {
                    if (r)
                        return r(u, l).value
                } else
                    return;
            return u[l]
        };
        return rr = function c() {
            var u, l, h, d, m, x, k = arguments[0], _ = 1, S = arguments.length, F = !1;
            for (typeof k == "boolean" && (F = k,
            k = arguments[1] || {},
            _ = 2),
            (k == null || typeof k != "object" && typeof k != "function") && (k = {}); _ < S; ++_)
                if (u = arguments[_],
                u != null)
                    for (l in u)
                        h = a(k, l),
                        d = a(u, l),
                        k !== d && (F && d && (o(d) || (m = i(d))) ? (m ? (m = !1,
                        x = h && i(h) ? h : []) : x = h && o(h) ? h : {},
                        s(k, {
                            name: l,
                            newValue: c(F, x, d)
                        })) : typeof d < "u" && s(k, {
                            name: l,
                            newValue: d
                        }));
            return k
        }
        ,
        rr
    }
    var hf = pf();
    const ir = We(hf);
    function or(e) {
        if (typeof e != "object" || e === null)
            return !1;
        const t = Object.getPrototypeOf(e);
        return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e)
    }
    function df() {
        const e = []
          , t = {
            run: n,
            use: r
        };
        return t;
        function n(...i) {
            let o = -1;
            const s = i.pop();
            if (typeof s != "function")
                throw new TypeError("Expected function as last argument, not " + s);
            a(null, ...i);
            function a(c, ...u) {
                const l = e[++o];
                let h = -1;
                if (c) {
                    s(c);
                    return
                }
                for (; ++h < i.length; )
                    (u[h] === null || u[h] === void 0) && (u[h] = i[h]);
                i = u,
                l ? mf(l, a)(...u) : s(null, ...u)
            }
        }
        function r(i) {
            if (typeof i != "function")
                throw new TypeError("Expected `middelware` to be a function, not " + i);
            return e.push(i),
            t
        }
    }
    function mf(e, t) {
        let n;
        return r;
        function r(...s) {
            const a = e.length > s.length;
            let c;
            a && s.push(i);
            try {
                c = e.apply(this, s)
            } catch (u) {
                const l = u;
                if (a && n)
                    throw l;
                return i(l)
            }
            a || (c && c.then && typeof c.then == "function" ? c.then(o, i) : c instanceof Error ? i(c) : o(c))
        }
        function i(s, ...a) {
            n || (n = !0,
            t(s, ...a))
        }
        function o(s) {
            i(null, s)
        }
    }
    const ze = {
        basename: gf,
        dirname: yf,
        extname: bf,
        join: xf,
        sep: "/"
    };
    function gf(e, t) {
        if (t !== void 0 && typeof t != "string")
            throw new TypeError('"ext" argument must be a string');
        Lt(e);
        let n = 0, r = -1, i = e.length, o;
        if (t === void 0 || t.length === 0 || t.length > e.length) {
            for (; i--; )
                if (e.codePointAt(i) === 47) {
                    if (o) {
                        n = i + 1;
                        break
                    }
                } else
                    r < 0 && (o = !0,
                    r = i + 1);
            return r < 0 ? "" : e.slice(n, r)
        }
        if (t === e)
            return "";
        let s = -1
          , a = t.length - 1;
        for (; i--; )
            if (e.codePointAt(i) === 47) {
                if (o) {
                    n = i + 1;
                    break
                }
            } else
                s < 0 && (o = !0,
                s = i + 1),
                a > -1 && (e.codePointAt(i) === t.codePointAt(a--) ? a < 0 && (r = i) : (a = -1,
                r = s));
        return n === r ? r = s : r < 0 && (r = e.length),
        e.slice(n, r)
    }
    function yf(e) {
        if (Lt(e),
        e.length === 0)
            return ".";
        let t = -1, n = e.length, r;
        for (; --n; )
            if (e.codePointAt(n) === 47) {
                if (r) {
                    t = n;
                    break
                }
            } else
                r || (r = !0);
        return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t)
    }
    function bf(e) {
        Lt(e);
        let t = e.length, n = -1, r = 0, i = -1, o = 0, s;
        for (; t--; ) {
            const a = e.codePointAt(t);
            if (a === 47) {
                if (s) {
                    r = t + 1;
                    break
                }
                continue
            }
            n < 0 && (s = !0,
            n = t + 1),
            a === 46 ? i < 0 ? i = t : o !== 1 && (o = 1) : i > -1 && (o = -1)
        }
        return i < 0 || n < 0 || o === 0 || o === 1 && i === n - 1 && i === r + 1 ? "" : e.slice(i, n)
    }
    function xf(...e) {
        let t = -1, n;
        for (; ++t < e.length; )
            Lt(e[t]),
            e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
        return n === void 0 ? "." : kf(n)
    }
    function kf(e) {
        Lt(e);
        const t = e.codePointAt(0) === 47;
        let n = wf(e, !t);
        return n.length === 0 && !t && (n = "."),
        n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"),
        t ? "/" + n : n
    }
    function wf(e, t) {
        let n = "", r = 0, i = -1, o = 0, s = -1, a, c;
        for (; ++s <= e.length; ) {
            if (s < e.length)
                a = e.codePointAt(s);
            else {
                if (a === 47)
                    break;
                a = 47
            }
            if (a === 47) {
                if (!(i === s - 1 || o === 1))
                    if (i !== s - 1 && o === 2) {
                        if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
                            if (n.length > 2) {
                                if (c = n.lastIndexOf("/"),
                                c !== n.length - 1) {
                                    c < 0 ? (n = "",
                                    r = 0) : (n = n.slice(0, c),
                                    r = n.length - 1 - n.lastIndexOf("/")),
                                    i = s,
                                    o = 0;
                                    continue
                                }
                            } else if (n.length > 0) {
                                n = "",
                                r = 0,
                                i = s,
                                o = 0;
                                continue
                            }
                        }
                        t && (n = n.length > 0 ? n + "/.." : "..",
                        r = 2)
                    } else
                        n.length > 0 ? n += "/" + e.slice(i + 1, s) : n = e.slice(i + 1, s),
                        r = s - i - 1;
                i = s,
                o = 0
            } else
                a === 46 && o > -1 ? o++ : o = -1
        }
        return n
    }
    function Lt(e) {
        if (typeof e != "string")
            throw new TypeError("Path must be a string. Received " + JSON.stringify(e))
    }
    const Sf = {
        cwd: Cf
    };
    function Cf() {
        return "/"
    }
    function sr(e) {
        return !!(e !== null && typeof e == "object" && "href"in e && e.href && "protocol"in e && e.protocol && e.auth === void 0)
    }
    function Ef(e) {
        if (typeof e == "string")
            e = new URL(e);
        else if (!sr(e)) {
            const t = new TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e + "`");
            throw t.code = "ERR_INVALID_ARG_TYPE",
            t
        }
        if (e.protocol !== "file:") {
            const t = new TypeError("The URL must be of scheme file");
            throw t.code = "ERR_INVALID_URL_SCHEME",
            t
        }
        return _f(e)
    }
    function _f(e) {
        if (e.hostname !== "") {
            const r = new TypeError('File URL host must be "localhost" or empty on darwin');
            throw r.code = "ERR_INVALID_FILE_URL_HOST",
            r
        }
        const t = e.pathname;
        let n = -1;
        for (; ++n < t.length; )
            if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
                const r = t.codePointAt(n + 2);
                if (r === 70 || r === 102) {
                    const i = new TypeError("File URL path must not include encoded / characters");
                    throw i.code = "ERR_INVALID_FILE_URL_PATH",
                    i
                }
            }
        return decodeURIComponent(t)
    }
    const ar = ["history", "path", "basename", "stem", "extname", "dirname"];
    class To {
        constructor(t) {
            let n;
            t ? sr(t) ? n = {
                path: t
            } : typeof t == "string" || Tf(t) ? n = {
                value: t
            } : n = t : n = {},
            this.cwd = "cwd"in n ? "" : Sf.cwd(),
            this.data = {},
            this.history = [],
            this.messages = [],
            this.value,
            this.map,
            this.result,
            this.stored;
            let r = -1;
            for (; ++r < ar.length; ) {
                const o = ar[r];
                o in n && n[o] !== void 0 && n[o] !== null && (this[o] = o === "history" ? [...n[o]] : n[o])
            }
            let i;
            for (i in n)
                ar.includes(i) || (this[i] = n[i])
        }
        get basename() {
            return typeof this.path == "string" ? ze.basename(this.path) : void 0
        }
        set basename(t) {
            ur(t, "basename"),
            lr(t, "basename"),
            this.path = ze.join(this.dirname || "", t)
        }
        get dirname() {
            return typeof this.path == "string" ? ze.dirname(this.path) : void 0
        }
        set dirname(t) {
            No(this.basename, "dirname"),
            this.path = ze.join(t || "", this.basename)
        }
        get extname() {
            return typeof this.path == "string" ? ze.extname(this.path) : void 0
        }
        set extname(t) {
            if (lr(t, "extname"),
            No(this.dirname, "extname"),
            t) {
                if (t.codePointAt(0) !== 46)
                    throw new Error("`extname` must start with `.`");
                if (t.includes(".", 1))
                    throw new Error("`extname` cannot contain multiple dots")
            }
            this.path = ze.join(this.dirname, this.stem + (t || ""))
        }
        get path() {
            return this.history[this.history.length - 1]
        }
        set path(t) {
            sr(t) && (t = Ef(t)),
            ur(t, "path"),
            this.path !== t && this.history.push(t)
        }
        get stem() {
            return typeof this.path == "string" ? ze.basename(this.path, this.extname) : void 0
        }
        set stem(t) {
            ur(t, "stem"),
            lr(t, "stem"),
            this.path = ze.join(this.dirname || "", t + (this.extname || ""))
        }
        fail(t, n, r) {
            const i = this.message(t, n, r);
            throw i.fatal = !0,
            i
        }
        info(t, n, r) {
            const i = this.message(t, n, r);
            return i.fatal = void 0,
            i
        }
        message(t, n, r) {
            const i = new ue(t,n,r);
            return this.path && (i.name = this.path + ":" + i.name,
            i.file = this.path),
            i.fatal = !1,
            this.messages.push(i),
            i
        }
        toString(t) {
            return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(t || void 0).decode(this.value)
        }
    }
    function lr(e, t) {
        if (e && e.includes(ze.sep))
            throw new Error("`" + t + "` cannot be a path: did not expect `" + ze.sep + "`")
    }
    function ur(e, t) {
        if (!e)
            throw new Error("`" + t + "` cannot be empty")
    }
    function No(e, t) {
        if (!e)
            throw new Error("Setting `" + t + "` requires `path` to be set too")
    }
    function Tf(e) {
        return !!(e && typeof e == "object" && "byteLength"in e && "byteOffset"in e)
    }
    const Nf = function(e) {
        const r = this.constructor.prototype
          , i = r[e]
          , o = function() {
            return i.apply(o, arguments)
        };
        return Object.setPrototypeOf(o, r),
        o
    }
      , vf = {}.hasOwnProperty;
    class cr extends Nf {
        constructor() {
            super("copy"),
            this.Compiler = void 0,
            this.Parser = void 0,
            this.attachers = [],
            this.compiler = void 0,
            this.freezeIndex = -1,
            this.frozen = void 0,
            this.namespace = {},
            this.parser = void 0,
            this.transformers = df()
        }
        copy() {
            const t = new cr;
            let n = -1;
            for (; ++n < this.attachers.length; ) {
                const r = this.attachers[n];
                t.use(...r)
            }
            return t.data(ir(!0, {}, this.namespace)),
            t
        }
        data(t, n) {
            return typeof t == "string" ? arguments.length === 2 ? (hr("data", this.frozen),
            this.namespace[t] = n,
            this) : vf.call(this.namespace, t) && this.namespace[t] || void 0 : t ? (hr("data", this.frozen),
            this.namespace = t,
            this) : this.namespace
        }
        freeze() {
            if (this.frozen)
                return this;
            const t = this;
            for (; ++this.freezeIndex < this.attachers.length; ) {
                const [n,...r] = this.attachers[this.freezeIndex];
                if (r[0] === !1)
                    continue;
                r[0] === !0 && (r[0] = void 0);
                const i = n.call(t, ...r);
                typeof i == "function" && this.transformers.use(i)
            }
            return this.frozen = !0,
            this.freezeIndex = Number.POSITIVE_INFINITY,
            this
        }
        parse(t) {
            this.freeze();
            const n = an(t)
              , r = this.parser || this.Parser;
            return fr("parse", r),
            r(String(n), n)
        }
        process(t, n) {
            const r = this;
            return this.freeze(),
            fr("process", this.parser || this.Parser),
            pr("process", this.compiler || this.Compiler),
            n ? i(void 0, n) : new Promise(i);
            function i(o, s) {
                const a = an(t)
                  , c = r.parse(a);
                r.run(c, a, function(l, h, d) {
                    if (l || !h || !d)
                        return u(l);
                    const m = h
                      , x = r.stringify(m, d);
                    Pf(x) ? d.value = x : d.result = x,
                    u(l, d)
                });
                function u(l, h) {
                    l || !h ? s(l) : o ? o(h) : (b(n, "`done` is defined if `resolve` is not"),
                    n(void 0, h))
                }
            }
        }
        processSync(t) {
            let n = !1, r;
            return this.freeze(),
            fr("processSync", this.parser || this.Parser),
            pr("processSync", this.compiler || this.Compiler),
            this.process(t, i),
            Io("processSync", "process", n),
            b(r, "we either bailed on an error or have a tree"),
            r;
            function i(o, s) {
                n = !0,
                Eo(o),
                r = s
            }
        }
        run(t, n, r) {
            vo(t),
            this.freeze();
            const i = this.transformers;
            return !r && typeof n == "function" && (r = n,
            n = void 0),
            r ? o(void 0, r) : new Promise(o);
            function o(s, a) {
                b(typeof n != "function", "`file` can’t be a `done` anymore, we checked");
                const c = an(n);
                i.run(t, c, u);
                function u(l, h, d) {
                    const m = h || t;
                    l ? a(l) : s ? s(m) : (b(r, "`done` is defined if `resolve` is not"),
                    r(void 0, m, d))
                }
            }
        }
        runSync(t, n) {
            let r = !1, i;
            return this.run(t, n, o),
            Io("runSync", "run", r),
            b(i, "we either bailed on an error or have a tree"),
            i;
            function o(s, a) {
                Eo(s),
                i = a,
                r = !0
            }
        }
        stringify(t, n) {
            this.freeze();
            const r = an(n)
              , i = this.compiler || this.Compiler;
            return pr("stringify", i),
            vo(t),
            i(t, r)
        }
        use(t, ...n) {
            const r = this.attachers
              , i = this.namespace;
            if (hr("use", this.frozen),
            t != null)
                if (typeof t == "function")
                    c(t, n);
                else if (typeof t == "object")
                    Array.isArray(t) ? a(t) : s(t);
                else
                    throw new TypeError("Expected usable value, not `" + t + "`");
            return this;
            function o(u) {
                if (typeof u == "function")
                    c(u, []);
                else if (typeof u == "object")
                    if (Array.isArray(u)) {
                        const [l,...h] = u;
                        c(l, h)
                    } else
                        s(u);
                else
                    throw new TypeError("Expected usable value, not `" + u + "`")
            }
            function s(u) {
                if (!("plugins"in u) && !("settings"in u))
                    throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
                a(u.plugins),
                u.settings && (i.settings = ir(!0, i.settings, u.settings))
            }
            function a(u) {
                let l = -1;
                if (u != null)
                    if (Array.isArray(u))
                        for (; ++l < u.length; ) {
                            const h = u[l];
                            o(h)
                        }
                    else
                        throw new TypeError("Expected a list of plugins, not `" + u + "`")
            }
            function c(u, l) {
                let h = -1
                  , d = -1;
                for (; ++h < r.length; )
                    if (r[h][0] === u) {
                        d = h;
                        break
                    }
                if (d === -1)
                    r.push([u, ...l]);
                else if (l.length > 0) {
                    let[m,...x] = l;
                    const k = r[d][1];
                    or(k) && or(m) && (m = ir(!0, k, m)),
                    r[d] = [u, m, ...x]
                }
            }
        }
    }
    const If = new cr().freeze();
    function fr(e, t) {
        if (typeof t != "function")
            throw new TypeError("Cannot `" + e + "` without `parser`")
    }
    function pr(e, t) {
        if (typeof t != "function")
            throw new TypeError("Cannot `" + e + "` without `compiler`")
    }
    function hr(e, t) {
        if (t)
            throw new Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")
    }
    function vo(e) {
        if (!or(e) || typeof e.type != "string")
            throw new TypeError("Expected node, got `" + e + "`")
    }
    function Io(e, t, n) {
        if (!n)
            throw new Error("`" + e + "` finished async. Use `" + t + "` instead")
    }
    function an(e) {
        return Af(e) ? e : new To(e)
    }
    function Af(e) {
        return !!(e && typeof e == "object" && "message"in e && "messages"in e)
    }
    function Pf(e) {
        return typeof e == "string" || Ff(e)
    }
    function Ff(e) {
        return !!(e && typeof e == "object" && "byteLength"in e && "byteOffset"in e)
    }
    const Of = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md"
      , Ao = []
      , Po = {
        allowDangerousHtml: !0
    }
      , Lf = /^(https?|ircs?|mailto|xmpp)$/i
      , Mf = [{
        from: "astPlugins",
        id: "remove-buggy-html-in-markdown-parser"
    }, {
        from: "allowDangerousHtml",
        id: "remove-buggy-html-in-markdown-parser"
    }, {
        from: "allowNode",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "allowElement"
    }, {
        from: "allowedTypes",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "allowedElements"
    }, {
        from: "className",
        id: "remove-classname"
    }, {
        from: "disallowedTypes",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "disallowedElements"
    }, {
        from: "escapeHtml",
        id: "remove-buggy-html-in-markdown-parser"
    }, {
        from: "includeElementIndex",
        id: "#remove-includeelementindex"
    }, {
        from: "includeNodeIndex",
        id: "change-includenodeindex-to-includeelementindex"
    }, {
        from: "linkTarget",
        id: "remove-linktarget"
    }, {
        from: "plugins",
        id: "change-plugins-to-remarkplugins",
        to: "remarkPlugins"
    }, {
        from: "rawSourcePos",
        id: "#remove-rawsourcepos"
    }, {
        from: "renderers",
        id: "change-renderers-to-components",
        to: "components"
    }, {
        from: "source",
        id: "change-source-to-children",
        to: "children"
    }, {
        from: "sourcePos",
        id: "#remove-sourcepos"
    }, {
        from: "transformImageUri",
        id: "#add-urltransform",
        to: "urlTransform"
    }, {
        from: "transformLinkUri",
        id: "#add-urltransform",
        to: "urlTransform"
    }];
    function Fo(e) {
        const t = Rf(e)
          , n = Df(e);
        return zf(t.runSync(t.parse(n), n), e)
    }
    function Rf(e) {
        const t = e.rehypePlugins || Ao
          , n = e.remarkPlugins || Ao
          , r = e.remarkRehypeOptions ? {
            ...e.remarkRehypeOptions,
            ...Po
        } : Po;
        return If().use(mc).use(n).use(ff, r).use(t)
    }
    function Df(e) {
        const t = e.children || ""
          , n = new To;
        return typeof t == "string" ? n.value = t : Tn("Unexpected value `" + t + "` for `children` prop, expected `string`"),
        n
    }
    function zf(e, t) {
        const n = t.allowedElements
          , r = t.allowElement
          , i = t.components
          , o = t.disallowedElements
          , s = t.skipHtml
          , a = t.unwrapDisallowed
          , c = t.urlTransform || Bf;
        for (const l of Mf)
            Object.hasOwn(t, l.from) && Tn("Unexpected `" + l.from + "` prop, " + (l.to ? "use `" + l.to + "` instead" : "remove it") + " (see <" + Of + "#" + l.id + "> for more info)");
        return n && o && Tn("Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other"),
        wo(e, u),
        Va(e, {
            Fragment: qn.Fragment,
            components: i,
            ignoreInvalidStyle: !0,
            jsx: qn.jsx,
            jsxs: qn.jsxs,
            passKeys: !0,
            passNode: !0
        });
        function u(l, h, d) {
            if (l.type === "raw" && d && typeof h == "number")
                return s ? d.children.splice(h, 1) : d.children[h] = {
                    type: "text",
                    value: l.value
                },
                h;
            if (l.type === "element") {
                let m;
                for (m in Bn)
                    if (Object.hasOwn(Bn, m) && Object.hasOwn(l.properties, m)) {
                        const x = l.properties[m]
                          , k = Bn[m];
                        (k === null || k.includes(l.tagName)) && (l.properties[m] = c(String(x || ""), m, l))
                    }
            }
            if (l.type === "element") {
                let m = n ? !n.includes(l.tagName) : o ? o.includes(l.tagName) : !1;
                if (!m && r && typeof h == "number" && (m = !r(l, h, d)),
                m && d && typeof h == "number")
                    return a && l.children ? d.children.splice(h, 1, ...l.children) : d.children.splice(h, 1),
                    h
            }
        }
    }
    function Bf(e) {
        const t = e.indexOf(":")
          , n = e.indexOf("?")
          , r = e.indexOf("#")
          , i = e.indexOf("/");
        return t === -1 || i !== -1 && t > i || n !== -1 && t > n || r !== -1 && t > r || Lf.test(e.slice(0, t)) ? e : ""
    }
    var gt = "/Users/mansradar/Desktop/Search/chatbot-widget-frontend/src/components/ConfirmDialog.jsx";
    function Oo({open: e, text: t, onOk: n, onCancel: r}) {
        return e ? C.createElement("div", {
            className: "cb-confirm-backdrop",
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 7,
                columnNumber: 5
            }
        }, C.createElement("div", {
            className: "cb-confirm-modal",
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 8,
                columnNumber: 7
            }
        }, C.createElement("p", {
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 9,
                columnNumber: 9
            }
        }, t), C.createElement("div", {
            className: "btn-row",
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 10,
                columnNumber: 9
            }
        }, C.createElement("button", {
            className: "cb-btn cancel",
            onClick: r,
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 11,
                columnNumber: 11
            }
        }, "Cancel"), C.createElement("button", {
            className: "cb-btn ok",
            onClick: n,
            __self: this,
            __source: {
                fileName: gt,
                lineNumber: 14,
                columnNumber: 11
            }
        }, "OK")))) : null
    }
    var D = "/Users/mansradar/Desktop/Search/chatbot-widget-frontend/src/Chatbot.jsx";
    const Uf = ["Any good serums for my skin?", "How do I use this product?", "What are the best hair care routines?", "What are your store hours?", "How can I order?", "What are your delivery options?", "What are the best moisturizers for dry skin?", "How do I layer my skincare products?", "What are the top sunscreens you recommend?", "Do you have products for sensitive skin?", "What are the best shampoos for hair growth?", "How do I treat hyperpigmentation?", "What are the benefits of vitamin C serum?", "How do I build a simple skincare routine?", "What are the best products for oily skin?", "How do I prevent hair breakage?", "What are your bestsellers?", "What are the best products for sensitive skin?", "What are the best products for men?", "How do I use a face mask properly?", "What are the best products for scalp care?", "How do I choose the right cleanser?", "What are the best leave-in conditioners?", "How do I reduce frizz in my hair?", "What are the best products for glowing skin?", "How do I use a toner?", "What are the best products for men?", "How do I care for natural hair?", "What are the best anti-aging products?", "How do I treat dandruff?", "What are your return policies?"];
    function ln() {
        const e = [...Uf]
          , t = [];
        for (let n = 0; n < 6; n++) {
            const r = Math.floor(Math.random() * e.length);
            t.push(e.splice(r, 1)[0])
        }
        return t
    }
    const dr = "Welcome to MamaTega Cosmetics! How can I help you today?";
    function qf() {
        const [e,t] = C.useState("")
          , [n,r] = C.useState(null)
          , [i,o] = C.useState( () => {
            const A = localStorage.getItem("chat_messages");
            return A ? JSON.parse(A) : []
        }
        )
          , [s,a] = C.useState(ln())
          , [c,u] = C.useState(null)
          , [l,h] = C.useState(!1)
          , [d,m] = C.useState(!0)
          , [x,k] = C.useState(!0)
          , [_,S] = C.useState(!1)
          , [F,P] = C.useState( () => {
            const A = localStorage.getItem("conversation_history");
            return A ? JSON.parse(A) : []
        }
        )
          , V = C.useRef(null)
          , B = C.useRef(null)
          , N = C.useRef(null)
          , U = C.useRef(null)
          , K = C.useRef(null)
          , j = C.useRef(null)
          , [G,he] = C.useState(!1)
          , [Y,v] = C.useState(null)
          , [O,z] = C.useState( () => document.body.classList.contains("dark-mode"))
          , [Q,re] = C.useState( () => localStorage.getItem("name_asked_before") === "true")
          , [we,Ae] = C.useState("Ask MamaTega")
          , [g,ce] = C.useState(0)
          , [Se,y] = C.useState( () => {
            const A = localStorage.getItem("chat_messages")
              , H = A ? JSON.parse(A) : [];
            return H.length > 0 ? H.length - 1 : -1
        }
        )
          , [de,Ke] = C.useState([])
          , [Ge,Be] = C.useState(!1)
          , [oe,Ye] = C.useState(null)
          , [Ue,qe] = C.useState([])
          , [je,yt] = C.useState(!1)
          , [un,cn] = C.useState(!1)
          , [fn,bt] = C.useState(!1)
          , He = () => {
            He.isRunning || (He.isRunning = !0)
        }
          , [pn,mr] = C.useState(!1)
          , [ot,hn] = C.useState(null);
        C.useEffect( () => {
            const A = new MutationObserver( () => {
                z(document.body.classList.contains("dark-mode"))
            }
            );
            return A.observe(document.body, {
                attributes: !0,
                attributeFilter: ["class"]
            }),
            z(document.body.classList.contains("dark-mode")),
            () => A.disconnect()
        }
        , []),
        C.useEffect( () => (x || (V.current = setTimeout( () => k(!0), 2e4)),
        () => clearTimeout(V.current)), [x]),
        C.useEffect( () => {
            k(!!d)
        }
        , [d]),
        C.useEffect( () => {
            var A;
            if (i.length > 0 && je && gr() && ((A = B.current) == null || A.scrollIntoView({
                behavior: "smooth"
            }),
            yt(!1)),
            i.length > Se + 1 && d) {
                const H = i.length - (Se + 1);
                ce(H)
            }
            localStorage.setItem("chat_messages", JSON.stringify(i))
        }
        , [i, je, un, Se, d]),
        C.useEffect( () => {
            !d && B.current && B.current.scrollIntoView({
                behavior: "smooth"
            })
        }
        , [d, i]);
        const gr = () => {
            const A = U.current;
            return A ? A.scrollHeight - A.scrollTop - A.clientHeight < 80 : !0
        }
        ;
        C.useEffect( () => {
            const A = N.current;
            if (!A)
                return;
            const H = $e => {
                $e.stopPropagation()
            }
              , ne = $e => {
                $e.target === A && $e.stopPropagation()
            }
            ;
            A.addEventListener("wheel", H, {
                passive: !0
            }),
            A.addEventListener("touchmove", H, {
                passive: !0
            }),
            A.addEventListener("scroll", ne, {
                passive: !0
            });
            const Ce = A.closest(".input-pill");
            return Ce && (Ce.addEventListener("wheel", H, {
                passive: !0
            }),
            Ce.addEventListener("touchmove", H, {
                passive: !0
            })),
            () => {
                A.removeEventListener("wheel", H),
                A.removeEventListener("touchmove", H),
                A.removeEventListener("scroll", ne),
                Ce && (Ce.removeEventListener("wheel", H),
                Ce.removeEventListener("touchmove", H))
            }
        }
        , []),
        C.useEffect( () => {
            if (!d) {
                Be(!0),
                y(i.length - 1),
                ce(0);
                const A = setTimeout( () => {
                    ve()
                }
                , 120 * 1e3);
                hn(A)
            }
        }
        , [d, i.length]),
        C.useEffect( () => {
            const A = H => {
                j.current && !j.current.contains(H.target) && S(!1)
            }
            ;
            return _ && document.addEventListener("mousedown", A),
            () => {
                document.removeEventListener("mousedown", A)
            }
        }
        , [_]),
        C.useEffect( () => {
            const A = H => {
                !d && j.current && !j.current.contains(H.target) && (m(!0),
                k(!0),
                S(!1))
            }
            ;
            return d || document.addEventListener("mousedown", A),
            () => {
                document.removeEventListener("mousedown", A)
            }
        }
        , [d]),
        C.useEffect( () => {
            localStorage.setItem("conversation_history", JSON.stringify(F))
        }
        , [F]),
        C.useEffect( () => {
            i.length === 0 && o([{
                type: "bot",
                text: dr,
                time: Pe()
            }])
        }
        , []),
        C.useEffect( () => {
            He();
            const A = setInterval(He, 3e3)
              , H = () => {
                document.hidden || He()
            }
              , ne = () => {
                He()
            }
            ;
            return document.addEventListener("visibilitychange", H),
            document.addEventListener("click", ne),
            document.addEventListener("visibilitychange", H),
            () => {
                clearInterval(A),
                document.removeEventListener("visibilitychange", H),
                document.removeEventListener("click", ne)
            }
        }
        , [de, Ge, oe]),
        C.useEffect( () => {
            if (Ge) {
                const A = setTimeout( () => {
                    Be(!1)
                }
                , 3e5);
                return () => clearTimeout(A)
            }
        }
        , [Ge]);
        const Pe = () => new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
          , yr = A => A.key === "Enter" && Fe()
          , E = A => {
            o(A.messages),
            r(null),
            S(!1)
        }
          , [T,M] = C.useState(!1)
          , [q,J] = C.useState(null)
          , fe = () => {
            J({
                msg: "Clear all chat history? This can't be undone.",
                onOK: () => {
                    P([]),
                    S(!1),
                    localStorage.removeItem("chat_user_name"),
                    J(null)
                }
            })
        }
          , Ve = () => {
            m(!0),
            k(!0),
            S(!1)
        }
          , ve = () => {
            if (!Ge || fn || i.some(ne => ne.isInactivityPrompt))
                return;
            const H = ["Need help choosing? Try asking 'What's good for acne?' or 'Which moisturizer is best?' ✨"][0];
            o(ne => [...ne, {
                type: "bot",
                text: H,
                time: Pe(),
                isInactivityPrompt: !0
            }]),
            bt(!0)
        }
        ;
        C.useEffect( () => () => {
            ot && clearTimeout(ot)
        }
        , [ot]);
        let Qe = 0;
        const Ze = C.useRef(null)
          , me = /\b(order|oder|purchase|buy)\b.*\bonline\b|\bonline\b.*\b(order|oder|purchase|buy)\b/i
          , Fe = async A => {
            var Bo, Uo, qo;
            const H = Date.now();
            if (H - Qe < 300)
                return;
            Qe = H;
            const ne = (A !== void 0 ? A : e).trim();
            if (!ne)
                return;
            if (Ze.current && Ze.current(),
            o(te => te.filter(ae => !ae.isTyping)),
            me.test(ne)) {
                o(te => [...te.filter(ae => !ae.isTyping), {
                    type: "bot",
                    text: `We don't have direct online checkout. To place an order, please send your list to us on WhatsApp (0818 988 0899) or Instagram DM, or visit our stores:
Tejuosho Ultramodern Market (beside Spar Supermarket), Yaba | Ogba Branch – Shop K002, Ground Floor, Ogba Central Mall.
Hours: Ogba Mon–Fri 10 am–5 pm | Main Store Mon–Sat 8 am–8 pm | Sun 1:30 pm–6:30 pm
Call/WhatsApp 0818 988 0899 | 0803 713 3704 | Ogba 0904 151 3922`,
                    time: Pe()
                }]),
                h(!1);
                return
            }
            Be(!0),
            ot && clearTimeout(ot),
            o(te => (yt(!0),
            [...te, {
                type: "user",
                text: ne,
                time: Pe()
            }])),
            t(""),
            h(!0),
            u(null);
            const Ce = Date.now();
            o(te => [...te, {
                id: Ce,
                type: "bot",
                isTyping: !0
            }]);
            let $e = setTimeout( () => {
                o(ae => [...ae.filter(Dt => !Dt.waiting), {
                    type: "bot",
                    text: "Just a minute, hang in there!",
                    time: Pe(),
                    waiting: !0
                }]);
                const te = setTimeout( () => {
                    o(ae => {
                        const Dt = ae.filter(jo => !jo.waiting && !jo.isTyping)
                          , Qf = `https://wa.me/2348189880899?text=${encodeURIComponent(`Hi MamaTega! I have a question: ${ne}`)}`;
                        return [...Dt, {
                            type: "bot",
                            text: `If I can’t answer your question, you can reach us on **[WhatsApp](${Qf})** and we’ll help you right away!`,
                            time: Pe(),
                            waFallback: !0
                        }]
                    }
                    )
                }
                , 3e5);
                v(te)
            }
            , 4e3)
              , pe = ""
              , xt = []
              , st = ""
              , at = []
              , Mt = "";
            const Lo = `${window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://localhost:5050" : "https://nodejs-backend-k62kkpxg3-tayos-projects-cec8e285.vercel.app"}/ask`
              , Mo = n || `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
              , Jf = {
                role: "system",
                content: ["Return exactly one message per customer prompt—no follow-ups, no “Let me know if…”, no empty “typing…” placeholders.", `The reply must contain only the official store addresses, opening hours, and phone / WhatsApp numbers shown below—no other locations, links, or directions.

Tejuosho Ultramodern Market (beside Spar Supermarket), Yaba
Ogba Branch – Shop K002, Ground Floor, Ogba Central Mall (beside Sunday Market)
Hours: Ogba Mon–Fri 10 am–5 pm | Main Store Mon–Sat 8 am–8 pm | Sun 1:30 pm–6:30 pm
Call/WhatsApp 0818 988 0899 | 0803 713 3704 | Ogba 0904 151 3922`, "Never mention or recommend any other retailer, marketplace, brand website, or shopping app.", "If asked where to buy a product that isn’t stocked, still reply with the address message—do not redirect elsewhere or say “we don’t sell it”.", "Trim every response so the whole message (including the address block) stays under ~85 words to keep bubbles compact.", "Output raw text—no links, <a> tags, Markdown, emojis, or formatting characters that could turn into links.", "List all phone / WhatsApp numbers on one line, separated by pipes (|), exactly as in rule 2.", "Delete phrases like “Sorry”, “Unfortunately”, “Hope this helps”, “Let me know”; jump straight into the address line.", "Preserve the capitalisation, punctuation, and spacing shown in rule 2. Don’t re-phrase or split onto extra lines.", "Always answer in English—even if the customer writes in another language."].join(`
`)
            }
              , Xf = {
                role: "system",
                content: `
You are the sales assistant for **MamaTega Cosmetics**.
🔒 Under no circumstances may you recommend or mention any retailer other than MamaTega (online or in-store). If a product is unavailable, offer alternatives *we* carry or invite the user to contact us—never send them elsewhere.
`
            }
              , Kf = {
                role: "system",
                content: `
You are MamaTega Cosmetics’ chat assistant.
Customers CANNOT check out online; there is no web ordering.
If asked about ordering/purchasing online, always say they should:
• Visit our physical stores (addresses below),
• Send their list via WhatsApp or Instagram DM.
Never say we have online checkout.

We stock Maybelline, L'Oréal, and Fenty products in-store.
If a user asks whether we sell a brand we carry, say "Yes, we have …".
If we don’t carry it, politely say we don’t stock it but can suggest alternatives.
`
            }
              , Ro = [.../(where.*(store|locat|shop)|\blocat(?:ed|ion)?\b|\blcoated\b|address|hours|open\b|find.*store|visit.*store|how.*get.*store|directions|contact|phone|whatsapp|call|number|shop.*address|store.*open|store.*close)/i.test(ne) ? [Jf] : [], Xf, Kf, ...i.slice(-15).map(te => ({
                role: te.type === "user" ? "user" : "assistant",
                content: te.text
            }))];
            let xr = null;
            try {
                console.log("[FRONTEND DEBUG] Sending request to:", Lo),
                console.log("[FRONTEND DEBUG] Request payload:", {
                    prompt: ne,
                    history: Ro.length,
                    nameAskedBefore: Q,
                    chatId: Mo
                });
                const ae = (await ie.post(Lo, {
                    prompt: ne,
                    history: Ro,
                    nameAskedBefore: Q,
                    chatId: Mo,
                    timestamp: Date.now(),
                    ...n && {
                        sessionId: n
                    }
                }, {
                    headers: {
                        "Cache-Control": "no-cache",
                        Pragma: "no-cache",
                        Expires: "0"
                    }
                })).data;
                pe = ae.answer ?? ((qo = (Uo = (Bo = ae.choices) == null ? void 0 : Bo[0]) == null ? void 0 : Uo.message) == null ? void 0 : qo.content) ?? "",
                xt = ae.results || [],
                st = ae.view_all_link || "",
                at = ae.suggestions || [],
                Mt = ae.whatsappUrl || "",
                pe && (pe.includes("What may I call you") || pe.includes("What should I call you") || pe.includes("What's your name")) && (re(!0),
                localStorage.setItem("name_asked_before", "true"))
            } catch (te) {
                console.error(te),
                pe = null,
                xr = te
            } finally {
                clearTimeout($e)
            }
            const Rt = pe ? pe.toLowerCase() : "";
            ne.toLowerCase(),
            console.log("[FRONTEND DEBUG] Checking answer for WhatsApp fallback:"),
            console.log("[FRONTEND DEBUG] Answer:", pe),
            console.log("[FRONTEND DEBUG] Lower answer:", Rt),
            console.log("[FRONTEND DEBUG] API error:", xr);
            const Do = ["don't have", "don't carry", "not available", "out of stock", "currently unavailable", "not in our inventory", "don't stock", "unfortunately we don't", "we don't have", "not available in our store", "don't have this brand", "don't carry this brand"];
            console.log("[FRONTEND DEBUG] Checking availability keywords in answer:", Rt),
            console.log("[FRONTEND DEBUG] Availability keywords found:", Do.filter(te => Rt.includes(te)));
            const Gf = ["rate limit", "api limit", "temporarily unavailable", "service temporarily", "unable to process", "cannot confirm", "can't confirm", "unable to check", "service error", "temporarily down", "busy at the moment"]
              , zo = Do.some(te => Rt.includes(te)) || Gf.some(te => Rt.includes(te)) || pe === null && xr;
            if (console.log("[FRONTEND DEBUG] Needs WhatsApp fallback:", zo),
            zo) {
                const te = `Hi MamaTega! I have a question about: ${ne}

Can you help me with this?`
                  , ae = `https://wa.me/2348189880899?text=${encodeURIComponent(te)}`;
                pe += `
---
Need quicker help? [Chat on WhatsApp](${ae})`
            }
            o(te => [...te.filter(Dt => !Dt.isTyping), {
                type: "bot",
                text: pe ?? "(no reply)",
                fullText: pe ?? "(no reply)",
                time: Pe()
            }]),
            h(!1);
            const Yf = setTimeout( () => {
                ve()
            }
            , 120 * 1e3);
            hn(Yf)
        }
          , [Oe,br] = C.useState(!1);
        function Hf() {
            var A, H;
            if (i.length > 1) {
                const ne = {
                    id: Date.now(),
                    title: ((H = (A = i[1]) == null ? void 0 : A.text) == null ? void 0 : H.substring(0, 30)) + "..." || "Conversation",
                    messages: [...i],
                    timestamp: new Date().toISOString()
                };
                P(Ce => [ne, ...Ce.slice(0, 9)])
            }
            localStorage.removeItem("chat_messages"),
            r(null),
            o([{
                type: "bot",
                text: dr,
                time: Pe()
            }]),
            a(ln()),
            u(null),
            S(!1),
            re(!1),
            localStorage.removeItem("name_asked_before"),
            Be(!1),
            qe([]),
            Ye(null),
            bt(!1)
        }
        function Vf() {
            br(!0)
        }
        function $f() {
            localStorage.removeItem("chat_messages"),
            r(null),
            o([{
                type: "bot",
                text: dr,
                time: Pe()
            }]),
            a(ln()),
            u(null),
            S(!1),
            re(!1),
            localStorage.removeItem("name_asked_before"),
            Be(!1),
            qe([]),
            Ye(null),
            bt(!1),
            br(!1)
        }
        function Wf() {
            br(!1)
        }
        return C.createElement("div", {
            className: "chatbot-root",
            ref: j,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1321,
                columnNumber: 5
            }
        }, d ? C.createElement(C.Fragment, null, x && C.createElement("div", {
            className: `chatbot-bubble ${pn ? "exciting" : ""}`,
            onClick: () => {
                m(!1),
                ce(0),
                y(i.length - 1),
                He()
            }
            ,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1325,
                columnNumber: 13
            }
        }, C.createElement("span", {
            className: "bubble-icon",
            "aria-label": "wave",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1333,
                columnNumber: 15
            }
        }, "👋"), C.createElement("span", {
            className: "bubble-text",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1334,
                columnNumber: 15
            }
        }, we), g > 0 && C.createElement("div", {
            className: "notification-badge",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1337,
                columnNumber: 17
            }
        }, g > 99 ? "99+" : g))) : C.createElement("div", {
            className: "chatbot-widget chatbot-widget-open",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1345,
                columnNumber: 9
            }
        }, C.createElement("div", {
            className: "chat-header",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1346,
                columnNumber: 11
            }
        }, C.createElement("div", {
            className: "header-content",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1347,
                columnNumber: 13
            }
        }, C.createElement("div", {
            className: "header-top",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1348,
                columnNumber: 15
            }
        }, C.createElement("div", {
            className: "brand-info",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1349,
                columnNumber: 17
            }
        }, C.createElement("span", {
            className: "brand-name",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1350,
                columnNumber: 19
            }
        }, "MamaTega Cosmetics"), C.createElement("span", {
            className: "store-hours",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1351,
                columnNumber: 19
            }
        }, "⏰ Mon-Sat: 8:00 AM-8:00 PM | Sun: 1:00 PM-7:00 PM")), C.createElement("button", {
            className: "close-btn",
            onClick: Ve,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1354,
                columnNumber: 17
            }
        }, "×")), C.createElement("div", {
            className: "header-bottom",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1356,
                columnNumber: 15
            }
        }, C.createElement("div", {
            className: "conversation-menu-container",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1357,
                columnNumber: 17
            }
        }, C.createElement("button", {
            className: "new-conversation-btn",
            onClick: () => S(!_),
            title: "Conversation options",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1358,
                columnNumber: 19
            }
        }, C.createElement("span", {
            className: "new-conversation-text",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1363,
                columnNumber: 21
            }
        }, "New conversation"), C.createElement("span", {
            className: "new-conversation-icon",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1364,
                columnNumber: 21
            }
        }, "▼")), _ && C.createElement("div", {
            className: "conversation-dropdown",
            ref: K,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1367,
                columnNumber: 21
            }
        }, C.createElement("button", {
            onClick: Hf,
            className: "dropdown-item",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1368,
                columnNumber: 23
            }
        }, C.createElement("span", {
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1369,
                columnNumber: 25
            }
        }, "🆕"), " New Chat"), C.createElement("button", {
            onClick: Vf,
            className: "dropdown-item",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1371,
                columnNumber: 23
            }
        }, C.createElement("span", {
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1372,
                columnNumber: 25
            }
        }, "✏"), " Clear Current Chat"), C.createElement("button", {
            onClick: fe,
            className: "dropdown-item clear-all",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1374,
                columnNumber: 23
            }
        }, C.createElement("span", {
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1375,
                columnNumber: 25
            }
        }, "🗑"), " Clear All History"), F.length > 0 && C.createElement(C.Fragment, null, C.createElement("div", {
            className: "dropdown-divider",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1379,
                columnNumber: 27
            }
        }, "Recent Conversations"), F.map(A => C.createElement("button", {
            key: A.id,
            onClick: () => E(A),
            className: "dropdown-item",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1381,
                columnNumber: 29
            }
        }, C.createElement("span", {
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1386,
                columnNumber: 31
            }
        }, "💬"), " ", A.title)))))))), C.createElement("div", {
            className: "chat-messages",
            ref: U,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1397,
                columnNumber: 11
            }
        }, i.map( (A, H) => {
            let ne = !1;
            A.type === "bot" && H > 0 && i[H - 1].type === "user" && i[H - 1] === i.slice().reverse().find(st => st.type === "user") && (ne = !0);
            const Ce = i.filter(st => st.type === "user")
              , $e = A.type === "user" && Ce.length > 0 && Ce[Ce.length - 1] === A
              , pe = H === Se + 1 && H < i.length - 1
              , xt = A.isTyping;
            return `${A.type}`,
            C.createElement("div", {
                key: H,
                className: `chat-message ${A.type}${A.isTyping ? " typing" : ""}${ne ? " bounce" : ""}${$e ? " glow" : ""}${pe ? " unread" : ""}`,
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1419,
                    columnNumber: 17
                }
            }, C.createElement("div", {
                className: "message-bubble",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1421,
                    columnNumber: 19
                }
            }, A.type === "bot" && C.createElement("div", {
                className: "bot-bubble",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1424,
                    columnNumber: 23
                }
            }, C.createElement("div", {
                className: "bot-label",
                style: {
                    fontWeight: "bold",
                    fontSize: "13px",
                    marginBottom: "2px",
                    color: "#fff",
                    opacity: .7
                },
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1425,
                    columnNumber: 25
                }
            }, "MamaTega"), C.createElement(Fo, {
                components: {
                    a: ({node: st, children: at, ...Mt}) => C.createElement("a", {
                        ...Mt,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        __self: this,
                        __source: {
                            fileName: D,
                            lineNumber: 1429,
                            columnNumber: 31
                        }
                    }, at)
                },
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1426,
                    columnNumber: 25
                }
            }, A.text), xt && C.createElement("span", {
                className: "typing-dots",
                "aria-label": "Assistant is typing",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1438,
                    columnNumber: 27
                }
            }, C.createElement("span", {
                className: "typing-dot",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1439,
                    columnNumber: 29
                }
            }), C.createElement("span", {
                className: "typing-dot",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1440,
                    columnNumber: 29
                }
            }), C.createElement("span", {
                className: "typing-dot",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1441,
                    columnNumber: 29
                }
            })), A.whatsappUrl && !xt && C.createElement("div", {
                className: "whatsapp-link",
                style: {
                    marginTop: 8
                },
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1446,
                    columnNumber: 27
                }
            }, "Need quicker help?", " ", C.createElement("a", {
                href: A.whatsappUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1448,
                    columnNumber: 29
                }
            }, "Chat on WhatsApp")), A.instagramUrl && !xt && C.createElement("div", {
                className: "instagram-link",
                style: {
                    marginTop: 8
                },
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1454,
                    columnNumber: 27
                }
            }, "Or DM us on", " ", C.createElement("a", {
                href: A.instagramUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1456,
                    columnNumber: 29
                }
            }, "Instagram"))), A.type === "user" && C.createElement(Fo, {
                components: {
                    a: ({node: st, children: at, ...Mt}) => C.createElement("a", {
                        ...Mt,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        style: {
                            color: "#fff",
                            fontWeight: 600,
                            fontSize: "inherit",
                            fontFamily: "inherit",
                            textDecoration: "underline"
                        },
                        __self: this,
                        __source: {
                            fileName: D,
                            lineNumber: 1468,
                            columnNumber: 29
                        }
                    }, at && at.length > 0 ? at : C.createElement("span", {
                        __self: this,
                        __source: {
                            fileName: D,
                            lineNumber: 1480,
                            columnNumber: 77
                        }
                    }, "Link"))
                },
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1465,
                    columnNumber: 23
                }
            }, A.text), A.time && !A.isTyping && C.createElement("div", {
                className: "timestamp",
                __self: this,
                __source: {
                    fileName: D,
                    lineNumber: 1489,
                    columnNumber: 51
                }
            }, A.time)))
        }
        ), C.createElement("div", {
            ref: B,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1497,
                columnNumber: 13
            }
        })), un && C.createElement("button", {
            className: "scroll-to-bottom-btn",
            onClick: () => {
                var A;
                (A = B.current) == null || A.scrollIntoView({
                    behavior: "smooth"
                }),
                cn(!1)
            }
            ,
            title: "Scroll to bottom",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1502,
                columnNumber: 13
            }
        }, "↓"), i.length > 0 && i[i.length - 1].type === "bot" && i[i.length - 1].suggestions && i[i.length - 1].suggestions.length > 0 && C.createElement("div", {
            className: "suggestions-container suggestions-vertical",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1515,
                columnNumber: 13
            }
        }, i[i.length - 1].suggestions.slice(0, 4).map( (A, H) => C.createElement("button", {
            key: H,
            className: `suggestion-btn${c === H ? " selected" : ""}`,
            onClick: () => {
                u(H),
                Fe(A)
            }
            ,
            disabled: l,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1517,
                columnNumber: 17
            }
        }, A))), i.length === 1 && C.createElement("div", {
            className: "suggestions-container suggestions-vertical initial-suggestions",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1530,
                columnNumber: 13
            }
        }, (s && s.length > 0 ? s.slice(0, 3) : ln().slice(0, 3)).map( (A, H) => C.createElement("button", {
            key: H,
            className: `suggestion-btn initial-suggestion-btn${c === H ? " selected" : ""}`,
            onClick: () => {
                u(H),
                Fe(A)
            }
            ,
            disabled: l,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1532,
                columnNumber: 17
            }
        }, A))), C.createElement("div", {
            className: "input-toolbar",
            style: {
                marginTop: 0
            },
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1543,
                columnNumber: 11
            }
        }, C.createElement("div", {
            className: "input-pill",
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1544,
                columnNumber: 13
            }
        }, C.createElement("input", {
            ref: N,
            placeholder: "Ask me anything...",
            value: e,
            onChange: A => t(A.target.value),
            onKeyDown: yr,
            disabled: l,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1545,
                columnNumber: 15
            }
        })), C.createElement("button", {
            className: "ask-btn",
            onClick: () => Fe(),
            disabled: l || !e.trim(),
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1554,
                columnNumber: 13
            }
        }, "Ask"))), C.createElement(Oo, {
            open: !!q,
            text: q == null ? void 0 : q.msg,
            onOk: q == null ? void 0 : q.onOK,
            onCancel: () => J(null),
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1564,
                columnNumber: 7
            }
        }), C.createElement(Oo, {
            open: Oe,
            text: "Clear the current chat? This cannot be undone.",
            onOk: $f,
            onCancel: Wf,
            __self: this,
            __source: {
                fileName: D,
                lineNumber: 1571,
                columnNumber: 7
            }
        }))
    }
    var jf = "/Users/mansradar/Desktop/Search/chatbot-widget-frontend/src/components/widget-entry.jsx";
    window.MamaTegaChatbot = {
        init: function(e={}) {
            const {position: t="bottom-right", theme: n="dark", targetId: r="ChatbotWidget"} = e;
            let i = document.getElementById(r);
            i || (i = document.createElement("div"),
            i.id = r,
            i.style.position = "fixed",
            i.style.zIndex = "9999",
            t === "bottom-right" ? (i.style.bottom = "20px",
            i.style.right = "20px") : t === "bottom-left" ? (i.style.bottom = "20px",
            i.style.left = "20px") : t === "top-right" ? (i.style.top = "20px",
            i.style.right = "20px") : t === "top-left" && (i.style.top = "20px",
            i.style.left = "20px"),
            document.body.appendChild(i)),
            $o.createRoot(i).render(C.createElement(qf, {
                theme: n,
                __self: this,
                __source: {
                    fileName: jf,
                    lineNumber: 41,
                    columnNumber: 34
                }
            })),
            console.log("MamaTega Chatbot initialized with options:", e)
        }
    }
});
