(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9239], {
        79239: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, {
                LivelineBasic: function() {
                    return h
                },
                LivelineBitcoin: function() {
                    return x
                },
                LivelineCandlestick: function() {
                    return S
                },
                LivelineColours: function() {
                    return j
                },
                LivelineCpu: function() {
                    return p
                },
                LivelineDark: function() {
                    return y
                },
                LivelineDashboard: function() {
                    return f
                },
                LivelineEmpty: function() {
                    return P
                },
                LivelineGappyTest: function() {
                    return F
                },
                LivelineHeartRate: function() {
                    return g
                },
                LivelineHero: function() {
                    return c
                },
                LivelineLoading: function() {
                    return D
                },
                LivelineMinimal: function() {
                    return E
                },
                LivelineMomentum: function() {
                    return v
                },
                LivelineMultiSeries: function() {
                    return I
                },
                LivelineOrderbook: function() {
                    return w
                },
                LivelinePaused: function() {
                    return T
                },
                LivelineSpikyTest: function() {
                    return C
                },
                LivelineStressTest: function() {
                    return L
                }
            });
            var i = a(27618),
                l = a(81770),
                n = a(47706),
                r = a(3533),
                o = a(30675),
                s = a.n(o);

            function d(e) {
                let t = (0, l.useRef)(null),
                    [a, r] = (0, l.useState)(!0),
                    [o, s] = (0, l.useState)(0);
                return (0, l.useEffect)(() => {
                    var e;
                    let a = null === (e = t.current) || void 0 === e ? void 0 : e.parentElement;
                    if (!a) return;
                    let i = new IntersectionObserver(e => {
                        let [t] = e;
                        t.isIntersecting || s(a.clientHeight), r(t.isIntersecting)
                    }, {
                        rootMargin: "320px 0px"
                    });
                    return i.observe(a), () => i.disconnect()
                }, []), (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)("span", {
                        ref: t,
                        hidden: !0
                    }), (0, i.jsx)("div", {
                        style: {
                            display: a ? "contents" : "none"
                        },
                        children: (0, i.jsx)(n.S, { ...e
                        })
                    }), !a && (0, i.jsx)("div", {
                        style: {
                            height: o
                        },
                        "aria-hidden": !0
                    })]
                })
            }

            function u(e) {
                var t, a, i;
                let {
                    start: l,
                    damping: n = .96,
                    volatility: r = .02,
                    spikeProbability: o = .005,
                    spikeMagnitude: s = .1,
                    min: d = -1 / 0,
                    max: u = 1 / 0
                } = e, m = null !== (t = e.historyDuration) && void 0 !== t ? t : 30, c = null !== (a = e.historyPoints) && void 0 !== a ? a : 300, h = null !== (i = e.trimAfter) && void 0 !== i ? i : 1.5 * m, g = l, v = 0, f = [], p = Date.now() / 1e3 - m, x = m / c;
                for (let e = 0; e < c; e++) {
                    let t = p + e * x,
                        a = Math.random() < o ? (Math.random() - .5) * s * l : 0;
                    g += (v = v * n + (Math.random() - .5) * r) * l + a, g = Math.max(d, Math.min(u, g)), f.push({
                        time: t,
                        value: g
                    })
                }
                return {
                    history: f.slice(),
                    value: g,
                    tick: function() {
                        let e = Date.now() / 1e3;
                        g += (v = v * n + (Math.random() - .5) * r) * l + (Math.random() < o ? (Math.random() - .5) * s * l : 0), g = Math.max(d, Math.min(u, g)), f.push({
                            time: e,
                            value: g
                        });
                        let t = e - h;
                        for (; f.length > 0 && f[0].time < t;) f.shift();
                        return {
                            history: f.slice(),
                            value: g
                        }
                    }
                }
            }

            function m(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 250,
                    a = (0, l.useRef)(null),
                    [i, n] = (0, l.useState)({
                        data: [],
                        value: e.start
                    });
                return (0, l.useEffect)(() => {
                    let i = u(e);
                    a.current = i, n({
                        data: i.history,
                        value: i.value
                    });
                    let l = setInterval(() => {
                        let {
                            history: e,
                            value: t
                        } = i.tick();
                        n({
                            data: e,
                            value: t
                        })
                    }, t);
                    return () => clearInterval(l)
                }, []), i
            }

            function c() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 142.5,
                    volatility: .04,
                    damping: .85,
                    spikeProbability: .05,
                    spikeMagnitude: .2,
                    min: 100,
                    max: 999
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 300
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#f97316",
                        exaggerate: !0,
                        momentum: !0,
                        degen: !0,
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function h() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 50,
                    volatility: .01,
                    damping: .95
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 200
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#3b82f6",
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function g() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 72,
                    volatility: .003,
                    damping: .98,
                    min: 55,
                    max: 100
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 200
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#ef4444",
                        lineWidth: 2.5,
                        exaggerate: !0,
                        grid: !1,
                        momentum: !1,
                        badgeVariant: "minimal",
                        formatValue: e => "".concat(e.toFixed(0), " bpm"),
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function v() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 95,
                    volatility: .014,
                    damping: .94,
                    spikeProbability: .008,
                    spikeMagnitude: .08
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 220
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#22c55e",
                        momentum: !0,
                        exaggerate: !0,
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function f() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 2847.3,
                    volatility: .005,
                    damping: .96
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 240
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#3b82f6",
                        showValue: !0,
                        valueMomentumColor: !0,
                        badge: !1,
                        formatValue: e => "$".concat(e.toFixed(2)),
                        padding: {
                            left: 0
                        },
                        style: {
                            height: "calc(100% - 36px)"
                        }
                    })
                })
            }

            function p() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 38,
                    volatility: .012,
                    damping: .94,
                    spikeProbability: .015,
                    spikeMagnitude: .4,
                    min: 2,
                    max: 100,
                    historyDuration: 300,
                    historyPoints: 600
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 260
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#f59e0b",
                        momentum: !1,
                        windows: [{
                            label: "1m",
                            secs: 60
                        }, {
                            label: "5m",
                            secs: 300
                        }],
                        windowStyle: "rounded",
                        formatValue: e => "".concat(e.toFixed(0), "%"),
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function x() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 67250,
                    volatility: .003,
                    damping: .95,
                    spikeProbability: .008,
                    spikeMagnitude: .06,
                    historyDuration: 600,
                    historyPoints: 1200
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 260
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#8b5cf6",
                        referenceLine: {
                            value: 67500,
                            label: "Above $67,500"
                        },
                        windows: [{
                            label: "1m",
                            secs: 60
                        }, {
                            label: "5m",
                            secs: 300
                        }, {
                            label: "10m",
                            secs: 600
                        }],
                        windowStyle: "rounded",
                        formatValue: e => "$".concat(e.toLocaleString("en-US", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                        })),
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function y() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 67,
                    volatility: .012,
                    damping: .95
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 220,
                        paddingBottom: 16,
                        background: "#111",
                        borderRadius: "var(--frame-radius, 8px)",
                        overflow: "hidden"
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "dark",
                        color: "#60a5fa",
                        momentum: !0,
                        padding: {
                            left: 0
                        }
                    })
                })
            }
            let b = [{
                    name: "Pink",
                    hex: "#ec4899"
                }, {
                    name: "Amber",
                    hex: "#f59e0b"
                }, {
                    name: "Green",
                    hex: "#10b981"
                }, {
                    name: "Blue",
                    hex: "#0ea5e9"
                }, {
                    name: "Indigo",
                    hex: "#6366f1"
                }],
                M = e => [1, 3, 5].map(t => parseInt(e.slice(t, t + 2), 16));

            function j() {
                let [e, t] = (0, l.useState)(0), [a, n] = (0, l.useState)(b[0].hex), r = (0, l.useRef)(M(b[0].hex));
                (0, l.useEffect)(() => {
                    let t = M(b[e].hex);
                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                        r.current = t, n(b[e].hex);
                        return
                    }
                    let a = 0,
                        i = performance.now(),
                        l = e => {
                            let o = Math.min(32, e - i);
                            i = e;
                            let s = 1 - Math.exp(-o / 70);
                            r.current = r.current.map((e, a) => e + (t[a] - e) * s);
                            let d = r.current.every((e, a) => .6 > Math.abs(e - t[a]));
                            d && (r.current = t), n("rgb(".concat(r.current.map(e => Math.round(e)).join(", "), ")")), d || (a = requestAnimationFrame(l))
                        };
                    return a = requestAnimationFrame(l), () => cancelAnimationFrame(a)
                }, [e]);
                let {
                    data: o,
                    value: u
                } = m({
                    start: 67,
                    volatility: .012,
                    damping: .95,
                    min: 20
                });
                return (0, i.jsxs)("div", {
                    children: [(0, i.jsx)("div", {
                        style: {
                            height: 220
                        },
                        children: (0, i.jsx)(d, {
                            data: o,
                            value: u,
                            theme: "light",
                            color: a,
                            momentum: !1,
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsxs)("div", {
                        className: s().colours,
                        children: [(0, i.jsx)("span", {
                            children: "Same component, different colour."
                        }), (0, i.jsx)("span", {
                            "aria-hidden": "true",
                            style: {
                                opacity: .3
                            },
                            children: "|"
                        }), (0, i.jsx)("span", {
                            role: "radiogroup",
                            "aria-label": "Colour",
                            className: s().swatches,
                            children: b.map((a, l) => (0, i.jsx)("button", {
                                type: "button",
                                role: "radio",
                                "aria-checked": l === e,
                                "aria-label": a.name,
                                style: {
                                    "--swatch": a.hex
                                },
                                onClick: () => t(l)
                            }, a.hex))
                        })]
                    })]
                })
            }

            function k(e) {
                let t = [],
                    a = [];
                for (let i = 0; i < 8; i++) {
                    let l = (i + 1) * 5,
                        n = 12 * Math.random() + .5,
                        r = .08 > Math.random() ? 40 * Math.random() + 20 : 0;
                    t.push([e - l, n + r]);
                    let o = 12 * Math.random() + .5,
                        s = .08 > Math.random() ? 40 * Math.random() + 20 : 0;
                    a.push([e + l, o + s])
                }
                return {
                    bids: t,
                    asks: a
                }
            }

            function w() {
                let [e, t] = (0, l.useState)({
                    data: [],
                    value: 67250,
                    orderbook: {
                        bids: [],
                        asks: []
                    }
                });
                return (0, l.useEffect)(() => {
                    let e = u({
                        start: 67250,
                        volatility: .004,
                        damping: .94,
                        spikeProbability: .012,
                        spikeMagnitude: .08
                    });
                    t({
                        data: e.history,
                        value: e.value,
                        orderbook: k(e.value)
                    });
                    let a = setInterval(() => {
                        let {
                            history: a,
                            value: i
                        } = e.tick();
                        t({
                            data: a,
                            value: i,
                            orderbook: k(i)
                        })
                    }, 250);
                    return () => clearInterval(a)
                }, []), (0, i.jsx)("div", {
                    style: {
                        height: 260
                    },
                    children: (0, i.jsx)(d, {
                        data: e.data,
                        value: e.value,
                        theme: "light",
                        color: "#8b5cf6",
                        orderbook: e.orderbook,
                        momentum: !0,
                        padding: {
                            left: 0
                        },
                        formatValue: e => "$".concat(e.toLocaleString("en-US", {
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                        }))
                    })
                })
            }

            function S() {
                let [e, t] = (0, l.useState)(!1), [a, n] = (0, l.useState)({
                    points: [],
                    candles: [],
                    value: 185
                });
                return (0, l.useEffect)(() => {
                    let e = function(e, t) {
                        let a = e,
                            i = 0,
                            l = [],
                            n = [],
                            r = Date.now() / 1e3,
                            o = r - 300;
                        for (; o < r;) {
                            i = .75 * i + (Math.random() - .5) * .02;
                            let t = (Math.random() - .5) * e * .01;
                            .1 > Math.random() && (i += (Math.random() - .5) * .05), a += i * e + t, l.push({
                                time: o,
                                value: a
                            }), o += .5
                        }

                        function s() {
                            if (n.length = 0, 0 === l.length) return;
                            let e = Math.floor(l[0].time / t) * t,
                                a = l[0].value,
                                i = a,
                                r = a,
                                o = a;
                            for (let s of l) {
                                let l = Math.floor(s.time / t) * t;
                                l !== e && (n.push({
                                    time: e,
                                    open: a,
                                    high: i,
                                    low: r,
                                    close: o
                                }), e = l, i = a = s.value, r = a, o = a), o = s.value, s.value > i && (i = s.value), s.value < r && (r = s.value)
                            }
                            n.push({
                                time: e,
                                open: a,
                                high: i,
                                low: r,
                                close: o
                            })
                        }
                        s();
                        let d = n.slice(0, -1),
                            u = n[n.length - 1];
                        return {
                            points: l.slice(),
                            candles: d,
                            liveCandle: u ? { ...u
                            } : void 0,
                            value: a,
                            tick: function() {
                                let t = Date.now() / 1e3;
                                i = .75 * i + (Math.random() - .5) * .02, .1 > Math.random() && (i += (Math.random() - .5) * .05), a += i * e + (Math.random() - .5) * e * .01, l.push({
                                    time: t,
                                    value: a
                                });
                                let r = t - 450;
                                for (; l.length > 0 && l[0].time < r;) l.shift();
                                s();
                                let o = n.slice(0, -1),
                                    d = n[n.length - 1];
                                return {
                                    points: l.slice(),
                                    candles: o,
                                    liveCandle: d ? { ...d
                                    } : void 0,
                                    value: a
                                }
                            }
                        }
                    }(185, 5);
                    n({
                        points: e.points,
                        candles: e.candles,
                        liveCandle: e.liveCandle,
                        value: e.value
                    });
                    let t = setInterval(() => {
                        let t = e.tick();
                        n({
                            points: t.points,
                            candles: t.candles,
                            liveCandle: t.liveCandle,
                            value: t.value
                        })
                    }, 100);
                    return () => clearInterval(t)
                }, []), (0, i.jsx)("div", {
                    style: {
                        height: 280
                    },
                    children: (0, i.jsx)(d, {
                        mode: "candle",
                        lineMode: e,
                        data: a.points,
                        value: a.value,
                        candles: a.candles,
                        liveCandle: a.liveCandle,
                        candleWidth: 6,
                        window: 180,
                        theme: "light",
                        color: "#22c55e",
                        momentum: e,
                        onModeChange: e => t("line" === e),
                        formatValue: e => "$".concat(e.toFixed(2).padStart(6, " ")),
                        padding: {
                            left: 0
                        },
                        style: {
                            height: "calc(100% - 34px)"
                        }
                    })
                })
            }

            function L() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 50,
                    volatility: .04,
                    damping: .85,
                    spikeProbability: .03,
                    spikeMagnitude: .2
                }, 100), {
                    data: a,
                    value: l
                } = m({
                    start: 72,
                    volatility: .002,
                    damping: .995,
                    min: 60,
                    max: 85
                }, 150), {
                    data: n,
                    value: r
                } = m({
                    start: 1e3,
                    volatility: .05,
                    damping: .8,
                    spikeProbability: .05,
                    spikeMagnitude: .3
                }, 80);
                return (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "0 0 0.5rem"
                        },
                        children: "Wild swings, fast updates (100ms)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: e,
                            value: t,
                            theme: "light",
                            color: "#e11d48",
                            exaggerate: !0,
                            momentum: !0,
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "2.5rem 0 0.5rem"
                        },
                        children: "Near-flat, ultra-low volatility, exaggerate (150ms)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: a,
                            value: l,
                            theme: "light",
                            color: "#0ea5e9",
                            exaggerate: !0,
                            grid: !1,
                            badgeVariant: "minimal",
                            formatValue: e => "".concat(e.toFixed(1), " bpm"),
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "2.5rem 0 0.5rem"
                        },
                        children: "Chaotic, huge spikes (80ms)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: n,
                            value: r,
                            theme: "light",
                            color: "#7c3aed",
                            exaggerate: !0,
                            momentum: !0,
                            degen: !0,
                            padding: {
                                left: 0
                            }
                        })
                    })]
                })
            }

            function C() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 100,
                    volatility: .08,
                    damping: .6,
                    spikeProbability: .12,
                    spikeMagnitude: .5,
                    min: 10,
                    max: 500
                }, 60), {
                    data: a,
                    value: l
                } = m({
                    start: 50,
                    volatility: .001,
                    damping: .999,
                    spikeProbability: .04,
                    spikeMagnitude: .8,
                    min: 5,
                    max: 200
                }, 120), {
                    data: n,
                    value: r
                } = m({
                    start: 200,
                    volatility: .12,
                    damping: .3,
                    spikeProbability: .02,
                    spikeMagnitude: .3,
                    min: 50,
                    max: 600
                }, 50);
                return (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "0 0 0.5rem"
                        },
                        children: "Frequent sharp reversals (60ms updates)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: e,
                            value: t,
                            theme: "light",
                            color: "#dc2626",
                            exaggerate: !0,
                            momentum: !0,
                            fill: !0,
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "2.5rem 0 0.5rem"
                        },
                        children: "Near-flat with massive isolated spikes (120ms)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: a,
                            value: l,
                            theme: "light",
                            color: "#059669",
                            exaggerate: !0,
                            grid: !1,
                            badgeVariant: "minimal",
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsx)("p", {
                        style: {
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            margin: "2.5rem 0 0.5rem"
                        },
                        children: "Rapid zigzag oscillation (50ms)"
                    }), (0, i.jsx)("div", {
                        style: {
                            height: 200
                        },
                        children: (0, i.jsx)(d, {
                            data: n,
                            value: r,
                            theme: "light",
                            color: "#7c3aed",
                            exaggerate: !0,
                            momentum: !0,
                            degen: !0,
                            padding: {
                                left: 0
                            }
                        })
                    })]
                })
            }

            function F() {
                let {
                    data: e,
                    value: t
                } = function(e) {
                    let t = (0, l.useRef)(null),
                        [a, i] = (0, l.useState)({
                            data: [],
                            value: e
                        });
                    return (0, l.useEffect)(() => {
                        let a;
                        let l = function(e) {
                            let t = e,
                                a = 0,
                                i = [],
                                l = Date.now() / 1e3,
                                n = l - 30;
                            for (; n < l;) {
                                let r = .3 > Math.random() ? .05 + .1 * Math.random() : .8 + 2.5 * Math.random();
                                a = .7 * a + (Math.random() - .5) * .06, r > 1.5 ? t += (Math.random() - .5) * e * .15 : t += a * e, t = Math.max(.3 * e, Math.min(3 * e, t)), (n += r) < l && i.push({
                                    time: n,
                                    value: t
                                })
                            }
                            let r = 0;
                            return {
                                history: i.slice(),
                                value: t,
                                tick: function() {
                                    let l = Date.now() / 1e3;
                                    r > 0 ? (r--, t += (a = .7 * a + (Math.random() - .5) * .04) * e) : .15 > Math.random() ? (r = Math.floor(8 * Math.random()) + 3, t += (Math.random() - .5) * e * .2, a = (Math.random() - .5) * .08) : (a *= .95, t += a * e * .1), t = Math.max(.3 * e, Math.min(3 * e, t)), i.push({
                                        time: l,
                                        value: t
                                    });
                                    let n = l - 45;
                                    for (; i.length > 0 && i[0].time < n;) i.shift();
                                    return {
                                        history: i.slice(),
                                        value: t
                                    }
                                }
                            }
                        }(e);
                        t.current = l, i({
                            data: l.history,
                            value: l.value
                        });
                        let n = () => {
                            let e = l.tick();
                            i({
                                data: e.history,
                                value: e.value
                            }), a = setTimeout(n, .3 > Math.random() ? 40 + 80 * Math.random() : 400 + 800 * Math.random())
                        };
                        return a = setTimeout(n, 100), () => clearTimeout(a)
                    }, [e]), a
                }(80);
                return (0, i.jsx)("div", {
                    style: {
                        height: 220
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#0891b2",
                        exaggerate: !0,
                        momentum: !0,
                        fill: !0,
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function D() {
                let [e, t] = (0, l.useState)(!0), {
                    data: a,
                    value: n
                } = m({
                    start: 84,
                    volatility: .008,
                    damping: .96
                });
                return (0, l.useEffect)(() => {
                    let e = () => {
                            t(!0);
                            let a = setTimeout(() => {
                                t(!1);
                                let a = setTimeout(e, 6e3);
                                return () => clearTimeout(a)
                            }, 3e3);
                            return () => clearTimeout(a)
                        },
                        a = setTimeout(() => t(!1), 3e3),
                        i = setTimeout(e, 9e3);
                    return () => {
                        clearTimeout(a), clearTimeout(i)
                    }
                }, []), (0, i.jsx)("div", {
                    style: {
                        height: 200
                    },
                    children: (0, i.jsx)(d, {
                        data: e ? [] : a,
                        value: e ? 0 : n,
                        loading: e,
                        theme: "light",
                        color: "#3b82f6",
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function P() {
                return (0, i.jsx)("div", {
                    style: {
                        height: 200
                    },
                    children: (0, i.jsx)(d, {
                        data: [],
                        value: 0,
                        theme: "light",
                        color: "#3b82f6",
                        emptyText: "Waiting for connection",
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function T() {
                let [e, t] = (0, l.useState)(!1), {
                    data: a,
                    value: n
                } = m({
                    start: 125,
                    volatility: .012,
                    damping: .95,
                    spikeProbability: .01,
                    spikeMagnitude: .06
                });
                return (0, i.jsxs)("div", {
                    children: [(0, i.jsx)("div", {
                        style: {
                            height: 220
                        },
                        children: (0, i.jsx)(d, {
                            data: a,
                            value: n,
                            paused: e,
                            theme: "light",
                            color: "#22c55e",
                            momentum: !0,
                            padding: {
                                left: 0
                            }
                        })
                    }), (0, i.jsxs)("button", {
                        onClick: () => t(e => !e),
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 6,
                            margin: "3.5rem auto 0",
                            padding: 0,
                            color: "rgba(0,0,0,0.40)",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-inter)"
                        },
                        children: ["Click to pause and resume the chart.", (0, i.jsx)("span", {
                            style: {
                                opacity: .3
                            },
                            children: "|"
                        }), (0, i.jsx)(r.MorphingIcon, {
                            icon: e ? "play" : "pause",
                            size: 14
                        })]
                    })]
                })
            }

            function I() {
                let e = [{
                        id: "yes",
                        label: "Yes",
                        color: "#3b82f6",
                        start: 52
                    }, {
                        id: "no",
                        label: "No",
                        color: "#ef4444",
                        start: 34
                    }, {
                        id: "maybe",
                        label: "Maybe",
                        color: "#f59e0b",
                        start: 14
                    }],
                    [t, a] = (0, l.useState)(e.map(e => ({
                        id: e.id,
                        data: [],
                        value: e.start,
                        color: e.color,
                        label: e.label
                    })));
                return (0, l.useEffect)(() => {
                    let t = e.map(e => e.start),
                        i = e.map(() => 0),
                        l = e.map(() => []);

                    function n() {
                        let e = t.reduce((e, t) => e + t, 0);
                        for (let a = 0; a < t.length; a++) t[a] = t[a] / e * 100
                    }
                    let r = Date.now() / 1e3 - 30;
                    for (let a = 0; a < 300; a++) {
                        let o = r + .1 * a;
                        for (let a = 0; a < e.length; a++) i[a] = .88 * i[a] + (Math.random() - .5) * .025, t[a] += i[a] * e[a].start, t[a] = Math.max(2, t[a]);
                        n();
                        for (let a = 0; a < e.length; a++) l[a].push({
                            time: o,
                            value: t[a]
                        })
                    }
                    a(e.map((e, a) => ({
                        id: e.id,
                        data: l[a].slice(),
                        value: t[a],
                        color: e.color,
                        label: e.label
                    })));
                    let o = setInterval(() => {
                        let r = Date.now() / 1e3;
                        for (let a = 0; a < e.length; a++) i[a] = .88 * i[a] + (Math.random() - .5) * .025, t[a] += i[a] * e[a].start, t[a] = Math.max(2, t[a]);
                        n();
                        for (let a = 0; a < e.length; a++) l[a].push({
                            time: r,
                            value: t[a]
                        });
                        let o = r - 45;
                        for (let e of l)
                            for (; e.length > 0 && e[0].time < o;) e.shift();
                        a(e.map((e, a) => ({
                            id: e.id,
                            data: l[a].slice(),
                            value: t[a],
                            color: e.color,
                            label: e.label
                        })))
                    }, 250);
                    return () => clearInterval(o)
                }, []), (0, i.jsx)("div", {
                    style: {
                        height: 260
                    },
                    children: (0, i.jsx)(d, {
                        data: [],
                        value: 0,
                        series: t,
                        theme: "light",
                        color: "#3b82f6",
                        formatValue: e => "".concat(e.toFixed(0), "%"),
                        padding: {
                            left: 0
                        }
                    })
                })
            }

            function E() {
                let {
                    data: e,
                    value: t
                } = m({
                    start: 25,
                    volatility: .008,
                    damping: .97
                });
                return (0, i.jsx)("div", {
                    style: {
                        height: 180
                    },
                    children: (0, i.jsx)(d, {
                        data: e,
                        value: t,
                        theme: "light",
                        color: "#999",
                        grid: !1,
                        badge: !1,
                        fill: !1,
                        momentum: !1,
                        pulse: !1,
                        lineWidth: 1.5,
                        padding: {
                            left: 0
                        }
                    })
                })
            }
        },
        30675: function(e) {
            e.exports = {
                colours: "styles_colours__QTNan",
                swatches: "styles_swatches__BKwdQ"
            }
        }
    }
]);