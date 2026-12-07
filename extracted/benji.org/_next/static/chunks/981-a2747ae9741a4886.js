(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [981], {
        60746: function() {},
        99798: function(e, t, o) {
            "use strict";
            o.d(t, {
                SQ: function() {
                    return i
                },
                Xn: function() {
                    return f
                },
                hG: function() {
                    return ee
                },
                xD: function() {
                    return V
                }
            });
            var n = o(81770),
                r = o(27618),
                a = o(15183),
                l = e => e * e * (3 - 2 * e),
                s = [{
                    id: "pencil",
                    name: "Pencil",
                    key: "c",
                    defaultSize: 1,
                    defaultOpacity: .85,
                    options: e => ({
                        size: e,
                        thinning: .5,
                        streamline: .5,
                        simulatePressure: !0,
                        variance: .85
                    })
                }, {
                    id: "pen",
                    name: "Pen",
                    key: "p",
                    defaultSize: 6,
                    defaultOpacity: 1,
                    options: e => ({
                        size: e,
                        thinning: .5,
                        streamline: .5,
                        simulatePressure: !0,
                        easing: l,
                        variance: .3
                    })
                }, {
                    id: "fineliner",
                    name: "Fineliner",
                    key: "f",
                    defaultSize: 2,
                    defaultOpacity: 1,
                    options: e => ({
                        size: e,
                        thinning: 0,
                        streamline: .55,
                        simulatePressure: !1
                    })
                }, {
                    id: "marker",
                    name: "Marker",
                    key: "m",
                    defaultSize: 18,
                    defaultOpacity: 1,
                    options: e => ({
                        size: e,
                        thinning: .12,
                        streamline: .5,
                        simulatePressure: !0,
                        variance: .5
                    })
                }, {
                    id: "highlighter",
                    name: "Highlighter",
                    key: "h",
                    defaultSize: 28,
                    defaultOpacity: .75,
                    defaultColor: "#fff01f",
                    blend: "multiply",
                    options: e => ({
                        size: e,
                        thinning: 0,
                        streamline: .6,
                        simulatePressure: !1,
                        flatEnds: !0
                    })
                }, {
                    id: "brush",
                    name: "Brush",
                    key: "b",
                    defaultSize: 14,
                    defaultOpacity: 1,
                    options: e => ({
                        size: e,
                        thinning: .42,
                        streamline: .55,
                        simulatePressure: !0,
                        openAt: .5,
                        easing: l,
                        taperStart: 0,
                        taperEnd: 1.15 * e,
                        variance: .9
                    })
                }, {
                    id: "fountain",
                    name: "Fountain Pen",
                    key: "g",
                    defaultSize: 8,
                    defaultOpacity: 1,
                    options: e => ({
                        size: e,
                        nibAngle: 45,
                        nibContrast: .85,
                        thinning: .1,
                        streamline: .5,
                        simulatePressure: !0,
                        variance: .45
                    })
                }],
                i = Object.fromEntries(s.map(e => [e.id, e])),
                c = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);

            function d(e, t) {
                let o = 0;
                for (let t = 0; t < e.length; t++) {
                    let n = e[t],
                        r = e[(t + 1) % e.length];
                    o += n[0] * r[1] - r[0] * n[1]
                }
                t.push(o < 0 ? e.reverse() : e)
            }

            function u(e, t, o, n) {
                let r = Math.max(10, Math.min(40, Math.ceil(Math.PI / Math.acos(Math.max(-1, 1 - .12 / o))))),
                    a = o / Math.cos(Math.PI / r),
                    l = [];
                for (let o = 0; o < r; o++) {
                    let n = o / r * Math.PI * 2;
                    l.push([e + Math.cos(n) * a, t + Math.sin(n) * a])
                }
                d(l, n)
            }

            function p(e) {
                return Math.round(10 * e) / 10
            }

            function f(e, t, o) {
                let n = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                    r = arguments.length > 4 ? arguments[4] : void 0;
                return function(e) {
                    let t = "";
                    for (let o of e)
                        if (!(o.length < 3)) {
                            t += "M".concat(p(o[0][0]), ",").concat(p(o[0][1]));
                            for (let e = 1; e < o.length; e++) t += "L".concat(p(o[e][0]), ",").concat(p(o[e][1]));
                            t += "Z"
                        }
                    return t
                }(function(e) {
                    var t, o, n, r, a;
                    let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        {
                            size: s = 16,
                            thinning: i = .5,
                            streamline: p = .5,
                            easing: f = e => e,
                            simulatePressure: h = !0,
                            taperStart: x = 0,
                            taperEnd: m = 0,
                            variance: v = 0,
                            nibAngle: g = 0,
                            nibContrast: j = 0,
                            openAt: b = 1,
                            flatEnds: y = !1
                        } = l;
                    if (s <= 0 || 0 === e.length) return [];
                    let C = s / 2,
                        k = [],
                        M = Math.max(.6, Math.min(3, C / 3)),
                        w = function(e, t, o) {
                            let n = .15 + (1 - t) * .85,
                                r = [e[0]];
                            for (let t = 1; t < e.length; t++) {
                                let o = r[r.length - 1];
                                r.push([o[0] + (e[t][0] - o[0]) * n, o[1] + (e[t][1] - o[1]) * n, e[t][2]])
                            }
                            let a = [0];
                            for (let e = 1; e < r.length; e++) a.push(c(r[e], r[e - 1]));
                            let l = [],
                                s = 0;
                            l.push({
                                p: [r[0][0], r[0][1]],
                                pressure: r[0][2] >= 0 ? r[0][2] : .5,
                                speed: a[0],
                                along: 0
                            });
                            let i = 0;
                            for (let e = 1; e < r.length; e++) {
                                let t = r[e - 1],
                                    n = r[e],
                                    d = c(t, n);
                                if (0 === d) continue;
                                let u = o - i;
                                for (; u <= d;) {
                                    let r = u / d;
                                    s += o, l.push({
                                        p: [t[0] + (n[0] - t[0]) * r, t[1] + (n[1] - t[1]) * r],
                                        pressure: n[2] >= 0 ? n[2] : .5,
                                        speed: a[e],
                                        along: s
                                    }), u += o
                                }
                                i = d - (u - o)
                            }
                            let d = r[r.length - 1],
                                u = l[l.length - 1];
                            return c(u.p, d) > .01 && l.push({
                                p: [d[0], d[1]],
                                pressure: d[2] >= 0 ? d[2] : .5,
                                speed: a[a.length - 1],
                                along: u.along + c(u.p, d)
                            }), l
                        }(e, p, M);
                    if (1 === w.length) {
                        let e = h ? 1 - i + i * f(Math.max(0, Math.min(1, b))) : 1;
                        return u(w[0].p[0], w[0].p[1], Math.max(.4, x > 0 ? .2 * C : C * e), k), k
                    }
                    let S = w[w.length - 1].along,
                        z = 1,
                        N = x,
                        R = m,
                        O = i,
                        E = e => 1;
                    if (v > 0) {
                        let o;
                        let n = (o = Math.imul((o = 374761393 * Math.round(16 * (t = e[0])[0]) + 668265263 * Math.round(16 * t[1]) | 0) ^ o >>> 13, 1274126177), () => {
                            let e = Math.imul((o = o + 1831565813 | 0) ^ o >>> 15, 1 | o);
                            return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 4294967296
                        });
                        z = 1 + (n() - .5) * .2 * v, N = x * (.55 + .9 * n()), R = m * (.55 + .9 * n()), O = Math.min(1, i * (.7 + .62 * n()));
                        let r = n() * Math.PI * 2,
                            a = n() * Math.PI * 2,
                            l = n() * Math.PI * 2,
                            s = 60 + 90 * n(),
                            c = 26 + 28 * n(),
                            d = 11 + 10 * n(),
                            u = .115 * v;
                        E = e => 1 + u * (.5 * Math.sin(e / s + r) + .32 * Math.sin(e / c + a) + .18 * Math.sin(e / d + l))
                    }
                    let P = Array(w.length),
                        T = 1 - Math.exp(-M / 14),
                        L = h ? b : w[0].pressure;
                    for (let e = 0; e < w.length; e++) {
                        if (h) {
                            let t = 1 - Math.min(1, w[e].speed / 26);
                            L += (t - L) * T
                        } else L = w[e].pressure;
                        let t = C * (1 - O + O * f(Math.max(0, Math.min(1, L)))) * z * E(w[e].along);
                        if (j > 0) {
                            let o = Math.max(2, Math.round(C / M)),
                                n = w[Math.max(0, e - o)],
                                r = w[Math.min(w.length - 1, e + o)],
                                a = r.p[0] - n.p[0],
                                l = r.p[1] - n.p[1];
                            Math.hypot(a, l) > 0 && (t *= 1 - j * (1 - Math.abs(Math.sin(Math.atan2(l, a) - g * Math.PI / 180))))
                        }
                        P[e] = t
                    }
                    let _ = Math.max(1, Math.round(C / M));
                    for (let e = 0; e < 2; e++) {
                        let e = P.slice();
                        for (let t = 0; t < P.length; t++) {
                            let o = 0,
                                n = 0;
                            for (let r = -_; r <= _; r++) {
                                let a = t + r;
                                !(a < 0) && !(a >= e.length) && (o += e[a], n++)
                            }
                            P[t] = o / n
                        }
                    }
                    let B = Math.min(N, .5 * S),
                        F = Math.min(R, .5 * S);
                    if (B > 0 || F > 0)
                        for (let e = 0; e < w.length; e++) {
                            let t = Math.pow(Math.min(B > 0 ? Math.min(1, w[e].along / B) : 1, F > 0 ? Math.min(1, (S - w[e].along) / F) : 1), .55);
                            P[e] *= .1 + .9 * t
                        }
                    for (let e = 0; e < P.length; e++) P[e] = Math.max(.4, P[e]);
                    for (let e = 0; e < w.length - 1; e++) {
                        let [t, l] = w[e].p, [s, i] = w[e + 1].p, c = s - t, p = i - l, f = Math.hypot(c, p);
                        if (0 === f) continue;
                        let h = -p / f,
                            x = c / f,
                            m = c / f * .35,
                            v = p / f * .35,
                            g = t - m,
                            j = l - v,
                            b = s + m,
                            C = i + v,
                            M = P[e],
                            S = P[e + 1];
                        d([
                            [g + h * M, j + x * M],
                            [b + h * S, C + x * S],
                            [b - h * S, C - x * S],
                            [g - h * M, j - x * M]
                        ], k);
                        let z = t - (null !== (r = null === (o = w[e - 1]) || void 0 === o ? void 0 : o.p[0]) && void 0 !== r ? r : t - c),
                            N = l - (null !== (a = null === (n = w[e - 1]) || void 0 === n ? void 0 : n.p[1]) && void 0 !== a ? a : l - p),
                            R = Math.hypot(z, N) || 1,
                            O = Math.abs(Math.atan2(p / f, c / f) - Math.atan2(N / R, z / R)),
                            E = Math.min(O, 2 * Math.PI - O);
                        (0 === e && !y || e > 0 && Math.max(M, S) * E > .12 || Math.abs(S - M) > .4) && u(t, l, M, k)
                    }
                    if (!y) {
                        let e = w[w.length - 1];
                        u(e.p[0], e.p[1], P[P.length - 1], k)
                    }
                    return k
                }(o, { ...i[e].options(t),
                    ...(null == r ? void 0 : r.simulatePressure) === void 0 ? null : {
                        simulatePressure: r.simulatePressure
                    },
                    ...(null == r ? void 0 : r.taper) === void 0 ? null : {
                        taperStart: r.taper,
                        taperEnd: r.taper
                    },
                    ...(null == r ? void 0 : r.nibAngle) === void 0 ? null : {
                        nibAngle: r.nibAngle
                    },
                    last: n
                }))
            }

            function h(e) {
                return Math.max(.75, e / 2)
            }
            var x = 0,
                m = () => ++x;

            function v(e) {
                if (0 === e.length) return "";
                let t = e => Math.round(100 * e) / 100;
                if (1 === e.length) return "M".concat(t(e[0][0]), " ").concat(t(e[0][1]), " l0.01 0.01");
                let o = "M".concat(t(e[0][0]), " ").concat(t(e[0][1]));
                for (let n = 1; n < e.length - 1; n++) {
                    let r = (e[n][0] + e[n + 1][0]) / 2,
                        a = (e[n][1] + e[n + 1][1]) / 2;
                    o += " Q".concat(t(e[n][0]), " ").concat(t(e[n][1]), " ").concat(t(r), " ").concat(t(a))
                }
                let n = e[e.length - 1];
                return o + " L".concat(t(n[0]), " ").concat(t(n[1]))
            }

            function g(e) {
                let t = e.map((e, t) => e.erase ? t : -1).filter(e => e >= 0),
                    o = [],
                    n = [];
                return e.forEach((e, r) => {
                    if (e.erase) {
                        n.length && (o.push({
                            ink: n,
                            erasers: t.filter(e => e > r - 1)
                        }), n = []);
                        return
                    }
                    n.push(r)
                }), n.length && o.push({
                    ink: n,
                    erasers: []
                }), o
            }

            function j(e) {
                return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
            }

            function b(e, t, o, n) {
                let r = g(e).map((n, r) => {
                    let a = n.ink.map(t => (function(e) {
                        let t = "multiply" === i[e.pen].blend ? ' style="mix-blend-mode:multiply"' : "",
                            o = 'fill="'.concat(j(e.color), '" fill-opacity="').concat(e.opacity, '"').concat(t),
                            n = f(e.pen, e.size, e.points, !0, e.shape);
                        if (n) return '<path d="'.concat(n, '" ').concat(o, "/>");
                        if (e.points.length) {
                            let [t, n] = e.points[0];
                            return '<circle cx="'.concat(t, '" cy="').concat(n, '" r="').concat(h(e.size), '" ').concat(o, "/>")
                        }
                        return ""
                    })(e[t])).filter(Boolean).join("");
                    if (!a) return "";
                    if (!n.erasers.length) return a;
                    let l = "e".concat(r),
                        s = n.erasers.map(t => {
                            let o = e[t];
                            return '<path d="'.concat(v(o.points), '" stroke="#000" stroke-width="').concat(o.size, '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')
                        }).join("");
                    return '<mask id="'.concat(l, '" maskUnits="userSpaceOnUse" x="0" y="0" width="').concat(t, '" height="').concat(o, '"><rect width="').concat(t, '" height="').concat(o, '" fill="#fff"/>').concat(s, '</mask><g mask="url(#').concat(l, ')">').concat(a, "</g>")
                }).join("");
                return '<svg xmlns="http://www.w3.org/2000/svg" width="'.concat(t, '" height="').concat(o, '" viewBox="0 0 ').concat(t, " ").concat(o, '">') + (n && "transparent" !== n ? '<rect width="'.concat(t, '" height="').concat(o, '" fill="').concat(j(n), '"/>') : "") + r + "</svg>"
            }
            async function y(e, t, o, n) {
                let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
                    a = b(e, t, o, n),
                    l = "data:image/svg+xml;charset=utf-8,".concat(encodeURIComponent(a)),
                    s = new Image;
                s.crossOrigin = "anonymous", await new Promise((e, t) => {
                    s.onload = () => e(), s.onerror = () => t(Error("Could not rasterise the drawing")), s.src = l
                });
                let i = document.createElement("canvas");
                i.width = Math.max(1, Math.round(t * r)), i.height = Math.max(1, Math.round(o * r));
                let c = i.getContext("2d");
                if (!c) throw Error("Could not get a 2D context");
                return c.drawImage(s, 0, 0, i.width, i.height), new Promise((e, t) => {
                    i.toBlob(o => o ? e(o) : t(Error("Could not encode the PNG")), "image/png")
                })
            }
            var C = ["#111111", "#5c5c5c", "#9a9a9a", "#ffffff", "#a83129", "#e03131", "#f76707", "#f59f00", "#ffd43b", "#74b816", "#2f9e44", "#0ca678", "#1098ad", "#1c7ed6", "#4263eb", "#7048e8", "#ae3ec9", "#d6336c"],
                k = ["#111111", "#9a9a9a", "#ffffff", "#e03131", "#f76707", "#ffd43b", "#2f9e44", "#1c7ed6", "#7048e8"];

            function M(e) {
                let {
                    drawing: t,
                    board: o,
                    background: a = "#ffffff",
                    tool: l,
                    showBrushCursor: s = !0,
                    disabled: c = !1,
                    className: d,
                    style: u
                } = e, p = (0, n.useId)().replace(/:/g, ""), x = (0, n.useRef)(null), [j, b] = (0, n.useState)([]), [y, C] = (0, n.useState)(null), k = (0, n.useRef)(!1), M = (0, n.useRef)([]), S = (0, n.useRef)(null), z = (0, n.useRef)(!1), N = (0, n.useRef)(null), R = (0, n.useRef)(!1), O = (0, n.useCallback)((e, t) => {
                    let n = x.current;
                    if (!n) return {
                        x: 0,
                        y: 0
                    };
                    let r = n.getBoundingClientRect(),
                        a = Math.min(r.width / o.w, r.height / o.h),
                        l = (r.width - o.w * a) / 2,
                        s = (r.height - o.h * a) / 2;
                    return {
                        x: (e - r.left - l) / a,
                        y: (t - r.top - s) / a
                    }
                }, [o.w, o.h]);
                (0, n.useRef)({
                    tool: l,
                    drawing: t
                }).current = {
                    tool: l,
                    drawing: t
                };
                let E = e => !!c || ("pen" === e.pointerType && (z.current = !0), "touch" === e.pointerType && z.current),
                    P = e => {
                        if (e && e.pointerId !== S.current || (S.current = null, !k.current)) return;
                        k.current = !1, N.current = null;
                        let o = M.current;
                        M.current = [], b([]), o.length && t.commit([...t.strokes, "eraser" === l.kind ? {
                            id: m(),
                            pen: "pen",
                            color: "#000",
                            size: l.size,
                            opacity: 1,
                            points: o,
                            erase: !0
                        } : {
                            id: m(),
                            pen: l.pen,
                            color: l.color,
                            size: l.size,
                            opacity: l.opacity,
                            points: o,
                            shape: { ...l.shape,
                                simulatePressure: !R.current
                            }
                        }])
                    },
                    T = (0, n.useMemo)(() => {
                        let e = t.strokes;
                        return g(e).map(t => ({
                            erasers: t.erasers.map(t => ({
                                d: v(e[t].points),
                                width: e[t].size
                            })),
                            ink: t.ink.map(t => {
                                let o = e[t];
                                return {
                                    id: o.id,
                                    d: f(o.pen, o.size, o.points, !0, o.shape),
                                    color: o.color,
                                    opacity: o.opacity,
                                    blend: "multiply" === i[o.pen].blend,
                                    dot: o.points.length ? {
                                        x: o.points[0][0],
                                        y: o.points[0][1],
                                        r: h(o.size)
                                    } : null
                                }
                            })
                        }))
                    }, [t.strokes, p]),
                    L = (0, n.useRef)(null);
                y && (L.current = y);
                let _ = y && y.x >= 0 && y.y >= 0 && y.x <= o.w && y.y <= o.h;
                return (0, r.jsxs)("svg", {
                    ref: x,
                    width: "100%",
                    height: "100%",
                    viewBox: "0 0 ".concat(o.w, " ").concat(o.h),
                    className: d,
                    style: {
                        display: "block",
                        pointerEvents: c ? "none" : void 0,
                        touchAction: c ? "auto" : "none",
                        WebkitUserSelect: c ? "auto" : "none",
                        userSelect: c ? "auto" : "none",
                        WebkitTapHighlightColor: "transparent",
                        cursor: c ? "default" : s ? "none" : "crosshair",
                        ...u
                    },
                    onPointerDown: e => {
                        if (E(e) || null !== S.current) return;
                        e.preventDefault(), S.current = e.pointerId;
                        try {
                            var t;
                            null === (t = x.current) || void 0 === t || t.setPointerCapture(e.pointerId)
                        } catch (e) {}
                        let {
                            x: o,
                            y: n
                        } = O(e.clientX, e.clientY);
                        k.current = !0, N.current = null, R.current = !1;
                        let r = [o, n, e.pressure || .5];
                        M.current = [r], b([r])
                    },
                    onPointerMove: e => {
                        if (E(e)) return;
                        let {
                            x: t,
                            y: o
                        } = O(e.clientX, e.clientY);
                        if ("touch" !== e.pointerType && C({
                                x: t,
                                y: o
                            }), !k.current || e.pointerId !== S.current) return;
                        "pen" === e.pointerType && e.pressure > 0 && .5 !== e.pressure && (R.current = !0);
                        let n = M.current,
                            r = e.pressure || .5;
                        if (e.shiftKey) {
                            if (!N.current) {
                                var a;
                                N.current = {
                                    anchor: null !== (a = n[n.length - 1]) && void 0 !== a ? a : [t, o, r],
                                    heading: null,
                                    settled: n
                                }
                            }
                            let e = N.current,
                                l = t - e.anchor[0],
                                s = o - e.anchor[1];
                            if (null === e.heading) {
                                if (16 > Math.hypot(l, s)) return;
                                e.heading = Math.round(Math.atan2(s, l) / (Math.PI / 4)) * Math.PI / 4
                            }
                            let i = Math.cos(e.heading),
                                c = Math.sin(e.heading),
                                d = l * i + s * c,
                                u = [e.anchor[0] + i * d, e.anchor[1] + c * d, r];
                            M.current = [...e.settled, ... function(e, t, o) {
                                let n = Math.max(1, Math.round(Math.hypot(t[0] - e[0], t[1] - e[1]) / 3)),
                                    r = [];
                                for (let a = 1; a <= n; a++) {
                                    let l = a / n;
                                    r.push([e[0] + (t[0] - e[0]) * l, e[1] + (t[1] - e[1]) * l, o])
                                }
                                return r
                            }(e.anchor, u, r)], b(M.current);
                            return
                        }
                        N.current = null;
                        let l = n[n.length - 1];
                        l && 1.1 > Math.hypot(t - l[0], o - l[1]) || (M.current = [...n, [t, o, r]], b(M.current))
                    },
                    onPointerUp: P,
                    onPointerCancel: P,
                    onPointerLeave: e => {
                        C(null), P(e)
                    },
                    onContextMenu: e => e.preventDefault(),
                    children: [(0, r.jsxs)("defs", {
                        children: [(0, r.jsxs)("pattern", {
                            id: "c-".concat(p),
                            width: "16",
                            height: "16",
                            patternUnits: "userSpaceOnUse",
                            children: [(0, r.jsx)("rect", {
                                width: "16",
                                height: "16",
                                fill: "#fff"
                            }), (0, r.jsx)("rect", {
                                width: "8",
                                height: "8",
                                fill: "#ececec"
                            }), (0, r.jsx)("rect", {
                                x: "8",
                                y: "8",
                                width: "8",
                                height: "8",
                                fill: "#ececec"
                            })]
                        }), (0, r.jsx)("clipPath", {
                            id: "b-".concat(p),
                            children: (0, r.jsx)("rect", {
                                x: 0,
                                y: 0,
                                width: o.w,
                                height: o.h
                            })
                        })]
                    }), (0, r.jsxs)("g", {
                        children: [(0, r.jsx)("rect", {
                            x: 0,
                            y: 0,
                            width: o.w,
                            height: o.h,
                            fill: "transparent" === a ? "none" : "checker" === a ? "url(#c-".concat(p, ")") : a
                        }), (0, r.jsxs)("g", {
                            clipPath: "url(#b-".concat(p, ")"),
                            children: [T.map((e, t) => {
                                let n = "eraser" === l.kind && j.length > 0 && t === T.length - 1 ? [{
                                        d: v(j),
                                        width: l.size
                                    }] : [],
                                    a = [...e.erasers, ...n],
                                    s = "e-".concat(p, "-").concat(t);
                                return (0, r.jsxs)("g", {
                                    mask: a.length ? "url(#".concat(s, ")") : void 0,
                                    children: [a.length > 0 && (0, r.jsx)("defs", {
                                        children: (0, r.jsxs)("mask", {
                                            id: s,
                                            maskUnits: "userSpaceOnUse",
                                            x: 0,
                                            y: 0,
                                            width: o.w,
                                            height: o.h,
                                            children: [(0, r.jsx)("rect", {
                                                x: 0,
                                                y: 0,
                                                width: o.w,
                                                height: o.h,
                                                fill: "#fff"
                                            }), a.map((e, t) => (0, r.jsx)("path", {
                                                d: e.d,
                                                fill: "none",
                                                stroke: "#000",
                                                strokeWidth: e.width,
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            }, t))]
                                        })
                                    }), e.ink.map(e => e.d ? (0, r.jsx)("path", {
                                        d: e.d,
                                        fill: e.color,
                                        fillOpacity: e.opacity,
                                        style: e.blend ? {
                                            mixBlendMode: "multiply"
                                        } : void 0
                                    }, e.id) : e.dot ? (0, r.jsx)("circle", {
                                        cx: e.dot.x,
                                        cy: e.dot.y,
                                        r: e.dot.r,
                                        fill: e.color,
                                        fillOpacity: e.opacity,
                                        style: e.blend ? {
                                            mixBlendMode: "multiply"
                                        } : void 0
                                    }, e.id) : null)]
                                }, t)
                            }), "pen" === l.kind && j.length > 0 && (0, r.jsx)("path", {
                                d: f(l.pen, l.size, j, !1, { ...l.shape,
                                    simulatePressure: !R.current
                                }),
                                fill: l.color,
                                fillOpacity: l.opacity,
                                style: "multiply" === i[l.pen].blend ? {
                                    mixBlendMode: "multiply"
                                } : void 0
                            })]
                        }), s && L.current && (0, r.jsx)("g", {
                            opacity: _ ? 1 : 0,
                            style: {
                                transition: "opacity 120ms ease"
                            },
                            pointerEvents: "none",
                            children: (0, r.jsx)(w, {
                                tool: l,
                                at: L.current,
                                scale: 1,
                                background: a
                            })
                        })]
                    })]
                })
            }

            function w(e) {
                let {
                    tool: t,
                    at: o,
                    scale: n,
                    background: a
                } = e, l = 1 / n, s = ! function(e) {
                    let t = /^#?([\da-f]{6})$/i.exec(e.trim());
                    if (!t) return !1;
                    let o = parseInt(t[1], 16);
                    return (.299 * (o >> 16 & 255) + .587 * (o >> 8 & 255) + .114 * (255 & o)) / 255 > .72
                }(a) && "transparent" !== a, i = Math.max(t.size / 2, 3.5 / n), c = s ? "rgba(255,255,255,0.78)" : "rgba(0,0,0,0.62)", d = s ? null : (0, r.jsx)("circle", {
                    cx: o.x,
                    cy: o.y,
                    r: i,
                    fill: "none",
                    stroke: "rgba(255,255,255,0.92)",
                    strokeWidth: 3 * l
                });
                return "eraser" === t.kind ? (0, r.jsxs)(r.Fragment, {
                    children: [d, (0, r.jsx)("circle", {
                        cx: o.x,
                        cy: o.y,
                        r: i,
                        fill: s ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
                        stroke: c,
                        strokeWidth: l
                    }), !s && (0, r.jsx)("path", {
                        d: "M".concat(o.x - 3 * l, " ").concat(o.y, "h").concat(6 * l, "M").concat(o.x, " ").concat(o.y - 3 * l, "v").concat(6 * l),
                        stroke: "rgba(255,255,255,0.9)",
                        strokeWidth: 2.5 * l
                    }), (0, r.jsx)("path", {
                        d: "M".concat(o.x - 3 * l, " ").concat(o.y, "h").concat(6 * l, "M").concat(o.x, " ").concat(o.y - 3 * l, "v").concat(6 * l),
                        stroke: c,
                        strokeWidth: l
                    })]
                }) : (0, r.jsxs)(r.Fragment, {
                    children: [d, (0, r.jsx)("circle", {
                        cx: o.x,
                        cy: o.y,
                        r: i,
                        fill: "none",
                        stroke: c,
                        strokeWidth: l
                    })]
                })
            }
            var S = {
                bar: "MorphBar_bar",
                collapsed: "MorphBar_collapsed",
                vertical: "MorphBar_vertical",
                panel: "MorphBar_panel",
                collapsedContent: "MorphBar_collapsedContent",
                expandHit: "MorphBar_expandHit",
                clip: "MorphBar_clip",
                centered: "MorphBar_centered"
            };

            function z(e) {
                let {
                    panels: t,
                    active: o,
                    vertical: a = !1,
                    side: l,
                    collapsed: s = !1,
                    collapsedContent: i,
                    onExpand: c,
                    shift: d = 0,
                    onMeasure: u,
                    className: p
                } = e, f = (0, n.useRef)(new Map), [h, x] = (0, n.useState)(null), m = (0, n.useRef)(!1);
                (0, n.useLayoutEffect)(() => {
                    let e = () => {
                        let e = f.current.get(o);
                        if (!e) return;
                        let t = a ? e.scrollHeight : e.scrollWidth;
                        x(t), null == u || u(a ? 66 : t, a ? t : 84)
                    };
                    e();
                    let t = requestAnimationFrame(() => {
                            m.current = !0
                        }),
                        n = f.current.get(o);
                    if (!n || "undefined" == typeof ResizeObserver) return () => cancelAnimationFrame(t);
                    let r = new ResizeObserver(e);
                    return r.observe(n), () => {
                        cancelAnimationFrame(t), r.disconnect()
                    }
                }, [o, t, a, u]);
                let v = null === h ? {
                    visibility: "hidden"
                } : s ? {} : a ? {
                    height: h
                } : {
                    width: h
                };
                return (0, r.jsxs)("div", {
                    className: [S.bar, a ? S.vertical : "", s ? S.collapsed : "", null != p ? p : ""].filter(Boolean).join(" "),
                    "data-side": l,
                    style: { ...v,
                        translate: s ? a ? "0 ".concat(d, "px") : "".concat(d, "px 0") : void 0,
                        transition: m.current ? void 0 : "none"
                    },
                    children: [(0, r.jsx)("div", {
                        className: S.clip,
                        children: t.map(e => (0, r.jsx)("div", {
                            ref: t => {
                                t ? f.current.set(e.id, t) : f.current.delete(e.id)
                            },
                            className: S.panel,
                            "data-active": e.id === o && !s || void 0,
                            "aria-hidden": e.id !== o || !!s || void 0,
                            children: e.content
                        }, e.id))
                    }), i && (0, r.jsx)("div", {
                        className: S.collapsedContent,
                        "data-shown": s || void 0,
                        children: i
                    }), s && (0, r.jsx)("button", {
                        type: "button",
                        className: S.expandHit,
                        onClick: c,
                        "aria-label": "Show drawing tools"
                    })]
                })
            }
            var N = {
                field: "BarSlider_field",
                head: "BarSlider_head",
                label: "BarSlider_label",
                value: "BarSlider_value",
                track: "BarSlider_track",
                groove: "BarSlider_groove",
                checker: "BarSlider_checker",
                fill: "BarSlider_fill",
                knob: "BarSlider_knob",
                fieldVertical: "BarSlider_fieldVertical",
                trackVertical: "BarSlider_trackVertical"
            };

            function R(e) {
                let {
                    label: t,
                    value: o,
                    min: a,
                    max: l,
                    curve: s = 1,
                    display: i,
                    color: c,
                    checker: d,
                    vertical: u = !1,
                    onChange: p
                } = e, f = (0, n.useRef)(null), h = (0, n.useRef)(!1), [x, m] = (0, n.useState)(!1), v = (0, n.useRef)(0), g = (0, n.useCallback)((e, t) => {
                    let o = f.current.getBoundingClientRect(),
                        n = Math.max(1, (u ? o.height : o.width) - 16);
                    return a + (l - a) * Math.pow(Math.min(1, Math.max(0, (u ? o.bottom - t - 8 : e - o.left - 8) / n)), s)
                }, [a, l, s, u]), j = Math.pow((o - a) / (l - a), 1 / s), b = (l - a) / 50, y = "calc(".concat(8, "px + ").concat(j, " * (100% - ").concat(16, "px))"), C = u ? {
                    bottom: y
                } : {
                    left: y
                }, k = u ? {
                    height: y
                } : {
                    width: y
                };
                return (0, r.jsxs)("div", {
                    className: "".concat(N.field, " ").concat(u ? N.fieldVertical : ""),
                    children: [(0, r.jsxs)("div", {
                        className: N.head,
                        children: [(0, r.jsx)("span", {
                            className: N.label,
                            children: t
                        }), (0, r.jsx)("span", {
                            className: N.value,
                            children: i
                        })]
                    }), (0, r.jsxs)("div", {
                        ref: f,
                        className: "".concat(N.track, " ").concat(u ? N.trackVertical : ""),
                        "data-dragging": x || void 0,
                        onPointerDown: e => {
                            e.preventDefault();
                            try {
                                e.currentTarget.setPointerCapture(e.pointerId)
                            } catch (e) {}
                            h.current = !0, m(!1), v.current = e.clientX, m(!1), p(g(e.clientX, e.clientY))
                        },
                        onPointerMove: e => {
                            h.current && (Math.abs((u ? e.clientY : e.clientX) - v.current) > 4 && m(!0), p(g(e.clientX, e.clientY)))
                        },
                        onPointerUp: () => {
                            h.current = !1, m(!1)
                        },
                        onPointerCancel: () => {
                            h.current = !1, m(!1)
                        },
                        role: "slider",
                        "aria-label": t,
                        "aria-valuemin": a,
                        "aria-valuemax": l,
                        "aria-valuenow": o,
                        "aria-valuetext": i,
                        tabIndex: 0,
                        onKeyDown: e => {
                            let t = u ? "ArrowUp" : "ArrowRight",
                                n = u ? "ArrowDown" : "ArrowLeft";
                            e.key === t && p(Math.min(l, o + b)), e.key === n && p(Math.max(a, o - b))
                        },
                        children: [(0, r.jsxs)("span", {
                            className: N.groove,
                            children: [d && (0, r.jsx)("span", {
                                className: N.checker
                            }), (0, r.jsx)("span", {
                                className: N.fill,
                                style: { ...k,
                                    background: c
                                }
                            })]
                        }), (0, r.jsx)("span", {
                            className: N.knob,
                            style: C
                        })]
                    })]
                })
            }
            var O = e => {
                    let {
                        size: t = 16,
                        children: o
                    } = e;
                    return (0, r.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        "aria-hidden": "true",
                        children: o
                    })
                },
                E = e => (0, r.jsxs)(O, { ...e,
                    children: [(0, r.jsx)("path", {
                        d: "M2.8 5.5h6.9a3.6 3.6 0 0 1 0 7.2H6.2"
                    }), (0, r.jsx)("path", {
                        d: "M5.4 2.9 2.8 5.5l2.6 2.6"
                    })]
                }),
                P = e => (0, r.jsxs)(O, { ...e,
                    children: [(0, r.jsx)("path", {
                        d: "M13.2 5.5H6.3a3.6 3.6 0 0 0 0 7.2h3.5"
                    }), (0, r.jsx)("path", {
                        d: "M10.6 2.9l2.6 2.6-2.6 2.6"
                    })]
                }),
                T = e => (0, r.jsx)(O, { ...e,
                    children: (0, r.jsx)("path", {
                        d: "M9.8 3.6 5.4 8l4.4 4.4"
                    })
                }),
                L = e => (0, r.jsxs)(O, { ...e,
                    children: [(0, r.jsx)("path", {
                        d: "M6.6 2.9v3.7H2.9"
                    }), (0, r.jsx)("path", {
                        d: "M2.6 2.6 6.6 6.6"
                    }), (0, r.jsx)("path", {
                        d: "M9.4 13.1V9.4h3.7"
                    }), (0, r.jsx)("path", {
                        d: "M13.4 13.4 9.4 9.4"
                    })]
                });

            function _() {
                return (0, r.jsxs)("svg", {
                    viewBox: "0 0 24 24",
                    width: "18",
                    height: "18",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [(0, r.jsx)("path", {
                        d: "m14.6 6.6 3-3a2.1 2.1 0 1 1 3 3l-3 3 .4.4a2.1 2.1 0 1 1-3 3l-3.4-3.4a2.1 2.1 0 1 1 3-3l.4.4Z"
                    }), (0, r.jsx)("path", {
                        d: "M5 20v-2.6l7.2-7.2"
                    }), (0, r.jsx)("path", {
                        d: "m4 21 .9-.9h2.6l7.2-7.2"
                    })]
                })
            }
            var B = {
                    row: "Toolbar_row",
                    seated: "Toolbar_seated",
                    round: "Toolbar_round",
                    divider: "Toolbar_divider",
                    tool: "Toolbar_tool",
                    wheel: "Toolbar_wheel",
                    wheelInk: "Toolbar_wheelInk",
                    brushDot: "Toolbar_brushDot",
                    vertical: "Toolbar_vertical",
                    inkRow: "Toolbar_inkRow",
                    swatches: "Toolbar_swatches",
                    chip: "Toolbar_chip",
                    tick: "Toolbar_tick",
                    custom: "Toolbar_custom",
                    preview: "Toolbar_preview",
                    peek: "Toolbar_peek",
                    left: "Toolbar_left",
                    right: "Toolbar_right",
                    hex: "Toolbar_hex",
                    tail: "Toolbar_tail"
                },
                F = !1;
            async function U() {
                if (F) return null;
                let e = window.EyeDropper;
                if (!e) return null;
                F = !0;
                let t = new AbortController,
                    o = () => t.abort();
                window.addEventListener("blur", o, {
                    once: !0
                }), document.addEventListener("visibilitychange", o, {
                    once: !0
                });
                try {
                    let {
                        sRGBHex: o
                    } = await new e().open({
                        signal: t.signal
                    });
                    return o
                } catch (e) {
                    return null
                } finally {
                    F = !1, window.removeEventListener("blur", o), document.removeEventListener("visibilitychange", o)
                }
            }

            function I(e) {
                let {
                    value: t,
                    onChange: o
                } = e, [a, l] = (0, n.useState)(t), s = (0, n.useRef)(!1);
                return (0, n.useEffect)(() => {
                    s.current || l(t)
                }, [t]), (0, r.jsxs)("span", {
                    className: B.hex,
                    children: [(0, r.jsx)("span", {
                        "aria-hidden": !0,
                        children: "#"
                    }), (0, r.jsx)("input", {
                        value: a.replace(/^#/, "").toUpperCase(),
                        spellCheck: !1,
                        autoComplete: "off",
                        inputMode: "text",
                        maxLength: 6,
                        "aria-label": "Hex colour",
                        onFocus: () => {
                            s.current = !0
                        },
                        onChange: e => {
                            let t = e.target.value;
                            l(t);
                            let n = function(e) {
                                let t = e.trim().replace(/^#/, "");
                                return /^[\da-f]{3}$/i.test(t) ? "#".concat(t[0]).concat(t[0]).concat(t[1]).concat(t[1]).concat(t[2]).concat(t[2]).toLowerCase() : /^[\da-f]{6}$/i.test(t) ? "#".concat(t.toLowerCase()) : null
                            }(t);
                            n && o(n)
                        },
                        onBlur: () => {
                            s.current = !1, l(t)
                        },
                        onKeyDown: e => {
                            "Enter" === e.key && e.currentTarget.blur(), e.stopPropagation()
                        }
                    })]
                })
            }

            function V(e) {
                let {
                    id: t,
                    color: o,
                    size: a = 30,
                    badge: l,
                    look: s = "classic"
                } = e, i = (0, n.useId)().replace(/:/g, ""), c = "studio" === s, d = {
                    barrel: "b-".concat(i),
                    shade: "s-".concat(i),
                    metal: "m-".concat(i),
                    wood: "w-".concat(i),
                    gold: "g-".concat(i),
                    tipShade: "t-".concat(i),
                    facet: "f-".concat(i),
                    rubber: "r-".concat(i)
                }, u = X[t];
                return (0, r.jsxs)("svg", {
                    width: a,
                    height: a / 30 * 88,
                    viewBox: "0 0 ".concat(30, " ").concat(88),
                    fill: "none",
                    "aria-hidden": "true",
                    style: {
                        display: "block",
                        overflow: "visible"
                    },
                    children: [(0, r.jsxs)("defs", {
                        children: [(0, r.jsx)("linearGradient", {
                            id: d.barrel,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: c ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0.167",
                                    stopColor: "var(--studio-1)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.21",
                                    stopColor: "var(--studio-2)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.33",
                                    stopColor: "var(--studio-3)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.44",
                                    stopColor: "var(--studio-4)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.58",
                                    stopColor: "var(--studio-5)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.71",
                                    stopColor: "var(--studio-6)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.765",
                                    stopColor: "var(--studio-7)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.805",
                                    stopColor: "var(--studio-8)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.833",
                                    stopColor: "var(--studio-1)"
                                })]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "var(--tool-1)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.1",
                                    stopColor: "var(--tool-2)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.34",
                                    stopColor: "var(--tool-3)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.68",
                                    stopColor: "var(--tool-4)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.9",
                                    stopColor: "var(--tool-5)"
                                }), (0, r.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "var(--tool-6)"
                                })]
                            })
                        }), (0, r.jsx)("linearGradient", {
                            id: d.shade,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: c ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0.167",
                                    stopColor: "#000",
                                    stopOpacity: "0.26"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.22",
                                    stopColor: "#000",
                                    stopOpacity: "0.03"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.33",
                                    stopColor: "#fff",
                                    stopOpacity: "0.22"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.44",
                                    stopColor: "#fff",
                                    stopOpacity: "0.06"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.58",
                                    stopColor: "#000",
                                    stopOpacity: "0"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.71",
                                    stopColor: "#000",
                                    stopOpacity: "0.12"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.765",
                                    stopColor: "#000",
                                    stopOpacity: "0.22"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.805",
                                    stopColor: "#fff",
                                    stopOpacity: "0.05"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.833",
                                    stopColor: "#000",
                                    stopOpacity: "0.2"
                                })]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "#000",
                                    stopOpacity: "0.20"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.14",
                                    stopColor: "#fff",
                                    stopOpacity: "0.22"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.36",
                                    stopColor: "#fff",
                                    stopOpacity: "0.14"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.62",
                                    stopColor: "#000",
                                    stopOpacity: "0.03"
                                }), (0, r.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "#000",
                                    stopOpacity: "0.24"
                                })]
                            })
                        }), (0, r.jsxs)("linearGradient", {
                            id: d.facet,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, r.jsx)("stop", {
                                offset: "0.167",
                                stopColor: "var(--pfacet-1)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.3",
                                stopColor: "var(--pfacet-2)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.387",
                                stopColor: "var(--pfacet-2)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.387",
                                stopColor: "var(--pfacet-3)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.52",
                                stopColor: "var(--pfacet-3)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.613",
                                stopColor: "var(--pfacet-4)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.613",
                                stopColor: "var(--pfacet-5)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.75",
                                stopColor: "var(--pfacet-5)"
                            }), (0, r.jsx)("stop", {
                                offset: "0.833",
                                stopColor: "var(--pfacet-6)"
                            })]
                        }), (0, r.jsxs)("linearGradient", {
                            id: d.tipShade,
                            x1: "0",
                            x2: "1",
                            y1: "0",
                            y2: "0",
                            children: [(0, r.jsx)("stop", {
                                offset: "0",
                                stopColor: "#000",
                                stopOpacity: "0.16"
                            }), (0, r.jsx)("stop", {
                                offset: "0.07",
                                stopColor: "#000",
                                stopOpacity: "0.02"
                            }), (0, r.jsx)("stop", {
                                offset: "0.2",
                                stopColor: "#fff",
                                stopOpacity: "0.18"
                            }), (0, r.jsx)("stop", {
                                offset: "0.33",
                                stopColor: "#fff",
                                stopOpacity: "0.05"
                            }), (0, r.jsx)("stop", {
                                offset: "0.52",
                                stopColor: "#000",
                                stopOpacity: "0"
                            }), (0, r.jsx)("stop", {
                                offset: "0.72",
                                stopColor: "#000",
                                stopOpacity: "0.08"
                            }), (0, r.jsx)("stop", {
                                offset: "0.87",
                                stopColor: "#000",
                                stopOpacity: "0.15"
                            }), (0, r.jsx)("stop", {
                                offset: "0.95",
                                stopColor: "#fff",
                                stopOpacity: "0.05"
                            }), (0, r.jsx)("stop", {
                                offset: "1",
                                stopColor: "#000",
                                stopOpacity: "0.14"
                            })]
                        }), (0, r.jsx)("linearGradient", {
                            id: d.metal,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: c ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0.167",
                                    stopColor: "var(--smetal-1)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.24",
                                    stopColor: "var(--smetal-2)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.33",
                                    stopColor: "var(--smetal-3)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.42",
                                    stopColor: "var(--smetal-4)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.58",
                                    stopColor: "var(--smetal-5)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.71",
                                    stopColor: "var(--smetal-6)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.765",
                                    stopColor: "var(--smetal-7)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.805",
                                    stopColor: "var(--smetal-8)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.833",
                                    stopColor: "var(--smetal-1)"
                                })]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "var(--metal-1)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.14",
                                    stopColor: "var(--metal-2)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.38",
                                    stopColor: "var(--metal-3)"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.7",
                                    stopColor: "var(--metal-4)"
                                }), (0, r.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "var(--metal-5)"
                                })]
                            })
                        }), (0, r.jsxs)("linearGradient", {
                            id: d.wood,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, r.jsx)("stop", {
                                offset: "0",
                                stopColor: "#c8a877"
                            }), (0, r.jsx)("stop", {
                                offset: "0.2",
                                stopColor: "#eed9b0"
                            }), (0, r.jsx)("stop", {
                                offset: "0.5",
                                stopColor: "#f6e8c9"
                            }), (0, r.jsx)("stop", {
                                offset: "0.8",
                                stopColor: "#dcc294"
                            }), (0, r.jsx)("stop", {
                                offset: "1",
                                stopColor: "#b9975f"
                            })]
                        }), (0, r.jsx)("linearGradient", {
                            id: d.gold,
                            ...c ? {
                                x1: "0",
                                x2: "1",
                                y1: "0",
                                y2: "0"
                            } : {
                                x1: "0",
                                x2: String(30),
                                y1: "0",
                                y2: "0",
                                gradientUnits: "userSpaceOnUse"
                            },
                            children: c ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "#b08c2c"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.12",
                                    stopColor: "#e6c25c"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.24",
                                    stopColor: "#fdf2c6"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.36",
                                    stopColor: "#f3da8c"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.56",
                                    stopColor: "#e5c25f"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.74",
                                    stopColor: "#c39c33"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.88",
                                    stopColor: "#a37f22"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.96",
                                    stopColor: "#d4ac45"
                                }), (0, r.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "#997722"
                                })]
                            }) : (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("stop", {
                                    offset: "0",
                                    stopColor: "#a37c1e"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.22",
                                    stopColor: "#e8c352"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.46",
                                    stopColor: "#f7e08c"
                                }), (0, r.jsx)("stop", {
                                    offset: "0.74",
                                    stopColor: "#cfa233"
                                }), (0, r.jsx)("stop", {
                                    offset: "1",
                                    stopColor: "#8f6b16"
                                })]
                            })
                        }), (0, r.jsxs)("linearGradient", {
                            id: d.rubber,
                            x1: "0",
                            x2: 30,
                            y1: "0",
                            y2: "0",
                            gradientUnits: "userSpaceOnUse",
                            children: [(0, r.jsx)("stop", {
                                offset: "0",
                                stopColor: "#d08b7c"
                            }), (0, r.jsx)("stop", {
                                offset: "0.18",
                                stopColor: "#f3b8a8"
                            }), (0, r.jsx)("stop", {
                                offset: "0.46",
                                stopColor: "#f8ccbe"
                            }), (0, r.jsx)("stop", {
                                offset: "0.78",
                                stopColor: "#e5a091"
                            }), (0, r.jsx)("stop", {
                                offset: "1",
                                stopColor: "#c9806f"
                            })]
                        })]
                    }), (0, r.jsx)(u, {
                        g: d,
                        color: o,
                        look: s
                    }), void 0 !== l && (0, r.jsx)("g", {
                        children: (0, r.jsx)("text", {
                            x: 15,
                            y: 52,
                            textAnchor: "middle",
                            fontSize: "8.5",
                            fontWeight: "600",
                            fill: "rgba(0,0,0,0.42)",
                            style: {
                                fontFamily: "var(--font)",
                                letterSpacing: "-0.02em"
                            },
                            children: Math.round(l)
                        })
                    })]
                })
            }
            var Z = e => "url(#".concat(e, ")");

            function H(e) {
                let {
                    d: t,
                    fill: o,
                    g: n,
                    opacity: a,
                    rim: l,
                    look: s = "classic"
                } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("path", {
                        d: t,
                        fill: o,
                        fillOpacity: a
                    }), (0, r.jsx)("path", {
                        d: t,
                        fill: Z("studio" === s ? n.tipShade : n.shade)
                    }), l && (0, r.jsx)("path", {
                        d: t,
                        fill: "none",
                        stroke: "rgba(0,0,0,0.1)",
                        strokeWidth: "0.4"
                    })]
                })
            }

            function D(e) {
                let {
                    g: t,
                    top: o = 31,
                    fill: n
                } = e, a = "M5 ".concat(o + 1.5, "a1.5 1.5 0 0 1 1.5-1.5h17a1.5 1.5 0 0 1 1.5 1.5V").concat(88, "H5Z");
                return (0, r.jsx)("path", {
                    d: a,
                    fill: null != n ? n : Z(t.barrel)
                })
            }

            function W(e) {
                let {
                    g: t,
                    color: o,
                    y: n = 32.6,
                    rim: a,
                    look: l = "classic"
                } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(H, {
                        d: "M5 ".concat(n, "h20v5H5Z"),
                        fill: o,
                        g: t,
                        look: l
                    }), a && (0, r.jsx)("path", {
                        d: "M5.3 ".concat(n + .3, "h19.4v4.4H5.3Z"),
                        fill: "none",
                        stroke: "rgba(0,0,0,0.1)",
                        strokeWidth: "0.4"
                    })]
                })
            }
            var A = "var(--tool-collar)",
                G = "M15 ".concat(4, " ").concat(20.076923076923077, " ").concat(17.2, "H").concat(9.923076923076923, "Z"),
                X = {
                    pencil: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t,
                                fill: "studio" === n ? Z(t.facet) : void 0
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), "studio" === n ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("path", {
                                    d: "M5 ".concat(32.6, "V").concat(30, "L15 ").concat(4, " 11.6 ").concat(32.6, "Z"),
                                    fill: "#ead6b2"
                                }), (0, r.jsx)("path", {
                                    d: "M11.6 ".concat(32.6, " 15 ").concat(4, " 18.4 ").concat(32.6, "Z"),
                                    fill: "#f2e4c5"
                                }), (0, r.jsx)("path", {
                                    d: "M18.4 ".concat(32.6, " 15 ").concat(4, " 25 ").concat(30, "V").concat(32.6, "Z"),
                                    fill: "#e1c79c"
                                })]
                            }) : (0, r.jsx)(H, {
                                d: "M15 ".concat(4, " 25 ").concat(30, "V").concat(32.6, "H5V").concat(30, "Z"),
                                fill: Z(t.wood),
                                g: t,
                                look: n
                            }), "studio" === n ? (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("path", {
                                    d: G,
                                    fill: o
                                }), (0, r.jsx)("path", {
                                    d: "M10.6 17.2 15 ".concat(4, " 13.17 17.2Z"),
                                    fill: "rgba(0,0,0,0.04)"
                                }), (0, r.jsx)("path", {
                                    d: "M13.17 ".concat(17.2, " 15 ").concat(4, " 16.83 ").concat(17.2, "Z"),
                                    fill: "rgba(255,255,255,0.06)"
                                }), (0, r.jsx)("path", {
                                    d: "M16.83 17.2 15 ".concat(4, " 19.4 17.2Z"),
                                    fill: "rgba(0,0,0,0.09)"
                                }), (0, r.jsx)("path", {
                                    d: G,
                                    fill: "none",
                                    stroke: "rgba(0,0,0,0.1)",
                                    strokeWidth: "0.4"
                                })]
                            }) : (0, r.jsx)(H, {
                                d: G,
                                fill: o,
                                g: t,
                                rim: !0,
                                look: n
                            })]
                        })
                    },
                    pen: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M15 ".concat(4, " 19.4 25H10.6Z"),
                                fill: o,
                                g: t,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(33.6, "V").concat(30, "L9.4 21.4h11.2L25 ").concat(30, "V").concat(33.6, "Z"),
                                fill: A,
                                g: t,
                                look: n
                            })]
                        })
                    },
                    fineliner: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M13.75 24V".concat(5.25, "a1.25 1.25 0 0 1 2.5 0V24Z"),
                                fill: o,
                                g: t,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M11.6 24h6.8l1 3.4h-8.8Z",
                                fill: "#57534e",
                                g: t,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(33.6, "V").concat(30, "L10.4 27h9.2L25 ").concat(30, "V").concat(33.6, "Z"),
                                fill: A,
                                g: t,
                                look: n
                            })]
                        })
                    },
                    marker: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M10.6 25 11.5 ".concat(6, "a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2L19.4 25Z"),
                                fill: o,
                                g: t,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(33.6, "V").concat(30, "L9.6 22.6h10.8L25 ").concat(30, "V").concat(33.6, "Z"),
                                fill: A,
                                g: t,
                                look: n
                            })]
                        })
                    },
                    highlighter: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M8.4 24V12.6a1.2 1.2 0 0 1 .8-1.1l11.2-4.1a1.2 1.2 0 0 1 1.2 1.1V24Z",
                                fill: o,
                                g: t,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(33.6, "V").concat(30, "L8.2 22h13.6L25 ").concat(30, "V").concat(33.6, "Z"),
                                fill: A,
                                g: t,
                                look: n
                            })]
                        })
                    },
                    brush: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M15 ".concat(4, "c2.4 4.6 4.9 9.4 5.6 13.6.6 3.4.2 6.2-.6 8.8H10c-.8-2.6-1.2-5.4-.6-8.8C10.1 13.4 12.6 8.6 15 ").concat(4, "Z"),
                                fill: o,
                                g: t,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(32.6, "V26.6a1.4 1.4 0 0 1 1.4-1.4h17.2a1.4 1.4 0 0 1 1.4 1.4V").concat(32.6, "Z"),
                                fill: Z(t.metal),
                                g: t,
                                look: n
                            }), (0, r.jsx)("path", {
                                d: "M5 28.4h20",
                                stroke: "rgba(0,0,0,0.14)",
                                strokeWidth: "0.6",
                                fill: "none"
                            })]
                        })
                    },
                    fountain: function(e) {
                        let {
                            g: t,
                            color: o,
                            look: n
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t
                            }), (0, r.jsx)(W, {
                                g: t,
                                color: o,
                                rim: !0,
                                look: n
                            }), (0, r.jsx)(H, {
                                d: "M11 25 11.7 11 15 ".concat(4, " 18.3 11 19 25Z"),
                                fill: Z(t.gold),
                                g: t,
                                look: n
                            }), (0, r.jsx)("path", {
                                d: "M14.64 8H15.36V13.75A1.3 1.3 0 1 1 14.64 13.75Z",
                                fill: "rgba(0,0,0,0.34)"
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(33.6, "V").concat(30, "L10.2 23.4h9.6L25 ").concat(30, "V").concat(33.6, "Z"),
                                fill: A,
                                g: t,
                                look: n
                            })]
                        })
                    },
                    eraser: function(e) {
                        let {
                            g: t,
                            look: o
                        } = e;
                        return (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(D, {
                                g: t,
                                top: 35
                            }), (0, r.jsx)(H, {
                                d: "M6.8 ".concat(9, "a4.8 4.8 0 0 1 4.8-4.8h6.8a4.8 4.8 0 0 1 4.8 4.8V").concat(34, "H6.8Z"),
                                fill: Z(t.rubber),
                                g: t,
                                look: o
                            }), (0, r.jsx)(H, {
                                d: "M5 ".concat(29, "h20v8.4H5Z"),
                                fill: Z(t.metal),
                                g: t,
                                look: o
                            }), (0, r.jsx)("path", {
                                d: "M5 ".concat(29, "h20v0.9H5Z"),
                                fill: "rgba(0,0,0,0.14)"
                            })]
                        })
                    }
                },
                Y = {
                    menu: "ToolMenu_menu",
                    rows: "ToolMenu_rows",
                    beak: "ToolMenu_beak"
                };

            function K(e) {
                let {
                    anchor: t,
                    size: o,
                    maxSize: l,
                    opacity: s,
                    color: i,
                    showOpacity: c = !0,
                    theme: d = "light",
                    closing: u = !1,
                    onSize: p,
                    onOpacity: f,
                    onClose: h
                } = e, [x, m] = (0, n.useState)(null), v = (0, n.useRef)(null);
                return ((0, n.useLayoutEffect)(() => {
                    if (!t) return;
                    let e = () => {
                        var e, o;
                        let n = t.getBoundingClientRect(),
                            r = null !== (o = null === (e = v.current) || void 0 === e ? void 0 : e.offsetWidth) && void 0 !== o ? o : 240,
                            a = t.querySelector("svg"),
                            l = a ? a.getBoundingClientRect() : n,
                            s = r / 2,
                            i = l.left + l.width / 2,
                            c = Math.min(Math.max(i, s + 8), window.innerWidth - s - 8);
                        m({
                            x: c,
                            y: n.top - 12,
                            beak: Math.min(Math.max(i - (c - s), 22), r - 22)
                        })
                    };
                    return e(), window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
                        window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0)
                    }
                }, [t]), (0, n.useEffect)(() => {
                    let e = e => {
                            var o;
                            let n = e.target;
                            (null === (o = v.current) || void 0 === o ? void 0 : o.contains(n)) || (null == t ? void 0 : t.contains(n)) || h()
                        },
                        o = e => "Escape" === e.key && h();
                    return document.addEventListener("pointerdown", e, !0), document.addEventListener("keydown", o), () => {
                        document.removeEventListener("pointerdown", e, !0), document.removeEventListener("keydown", o)
                    }
                }, [t, h]), t && "undefined" != typeof document) ? (0, a.createPortal)((0, r.jsxs)("div", {
                    ref: v,
                    className: "sd ".concat(Y.menu),
                    "data-theme": d,
                    "data-closing": u || void 0,
                    style: x ? {
                        left: x.x,
                        top: x.y,
                        "--beak-x": "".concat(x.beak, "px")
                    } : {
                        opacity: 0
                    },
                    role: "dialog",
                    "aria-label": "Tool settings",
                    children: [(0, r.jsxs)("div", {
                        className: Y.rows,
                        children: [(0, r.jsx)(R, {
                            label: "Size",
                            value: o,
                            min: 1,
                            max: l,
                            curve: 2,
                            display: String(Math.round(o)),
                            color: i,
                            onChange: p
                        }), c && (0, r.jsx)(R, {
                            label: "Opacity",
                            value: s,
                            min: .05,
                            max: 1,
                            display: "".concat(Math.round(100 * s), "%"),
                            color: i,
                            checker: !0,
                            onChange: f
                        })]
                    }), (0, r.jsx)("span", {
                        className: Y.beak,
                        "aria-hidden": !0
                    })]
                }), document.body) : null
            }
            var $ = {
                anchor: "Tooltip_anchor",
                tip: "Tooltip_tip",
                face: "Tooltip_face",
                label: "Tooltip_label",
                hint: "Tooltip_hint"
            };

            function q(e) {
                let {
                    size: t = 16
                } = e;
                return (0, r.jsxs)("svg", {
                    width: t,
                    height: t,
                    viewBox: "0 0 16 16",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 1.5,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    className: "TrashIcon_icon",
                    children: [(0, r.jsx)("path", {
                        d: "M4.9 7.5v3.9a2.3 2.3 0 0 0 2.3 2.3h1.6a2.3 2.3 0 0 0 2.3-2.3V7.5"
                    }), (0, r.jsxs)("g", {
                        className: "TrashIcon_lid",
                        children: [(0, r.jsx)("path", {
                            d: "M3.5 5.6h9"
                        }), (0, r.jsx)("path", {
                            d: "M6.8 5.6V4.5a1.2 1.2 0 0 1 1.2-1.2 1.2 1.2 0 0 1 1.2 1.2v1.1"
                        })]
                    })]
                })
            }

            function Q(e) {
                var t, o, l, i, c, d, u;
                let {
                    tool: p,
                    inkFor: f,
                    tooltips: h = !0,
                    pens: x = s,
                    eraser: m = !0,
                    controls: v,
                    settings: g = "bar",
                    theme: j,
                    look: b = "classic",
                    gauge: y = !1,
                    shortcuts: M = !0,
                    swatches: w,
                    onSelect: N,
                    onChange: O,
                    canUndo: F,
                    canRedo: Z,
                    onUndo: H,
                    onRedo: D,
                    onClear: W,
                    hasStrokes: A,
                    placement: G = "bottom",
                    collapsed: X = !1,
                    onCollapse: Y,
                    onExpand: Q,
                    shift: J = 0,
                    onMeasure: ee,
                    icon: et
                } = e, [eo, en] = (0, n.useState)("tools"), [er, ea] = (0, n.useState)(!1);
                (0, n.useEffect)(() => ea("EyeDropper" in window), []);
                let el = "eraser" === p.active,
                    es = "bottom" !== G,
                    ei = el ? p.eraserSize : p.size,
                    ec = el ? 120 : 80,
                    ed = function(e) {
                        var t;
                        let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "bottom",
                            l = "object" == typeof e ? e : {},
                            s = !1 !== e,
                            i = l.style,
                            c = null !== (t = l.delay) && void 0 !== t ? t : 400,
                            d = "tools" === l.scope,
                            [u, p] = (0, n.useState)(null),
                            [f, h] = (0, n.useState)(null),
                            [x, m] = (0, n.useState)(null),
                            [v, g] = (0, n.useState)(0),
                            [j, b] = (0, n.useState)(!1),
                            y = (0, n.useRef)(!1),
                            C = (0, n.useRef)(null),
                            k = (0, n.useRef)(null),
                            M = (0, n.useRef)(null),
                            w = (0, n.useRef)(null),
                            S = (0, n.useRef)(null),
                            z = e => {
                                e.current && clearTimeout(e.current), e.current = null
                            };
                        (0, n.useEffect)(() => () => {
                            z(k), z(M), z(w), z(S)
                        }, []), (0, n.useLayoutEffect)(() => {
                            C.current && m(C.current.scrollWidth)
                        }, [null == u ? void 0 : u.label, null == u ? void 0 : u.hint]);
                        let N = (0, n.useCallback)(function() {
                                let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                                z(k), z(M);
                                let t = () => {
                                    b(!0), z(S), S.current = setTimeout(() => {
                                        y.current = !1, p(null), h(null), m(null), b(!1)
                                    }, 170)
                                };
                                e ? t() : M.current = setTimeout(t, 130)
                            }, []),
                            R = (0, n.useCallback)((e, t, n) => {
                                if (!s || !e) return;
                                z(k), z(M), z(S), b(!1);
                                let r = () => {
                                    let r = e.getBoundingClientRect(),
                                        a = "left" === o ? "right" : "right" === o ? "left" : "top",
                                        l = Math.round("right" === a ? r.right + 12 : "left" === a ? r.left - 12 : r.left + r.width / 2),
                                        s = Math.round("top" === a ? r.top - 10 : r.top + r.height / 2);
                                    p(e => (e && e.label !== t && (h({
                                        label: e.label,
                                        hint: e.hint
                                    }), g(e => e + 1), z(w), w.current = setTimeout(() => h(null), 260)), {
                                        label: t,
                                        hint: n,
                                        x: l,
                                        y: s,
                                        at: a
                                    })), y.current = !0
                                };
                                y.current ? r() : k.current = setTimeout(r, c)
                            }, [s, o, c]),
                            O = (0, n.useCallback)((e, t) => ({
                                onPointerEnter: o => {
                                    "touch" !== o.pointerType && R(o.currentTarget, e, t)
                                },
                                onPointerLeave: () => N(),
                                onPointerDown: () => N(!0),
                                onFocus: o => {
                                    o.currentTarget.matches(":focus-visible") && R(o.currentTarget, e, t)
                                },
                                onBlur: () => N()
                            }), [R, N]),
                            E = e => (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)("span", {
                                    className: $.label,
                                    children: e.label
                                }), e.hint && (0, r.jsx)("kbd", {
                                    className: $.hint,
                                    children: e.hint
                                })]
                            }),
                            P = s && u && "undefined" != typeof document ? (0, a.createPortal)((0, r.jsx)("div", {
                                className: $.anchor,
                                style: {
                                    transform: "translate3d(".concat(u.x, "px, ").concat(u.y, "px, 0)")
                                },
                                children: (0, r.jsxs)("div", {
                                    className: $.tip,
                                    "data-at": u.at,
                                    "data-closing": j || void 0,
                                    style: {
                                        width: null != x ? x : void 0,
                                        ...i
                                    },
                                    role: "tooltip",
                                    children: [f && (0, r.jsx)("div", {
                                        className: $.face,
                                        "data-leaving": !0,
                                        children: E(f)
                                    }, "out-".concat(v)), (0, r.jsx)("div", {
                                        className: $.face,
                                        ref: C,
                                        children: E(u)
                                    }, "in-".concat(v))]
                                })
                            }), document.body) : null,
                            T = (0, n.useCallback)((e, t) => d ? {} : O(e, t), [O, d]);
                        return {
                            bind: O,
                            bindControl: T,
                            node: P,
                            hide: N
                        }
                    }(h, G),
                    [eu, ep] = (0, n.useState)(null),
                    [ef, eh] = (0, n.useState)(!1),
                    ex = (0, n.useRef)(null),
                    em = {
                        size: ei,
                        maxSize: ec,
                        opacity: p.opacity,
                        color: el ? "#c9c7c2" : p.color,
                        showOpacity: !el
                    },
                    ev = (0, n.useRef)(em);
                ev.current = em;
                let [eg, ej] = (0, n.useState)(null), eb = null != eg ? eg : em, ey = (0, n.useCallback)(() => {
                    ex.current && clearTimeout(ex.current), ej(ev.current), eh(!0), ex.current = setTimeout(() => {
                        ep(null), eh(!1), ej(null)
                    }, 150)
                }, []), eC = (0, n.useCallback)(e => {
                    ex.current && clearTimeout(ex.current), ej(null), eh(!1), ep(e)
                }, []);
                (0, n.useEffect)(() => () => {
                    ex.current && clearTimeout(ex.current)
                }, []);
                let ek = {
                        color: null === (t = null == v ? void 0 : v.color) || void 0 === t || t,
                        size: null === (o = null == v ? void 0 : v.size) || void 0 === o || o,
                        opacity: null === (l = null == v ? void 0 : v.opacity) || void 0 === l || l,
                        custom: null === (i = null == v ? void 0 : v.custom) || void 0 === i || i,
                        undo: null === (c = null == v ? void 0 : v.undo) || void 0 === c || c,
                        clear: null === (d = null == v ? void 0 : v.clear) || void 0 === d || d,
                        minimize: null === (u = null == v ? void 0 : v.minimize) || void 0 === u || u
                    },
                    eM = ek.size && ek.opacity && !el ? "Size & opacity" : ek.size ? "Size" : "Opacity",
                    ew = (0, r.jsx)("button", {
                        type: "button",
                        className: B.round,
                        onClick: () => en("tools"),
                        "aria-label": "Back to tools",
                        ...ed.bindControl("Back"),
                        children: (0, r.jsx)(T, {})
                    });
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(z, {
                        active: eo,
                        className: "bottom" === G ? void 0 : "".concat(B.vertical, " ").concat("left" === G ? B.left : B.right),
                        vertical: "bottom" !== G,
                        side: "bottom" === G ? void 0 : G,
                        collapsed: X,
                        onExpand: Q,
                        shift: J,
                        onMeasure: ee,
                        collapsedContent: (0, r.jsx)("span", {
                            className: B.peek,
                            children: et
                        }),
                        panels: [{
                            id: "tools",
                            content: (0, r.jsxs)(r.Fragment, {
                                children: [ek.undo && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("span", {
                                        className: B.seated,
                                        children: (0, r.jsx)("button", {
                                            type: "button",
                                            className: B.round,
                                            disabled: !F,
                                            onClick: H,
                                            "aria-label": "Undo",
                                            ...ed.bindControl("Undo", M ? "⌘Z" : void 0),
                                            children: (0, r.jsx)(E, {})
                                        })
                                    }), (0, r.jsx)("span", {
                                        className: B.seated,
                                        children: (0, r.jsx)("button", {
                                            type: "button",
                                            className: B.round,
                                            disabled: !Z,
                                            onClick: D,
                                            "aria-label": "Redo",
                                            ...ed.bindControl("Redo", M ? "⇧⌘Z" : void 0),
                                            children: (0, r.jsx)(P, {})
                                        })
                                    })]
                                }), ek.clear && (0, r.jsx)("span", {
                                    className: B.seated,
                                    children: (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.round,
                                        "data-tone": "danger",
                                        disabled: !A,
                                        onClick: W,
                                        "aria-label": "Clear",
                                        ...ed.bindControl("Clear all"),
                                        children: (0, r.jsx)(q, {})
                                    })
                                }), (ek.undo || ek.clear) && (0, r.jsx)("span", {
                                    className: B.divider
                                }), x.map(e => (0, r.jsx)("button", {
                                    type: "button",
                                    className: B.tool,
                                    "data-active": p.active === e.id || void 0,
                                    onClick: t => {
                                        if ("tool" === g && p.active === e.id) {
                                            eu && !ef ? ey() : eC(t.currentTarget);
                                            return
                                        }
                                        eu && ey(), N(e.id)
                                    },
                                    "aria-label": e.name,
                                    "aria-pressed": p.active === e.id,
                                    "aria-expanded": "tool" === g && p.active === e.id ? null !== eu : void 0,
                                    ...ed.bind(e.name, M ? e.key : void 0),
                                    children: (0, r.jsx)(V, {
                                        id: e.id,
                                        color: f(e.id),
                                        look: b,
                                        badge: y && p.active === e.id ? ei : void 0
                                    })
                                }, e.id)), m && (0, r.jsx)("button", {
                                    type: "button",
                                    className: B.tool,
                                    "data-active": el || void 0,
                                    onClick: () => N("eraser"),
                                    "aria-label": "Eraser",
                                    "aria-pressed": el,
                                    ...ed.bind("Eraser", M ? "E" : void 0),
                                    children: (0, r.jsx)(V, {
                                        id: "eraser",
                                        color: p.color,
                                        look: b
                                    })
                                }), (ek.size && "bar" === g || ek.color) && (0, r.jsx)("span", {
                                    className: B.divider
                                }), (ek.size || ek.opacity) && "bar" === g && (0, r.jsx)("span", {
                                    className: B.seated,
                                    children: (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.round,
                                        onClick: () => en("brush"),
                                        "aria-label": eM,
                                        ...ed.bindControl(eM),
                                        children: (0, r.jsx)("span", {
                                            className: B.brushDot,
                                            style: {
                                                width: 6 + ei / ec * 16,
                                                height: 6 + ei / ec * 16,
                                                background: el ? "#c9c7c2" : p.color,
                                                opacity: el ? 1 : p.opacity
                                            }
                                        })
                                    })
                                }), ek.color && (0, r.jsx)("span", {
                                    className: B.seated,
                                    children: (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.round,
                                        onClick: () => en("ink"),
                                        "aria-label": "Ink colour — ".concat(p.color),
                                        ...ed.bindControl("Colour"),
                                        children: (0, r.jsx)("span", {
                                            className: B.wheel,
                                            children: (0, r.jsx)("span", {
                                                className: B.wheelInk,
                                                style: {
                                                    background: p.color
                                                }
                                            })
                                        })
                                    })
                                }), ek.minimize && (0, r.jsx)("span", {
                                    className: B.divider
                                }), ek.minimize && (0, r.jsx)("span", {
                                    className: B.seated,
                                    children: (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.round,
                                        onClick: Y,
                                        "aria-label": "Hide tools",
                                        ...ed.bindControl("Hide tools"),
                                        children: (0, r.jsx)(L, {})
                                    })
                                })]
                            })
                        }, {
                            id: "ink",
                            content: (0, r.jsxs)("div", {
                                className: "".concat(S.centered, " ").concat(B.row, " ").concat(B.inkRow),
                                "data-open-end": !ek.custom || void 0,
                                children: [ew, (0, r.jsx)("span", {
                                    className: B.divider
                                }), (0, r.jsx)("div", {
                                    className: B.swatches,
                                    children: (w ? w.slice(0, es ? 9 : 18) : es ? k : C).map(e => (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.chip,
                                        "data-active": p.color.toLowerCase() === e.toLowerCase() || void 0,
                                        style: {
                                            background: e
                                        },
                                        onClick: () => {
                                            O({
                                                color: e
                                            }), el && N("pen")
                                        },
                                        "aria-label": e,
                                        title: e,
                                        children: (0, r.jsx)("svg", {
                                            className: B.tick,
                                            viewBox: "0 0 16 16",
                                            fill: "none",
                                            stroke: ! function(e) {
                                                let t = /^#?([\da-f]{6})$/i.exec(e.trim());
                                                if (!t) return !1;
                                                let o = parseInt(t[1], 16);
                                                return (.299 * (o >> 16 & 255) + .587 * (o >> 8 & 255) + .114 * (255 & o)) / 255 > .62
                                            }(e) ? "#fff" : "#111",
                                            strokeWidth: "2.4",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            "aria-hidden": "true",
                                            children: (0, r.jsx)("path", {
                                                d: "M3.6 8.4 6.7 11.5 12.4 5.2"
                                            })
                                        })
                                    }, e))
                                }), ek.custom && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("span", {
                                        className: B.divider
                                    }), (0, r.jsx)("button", {
                                        type: "button",
                                        className: B.custom,
                                        onClick: () => en("spectrum"),
                                        "aria-label": "Pick any colour",
                                        ...ed.bindControl("Any colour"),
                                        children: (0, r.jsx)("span", {})
                                    })]
                                })]
                            })
                        }, {
                            id: "spectrum",
                            content: (0, r.jsxs)("div", {
                                className: "".concat(S.centered, " ").concat(B.row),
                                children: [(0, r.jsx)("button", {
                                    type: "button",
                                    className: B.round,
                                    onClick: () => en("ink"),
                                    "aria-label": "Back to swatches",
                                    ...ed.bindControl("Back"),
                                    children: (0, r.jsx)(T, {})
                                }), (0, r.jsx)("span", {
                                    className: B.divider
                                }), (0, r.jsx)("span", {
                                    className: B.preview,
                                    style: {
                                        background: p.color
                                    },
                                    "aria-hidden": !0
                                }), !es && (0, r.jsx)(I, {
                                    value: p.color,
                                    onChange: e => {
                                        O({
                                            color: e
                                        }), el && N("pen")
                                    }
                                }), er && (0, r.jsx)("button", {
                                    type: "button",
                                    className: B.round,
                                    "aria-label": "Pick a colour from the screen",
                                    ...ed.bindControl("Pick from screen"),
                                    onClick: async () => {
                                        let e = await U();
                                        e && (O({
                                            color: e
                                        }), el && N("pen"))
                                    },
                                    children: (0, r.jsx)(_, {})
                                })]
                            })
                        }, {
                            id: "brush",
                            content: (0, r.jsxs)("div", {
                                className: "".concat(S.centered, " ").concat(B.row, " ").concat(B.tail),
                                children: [ew, ek.size && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("span", {
                                        className: B.divider
                                    }), (0, r.jsx)(R, {
                                        vertical: es,
                                        label: "Size",
                                        value: ei,
                                        min: 1,
                                        max: ec,
                                        curve: 2,
                                        display: String(Math.round(ei)),
                                        color: el ? "#c9c7c2" : p.color,
                                        onChange: e => O(el ? {
                                            eraserSize: e
                                        } : {
                                            size: e
                                        })
                                    })]
                                }), ek.opacity && !el && (0, r.jsxs)(r.Fragment, {
                                    children: [(0, r.jsx)("span", {
                                        className: B.divider
                                    }), (0, r.jsx)(R, {
                                        vertical: es,
                                        label: "Opacity",
                                        value: p.opacity,
                                        min: .05,
                                        max: 1,
                                        display: "".concat(Math.round(100 * p.opacity), "%"),
                                        color: p.color,
                                        checker: !0,
                                        onChange: e => O({
                                            opacity: e
                                        })
                                    })]
                                })]
                            })
                        }]
                    }), ed.node, "tool" === g && eu && (0, r.jsx)(K, {
                        anchor: eu,
                        size: eb.size,
                        maxSize: eb.maxSize,
                        opacity: eb.opacity,
                        color: eb.color,
                        showOpacity: eb.showOpacity,
                        theme: j,
                        closing: ef,
                        onSize: e => O(el ? {
                            eraserSize: e
                        } : {
                            size: e
                        }),
                        onOpacity: e => O({
                            opacity: e
                        }),
                        onClose: ey
                    })]
                })
            }
            var J = {
                    root: "Draw_root",
                    surface: "Draw_surface",
                    toolbar: "Draw_toolbar"
                },
                ee = (0, n.forwardRef)(function(e, t) {
                    var o, a, l;
                    let {
                        board: c,
                        background: d = "#ffffff",
                        initialStrokes: u,
                        onChange: p,
                        chrome: f = !0,
                        motion: h,
                        placement: x = "bottom",
                        inset: m,
                        align: v = "center",
                        theme: g = "light",
                        drawWhenMinimized: j = !1,
                        startMinimized: C = !1,
                        shortcuts: k = !0,
                        swatches: w,
                        tooltips: S = !0,
                        tools: z,
                        eraser: N = !0,
                        controls: R,
                        settings: O = "bar",
                        look: E = "classic",
                        gauge: P = !1,
                        draggable: T = !1,
                        ink: L = "auto",
                        depth: _ = "regular",
                        className: B,
                        style: F
                    } = e, U = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                            [t, o] = (0, n.useState)(e),
                            [r, a] = (0, n.useState)([]),
                            [l, s] = (0, n.useState)([]),
                            i = (0, n.useRef)(null),
                            c = (0, n.useRef)(t);
                        c.current = t;
                        let d = (0, n.useCallback)(e => {
                                a(e => [...e, c.current]), s([]), o(e)
                            }, []),
                            u = (0, n.useCallback)(() => {
                                i.current = c.current
                            }, []),
                            p = (0, n.useCallback)(e => o(e), []),
                            f = (0, n.useCallback)(() => {
                                let e = i.current;
                                i.current = null, e && e !== c.current && (a(t => [...t, e]), s([]))
                            }, []),
                            h = (0, n.useCallback)(() => {
                                r.length && (o(r[r.length - 1]), a(r.slice(0, -1)), s([t, ...l]))
                            }, [r, l, t]),
                            x = (0, n.useCallback)(() => {
                                l.length && (o(l[0]), s(l.slice(1)), a([...r, t]))
                            }, [r, l, t]),
                            m = (0, n.useCallback)(() => {
                                c.current.length && d([])
                            }, [d]),
                            v = (0, n.useCallback)(e => {
                                o(e), a([]), s([])
                            }, []);
                        return (0, n.useMemo)(() => ({
                            strokes: t,
                            canUndo: r.length > 0,
                            canRedo: l.length > 0,
                            commit: d,
                            begin: u,
                            update: p,
                            end: f,
                            undo: h,
                            redo: x,
                            clear: m,
                            reset: v
                        }), [t, r.length, l.length, d, u, p, f, h, x, m, v])
                    }(u), I = (0, n.useRef)(null), [Z, H] = (0, n.useState)(C), [D, W] = (0, n.useState)({
                        w: 1600,
                        h: 1e3
                    }), A = "dark" === g ? "#f2f1ef" : "#111111", G = "transparent" === d || "checker" === d ? null : d, [X, Y] = (0, n.useState)({
                        active: "pen",
                        color: A,
                        size: i.pen.defaultSize,
                        opacity: i.pen.defaultOpacity,
                        eraserSize: 28
                    });
                    (0, n.useEffect)(() => {
                        let e = I.current;
                        if (!e || "undefined" == typeof ResizeObserver) return;
                        let t = new ResizeObserver(e => {
                            let [t] = e, {
                                width: o,
                                height: n
                            } = t.contentRect;
                            o > 0 && n > 0 && W({
                                w: Math.round(o),
                                h: Math.round(n)
                            })
                        });
                        return t.observe(e), () => t.disconnect()
                    }, []);
                    let K = null != c ? c : D,
                        $ = (0, n.useMemo)(() => z ? z.map(e => i[e]).filter(Boolean) : s, [z]),
                        q = (0, n.useRef)(p);
                    q.current = p, (0, n.useEffect)(() => {
                        var e;
                        null === (e = q.current) || void 0 === e || e.call(q, U.strokes)
                    }, [U.strokes]);
                    let [ee, et] = (0, n.useState)({}), eo = (0, n.useRef)({}), [en, er] = (0, n.useState)(A), ea = (0, n.useRef)(!1);
                    (0, n.useEffect)(() => {
                        ea.current || (er(A), Y(e => ({ ...e,
                            color: A
                        })))
                    }, [A]), (0, n.useEffect)(() => {
                        var e, t;
                        "auto" === g && !ea.current && (null === (e = (t = window).matchMedia) || void 0 === e ? void 0 : e.call(t, "(prefers-color-scheme: dark)").matches) && (er("#f2f1ef"), Y(e => ({ ...e,
                            color: "#f2f1ef"
                        })))
                    }, [g]);
                    let el = (0, n.useCallback)(e => {
                            var t, o;
                            return "shared" === L ? en : null !== (o = null !== (t = ee[e]) && void 0 !== t ? t : "auto" === L ? i[e].defaultColor : void 0) && void 0 !== o ? o : en
                        }, [ee, en, L]),
                        es = (0, n.useCallback)(e => {
                            if ("eraser" === e) return Y(e => ({ ...e,
                                active: "eraser"
                            }));
                            let t = i[e],
                                o = eo.current[e];
                            Y(n => {
                                var r, a;
                                return { ...n,
                                    active: e,
                                    size: null !== (r = null == o ? void 0 : o.size) && void 0 !== r ? r : t.defaultSize,
                                    opacity: null !== (a = null == o ? void 0 : o.opacity) && void 0 !== a ? a : t.defaultOpacity,
                                    color: el(e)
                                }
                            })
                        }, [el]),
                        ei = (0, n.useCallback)(e => Y(t => {
                            if (e.color && "eraser" !== t.active && (ea.current = !0, "per-tool" === L || "auto" === L && i[t.active].defaultColor ? et(o => ({ ...o,
                                    [t.active]: e.color
                                })) : er(e.color)), (void 0 !== e.size || void 0 !== e.opacity) && "eraser" !== t.active) {
                                var o, n;
                                let r = t.active;
                                eo.current[r] = {
                                    size: null !== (o = e.size) && void 0 !== o ? o : t.size,
                                    opacity: null !== (n = e.opacity) && void 0 !== n ? n : t.opacity
                                }
                            }
                            return { ...t,
                                ...e
                            }
                        }), [L]),
                        ec = (0, n.useCallback)(e => {
                            Y(t => {
                                if ("eraser" === t.active) return { ...t,
                                    eraserSize: Math.max(1, Math.min(120, t.eraserSize + e))
                                };
                                let o = Math.max(1, Math.min(80, t.size + e));
                                return eo.current[t.active] = {
                                    size: o,
                                    opacity: t.opacity
                                }, { ...t,
                                    size: o
                                }
                            })
                        }, []);
                    (0, n.useImperativeHandle)(t, () => {
                        let e = () => b(U.strokes, K.w, K.h, G);
                        return {
                            toSvg: e,
                            toPng: function() {
                                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
                                return y(U.strokes, K.w, K.h, G, e)
                            },
                            async download() {
                                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "drawing",
                                    o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "svg",
                                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
                                    r = "png" === o ? await y(U.strokes, K.w, K.h, G, n) : new Blob([e()], {
                                        type: "image/svg+xml"
                                    }),
                                    a = URL.createObjectURL(r),
                                    l = document.createElement("a");
                                l.href = a, l.download = "".concat(t, ".").concat(o), l.click(), setTimeout(() => URL.revokeObjectURL(a), 0)
                            },
                            getStrokes: () => U.strokes,
                            setStrokes: e => U.commit(e),
                            undo: U.undo,
                            redo: U.redo,
                            clear: U.clear,
                            getSize: () => K
                        }
                    }, [U, K, d]);
                    let ed = (0, n.useMemo)(() => "eraser" === X.active ? {
                        kind: "eraser",
                        size: X.eraserSize
                    } : {
                        kind: "pen",
                        pen: X.active,
                        color: X.color,
                        size: X.size,
                        opacity: X.opacity
                    }, [X]);
                    (0, n.useEffect)(() => {
                        let e = I.current;
                        if (!e || !k) return;
                        let t = t => {
                            if (!e.contains(document.activeElement) && document.activeElement !== document.body) return;
                            let o = t.metaKey || t.ctrlKey,
                                n = t.key.toLowerCase();
                            if (o && "z" === n) return t.preventDefault(), t.shiftKey ? U.redo() : U.undo();
                            if (o && "y" === n) return t.preventDefault(), U.redo();
                            if (o) return;
                            if ("e" === n && N) return es("eraser");
                            if ("[" === n) return ec(-1);
                            if ("]" === n) return ec(1);
                            let r = $.find(e => e.key === n);
                            r && es(r.id)
                        };
                        return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t)
                    }, [U, es, $, N, k, ec]);
                    let [eu, ep] = (0, n.useState)(null), [ef, eh] = (0, n.useState)(!1), ex = (0, n.useRef)(null), em = (0, n.useRef)({
                        dx: 0,
                        dy: 0
                    }), ev = (0, n.useRef)(!1), eg = (0, n.useCallback)((e, t) => {
                        let o = I.current,
                            n = ex.current;
                        if (!o || !n) return;
                        let r = o.getBoundingClientRect(),
                            a = n.offsetWidth,
                            l = n.offsetHeight,
                            s = Math.min(Math.max(e, 8), Math.max(8, r.width - 8 - a)),
                            i = Math.min(Math.max(t, 8), Math.max(8, r.height - 8 - l)),
                            c = r.width - s - a,
                            d = r.height - i - l;
                        ep({
                            x: s <= c ? {
                                side: "left",
                                gap: s
                            } : {
                                side: "right",
                                gap: c
                            },
                            y: i <= d ? {
                                side: "top",
                                gap: i
                            } : {
                                side: "bottom",
                                gap: d
                            }
                        })
                    }, []), ej = e => {
                        if (ef) {
                            try {
                                e.currentTarget.releasePointerCapture(e.pointerId)
                            } catch (e) {}
                            ev.current = !1, eh(!1)
                        }
                    };
                    (0, n.useEffect)(() => {
                        let e = ex.current;
                        if (!e || !eu || "undefined" == typeof ResizeObserver) return;
                        let t = () => {
                                let t = I.current;
                                if (!t || ev.current) return;
                                let o = t.getBoundingClientRect(),
                                    n = e.getBoundingClientRect();
                                eg(n.left - o.left, n.top - o.top)
                            },
                            o = new ResizeObserver(t);
                        return o.observe(e), window.addEventListener("resize", t), () => {
                            o.disconnect(), window.removeEventListener("resize", t)
                        }
                    }, [eu, eg]);
                    let [eb, ey] = (0, n.useState)(0), [eC, ek] = (0, n.useState)("center");
                    (0, n.useEffect)(() => {
                        if (!Z || eu) {
                            ey(0);
                            return
                        }
                        let e = I.current,
                            t = ex.current;
                        if (!e || !t) return;
                        let o = e.getBoundingClientRect(),
                            n = t.getBoundingClientRect(),
                            r = "bottom" === x,
                            a = r ? o.width : o.height,
                            l = r ? n.left + n.width / 2 - o.left : n.top + n.height / 2 - o.top,
                            s = l / a < .48 ? -1 : 1,
                            i = r ? o.bottom - n.bottom : n.left - o.left,
                            c = r ? 28 : 33;
                        ey((s < 0 ? i + c : a - i - c) - l), ek(r ? "center" : s < 0 ? "center top" : "center bottom")
                    }, [Z, x, eu]);
                    let eM = "string" == typeof h ? { in: h,
                            out: h
                        } : null != h ? h : {},
                        ew = null !== (o = eM.in) && void 0 !== o ? o : "rise",
                        eS = null !== (l = null !== (a = eM.out) && void 0 !== a ? a : eM.in) && void 0 !== l ? l : "rise",
                        [ez, eN] = (0, n.useState)(f),
                        [eR, eO] = (0, n.useState)(!1);
                    return (0, n.useEffect)(() => {
                        f ? (eO(!1), eN(!0)) : "none" === eS ? eN(!1) : eO(!0)
                    }, [f, eS]), (0, r.jsxs)("div", {
                        ref: I,
                        className: "sd ".concat(J.root, " ").concat(null != B ? B : ""),
                        "data-theme": g,
                        "data-placement": x,
                        "data-depth": _,
                        "data-background": "transparent" === d ? "none" : void 0,
                        style: F,
                        tabIndex: -1,
                        children: [(0, r.jsx)(M, {
                            drawing: U,
                            board: K,
                            background: d,
                            tool: ed,
                            disabled: f && Z && !j,
                            className: J.surface
                        }), ez && (0, r.jsx)("div", {
                            ref: ex,
                            className: J.toolbar,
                            "data-placement": x,
                            "data-align": v,
                            "data-motion-in": ew,
                            "data-motion-out": eS,
                            "data-leaving": eR || void 0,
                            onAnimationEnd: e => {
                                e.target === e.currentTarget && eR && (eN(!1), eO(!1))
                            },
                            "data-draggable": T && !Z ? "" : void 0,
                            "data-held": ef ? "" : void 0,
                            style: eu ? {
                                "--sd-inset": "number" == typeof m ? "".concat(m, "px") : m,
                                left: "left" === eu.x.side ? eu.x.gap : "auto",
                                right: "right" === eu.x.side ? eu.x.gap : "auto",
                                top: "top" === eu.y.side ? eu.y.gap : "auto",
                                bottom: "bottom" === eu.y.side ? eu.y.gap : "auto",
                                translate: "none",
                                maxWidth: "none",
                                maxHeight: "none",
                                "--fold-origin": "".concat(eu.x.side, " ").concat(eu.y.side)
                            } : {
                                "--sd-inset": "number" == typeof m ? "".concat(m, "px") : m,
                                ...eM.duration ? {
                                    "--sd-motion": "".concat(eM.duration, "ms")
                                } : null,
                                "--fold-origin": eC
                            },
                            onPointerDown: e => {
                                if (!T || Z || e.target.closest("button,input,[role='slider']")) return;
                                e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId);
                                let t = I.current,
                                    o = e.currentTarget.getBoundingClientRect(),
                                    n = null == t ? void 0 : t.getBoundingClientRect();
                                em.current = {
                                    dx: e.clientX - o.left,
                                    dy: e.clientY - o.top
                                }, n && eg(o.left - n.left, o.top - n.top), ev.current = !0, eh(!0)
                            },
                            onPointerMove: e => {
                                if (!ef) return;
                                let t = I.current;
                                if (!t) return;
                                let o = t.getBoundingClientRect();
                                eg(e.clientX - o.left - em.current.dx, e.clientY - o.top - em.current.dy)
                            },
                            onPointerUp: ej,
                            onPointerCancel: ej,
                            children: (0, r.jsx)(Q, {
                                placement: x,
                                collapsed: Z,
                                onCollapse: () => H(!0),
                                onExpand: () => H(!1),
                                shift: eb,
                                icon: (0, r.jsx)(V, {
                                    id: "eraser" === X.active ? "eraser" : X.active,
                                    color: X.color,
                                    look: E,
                                    size: 42
                                }),
                                tool: X,
                                inkFor: el,
                                tooltips: S,
                                pens: $,
                                eraser: N,
                                controls: R,
                                settings: O,
                                look: E,
                                gauge: P,
                                shortcuts: k,
                                swatches: w,
                                theme: g,
                                onSelect: es,
                                onChange: ei,
                                canUndo: U.canUndo,
                                canRedo: U.canRedo,
                                onUndo: U.undo,
                                onRedo: U.redo,
                                onClear: U.clear,
                                hasStrokes: U.strokes.length > 0
                            })
                        })]
                    })
                })
        }
    }
]);