(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1931], {
        35824: function(e, t, n) {
            Promise.resolve().then(n.bind(n, 86480))
        },
        46035: function(e, t, n) {
            "use strict";
            n.d(t, {
                default: function() {
                    return r.a
                }
            });
            var a = n(14639),
                r = n.n(a)
        },
        24380: function(e, t, n) {
            "use strict";
            n.d(t, {
                default: function() {
                    return r.a
                }
            });
            var a = n(67918),
                r = n.n(a)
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
            let a = n(34482);
            n(27618), n(81770);
            let r = a._(n(26593));

            function i(e, t) {
                let n = {
                    loading: e => {
                        let {
                            error: t,
                            isLoading: n,
                            pastDelay: a
                        } = e;
                        return null
                    }
                };
                return "function" == typeof e && (n.loader = e), (0, r.default)({ ...n,
                    ...t
                })
            }("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        41732: function(e, t, n) {
            "use strict";

            function a(e) {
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
                    return a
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
            let a = n(27618),
                r = n(81770),
                i = n(41732);

            function l(e) {
                var t;
                return {
                    default: null != (t = null == e ? void 0 : e.default) ? t : e
                }
            }
            let o = {
                    loader: () => Promise.resolve(l(() => null)),
                    loading: null,
                    ssr: !0
                },
                s = function(e) {
                    let t = { ...o,
                            ...e
                        },
                        n = (0, r.lazy)(() => t.loader().then(l)),
                        s = t.loading;

                    function d(e) {
                        let l = s ? (0, a.jsx)(s, {
                                isLoading: !0,
                                pastDelay: !0,
                                error: null
                            }) : null,
                            o = t.ssr ? (0, a.jsx)(n, { ...e
                            }) : (0, a.jsx)(i.BailoutToCSR, {
                                reason: "next/dynamic",
                                children: (0, a.jsx)(n, { ...e
                                })
                            });
                        return (0, a.jsx)(r.Suspense, {
                            fallback: l,
                            children: o
                        })
                    }
                    return d.displayName = "LoadableComponent", d
                }
        },
        86480: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Studio: function() {
                    return er
                }
            });
            var a = n(27618),
                r = n(46035),
                i = n(24380),
                l = n(81770),
                o = n(76018);
            let s = e => e.startsWith("http"),
                d = (0, r.default)(() => Promise.all([n.e(2227), n.e(1617), n.e(5772)]).then(n.bind(n, 91617)).then(e => e.Stageshow), {
                    loadableGenerated: {
                        webpack: () => [91617]
                    },
                    ssr: !1
                }),
                c = (0, r.default)(() => Promise.all([n.e(981), n.e(9397)]).then(n.bind(n, 69397)).then(e => e.DrawesomeDemo), {
                    loadableGenerated: {
                        webpack: () => [69397]
                    },
                    ssr: !1
                }),
                u = (0, r.default)(() => Promise.all([n.e(6684), n.e(6832), n.e(3533), n.e(9239), n.e(1211)]).then(n.bind(n, 79239)).then(e => e.LivelineHero), {
                    loadableGenerated: {
                        webpack: () => [79239]
                    },
                    ssr: !1
                }),
                h = (0, r.default)(() => n.e(3700).then(n.bind(n, 53700)).then(e => e.HeroDemo), {
                    loadableGenerated: {
                        webpack: () => [53700]
                    },
                    ssr: !1
                }),
                m = (0, r.default)(() => Promise.all([n.e(6832), n.e(3533), n.e(2029), n.e(2542)]).then(n.bind(n, 22029)).then(e => e.FeedbackToolDemo), {
                    loadableGenerated: {
                        webpack: () => [22029]
                    },
                    ssr: !1
                }),
                f = (0, r.default)(() => Promise.all([n.e(6832), n.e(3533), n.e(9672)]).then(n.bind(n, 3533)).then(e => e.MorphingIconInteractive), {
                    loadableGenerated: {
                        webpack: () => [3533]
                    },
                    ssr: !1
                }),
                v = () => {
                    Promise.all([n.e(2227), n.e(1617), n.e(5772)]).then(n.bind(n, 91617)), Promise.all([n.e(981), n.e(9397)]).then(n.bind(n, 69397)), Promise.all([n.e(6684), n.e(6832), n.e(3533), n.e(9239), n.e(1211)]).then(n.bind(n, 79239)), n.e(3700).then(n.bind(n, 53700)), Promise.all([n.e(6832), n.e(3533), n.e(2029), n.e(2542)]).then(n.bind(n, 22029)), Promise.all([n.e(6832), n.e(3533), n.e(9672)]).then(n.bind(n, 3533))
                },
                w = e => {
                    var t;
                    let {
                        tall: n,
                        children: r
                    } = e, i = (0, l.useRef)(null), o = (0, l.useRef)(null), [s, d] = (0, l.useState)(null);
                    return (0, l.useLayoutEffect)(() => {
                        let e = i.current,
                            t = o.current;
                        if (!e || !t) return;
                        let a = () => {
                                let a = e.clientWidth,
                                    r = e.clientHeight,
                                    i = null != n ? n : t.offsetHeight;
                                if (!a || i < 40) return;
                                let l = Math.min(a / 550, r / i);
                                d(e => e && .001 > Math.abs(e.k - l) ? e : {
                                    k: l,
                                    w: 550 * l,
                                    h: i * l
                                })
                            },
                            r = new ResizeObserver(a);
                        return r.observe(e), r.observe(t), a(), () => r.disconnect()
                    }, [n]), (0, a.jsx)("div", {
                        ref: i,
                        className: "st-fit",
                        style: {
                            visibility: s ? void 0 : "hidden"
                        },
                        children: (0, a.jsx)("div", {
                            style: {
                                width: null == s ? void 0 : s.w,
                                height: null == s ? void 0 : s.h
                            },
                            children: (0, a.jsx)("div", {
                                ref: o,
                                style: {
                                    width: 550,
                                    height: n,
                                    transform: "scale(".concat(null !== (t = null == s ? void 0 : s.k) && void 0 !== t ? t : 1, ")"),
                                    transformOrigin: "0 0"
                                },
                                children: r
                            })
                        })
                    })
                },
                p = ["menu", "cross", "plus", "minus", "equals", "asterisk", "arrow-right", "arrow-down", "arrow-left", "arrow-up", "chevron-right", "chevron-down", "chevron-left", "chevron-up", "play", "pause", "check", "download", "upload", "external", "more"],
                g = () => {
                    let e = (0, l.useRef)(null);
                    return (0, l.useEffect)(() => {
                        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                        let t = window.setInterval(() => {
                            var t, n;
                            return null === (n = e.current) || void 0 === n ? void 0 : null === (t = n.querySelector("button")) || void 0 === t ? void 0 : t.click()
                        }, 1400);
                        return () => window.clearInterval(t)
                    }, []), (0, a.jsx)("div", {
                        ref: e,
                        children: (0, a.jsx)(f, {
                            icons: [...p],
                            size: 112
                        })
                    })
                },
                x = e => {
                    let {
                        src: t,
                        poster: n
                    } = e;
                    return (0, a.jsx)("video", {
                        className: "st-recording",
                        src: t,
                        poster: n,
                        autoPlay: !0,
                        muted: !0,
                        loop: !0,
                        playsInline: !0
                    })
                },
                y = () => (0, a.jsx)(x, {
                    src: "/media/honkish/0.001.mp4",
                    poster: "/media/honkish/0.001.jpg"
                }),
                j = () => (0, a.jsx)(x, {
                    src: "/media/family-values/01.mp4",
                    poster: "/media/family-values/01.png"
                }),
                b = {
                    "/stageshow": () => (0, a.jsx)(w, {
                        children: (0, a.jsx)(d, {
                            demo: "home-hero",
                            bare: !0
                        })
                    }),
                    "/drawesome": () => (0, a.jsx)(w, {
                        children: (0, a.jsx)(c, {})
                    }),
                    "/liveline": () => (0, a.jsx)(w, {
                        children: (0, a.jsx)(u, {})
                    }),
                    "/agentation": () => (0, a.jsx)(w, {
                        tall: 352,
                        children: (0, a.jsx)(h, {})
                    }),
                    "/annotating": () => (0, a.jsx)(w, {
                        tall: 336,
                        children: (0, a.jsx)(m, {})
                    }),
                    "/morphing-icons-with-claude": () => (0, a.jsx)(g, {}),
                    "/honkish": y,
                    "/family-values": j,
                    "https://honk.me": y,
                    "https://family.co": j
                };
            var M = n(73157);
            let k = new Set,
                N = () => {
                    var e;
                    let t = navigator.connection;
                    return !!(null == t ? void 0 : t.saveData) || /2g/.test(null !== (e = null == t ? void 0 : t.effectiveType) && void 0 !== e ? e : "")
                },
                T = {
                    priority: "low"
                },
                L = async e => {
                    if (!(!e.startsWith("/") || e.startsWith("//") || k.has(e))) {
                        k.add(e);
                        try {
                            var t;
                            let n = await fetch(e, T);
                            if (!n.ok) return;
                            let a = await n.text(),
                                r = new Set(Array.from(document.querySelectorAll("link[href], script[src]"), e => {
                                    var t;
                                    return null !== (t = e.getAttribute("href")) && void 0 !== t ? t : e.getAttribute("src")
                                }));
                            (null !== (t = a.match(/\/_next\/static\/(?:css|chunks)\/[^"'\\\s<>]+\.(?:css|js)/g)) && void 0 !== t ? t : []).forEach(e => {
                                r.has(e) || (r.add(e), fetch(e, T).catch(() => {}))
                            })
                        } catch (e) {}
                    }
                },
                E = e => {
                    let t = e => {
                            var t, n;
                            return null == e ? void 0 : null === (n = e.closest) || void 0 === n ? void 0 : null === (t = n.call(e, "a[href^='/']")) || void 0 === t ? void 0 : t.getAttribute("href")
                        },
                        n = e => {
                            let n = t(e.target);
                            n && L(n)
                        };
                    e.addEventListener("pointerover", n, {
                        passive: !0
                    }), e.addEventListener("touchstart", n, {
                        passive: !0
                    }), e.addEventListener("focusin", n);
                    let a = 0,
                        r = window.setTimeout(() => {
                            if (N()) return;
                            let t = Array.from(e.querySelectorAll("a[href^='/']")).filter(e => {
                                    let t = e.getBoundingClientRect();
                                    return t.bottom > 0 && t.top < window.innerHeight
                                }),
                                n = () => {
                                    var e;
                                    let r = t.shift();
                                    r && (L(null !== (e = r.getAttribute("href")) && void 0 !== e ? e : ""), a = window.setTimeout(n, 350))
                                };
                            n()
                        }, 2500);
                    return () => {
                        window.clearTimeout(r), window.clearTimeout(a), e.removeEventListener("pointerover", n), e.removeEventListener("touchstart", n), e.removeEventListener("focusin", n)
                    }
                },
                S = "America/Los_Angeles",
                P = (e, t) => new Intl.DateTimeFormat("en-GB", {
                    timeZone: e,
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: t ? "2-digit" : void 0,
                    hourCycle: "h23"
                }),
                D = (e, t) => {
                    let n = {};
                    for (let a of P(t, !0).formatToParts(e)) "literal" !== a.type && (n[a.type] = Number(a.value));
                    return n
                },
                A = e => String(e).padStart(2, "0"),
                F = {
                    zone: S,
                    lat: 34.0522,
                    lon: -118.2437
                },
                I = () => {
                    let e = new Date().getFullYear(),
                        t = new Date(e, 0, 1).getTimezoneOffset(),
                        n = new Date(e, 6, 1).getTimezoneOffset();
                    return {
                        lat: t < n ? -34 : 34,
                        lon: -Math.max(t, n) / 4
                    }
                },
                O = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : F,
                        {
                            year: n,
                            month: a,
                            day: r
                        } = D(e, t.zone),
                        i = Date.UTC(n, a - 1, r),
                        l = 2 * Math.PI / 365 * (Math.round((i - Date.UTC(n, 0, 1)) / 864e5) + 1 - 1),
                        o = .006918 - .399912 * Math.cos(l) + .070257 * Math.sin(l) - .006758 * Math.cos(2 * l) + 907e-6 * Math.sin(2 * l) - .002697 * Math.cos(3 * l) + .00148 * Math.sin(3 * l),
                        s = t.lat * Math.PI / 180,
                        d = i + (720 - 4 * t.lon - 229.18 * (75e-6 + .001868 * Math.cos(l) - .032077 * Math.sin(l) - .014615 * Math.cos(2 * l) - .040849 * Math.sin(2 * l))) * 6e4,
                        c = Math.cos(90.833 * Math.PI / 180) / (Math.cos(s) * Math.cos(o)) - Math.tan(s) * Math.tan(o);
                    if (c <= -1) return {
                        rise: d - 432e5,
                        set: d + 432e5,
                        always: "up"
                    };
                    if (c >= 1) return {
                        rise: d,
                        set: d,
                        always: "down"
                    };
                    let u = 180 * Math.acos(c) / Math.PI;
                    return {
                        rise: d - 24e4 * u,
                        set: d + 24e4 * u,
                        always: null
                    }
                },
                _ = e => {
                    let t = Math.max(0, Math.round(e / 6e4));
                    return t < 60 ? "".concat(t, "m") : "".concat(Math.floor(t / 60), "h ").concat(A(t % 60), "m")
                },
                C = (e, t) => new Intl.DateTimeFormat("en-US", {
                    timeZone: t,
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: !0
                }).format(e).replace(/\s/g, " "),
                B = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Date,
                        a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : F,
                        r = D(n, S),
                        i = "".concat(A(r.hour), ":").concat(A(r.minute)),
                        l = 60 * r.hour + r.minute;
                    if ("time" === e) return {
                        clock: "".concat(i, ":").concat(A(r.second)),
                        note: "",
                        part: 0,
                        lit: !0,
                        minute: l,
                        rise: 0,
                        set: 0
                    };
                    if ("day" === e) return {
                        clock: i,
                        note: "",
                        part: l / 1440,
                        lit: !0,
                        minute: l,
                        rise: 0,
                        set: 0
                    };
                    if ("behind" === e) {
                        let e = D(n, t),
                            a = (Date.UTC(e.year, e.month - 1, e.day, e.hour, e.minute) - Date.UTC(r.year, r.month - 1, r.day, r.hour, r.minute)) / 36e5,
                            o = Math.abs(a),
                            s = "".concat(Number.isInteger(o) ? o : o.toFixed(1).replace(/\.0$/, ""), " ").concat(1 === o ? "hour" : "hours");
                        return {
                            clock: i,
                            note: 0 === a ? "the same as you" : a > 0 ? "".concat(s, " behind you") : "".concat(s, " ahead of you"),
                            part: 0,
                            lit: !0,
                            minute: l,
                            rise: 0,
                            set: 0
                        }
                    }
                    let o = D(n, t),
                        s = C(n, t),
                        d = O(n, a),
                        c = n.getTime(),
                        u = e => {
                            let n = D(new Date(e), t);
                            return 60 * n.hour + n.minute
                        },
                        h = {
                            minute: 60 * o.hour + o.minute,
                            note: "",
                            rise: d.always ? "up" === d.always ? 0 : 720 : u(d.rise),
                            set: d.always ? "up" === d.always ? 1440 : 720 : u(d.set)
                        };
                    if (d.always) return { ...h,
                        clock: "".concat(s, ", ").concat("up" === d.always ? "light" : "dark", " all day"),
                        part: h.minute / 1440,
                        lit: "up" === d.always
                    };
                    if (c >= d.rise && c < d.set) return { ...h,
                        clock: "".concat(s, ", light for ").concat(_(d.set - c)),
                        part: (c - d.rise) / (d.set - d.rise),
                        lit: !0
                    };
                    let m = c < d.rise ? O(new Date(c - 864e5), a).set : d.set,
                        f = c < d.rise ? d.rise : O(new Date(c + 864e5), a).rise;
                    return { ...h,
                        clock: "".concat(s, ", dark for ").concat(_(f - c)),
                        part: R((c - m) / Math.max(1, f - m)),
                        lit: !1
                    }
                },
                R = e => Math.min(1, Math.max(0, e)),
                H = (e, t, n, a) => e ? {
                    "data-scrub": "",
                    onPointerMove: r => {
                        if ("mouse" !== r.pointerType && 0 === r.buttons) return;
                        let i = r.currentTarget.getBoundingClientRect();
                        e(Math.max(0, Math.min(1425, 15 * Math.round(((r.clientX - i.left) / i.width * t - n) / (a - n) * 1440 / 15))))
                    },
                    onPointerLeave: () => e(null),
                    onPointerUp: t => {
                        "mouse" !== t.pointerType && e(null)
                    },
                    onPointerCancel: () => e(null)
                } : {},
                z = e => {
                    var t, n, r, i, l;
                    let {
                        draw: o,
                        now: s,
                        onScrub: d
                    } = e, c = null === (t = null == s ? void 0 : s.lit) || void 0 === t || t, u = null !== (n = null == s ? void 0 : s.minute) && void 0 !== n ? n : 720, h = null !== (r = null == s ? void 0 : s.rise) && void 0 !== r ? r : 360, m = null !== (i = null == s ? void 0 : s.set) && void 0 !== i ? i : 1080, f = e => e >= h && e < m, v = Array.from({
                        length: 24
                    }, (e, t) => t), w = Math.min(23, Math.floor(u / 60)), p = (e, t) => (0, a.jsx)("circle", {
                        cx: e.toFixed(2),
                        cy: t.toFixed(2),
                        r: c ? 2.25 : 1.875,
                        "data-ring": c ? void 0 : ""
                    });
                    if ("ticks" === o) {
                        let e = e => {
                            let t = 60 * e + 30;
                            return f(t) ? 3 + Math.round(6 * Math.sin(Math.PI * (t - h) / (m - h))) : 2
                        };
                        return (0, a.jsx)("svg", {
                            className: "st-draw",
                            "data-draw": "ticks",
                            viewBox: "0 0 47 13",
                            width: "47",
                            height: "13",
                            "aria-hidden": "true",
                            ...H(d, 47, -.5, 47.5),
                            children: v.map(t => (0, a.jsx)("path", {
                                className: t === w ? "st-ink" : f(60 * t + 30) ? "st-mid" : "st-faint",
                                d: "M".concat(.5 + 2 * t, " 11V").concat(t === w ? 1 : 11 - e(t)),
                                pathLength: 1,
                                "data-rise": "",
                                style: {
                                    "--i": t === w ? 27 : t
                                }
                            }, t))
                        })
                    }
                    if ("line" === o) {
                        let e = e => 2 + 36 * e / 1440,
                            t = t => Math.round(e(t)) + .5;
                        return (0, a.jsxs)("svg", {
                            className: "st-draw",
                            "data-draw": "line",
                            viewBox: "0 0 40 13",
                            width: "40",
                            height: "13",
                            "aria-hidden": "true",
                            ...H(d, 40, 2, 38),
                            children: [(0, a.jsx)("path", {
                                className: "st-faint st-dotted",
                                d: "M2 6.5H38"
                            }), m > h && (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsx)("path", {
                                    className: "st-mid st-solid",
                                    d: "M".concat(t(h), " 6.5H").concat(t(m)),
                                    pathLength: 1,
                                    "data-rise": "",
                                    style: {
                                        "--i": 6
                                    }
                                }), (0, a.jsx)("path", {
                                    className: "st-mid st-serif",
                                    d: "M".concat(t(h), " 4V9M").concat(t(m), " 4V9")
                                })]
                            }), p(e(u), 6.5)]
                        })
                    }
                    if ("wave" === o) {
                        let e = (h + m) / 2,
                            t = t => Math.cos(2 * Math.PI * (t - e) / 1440),
                            n = e => 1 + 34 * e / 1440,
                            r = e => 6 - 4.5 * e,
                            i = (e, a) => {
                                let i = Math.max(1, Math.ceil((a - e) / 20));
                                return Array.from({
                                    length: i + 1
                                }, (t, n) => e + (a - e) * n / i).map((e, a) => "".concat(a ? "L" : "M").concat(n(e).toFixed(2), " ").concat(r(t(e)).toFixed(2))).join("")
                            },
                            l = m > h && m - h < 1440,
                            o = Math.round(r(Math.cos(Math.PI * (m - h) / 1440)) - .5) + .5;
                        return (0, a.jsxs)("svg", {
                            className: "st-draw",
                            "data-draw": "wave",
                            viewBox: "0 0 36 13",
                            width: "36",
                            height: "13",
                            "aria-hidden": "true",
                            ...H(d, 36, 1, 35),
                            children: [l && (0, a.jsx)("path", {
                                className: "st-faint st-level",
                                d: "M0 ".concat(o, "H36")
                            }), (0, a.jsx)("path", {
                                className: "st-faint",
                                d: i(0, 1440),
                                pathLength: 1,
                                "data-rise": "",
                                style: {
                                    "--i": 0
                                }
                            }), m > h && (0, a.jsx)("path", {
                                className: "st-mid",
                                d: i(h, m),
                                pathLength: 1,
                                "data-rise": "",
                                style: {
                                    "--i": 14
                                }
                            }), p(n(u), r(t(u)))]
                        })
                    }
                    let g = Math.PI * (null !== (l = null == s ? void 0 : s.part) && void 0 !== l ? l : .5),
                        x = 13 - 10.5 * Math.cos(g),
                        y = 10.5 - 7.5 * Math.sin(g);
                    return (0, a.jsxs)("svg", {
                        className: "st-sun",
                        viewBox: "0 0 26 13",
                        width: "26",
                        height: "13",
                        "aria-hidden": "true",
                        "data-lit": c || void 0,
                        children: [(0, a.jsx)("path", {
                            d: "M0 10.5H26"
                        }), (0, a.jsx)("path", {
                            d: "M2.5 10.5A10.5 7.5 0 0 1 23.5 10.5"
                        }), (0, a.jsx)("path", {
                            d: "M2.5 10.5A10.5 7.5 0 0 1 23.5 10.5"
                        }), (0, a.jsxs)("g", {
                            children: [(0, a.jsx)("circle", {
                                cx: x.toFixed(2),
                                cy: y.toFixed(2),
                                r: "1.625"
                            }), (0, a.jsx)("circle", {
                                cx: x.toFixed(2),
                                cy: y.toFixed(2),
                                r: "2.25"
                            })]
                        }, c ? "day" : "night")]
                    })
                },
                G = e => {
                    var t, r;
                    let {
                        kind: i = "time",
                        draw: s = "arc"
                    } = e, [d, c] = (0, l.useState)(null), [u, h] = (0, l.useState)(!1), m = (0, l.useRef)(0), f = (0, l.useRef)(() => {}), [v, w] = (0, l.useState)(!1);
                    return (0, l.useEffect)(() => {
                        var e;
                        let t;
                        if ("undefined" == typeof Intl) return;
                        let a = (e = void 0, null),
                            r = void 0,
                            [l, o] = (null != r ? r : "").split(":").map(Number);
                        if (r && Number.isFinite(l)) {
                            let e = D(new Date, "light" === i ? null != a ? a : void 0 : S);
                            m.current = (60 * l + (o || 0) - (60 * e.hour + e.minute)) * 6e4
                        }
                        let s = 0,
                            d = !1,
                            u = !1,
                            v = () => {
                                window.clearTimeout(s);
                                let e = B(i, null != a ? a : void 0, new Date(Date.now() + m.current), t);
                                c(t => t && t.clock === e.clock && t.note === e.note && t.part === e.part ? t : e), s = window.setTimeout(v, 1e3 - Date.now() % 1e3 + 5)
                            },
                            w = 0,
                            p = () => {
                                d || (u = !0, v(), w = window.setTimeout(() => h(!0), 50))
                            };
                        if ("light" === i) {
                            let e = null != a ? a : new Intl.DateTimeFormat().resolvedOptions().timeZone;
                            n.e(5952).then(n.t.bind(n, 5952, 19)).then(t => t.default[e]).catch(() => void 0).then(e => {
                                t = e ? {
                                    zone: null != a ? a : void 0,
                                    lat: e[0],
                                    lon: e[1]
                                } : { ...I(),
                                    zone: null != a ? a : void 0
                                }, p()
                            })
                        } else p();
                        let g = e => {
                                if (null === e) m.current = 0;
                                else {
                                    let t = D(new Date(Date.now() + m.current), "light" === i ? null != a ? a : void 0 : S);
                                    m.current += (e - (60 * t.hour + t.minute)) * 6e4
                                }
                                u && v()
                            },
                            x = e => g(e.detail);
                        return f.current = g, () => {
                            d = !0, window.removeEventListener("st-clock", x), window.clearTimeout(s), window.clearTimeout(w)
                        }
                    }, [i, !1]), (0, a.jsxs)("p", {
                        className: "st-time",
                        "data-kind": i,
                        "data-on": d ? "" : void 0,
                        "aria-hidden": !d,
                        children: ["day" === i && (0, a.jsxs)("svg", {
                            className: "st-ring",
                            viewBox: "0 0 16 16",
                            width: "14",
                            height: "14",
                            "aria-hidden": "true",
                            children: [(0, a.jsx)("circle", {
                                cx: "8",
                                cy: "8",
                                r: "6"
                            }), (0, a.jsx)("circle", {
                                cx: "8",
                                cy: "8",
                                r: "6",
                                style: {
                                    strokeDashoffset: "".concat(37.7 * (1 - (null !== (t = null == d ? void 0 : d.part) && void 0 !== t ? t : 0)), "px")
                                }
                            })]
                        }), "light" !== i && (0, a.jsx)(a.Fragment, {
                            children: "Los Angeles, "
                        }), (0, a.jsx)(o.k, {
                            className: "st-clock",
                            align: "end",
                            duration: v ? 220 : 420,
                            animated: u,
                            children: null !== (r = null == d ? void 0 : d.clock) && void 0 !== r ? r : ""
                        }), "behind" === i && (null == d ? void 0 : d.note) && (0, a.jsxs)("span", {
                            className: "st-far",
                            children: [", ", d.note]
                        }), "light" === i && (0, a.jsx)(z, {
                            draw: s,
                            now: d,
                            onScrub: e => {
                                w(null !== e), f.current(e)
                            }
                        })]
                    })
                },
                $ = ["bar", "dim", "reverse", "link", "mark"],
                U = e => e.charAt(0).toLowerCase() + e.slice(1).replace(/\.$/, ""),
                W = {
                    "/morphing-icons-with-claude": "any icon into any other",
                    "/honkish": "the playful details behind Honk",
                    "/family-values": "the three principles behind Family"
                },
                q = "downloads-seen",
                J = () => {
                    try {
                        return JSON.parse(localStorage.getItem(q) || "{}")
                    } catch (e) {
                        return {}
                    }
                },
                X = (e, t) => {
                    try {
                        localStorage.setItem(q, JSON.stringify({ ...J(),
                            [e]: t
                        }))
                    } catch (e) {}
                },
                Z = e => e.toLocaleString("en-GB"),
                V = e => e >= 1e6 ? "".concat((e / 1e6).toFixed(1).replace(/\.0$/, ""), "M") : e >= 1e3 ? "".concat((e / 1e3).toFixed(e < 1e4 ? 1 : 0).replace(/\.0$/, ""), "K") : String(e),
                K = e => {
                    let {
                        id: t,
                        total: n,
                        rate: r,
                        asOf: i,
                        now: s,
                        short: d = !1,
                        paired: c = !1
                    } = e, u = e => Math.floor(n + r * Math.max(0, (e - i) / 1e3)), h = 3 * r >= 1, [m, f] = (0, l.useState)(() => u(s) - (h ? Math.round(4 * r) : 0)), [v, w] = (0, l.useState)(!1), p = (0, l.useRef)(null);
                    return (0, l.useEffect)(() => {
                        var e;
                        if (d) return;
                        let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                        null !== (e = p.current) && void 0 !== e || (p.current = {
                            n: J()[t]
                        });
                        let a = p.current.n,
                            i = u(Math.max(s, Date.now())),
                            l = n ? 0 : h ? Math.round(4 * r) : void 0 === a ? 1 : 0,
                            o = Math.max(null != a ? a : 0, i - l);
                        if (f(o), X(t, o), n) return;
                        let c = 0,
                            m = () => {
                                let e = h ? 2200 + 1600 * Math.random() : 1800 + 3200 * Math.random();
                                c = window.setTimeout(() => {
                                    let n = u(Date.now());
                                    n > o && (o = Math.max(Math.min(n, o + (h ? Math.max(1, Math.round(e / 1e3 * r * (.2 > Math.random() ? 1.5 + Math.random() : .3 + .9 * Math.random()))) : 1)), h ? n - Math.round(8 * r) : n - 1), w(!0), f(o), X(t, o)), m()
                                }, e)
                            },
                            v = () => {
                                window.clearTimeout(c), document.hidden || m()
                            };
                        return v(), document.addEventListener("visibilitychange", v), () => {
                            window.clearTimeout(c), document.removeEventListener("visibilitychange", v)
                        }
                    }, [t, n, r, i, d]), (0, a.jsxs)("span", {
                        className: c ? "st-tally" : "st-when st-tally",
                        "data-live": d ? void 0 : "",
                        role: "img",
                        "aria-label": "About ".concat(V(m), " downloads"),
                        title: "".concat(Z(n), " counted by ").concat(new Date(i).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                            timeZone: "UTC"
                        }), ". The figure shown adds an estimate of those since."),
                        children: [(0, a.jsx)("svg", {
                            viewBox: "0 0 10 10",
                            "aria-hidden": !0,
                            children: (0, a.jsx)("path", {
                                d: "M5 1.25v7M2.25 5.75 5 8.5l2.75-2.75"
                            })
                        }), !d && (0, a.jsx)(o.k, {
                            className: "st-tally-whole",
                            align: "end",
                            duration: 420,
                            animated: v,
                            children: Z(m)
                        }), (0, a.jsx)("span", {
                            className: "st-tally-brief",
                            children: V(m)
                        })]
                    })
                },
                Y = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                Q = (e, t) => "off" !== t && e.date ? "year" === t ? String(e.year) : e.date.replace(/^\d+ (\w{3})\w*,? (\d{4})$/, "$1 $2") : void 0,
                ee = e => {
                    var t;
                    return {
                        href: e.href,
                        name: e.name,
                        note: null !== (t = W[e.href]) && void 0 !== t ? t : U(e.note)
                    }
                },
                et = e => !!(e.thing || b[e.href]),
                en = [{
                    href: "https://spacex.com",
                    name: "SpaceX",
                    note: "Head of Design for X and SpaceXSI",
                    when: "2026 – Present"
                }, {
                    href: "https://base.org",
                    name: "Base",
                    note: "Head of Design",
                    when: "2025 – 2026"
                }, {
                    href: "https://aave.com",
                    name: "Aave Labs",
                    note: "Chief Product Officer",
                    when: "2023 – 2025"
                }, {
                    href: "https://lfe.org",
                    name: "Los Feliz Engineering",
                    note: "Founder",
                    tag: "(Acquired)",
                    when: "2020 – 2023",
                    made: [{
                        href: "https://family.co",
                        name: "Family",
                        note: "a self-custody crypto wallet"
                    }, {
                        href: "https://honk.me",
                        name: "Honk",
                        note: "a real-time messaging app"
                    }]
                }],
                ea = [{
                    href: "https://x.com/benjitaylor",
                    name: "X",
                    note: "@benjitaylor",
                    handle: !0
                }, {
                    href: "https://instagram.com/benjitaylor",
                    name: "Instagram",
                    note: "@benjitaylor",
                    handle: !0
                }, {
                    href: "mailto:benji@benji.org",
                    name: "Email",
                    note: "benji@benji.org",
                    handle: !0
                }],
                er = e => {
                    var t, n, r, o;
                    let {
                        projects: d,
                        essays: c,
                        things: u,
                        pieces: h = [],
                        touch: m = "plain",
                        beside: f = "time",
                        draw: w = "arc",
                        shelf: p = !1,
                        downloads: g,
                        now: x = 0,
                        short: y = !1,
                        bare: j = [],
                        dated: k = "off",
                        softDated: N = "off",
                        rule: T = !1,
                        man: L = "auto",
                        visit: S = "auto",
                        ink: P = "shipped"
                    } = e, D = (0, l.useRef)(null), A = (0, l.useRef)(null), [F, I] = (0, l.useState)(null), [O, _] = (0, l.useState)(!1), [C, B] = (0, l.useState)(!1);
                    (0, l.useEffect)(() => D.current ? E(D.current) : void 0, []), (0, l.useEffect)(() => {
                        let e = D.current;
                        if ("peek" !== m || !e) return;
                        let t = window.matchMedia("(hover: hover) and (min-width: 1280px)"),
                            n = () => B(t.matches);
                        n();
                        let a = window.setTimeout(() => t.matches && v(), 600);
                        t.addEventListener("change", n);
                        let r = 0,
                            i = 0,
                            l = 0,
                            o = !1,
                            s = e => {
                                var t;
                                return null == e ? void 0 : null === (t = e.closest) || void 0 === t ? void 0 : t.call(e, "li a")
                            },
                            d = function(e) {
                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                                window.clearTimeout(r), window.clearTimeout(l), r = window.setTimeout(() => {
                                    if (o = !!e, !e) return _(!1);
                                    _(!0), I(t => (null == t ? void 0 : t.href) === e ? t : {
                                        href: e,
                                        was: null == t ? void 0 : t.href
                                    }), window.clearTimeout(i), i = window.setTimeout(() => I(e => e && {
                                        href: e.href
                                    }), 140)
                                }, t)
                            },
                            c = e => {
                                let t = s(e.target);
                                t && d(t.hasAttribute("data-shows") ? t.getAttribute("href") : null, o ? 60 : 0)
                            },
                            u = () => window.clearTimeout(l),
                            h = () => {
                                l = window.setTimeout(() => d(null), 400)
                            },
                            f = e => {
                                let t = s(e.target);
                                (null == t ? void 0 : t.matches(":focus-visible")) && d(t.hasAttribute("data-shows") ? t.getAttribute("href") : null)
                            };
                        return e.addEventListener("mouseover", c), e.addEventListener("mouseenter", u), e.addEventListener("mouseleave", h), e.addEventListener("focusin", f), () => {
                            window.clearTimeout(r), window.clearTimeout(i), window.clearTimeout(l), window.clearTimeout(a), t.removeEventListener("change", n), e.removeEventListener("mouseover", c), e.removeEventListener("mouseenter", u), e.removeEventListener("mouseleave", h), e.removeEventListener("focusin", f)
                        }
                    }, [m]), (0, l.useEffect)(() => {
                        let e = D.current,
                            t = A.current;
                        if ("glide" !== m || !e || !t) return;
                        let n = !1,
                            a = a => {
                                let r = a.getBoundingClientRect(),
                                    i = e.getBoundingClientRect(),
                                    l = "translate(".concat(r.left - i.left, "px, ").concat(r.top - i.top, "px)");
                                n ? (t.style.transform = l, t.style.width = "".concat(r.width, "px"), t.style.height = "".concat(r.height, "px")) : (t.style.transition = "opacity 160ms ease", t.style.transform = l, t.style.width = "".concat(r.width, "px"), t.style.height = "".concat(r.height, "px"), t.offsetWidth, t.style.transition = ""), t.style.opacity = "1", n = !0
                            },
                            r = () => {
                                t.style.opacity = "0", n = !1
                            },
                            i = e => {
                                var t;
                                return null == e ? void 0 : null === (t = e.closest) || void 0 === t ? void 0 : t.call(e, "li a")
                            },
                            l = e => {
                                let t = i(e.target);
                                t && a(t)
                            },
                            o = e => {
                                i(e.relatedTarget) || r()
                            },
                            s = e => {
                                let t = i(e.target);
                                (null == t ? void 0 : t.matches(":focus-visible")) && a(t)
                            },
                            d = e => {
                                i(e.relatedTarget) || r()
                            };
                        return e.addEventListener("mouseover", l), e.addEventListener("mouseout", o), e.addEventListener("focusin", s), e.addEventListener("focusout", d), () => {
                            e.removeEventListener("mouseover", l), e.removeEventListener("mouseout", o), e.removeEventListener("focusin", s), e.removeEventListener("focusout", d)
                        }
                    }, [m]);
                    let R = [{
                            label: "Work",
                            rows: en
                        }, {
                            label: "Software",
                            rows: d.map(e => ({ ...ee(e),
                                count: null == g ? void 0 : g[e.href],
                                when: Q(e, N)
                            }))
                        }, {
                            label: "Writing",
                            rows: c.map(e => ({ ...ee(e),
                                when: Q(e, k)
                            }))
                        }, {
                            label: "Elsewhere",
                            rows: ea
                        }].filter(e => e.rows.length > 0),
                        H = R.flatMap(e => e.rows.flatMap(e => {
                            var t;
                            return [e, ...null !== (t = e.made) && void 0 !== t ? t : []]
                        })),
                        z = null === (n = R.find(e => "Software" === e.label)) || void 0 === n ? void 0 : null === (t = n.rows[0]) || void 0 === t ? void 0 : t.href,
                        U = /^(\d+) (\w+),? (\d{4})$/.exec(null !== (o = null === (r = d[0]) || void 0 === r ? void 0 : r.date) && void 0 !== o ? o : ""),
                        W = U ? Y.indexOf(U[2].slice(0, 3)) + 1 : 0,
                        q = U && W ? "".concat(U[3], "-").concat(String(W).padStart(2, "0"), "-").concat(U[1].padStart(2, "0")) : "",
                        J = function(e) {
                            arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                            return (0, a.jsxs)("li", {
                                "data-latest": e.href === z ? q : void 0,
                                children: [(0, a.jsxs)("div", {
                                    className: "st-line",
                                    children: [(0, a.jsxs)(i.default, {
                                        href: e.href,
                                        target: s(e.href) ? "_blank" : void 0,
                                        rel: s(e.href) ? "noopener noreferrer" : void 0,
                                        "data-shows": et(e) ? "" : void 0,
                                        "data-shown": O && (null == F ? void 0 : F.href) === e.href || void 0,
                                        children: [(0, a.jsx)("span", {
                                            className: "st-name",
                                            children: e.name
                                        }), (0, a.jsx)("span", {
                                            className: "st-comma",
                                            children: ", "
                                        }), (0, a.jsxs)("span", {
                                            className: "st-note",
                                            "data-handle": e.handle || void 0,
                                            children: [e.note, e.tag && (0, a.jsxs)("em", {
                                                className: "st-tag",
                                                children: [" ", e.tag]
                                            })]
                                        })]
                                    }), e.when && e.count ? (0, a.jsxs)("span", {
                                        className: "st-when st-ends",
                                        children: [(0, a.jsx)(K, {
                                            id: e.href,
                                            ...e.count,
                                            now: x,
                                            short: y,
                                            paired: !0
                                        }), (0, a.jsx)("i", {
                                            className: "st-dot",
                                            "aria-hidden": !0
                                        }), (0, a.jsxs)("span", {
                                            className: "st-date",
                                            children: [(0, a.jsx)("span", {
                                                children: e.when
                                            }), t.map(e => (0, a.jsx)("span", {
                                                "aria-hidden": !0,
                                                children: e.when
                                            }, e.href))]
                                        })]
                                    }) : (0, a.jsxs)(a.Fragment, {
                                        children: [e.when && (0, a.jsx)("span", {
                                            className: "st-when",
                                            children: e.when
                                        }), e.count && (0, a.jsx)(K, {
                                            id: e.href,
                                            ...e.count,
                                            now: x,
                                            short: y
                                        })]
                                    })]
                                }), e.made && (0, a.jsx)("ul", {
                                    className: "st-made",
                                    children: e.made.map(J)
                                })]
                            }, e.href)
                        };
                    return (0, a.jsxs)("div", {
                        className: "calm-home st",
                        "data-touch": m,
                        "data-blunt": $.includes(m) || void 0,
                        children: [(0, a.jsxs)("header", {
                            className: "st-head",
                            "data-in": !0,
                            style: {
                                "--i": 0
                            },
                            children: [T && (0, a.jsx)("span", {
                                className: "st-rule",
                                "aria-hidden": !0
                            }), (0, a.jsx)("h1", {
                                children: "Benji Taylor"
                            }), "man" === f ? (0, a.jsx)(M.Man, {
                                act: "sleep" === L ? "auto" : L,
                                visit: S,
                                ink: P
                            }) : (0, a.jsx)(G, {
                                kind: f,
                                draw: w
                            })]
                        }), (0, a.jsxs)("div", {
                            ref: D,
                            className: "st-work",
                            children: ["glide" === m && (0, a.jsx)("div", {
                                ref: A,
                                className: "st-mark",
                                "aria-hidden": !0
                            }), "peek" === m && C && (0, a.jsx)("div", {
                                className: "st-peek",
                                "data-on": O || void 0,
                                children: (0, a.jsx)("div", {
                                    className: "st-stage",
                                    children: F && [F.was, F.href].map(e => {
                                        let t = e && H.find(t => t.href === e);
                                        return t ? (0, a.jsx)("div", {
                                            className: "st-show",
                                            "data-leaving": t.href === F.was || void 0,
                                            children: b[t.href]()
                                        }, t.href) : null
                                    })
                                })
                            }), R.map((e, t) => {
                                let {
                                    label: n,
                                    rows: r
                                } = e;
                                return (0, a.jsxs)("section", {
                                    "data-group": n,
                                    "data-bare": j.includes(n.toLowerCase()) ? "" : void 0,
                                    "data-in": !0,
                                    style: {
                                        "--i": 3 + 2 * t
                                    },
                                    children: [(0, a.jsx)("h2", {
                                        children: n
                                    }), (0, a.jsx)("ul", {
                                        children: r.map(J)
                                    })]
                                }, n)
                            })]
                        })]
                    })
                }
        }
    },
    function(e) {
        e.O(0, [7918, 6018, 3157, 8525, 6329, 1744], function() {
            return e(e.s = 35824)
        }), _N_E = e.O()
    }
]);