(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4070], {
        56644: function(e, t, n) {
            Promise.resolve().then(n.t.bind(n, 67918, 23)), Promise.resolve().then(n.t.bind(n, 24888, 23)), Promise.resolve().then(n.bind(n, 85919)), Promise.resolve().then(n.bind(n, 19414))
        },
        46035: function(e, t, n) {
            "use strict";
            n.d(t, {
                default: function() {
                    return o.a
                }
            });
            var r = n(14639),
                o = n.n(r)
        },
        24380: function(e, t, n) {
            "use strict";
            n.d(t, {
                default: function() {
                    return o.a
                }
            });
            var r = n(67918),
                o = n.n(r)
        },
        87717: function(e, t, n) {
            "use strict";
            var r = n(24641);
            n.o(r, "usePathname") && n.d(t, {
                usePathname: function() {
                    return r.usePathname
                }
            })
        },
        14639: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return i
                }
            });
            let r = n(34482);
            n(27618), n(81770);
            let o = r._(n(26593));

            function i(e, t) {
                let n = {
                    loading: e => {
                        let {
                            error: t,
                            isLoading: n,
                            pastDelay: r
                        } = e;
                        return null
                    }
                };
                return "function" == typeof e && (n.loader = e), (0, o.default)({ ...n,
                    ...t
                })
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        41732: function(e, t, n) {
            "use strict";

            function r(e) {
                let {
                    reason: t,
                    children: n
                } = e;
                return n
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "BailoutToCSR", {
                enumerable: !0,
                get: function() {
                    return r
                }
            }), n(33412)
        },
        26593: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "default", {
                enumerable: !0,
                get: function() {
                    return s
                }
            });
            let r = n(27618),
                o = n(81770),
                i = n(41732);

            function l(e) {
                var t;
                return {
                    default: null != (t = null == e ? void 0 : e.default) ? t : e
                }
            }
            let a = {
                    loader: () => Promise.resolve(l(() => null)),
                    loading: null,
                    ssr: !0
                },
                s = function(e) {
                    let t = { ...a,
                            ...e
                        },
                        n = (0, o.lazy)(() => t.loader().then(l)),
                        s = t.loading;

                    function d(e) {
                        let l = s ? (0, r.jsx)(s, {
                                isLoading: !0,
                                pastDelay: !0,
                                error: null
                            }) : null,
                            a = t.ssr ? (0, r.jsx)(n, { ...e
                            }) : (0, r.jsx)(i.BailoutToCSR, {
                                reason: "next/dynamic",
                                children: (0, r.jsx)(n, { ...e
                                })
                            });
                        return (0, r.jsx)(o.Suspense, {
                            fallback: l,
                            children: a
                        })
                    }
                    return d.displayName = "LoadableComponent", d
                }
        },
        85919: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Article: function() {
                    return i
                }
            });
            var r = n(27618),
                o = n(81770);
            let i = e => {
                let {
                    children: t
                } = e;
                return (0, o.useEffect)(() => {
                    let e = () => {
                        let e = window.location.hash;
                        if (e) {
                            let t = document.querySelector(e);
                            if (t) {
                                let e = t,
                                    n = /^H[1-6]$/.test(e.tagName);
                                "P" === e.tagName || n || (e = e.closest("p") || e), e.classList.add("target"), setTimeout(() => {
                                    e.classList.remove("target")
                                }, 5e3)
                            }
                        }
                    };
                    return e(), window.addEventListener("hashchange", e, !1), () => window.removeEventListener("hashchange", e, !1)
                }, []), (0, r.jsx)("article", {
                    className: "article",
                    children: t
                })
            }
        },
        9010: function(e, t, n) {
            "use strict";
            n.d(t, {
                AI: function() {
                    return c
                },
                FC: function() {
                    return s
                },
                HF: function() {
                    return u
                },
                R$: function() {
                    return d
                },
                SC: function() {
                    return l
                },
                Tq: function() {
                    return f
                },
                Ur: function() {
                    return a
                },
                aU: function() {
                    return i
                },
                ed: function() {
                    return h
                },
                jo: function() {
                    return o
                },
                se: function() {
                    return w
                }
            });
            var r = n(27618);
            let o = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M9 6V9L10.5 10.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                i = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M9 8.5V9.5V12",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M9 6V7.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                l = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M9 6.5V9.5V11.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M11.5 9L8.5 9L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                a = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M11.5 9L8.5 9L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                s = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 9.5V10V12.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M9 7V8.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M8.13396 4C8.51886 3.33333 9.48111 3.33333 9.86601 4L15.0622 13C15.4471 13.6667 14.9659 14.5 14.1961 14.5H3.80383C3.03403 14.5 2.5529 13.6667 2.9378 13L8.13396 4Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                d = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M11.5 7L8.5 10.5L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                u = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M11 7L7 11",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M11 11L7 7",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                c = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M13 5L5 13",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, r.jsx)("path", {
                        d: "M13 13L5 5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                h = () => (0, r.jsx)("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, r.jsx)("path", {
                        fillRule: "evenodd",
                        clipRule: "evenodd",
                        d: "M9.44194 3.55806C9.68602 3.80214 9.68602 4.19786 9.44194 4.44194L5.88388 8L9.44194 11.5581C9.68602 11.8021 9.68602 12.1979 9.44194 12.4419C9.19786 12.686 8.80214 12.686 8.55806 12.4419L4.55806 8.44194C4.31398 8.19786 4.31398 7.80214 4.55806 7.55806L8.55806 3.55806C8.80214 3.31398 9.19786 3.31398 9.44194 3.55806Z",
                        fill: "currentColor"
                    })
                }),
                f = () => (0, r.jsxs)("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M8 5H5C3.89543 5 3 5.89543 3 7V12C3 13.1046 3.89543 14 5 14H10C11.1046 14 12 13.1046 12 12V8.5",
                        stroke: "currentColor",
                        strokeWidth: "1.25",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, r.jsx)("path", {
                        d: "M7.5 9.5L14 3M14 3V7M14 3H10",
                        stroke: "currentColor",
                        strokeWidth: "1.25",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                w = () => (0, r.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, r.jsx)("path", {
                        d: "M9 8.5L5.5 12L9 15.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, r.jsx)("path", {
                        d: "M15 8.5L18.5 12L15 15.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                })
        },
        19414: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                ENDING: function() {
                    return p
                },
                EssayNav: function() {
                    return T
                },
                Home: function() {
                    return h
                },
                Island: function() {
                    return B
                },
                NEARLY: function() {
                    return m
                },
                ROLL: function() {
                    return R
                },
                useScrollAway: function() {
                    return b
                },
                useSectionLinks: function() {
                    return A
                },
                useSections: function() {
                    return u
                },
                useSettled: function() {
                    return f
                },
                useTravel: function() {
                    return k
                },
                useWhere: function() {
                    return M
                }
            });
            var r = n(27618);
            n(46035);
            var o = n(24380),
                i = n(87717),
                l = n(81770),
                a = n(15183),
                s = n(9010),
                d = n(76018);
            let u = () => {
                    let e = (0, i.usePathname)(),
                        [t, n] = (0, l.useState)(""),
                        [r, o] = (0, l.useState)([]),
                        [a, s] = (0, l.useState)(-1),
                        [d, u] = (0, l.useState)(!1),
                        [c, h] = (0, l.useState)(!1);
                    return (0, l.useEffect)(() => {
                        var e;
                        let [t, ...r] = Array.from(document.querySelectorAll("main h1")), i = r.filter(e => e.id && "Footnotes" !== e.textContent);
                        n(null !== (e = null == t ? void 0 : t.textContent) && void 0 !== e ? e : ""), o(i.map(e => {
                            var t;
                            return {
                                id: e.id,
                                title: null !== (t = e.textContent) && void 0 !== t ? t : ""
                            }
                        }));
                        let l = [],
                            a = 0,
                            d = 0,
                            c = 0,
                            f = null,
                            w = !1,
                            m = ["", ""],
                            p = () => {
                                let e = window.scrollY,
                                    n = .34 * c,
                                    r = -1;
                                for (let t = 0; t < l.length && l[t] - e <= n; t++) r = t;
                                if (w = d > 0 && e >= d - (w ? 160 : v), s(r), u(!!t && a - e < 0), h(w), (null == f ? void 0 : f.isConnected) || (f = document.querySelector("[data-en-meter]")), !f) return;
                                let o = r < 0 ? 0 : l[r] - e,
                                    i = r + 1 < l.length ? l[r + 1] - e : o + (d - e) + n,
                                    p = r < 0 ? 0 : Math.min(1, Math.max(0, (n - o) / Math.max(1, i - o))),
                                    x = (d > 0 ? Math.min(1, e / d) : 0).toFixed(2),
                                    g = p.toFixed(2);
                                m[0] !== x && f.style.setProperty("--en-read", m[0] = x), m[1] !== g && f.style.setProperty("--en-part", m[1] = g)
                            },
                            x = () => {
                                let e = window.scrollY;
                                c = window.innerHeight, l = i.map(t => t.getBoundingClientRect().top + e), a = t ? t.getBoundingClientRect().bottom + e : 0, d = document.documentElement.scrollHeight - c, p()
                            };
                        x();
                        let g = new ResizeObserver(x);
                        return g.observe(document.body), window.addEventListener("scroll", p, {
                            passive: !0
                        }), window.addEventListener("resize", x), () => {
                            g.disconnect(), window.removeEventListener("scroll", p), window.removeEventListener("resize", x)
                        }
                    }, [e]), {
                        title: t,
                        sections: r,
                        now: a,
                        past: d,
                        ended: c
                    }
                },
                c = Math.hypot(4, 4),
                h = e => {
                    let {
                        fold: t = !1,
                        glass: n = !1,
                        point: i = "open"
                    } = e, [a, s] = (0, l.useState)(!1), [d, u] = (0, l.useState)(null), h = (0, l.useRef)(null), f = (0, l.useRef)(null), w = (0, l.useRef)(null), m = (0, l.useRef)(null), v = (0, l.useRef)(null), p = (0, l.useRef)(null), x = (0, l.useRef)({
                        away: !1,
                        p: 0,
                        v: 0,
                        r: 1,
                        rv: 0,
                        to: 0,
                        frame: 0,
                        last: 0,
                        over: !1,
                        held: !1
                    }), g = (0, l.useCallback)(() => {
                        let e = h.current;
                        if (!e) return;
                        let t = p.current,
                            {
                                p: r,
                                r: o,
                                to: i
                            } = x.current;
                        e.style.setProperty("--en-rest", o.toFixed(3)), e.toggleAttribute("data-drawn", null !== t && (r > .001 || o < .999)), e.toggleAttribute("data-folded", 1 === i);
                        let l = w.current,
                            a = m.current;
                        if (!t || !l || !a) return;
                        let s = t.h / 2 - t.w / 2;
                        if (n) {
                            let n = 45 * r * Math.PI / 180,
                                i = s + (c - s) * r,
                                d = i * Math.sin(n),
                                u = i * Math.cos(n),
                                h = t.w / 2,
                                f = t.h / 2;
                            a.setAttribute("d", "M".concat((h + d / 2).toFixed(3), " ").concat((f - u).toFixed(3), "L").concat((h - d / 2).toFixed(3), " ").concat(f, "L").concat((h + d / 2).toFixed(3), " ").concat((f + u).toFixed(3))), a.setAttribute("stroke-width", (t.w + (1.25 - t.w) * r).toFixed(3));
                            let w = (t.far * r).toFixed(3);
                            l.style.transform = "translateX(".concat(w, "px)");
                            let m = Math.min(1, Math.max(0, (r - .12) / .7)),
                                p = m * m * (3 - 2 * m),
                                x = v.current;
                            x && (x.style.opacity = p.toFixed(3), x.style.transform = "translateX(".concat((t.far * r + r).toFixed(3), "px) scale(").concat((.6 + .4 * p).toFixed(4), ")"));
                            let g = Math.min(1, r / .22);
                            e.style.setProperty("--en-tail", (o * (1 - g * g * (3 - 2 * g))).toFixed(3));
                            return
                        }
                        let d = 46 * r * Math.PI / 180,
                            u = (s * Math.sin(d)).toFixed(3),
                            f = t.w / 2,
                            g = t.h / 2,
                            y = s * Math.cos(d);
                        a.setAttribute("d", "M".concat(f, " ").concat(g, "m").concat(u, " ").concat((-y).toFixed(3), "L").concat(f, " ").concat(g, "l").concat(u, " ").concat(y.toFixed(3))), l.style.transform = "translateX(".concat((t.go * r).toFixed(3), "px) scale(").concat((1 + (1.4 - 1) * r).toFixed(4), ")");
                        let C = Math.min(1, r / .22);
                        e.style.setProperty("--en-tail", (o * (1 - C * C * (3 - 2 * C))).toFixed(3))
                    }, [n]), y = (0, l.useCallback)(function() {
                        var e;
                        let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                            r = x.current,
                            o = window.matchMedia("(min-width: 900px)").matches,
                            l = "fold" === i ? r.away || r.over || r.held : r.away && (n || !r.over && !r.held),
                            a = p.current && o && l ? 1 : 0;
                        if (null === (e = h.current) || void 0 === e || e.toggleAttribute("data-away", r.away), a === r.to && !t) return;
                        if (r.to = a, t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return cancelAnimationFrame(r.frame), r.frame = 0, r.p = a, r.v = 0, r.r = 1 - a, r.rv = 0, g();
                        if (g(), r.frame) return;
                        r.last = performance.now();
                        let s = e => {
                            let t = Math.min(.032, Math.max(0, (e - r.last) / 1e3));
                            r.last = e;
                            let n = 0 === r.to ? 24 : 17;
                            r.v += (-n * n * (r.p - r.to) - 2 * n * r.v) * t, r.p += r.v * t, (r.p < 0 || r.p > 1) && (r.p = Math.min(1, Math.max(0, r.p)), r.v = 0);
                            let o = 1 - r.to,
                                l = 1 === r.to ? 34 : "fold" !== i || r.away ? 9 : 15;
                            if (r.rv += (-l * l * (r.r - o) - 2 * l * r.rv) * t, r.r += r.rv * t, (r.r < 0 || r.r > 1) && (r.r = Math.min(1, Math.max(0, r.r)), r.rv = 0), .001 > Math.abs(r.p - r.to) && .02 > Math.abs(r.v) && .002 > Math.abs(r.r - o) && .02 > Math.abs(r.rv)) return r.p = r.to, r.v = 0, r.r = o, r.rv = 0, r.frame = 0, g();
                            g(), r.frame = requestAnimationFrame(s)
                        };
                        r.frame = requestAnimationFrame(s)
                    }, [g, n, i]);
                    return ((0, l.useEffect)(() => {
                        if (!t) return;
                        let e = x.current,
                            n = () => {
                                let t = window.scrollY;
                                t > 24 ? e.away = !0 : t <= 8 && (e.away = !1), y()
                            };
                        window.addEventListener("scroll", n, {
                            passive: !0
                        });
                        let r = requestAnimationFrame(() => {
                            r = requestAnimationFrame(() => s(!0))
                        });
                        return () => {
                            window.removeEventListener("scroll", n), cancelAnimationFrame(r), cancelAnimationFrame(e.frame), e.frame = 0
                        }
                    }, [t, y]), (0, l.useLayoutEffect)(() => {
                        p.current = d, x.current.away = window.scrollY > 24, t && y(!0)
                    }, [t, d, y]), (0, l.useEffect)(() => {
                        if (!t) return;
                        let e = !0,
                            n = () => {
                                let t = h.current,
                                    n = f.current;
                                if (!e || !t || !n) return;
                                let r = getComputedStyle(n),
                                    o = "".concat(r.fontStyle, " ").concat(r.fontWeight, " ").concat(16 * parseFloat(r.fontSize), "px ").concat(r.fontFamily),
                                    i = document.createElement("canvas"),
                                    l = i.getContext("2d", {
                                        willReadFrequently: !0
                                    });
                                if (!l) return;
                                l.font = o;
                                let a = l.measureText("l");
                                i.width = Math.ceil(a.width) + 8, i.height = Math.ceil(a.fontBoundingBoxAscent + a.fontBoundingBoxDescent) + 8, l.font = o, l.fillText("l", 4, 4 + a.fontBoundingBoxAscent);
                                let {
                                    data: s,
                                    width: d,
                                    height: c
                                } = l.getImageData(0, 0, i.width, i.height), w = d, m = -1, v = c, p = -1;
                                for (let e = 0; e < c; e++)
                                    for (let t = 0; t < d; t++) s[(e * d + t) * 4 + 3] > 127 && (t < w && (w = t), t > m && (m = t), e < v && (v = e), e > p && (p = e));
                                if (m < 0) return;
                                let x = (m - w + 1) / 16,
                                    g = (p - v + 1) / 16,
                                    y = (w - 4) / 16,
                                    C = g / 2 * Math.sin(46 * Math.PI / 180),
                                    j = t.getBoundingClientRect().right - (parseFloat(getComputedStyle(t).paddingRight) || 0),
                                    M = j - n.getBoundingClientRect().left - (y + x / 2) - (C + x / 2) * 1.4,
                                    b = t.querySelector(".en-tail"),
                                    k = b ? b.getBoundingClientRect().left - n.getBoundingClientRect().left : y + x,
                                    E = 40,
                                    L = document.createElement("div");
                                L.className = "en-float", L.style.cssText = "position:absolute;inset:auto;visibility:hidden;pointer-events:none";
                                let S = document.createElement("a");
                                S.className = "en-back en-glass";
                                let F = document.createElement("div");
                                F.style.cssText = "height:var(--en-h)", L.append(S, F), document.body.appendChild(L), E = F.offsetHeight || E;
                                let R = getComputedStyle(S).color;
                                L.remove();
                                let B = j - E / 2 - 1 - n.getBoundingClientRect().left - (y + x / 2);
                                u({
                                    x: y,
                                    y: (v - 4) / 16,
                                    w: x,
                                    h: g,
                                    go: M,
                                    tail: k,
                                    d: E,
                                    far: B,
                                    ink: R
                                })
                            };
                        return document.fonts.ready.then(n), window.addEventListener("resize", n), () => {
                            e = !1, window.removeEventListener("resize", n)
                        }
                    }, [t]), t) ? (0, r.jsxs)(o.default, {
                        ref: h,
                        href: "/",
                        className: "en-home",
                        "aria-label": "Benji Taylor",
                        "data-fold": "",
                        "data-glass": n ? "" : void 0,
                        "data-point": "fold" === i ? "fold" : void 0,
                        style: n && d ? {
                            "--en-way-ink": d.ink
                        } : void 0,
                        "data-ready": a || void 0,
                        onPointerEnter: e => {
                            "mouse" === e.pointerType && (x.current.over = !0, y())
                        },
                        onPointerLeave: () => {
                            x.current.over = !1, y()
                        },
                        onFocus: e => {
                            x.current.held = e.currentTarget.matches(":focus-visible"), y()
                        },
                        onBlur: () => {
                            x.current.held = !1, y()
                        },
                        children: [(0, r.jsx)("span", {
                            className: "en-rest",
                            children: "Benji Tay"
                        }), (0, r.jsxs)("span", {
                            ref: f,
                            className: "en-l",
                            children: [(0, r.jsx)("span", {
                                children: "l"
                            }), d && n && (0, r.jsx)("span", {
                                ref: v,
                                className: "en-home-glass en-glass",
                                "aria-hidden": "true",
                                style: {
                                    left: d.x + d.w / 2 - d.d / 2,
                                    top: d.y + d.h / 2 - d.d / 2,
                                    width: d.d,
                                    height: d.d,
                                    opacity: 0
                                }
                            }), d && (0, r.jsxs)("svg", {
                                ref: w,
                                "aria-hidden": "true",
                                width: d.w,
                                height: d.h,
                                viewBox: "0 0 ".concat(d.w, " ").concat(d.h),
                                style: {
                                    left: d.x,
                                    top: d.y
                                },
                                children: [(0, r.jsx)("rect", {
                                    x: -8,
                                    y: -5,
                                    width: d.w + 19,
                                    height: d.h + 10
                                }), (0, r.jsx)("path", {
                                    ref: m,
                                    strokeWidth: d.w
                                })]
                            })]
                        }), (0, r.jsx)("span", {
                            className: "en-rest en-tail",
                            children: "or"
                        })]
                    }) : (0, r.jsx)(o.default, {
                        href: "/",
                        className: "en-home",
                        children: "Benji Taylor"
                    })
                },
                f = function(e, t) {
                    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                        [r, o] = (0, l.useState)(!1);
                    return (0, l.useEffect)(() => {
                        if (!e) {
                            o(!1);
                            return
                        }
                        if (r || !n) return;
                        let t = window.setTimeout(() => o(!0), 260);
                        return () => window.clearTimeout(t)
                    }, [e, t, r, n]), r
                },
                w = 1 - (6 / 7) ** 3,
                m = "en-nearly",
                v = 56,
                p = "en-ending",
                x = e => window.dispatchEvent(new CustomEvent(p, {
                    detail: e
                })),
                g = e => document.querySelectorAll(".en-island").forEach(t => t.toggleAttribute("data-carried", e)),
                y = 0,
                C = null,
                j = e => {
                    let t = document.getElementById(e);
                    if (!t) return;
                    null == C || C(!0), g(!0);
                    let n = !1,
                        r = () => {
                            n || (n = !0, window.dispatchEvent(new Event(m)))
                        },
                        o = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                        i = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0,
                        l = () => Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, t.getBoundingClientRect().top + window.scrollY - i)),
                        a = window.scrollY,
                        s = l(),
                        d = window.innerHeight;
                    x(s >= document.documentElement.scrollHeight - d - v);
                    let u = !o && Math.abs(s - a) > 3 * d,
                        c = u ? 1.6 * d : Math.abs(s - a),
                        h = s < a ? -1 : 1,
                        f = o ? 0 : Math.min(1e3, 420 + .14 * c),
                        p = 0,
                        j = 0,
                        M = function() {
                            let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                            cancelAnimationFrame(y), y = 0, C = null, window.removeEventListener("wheel", b), window.removeEventListener("touchstart", b), window.removeEventListener("keydown", b), g(!1), e || r(), e || x(!1)
                        },
                        b = () => M(),
                        k = e => {
                            j && (p += Math.min(34, Math.max(0, e - j))), j = e;
                            let t = 1 - (1 - (f ? Math.min(1, p / f) : 1) ** 1.5) ** 3,
                                n = l(),
                                o = u ? t < w ? a + h * c * t : n - h * c * (1 - t) : a + (n - a) * t;
                            Math.abs(o - window.scrollY) > .5 && window.scrollTo({
                                top: o,
                                behavior: "instant"
                            }), t >= .85 && r(), p < f + 700 ? y = requestAnimationFrame(k) : b()
                        };
                    C = M, window.addEventListener("wheel", b, {
                        passive: !0
                    }), window.addEventListener("touchstart", b, {
                        passive: !0
                    }), window.addEventListener("keydown", b), y = requestAnimationFrame(k), window.location.hash !== "#".concat(e) && (window.history.pushState(null, "", "#".concat(e)), window.dispatchEvent(new HashChangeEvent("hashchange")))
                },
                M = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        [n, r] = (0, l.useState)(e),
                        [o, i] = (0, l.useState)(null);
                    return (0, l.useEffect)(() => {
                        let t = window.setTimeout(() => r(e), 120);
                        return () => window.clearTimeout(t)
                    }, [e]), (0, l.useEffect)(() => {
                        if (null === o) return;
                        if (n === o || t) {
                            i(null);
                            return
                        }
                        let e = () => i(null),
                            r = window.setTimeout(e, 2500);
                        return window.addEventListener("wheel", e, {
                            passive: !0
                        }), window.addEventListener("touchmove", e, {
                            passive: !0
                        }), window.addEventListener("keydown", e), () => {
                            window.clearTimeout(r), window.removeEventListener("wheel", e), window.removeEventListener("touchmove", e), window.removeEventListener("keydown", e)
                        }
                    }, [o, n, t]), [null != o ? o : n, i, null !== o || n === e]
                },
                b = (e, t) => {
                    let n = (0, l.useRef)(t);
                    n.current = t, (0, l.useEffect)(() => {
                        if (!e) return;
                        let t = window.scrollY,
                            r = () => Math.abs(window.scrollY - t) > 24 && n.current();
                        return window.addEventListener("scroll", r, {
                            passive: !0
                        }), () => window.removeEventListener("scroll", r)
                    }, [e])
                },
                k = e => {
                    let t = (0, l.useRef)({
                        now: e,
                        dir: "up"
                    });
                    return t.current.now !== e && (t.current = {
                        now: e,
                        dir: e > t.current.now ? "up" : "down"
                    }), t.current.dir
                },
                E = () => {
                    let e = (e, t, n) => {
                            let r = document.createElement("canvas");
                            r.width = e, r.height = t;
                            let o = r.getContext("2d");
                            if (!o) return "";
                            let i = o.createImageData(e, t);
                            for (let r = 0; r < t; r++)
                                for (let t = 0; t < e; t++) {
                                    let [o, l] = n((t + .5) / 2, (r + .5) / 2), a = (r * e + t) * 4;
                                    i.data[a] = 128 + 127 * o, i.data[a + 1] = 128 + 127 * l, i.data[a + 2] = 128, i.data[a + 3] = 255
                                }
                            return o.putImageData(i, 0, 0), r.toDataURL()
                        },
                        t = e => e >= 12 || e < 0 ? 0 : Math.pow(1 - e / 12, 2.2),
                        n = (n, r) => e(40, 40, (e, o) => {
                            let i = n > 0 ? 20 - e : e,
                                l = r > 0 ? 20 - o : o,
                                a = Math.hypot(i, l) || 1,
                                s = t(20 - a);
                            return [n * s * i / a, r * s * l / a]
                        });
                    return {
                        tl: n(1, 1),
                        tr: n(-1, 1),
                        bl: n(1, -1),
                        br: n(-1, -1),
                        top: e(1, 40, (e, n) => [0, t(n)]),
                        bottom: e(1, 40, (e, n) => [0, -t(20 - n)]),
                        left: e(40, 1, e => [t(e), 0]),
                        right: e(40, 1, e => [-t(20 - e), 0])
                    }
                },
                L = ["tl", "tr", "bl", "br", "top", "bottom", "left", "right"],
                S = null,
                F = e => {
                    let { of: t, id: n
                    } = e, [o, i] = (0, l.useState)(null), a = (0, l.useRef)(null);
                    return ((0, l.useEffect)(() => i(null != S ? S : S = E()), []), (0, l.useEffect)(() => {
                        let e = t.current;
                        if (!e || !o) return;
                        let n = () => {
                            var t;
                            let n = e.offsetWidth,
                                r = e.offsetHeight,
                                o = getComputedStyle(e).borderTopLeftRadius,
                                i = o.endsWith("%") ? Math.min(n, r) * parseFloat(o) / 100 : parseFloat(o),
                                l = Math.min(Number.isFinite(i) && i > 0 ? i : 20, n / 2, r / 2),
                                s = {
                                    tl: [0, 0, l, l],
                                    tr: [n - l, 0, l, l],
                                    bl: [0, r - l, l, l],
                                    br: [n - l, r - l, l, l],
                                    top: [l, 0, n - 2 * l, l],
                                    bottom: [l, r - l, n - 2 * l, l],
                                    left: [0, l, l, r - 2 * l],
                                    right: [n - l, l, l, r - 2 * l]
                                };
                            null === (t = a.current) || void 0 === t || t.querySelectorAll("feImage").forEach((e, t) => {
                                let [n, r, o, i] = s[L[t]];
                                e.setAttribute("x", "".concat(n)), e.setAttribute("y", "".concat(r)), e.setAttribute("width", "".concat(Math.max(0, o))), e.setAttribute("height", "".concat(Math.max(0, i)))
                            })
                        };
                        n();
                        let r = new ResizeObserver(n);
                        return r.observe(e), () => r.disconnect()
                    }, [t, o]), o) ? (0, r.jsx)("svg", {
                        ref: a,
                        className: "en-lens",
                        width: "0",
                        height: "0",
                        "aria-hidden": "true",
                        children: (0, r.jsxs)("filter", {
                            id: n,
                            x: "0",
                            y: "0",
                            width: "100%",
                            height: "100%",
                            colorInterpolationFilters: "sRGB",
                            children: [(0, r.jsx)("feGaussianBlur", { in: "SourceGraphic",
                                stdDeviation: "0.5",
                                result: "soft"
                            }), (0, r.jsx)("feFlood", {
                                floodColor: "rgb(128,128,128)",
                                result: "flat"
                            }), L.map(e => (0, r.jsx)("feImage", {
                                href: o[e],
                                preserveAspectRatio: "none",
                                result: e
                            }, e)), (0, r.jsxs)("feMerge", {
                                result: "map",
                                children: [(0, r.jsx)("feMergeNode", { in: "flat"
                                }), L.map(e => (0, r.jsx)("feMergeNode", { in: e
                                }, e))]
                            }), (0, r.jsx)("feDisplacementMap", { in: "soft",
                                in2: "map",
                                scale: 34,
                                xChannelSelector: "R",
                                yChannelSelector: "G"
                            })]
                        })
                    }) : null
                },
                R = 420,
                B = e => {
                    var t, n;
                    let {
                        title: i,
                        sections: u,
                        now: c,
                        past: h,
                        ended: w
                    } = e, [v, x, g] = M(c, w), [y, C] = (0, l.useState)(!1), [j, E] = (0, l.useState)(!1), L = (0, l.useRef)(0), [S, B] = (0, l.useState)(!1), T = (0, l.useRef)(null), A = (0, l.useRef)(null), W = (0, l.useRef)(null), N = (0, l.useRef)(null), P = (0, l.useRef)(null), _ = (0, l.useCallback)(e => {
                        var t;
                        let n = P.current,
                            r = null == e ? void 0 : null === (t = e.closest) || void 0 === t ? void 0 : t.call(e, "a"),
                            o = N.current;
                        if (!n || !r || !(null == o ? void 0 : o.contains(r))) return;
                        let i = "translateY(".concat(r.getBoundingClientRect().top - o.getBoundingClientRect().top, "px)");
                        n.hasAttribute("data-on") ? n.style.transform = i : (n.style.transition = "none", n.style.transform = i, n.style.height = "".concat(r.offsetHeight, "px"), n.offsetHeight, n.style.transition = "", n.setAttribute("data-on", ""))
                    }, []), H = (0, l.useCallback)(() => {
                        var e;
                        return null === (e = P.current) || void 0 === e ? void 0 : e.removeAttribute("data-on")
                    }, []), [I, q] = (0, l.useState)(null), [O, z] = (0, l.useState)(null), V = (0, l.useRef)({
                        timer: 0,
                        off: () => {}
                    });
                    (0, l.useEffect)(() => () => {
                        window.clearTimeout(V.current.timer), V.current.off()
                    }, []);
                    let D = (0, l.useCallback)(e => {
                            let t = V.current;
                            window.clearTimeout(t.timer), t.off(), z(e);
                            let n = performance.now(),
                                r = () => {
                                    window.clearTimeout(t.timer), t.off(), z(null)
                                },
                                o = () => {
                                    window.clearTimeout(t.timer), t.timer = window.setTimeout(r, Math.max(0, 380 - (performance.now() - n)))
                                };
                            window.addEventListener(m, o), t.off = () => window.removeEventListener(m, o), t.timer = window.setTimeout(r, 2400)
                        }, []),
                        Y = null != O ? O : v < 0 ? i : null !== (n = null === (t = u[v]) || void 0 === t ? void 0 : t.title) && void 0 !== n ? n : i,
                        Z = k(v),
                        [G, K] = (0, l.useState)(!1);
                    (0, l.useEffect)(() => {
                        let e = 0,
                            t = t => {
                                window.clearTimeout(e), t.detail ? e = window.setTimeout(() => K(!0), 380) : K(!1)
                            };
                        return window.addEventListener(p, t), () => {
                            window.clearTimeout(e), window.removeEventListener(p, t)
                        }
                    }, []);
                    let U = f(h && !w && !G, Y, g),
                        X = (0, l.useRef)(Y);
                    U && (X.current = Y);
                    let [$, J] = (0, l.useState)(U), [Q, ee] = (0, l.useState)(!0);
                    $ !== U && (J(U), ee(U)), (0, l.useEffect)(() => {
                        if (U || Q) return;
                        let e = window.setTimeout(() => ee(!0), 340);
                        return () => window.clearTimeout(e)
                    }, [U, Q]);
                    let et = U || Q ? Y : X.current,
                        [en, er] = (0, l.useState)(et);
                    en !== et && (er(et), U && B(!0)), (0, l.useEffect)(() => {
                        if (!U) return;
                        B(!0);
                        let e = window.setTimeout(() => B(!1), R + 80);
                        return () => window.clearTimeout(e)
                    }, [et, U]);
                    let [eo, ei] = (0, l.useState)(!1);
                    (0, l.useEffect)(() => {
                        var e;
                        let t = null === (e = navigator.userAgentData) || void 0 === e ? void 0 : e.brands;
                        ei(!window.matchMedia("(prefers-reduced-transparency: reduce)").matches && !!(null == t ? void 0 : t.some(e => "Chromium" === e.brand)))
                    }, []), (0, l.useLayoutEffect)(() => {
                        var e;
                        let t = () => {
                            var e;
                            let t = W.current,
                                n = N.current;
                            if (!t || !n) return;
                            let r = window.innerWidth,
                                o = r - 32,
                                i = t.offsetHeight,
                                l = (null === (e = A.current) || void 0 === e ? void 0 : e.offsetWidth) ? A.current.offsetWidth + 8 : 0,
                                a = Math.min(o, t.offsetWidth);
                            (a + l) % 2 && a < o && (a += 1);
                            let s = Math.min(o, Math.max(a, n.offsetWidth)),
                                d = !l && "left" !== document.documentElement.dataset.grow;
                            d && (s - a) % 2 && (s += s < o ? 1 : -1);
                            let u = Math.max(0, (r - (l + a)) / 2 + l + s - (r - 16)),
                                c = {
                                    w: a,
                                    h: i,
                                    wide: s,
                                    tall: i + n.offsetHeight,
                                    hang: d ? s - a : Math.max(0, s - a - 2 * Math.ceil(u))
                                };
                            q(e => e && e.w === c.w && e.h === c.h && e.wide === c.wide && e.tall === c.tall && e.hang === c.hang ? e : c)
                        };
                        return t(), null === (e = document.fonts) || void 0 === e || e.ready.then(t), window.addEventListener("resize", t), () => window.removeEventListener("resize", t)
                    }, [u, et]);
                    let el = (0, l.useRef)(null),
                        ea = (0, l.useCallback)(e => {
                            C(e), E(!0), window.clearTimeout(L.current), L.current = window.setTimeout(() => E(!1), 640)
                        }, []);
                    return ((0, l.useEffect)(() => {
                        if (!y) return;
                        let e = e => "Escape" === e.key && ea(!1),
                            t = e => {
                                var t;
                                return !(null === (t = T.current) || void 0 === t ? void 0 : t.contains(e.target)) && ea(!1)
                            };
                        return window.addEventListener("keydown", e), window.addEventListener("pointerdown", t), () => {
                            window.removeEventListener("keydown", e), window.removeEventListener("pointerdown", t)
                        }
                    }, [y, ea]), (0, l.useEffect)(() => () => window.clearTimeout(L.current), []), (0, l.useEffect)(() => {
                        var e, t, n, r, o, i;
                        let l = document.activeElement;
                        if (y) {
                            if (l !== el.current || !(null === (n = el.current) || void 0 === n ? void 0 : n.matches(":focus-visible"))) return;
                            let e = null !== (i = null === (r = N.current) || void 0 === r ? void 0 : r.querySelector("a[data-now]")) && void 0 !== i ? i : null === (o = N.current) || void 0 === o ? void 0 : o.querySelector("a");
                            null == e || e.focus({
                                preventScroll: !0
                            })
                        } else l !== el.current && (null === (e = T.current) || void 0 === e ? void 0 : e.contains(l)) && (null === (t = el.current) || void 0 === t || t.focus({
                            preventScroll: !0
                        }))
                    }, [y]), (0, l.useEffect)(() => {
                        (!h || w) && C(!1)
                    }, [h, w]), (0, l.useEffect)(() => {
                        y || H()
                    }, [y, H]), b(y, () => ea(!1)), u.length) ? (0, a.createPortal)((0, r.jsxs)("div", {
                        className: "en-float",
                        "data-on": U || void 0,
                        children: [eo && (0, r.jsx)(F, { of: T,
                            id: "en-lens"
                        }), eo && (0, r.jsx)(F, { of: A,
                            id: "en-lens-back"
                        }), (0, r.jsx)(o.default, {
                            ref: A,
                            href: "/",
                            className: "en-back en-glass",
                            "aria-label": "Back to index",
                            "data-lens": eo || void 0,
                            tabIndex: U ? 0 : -1,
                            children: (0, r.jsx)(s.ed, {})
                        }), (0, r.jsxs)("div", {
                            ref: T,
                            className: "en-island en-glass",
                            "data-open": y || void 0,
                            "data-sizing": j || void 0,
                            "data-moving": j || S || void 0,
                            "data-lens": eo || void 0,
                            style: I ? {
                                "--en-w": "".concat(y ? I.wide : I.w, "px"),
                                "--en-t": "".concat(y ? I.tall : I.h, "px"),
                                "--en-lay": "".concat(y ? I.wide - I.hang : I.w, "px"),
                                "--en-wide": "".concat(I.wide, "px")
                            } : void 0,
                            children: [(0, r.jsx)("div", {
                                className: "en-island-view",
                                "aria-hidden": !y,
                                children: (0, r.jsxs)("div", {
                                    ref: N,
                                    className: "en-island-rows",
                                    id: "en-island-list",
                                    children: [(0, r.jsx)("div", {
                                        ref: P,
                                        className: "en-island-mark",
                                        "aria-hidden": "true"
                                    }), (0, r.jsx)("ol", {
                                        onPointerOver: e => "mouse" === e.pointerType && _(e.target),
                                        onPointerLeave: H,
                                        onFocus: e => e.target.matches(":focus-visible") && _(e.target),
                                        onBlur: e => !e.currentTarget.matches(":hover") && H(),
                                        children: u.map((e, t) => (0, r.jsx)("li", {
                                            children: (0, r.jsx)("a", {
                                                href: "#".concat(e.id),
                                                tabIndex: y ? 0 : -1,
                                                "data-now": t === c || void 0,
                                                onClick: () => {
                                                    D(et), x(t), ea(!1)
                                                },
                                                children: e.title
                                            })
                                        }, e.id))
                                    })]
                                })
                            }), (0, r.jsx)("div", {
                                className: "en-island-foot",
                                children: (0, r.jsx)("button", {
                                    ref: el,
                                    type: "button",
                                    "aria-expanded": y,
                                    "aria-controls": "en-island-list",
                                    "aria-label": "Contents. ".concat(et),
                                    tabIndex: U ? 0 : -1,
                                    onClick: () => ea(e => !e),
                                    children: (0, r.jsxs)("span", {
                                        className: "en-island-line",
                                        children: [(0, r.jsxs)("svg", {
                                            viewBox: "0 0 16 16",
                                            width: "16",
                                            height: "16",
                                            "aria-hidden": "true",
                                            "data-en-meter": "",
                                            children: [(0, r.jsx)("circle", {
                                                cx: "8",
                                                cy: "8",
                                                r: "6"
                                            }), (0, r.jsx)("circle", {
                                                cx: "8",
                                                cy: "8",
                                                r: "6"
                                            })]
                                        }), (0, r.jsx)(d.k, {
                                            className: "en-roll",
                                            align: "start",
                                            direction: Z,
                                            duration: R,
                                            animated: U,
                                            children: et
                                        })]
                                    })
                                })
                            }), (0, r.jsxs)("span", {
                                ref: W,
                                className: "en-island-line en-sizer",
                                "aria-hidden": "true",
                                children: [(0, r.jsx)("svg", {
                                    width: "16",
                                    height: "16"
                                }), (0, r.jsx)("span", {
                                    children: et
                                })]
                            })]
                        })]
                    }), document.body) : null
                },
                T = e => {
                    let {
                        variant: t,
                        glass: n = !1,
                        point: o = "open"
                    } = e;
                    return "island" === t ? (0, r.jsx)(W, {
                        glass: n,
                        point: o
                    }) : null
                },
                A = () => {
                    (0, l.useEffect)(() => {
                        let e = e => {
                            var t, n, r, o;
                            if (e.defaultPrevented || 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            let i = null === (n = e.target) || void 0 === n ? void 0 : null === (t = n.closest) || void 0 === t ? void 0 : t.call(n, ":is(.en, .en-bar, .en-float) a[href^='#']"),
                                l = decodeURIComponent(null !== (o = null == i ? void 0 : null === (r = i.getAttribute("href")) || void 0 === r ? void 0 : r.slice(1)) && void 0 !== o ? o : "");
                            l && document.getElementById(l) && (e.preventDefault(), j(l))
                        };
                        return document.addEventListener("click", e), () => {
                            document.removeEventListener("click", e), null == C || C(!0)
                        }
                    }, [])
                },
                W = e => {
                    let {
                        glass: t,
                        point: n
                    } = e, {
                        title: o,
                        sections: i,
                        now: l,
                        past: a,
                        ended: s
                    } = u();
                    return A(), (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)("nav", {
                            className: "en",
                            "data-toc": "island",
                            "aria-label": "Contents",
                            children: (0, r.jsx)(h, {
                                fold: !0,
                                glass: t,
                                point: n
                            })
                        }), (0, r.jsx)(B, {
                            title: o,
                            sections: i,
                            now: l,
                            past: a,
                            ended: s
                        })]
                    })
                }
        },
        24888: function(e) {
            e.exports = {
                container: "styles_container__WTW9z",
                aside: "styles_aside__pflM_",
                backButton: "styles_backButton__1BJAv"
            }
        }
    },
    function(e) {
        e.O(0, [7918, 6018, 8525, 6329, 1744], function() {
            return e(e.s = 56644)
        }), _N_E = e.O()
    }
]);