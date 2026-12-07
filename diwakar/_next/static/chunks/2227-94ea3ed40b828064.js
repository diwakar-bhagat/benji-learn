"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2227], {
        30959: function(t, e, n) {
            n.d(e, {
                c: function() {
                    return k
                }
            });
            var i = n(81770);
            let r = "http://www.w3.org/2000/svg";
            class s {
                next() {
                    return this.seed ? (2147483648 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2147483648 : Math.random()
                }
                constructor(t) {
                    this.seed = t
                }
            }

            function o(t, e, n, i, r) {
                return {
                    type: "path",
                    ops: f(t, e, n, i, r)
                }
            }

            function a(t, e, n) {
                let i = (t || []).length;
                if (i > 2) {
                    let r = [];
                    for (let e = 0; e < i - 1; e++) r.push(...f(t[e][0], t[e][1], t[e + 1][0], t[e + 1][1], n));
                    return e && r.push(...f(t[i - 1][0], t[i - 1][1], t[0][0], t[0][1], n)), {
                        type: "path",
                        ops: r
                    }
                }
                return 2 === i ? o(t[0][0], t[0][1], t[1][0], t[1][1], n) : {
                    type: "path",
                    ops: []
                }
            }

            function h(t, e, n, i, r) {
                return function(t, e, n, i) {
                    let [r, s] = p(i.increment, t, e, i.rx, i.ry, 1, i.increment * u(.1, u(.4, 1, n), n), n), o = g(r, null, n);
                    if (!n.disableMultiStroke) {
                        let [r] = p(i.increment, t, e, i.rx, i.ry, 1.5, 0, n), s = g(r, null, n);
                        o = o.concat(s)
                    }
                    return {
                        estimatedPoints: s,
                        opset: {
                            type: "path",
                            ops: o
                        }
                    }
                }(t, e, r, function(t, e, n) {
                    let i = Math.max(n.curveStepCount, n.curveStepCount / Math.sqrt(200) * Math.sqrt(2 * Math.PI * Math.sqrt((Math.pow(t / 2, 2) + Math.pow(e / 2, 2)) / 2))),
                        r = Math.abs(t / 2),
                        s = Math.abs(e / 2),
                        o = 1 - n.curveFitting;
                    return r += l(r * o, n), s += l(s * o, n), {
                        increment: 2 * Math.PI / i,
                        rx: r,
                        ry: s
                    }
                }(n, i, r)).opset
            }

            function c(t) {
                return t.randomizer || (t.randomizer = new s(t.seed || 0)), t.randomizer.next()
            }

            function u(t, e, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                return n.roughness * i * (c(n) * (e - t) + t)
            }

            function l(t, e) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                return u(-t, t, e, n)
            }

            function f(t, e, n, i, r) {
                let s = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
                    o = s ? r.disableMultiStrokeFill : r.disableMultiStroke,
                    a = d(t, e, n, i, r, !0, !1);
                if (o) return a;
                let h = d(t, e, n, i, r, !0, !0);
                return a.concat(h)
            }

            function d(t, e, n, i, r, s, o) {
                let a = Math.pow(t - n, 2) + Math.pow(e - i, 2),
                    h = Math.sqrt(a),
                    u = 1;
                u = h < 200 ? 1 : h > 500 ? .4 : -.0016668 * h + 1.233334;
                let f = r.maxRandomnessOffset || 0;
                f * f * 100 > a && (f = h / 10);
                let d = f / 2,
                    g = .2 + .2 * c(r),
                    p = r.bowing * r.maxRandomnessOffset * (i - e) / 200,
                    m = r.bowing * r.maxRandomnessOffset * (t - n) / 200;
                p = l(p, r, u), m = l(m, r, u);
                let v = [],
                    _ = () => l(d, r, u),
                    w = () => l(f, r, u);
                return s && (o ? v.push({
                    op: "move",
                    data: [t + _(), e + _()]
                }) : v.push({
                    op: "move",
                    data: [t + l(f, r, u), e + l(f, r, u)]
                })), o ? v.push({
                    op: "bcurveTo",
                    data: [p + t + (n - t) * g + _(), m + e + (i - e) * g + _(), p + t + 2 * (n - t) * g + _(), m + e + 2 * (i - e) * g + _(), n + _(), i + _()]
                }) : v.push({
                    op: "bcurveTo",
                    data: [p + t + (n - t) * g + w(), m + e + (i - e) * g + w(), p + t + 2 * (n - t) * g + w(), m + e + 2 * (i - e) * g + w(), n + w(), i + w()]
                }), v
            }

            function g(t, e, n) {
                let i = t.length,
                    r = [];
                if (i > 3) {
                    let s = [],
                        o = 1 - n.curveTightness;
                    r.push({
                        op: "move",
                        data: [t[1][0], t[1][1]]
                    });
                    for (let e = 1; e + 2 < i; e++) {
                        let n = t[e];
                        s[0] = [n[0], n[1]], s[1] = [n[0] + (o * t[e + 1][0] - o * t[e - 1][0]) / 6, n[1] + (o * t[e + 1][1] - o * t[e - 1][1]) / 6], s[2] = [t[e + 1][0] + (o * t[e][0] - o * t[e + 2][0]) / 6, t[e + 1][1] + (o * t[e][1] - o * t[e + 2][1]) / 6], s[3] = [t[e + 1][0], t[e + 1][1]], r.push({
                            op: "bcurveTo",
                            data: [s[1][0], s[1][1], s[2][0], s[2][1], s[3][0], s[3][1]]
                        })
                    }
                    if (e && 2 === e.length) {
                        let t = n.maxRandomnessOffset;
                        r.push({
                            op: "lineTo",
                            data: [e[0] + l(t, n), e[1] + l(t, n)]
                        })
                    }
                } else 3 === i ? (r.push({
                    op: "move",
                    data: [t[1][0], t[1][1]]
                }), r.push({
                    op: "bcurveTo",
                    data: [t[1][0], t[1][1], t[2][0], t[2][1], t[2][0], t[2][1]]
                })) : 2 === i && r.push(...f(t[0][0], t[0][1], t[1][0], t[1][1], n));
                return r
            }

            function p(t, e, n, i, r, s, o, a) {
                let h = [],
                    c = [],
                    u = l(.5, a) - Math.PI / 2;
                c.push([l(s, a) + e + .9 * i * Math.cos(u - t), l(s, a) + n + .9 * r * Math.sin(u - t)]);
                for (let o = u; o < 2 * Math.PI + u - .01; o += t) {
                    let t = [l(s, a) + e + i * Math.cos(o), l(s, a) + n + r * Math.sin(o)];
                    h.push(t), c.push(t)
                }
                return c.push([l(s, a) + e + i * Math.cos(u + 2 * Math.PI + .5 * o), l(s, a) + n + r * Math.sin(u + 2 * Math.PI + .5 * o)]), c.push([l(s, a) + e + .98 * i * Math.cos(u + o), l(s, a) + n + .98 * r * Math.sin(u + o)]), c.push([l(s, a) + e + .9 * i * Math.cos(u + .5 * o), l(s, a) + n + .9 * r * Math.sin(u + .5 * o)]), [c, h]
            }

            function m(t, e) {
                return {
                    maxRandomnessOffset: 2,
                    roughness: "highlight" === t ? 3 : 1.5,
                    bowing: 1,
                    stroke: "#000",
                    strokeWidth: 1.5,
                    curveTightness: 0,
                    curveFitting: .95,
                    curveStepCount: 9,
                    fillStyle: "hachure",
                    fillWeight: -1,
                    hachureAngle: -41,
                    hachureGap: -1,
                    dashOffset: -1,
                    dashGap: -1,
                    zigzagOffset: -1,
                    combineNestedSvgPaths: !1,
                    disableMultiStroke: "double" !== t,
                    disableMultiStrokeFill: !1,
                    seed: e
                }
            }
            class v {
                get animate() {
                    return this._config.animate
                }
                set animate(t) {
                    this._config.animate = t
                }
                get animationDuration() {
                    return this._config.animationDuration
                }
                set animationDuration(t) {
                    this._config.animationDuration = t
                }
                get iterations() {
                    return this._config.iterations
                }
                set iterations(t) {
                    this._config.iterations = t
                }
                get color() {
                    return this._config.color
                }
                set color(t) {
                    this._config.color !== t && (this._config.color = t, this.refresh())
                }
                get strokeWidth() {
                    return this._config.strokeWidth
                }
                set strokeWidth(t) {
                    this._config.strokeWidth !== t && (this._config.strokeWidth = t, this.refresh())
                }
                get padding() {
                    return this._config.padding
                }
                set padding(t) {
                    this._config.padding !== t && (this._config.padding = t, this.refresh())
                }
                attach() {
                    if ("unattached" === this._state && this._e.parentElement) {
                        ! function() {
                            if (!window.__rno_kf_s) {
                                let t = window.__rno_kf_s = document.createElement("style");
                                t.textContent = "@keyframes rough-notation-dash { to { stroke-dashoffset: 0; } }", document.head.appendChild(t)
                            }
                        }();
                        let t = this._svg = document.createElementNS(r, "svg");
                        t.setAttribute("class", "rough-annotation");
                        let e = t.style;
                        e.position = "absolute", e.top = "0", e.left = "0", e.overflow = "visible", e.pointerEvents = "none", e.width = "100px", e.height = "100px";
                        let n = "highlight" === this._config.type;
                        if (this._e.insertAdjacentElement(n ? "beforebegin" : "afterend", t), this._state = "not-showing", n) {
                            let t = window.getComputedStyle(this._e).position;
                            t && "static" !== t || (this._e.style.position = "relative")
                        }
                        this.attachListeners()
                    }
                }
                detachListeners() {
                    window.removeEventListener("resize", this._resizeListener), this._ro && this._ro.unobserve(this._e)
                }
                attachListeners() {
                    this.detachListeners(), window.addEventListener("resize", this._resizeListener, {
                        passive: !0
                    }), !this._ro && "ResizeObserver" in window && (this._ro = new window.ResizeObserver(t => {
                        for (let e of t) e.contentRect && this._resizeListener()
                    })), this._ro && this._ro.observe(this._e)
                }
                haveRectsChanged() {
                    if (this._lastSizes.length) {
                        let t = this.rects();
                        if (t.length !== this._lastSizes.length) return !0;
                        for (let e = 0; e < t.length; e++)
                            if (!this.isSameRect(t[e], this._lastSizes[e])) return !0
                    }
                    return !1
                }
                isSameRect(t, e) {
                    let n = (t, e) => Math.round(t) === Math.round(e);
                    return n(t.x, e.x) && n(t.y, e.y) && n(t.w, e.w) && n(t.h, e.h)
                }
                isShowing() {
                    return "not-showing" !== this._state
                }
                refresh() {
                    this.isShowing() && !this.pendingRefresh && (this.pendingRefresh = Promise.resolve().then(() => {
                        this.isShowing() && this.show(), delete this.pendingRefresh
                    }))
                }
                show() {
                    switch (this._state) {
                        case "unattached":
                            break;
                        case "showing":
                            this.hide(), this._svg && this.render(this._svg, !0);
                            break;
                        case "not-showing":
                            this.attach(), this._svg && this.render(this._svg, !1)
                    }
                }
                hide() {
                    if (this._svg)
                        for (; this._svg.lastChild;) this._svg.removeChild(this._svg.lastChild);
                    this._state = "not-showing"
                }
                remove() {
                    this._svg && this._svg.parentElement && this._svg.parentElement.removeChild(this._svg), this._svg = void 0, this._state = "unattached", this.detachListeners()
                }
                render(t, e) {
                    let n = this._config;
                    e && ((n = JSON.parse(JSON.stringify(this._config))).animate = !1);
                    let i = this.rects(),
                        s = 0;
                    i.forEach(t => s += t.w);
                    let c = n.animationDuration || 800,
                        u = 0;
                    for (let e = 0; e < i.length; e++) {
                        let l = i[e].w / s * c;
                        (function(t, e, n, i, s, c) {
                            let u = [],
                                l = n.strokeWidth || 2,
                                f = function(t) {
                                    let e = t.padding;
                                    if (e || 0 === e) {
                                        if ("number" == typeof e) return [e, e, e, e];
                                        if (Array.isArray(e) && e.length) switch (e.length) {
                                            case 4:
                                                return [...e];
                                            case 1:
                                                return [e[0], e[0], e[0], e[0]];
                                            case 2:
                                                return [...e, ...e];
                                            case 3:
                                                return [...e, e[1]];
                                            default:
                                                return [e[0], e[1], e[2], e[3]]
                                        }
                                    }
                                    return [5, 5, 5, 5]
                                }(n),
                                d = void 0 === n.animate || !!n.animate,
                                g = n.iterations || 2,
                                p = n.rtl ? 1 : 0,
                                v = m("single", c);
                            switch (n.type) {
                                case "underline":
                                    {
                                        let t = e.y + e.h + f[2];
                                        for (let n = p; n < g + p; n++) n % 2 ? u.push(o(e.x + e.w, t, e.x, t, v)) : u.push(o(e.x, t, e.x + e.w, t, v));
                                        break
                                    }
                                case "strike-through":
                                    {
                                        let t = e.y + e.h / 2;
                                        for (let n = p; n < g + p; n++) n % 2 ? u.push(o(e.x + e.w, t, e.x, t, v)) : u.push(o(e.x, t, e.x + e.w, t, v));
                                        break
                                    }
                                case "box":
                                    {
                                        let t = e.x - f[3],
                                            n = e.y - f[0],
                                            i = e.w + (f[1] + f[3]),
                                            r = e.h + (f[0] + f[2]);
                                        for (let e = 0; e < g; e++) u.push(a([
                                            [t, n],
                                            [t + i, n],
                                            [t + i, n + r],
                                            [t, n + r]
                                        ], !0, v));
                                        break
                                    }
                                case "bracket":
                                    {
                                        let t = Array.isArray(n.brackets) ? n.brackets : n.brackets ? [n.brackets] : ["right"],
                                            i = e.x - 2 * f[3],
                                            r = e.x + e.w + 2 * f[1],
                                            s = e.y - 2 * f[0],
                                            o = e.y + e.h + 2 * f[2];
                                        for (let n of t) {
                                            let t;
                                            switch (n) {
                                                case "bottom":
                                                    t = [
                                                        [i, e.y + e.h],
                                                        [i, o],
                                                        [r, o],
                                                        [r, e.y + e.h]
                                                    ];
                                                    break;
                                                case "top":
                                                    t = [
                                                        [i, e.y],
                                                        [i, s],
                                                        [r, s],
                                                        [r, e.y]
                                                    ];
                                                    break;
                                                case "left":
                                                    t = [
                                                        [e.x, s],
                                                        [i, s],
                                                        [i, o],
                                                        [e.x, o]
                                                    ];
                                                    break;
                                                case "right":
                                                    t = [
                                                        [e.x + e.w, s],
                                                        [r, s],
                                                        [r, o],
                                                        [e.x + e.w, o]
                                                    ]
                                            }
                                            t && u.push(a(t, !1, v))
                                        }
                                        break
                                    }
                                case "crossed-off":
                                    {
                                        let t = e.x,
                                            n = e.y,
                                            i = t + e.w,
                                            r = n + e.h;
                                        for (let e = p; e < g + p; e++) e % 2 ? u.push(o(i, r, t, n, v)) : u.push(o(t, n, i, r, v));
                                        for (let e = p; e < g + p; e++) e % 2 ? u.push(o(t, r, i, n, v)) : u.push(o(i, n, t, r, v));
                                        break
                                    }
                                case "circle":
                                    {
                                        let t = m("double", c),
                                            n = e.w + (f[1] + f[3]),
                                            i = e.h + (f[0] + f[2]),
                                            r = e.x - f[3] + n / 2,
                                            s = e.y - f[0] + i / 2,
                                            o = Math.floor(g / 2),
                                            a = g - 2 * o;
                                        for (let e = 0; e < o; e++) u.push(h(r, s, n, i, t));
                                        for (let t = 0; t < a; t++) u.push(h(r, s, n, i, v));
                                        break
                                    }
                                case "highlight":
                                    {
                                        let t = m("highlight", c);l = .95 * e.h;
                                        let n = e.y + e.h / 2;
                                        for (let i = p; i < g + p; i++) i % 2 ? u.push(o(e.x + e.w, n, e.x, n, t)) : u.push(o(e.x, n, e.x + e.w, n, t))
                                    }
                            }
                            if (u.length) {
                                let e = function(t) {
                                        let e = [];
                                        for (let n of t) {
                                            let t = "";
                                            for (let i of n.ops) {
                                                let n = i.data;
                                                switch (i.op) {
                                                    case "move":
                                                        t.trim() && e.push(t.trim()), t = "M".concat(n[0], " ").concat(n[1], " ");
                                                        break;
                                                    case "bcurveTo":
                                                        t += "C".concat(n[0], " ").concat(n[1], ", ").concat(n[2], " ").concat(n[3], ", ").concat(n[4], " ").concat(n[5], " ");
                                                        break;
                                                    case "lineTo":
                                                        t += "L".concat(n[0], " ").concat(n[1], " ")
                                                }
                                            }
                                            t.trim() && e.push(t.trim())
                                        }
                                        return e
                                    }(u),
                                    o = [],
                                    a = [],
                                    h = 0,
                                    c = (t, e, n) => t.setAttribute(e, n);
                                for (let i of e) {
                                    let e = document.createElementNS(r, "path");
                                    if (c(e, "d", i), c(e, "fill", "none"), c(e, "stroke", n.color || "currentColor"), c(e, "stroke-width", "" + l), d) {
                                        let t = e.getTotalLength();
                                        o.push(t), h += t
                                    }
                                    t.appendChild(e), a.push(e)
                                }
                                if (d) {
                                    let t = 0;
                                    for (let e = 0; e < a.length; e++) {
                                        let n = a[e],
                                            r = o[e],
                                            c = h ? r / h * s : 0,
                                            u = i + t,
                                            l = n.style;
                                        l.strokeDashoffset = "" + r, l.strokeDasharray = "" + r, l.animation = "rough-notation-dash ".concat(c, "ms ease-out ").concat(u, "ms forwards"), t += c
                                    }
                                }
                            }
                        })(t, i[e], n, u + this._animationDelay, l, this._seed), u += l
                    }
                    this._lastSizes = i, this._state = "showing"
                }
                rects() {
                    let t = [];
                    if (this._svg) {
                        if (this._config.multiline) {
                            let e = this._e.getClientRects();
                            for (let n = 0; n < e.length; n++) t.push(this.svgRect(this._svg, e[n]))
                        } else t.push(this.svgRect(this._svg, this._e.getBoundingClientRect()))
                    }
                    return t
                }
                svgRect(t, e) {
                    let n = t.getBoundingClientRect();
                    return {
                        x: (e.x || e.left) - (n.x || n.left),
                        y: (e.y || e.top) - (n.y || n.top),
                        w: e.width,
                        h: e.height
                    }
                }
                constructor(t, e) {
                    this._state = "unattached", this._resizing = !1, this._seed = Math.floor(2147483648 * Math.random()), this._lastSizes = [], this._animationDelay = 0, this._resizeListener = () => {
                        this._resizing || (this._resizing = !0, setTimeout(() => {
                            this._resizing = !1, "showing" === this._state && this.haveRectsChanged() && this.show()
                        }, 400))
                    }, this._e = t, this._config = JSON.parse(JSON.stringify(e)), this.attach()
                }
            }
            /*! *****************************************************************************
            Copyright (c) Microsoft Corporation.

            Permission to use, copy, modify, and/or distribute this software for any
            purpose with or without fee is hereby granted.

            THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
            REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
            AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
            INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
            LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
            OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
            PERFORMANCE OF THIS SOFTWARE.
            ***************************************************************************** */
            var _ = function() {
                    return (_ = Object.assign || function(t) {
                        for (var e, n = 1, i = arguments.length; n < i; n++)
                            for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                        return t
                    }).apply(this, arguments)
                },
                w = (0, i.createContext)(null),
                b = (0, i.createContext)(null),
                y = function(t, e) {
                    var n = (0, i.useContext)(w),
                        r = (0, i.useContext)(b),
                        s = (0, i.useRef)({
                            annotation: t,
                            context: n,
                            dispatch: r,
                            order: e
                        });
                    (0, i.useEffect)(function() {
                        var t = s.current,
                            e = t.annotation,
                            n = t.context,
                            i = t.dispatch,
                            r = t.order;
                        if (n && i) return i({
                            type: "ADD",
                            payload: {
                                annotation: e,
                                order: r
                            }
                        })
                    }, [])
                },
                k = function(t) {
                    var e = t.animate,
                        n = void 0 === e || e,
                        r = t.animationDelay,
                        s = void 0 === r ? 0 : r,
                        o = t.animationDuration,
                        a = void 0 === o ? 800 : o,
                        h = t.brackets,
                        c = t.children,
                        u = t.color,
                        l = t.customElement,
                        f = t.getAnnotationObject,
                        d = t.iterations,
                        g = t.multiline,
                        p = t.order,
                        m = t.padding,
                        w = void 0 === m ? 5 : m,
                        b = t.show,
                        k = void 0 !== b && b,
                        x = t.strokeWidth,
                        M = void 0 === x ? 1 : x,
                        S = t.type,
                        O = function(t, e) {
                            var n = {};
                            for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && 0 > e.indexOf(i) && (n[i] = t[i]);
                            if (null != t && "function" == typeof Object.getOwnPropertySymbols)
                                for (var r = 0, i = Object.getOwnPropertySymbols(t); r < i.length; r++) 0 > e.indexOf(i[r]) && Object.prototype.propertyIsEnumerable.call(t, i[r]) && (n[i[r]] = t[i[r]]);
                            return n
                        }(t, ["animate", "animationDelay", "animationDuration", "brackets", "children", "color", "customElement", "getAnnotationObject", "iterations", "multiline", "order", "padding", "show", "strokeWidth", "type"]),
                        C = (0, i.useRef)(null),
                        R = (0, i.useRef)(),
                        E = (0, i.useRef)({
                            playing: !1,
                            timeout: null
                        }),
                        z = (0, i.useRef)({
                            animate: n,
                            animationDuration: a,
                            brackets: h,
                            color: u,
                            getAnnotationObject: f,
                            iterations: void 0 === d ? 2 : d,
                            multiline: void 0 !== g && g,
                            padding: w,
                            strokeWidth: M,
                            type: void 0 === S ? "underline" : S
                        }),
                        A = (0, i.useCallback)(function() {
                            E.current.timeout || (E.current.timeout = window.setTimeout(function() {
                                var t, e;
                                E.current.playing = !0, null === (e = null === (t = R.current) || void 0 === t ? void 0 : t.show) || void 0 === e || e.call(t), window.setTimeout(function() {
                                    E.current.playing = !1, E.current.timeout = null
                                }, a)
                            }, s))
                        }, [s, a]),
                        D = (0, i.useCallback)(function() {
                            var t, e;
                            null === (e = null === (t = R.current) || void 0 === t ? void 0 : t.hide) || void 0 === e || e.call(t), E.current.playing = !1, E.current.timeout && (clearTimeout(E.current.timeout), E.current.timeout = null)
                        }, []);
                    return y({
                        getAnnotation: (0, i.useCallback)(function() {
                            return R.current
                        }, [R]),
                        show: A,
                        hide: D
                    }, "string" == typeof p ? parseInt(p) : p), (0, i.useEffect)(function() {
                        var t = z.current,
                            e = t.getAnnotationObject;
                        return R.current = new v(C.current, t), e && e(R.current),
                            function() {
                                var t, e;
                                null === (e = null === (t = R.current) || void 0 === t ? void 0 : t.remove) || void 0 === e || e.call(t)
                            }
                    }, []), (0, i.useEffect)(function() {
                        k ? A() : D()
                    }, [R, k, s, E, a, A, D]), (0, i.useEffect)(function() {
                        R.current && (R.current.animate = n, R.current.animationDuration = a, R.current.color = u, R.current.strokeWidth = M, R.current.padding = w)
                    }, [R, n, a, u, M, w]), i.createElement(void 0 === l ? "span" : l, _({
                        ref: C
                    }, O), c)
                }
        },
        87810: function(t, e, n) {
            n.d(e, {
                I: function() {
                    return r
                }
            });
            var i = n(56718);

            function r(t, e, n) {
                var r;
                if ("string" == typeof t) {
                    let s = document;
                    e && ((0, i.k)(!!e.current, "Scope provided, but no element detected."), s = e.current), n ? (null !== (r = n[t]) && void 0 !== r || (n[t] = s.querySelectorAll(t)), t = n[t]) : t = s.querySelectorAll(t)
                } else t instanceof Element && (t = [t]);
                return Array.from(t || [])
            }
        },
        73255: function(t, e, n) {
            n.d(e, {
                Y: function() {
                    return o
                }
            });
            var i = n(81770),
                r = n(87810);
            let s = {
                some: 0,
                all: 1
            };

            function o(t) {
                let {
                    root: e,
                    margin: n,
                    amount: o,
                    once: a = !1
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, [h, c] = (0, i.useState)(!1);
                return (0, i.useEffect)(() => {
                    if (!t.current || a && h) return;
                    let i = {
                        root: e && e.current || void 0,
                        margin: n,
                        amount: o
                    };
                    return function(t, e) {
                        let {
                            root: n,
                            margin: i,
                            amount: o = "some"
                        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, a = (0, r.I)(t), h = new WeakMap, c = new IntersectionObserver(t => {
                            t.forEach(t => {
                                let n = h.get(t.target);
                                if (!!n !== t.isIntersecting) {
                                    if (t.isIntersecting) {
                                        let n = e(t);
                                        "function" == typeof n ? h.set(t.target, n) : c.unobserve(t.target)
                                    } else n && (n(t), h.delete(t.target))
                                }
                            })
                        }, {
                            root: n,
                            rootMargin: i,
                            threshold: "number" == typeof o ? o : s[o]
                        });
                        return a.forEach(t => c.observe(t)), () => c.disconnect()
                    }(t.current, () => (c(!0), a ? void 0 : () => c(!1)), i)
                }, [e, t, n, a, o]), h
            }
        }
    }
]);