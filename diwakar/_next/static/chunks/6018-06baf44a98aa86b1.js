(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
[6018], {
    76018: function(e, t, n) {
        "use strict";
        let a;
        n.d(t, {
            k: function() {
                return D
            }
        });
        var l = n(27618),
            i = n(81770);
        let r = new Intl.Segmenter(void 0, {
            granularity: "grapheme"
        });

        function o(e) {
            var t;
            let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "character";
            return "value" === n ? e ? [e] : [] : ("word" === n ? null !== (t = e.match(/\S+|\s+/gu)) && void 0 !== t ? t : [] : [...r.segment(e)].map(e => {
                let {
                    segment: t
                } = e;
                return t
            })).map(e => e.replaceAll(" ", "\xa0"))
        }
        let s = (0, i.createContext)(!1),
            c = (0, i.createContext)(null),
            d = {
                y: 0,
                scale: 1,
                rotate: 0,
                blur: 0,
                opacity: 1
            },
            h = {
                y: .35,
                scale: .6,
                rotate: 2,
                blur: .1,
                opacity: 0
            },
            u = { ...h,
                y: -.35
            },
            p = {
                y: 0,
                scale: .94,
                rotate: 0,
                blur: .08,
                opacity: 0
            },
            f = { ...d,
                scale: .9,
                opacity: 0
            };

        function m(e, t) {
            let n = new Map,
                a = 0;
            for (; a < Math.min(e.length, t.length) && e[a] === t[a];) n.set(a, a), a++;
            let l = e.length - 1,
                i = t.length - 1;
            for (; l >= a && i >= a && e[l] === t[i];) n.set(i--, l--);
            return n
        }
        let y = (e, t) => e.duration ? function(e) {
                if (e <= 0) return 0;
                if (e >= 1) return 1;
                let t = e;
                for (let n = 0; n < 7; n++) {
                    let n = ((.58 * t - .24) * t + .66) * t,
                        a = (1.74 * t - .48) * t + .66;
                    t = Math.max(0, Math.min(1, t - (n - e) / a))
                }
                return 1 - (1 - t) ** 3
            }((t - e.start) / e.duration) : 1,
            g = (e, t) => !e.duration || t >= e.start + e.duration,
            v = (e, t, n) => e + (t - e) * n,
            x = (e, t) => v(e.from, e.to, y(e, t)),
            w = (e, t) => {
                let n = y(e, t),
                    a = e.linearOpacity && e.duration ? Math.max(0, Math.min(1, (t - e.start) / e.duration)) : n;
                return {
                    y: v(e.from.y, e.to.y, n),
                    scale: v(e.from.scale, e.to.scale, n),
                    rotate: v(e.from.rotate, e.to.rotate, n),
                    blur: v(e.from.blur, e.to.blur, n),
                    opacity: v(e.from.opacity, e.to.opacity, a)
                }
            },
            b = e => ({
                from: e,
                to: e,
                start: 0,
                duration: 0
            });
        class M {
            update(e, t, n, a, l) {
                let i = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 200,
                    r = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
                    o = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : "crossfade",
                    s = "run" === this.by ? f : "word" === this.by ? p : h,
                    c = "run" === this.by ? f : "word" === this.by ? { ...p,
                        y: -p.y
                    } : u,
                    y = "character" === this.by ? .3 : 0,
                    g = { ...s,
                        y: s.y * r,
                        rotate: s.rotate * r
                    },
                    v = { ...c,
                        y: c.y * r,
                        rotate: c.rotate * r
                    },
                    b = this.order.map(e => this.glyphs.get(e)),
                    M = ("run" === this.by ? function(e, t) {
                        if (e.length * t.length > 65536) return m(e, t);
                        let n = t.length + 1,
                            a = new Uint32Array((e.length + 1) * n);
                        for (let l = e.length - 1; l >= 0; l--)
                            for (let i = t.length - 1; i >= 0; i--) a[l * n + i] = e[l] === t[i] ? 1 + a[(l + 1) * n + i + 1] : Math.max(a[(l + 1) * n + i], a[l * n + i + 1]);
                        let l = new Map,
                            i = 0,
                            r = 0;
                        for (; i < e.length && r < t.length;) e[i] === t[r] ? l.set(r++, i++) : a[(i + 1) * n + r] > a[i * n + r + 1] ? i++ : r++;
                        return l
                    } : m)(b.map(e => e.text), t.map(e => e.text)),
                    C = new Set,
                    N = [],
                    _ = [],
                    S = t.length - M.size,
                    E = 0;
                for (let [n, r] of t.entries()) {
                    let t = M.get(n),
                        o = void 0 === t ? void 0 : b[t];
                    if (o || (o = [...this.glyphs.values()].find(t => t.leaving && t.value === e && t.index === n && t.text === r.text && !C.has(t.id) && w(t.appearance, l).opacity > .001)), o) {
                        let t = x(o.position, l);
                        o.position = {
                            from: t,
                            to: r.x,
                            start: l,
                            duration: i
                        }, o.leaving && (o.appearance = {
                            from: w(o.appearance, l),
                            to: d,
                            start: l,
                            duration: i
                        }), o.leaving = !1, o.index = n, o.value = e
                    } else {
                        let t = this.nextId++,
                            s = S ? i * y * E++/S:0;o={id:t,text:r.text,index:n,value:e,leaving:!1,position:{from:r.x+a,to:r.x,start:l,duration:i},appearance:{from:g,to:d,start:l+s,duration:i,linearOpacity:"run"===this.by}},this.glyphs.set(t,o),_.push(o)}C.add(o.id),N.push(o.id)}let T=b.filter(e=>!C.has(e.id));for(let e of this.glyphs.values()){if(C.has(e.id))continue;let t=x(e.position,l);if(e.position={from:t,to:t-a,start:l,duration:i},e.leaving)"clear"===o&&e.appearance.start+e.appearance.duration>l+.4*i&&(e.appearance={from:w(e.appearance,l),to:v,start:l,duration:.4*i,linearOpacity:!0});else{let t=w(e.appearance,l);if(t.opacity<=.001&&e.appearance.from.opacity<=.001){this.glyphs.delete(e.id);continue}let n=T.indexOf(e);e.appearance={from:t,to:v,start:l+i*("clear"===o?0:y)*Math.max(0,n)/Math.max(1, T.length),
                            duration : "clear" === o ? .4 * i : i, linearOpacity: "clear" === o || "run" === this.by
                    }, e.leaving = !0
                }
            }
            if ("clear" === o) {
                let e = l;
                for (let t of this.glyphs.values()) t.leaving && w(t.appearance, l).opacity > .001 && (e = Math.max(e, t.appearance.start + t.appearance.duration));
                let t = Math.max(0, i - (e - l));
                _.forEach((n, a) => {
                    n.appearance.start = e + t * y * a / _.length, n.appearance.duration = t, n.appearance.linearOpacity = !0
                })
            } else if ("word" === this.by) {
                let e = !1;
                for (let t of this.glyphs.values()) {
                    if (!t.leaving) continue;
                    let n = w(t.appearance, l);
                    e || (e = n.opacity > .001);
                    let a = t.appearance.start + t.appearance.duration - l;
                    t.appearance = {
                        from: n,
                        to: v,
                        start: l,
                        duration: Math.max(0, Math.min(a, .38 * i)),
                        linearOpacity: !0
                    }
                }
                for (let t of _) t.appearance.start = l + (e ? .25 * i : 0), t.appearance.duration = i * (e ? .75 : 1), t.appearance.linearOpacity = !0
            }
            this.width = {
                from: x(this.width, l),
                to: n,
                start: l,
                duration: i
            }, this.order = N, this.value = e, i || this.settle()
        }
        settle() {
            for (let e of (this.width = b(this.width.to), this.glyphs.values())) e.leaving ? this.glyphs.delete(e.id) : (e.position = b(e.position.to), e.appearance = b(d))
        }
        sample(e) {
            let t = [],
                n = !g(this.width, e);
            for (let a of this.glyphs.values()) {
                if (a.leaving && g(a.appearance, e)) {
                    this.glyphs.delete(a.id);
                    continue
                }
                n || (n = !g(a.position, e) || !g(a.appearance, e)), t.push({
                    id: a.id,
                    text: a.text,
                    leaving: a.leaving,
                    x: x(a.position, e),
                    ...w(a.appearance, e)
                })
            }
            return {
                width: x(this.width, e),
                glyphs: t,
                moving: n,
                value: this.value
            }
        }
        constructor(e, t, n, a = "character") {
            for (let [l, i] of (this.by = a, this.nextId = 0, this.glyphs = new Map, this.order = [], this.value = e, this.width = b(n), t.entries())) {
                let t = this.nextId++;
                this.glyphs.set(t, {
                    id: t,
                    text: i.text,
                    index: l,
                    value: e,
                    leaving: !1,
                    position: b(i.x),
                    appearance: b(d)
                }), this.order.push(t)
            }
        }
    }
    var C = n(28508),
        N = n.n(C);
    let _ = new WeakMap,
        S = new WeakMap,
        E = new WeakMap,
        T = new Set,
        k = !1;

    function R(e) {
        let t;
        let n = getComputedStyle(e.element),
            a = (t = parseFloat(n.width), "border-box" !== n.boxSizing && (t += parseFloat(n.paddingLeft) + parseFloat(n.paddingRight) + parseFloat(n.borderLeftWidth) + parseFloat(n.borderRightWidth)), Math.round(64 * t) / 64),
            l = e.element.getBoundingClientRect(),
            i = new DOMMatrixReadOnly(n.transform),
            r = l.width / a,
            o = r / Math.abs(i.a);
        if (!a || !Number.isFinite(o) || !o) return;
        let s = l.left + l.width / 2,
            c = window.devicePixelRatio || 1;
        return {
            control: e,
            rect: l,
            scale: r,
            left: Math.round((a / 2 + (Math.round(s * c) / c - s) / o) * 64) / 64
        }
    }

    function F(e) {
        let {
            control: t,
            left: n
        } = e;
        t.element.style.left = "".concat(n, "px"), t.element.style.translate = "".concat(-n, "px")
    }

    function j() {
        k = !1;
        let e = [...T].map(R).filter(e => void 0 !== e);
        T.clear();
        let t = e.flatMap(e => {
            let {
                control: t,
                rect: n,
                scale: a
            } = e;
            return [...t.roots].map(e => {
                let t = (e.element.getBoundingClientRect().left - n.left) / a,
                    l = Math.round((e.baseLeft - t) * 64) / 64;
                return {
                    root: e,
                    left: l,
                    translate: e.baseLeft - l
                }
            })
        });
        for (let {
                root: n,
                left: a,
                translate: l
            } of (e.forEach(F), t)) n.element.style.left = "".concat(a, "px"), n.element.style.translate = "".concat(l, "px")
    }

    function O(e) {
        e.roots.size && (T.add(e), k || (k = !0, queueMicrotask(j)))
    }
    let A = new Set;

    function z(e) {
        A.add(e), void 0 === a && (a = requestAnimationFrame(function e() {
            a = void 0;
            let t = performance.now();
            for (let e of A) e(t) || A.delete(e);
            A.size && (a = requestAnimationFrame(e))
        }))
    }

    function P(e, t, n, a) {
        t[n] !== a && (t[n] = a, e[n] = a)
    }

    function L(e, t, n, a) {
        let l = "data-".concat(n);
        t[l] !== a && (t[l] = a, e.dataset[n] = a)
    }
    let B = (0, i.createContext)(void 0),
        I = (0, i.createContext)(null),
        X = (0, i.createContext)(!1),
        W = function() {
            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
            return t.filter(Boolean).join(" ")
        },
        q = i.memo(e => {
            let {
                value: t,
                by: n,
                decorated: a
            } = e;
            return (0, l.jsx)(l.Fragment, {
                children: o(t, n).map((e, t) => (0, l.jsx)("span", {
                    className: N().slot,
                    children: (0, l.jsx)("span", {
                        className: N().character,
                        children: a ? (0, l.jsxs)("span", {
                            className: N().surface,
                            "data-motion-ink": "",
                            children: [(0, l.jsx)("span", {
                                className: N().base,
                                children: e
                            }), (0, l.jsx)("span", {
                                className: N().tint,
                                children: e
                            })]
                        }) : (0, l.jsxs)(l.Fragment, {
                            children: [(0, l.jsx)("span", {
                                className: N().base,
                                children: e
                            }), (0, l.jsx)("span", {
                                className: N().tint,
                                children: e
                            })]
                        })
                    })
                }, t))
            })
        }),
        V = i.forwardRef(function(e, t) {
            var n;
            let {
                children: r,
                by: d = "character",
                handoff: h = "crossfade",
                animated: u,
                duration: p,
                width: f,
                align: m = "center",
                direction: y = "up",
                rollColor: g,
                className: v,
                style: x,
                ...w
            } = e, b = i.useContext(s), C = i.useContext(B), k = i.useContext(I), j = i.useContext(X), V = i.useContext(c), D = null !== V, J = function() {
                let [e, t] = i.useState(!1);
                return i.useEffect(() => {
                    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                        n = () => t(e.matches);
                    return n(), e.addEventListener("change", n), () => e.removeEventListener("change", n)
                }, []), e
            }(), U = (null === (n = null != u ? u : null == V ? void 0 : V.animated) || void 0 === n || n) && !J, {
                duration: Y,
                width: G
            } = function(e) {
                let {
                    duration: t = 200,
                    width: n
                } = e;
                return {
                    duration: Number.isFinite(t) ? Math.max(0, t) : 200,
                    width: void 0 !== n && Number.isFinite(n) ? Math.max(0, n) : void 0
                }
            }({
                duration: null != p ? p : null == V ? void 0 : V.duration,
                width: f
            }), H = String(r), [Q] = i.useState(() => ({
                value: H,
                width: G,
                align: m
            })), K = i.useRef(null), Z = i.useMemo(() => (function() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return e => {
                    for (let n of t) "function" == typeof n ? n(e) : n && (n.current = e)
                }
            })(K, t), [t]), $ = i.useRef(null), ee = i.useRef(null), et = i.useRef(null);
            return i.useLayoutEffect(() => {
                let e;
                if (b || !K.current || !$.current || !ee.current) return;
                let t = function(e, t, n, l, i) {
                    var r;
                    let o, s;
                    let c, d = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "center",
                        h = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "character",
                        u = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
                        p = arguments.length > 8 ? arguments[8] : void 0,
                        f = arguments.length > 9 ? arguments[9] : void 0,
                        m = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
                        y = [...n.childNodes].map(e => e.cloneNode(!0)),
                        g = e.style.width,
                        v = n.style.left,
                        x = n.style.right,
                        w = n.style.transform,
                        b = n.style.willChange,
                        C = function(e) {
                            var t;
                            let n = null === (t = e.closest) || void 0 === t ? void 0 : t.call(e, "[basics-button]");
                            if (!n) return;
                            let a = getComputedStyle(e);
                            if ("relative" !== a.position || "none" !== a.translate || "none" !== a.transform) return;
                            let l = E.get(n);
                            if (!l) {
                                let e = getComputedStyle(n);
                                if ("relative" !== e.position || !["auto", "0px"].includes(e.left) || "none" !== e.translate) return;
                                let t = new ResizeObserver(() => O(l));
                                l = {
                                    element: n,
                                    left: n.style.left,
                                    translate: n.style.translate,
                                    roots: new Set,
                                    observer: t
                                }, E.set(n, l), t.observe(n)
                            }
                            let i = {
                                element: e,
                                left: e.style.left,
                                translate: e.style.translate,
                                baseLeft: Math.round(64 * (parseFloat(a.left) || 0)) / 64
                            };
                            l.roots.add(i);
                            let r = l,
                                o = () => {
                                    let e = R(r);
                                    e && F(e)
                                };
                            return o(), O(r), {
                                sync: o,
                                schedule: () => O(r),
                                release() {
                                    r.roots.delete(i) && (e.style.left = i.left, e.style.translate = i.translate, r.roots.size || (r.observer.disconnect(), r.element.style.left = r.left, r.element.style.translate = r.translate, T.delete(r), E.delete(n)))
                                }
                            }
                        }(e),
                        k = !!(null === (r = e.closest) || void 0 === r ? void 0 : r.call(e, "[data-text-motion-bounds]")),
                        j = e.style.getPropertyValue("--TextMotion-ink-width"),
                        B = new Map,
                        I = !0,
                        X = {},
                        W = {},
                        q = t.cloneNode(!0);
                    q.setAttribute("aria-hidden", "true"), Object.assign(q.style, {
                        position: "fixed",
                        left: "0",
                        top: "0",
                        visibility: "hidden",
                        pointerEvents: "none",
                        contain: "layout style paint"
                    });
                    let V = function(e) {
                        var t;
                        let n = null !== (t = e.ownerDocument) && void 0 !== t ? t : document,
                            a = S.get(n);
                        if (!a) {
                            let t = n.createElement("span");
                            if ("function" != typeof t.attachShadow) return n.body.append(e), {
                                isolated: !1,
                                scale: () => 1,
                                dispose: () => e.remove()
                            };
                            Object.assign(t.style, {
                                position: "fixed",
                                left: "0",
                                top: "0",
                                width: "0",
                                height: "0",
                                visibility: "hidden",
                                pointerEvents: "none",
                                contain: "strict"
                            }), t.setAttribute("aria-hidden", "true"), t.setAttribute("data-text-measurement-surface", ""), a = {
                                host: t,
                                root: t.attachShadow({
                                    mode: "closed"
                                }),
                                users: 0
                            }, S.set(n, a), n.body.append(t)
                        }++a.users, a.root.append(e);
                        let l = !1;
                        return {
                            isolated: !0,
                            scale() {
                                let e = 1;
                                for (let t = a.host; t; t = t.parentElement) {
                                    let n = getComputedStyle(t).getPropertyValue("zoom");
                                    e *= n.endsWith("%") ? parseFloat(n) / 100 : parseFloat(n) || 1
                                }
                                return e
                            },
                            dispose() {
                                l || (l = !0, e.remove(), 0 == --a.users && (a.host.remove(), S.delete(n)))
                            }
                        }
                    }(q);
                    V.isolated && Object.assign(q.style, {
                        display: "inline-block",
                        width: "max-content",
                        minHeight: "1lh",
                        boxSizing: "border-box",
                        whiteSpace: "nowrap"
                    });
                    let D = "",
                        J = l,
                        U = i,
                        Y = d,
                        G = "up",
                        H = "crossfade",
                        Q = {
                            width: 0,
                            height: 0
                        },
                        K = new Map,
                        Z = new Set,
                        $ = (s = 0, {
                            read: e => null != o ? o : e - s,
                            hold(e) {
                                o = e
                            },
                            present: e => (void 0 !== o && (s = e - o, o = void 0), e - s)
                        });

                    function ee() {
                        let n = getComputedStyle(t),
                            a = V.scale(),
                            l = ["font-family", "font-size", "font-weight", "font-style", "font-stretch", "line-height", "font-kerning", "font-variant", "font-feature-settings", "font-variation-settings", "font-optical-sizing", "letter-spacing", "word-spacing", "text-transform", "direction"].map(e => [e, n.getPropertyValue(e)]),
                            i = JSON.stringify([l, a, [...t.children].map(e => e.textContent)]),
                            r = K.get(i);
                        if (!r) {
                            let e;
                            for (let [e, t] of l) q.style.setProperty(e, t);
                            if (q.replaceChildren(...[...t.childNodes].map(e => e.cloneNode(!0))), V.isolated)
                                for (let e of q.children) Object.assign(e.style, {
                                    position: "relative",
                                    display: "inline-block",
                                    isolation: "isolate",
                                    whiteSpace: "pre",
                                    verticalAlign: "baseline"
                                });
                            let n = q.getBoundingClientRect(),
                                o = [];
                            if (m) {
                                let n = [...t.children].map(e => {
                                    var t;
                                    return null !== (t = e.textContent) && void 0 !== t ? t : ""
                                });
                                q.textContent = n.join("");
                                let l = q.getBoundingClientRect();
                                e = l.width / a;
                                let i = q.firstChild;
                                if (i) {
                                    let e = document.createRange(),
                                        t = 0;
                                    for (let r of n) e.setStart(i, t), e.setEnd(i, t + r.length), o.push({
                                        text: r,
                                        x: (e.getBoundingClientRect().left - l.left) / a
                                    }), t += r.length
                                }
                            }
                            r = {
                                width: null != e ? e : n.width / a,
                                height: n.height / a,
                                slots: m ? o : [...q.children].map(e => {
                                    var t;
                                    return {
                                        text: null !== (t = e.textContent) && void 0 !== t ? t : "",
                                        x: (e.getBoundingClientRect().left - n.left) / a
                                    }
                                })
                            }, 8 === K.size && K.delete(K.keys().next().value), K.set(i, r)
                        }
                        Q = {
                            width: r.width,
                            height: r.height
                        };
                        let o = r.width,
                            s = 1;
                        if (void 0 === U || U !== parseFloat(e.style.width)) {
                            let e = t.getBoundingClientRect();
                            s = o > 0 ? e.width / o : r.height > 0 ? e.height / r.height : 1
                        }
                        let c = null != U ? U : o,
                            d = "rtl" === n.getPropertyValue("direction"),
                            h = "center" === Y ? (c - o) / 2 : "end" === Y !== d ? c - o : 0;
                        return {
                            width: c,
                            scale: s || 1,
                            slots: r.slots.map(e => ({ ...e,
                                x: e.x + h
                            }))
                        }
                    }
                    let et = ee(),
                        en = 0;
                    D = JSON.stringify([l, et.width, et.slots]);
                    let ea = new M(l, et.slots, et.width, h),
                        el = ea.sample(0);

                    function ei(t) {
                        var a;
                        let l = ea.sample(t),
                            i = null !== (a = null == f ? void 0 : f.render(t)) && void 0 !== a && a,
                            r = "".concat(l.width, "px");
                        e.style.width !== r && (e.style.width = r), p && e.style.setProperty("--TextMotion-ink-width", r);
                        let o = C || m;
                        if (P(n.style, W, "left", o ? "0px" : "calc(".concat(100 * en, "% - ").concat(et.width * en, "px)")), P(n.style, W, "right", o ? "0px" : "calc(".concat(et.width * en, "px - ").concat(100 * en, "%)")), P(n.style, W, "transform", C ? "none" : m ? "translateX(0px)" : "translateX(".concat((et.width - l.width) * en, "px)")), C && P(n.style, W, "willChange", "auto"), L(e, X, "motionPhase", l.moving ? "moving" : "rest"), l.moving) {
                            if (I) {
                                let e = 0;
                                for (let t of l.glyphs) t.blur > 0 && e++;
                                e > 24 && (I = !1)
                            }
                        } else I = !0;
                        let s = new Set;
                        for (let e of l.glyphs) s.add(e.id),
                            function(e, t, a) {
                                var l, i, r, o;
                                let s = B.get(e.id);
                                if (!s) {
                                    let t = document.createElement("span");
                                    t.className = N().slot;
                                    let a = document.createElement("span");
                                    a.className = N().character;
                                    let l = document.createElement("span");
                                    l.className = N().base, l.textContent = e.text;
                                    let i = document.createElement("span");
                                    i.className = N().tint, i.textContent = e.text;
                                    let r = p ? document.createElement("span") : void 0;
                                    r ? (r.className = N().surface, r.append(l, i), a.append(r)) : a.append(l, i), t.append(a), n.append(t), s = {
                                        slot: t,
                                        ink: a,
                                        base: l,
                                        tint: i,
                                        surface: r,
                                        anchorX: e.x,
                                        wrote: [{}, {}, {}, {}]
                                    }, B.set(e.id, s)
                                }
                                let {
                                    slot: d,
                                    ink: h,
                                    base: f,
                                    tint: m
                                } = s;
                                p && s.surface && (s.surface.style.setProperty("--TextMotion-ink-x", "".concat(e.x, "px")), s.decorated || (s.surface.dataset.motionInk = "", p(s.surface), s.decorated = !0));
                                let [y, g, v, x] = s.wrote;
                                L(d, y, "glyphId", String(e.id)), L(d, y, "leaving", String(e.leaving)), P(d.style, y, "visibility", Z.size && e.leaving ? "hidden" : ""), P(d.style, y, "position", "absolute"), P(d.style, y, "top", "0"), P(d.style, y, "left", "".concat(s.anchorX, "px")), P(d.style, y, "transform", "translateX(".concat(e.x - s.anchorX, "px)")), u ? P(d.style, y, "maskImage", e.leaving ? "linear-gradient(to right, #000 calc(".concat(t - e.x, "px - .3em), transparent ").concat(t - e.x, "px)") : "") : (C || k) && P(d.style, y, "maskImage", a ? "linear-gradient(to right, transparent ".concat(-e.x - 4, "px, #000 ").concat(-e.x, "px, #000 ").concat(t - e.x, "px, transparent ").concat(t - e.x + 4, "px)") : ""), P(h.style, g, "transform", "translateY(".concat(e.y, "em) scale(").concat(e.scale, ") rotate(").concat(e.rotate, "deg)")), P(h.style, g, "filter", "blur(".concat(I ? e.blur : 0, "em)")), P(h.style, g, "opacity", String(e.opacity)), c && s.treatment !== c && (m.style.color = (l = c, i = e.x, "rainbow" === l ? "hsl(".concat(260 - 280 * Math.max(0, Math.min(1, t > 0 ? i / t : 0)), " 85% 55%)") : l), h.dataset.tinted = "", s.treatment = c);
                                let w = (r = c, o = e.opacity, r ? 1 - Math.max(0, Math.min(1, o)) ** 6 : 0);
                                P(f.style, v, "opacity", String(1 - w)), P(m.style, x, "opacity", String(w))
                            }(e, l.width, l.moving);
                        for (let [e, t] of B) s.has(e) || (t.slot.remove(), B.delete(e));
                        for (let e of (null == C || C.schedule(), Z)) e();
                        return l.moving || i
                    }[...n.children].forEach((e, t) => {
                        let n = el.glyphs[t];
                        if (n) {
                            let t = e.firstElementChild,
                                a = p ? t.firstElementChild : void 0,
                                l = null != a ? a : t;
                            B.set(n.id, {
                                slot: e,
                                ink: t,
                                base: l.children[0],
                                tint: l.children[1],
                                surface: a,
                                anchorX: n.x,
                                wrote: [{}, {}, {}, {}]
                            })
                        }
                    }), ei(0);
                    let er = e => ei($.present(e)),
                        eo = (_.set(e, t => {
                            let a = t.lastElementChild,
                                l = new Map,
                                i = new Set(ea.sample($.read(performance.now())).glyphs.filter(e => e.opacity > .001).map(e => e.id));
                            a.replaceChildren();
                            let r = () => {
                                for (let [r, o] of (t.style.width = e.style.width, t.dataset.motionPhase = e.dataset.motionPhase, a.style.cssText = n.style.cssText, B)) {
                                    if (!i.has(r)) continue;
                                    let e = l.get(r);
                                    e || (e = o.slot.cloneNode(!0), l.set(r, e), a.append(e)), e.style.cssText = o.slot.style.cssText, e.style.visibility = "", e.dataset.leaving = o.slot.dataset.leaving;
                                    let t = e.firstElementChild;
                                    t.style.cssText = o.ink.style.cssText, o.ink.hasAttribute("data-tinted") && (t.dataset.tinted = "");
                                    let n = o.surface ? t.firstElementChild : t;
                                    o.surface && (n.style.cssText = o.surface.style.cssText), n.children[0].style.cssText = o.base.style.cssText, n.children[1].style.cssText = o.tint.style.cssText
                                }
                                for (let [e, t] of l) B.has(e) || (t.remove(), l.delete(e))
                            };
                            return Z.add(r), ei($.read(performance.now())), () => {
                                Z.delete(r), ei($.read(performance.now()))
                            }
                        }), () => _.delete(e));

                    function es(t, n, a) {
                        let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "center",
                            i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "up",
                            r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "crossfade",
                            o = !(arguments.length > 6) || void 0 === arguments[6] || arguments[6];
                        U = a, Y = l, G = i, H = r;
                        let s = $.read(performance.now());
                        ei(s), o && (null == f || f.update(s, n));
                        let c = ee(),
                            d = JSON.stringify([t, c.width, c.slots]);
                        if (d === D) {
                            !n && o && (ea.settle(), null == f || f.settle(), ei(s), $.present(performance.now()), A.delete(er)), (null == f ? void 0 : f.render(s)) && (o && n && $.hold(s), z(er));
                            return
                        }
                        D = d;
                        let h = e.style.width,
                            u = c.width - parseFloat(h),
                            p = 0;
                        if (0 !== u) {
                            null == C || C.sync();
                            let t = e.getBoundingClientRect();
                            e.style.width = "".concat(c.width, "px"), null == C || C.sync(), p = (e.getBoundingClientRect().left - t.left) / c.scale, e.style.width = h, null == C || C.sync()
                        }
                        if (Math.abs(u) > 1 / 32) {
                            var m;
                            en = null !== (m = [0, .5, 1].find(e => Math.abs(p + u * e) <= 1 / 32)) && void 0 !== m ? m : -p / u
                        }
                        ea.update(t, c.slots, c.width, p, s, n, "up" === G ? 1 : -1, H), J = t, ei(s) ? (n && $.hold(s), z(er)) : ($.present(performance.now()), A.delete(er))
                    }
                    return {
                        update: es,
                        setRollColor: e => {
                            c = e, ei($.read(performance.now()))
                        },
                        reflow: (e, t) => {
                            e === Q.width && void 0 !== t && Math.abs(t - Q.height) <= 1 / 64 || (K.clear(), es(J, 0, U, Y, G, H, !1))
                        },
                        settle: () => {
                            ea.settle(), null == f || f.settle(), ei($.present(performance.now())), A.delete(er)
                        },
                        dispose: () => {
                            eo(), Z.clear(), K.clear(), A.delete(er), A.size || void 0 === a || (cancelAnimationFrame(a), a = void 0), n.replaceChildren(...y), V.dispose(), e.style.width = g, n.style.left = v, n.style.right = x, n.style.transform = w, n.style.willChange = b, null == C || C.release(), p && e.style.setProperty("--TextMotion-ink-width", j), delete e.dataset.motionPhase
                        }
                    }
                }(K.current, $.current, ee.current, Q.value, Q.width, Q.align, d, D, C, null == k ? void 0 : k.participant, j);
                et.current = t;
                let n = new ResizeObserver(n => {
                    var a;
                    let [l] = n;
                    void 0 !== e && cancelAnimationFrame(e);
                    let i = null === (a = $.current) || void 0 === a ? void 0 : a.textContent;
                    e = requestAnimationFrame(() => {
                        var n;
                        e = void 0, (null === (n = $.current) || void 0 === n ? void 0 : n.textContent) === i && t.reflow(null == l ? void 0 : l.contentRect.width, null == l ? void 0 : l.contentRect.height)
                    })
                });
                return n.observe($.current), () => {
                    n.disconnect(), void 0 !== e && cancelAnimationFrame(e), t.dispose(), et.current = null
                }
            }, [Q, d, b, D, C, null == k ? void 0 : k.participant, j]), i.useLayoutEffect(() => {
                var e;
                null === (e = et.current) || void 0 === e || e.setRollColor(g)
            }, [g]), i.useLayoutEffect(() => {
                var e;
                let t = K.current;
                if (!(b || !t || t.closest("[data-flow-ink]"))) return null == V ? void 0 : null === (e = V.observeNative) || void 0 === e ? void 0 : e.call(V, t)
            }, [b, null == V ? void 0 : V.observeNative]), i.useLayoutEffect(() => {
                var e, t, n;
                U || null === (e = et.current) || void 0 === e || e.settle(), null === (t = et.current) || void 0 === t || t.update(H, U ? Y : 0, G, m, y, h), b || null == V || V.changed(!(null === (n = K.current) || void 0 === n ? void 0 : n.closest("[data-flow-ink]")))
            }, [H, U, Y, G, m, y, h, V, b, null == k ? void 0 : k.revision]), (0, l.jsxs)("span", { ...w,
                ref: Z,
                "data-text-motion": "",
                "data-motion-renderer": "owned",
                "data-align": m,
                "data-by": d,
                "data-handoff": h,
                className: W(N().root, v),
                style: { ...x,
                    ...void 0 === G ? {} : {
                        width: G
                    }
                },
                children: [(0, l.jsx)("span", {
                    className: N().hidden,
                    children: H
                }), (0, l.jsx)("span", {
                    ref: $,
                    className: N().ruler,
                    "aria-hidden": "true",
                    children: o(H, d).map((e, t) => (0, l.jsx)("span", {
                        className: N().character,
                        children: e
                    }, t))
                }), (0, l.jsx)("span", {
                    ref: ee,
                    className: N().paint,
                    "aria-hidden": "true",
                    children: b ? null : (0, l.jsx)(q, {
                        value: Q.value,
                        by: d,
                        decorated: !!C
                    })
                })]
            })
        }),
        D = i.forwardRef(function(e, t) {
            var n;
            let a = null !== (n = e.by) && void 0 !== n ? n : "character";
            return (0, i.createElement)(V, { ...e,
                by: a,
                key: a,
                ref: t
            })
        })
},
28508: function(e) {
    e.exports = {
        root: "TextMotion_root__uGeqC",
        ruler: "TextMotion_ruler__yIwDT",
        hidden: "TextMotion_hidden__XPyX0",
        paint: "TextMotion_paint__E3cTI",
        slot: "TextMotion_slot__Fkd_a",
        character: "TextMotion_character__Er4gT",
        base: "TextMotion_base__MTLUw",
        surface: "TextMotion_surface__pwp_x",
        tint: "TextMotion_tint__3YOQ6"
    }
}
}]);