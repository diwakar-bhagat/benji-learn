(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3533], {
        3533: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                MorphingButton: function() {
                    return k
                },
                MorphingButtonDemo: function() {
                    return C
                },
                MorphingButtonInteractive: function() {
                    return N
                },
                MorphingIcon: function() {
                    return _
                },
                MorphingIconBuilder: function() {
                    return q
                },
                MorphingIconDemo: function() {
                    return I
                },
                MorphingIconInteractive: function() {
                    return E
                },
                MorphingIconPanel: function() {
                    return S
                },
                MorphingIconTiles: function() {
                    return z
                },
                TransactionButton: function() {
                    return R
                },
                TransactionButtonDemo: function() {
                    return B
                },
                isMorphableIcon: function() {
                    return v
                },
                morphableIconNames: function() {
                    return w
                }
            });
            var i = n(27618),
                r = n(81770),
                a = n(93739),
                o = n(59245),
                s = n(45750),
                l = n(77918),
                c = n(15454),
                u = n.n(c);
            let y = [.32, .72, 0, 1],
                x = e => 7 === e.x1 && 7 === e.y1 && 7 === e.x2 && 7 === e.y2,
                d = (e, t) => {
                    if (0 === t) return e;
                    let n = t * Math.PI / 180,
                        i = Math.cos(n),
                        r = Math.sin(n),
                        a = (e, t) => ({
                            x: 7 + (e - 7) * i - (t - 7) * r,
                            y: 7 + (e - 7) * r + (t - 7) * i
                        });
                    return e.map(e => {
                        let t = a(e.x1, e.y1),
                            n = a(e.x2, e.y2);
                        return {
                            x1: t.x,
                            y1: t.y,
                            x2: n.x,
                            y2: n.y
                        }
                    })
                },
                h = e => +e.toFixed(3),
                p = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return e.map((n, i) => {
                        let r = {
                                x: n.x1,
                                y: n.y1
                            },
                            a = {
                                x: n.x2,
                                y: n.y2
                            },
                            o = (e, t) => .01 > Math.abs(e.x - t.x) && .01 > Math.abs(e.y - t.y),
                            s = (n, r) => {
                                let a = t ? e.find((e, t) => t !== i && (o({
                                    x: e.x1,
                                    y: e.y1
                                }, n) || o({
                                    x: e.x2,
                                    y: e.y2
                                }, n))) : void 0;
                                if (!a) return [n, n, n];
                                let s = o({
                                        x: a.x1,
                                        y: a.y1
                                    }, n) ? {
                                        x: a.x2,
                                        y: a.y2
                                    } : {
                                        x: a.x1,
                                        y: a.y1
                                    },
                                    l = e => {
                                        let t = Math.hypot(e.x - n.x, e.y - n.y) || 1;
                                        return {
                                            x: (e.x - n.x) / t,
                                            y: (e.y - n.y) / t
                                        }
                                    },
                                    c = l(r),
                                    u = l(s),
                                    y = Math.acos(Math.max(-1, Math.min(1, c.x * u.x + c.y * u.y))) / 2,
                                    x = Math.hypot(c.x + u.x, c.y + u.y) || 1,
                                    d = {
                                        x: (c.x + u.x) / x,
                                        y: (c.y + u.y) / x
                                    },
                                    h = t / Math.sin(y) - t;
                                return [{
                                    x: n.x + d.x * h,
                                    y: n.y + d.y * h
                                }, {
                                    x: n.x + c.x * h / Math.cos(y),
                                    y: n.y + c.y * h / Math.cos(y)
                                }, {
                                    x: n.x + c.x * t / Math.tan(y),
                                    y: n.y + c.y * t / Math.tan(y)
                                }]
                            },
                            [l, c, u] = s(r, a),
                            [y, x, d] = s(a, r),
                            p = e => "".concat(h(e.x), " ").concat(h(e.y));
                        return "M".concat(p(l), " Q").concat(p(c), " ").concat(p(u), " L").concat(p(d), " Q").concat(p(x), " ").concat(p(y))
                    })
                },
                g = [{
                    x1: 3,
                    y1: 7,
                    x2: 11,
                    y2: 7
                }, {
                    x1: 7,
                    y1: 3,
                    x2: 11,
                    y2: 7
                }, {
                    x1: 7,
                    y1: 11,
                    x2: 11,
                    y2: 7
                }],
                m = [{
                    x1: 7,
                    y1: 7,
                    x2: 7,
                    y2: 7
                }, {
                    x1: 5,
                    y1: 3,
                    x2: 9,
                    y2: 7
                }, {
                    x1: 5,
                    y1: 11,
                    x2: 9,
                    y2: 7
                }],
                f = [{
                    x1: 7,
                    y1: 3,
                    x2: 7,
                    y2: 11
                }, {
                    x1: 3,
                    y1: 7,
                    x2: 11,
                    y2: 7
                }, {
                    x1: 7,
                    y1: 7,
                    x2: 7,
                    y2: 7
                }],
                b = {
                    "arrow-right": {
                        group: "arrow",
                        lines: g,
                        rotation: 0
                    },
                    "arrow-down": {
                        group: "arrow",
                        lines: g,
                        rotation: 90
                    },
                    "arrow-left": {
                        group: "arrow",
                        lines: g,
                        rotation: 180
                    },
                    "arrow-up": {
                        group: "arrow",
                        lines: g,
                        rotation: 270
                    },
                    "chevron-right": {
                        group: "chevron",
                        lines: m,
                        rotation: 0
                    },
                    "chevron-down": {
                        group: "chevron",
                        lines: m,
                        rotation: 90
                    },
                    "chevron-left": {
                        group: "chevron",
                        lines: m,
                        rotation: 180
                    },
                    "chevron-up": {
                        group: "chevron",
                        lines: m,
                        rotation: 270
                    },
                    plus: {
                        group: "plus-cross",
                        lines: f,
                        rotation: 0
                    },
                    cross: {
                        group: "plus-cross",
                        lines: f,
                        rotation: 45
                    },
                    check: {
                        group: "check",
                        lines: [{
                            x1: 2.5,
                            y1: 7,
                            x2: 5.5,
                            y2: 10.5
                        }, {
                            x1: 5.5,
                            y1: 10.5,
                            x2: 11.5,
                            y2: 4
                        }, {
                            x1: 7,
                            y1: 7,
                            x2: 7,
                            y2: 7
                        }],
                        rotation: 0
                    },
                    minus: {
                        group: "minus",
                        lines: [{
                            x1: 7,
                            y1: 7,
                            x2: 7,
                            y2: 7
                        }, {
                            x1: 3,
                            y1: 7,
                            x2: 11,
                            y2: 7
                        }, {
                            x1: 7,
                            y1: 7,
                            x2: 7,
                            y2: 7
                        }],
                        rotation: 0
                    },
                    play: {
                        group: "play",
                        lines: [{
                            x1: 4,
                            y1: 2.4,
                            x2: 4,
                            y2: 11.6
                        }, {
                            x1: 4,
                            y1: 11.6,
                            x2: 11.8,
                            y2: 7
                        }, {
                            x1: 4,
                            y1: 2.4,
                            x2: 11.8,
                            y2: 7
                        }],
                        rotation: 0,
                        round: .8
                    },
                    pause: {
                        group: "pause",
                        lines: [{
                            x1: 4.5,
                            y1: 3.5,
                            x2: 4.5,
                            y2: 10.5
                        }, {
                            x1: 7,
                            y1: 7,
                            x2: 7,
                            y2: 7
                        }, {
                            x1: 9.5,
                            y1: 3.5,
                            x2: 9.5,
                            y2: 10.5
                        }],
                        rotation: 0
                    },
                    menu: {
                        group: "menu",
                        lines: [{
                            x1: 2.5,
                            y1: 4,
                            x2: 11.5,
                            y2: 4
                        }, {
                            x1: 2.5,
                            y1: 7,
                            x2: 11.5,
                            y2: 7
                        }, {
                            x1: 2.5,
                            y1: 10,
                            x2: 11.5,
                            y2: 10
                        }],
                        rotation: 0
                    },
                    download: {
                        group: "download",
                        lines: [{
                            x1: 3.5,
                            y1: 11,
                            x2: 10.5,
                            y2: 11
                        }, {
                            x1: 10,
                            y1: 6,
                            x2: 7,
                            y2: 9
                        }, {
                            x1: 4,
                            y1: 6,
                            x2: 7,
                            y2: 9
                        }],
                        rotation: 0
                    },
                    upload: {
                        group: "upload",
                        lines: [{
                            x1: 3.5,
                            y1: 11,
                            x2: 10.5,
                            y2: 11
                        }, {
                            x1: 4,
                            y1: 8,
                            x2: 7,
                            y2: 5
                        }, {
                            x1: 10,
                            y1: 8,
                            x2: 7,
                            y2: 5
                        }],
                        rotation: 0
                    },
                    external: {
                        group: "external",
                        lines: [{
                            x1: 4,
                            y1: 10,
                            x2: 10,
                            y2: 4
                        }, {
                            x1: 5.5,
                            y1: 4,
                            x2: 10,
                            y2: 4
                        }, {
                            x1: 10,
                            y1: 4,
                            x2: 10,
                            y2: 8.5
                        }],
                        rotation: 0
                    },
                    more: {
                        group: "more",
                        lines: [{
                            x1: 3.5,
                            y1: 7,
                            x2: 3.5,
                            y2: 7
                        }, {
                            x1: 7,
                            y1: 7.01,
                            x2: 7,
                            y2: 7.01
                        }, {
                            x1: 10.5,
                            y1: 7,
                            x2: 10.5,
                            y2: 7
                        }],
                        rotation: 0
                    },
                    asterisk: {
                        group: "asterisk",
                        lines: [{
                            x1: 7,
                            y1: 2.5,
                            x2: 7,
                            y2: 11.5
                        }, {
                            x1: 3,
                            y1: 4.5,
                            x2: 11,
                            y2: 9.5
                        }, {
                            x1: 3,
                            y1: 9.5,
                            x2: 11,
                            y2: 4.5
                        }],
                        rotation: 0
                    },
                    equals: {
                        group: "bars",
                        lines: [{
                            x1: 3,
                            y1: 9,
                            x2: 11,
                            y2: 9
                        }, {
                            x1: 7,
                            y1: 7,
                            x2: 7,
                            y2: 7
                        }, {
                            x1: 3,
                            y1: 5,
                            x2: 11,
                            y2: 5
                        }],
                        rotation: 0
                    }
                };
            b.arrow = b["arrow-right"];
            let _ = e => {
                    let t, n, {
                            icon: a,
                            size: o = 14,
                            className: l,
                            animate: c = !0
                        } = e,
                        u = (0, r.useRef)(null),
                        h = (0, r.useRef)(0),
                        g = b[a],
                        m = u.current ? b[u.current] : null;
                    if (!g) return null;
                    if (!c) return (0, i.jsx)("span", {
                        className: l,
                        style: {
                            display: "inline-flex"
                        },
                        children: (0, i.jsx)("svg", {
                            width: o,
                            height: o,
                            viewBox: "0 0 14 14",
                            fill: "none",
                            style: {
                                display: "block",
                                overflow: "visible",
                                transform: "rotate(".concat(g.rotation, "deg)")
                            },
                            children: p(g.lines, g.round).map((e, t) => {
                                let n = x(g.lines[t]);
                                return (0, i.jsx)("path", {
                                    d: e,
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    opacity: n ? 0 : 1
                                }, t)
                            })
                        })
                    });
                    if (m && m.group === g.group && m) {
                        let e = h.current,
                            i = g.rotation - m.rotation;
                        i > 180 ? i -= 360 : i < -180 && (i += 360), t = e + i, n = g.lines
                    } else t = 360 * Math.round(h.current / 360), n = d(g.lines, g.rotation);
                    return h.current = t, u.current = a, (0, i.jsx)("span", {
                        className: l,
                        style: {
                            display: "inline-flex"
                        },
                        children: (0, i.jsx)(s.E.svg, {
                            width: o,
                            height: o,
                            viewBox: "0 0 14 14",
                            fill: "none",
                            initial: !1,
                            animate: {
                                rotate: t
                            },
                            transition: {
                                duration: .3,
                                ease: y
                            },
                            style: {
                                display: "block",
                                overflow: "visible"
                            },
                            children: p(n, g.round).map((e, t) => {
                                let r = x(n[t]);
                                return (0, i.jsx)(s.E.path, {
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    initial: !1,
                                    animate: {
                                        d: e,
                                        opacity: r ? 0 : 1
                                    },
                                    transition: {
                                        duration: .3,
                                        ease: y
                                    }
                                }, t)
                            })
                        })
                    })
                },
                v = e => e in b,
                w = Object.keys(b),
                j = {
                    stiffness: 300,
                    damping: 30,
                    mass: .8
                },
                M = [.32, .72, 0, 1],
                k = e => {
                    let {
                        children: t,
                        icon: n,
                        iconPosition: c = "left",
                        variant: y = "primary",
                        size: x = "md",
                        wide: d = !1,
                        disabled: h = !1,
                        onClick: p,
                        className: g
                    } = e, m = (0, r.useRef)(null), f = (0, a.q)(0, j);
                    (0, r.useLayoutEffect)(() => {
                        m.current && !d && f.set(m.current.offsetWidth)
                    }, [t, n, c, x, d]);
                    let b = (0, o.H)(f, e => d ? "100%" : e);
                    return (0, i.jsxs)(s.E.button, {
                        className: "".concat(u().button, " ").concat(g || ""),
                        "data-variant": y,
                        "data-size": x,
                        "data-wide": d,
                        disabled: h,
                        onClick: p,
                        style: {
                            width: d ? "100%" : b
                        },
                        children: [(0, i.jsxs)("span", {
                            ref: m,
                            className: u().measurer,
                            "aria-hidden": "true",
                            children: ["left" === c && n && (0, i.jsx)("span", {
                                className: u().iconSlot
                            }), (0, i.jsx)("span", {
                                className: u().labelSlot,
                                children: t
                            }), "right" === c && n && (0, i.jsx)("span", {
                                className: u().iconSlot
                            })]
                        }), (0, i.jsxs)("span", {
                            className: u().content,
                            children: ["left" === c && (0, i.jsx)(l.M, {
                                mode: "popLayout",
                                children: n && (0, i.jsx)(s.E.span, {
                                    className: u().icon,
                                    initial: {
                                        opacity: 0,
                                        scale: .5,
                                        width: 0
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1,
                                        width: "auto"
                                    },
                                    exit: {
                                        opacity: 0,
                                        scale: .5,
                                        width: 0
                                    },
                                    transition: {
                                        duration: .2,
                                        ease: M
                                    },
                                    children: (0, i.jsx)(_, {
                                        icon: n
                                    })
                                }, "icon")
                            }), (0, i.jsx)(l.M, {
                                mode: "popLayout",
                                initial: !1,
                                children: (0, i.jsx)(s.E.span, {
                                    className: u().label,
                                    initial: {
                                        opacity: 0,
                                        y: 6,
                                        filter: "blur(3px)"
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0,
                                        filter: "blur(0px)"
                                    },
                                    exit: {
                                        opacity: 0,
                                        y: -6,
                                        filter: "blur(3px)"
                                    },
                                    transition: {
                                        duration: .2,
                                        ease: M
                                    },
                                    children: t
                                }, t)
                            }), "right" === c && (0, i.jsx)(l.M, {
                                mode: "popLayout",
                                children: n && (0, i.jsx)(s.E.span, {
                                    className: u().icon,
                                    initial: {
                                        opacity: 0,
                                        scale: .5,
                                        width: 0
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1,
                                        width: "auto"
                                    },
                                    exit: {
                                        opacity: 0,
                                        scale: .5,
                                        width: 0
                                    },
                                    transition: {
                                        duration: .2,
                                        ease: M
                                    },
                                    children: (0, i.jsx)(_, {
                                        icon: n
                                    })
                                }, "icon")
                            })]
                        })]
                    })
                },
                N = e => {
                    let {
                        states: t,
                        size: n = "md",
                        wide: a = !1
                    } = e, [o, s] = (0, r.useState)(0), l = t[o];
                    return (0, i.jsx)(k, {
                        icon: l.icon,
                        iconPosition: l.iconPosition,
                        variant: l.variant,
                        size: n,
                        wide: a,
                        onClick: () => s(e => (e + 1) % t.length),
                        children: l.label
                    })
                },
                C = e => {
                    let {
                        states: t,
                        interval: n = 2e3,
                        size: a = "md"
                    } = e, [o, s] = (0, r.useState)(0);
                    (0, r.useEffect)(() => {
                        let e = setInterval(() => {
                            s(e => (e + 1) % t.length)
                        }, n);
                        return () => clearInterval(e)
                    }, [t.length, n]);
                    let l = t[o];
                    return (0, i.jsx)(k, {
                        icon: l.icon,
                        iconPosition: l.iconPosition,
                        variant: l.variant,
                        size: a,
                        children: l.label
                    })
                },
                I = e => {
                    let {
                        icons: t,
                        interval: n = 1500,
                        size: a = 24
                    } = e, [o, s] = (0, r.useState)(0);
                    return (0, r.useEffect)(() => {
                        let e = setInterval(() => {
                            s(e => (e + 1) % t.length)
                        }, n);
                        return () => clearInterval(e)
                    }, [t.length, n]), (0, i.jsx)(_, {
                        icon: t[o],
                        size: a
                    })
                },
                E = e => {
                    let {
                        icons: t,
                        size: n = 24,
                        fill: a = !1,
                        height: o
                    } = e, [s, l] = (0, r.useState)(0);
                    return a ? (0, i.jsx)("div", {
                        className: u().tile,
                        style: {
                            height: o
                        },
                        children: (0, i.jsx)("button", {
                            type: "button",
                            className: u().square,
                            style: {
                                width: n + 16,
                                height: n + 16
                            },
                            "aria-label": "".concat(t[s], ". Show the next icon"),
                            onClick: () => l(e => (e + 1) % t.length),
                            children: (0, i.jsx)(_, {
                                icon: t[s],
                                size: n
                            })
                        })
                    }) : (0, i.jsx)("button", {
                        onClick: () => l(e => (e + 1) % t.length),
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: n + 16,
                            height: n + 16,
                            border: "none",
                            borderRadius: 8,
                            background: "#f2f2f2",
                            color: "#242424",
                            cursor: "pointer",
                            transition: "background 150ms ease"
                        },
                        onMouseEnter: e => e.currentTarget.style.background = "#e5e5e5",
                        onMouseLeave: e => e.currentTarget.style.background = "#f2f2f2",
                        children: (0, i.jsx)(_, {
                            icon: t[s],
                            size: n
                        })
                    })
                },
                z = e => {
                    let {
                        across: t,
                        children: n
                    } = e;
                    return (0, i.jsx)("div", {
                        className: u().tiles,
                        style: {
                            "--across": t
                        },
                        children: n
                    })
                },
                S = e => {
                    let {
                        children: t
                    } = e;
                    return (0, i.jsx)("div", {
                        className: u().panel,
                        children: t
                    })
                },
                P = [{
                    label: "Core",
                    icons: ["check", "cross", "plus", "minus", "equals", "asterisk", "more"]
                }, {
                    label: "Arrows",
                    icons: ["arrow-right", "arrow-down", "arrow-left", "arrow-up"]
                }, {
                    label: "Chevrons",
                    icons: ["chevron-right", "chevron-down", "chevron-left", "chevron-up"]
                }, {
                    label: "Media",
                    icons: ["play", "pause", "menu"]
                }, {
                    label: "Actions",
                    icons: ["download", "upload", "external"]
                }],
                q = e => {
                    let {
                        size: t = 32
                    } = e, [n, a] = (0, r.useState)(["menu", "cross"]), [o, c] = (0, r.useState)(0), y = e => {
                        let t = n.indexOf(e);
                        if (t < 0) return a([...n, e]);
                        let i = n.filter(t => t !== e);
                        a(i), c(e => Math.max(0, Math.min(i.length - 1, t < e ? e - 1 : e)))
                    }, x = Math.max(0, 8 * n.length - 4), d = Math.min(0, 76 - x), h = {
                        least: d,
                        x: x <= 76 ? (76 - x) / 2 : Math.min(0, Math.max(d, 38 - (8 * o + 2)))
                    }, p = P.flatMap(e => e.icons), g = n[o] || "plus";
                    return (0, i.jsxs)("div", {
                        className: u().builder,
                        children: [(0, i.jsxs)("button", {
                            className: u().builderPreview,
                            onClick: () => n.length > 0 && c(e => (e + 1) % n.length),
                            disabled: 0 === n.length,
                            "data-empty": 0 === n.length || void 0,
                            "aria-label": "Play the next icon in the sequence",
                            children: [n.length > 0 && (0, i.jsx)(_, {
                                icon: g,
                                size: Math.round(1.5 * t)
                            }), (0, i.jsx)("span", {
                                className: u().builderDots,
                                "data-left": h.x < 0 || void 0,
                                "data-right": h.least < 0 && h.x > h.least || void 0,
                                children: (0, i.jsx)("span", {
                                    style: {
                                        transform: "translateX(".concat(h.x, "px)")
                                    },
                                    children: (0, i.jsx)(l.M, {
                                        initial: !1,
                                        children: n.map((e, t) => (0, i.jsx)(s.E.span, {
                                            initial: {
                                                opacity: 0,
                                                scale: 0,
                                                width: 0,
                                                marginRight: -4
                                            },
                                            animate: {
                                                opacity: 1,
                                                scale: 1,
                                                width: 4,
                                                marginRight: 0
                                            },
                                            exit: {
                                                opacity: 0,
                                                scale: 0,
                                                width: 0,
                                                marginRight: -4
                                            },
                                            transition: {
                                                duration: .3,
                                                ease: [.3, 0, .1, 1]
                                            },
                                            "data-now": t === o || void 0
                                        }, e))
                                    })
                                })
                            })]
                        }), (0, i.jsx)("div", {
                            className: u().builderGrid,
                            children: p.map(e => (0, i.jsx)("button", {
                                onClick: () => y(e),
                                "aria-pressed": n.includes(e),
                                "aria-label": e,
                                children: (0, i.jsx)(_, {
                                    icon: e,
                                    size: 16,
                                    animate: !1
                                })
                            }, e))
                        }), (0, i.jsx)("div", {
                            className: u().builderHint,
                            children: (0, i.jsx)(l.M, {
                                mode: "wait",
                                initial: !1,
                                children: (0, i.jsx)(s.E.span, {
                                    initial: {
                                        opacity: 0
                                    },
                                    animate: {
                                        opacity: 1
                                    },
                                    exit: {
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .15
                                    },
                                    children: 0 === n.length ? "Select icons to build a sequence" : "Click icons to add/remove \xb7 Click preview to cycle"
                                }, 0 === n.length ? "empty" : "filled")
                            })
                        })]
                    })
                },
                L = {
                    analyzing: {
                        label: "Analyzing",
                        variant: "tertiary"
                    },
                    safe: {
                        label: "Confirmed",
                        icon: "check",
                        variant: "success"
                    },
                    warning: {
                        label: "Warning",
                        icon: "cross",
                        variant: "danger"
                    }
                },
                R = e => {
                    let {
                        state: t = "analyzing",
                        size: n = "md"
                    } = e, r = L[t];
                    return (0, i.jsx)(k, {
                        icon: r.icon,
                        variant: r.variant,
                        size: n,
                        children: r.label
                    })
                },
                B = e => {
                    let {
                        interval: t = 2e3
                    } = e;
                    return (0, i.jsx)(C, {
                        states: [L.analyzing, L.safe, L.warning],
                        interval: t
                    })
                }
        },
        15454: function(e) {
            e.exports = {
                button: "styles_button__RGk_z",
                measurer: "styles_measurer__fmueE",
                iconSlot: "styles_iconSlot__34X__",
                labelSlot: "styles_labelSlot__dZagf",
                content: "styles_content__ET2eN",
                icon: "styles_icon__CFs_d",
                label: "styles_label__mG_u_",
                spinnerIcon: "styles_spinnerIcon__MJQUj",
                spin: "styles_spin__dRCPC",
                buttonGroup: "styles_buttonGroup__Vw9nr",
                builder: "styles_builder__yyJzh",
                builderHint: "styles_builderHint__hO0NE",
                builderPreview: "styles_builderPreview__TXrmq",
                builderDots: "styles_builderDots__pNJC2",
                builderGrid: "styles_builderGrid__vac_p",
                tile: "styles_tile__sVt2P",
                panel: "styles_panel__Dy5yf",
                square: "styles_square__6Qbxl",
                tiles: "styles_tiles__WNqd7"
            }
        }
    }
]);