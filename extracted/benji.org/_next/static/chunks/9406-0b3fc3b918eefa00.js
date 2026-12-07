(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9406, 9397, 1211, 2542, 9672], {
        84817: function(e, t, n) {
            "use strict";
            let s, i, a, r;
            n.r(t), n.d(t, {
                Animations: function() {
                    return eb
                },
                Container: function() {
                    return eH
                }
            });
            var o, C, l, d, c = n(27618),
                h = n(45750),
                u = n(81770),
                p = n(85023),
                m = n.n(p);
            let f = e => {
                    let t = (0, u.useRef)(0),
                        n = (0, u.useRef)(0),
                        o = C => {
                            t.current = requestAnimationFrame(o), (r = (i = Date.now()) - a) > s && (void 0 != n.current && (a = i - r % s, e(C - n.current)), n.current = C)
                        };
                    (0, u.useEffect)(() => (s = 1e3 / 60, a = Date.now(), t.current = requestAnimationFrame(o), () => cancelAnimationFrame(t.current)), [])
                },
                g = e => {
                    let {
                        createParticle: t
                    } = e, n = () => {
                        let e = document.querySelector("#delight-container");
                        if (!e) return;
                        let n = e.getBoundingClientRect();
                        t(n.width / 2 + 100 * (-1 + 2 * Math.random()), n.height / 2 + 50 * (-1 + 2 * Math.random()), Math.random() > .5 ? "icon" : "text")
                    };
                    return (0, u.useEffect)(() => {
                        setInterval(n, 1200)
                    }, []), (0, c.jsx)("div", {
                        id: "delight-container",
                        className: m().particles,
                        children: (0, c.jsx)("div", {
                            id: "delight-container-pointer",
                            className: m().pointer
                        })
                    })
                },
                x = e => {
                    let t, {
                            children: n
                        } = e,
                        s = u.useRef(null),
                        i = u.useRef([]);
                    return f(() => {
                        i.current && (function(e) {
                            for (var t = 0; t < e.length; t++) {
                                var n = e[t];
                                n.a += .5 * n.xv, n.y += n.yv *= .9, n.x += n.xv *= .9, n.s += (1 - n.s) * .3, n.yv += (-1.5 + n.yv) * .1, n.el.style.transform = "translate(".concat(n.x, "px, ").concat(n.y, "px) scale(").concat(n.s, ") rotate(").concat(n.a, "deg)"), n.y < -100 && (n.el.remove(), n.idle = !0)
                            }
                        }(i.current), i.current = i.current.filter(e => !e.idle))
                    }), (0, c.jsxs)(c.Fragment, {
                        children: [n({
                            create: function(e, n) {
                                let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
                                    r = document.getElementById("delight-container-pointer");
                                if (r && (r.style.left = e + "px", r.style.top = n + "px", r.style.opacity = "1", r.style.width = "3.5rem", r.style.height = "3.5rem", r.style.transitionDuration = "100ms", clearTimeout(t), t = setTimeout(() => {
                                        r.style.opacity = "0", r.style.width = "2rem", r.style.height = "2rem", r.style.transitionDuration = "600ms"
                                    }, 200)), !(i.current.length > 250))
                                    for (var o = 0; o < 4; o++) {
                                        var C, l = document.createElement("div");
                                        l.className = "".concat(m().particle, " ").concat(a), null === (C = s.current) || void 0 === C || C.appendChild(l), l.style.fontSize = 20 + Math.ceil(40 * Math.random()) + "px", l.className += " icon-0" + Math.ceil(5 * Math.random()), l.innerHTML = "❤️", i.current.push({
                                            x: e - 10,
                                            y: n - 10,
                                            yv: (0 === o ? 4 : 1 === o ? 8 : 2 === o ? 8 : 0) * (.25 + .25 * Math.random()),
                                            xv: (o < 2 ? o - 2 : o - 1) * 3,
                                            s: .2,
                                            a: 0,
                                            el: l
                                        })
                                    }
                            }
                        }), (0, c.jsx)("div", {
                            ref: s
                        })]
                    })
                },
                v = () => {
                    let e = {
                            type: "spring",
                            mass: 4,
                            stiffness: 800,
                            damping: 80,
                            restDelta: 1e-4
                        },
                        [t, n] = (0, u.useState)(2);
                    return (0, u.useEffect)(() => {
                        let e = setInterval(() => {
                            n(e => (e + 1) % 4)
                        }, 1750);
                        return () => clearInterval(e)
                    }, []), (0, c.jsxs)("svg", {
                        width: "287",
                        height: "56",
                        viewBox: "0 0 287 56",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        style: {
                            userSelect: "none",
                            "--blue": "#4DAFFF",
                            "--green": "#34C759",
                            "--red": "#FF3F3F"
                        },
                        children: [(0, c.jsx)(h.E.rect, {
                            y: "0.5",
                            width: "286.25",
                            height: "55",
                            rx: "27.5",
                            fill: "white",
                            animate: {
                                width: 1 === t ? 234.25 : 3 === t ? 270 : 286.25,
                                x: 1 === t ? 26 : 3 === t ? 8 : 0
                            },
                            transition: { ...e
                            }
                        }), (0, c.jsx)("g", {
                            style: {
                                fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                transition: "fill 0.4s ease"
                            },
                            children: (0, c.jsx)(h.E.rect, {
                                y: "0.5",
                                width: "286.25",
                                height: "55",
                                rx: "27.5",
                                fill: "inherit",
                                animate: {
                                    opacity: 1 === t ? .2 : 1 === t ? .2 : .15,
                                    width: 1 === t ? 234.25 : 3 === t ? 270 : 286.25,
                                    x: 1 === t ? 26 : 3 === t ? 8 : 0
                                },
                                transition: { ...e
                                }
                            })
                        }), (0, c.jsx)(h.E.g, {
                            animate: {
                                opacity: 1 === t ? 0 : 3 === t ? 0 : 1,
                                scale: 1 === t ? .5 : 3 === t ? .5 : 1,
                                x: 1 === t ? 26 : 3 === t ? 26 : 0
                            },
                            transition: { ...e
                            },
                            children: (0, c.jsx)(h.E.g, {
                                animate: {
                                    rotate: [0, 360]
                                },
                                transition: {
                                    repeat: 1 / 0,
                                    ease: "linear",
                                    duration: .4375
                                },
                                children: (0, c.jsxs)(h.E.g, {
                                    animate: {
                                        rotate: [0, 360]
                                    },
                                    transition: {
                                        repeat: 1 / 0,
                                        ease: "anticipate",
                                        duration: 1.75
                                    },
                                    children: [(0, c.jsx)("circle", {
                                        cx: "32.5",
                                        cy: "28",
                                        r: "8.75",
                                        stroke: "var(--blue)",
                                        strokeOpacity: "0.3",
                                        strokeWidth: "3.125"
                                    }), (0, c.jsx)("path", {
                                        d: "M41.25 28C41.25 32.8325 37.3325 36.75 32.5 36.75",
                                        stroke: "var(--blue)",
                                        strokeWidth: "3.125",
                                        strokeLinecap: "round"
                                    })]
                                })
                            })
                        }), (0, c.jsxs)(h.E.g, {
                            animate: {
                                opacity: 1 === t ? 1 : 0,
                                scale: 1 === t ? 1 : .5,
                                x: 1 === t ? 26 : 1
                            },
                            transition: { ...e
                            },
                            children: [(0, c.jsx)("rect", {
                                x: "20.5",
                                y: "16",
                                width: "24",
                                height: "24",
                                rx: "12",
                                fill: "var(--green)"
                            }), (0, c.jsx)("path", {
                                d: "M27.5 28.6111L30.6451 31.6667L37.5 25",
                                stroke: "white",
                                strokeWidth: "3",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        }), (0, c.jsx)(h.E.g, {
                            animate: {
                                y: 3 === t ? 8 : 12,
                                opacity: 3 === t ? 1 : 0,
                                scale: 3 === t ? .65 : .15,
                                x: 3 === t ? 20 : 10
                            },
                            transition: { ...e
                            },
                            children: (0, c.jsxs)(h.E.g, {
                                animate: {
                                    x: 3 === t ? [0, 4, -4, 2, -2, 0] : 0
                                },
                                transition: {
                                    delay: .65,
                                    duration: .25,
                                    ease: "anticipate"
                                },
                                children: [(0, c.jsx)("path", {
                                    d: "M16.3153 7.23384C18.1278 4.22776 22.4639 4.22644 24.2777 7.23168C26.1231 10.2891 28.2711 13.8819 29.939 16.7696C31.6372 19.7098 33.7151 23.4383 35.4672 26.6135C37.1632 29.687 34.9941 33.4418 31.4845 33.5084C27.8863 33.5766 23.6597 33.6395 20.2948 33.6395C16.9315 33.6395 12.7075 33.5767 9.11057 33.5085C5.59959 33.4419 3.43058 29.6845 5.12861 26.6107C6.88221 23.4363 8.9611 19.7094 10.6591 16.7696C12.3263 13.883 14.4721 10.291 16.3153 7.23384Z",
                                    fill: "var(--red)"
                                }), (0, c.jsx)("path", {
                                    d: "M21.9146 20.5617L22.3949 13.9845C22.484 12.7639 21.5178 11.7245 20.2939 11.7245C19.07 11.7245 18.1037 12.7639 18.1929 13.9845L18.6732 20.5617C18.7352 21.411 19.4423 22.0684 20.2939 22.0684C21.1455 22.0684 21.8526 21.411 21.9146 20.5617Z",
                                    fill: "white"
                                }), (0, c.jsx)("circle", {
                                    cx: "20.2924",
                                    cy: "28.2404",
                                    r: "2.26606",
                                    fill: "white"
                                })]
                            })
                        }), (0, c.jsx)(h.E.g, {
                            style: {
                                fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                transition: "fill 0.4s ease"
                            },
                            animate: {
                                x: 1 === t ? -68 : 3 === t ? -88 : 0
                            },
                            transition: { ...e,
                                duration: .98 * e.duration
                            },
                            children: (0, c.jsx)("text", {
                                style: {
                                    fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                    transition: "fill 0.4s ease"
                                },
                                fontFamily: "var(--font-lfe-sans)",
                                fontSize: "20",
                                fontWeight: 600,
                                letterSpacing: "-0.4px",
                                children: (0, c.jsx)("tspan", {
                                    x: "149",
                                    y: "35",
                                    children: "Transaction"
                                })
                            })
                        }), (0, c.jsx)(h.E.g, {
                            style: {
                                fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                transition: "fill 0.4s ease"
                            },
                            animate: {
                                x: 1 === t ? -68 : 3 === t ? -68 : 0,
                                opacity: 1 === t ? 0 : 3 === t ? 0 : 1
                            },
                            transition: {
                                x: { ...e
                                },
                                opacity: {
                                    duration: .1,
                                    ease: "linear",
                                    delay: 0 === t ? .1 : 2 === t ? .1 : 0
                                }
                            },
                            children: (0, c.jsx)("text", {
                                style: {
                                    fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                    transition: "fill 0.4s ease"
                                },
                                fill: "inherit",
                                fontFamily: "var(--font-lfe-sans)",
                                fontSize: "20",
                                fontWeight: 600,
                                letterSpacing: "-0.4px",
                                children: (0, c.jsx)("tspan", {
                                    x: "55",
                                    y: "35",
                                    children: "Analyzing"
                                })
                            })
                        }), (0, c.jsx)(h.E.g, {
                            style: {
                                fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                transition: "fill 0.4s ease"
                            },
                            animate: {
                                x: 1 === t ? 26 : 94,
                                opacity: 1 === t ? 1 : 0
                            },
                            transition: {
                                x: { ...e
                                },
                                opacity: {
                                    duration: .1,
                                    ease: "linear",
                                    delay: 0 === t ? 0 : .1
                                }
                            },
                            children: (0, c.jsx)("text", {
                                style: {
                                    fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                    transition: "fill 0.4s ease"
                                },
                                fill: "inherit",
                                fontFamily: "var(--font-lfe-sans)",
                                fontSize: "20",
                                fontWeight: 600,
                                letterSpacing: "-0.4px",
                                children: (0, c.jsx)("tspan", {
                                    x: "168",
                                    y: "35",
                                    children: "Safe"
                                })
                            })
                        }), (0, c.jsx)(h.E.g, {
                            style: {
                                fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                transition: "fill 0.4s ease"
                            },
                            animate: {
                                x: 3 === t ? 6 : 94,
                                opacity: 3 === t ? 1 : 0
                            },
                            transition: {
                                x: { ...e
                                },
                                opacity: {
                                    duration: .1,
                                    ease: "linear",
                                    delay: 0 === t ? 0 : .1
                                }
                            },
                            children: (0, c.jsx)("text", {
                                style: {
                                    fill: 1 === t ? "var(--green)" : 3 === t ? "var(--red)" : "var(--blue)",
                                    transition: "fill 0.4s ease"
                                },
                                fill: "inherit",
                                fontFamily: "var(--font-lfe-sans)",
                                fontSize: "20",
                                fontWeight: 600,
                                letterSpacing: "-0.4px",
                                children: (0, c.jsx)("tspan", {
                                    x: "168",
                                    y: "35",
                                    children: "Warning"
                                })
                            })
                        })]
                    })
                },
                y = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4,
                    repeat: 1 / 0,
                    repeatDelay: 7,
                    delay: .25
                },
                w = {
                    duration: 1,
                    ease: "circOut"
                },
                k = {
                    hidden: {
                        opacity: 0,
                        scale: .9,
                        originX: 0
                    },
                    show: {
                        opacity: 1,
                        scale: 1
                    }
                };
            var j = n(73620),
                L = n.n(j);
            (o = l || (l = {})).PENDING = "pending", o.SENT = "sent", o.RECEIVED = "received", o.READ = "read";
            let M = e => {
                    let {
                        message: t,
                        status: n
                    } = e;
                    return (0, c.jsxs)(h.E.div, {
                        className: L().messageContainer,
                        "data-sender": t.sender,
                        initial: {
                            opacity: 0,
                            y: "me" === t.sender ? 200 : 100
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .8,
                            ease: [.455, .03, .515, .955]
                        },
                        children: [(0, c.jsx)(h.E.div, {
                            className: L().bubbleContainer,
                            children: (0, c.jsxs)(h.E.div, {
                                className: L().bubble,
                                "data-status": n,
                                style: {
                                    height: t.rows > 2 ? "calc(2.5rem * ".concat(t.rows - 2, ")") : "2.5rem",
                                    width: t.rows > 2 ? void 0 : "calc(6rem * ".concat(t.rows, ")")
                                },
                                children: ["pending" === n && (0, c.jsxs)("div", {
                                    className: L().pending,
                                    children: [(0, c.jsx)("span", {}), (0, c.jsx)("span", {}), (0, c.jsx)("span", {})]
                                }), (0, c.jsx)("div", {
                                    className: L().tail,
                                    children: (0, c.jsx)("svg", {
                                        width: "18",
                                        height: "17",
                                        viewBox: "0 0 18 17",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: (0, c.jsx)("path", {
                                            d: "M12.1719 10.5C12.6733 13.5086 15.5052 16.3333 17.1719 17C10.7719 17 6.67188 14.8333 5.67188 13.5L0.671875 15L1.17188 0H11.6719V2V4V4.5C11.6719 5.5 11.6719 7.5 12.1719 10.5Z",
                                            fill: "currentColor"
                                        })
                                    })
                                })]
                            })
                        }), "read" === n && (0, c.jsx)(h.E.div, {
                            className: L().status,
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            transition: {
                                duration: .4,
                                ease: [.455, .03, .515, .955]
                            },
                            children: (0, c.jsxs)("span", {
                                className: L().readText,
                                children: [(0, c.jsx)("strong", {
                                    children: "Read"
                                }), " ", t.timeSent.toLocaleTimeString("en-US", {
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: !0
                                }).replace(" ", "").toLowerCase()]
                            })
                        })]
                    })
                },
                b = e => {
                    let {
                        message: t
                    } = e, n = (0, u.useRef)(null), [s, i] = (0, u.useState)(null);
                    return (0, u.useLayoutEffect)(() => {
                        n.current && i(n.current.offsetHeight)
                    }, []), (0, c.jsx)(h.E.div, {
                        className: L().messageContainer,
                        "data-sender": t.sender,
                        initial: {
                            opacity: 0,
                            y: 200,
                            height: 0,
                            originX: "me" === t.sender ? .9 : .1
                        },
                        animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            ...null !== s && {
                                height: s
                            }
                        },
                        transition: {
                            duration: .8,
                            ease: [.455, .03, .515, .955]
                        },
                        children: (0, c.jsx)(h.E.div, {
                            ref: n,
                            className: L().bubbleContainer,
                            children: (0, c.jsx)(h.E.div, {
                                className: L().bubble,
                                style: {
                                    height: t.rows > 2 ? "calc(2.5rem * ".concat(t.rows - 2, ")") : "2.5rem",
                                    width: t.rows > 3 ? void 0 : "calc(4rem * ".concat(t.rows, ")")
                                },
                                children: (0, c.jsx)("div", {
                                    className: L().tail,
                                    children: (0, c.jsx)("svg", {
                                        width: "18",
                                        height: "17",
                                        viewBox: "0 0 18 17",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: (0, c.jsx)("path", {
                                            d: "M12.1719 10.5C12.6733 13.5086 15.5052 16.3333 17.1719 17C10.7719 17 6.67188 14.8333 5.67188 13.5L0.671875 15L1.17188 0H11.6719V2V4V4.5C11.6719 5.5 11.6719 7.5 12.1719 10.5Z",
                                            fill: "currentColor"
                                        })
                                    })
                                })
                            })
                        })
                    })
                };
            var H = n(40726),
                _ = n.n(H);
            let V = [{
                    id: "chat",
                    label: "Honk Chat",
                    family: "var(--font-honk-chat)"
                }, {
                    id: "sans",
                    label: "Honk Sans",
                    family: "var(--font-honk-sans)"
                }],
                Z = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!?&@#$%()*+/:;“”".split("");
            var E = n(20203),
                F = n.n(E);
            (C = d || (d = {})).Short = "short", C.Long = "long", C.Double = "double", C.Triple = "triple", C.Song = "song";
            let I = {
                    "/sounds/honk/Adding Friends/friend request button accept.wav": {
                        ms: 566,
                        bars: [.31, .06, .09, .54, .14, .09, .68, .11, .07, .07, 1, .39, .07, .76]
                    },
                    "/sounds/honk/Adding Friends/friend request button decline.wav": {
                        ms: 369,
                        bars: [.4, .09, .08, .14, .69, .21, .14, 1, .23, .1, .1, .09, .94, .64]
                    },
                    "/sounds/honk/Adding Friends/friend request button request.wav": {
                        ms: 489,
                        bars: [.35, .09, .06, .07, 1, .57, .16, .11, .09, .08, .09, .83, .82, .24]
                    },
                    "/sounds/honk/Adding Friends/friend request notification accept.wav": {
                        ms: 238,
                        bars: [.74, .16, .06, .06, .06, .06, .06, .83, .61, .16, .06, .06, 1, .32]
                    },
                    "/sounds/honk/Adding Friends/friend request notification request.wav": {
                        ms: 389,
                        bars: [1, .09, .06, .06, .9, .15, .06, .27, .99, .09, .06, .06, .96, .64]
                    },
                    "/sounds/honk/Alerts/alert a.wav": {
                        ms: 575,
                        bars: [1, .37, .11, .98, .37, .56, .95, .27, .08, .98, .47, .14, .92, .28]
                    },
                    "/sounds/honk/Alerts/alert b.wav": {
                        ms: 2472,
                        bars: [1, .86, .87, .9, .84, .74, .43, .47, .34, .21, .25, .15, .11, .13]
                    },
                    "/sounds/honk/Alerts/alert c.wav": {
                        ms: 421,
                        bars: [.62, .66, .63, .57, .49, 1, .74, .79, .71, .45, .26, .68, .39, .18]
                    },
                    "/sounds/honk/Alerts/alert d.wav": {
                        ms: 606,
                        bars: [.68, .68, .52, 1, .64, .35, .9, .44, .55, .44, .08, .76, .25, .2]
                    },
                    "/sounds/honk/Alerts/alert e.wav": {
                        ms: 776,
                        bars: [.98, .51, .2, .06, .06, .06, .17, 1, .43, .14, .06, .94, .61, .23]
                    },
                    "/sounds/honk/Alerts/honk good news.wav": {
                        ms: 825,
                        bars: [.81, .76, .47, .73, .94, .96, .95, 1, 1, .93, .96, .93, .57, .31]
                    },
                    "/sounds/honk/Alerts/honk-tada.wav": {
                        ms: 825,
                        bars: [.81, .76, .47, .73, .94, .96, .95, 1, 1, .93, .96, .93, .57, .31]
                    },
                    "/sounds/honk/Block & Report/block a.wav": {
                        ms: 351,
                        bars: [1, .17, .06, .06, .99, .26, .06, .06, .99, .54, .08, .06, .96, .66]
                    },
                    "/sounds/honk/Block & Report/block b.wav": {
                        ms: 266,
                        bars: [1, .14, .06, .06, .93, .22, .06, .06, .9, .47, .07, .06, .88, .52]
                    },
                    "/sounds/honk/Block & Report/report.wav": {
                        ms: 470,
                        bars: [.07, .06, .06, .1, .18, .98, .76, .31, .13, .06, .69, 1, .44, .18]
                    },
                    "/sounds/honk/Chat/change theme.wav": {
                        ms: 70,
                        bars: [.46, .68, 1, .9, .74, .58, .48, .39, .31, .24, .2, .16, .13, .1]
                    },
                    "/sounds/honk/Chat/chat presence a.wav": {
                        ms: 230,
                        bars: [1, .24, .06, .06, .06, .06, .06, .58, .2, .06, .06, .06, .64, .39]
                    },
                    "/sounds/honk/Chat/chat presence b.wav": {
                        ms: 318,
                        bars: [.59, .07, .06, .06, .66, .37, .06, .06, .06, .06, .06, .06, 1, .62]
                    },
                    "/sounds/honk/Chat/honk-video-send-notification.wav": {
                        ms: 527,
                        bars: [.94, .59, .06, .78, .76, .35, .6, .46, .29, .06, .06, 1, .7, .44]
                    },
                    "/sounds/honk/Chat/honk-video-start-notification.wav": {
                        ms: 220,
                        bars: [1, .79, .6, .16, .06, .06, .06, .06, .94, .87, .69, .55, .44, .3]
                    },
                    "/sounds/honk/Chat/honk-video-watch-notification.wav": {
                        ms: 438,
                        bars: [.78, .06, .06, .35, .62, .06, .06, .06, 1, .6, .06, .06, .69, .71]
                    },
                    "/sounds/honk/Chat/photo-push-notification.wav": {
                        ms: 625,
                        bars: [.21, .86, .56, .19, .94, .14, 1, .24, .46, .3, .41, .38, .44, .31]
                    },
                    "/sounds/honk/Chat/they clear.wav": {
                        ms: 125,
                        bars: [.36, .44, .75, .79, 1, .91, .95, .74, .59, .47, .34, .23, .15, .11]
                    },
                    "/sounds/honk/Chat/they play audio message.wav": {
                        ms: 531,
                        bars: [1, .57, .18, .06, .64, .64, .44, .43, .36, .22, .35, .89, .69, .27]
                    },
                    "/sounds/honk/Chat/they record audio message.wav": {
                        ms: 601,
                        bars: [1, .68, .87, .81, .67, .77, .64, .47, .16, .62, .53, .38, .22, .14]
                    },
                    "/sounds/honk/Chat/they screenshot.wav": {
                        ms: 460,
                        bars: [.24, .33, .55, 1, .31, .58, .48, .76, .3, .08, .63, .5, .06, .73]
                    },
                    "/sounds/honk/Chat/they type space.wav": {
                        ms: 500,
                        bars: [.18, .15, .38, .35, .48, .78, .46, .96, 1, .47, .92, .79, .27, .32]
                    },
                    "/sounds/honk/Chat/they type.wav": {
                        ms: 125,
                        bars: [.18, .16, .37, .37, .48, .79, .48, .99, 1, .49, .94, .77, .27, .31]
                    },
                    "/sounds/honk/Chat/typing indicator.wav": {
                        ms: 322,
                        bars: [1, .06, .06, .06, .91, .06, .06, .06, .06, .06, .06, .06, .06, .83]
                    },
                    "/sounds/honk/Chat/typing push notification.wav": {
                        ms: 708,
                        bars: [1, .43, .18, .08, .06, .06, .67, .41, .18, .08, .47, .2, .22, .18]
                    },
                    "/sounds/honk/Compliments/compliment-moment.wav": {
                        ms: 2494,
                        bars: [1, .78, .81, .63, .66, .52, .52, .39, .36, .26, .22, .16, .12, .08]
                    },
                    "/sounds/honk/Compliments/compliments-receive.wav": {
                        ms: 1108,
                        bars: [1, .57, .32, .67, .59, .95, .75, .67, .41, .29, .22, .17, .13, .1]
                    },
                    "/sounds/honk/Compliments/compliments-send.wav": {
                        ms: 975,
                        bars: [.97, .64, .42, .28, 1, .79, .98, .82, .55, .52, .34, .24, .17, .13]
                    },
                    "/sounds/honk/Games/honk-game-lose.wav": {
                        ms: 3744,
                        bars: [.93, .69, .4, .8, .1, 1, .06, .06, .06, .06, .06, .21, .21, .2]
                    },
                    "/sounds/honk/Games/honk-game-notification.wav": {
                        ms: 1818,
                        bars: [.92, .24, .06, .85, .29, .06, 1, .99, .89, .72, .55, .41, .3, .22]
                    },
                    "/sounds/honk/Games/honk-game-win.wav": {
                        ms: 4191,
                        bars: [.7, .49, .38, .34, .46, 1, .73, .42, .28, .24, .24, .2, .15, .13]
                    },
                    "/sounds/honk/Gems/honk-gems-claim.wav": {
                        ms: 1497,
                        bars: [.73, .59, .92, 1, .64, .44, .43, .52, .32, .27, .26, .28, .26, .15]
                    },
                    "/sounds/honk/Gems/honk-gems-misc-1.wav": {
                        ms: 1335,
                        bars: [1, .34, .14, .72, .59, .47, .51, .37, .26, .22, .2, .18, .16, .14]
                    },
                    "/sounds/honk/Gems/honk-gems-misc-2.wav": {
                        ms: 1500,
                        bars: [.53, .37, .26, .18, .44, .51, .38, .5, 1, .41, .29, .31, .45, .48]
                    },
                    "/sounds/honk/Gems/honk-gems-misc-3.wav": {
                        ms: 2500,
                        bars: [1, .68, .66, .7, .72, .67, .53, .99, .72, .6, .58, .52, .3, .16]
                    },
                    "/sounds/honk/Gems/honk-gems-receive.wav": {
                        ms: 1500,
                        bars: [.49, .52, 1, .88, .61, .47, .69, .72, .67, .46, .37, .3, .19, .16]
                    },
                    "/sounds/honk/Gems/honk-gems-use.wav": {
                        ms: 1499,
                        bars: [.93, .93, .71, .62, .73, .33, .18, 1, .34, .28, .18, .14, .16, .16]
                    },
                    "/sounds/honk/Navigation & Toggles/honk-status.wav": {
                        ms: 219,
                        bars: [1, .3, .08, .06, .06, .06, .06, .06, .06, .06, .06, .06, 1, .31]
                    },
                    "/sounds/honk/Navigation & Toggles/nav add friends a.wav": {
                        ms: 336,
                        bars: [.85, .13, .06, .06, .87, .57, .08, 1, .31, .06, .06, .06, .95, .63]
                    },
                    "/sounds/honk/Navigation & Toggles/nav add friends b.wav": {
                        ms: 336,
                        bars: [1, .16, .06, .06, .06, .91, .22, .06, .12, .82, .13, .06, .52, .57]
                    },
                    "/sounds/honk/Navigation & Toggles/nav chat a.wav": {
                        ms: 567,
                        bars: [.67, .82, 1, .88, .62, .63, .45, .37, .3, .27, .17, .15, .13, .11]
                    },
                    "/sounds/honk/Navigation & Toggles/nav chat b.wav": {
                        ms: 495,
                        bars: [.56, .94, 1, .98, .68, .5, .43, .38, .32, .25, .23, .19, .17, .14]
                    },
                    "/sounds/honk/Navigation & Toggles/nav minor a.wav": {
                        ms: 142,
                        bars: [.49, .69, 1, .84, .9, .6, .55, .35, .33, .24, .24, .17, .17, .11]
                    },
                    "/sounds/honk/Navigation & Toggles/nav minor b.wav": {
                        ms: 148,
                        bars: [.19, .42, .71, .8, .95, .98, 1, .79, .75, .3, .2, .23, .2, .19]
                    },
                    "/sounds/honk/Navigation & Toggles/toggle a.wav": {
                        ms: 153,
                        bars: [1, .14, .06, .06, .06, .06, .06, .06, .06, .06, .06, .06, .15, .79]
                    },
                    "/sounds/honk/Navigation & Toggles/toggle b.wav": {
                        ms: 153,
                        bars: [.8, .07, .06, .06, .06, .06, .06, .06, .06, .06, .06, .06, .08, 1]
                    },
                    "/sounds/honk/Navigation & Toggles/toggle minor a.wav": {
                        ms: 45,
                        bars: [1, .87, .71, .6, .5, .42, .35, .3, .25, .21, .18, .15, .13, .11]
                    },
                    "/sounds/honk/Navigation & Toggles/toggle minor b.wav": {
                        ms: 45,
                        bars: [.45, .93, 1, .73, .64, .53, .4, .33, .29, .23, .18, .15, .13, .1]
                    },
                    "/sounds/honk/Navigation & Toggles/ui confirmation.wav": {
                        ms: 381,
                        bars: [.19, .06, .27, .99, .29, .06, 1, .21, .79, .8, .25, .29, .27, .19]
                    },
                    "/sounds/honk/Navigation & Toggles/ui error.wav": {
                        ms: 450,
                        bars: [.88, 1, .91, .83, .6, .24, .16, .59, .63, .59, .56, .49, .21, .12]
                    },
                    "/sounds/honk/Navigation & Toggles/ui general click.wav": {
                        ms: 161,
                        bars: [.96, .42, .17, .07, .06, .06, .06, .06, .06, .06, .06, 1, .52, .21]
                    },
                    "/sounds/honk/Search/search a.wav": {
                        ms: 154,
                        bars: [.2, .37, .52, .61, .86, 1, .8, .59, .24, .25, .18, .12, .1, .1]
                    },
                    "/sounds/honk/Search/search b.wav": {
                        ms: 240,
                        bars: [.26, .48, .81, 1, .76, .84, .49, .43, .54, .37, .22, .17, .11, .12]
                    },
                    "/sounds/honk/Talk/honk-realtime-audio-question-c.wav": {
                        ms: 246,
                        bars: [.35, .65, .89, .94, .39, .13, .06, .06, .26, .57, .82, 1, .55, .18]
                    },
                    "/sounds/honk/Talk/lets-talk-call-end.wav": {
                        ms: 2198,
                        bars: [.77, .75, .6, .37, .51, .5, .06, .75, 1, .73, .53, .38, .28, .2]
                    },
                    "/sounds/honk/Talk/lets-talk-call-start.wav": {
                        ms: 1625,
                        bars: [.62, 1, .86, .72, .59, .48, .4, .33, .27, .22, .19, .15, .12, .1]
                    },
                    "/sounds/honk/Talk/lets-talk-outgoing-request.wav": {
                        ms: 563,
                        bars: [.7, .36, .7, .6, .11, .06, .82, .45, .1, .78, 1, .56, .31, .18]
                    },
                    "/sounds/honk/Talk/lets-talk-push-notification.wav": {
                        ms: 625,
                        bars: [.61, .06, .06, .97, .5, .15, .06, .06, 1, .33, .1, .48, .96, .29]
                    }
                },
                S = e => {
                    let {
                        mood: t
                    } = e;
                    return (0, c.jsxs)("svg", {
                        width: "66",
                        height: "76",
                        viewBox: "0 0 66 76",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: [(0, c.jsx)("path", {
                            d: "M32.935 0C14.779 0 0 14.779 0 32.939C0 49.877 12.851 63.869 29.316 65.671V72.381C29.316 72.958 29.455 73.527 29.719 74.04C29.984 74.553 30.367 74.994 30.837 75.329C31.307 75.664 31.851 75.881 32.422 75.963C32.993 76.045 33.576 75.989 34.121 75.8C34.444 75.688 42.128 72.978 49.866 66.423C60.262 57.616 65.79 46.043 65.87 32.933C65.87 14.778 51.095 0 32.935 0Z",
                            fill: "#008FFF"
                        }), (0, c.jsxs)(h.E.g, {
                            animate: "cheeky" === t ? {
                                x: [0, 8, 8, -8, -8, 0]
                            } : void 0,
                            transition: {
                                delay: 1,
                                duration: 1,
                                ease: "easeInOut"
                            },
                            children: [(0, c.jsx)("path", {
                                d: "M14.0447 33.7847C14.0447 44.1381 22.5669 52.5687 33.0431 52.5687C43.5191 52.5687 52.0444 44.1381 52.0444 33.7847H45.2023C45.2023 40.368 39.7476 45.7236 33.0431 45.7236C26.3385 45.7236 20.8838 40.368 20.8838 33.7847H14.0447Z",
                                fill: "white"
                            }), (0, c.jsx)("path", {
                                d: "M35.5048 19.3291C34.7789 18.8324 33.9224 18.5615 33.0429 18.5504C31.8531 18.5441 30.7094 19.0101 29.8628 19.8461C29.0162 20.6822 28.5359 21.8199 28.5273 23.0097C28.5273 23.8893 28.7875 24.7492 29.2751 25.4812C29.7626 26.2133 30.4558 26.7849 31.2674 27.124C32.079 27.4631 32.9727 27.5546 33.8361 27.387C34.6996 27.2195 35.4942 26.8003 36.1201 26.1823C36.7459 25.5643 37.175 24.7749 37.3533 23.9136C37.5317 23.0524 37.4513 22.1576 37.1224 21.3418C36.7935 20.526 36.2308 19.8258 35.5048 19.3291Z",
                                fill: "white"
                            }), (0, c.jsx)("path", {
                                d: "M20.9492 19.3327C20.2242 18.8351 19.3684 18.5631 18.4892 18.5505C17.2981 18.5423 16.1525 19.0074 15.3044 19.8436C14.4562 20.6798 13.9749 21.8187 13.9663 23.0098C13.9664 23.889 14.2263 24.7487 14.7136 25.4806C15.2008 26.2124 15.8936 26.784 16.7048 27.1233C17.5159 27.4626 18.4093 27.5545 19.2724 27.3876C20.1357 27.2206 20.9304 26.8022 21.5564 26.1849C22.1825 25.5676 22.6122 24.7789 22.7914 23.9181C22.9706 23.0573 22.8912 22.1628 22.5635 21.3469C22.2356 20.5311 21.674 19.8303 20.9492 19.3327Z",
                                fill: "white"
                            }), (0, c.jsx)("path", {
                                d: "M45.1368 26.6883C45.8617 27.1859 46.7177 27.458 47.5969 27.4706C48.7874 27.4793 49.9325 27.0119 50.7806 26.1765C51.6288 25.3412 52.1104 24.2032 52.1199 23.0127C52.12 22.1334 51.8603 21.2736 51.3732 20.5416C50.8862 19.8095 50.1935 19.2378 49.3824 18.8982C48.5713 18.5587 47.6779 18.4665 46.8146 18.6333C45.9512 18.8001 45.1565 19.2185 44.5302 19.8357C43.904 20.4529 43.4741 21.2415 43.2949 22.1024C43.1156 22.9632 43.1947 23.8579 43.5225 24.6738C43.8502 25.4897 44.4119 26.1906 45.1368 26.6883Z",
                                fill: "white"
                            })]
                        })]
                    })
                };
            var N = n(25560),
                T = n(5958),
                W = n.n(T);
            let A = () => (0, c.jsxs)("svg", {
                width: "66",
                height: "76",
                viewBox: "0 0 66 76",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: [(0, c.jsx)("path", {
                    d: "M32.935 0C14.779 0 0 14.779 0 32.939C0 49.877 12.851 63.869 29.316 65.671V72.381C29.316 72.958 29.455 73.527 29.719 74.04C29.984 74.553 30.367 74.994 30.837 75.329C31.307 75.664 31.851 75.881 32.422 75.963C32.993 76.045 33.576 75.989 34.121 75.8C34.444 75.688 42.128 72.978 49.866 66.423C60.262 57.616 65.79 46.043 65.87 32.933C65.87 14.778 51.095 0 32.935 0Z",
                    fill: "#008FFF"
                }), (0, c.jsx)("path", {
                    d: "M14.0446 33.7847C14.0446 44.1381 22.5668 52.5686 33.0429 52.5686C43.519 52.5686 52.0443 44.1381 52.0443 33.7847H45.2022C45.2022 40.3679 39.7474 45.7235 33.0429 45.7235C26.3384 45.7235 20.8837 40.3679 20.8837 33.7847H14.0446Z",
                    fill: "white"
                }), (0, c.jsx)("path", {
                    d: "M35.5049 19.329C34.779 18.8323 33.9225 18.5614 33.043 18.5504C31.8532 18.544 30.7095 19.0101 29.8629 19.8461C29.0163 20.6821 28.536 21.8199 28.5275 23.0096C28.5275 23.8892 28.7877 24.7491 29.2752 25.4812C29.7627 26.2132 30.456 26.7848 31.2675 27.1239C32.0791 27.463 32.9728 27.5545 33.8362 27.3869C34.6997 27.2195 35.4944 26.8002 36.1202 26.1822C36.746 25.5642 37.1751 24.7748 37.3534 23.9136C37.5318 23.0523 37.4514 22.1575 37.1226 21.3417C36.7937 20.526 36.2309 19.8257 35.5049 19.329Z",
                    fill: "white"
                }), (0, c.jsx)("path", {
                    d: "M20.949 19.3326C20.2241 18.835 19.3682 18.5629 18.4891 18.5504C17.298 18.5421 16.1524 19.0073 15.3043 19.8434C14.4561 20.6797 13.9747 21.8186 13.9662 23.0097C13.9663 23.8889 14.2262 24.7486 14.7135 25.4804C15.2007 26.2123 15.8934 26.7838 16.7046 27.1232C17.5158 27.4625 18.4091 27.5544 19.2723 27.3875C20.1356 27.2204 20.9302 26.8021 21.5563 26.1848C22.1824 25.5675 22.6121 24.7788 22.7913 23.918C22.9704 23.0572 22.8911 22.1627 22.5634 21.3468C22.2355 20.531 21.6739 19.8301 20.949 19.3326Z",
                    fill: "white"
                }), (0, c.jsx)("path", {
                    d: "M45.1367 26.6882C45.8616 27.1858 46.7176 27.4579 47.5968 27.4705C48.7872 27.4792 49.9324 27.0118 50.7805 26.1764C51.6287 25.3411 52.1103 24.2031 52.1197 23.0126C52.1199 22.1333 51.8602 21.2736 51.3731 20.5415C50.8861 19.8094 50.1934 19.2377 49.3823 18.8981C48.5712 18.5586 47.6777 18.4664 46.8145 18.6332C45.9511 18.8001 45.1563 19.2184 44.5301 19.8356C43.9039 20.4529 43.474 21.2414 43.2947 22.1023C43.1155 22.9631 43.1946 23.8578 43.5224 24.6737C43.8501 25.4896 44.4117 26.1906 45.1367 26.6882Z",
                    fill: "white"
                })]
            });
            var D = n(60358);
            let B = () => {
                let [e, t] = (0, u.useState)(!1), [n, s] = (0, u.useState)(!1), {
                    width: i,
                    height: a
                } = (0, D.i)(), r = e => ({
                    left: i / 2 + 5 * Math.random() - 2.5,
                    top: -(76 * e),
                    width: 76,
                    height: 76,
                    rotate: 360 * Math.random(),
                    shape: "circle",
                    density: .5 * Math.random() + .5,
                    friction: .85,
                    restitution: .15,
                    initialImpulse: [5 * Math.random() - 2.5, 155],
                    icon: A,
                    bullet: !0
                }), o = Array.from({
                    length: 80
                }).map((e, t) => r(t));
                if ((0, u.useEffect)(() => {
                        let e = () => {
                            s(!1), setTimeout(() => {
                                s(!0)
                            }, 1e3)
                        };
                        return e(), window.addEventListener("resize", e), () => {
                            window.removeEventListener("resize", e)
                        }
                    }, []), W() && n) return (0, c.jsx)("div", {
                    style: {
                        pointerEvents: e ? "auto" : "none",
                        zIndex: "var(--max-z-index)",
                        position: "fixed",
                        inset: 0,
                        overflow: "hidden"
                    },
                    onClick: () => {
                        t(e => !e)
                    },
                    children: (0, c.jsxs)(N.World, {
                        width: i,
                        height: a,
                        gravity: [0, 16],
                        enclosed: !1,
                        enclosureThickness: 0,
                        children: [!e && (0, c.jsxs)(c.Fragment, {
                            children: [(0, c.jsx)(N.Item, {
                                fixed: !0,
                                top: a,
                                left: 0,
                                height: 100,
                                width: i,
                                children: (0, c.jsx)("div", {
                                    style: {
                                        width: "100%",
                                        height: "100%"
                                    }
                                })
                            }, "".concat(i, "x").concat(a)), (0, c.jsx)(N.Item, {
                                fixed: !0,
                                top: 0,
                                left: -100,
                                height: a,
                                width: 100,
                                children: (0, c.jsx)("div", {
                                    style: {
                                        width: "100%",
                                        height: "100%",
                                        background: "red"
                                    }
                                })
                            }, "left-wall-".concat(a)), (0, c.jsx)(N.Item, {
                                fixed: !0,
                                top: 0,
                                left: i,
                                height: a,
                                width: 100,
                                children: (0, c.jsx)("div", {
                                    style: {
                                        width: "100%",
                                        height: "100%"
                                    }
                                })
                            }, "right-wall-".concat(a, "x").concat(i))]
                        }), o.map((e, t) => (0, c.jsx)(N.Item, { ...e,
                            children: (0, c.jsx)("div", {
                                children: (0, c.jsx)(e.icon, {})
                            })
                        }, t))]
                    })
                })
            };
            var R = n(76018);
            let P = Object.entries({
                    "Adding Friends": [{
                        label: "Accept Request",
                        src: "/sounds/honk/Adding Friends/friend request button accept.wav",
                        waveform: "short"
                    }, {
                        label: "Decline Request",
                        src: "/sounds/honk/Adding Friends/friend request button decline.wav",
                        waveform: "double"
                    }, {
                        label: "Request Sent",
                        src: "/sounds/honk/Adding Friends/friend request button request.wav",
                        waveform: "short"
                    }, {
                        label: "Request Accepted",
                        src: "/sounds/honk/Adding Friends/friend request notification accept.wav",
                        waveform: "triple"
                    }, {
                        label: "Request Declined",
                        src: "/sounds/honk/Adding Friends/friend request notification request.wav",
                        waveform: "triple"
                    }],
                    Alerts: [{
                        label: "Alert A",
                        src: "/sounds/honk/Alerts/alert a.wav",
                        waveform: "triple"
                    }, {
                        label: "Alert B",
                        src: "/sounds/honk/Alerts/alert b.wav",
                        waveform: "song"
                    }, {
                        label: "Alert C",
                        src: "/sounds/honk/Alerts/alert c.wav",
                        waveform: "double"
                    }, {
                        label: "Alert D",
                        src: "/sounds/honk/Alerts/alert d.wav",
                        waveform: "triple"
                    }, {
                        label: "Alert E",
                        src: "/sounds/honk/Alerts/alert e.wav",
                        waveform: "short"
                    }, {
                        label: "Tada",
                        src: "/sounds/honk/Alerts/honk-tada.wav",
                        waveform: "triple"
                    }],
                    "Block & Report": [{
                        label: "Block A",
                        src: "/sounds/honk/Block & Report/block a.wav",
                        waveform: "short"
                    }, {
                        label: "Block B",
                        src: "/sounds/honk/Block & Report/block b.wav",
                        waveform: "long"
                    }, {
                        label: "Report",
                        src: "/sounds/honk/Block & Report/report.wav",
                        waveform: "short"
                    }],
                    Chat: [{
                        label: "Change Theme",
                        src: "/sounds/honk/Chat/change theme.wav",
                        waveform: "long"
                    }, {
                        label: "Presence A",
                        src: "/sounds/honk/Chat/chat presence a.wav",
                        waveform: "short"
                    }, {
                        label: "Presence B",
                        src: "/sounds/honk/Chat/chat presence b.wav",
                        waveform: "short"
                    }, {
                        label: "Send Video",
                        src: "/sounds/honk/Chat/honk-video-send-notification.wav",
                        waveform: "triple"
                    }, {
                        label: "Start Video",
                        src: "/sounds/honk/Chat/honk-video-start-notification.wav",
                        waveform: "double"
                    }, {
                        label: "Watch Video",
                        src: "/sounds/honk/Chat/honk-video-watch-notification.wav",
                        waveform: "short"
                    }, {
                        label: "Photo Notification",
                        src: "/sounds/honk/Chat/photo-push-notification.wav",
                        waveform: "triple"
                    }, {
                        label: "Clear",
                        src: "/sounds/honk/Chat/they clear.wav",
                        waveform: "long"
                    }, {
                        label: "Play Audio",
                        src: "/sounds/honk/Chat/they play audio message.wav",
                        waveform: "triple"
                    }, {
                        label: "Record Audio",
                        src: "/sounds/honk/Chat/they record audio message.wav",
                        waveform: "double"
                    }, {
                        label: "Screenshot",
                        src: "/sounds/honk/Chat/they screenshot.wav",
                        waveform: "short"
                    }, {
                        label: "Type Space",
                        src: "/sounds/honk/Chat/they type space.wav",
                        waveform: "long"
                    }, {
                        label: "Typing",
                        src: "/sounds/honk/Chat/they type.wav",
                        waveform: "long"
                    }, {
                        label: "Typing Indicator",
                        src: "/sounds/honk/Chat/typing indicator.wav",
                        waveform: "triple"
                    }, {
                        label: "Typing Push",
                        src: "/sounds/honk/Chat/typing push notification.wav",
                        waveform: "double"
                    }],
                    Compliments: [{
                        label: "Moment",
                        src: "/sounds/honk/Compliments/compliment-moment.wav",
                        waveform: "song"
                    }, {
                        label: "Receive",
                        src: "/sounds/honk/Compliments/compliments-receive.wav",
                        waveform: "triple"
                    }, {
                        label: "Send",
                        src: "/sounds/honk/Compliments/compliments-send.wav",
                        waveform: "double"
                    }],
                    Games: [{
                        label: "Game Lose",
                        src: "/sounds/honk/Games/honk-game-lose.wav",
                        waveform: "triple"
                    }, {
                        label: "Game Notification",
                        src: "/sounds/honk/Games/honk-game-notification.wav",
                        waveform: "double"
                    }, {
                        label: "Game Win",
                        src: "/sounds/honk/Games/honk-game-win.wav",
                        waveform: "song"
                    }],
                    Gems: [{
                        label: "Claim",
                        src: "/sounds/honk/Gems/honk-gems-claim.wav",
                        waveform: "triple"
                    }, {
                        label: "Misc 1",
                        src: "/sounds/honk/Gems/honk-gems-misc-1.wav",
                        waveform: "short"
                    }, {
                        label: "Misc 2",
                        src: "/sounds/honk/Gems/honk-gems-misc-2.wav",
                        waveform: "double"
                    }, {
                        label: "Misc 3",
                        src: "/sounds/honk/Gems/honk-gems-misc-3.wav",
                        waveform: "song"
                    }, {
                        label: "Receive",
                        src: "/sounds/honk/Gems/honk-gems-receive.wav",
                        waveform: "triple"
                    }, {
                        label: "Use",
                        src: "/sounds/honk/Gems/honk-gems-use.wav",
                        waveform: "double"
                    }],
                    "Navigation/Toggles": [{
                        label: "Status",
                        src: "/sounds/honk/Navigation & Toggles/honk-status.wav",
                        waveform: "short"
                    }, {
                        label: "Add Friends A",
                        src: "/sounds/honk/Navigation & Toggles/nav add friends a.wav",
                        waveform: "triple"
                    }, {
                        label: "Add Friends B",
                        src: "/sounds/honk/Navigation & Toggles/nav add friends b.wav",
                        waveform: "double"
                    }, {
                        label: "Chat A",
                        src: "/sounds/honk/Navigation & Toggles/nav chat a.wav",
                        waveform: "long"
                    }, {
                        label: "Chat B",
                        src: "/sounds/honk/Navigation & Toggles/nav chat b.wav",
                        waveform: "short"
                    }, {
                        label: "Minor A",
                        src: "/sounds/honk/Navigation & Toggles/nav minor a.wav",
                        waveform: "long"
                    }, {
                        label: "Minor B",
                        src: "/sounds/honk/Navigation & Toggles/nav minor b.wav",
                        waveform: "long"
                    }, {
                        label: "Toggle A",
                        src: "/sounds/honk/Navigation & Toggles/toggle a.wav",
                        waveform: "double"
                    }, {
                        label: "Toggle B",
                        src: "/sounds/honk/Navigation & Toggles/toggle b.wav",
                        waveform: "double"
                    }, {
                        label: "Toggle Minor A",
                        src: "/sounds/honk/Navigation & Toggles/toggle minor a.wav",
                        waveform: "long"
                    }, {
                        label: "Toggle Minor B",
                        src: "/sounds/honk/Navigation & Toggles/toggle minor b.wav",
                        waveform: "long"
                    }, {
                        label: "UI Confirmation",
                        src: "/sounds/honk/Navigation & Toggles/ui confirmation.wav",
                        waveform: "triple"
                    }, {
                        label: "UI Error",
                        src: "/sounds/honk/Navigation & Toggles/ui error.wav",
                        waveform: "long"
                    }, {
                        label: "UI Click",
                        src: "/sounds/honk/Navigation & Toggles/ui general click.wav",
                        waveform: "double"
                    }],
                    Search: [{
                        label: "Search A",
                        src: "/sounds/honk/Search/search a.wav",
                        waveform: "short"
                    }, {
                        label: "Search B",
                        src: "/sounds/honk/Search/search b.wav",
                        waveform: "long"
                    }],
                    Talk: [{
                        label: "Realtime Audio Question C",
                        src: "/sounds/honk/Talk/honk-realtime-audio-question-c.wav",
                        waveform: "long"
                    }, {
                        label: "Call End",
                        src: "/sounds/honk/Talk/lets-talk-call-end.wav",
                        waveform: "triple"
                    }, {
                        label: "Call Start",
                        src: "/sounds/honk/Talk/lets-talk-call-start.wav",
                        waveform: "short"
                    }, {
                        label: "Outgoing Request",
                        src: "/sounds/honk/Talk/lets-talk-outgoing-request.wav",
                        waveform: "triple"
                    }, {
                        label: "Push Notification",
                        src: "/sounds/honk/Talk/lets-talk-push-notification.wav",
                        waveform: "double"
                    }]
                }).flatMap(e => {
                    let [t, n] = e;
                    return n.map(e => ({ ...e,
                        kind: t
                    }))
                }),
                O = e => 3 * e - 1.5,
                z = e => {
                    let {
                        bars: t,
                        live: n
                    } = e;
                    return (0, c.jsx)("svg", {
                        width: O(t.length),
                        height: 28,
                        viewBox: "0 0 ".concat(O(t.length), " ").concat(28),
                        "aria-hidden": !0,
                        children: t.map((e, s) => {
                            let i = Math.max(0, (28 * e - 1.5) / 2),
                                a = .75 + 3 * s;
                            return (0, c.jsx)("path", {
                                d: "M".concat(a, " ").concat(+(14 - i).toFixed(2), "V").concat(+(14 + i).toFixed(2)),
                                stroke: "currentColor",
                                strokeWidth: 1.5,
                                strokeLinecap: "round",
                                style: n ? {
                                    "--at": s / t.length
                                } : void 0
                            }, s)
                        })
                    })
                },
                U = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                };
            var G = n(77918);
            let q = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                X = e => new Promise(t => setTimeout(t, e)),
                Y = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                J = e => new Promise(t => setTimeout(t, e)),
                Q = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                K = e => new Promise(t => setTimeout(t, e));
            var $ = n(88870),
                ee = n(45880);
            let et = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                en = e => new Promise(t => setTimeout(t, e)),
                es = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                ei = e => {
                    let {
                        label: t,
                        defaultChecked: n
                    } = e;
                    return (0, c.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            fontSize: "0.8125rem",
                            color: "#555"
                        },
                        children: [(0, c.jsx)("span", {
                            children: t
                        }), (0, c.jsx)("div", {
                            style: {
                                width: 32,
                                height: 18,
                                borderRadius: 9,
                                backgroundColor: n ? "#4DAFFF" : "#ddd",
                                position: "relative",
                                transition: "background-color 0.2s ease"
                            },
                            children: (0, c.jsx)("div", {
                                style: {
                                    width: 14,
                                    height: 14,
                                    borderRadius: 7,
                                    backgroundColor: "#fff",
                                    position: "absolute",
                                    top: 2,
                                    left: n ? 16 : 2,
                                    boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                                    transition: "left 0.2s ease"
                                }
                            })
                        })]
                    })
                },
                ea = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                er = e => new Promise(t => setTimeout(t, e)),
                eo = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                eC = e => new Promise(t => setTimeout(t, e));
            var el = n(3533);
            let ed = {
                    type: "spring",
                    stiffness: 400,
                    damping: 30
                },
                ec = e => new Promise(t => setTimeout(t, e)),
                eh = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                eu = {
                    type: "spring",
                    mass: 2,
                    stiffness: 600,
                    damping: 40,
                    restDelta: 1e-4
                },
                ep = "M12 2.5L14.09 8.26L20.18 8.64L15.55 12.74L17.07 18.64L12 15.4L6.93 18.64L8.45 12.74L3.82 8.64L9.91 8.26L12 2.5Z",
                em = e => {
                    let {
                        index: t,
                        isFilled: n,
                        isCurrentlyFilling: s,
                        isHovering: i
                    } = e, a = "starBloom-".concat(t);
                    return (0, c.jsxs)(h.E.svg, {
                        width: 28,
                        height: 28,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        style: {
                            overflow: "visible"
                        },
                        animate: {
                            scale: s ? 1.2 : i && !n ? 1.05 : 1
                        },
                        transition: s ? eu : eh,
                        children: [(0, c.jsx)("defs", {
                            children: (0, c.jsx)("clipPath", {
                                id: a,
                                children: (0, c.jsx)(h.E.circle, {
                                    cx: "12",
                                    cy: "12",
                                    initial: {
                                        r: 0
                                    },
                                    animate: {
                                        r: n ? 14 : 0
                                    },
                                    transition: {
                                        duration: .4,
                                        ease: [.22, 1, .36, 1]
                                    }
                                })
                            })
                        }), (0, c.jsx)("path", {
                            d: ep,
                            fill: "#E5E5E5"
                        }), (0, c.jsx)(h.E.path, {
                            d: ep,
                            fill: "#FFD60A",
                            clipPath: "url(#".concat(a, ")"),
                            style: {
                                filter: "url(#starGlow)"
                            }
                        }), (0, c.jsx)("defs", {
                            children: (0, c.jsxs)("filter", {
                                id: "starGlow",
                                x: "-20%",
                                y: "-20%",
                                width: "140%",
                                height: "140%",
                                children: [(0, c.jsx)("feGaussianBlur", {
                                    stdDeviation: "0.5",
                                    result: "blur"
                                }), (0, c.jsxs)("feMerge", {
                                    children: [(0, c.jsx)("feMergeNode", { in: "blur"
                                    }), (0, c.jsx)("feMergeNode", { in: "SourceGraphic"
                                    })]
                                })]
                            })
                        })]
                    })
                },
                ef = e => new Promise(t => setTimeout(t, e)),
                eg = {
                    type: "spring",
                    stiffness: 500,
                    damping: 35
                },
                ex = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                ev = e => new Promise(t => setTimeout(t, e)),
                ey = {
                    type: "spring",
                    stiffness: 500,
                    damping: 35
                },
                ew = {
                    type: "spring",
                    stiffness: 400,
                    damping: 25
                },
                ek = e => Array.from({
                    length: e
                }, (t, n) => ({
                    id: n,
                    angle: n / e * 360 + 30 * Math.random(),
                    distance: 8 + 12 * Math.random(),
                    size: 2 + 2 * Math.random(),
                    delay: .1 * Math.random()
                })),
                ej = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                eL = e => new Promise(t => setTimeout(t, e)),
                eM = {
                    placeholder: (0, c.jsx)(e => {
                        let {
                            children: t
                        } = e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsx)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: "1rem"
                                },
                                children: t || "To be animated"
                            })
                        })
                    }, {}),
                    simplicity: (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(0);
                        return (0, u.useEffect)(() => {
                            let e = setInterval(() => {
                                t(e => (e + 1) % 6)
                            }, 1e3);
                            return () => clearInterval(e)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsx)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: "1rem",
                                    padding: "1rem 0"
                                },
                                children: (0, c.jsx)("svg", {
                                    width: "478",
                                    height: "220",
                                    viewBox: "0 0 478 220",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: (0, c.jsxs)(h.E.g, {
                                        animate: {
                                            scale: 2 - 1 / 3 * Math.min(0 === e ? 3 : e, 3),
                                            originX: 0,
                                            originY: 0,
                                            transition: {
                                                duration: .5,
                                                ease: "easeInOut"
                                            }
                                        },
                                        children: [(0, c.jsxs)("g", {
                                            children: [(0, c.jsx)(h.E.path, {
                                                variants: k,
                                                transition: y,
                                                d: "M104 11H112M120 11H112M112 11V50H120",
                                                stroke: "#3C81F7",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                animate: {
                                                    opacity: e >= 2 ? [1, 1] : 0,
                                                    pathLength: e >= 2 ? [0, 1] : 1,
                                                    pathOffset: 0,
                                                    transition: w
                                                }
                                            }), (0, c.jsx)(h.E.path, {
                                                variants: k,
                                                transition: y,
                                                d: "M220 50H228M236 50H228M228 50V171M228 171H236M228 171V211H236",
                                                stroke: "#3C81F7",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                animate: {
                                                    opacity: e >= 3 ? [1, 1] : 0,
                                                    pathLength: e >= 3 ? [0, 1] : 1,
                                                    pathOffset: 0,
                                                    transition: w
                                                }
                                            }), (0, c.jsx)(h.E.path, {
                                                variants: k,
                                                transition: y,
                                                d: "M296 211H304H312",
                                                stroke: "#3C81F7",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                animate: {
                                                    opacity: e >= 4 ? [1, 1] : 0,
                                                    pathLength: e >= 4 ? [0, 1] : 1,
                                                    pathOffset: 0,
                                                    transition: w
                                                }
                                            }), (0, c.jsx)(h.E.path, {
                                                variants: k,
                                                transition: y,
                                                d: "M303 171H311H319",
                                                stroke: "#3C81F7",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                animate: {
                                                    opacity: e >= 4 ? [1, 1] : 0,
                                                    pathLength: e >= 4 ? [0, 1] : 1,
                                                    pathOffset: 0,
                                                    transition: w
                                                }
                                            }), (0, c.jsx)(h.E.path, {
                                                variants: k,
                                                transition: y,
                                                d: "M296 50H304M312 50H304M304 50V91M304 91H312M304 91V131H312",
                                                stroke: "#3C81F7",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                animate: {
                                                    opacity: e >= 4 ? [1, 1] : 0,
                                                    pathLength: e >= 4 ? [0, 1] : 1,
                                                    pathOffset: 0,
                                                    transition: w
                                                }
                                            })]
                                        }), (0, c.jsxs)(h.E.g, {
                                            children: [(0, c.jsx)(h.E.path, {
                                                animate: e >= 1 ? "show" : "hidden",
                                                variants: k,
                                                transition: y,
                                                d: "M6.72159 7.43821C6.66525 6.95762 6.43655 6.5831 6.03551 6.31463C5.63778 6.04616 5.14063 5.91193 4.54403 5.91193C4.11316 5.91193 3.73864 5.98153 3.42045 6.12074C3.10559 6.25663 2.86032 6.44389 2.68466 6.68253C2.509 6.92116 2.42116 7.19129 2.42116 7.4929C2.41785 7.74811 2.47751 7.96686 2.60014 8.14915C2.72277 8.33144 2.88021 8.4839 3.07244 8.60653C3.26799 8.72585 3.47514 8.82528 3.69389 8.90483C3.91264 8.98437 4.11979 9.04901 4.31534 9.09872L5.32955 9.36719C5.62784 9.4401 5.94437 9.54285 6.27912 9.67543C6.61719 9.808 6.93206 9.98201 7.22372 10.1974C7.5187 10.4129 7.759 10.6847 7.9446 11.0128C8.13352 11.3409 8.22798 11.7386 8.22798 12.206C8.22798 12.7727 8.08215 13.2798 7.79048 13.7273C7.49882 14.1714 7.07457 14.5244 6.51776 14.7862C5.96094 15.0447 5.28646 15.174 4.49432 15.174C3.74858 15.174 3.10062 15.0547 2.55043 14.8161C2.00355 14.5774 1.57434 14.241 1.26278 13.8068C0.954545 13.3693 0.782197 12.8539 0.745739 12.2607H2.18253C2.21236 12.6352 2.33499 12.9467 2.55043 13.1953C2.76918 13.4406 3.04759 13.6229 3.38565 13.7422C3.72372 13.8615 4.09162 13.9212 4.48935 13.9212C4.9401 13.9212 5.34115 13.8499 5.69247 13.7074C6.04711 13.5616 6.32718 13.3594 6.53267 13.1009C6.73816 12.839 6.84091 12.5357 6.84091 12.1911C6.84091 11.8729 6.75142 11.6143 6.57244 11.4155C6.39347 11.2133 6.15483 11.0492 5.85653 10.9233C5.56155 10.794 5.23343 10.6813 4.87216 10.5852L3.64915 10.2422C2.84044 10.0168 2.20076 9.69034 1.73011 9.26278C1.25947 8.83523 1.02415 8.27178 1.02415 7.57244C1.02415 6.99242 1.18158 6.48698 1.49645 6.05611C1.81132 5.62192 2.23722 5.28385 2.77415 5.0419C3.31108 4.79995 3.91264 4.67898 4.57884 4.67898C5.25497 4.67898 5.85322 4.7983 6.37358 5.03693C6.89725 5.27557 7.3099 5.60369 7.61151 6.02131C7.91643 6.43561 8.07552 6.90791 8.08878 7.43821H6.72159ZM9.92154 17.8636V7.36364H11.244V8.59162H11.3732C11.4627 8.44247 11.587 8.26515 11.7461 8.05966C11.9052 7.85085 12.1289 7.6669 12.4173 7.50781C12.7056 7.34541 13.0918 7.2642 13.5757 7.2642C14.2021 7.2642 14.7572 7.42164 15.2411 7.73651C15.7284 8.05137 16.1095 8.50379 16.3846 9.09375C16.663 9.6804 16.8022 10.383 16.8022 11.2017C16.8022 12.017 16.6647 12.7197 16.3896 13.3097C16.1145 13.8996 15.735 14.3554 15.2511 14.6768C14.7705 14.995 14.217 15.1541 13.5906 15.1541C13.1166 15.1541 12.7321 15.0746 12.4372 14.9155C12.1455 14.7564 11.9168 14.5724 11.7511 14.3636C11.5887 14.1515 11.4627 13.9692 11.3732 13.8168H11.2838V17.8636H9.92154ZM11.2589 11.1818C11.2589 11.7353 11.3384 12.2209 11.4975 12.6385C11.6599 13.0561 11.8936 13.3826 12.1985 13.6179C12.5068 13.8532 12.883 13.9709 13.3271 13.9709C13.7911 13.9709 14.1789 13.8482 14.4904 13.603C14.802 13.3577 15.0357 13.0246 15.1914 12.6037C15.3505 12.1795 15.4301 11.7055 15.4301 11.1818C15.4301 10.6648 15.3522 10.2008 15.1964 9.78977C15.0406 9.37547 14.807 9.04735 14.4954 8.8054C14.1839 8.56345 13.7944 8.44247 13.3271 8.44247C12.8763 8.44247 12.4968 8.55682 12.1886 8.78551C11.8837 9.0142 11.6517 9.33404 11.4926 9.74503C11.3368 10.156 11.2589 10.6349 11.2589 11.1818ZM19.7934 4.81818V15H18.4312V4.81818H19.7934ZM23.9914 15.174C23.5075 15.174 23.0683 15.0829 22.6739 14.9006C22.2828 14.7183 21.9729 14.4548 21.7442 14.1101C21.5155 13.7621 21.4012 13.3378 21.4012 12.8374C21.4012 12.4032 21.4857 12.0485 21.6547 11.7734C21.8237 11.495 22.0491 11.2763 22.3309 11.1172C22.6159 10.9581 22.9324 10.8388 23.2804 10.7592C23.6318 10.6797 23.9864 10.6167 24.3443 10.5703C24.805 10.514 25.1779 10.4692 25.463 10.4361C25.7513 10.4029 25.9601 10.3482 26.0894 10.272C26.222 10.1925 26.2882 10.0616 26.2882 9.87926V9.83949C26.2882 9.38542 26.1623 9.03243 25.9104 8.78054C25.6585 8.52865 25.279 8.4027 24.7719 8.4027C24.2482 8.4027 23.8356 8.51705 23.534 8.74574C23.2357 8.97443 23.0285 9.22633 22.9125 9.50142L21.6299 9.14844C21.8088 8.68442 22.0607 8.31487 22.3855 8.03977C22.7103 7.76468 23.0766 7.56747 23.4843 7.44815C23.8952 7.32552 24.3145 7.2642 24.7421 7.2642C25.0238 7.2642 25.332 7.29735 25.6668 7.36364C26.0015 7.42992 26.3181 7.55587 26.6164 7.74148C26.918 7.92708 27.1649 8.19721 27.3571 8.55185C27.5527 8.90317 27.6505 9.36719 27.6505 9.94389V15H26.3131V13.9609H26.2534C26.1639 14.1399 26.0247 14.3239 25.8358 14.5128C25.6469 14.6984 25.4 14.8558 25.0951 14.9851C24.7901 15.111 24.4222 15.174 23.9914 15.174ZM24.2549 14.0355C24.689 14.0355 25.0569 13.951 25.3586 13.782C25.6635 13.6096 25.8955 13.3875 26.0546 13.1158C26.2137 12.8407 26.2932 12.549 26.2932 12.2408V11.2216C26.2402 11.2779 26.1341 11.3293 25.975 11.3757C25.8193 11.4188 25.6403 11.4586 25.4381 11.495C25.2359 11.5282 25.0387 11.5563 24.8465 11.5795C24.6576 11.6027 24.5001 11.6226 24.3742 11.6392C24.0825 11.679 23.8124 11.742 23.5638 11.8281C23.3152 11.9143 23.1164 12.0402 22.9672 12.206C22.8181 12.3717 22.7435 12.5937 22.7435 12.8722C22.7435 13.2566 22.886 13.5466 23.1711 13.7422C23.4561 13.9377 23.8174 14.0355 24.2549 14.0355ZM35.2105 9.16832L33.9775 9.43182C33.9179 9.25616 33.8251 9.08878 33.6991 8.92969C33.5765 8.76728 33.4091 8.63471 33.197 8.53196C32.9882 8.42921 32.723 8.37784 32.4015 8.37784C31.964 8.37784 31.5978 8.47727 31.3028 8.67614C31.0112 8.87169 30.8653 9.12358 30.8653 9.43182C30.8653 9.7036 30.9648 9.92069 31.1636 10.0831C31.3625 10.2422 31.6773 10.3731 32.1082 10.4759L33.2915 10.7543C33.9875 10.92 34.5045 11.1719 34.8426 11.5099C35.184 11.848 35.3547 12.2855 35.3547 12.8224C35.3547 13.2732 35.2254 13.6742 34.9669 14.0256C34.7084 14.3769 34.3487 14.6536 33.888 14.8558C33.4307 15.058 32.897 15.1591 32.2872 15.1591C31.4619 15.1591 30.7858 14.9818 30.2588 14.6271C29.7318 14.2692 29.4037 13.7588 29.2744 13.0959L30.5819 12.8473C30.6781 13.2384 30.8686 13.5334 31.1537 13.7322C31.442 13.9278 31.8149 14.0256 32.2723 14.0256C32.786 14.0256 33.1937 13.9179 33.4953 13.7024C33.8002 13.487 33.9527 13.2251 33.9527 12.9169C33.9527 12.665 33.8615 12.4545 33.6792 12.2855C33.5003 12.1165 33.2252 11.9889 32.854 11.9027L31.5713 11.6143C30.862 11.4519 30.34 11.1934 30.0052 10.8388C29.6705 10.4841 29.5031 10.04 29.5031 9.50639C29.5031 9.06226 29.6274 8.67282 29.876 8.33807C30.1246 8 30.4659 7.73651 30.9001 7.54758C31.3376 7.35866 31.8364 7.2642 32.3966 7.2642C33.192 7.2642 33.8184 7.43821 34.2758 7.78622C34.7332 8.13092 35.0448 8.59162 35.2105 9.16832ZM38.3085 10.4411V15H36.9463V4.81818H38.2936V8.58665H38.393C38.572 8.18229 38.8438 7.8608 39.2084 7.62216C39.573 7.38352 40.0519 7.2642 40.6452 7.2642C41.1688 7.2642 41.6262 7.37027 42.0173 7.58239C42.4117 7.79451 42.7167 8.11435 42.9321 8.5419C43.1509 8.96615 43.2602 9.50142 43.2602 10.1477V15H41.898V10.2869C41.898 9.70691 41.7489 9.25781 41.4506 8.93963C41.1523 8.61813 40.738 8.45739 40.2077 8.45739C39.8431 8.45739 39.5166 8.53527 39.2283 8.69105C38.9432 8.84683 38.7178 9.07221 38.5521 9.36719C38.3897 9.66217 38.3085 10.0201 38.3085 10.4411ZM54.6267 7.43821C54.5704 6.95762 54.3417 6.5831 53.9407 6.31463C53.5429 6.04616 53.0458 5.91193 52.4492 5.91193C52.0183 5.91193 51.6438 5.98153 51.3256 6.12074C51.0107 6.25663 50.7655 6.44389 50.5898 6.68253C50.4142 6.92116 50.3263 7.19129 50.3263 7.4929C50.323 7.74811 50.3827 7.96686 50.5053 8.14915C50.6279 8.33144 50.7854 8.4839 50.9776 8.60653C51.1731 8.72585 51.3803 8.82528 51.599 8.90483C51.8178 8.98437 52.0249 9.04901 52.2205 9.09872L53.2347 9.36719C53.533 9.4401 53.8495 9.54285 54.1843 9.67543C54.5223 9.808 54.8372 9.98201 55.1289 10.1974C55.4239 10.4129 55.6642 10.6847 55.8498 11.0128C56.0387 11.3409 56.1331 11.7386 56.1331 12.206C56.1331 12.7727 55.9873 13.2798 55.6956 13.7273C55.404 14.1714 54.9797 14.5244 54.4229 14.7862C53.8661 15.0447 53.1916 15.174 52.3995 15.174C51.6537 15.174 51.0058 15.0547 50.4556 14.8161C49.9087 14.5774 49.4795 14.241 49.1679 13.8068C48.8597 13.3693 48.6874 12.8539 48.6509 12.2607H50.0877C50.1175 12.6352 50.2401 12.9467 50.4556 13.1953C50.6743 13.4406 50.9527 13.6229 51.2908 13.7422C51.6289 13.8615 51.9968 13.9212 52.3945 13.9212C52.8453 13.9212 53.2463 13.8499 53.5976 13.7074C53.9523 13.5616 54.2323 13.3594 54.4378 13.1009C54.6433 12.839 54.7461 12.5357 54.7461 12.1911C54.7461 11.8729 54.6566 11.6143 54.4776 11.4155C54.2986 11.2133 54.06 11.0492 53.7617 10.9233C53.4667 10.794 53.1386 10.6813 52.7773 10.5852L51.5543 10.2422C50.7456 10.0168 50.1059 9.69034 49.6353 9.26278C49.1646 8.83523 48.9293 8.27178 48.9293 7.57244C48.9293 6.99242 49.0867 6.48698 49.4016 6.05611C49.7165 5.62192 50.1424 5.28385 50.6793 5.0419C51.2162 4.79995 51.8178 4.67898 52.484 4.67898C53.1601 4.67898 53.7584 4.7983 54.2787 5.03693C54.8024 5.27557 55.2151 5.60369 55.5167 6.02131C55.8216 6.43561 55.9807 6.90791 55.9939 7.43821H54.6267ZM60.9986 15.1591C60.2694 15.1591 59.6413 14.9901 59.1143 14.652C58.5873 14.3139 58.183 13.8482 57.9013 13.255C57.6195 12.6617 57.4787 11.9839 57.4787 11.2216C57.4787 10.4427 57.6229 9.75663 57.9112 9.16335C58.2029 8.57008 58.6106 8.10606 59.1342 7.77131C59.6579 7.43324 60.2727 7.2642 60.9787 7.2642C61.5421 7.2642 62.0459 7.36861 62.49 7.57741C62.9342 7.78291 63.2954 8.07292 63.5739 8.44744C63.8523 8.82197 64.0213 9.25947 64.081 9.75994H62.7436C62.6607 9.4053 62.4718 9.09706 62.1768 8.83523C61.8852 8.57008 61.4941 8.4375 61.0035 8.4375C60.5727 8.4375 60.1948 8.55019 59.87 8.77557C59.5485 9.00095 59.2966 9.31913 59.1143 9.73011C58.9354 10.1411 58.8459 10.625 58.8459 11.1818C58.8459 11.7519 58.9337 12.2457 59.1094 12.6634C59.2883 13.081 59.5386 13.4058 59.8601 13.6378C60.1849 13.8665 60.566 13.9808 61.0035 13.9808C61.2952 13.9808 61.5587 13.9278 61.794 13.8217C62.0327 13.7157 62.2332 13.5649 62.3956 13.3693C62.5613 13.1705 62.6773 12.9335 62.7436 12.6584H64.081C64.0213 13.1357 63.8589 13.5632 63.5937 13.9411C63.3286 14.3156 62.9756 14.6122 62.5348 14.831C62.0973 15.0497 61.5852 15.1591 60.9986 15.1591ZM65.6254 15V7.36364H66.9428V8.55185H67.0224C67.1583 8.15412 67.4052 7.83759 67.7632 7.60227C68.1211 7.36364 68.5271 7.24432 68.9812 7.24432C69.19 7.24432 69.3756 7.26918 69.538 7.31889C69.7004 7.36861 69.8429 7.43655 69.9656 7.52273L69.5231 8.67116C69.4369 8.62476 69.3375 8.5883 69.2248 8.56179C69.1121 8.53527 68.9829 8.52202 68.837 8.52202C68.4824 8.52202 68.1659 8.59825 67.8874 8.75071C67.609 8.90317 67.3886 9.11032 67.2262 9.37216C67.0671 9.634 66.9876 9.93395 66.9876 10.272V15H65.6254ZM74.0144 15.1591C73.2687 15.1591 72.6257 14.9967 72.0854 14.6719C71.5485 14.3438 71.1342 13.8864 70.8425 13.2997C70.5542 12.7098 70.41 12.022 70.41 11.2365C70.41 10.4543 70.5542 9.76491 70.8425 9.16832C71.1342 8.56842 71.5419 8.10109 72.0656 7.76633C72.5892 7.43158 73.2007 7.2642 73.9001 7.2642C74.321 7.2642 74.7303 7.33381 75.1281 7.47301C75.5258 7.6089 75.8837 7.82765 76.2019 8.12926C76.5234 8.43087 76.777 8.82528 76.9626 9.3125C77.1515 9.79972 77.246 10.393 77.246 11.0923V11.6094H71.2452V10.5355H75.8937C75.8937 10.1278 75.8108 9.76657 75.6451 9.4517C75.4827 9.13352 75.2523 8.88329 74.954 8.70099C74.6591 8.51539 74.3111 8.42259 73.91 8.42259C73.4725 8.42259 73.093 8.5303 72.7715 8.74574C72.45 8.95786 72.2014 9.23627 72.0258 9.58097C71.8534 9.92566 71.7673 10.2952 71.7673 10.6896V11.4801C71.7673 12.017 71.8617 12.4728 72.0506 12.8473C72.2396 13.2218 72.5031 13.5069 72.8411 13.7024C73.1792 13.898 73.5719 13.9957 74.0194 13.9957C74.3144 13.9957 74.5812 13.9543 74.8198 13.8714C75.0585 13.7886 75.2639 13.6626 75.4363 13.4936C75.612 13.3246 75.7478 13.1158 75.844 12.8672L77.1415 13.1456C77.0255 13.5466 76.8234 13.8996 76.535 14.2045C76.25 14.5062 75.8937 14.7415 75.4661 14.9105C75.0386 15.0762 74.5547 15.1591 74.0144 15.1591ZM82.1275 15.1591C81.3818 15.1591 80.7388 14.9967 80.1986 14.6719C79.6616 14.3438 79.2473 13.8864 78.9557 13.2997C78.6673 12.7098 78.5231 12.022 78.5231 11.2365C78.5231 10.4543 78.6673 9.76491 78.9557 9.16832C79.2473 8.56842 79.655 8.10109 80.1787 7.76633C80.7024 7.43158 81.3139 7.2642 82.0132 7.2642C82.4341 7.2642 82.8435 7.33381 83.2412 7.47301C83.6389 7.6089 83.9969 7.82765 84.315 8.12926C84.6365 8.43087 84.8901 8.82528 85.0757 9.3125C85.2646 9.79972 85.3591 10.393 85.3591 11.0923V11.6094H79.3584V10.5355H84.0068C84.0068 10.1278 83.9239 9.76657 83.7582 9.4517C83.5958 9.13352 83.3655 8.88329 83.0672 8.70099C82.7722 8.51539 82.4242 8.42259 82.0231 8.42259C81.5856 8.42259 81.2061 8.5303 80.8846 8.74574C80.5632 8.95786 80.3146 9.23627 80.1389 9.58097C79.9666 9.92566 79.8804 10.2952 79.8804 10.6896V11.4801C79.8804 12.017 79.9748 12.4728 80.1638 12.8473C80.3527 13.2218 80.6162 13.5069 80.9542 13.7024C81.2923 13.898 81.6851 13.9957 82.1325 13.9957C82.4275 13.9957 82.6943 13.9543 82.9329 13.8714C83.1716 13.7886 83.3771 13.6626 83.5494 13.4936C83.7251 13.3246 83.861 13.1158 83.9571 12.8672L85.2547 13.1456C85.1387 13.5466 84.9365 13.8996 84.6481 14.2045C84.3631 14.5062 84.0068 14.7415 83.5792 14.9105C83.1517 15.0762 82.6678 15.1591 82.1275 15.1591ZM88.3465 10.4411V15H86.9843V7.36364H88.2918V8.58665H88.3912C88.5669 8.18892 88.8403 7.86908 89.2115 7.62713C89.5828 7.38518 90.0567 7.2642 90.6334 7.2642C91.1538 7.2642 91.6079 7.37192 91.9956 7.58736C92.3834 7.80279 92.685 8.12429 92.9005 8.55185C93.1192 8.97609 93.2286 9.50805 93.2286 10.1477V15H91.8664V10.2869C91.8664 9.71354 91.7172 9.2661 91.4189 8.9446C91.1206 8.61979 90.713 8.45739 90.1959 8.45739C89.838 8.45739 89.5198 8.53527 89.2414 8.69105C88.963 8.84683 88.7442 9.07221 88.5851 9.36719C88.426 9.66217 88.3465 10.0201 88.3465 10.4411Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 2 ? "show" : "hidden",
                                                variants: k,
                                                transition: y,
                                                d: "M138.516 8.07457H137.094C137.027 7.73651 136.91 7.43821 136.741 7.17969C136.572 6.92116 136.365 6.70241 136.119 6.52344C135.877 6.34446 135.606 6.21023 135.304 6.12074C135.006 6.02793 134.692 5.98153 134.364 5.98153C133.764 5.98153 133.226 6.13234 132.749 6.43395C132.271 6.73556 131.893 7.17969 131.615 7.76633C131.34 8.34967 131.202 9.06392 131.202 9.90909C131.202 10.7609 131.34 11.4785 131.615 12.0618C131.893 12.6451 132.271 13.0876 132.749 13.3892C133.226 13.6875 133.763 13.8366 134.359 13.8366C134.688 13.8366 135.001 13.7919 135.299 13.7024C135.597 13.6129 135.869 13.4804 136.114 13.3047C136.36 13.1257 136.567 12.907 136.736 12.6484C136.905 12.3899 137.024 12.0933 137.094 11.7585H138.516C138.429 12.2689 138.265 12.733 138.023 13.1506C137.785 13.5649 137.482 13.9212 137.114 14.2195C136.746 14.5144 136.328 14.7415 135.861 14.9006C135.397 15.0597 134.895 15.1392 134.354 15.1392C133.476 15.1392 132.696 14.9287 132.013 14.5078C131.33 14.0869 130.791 13.4853 130.397 12.7031C130.006 11.9209 129.81 10.9896 129.81 9.90909C129.81 8.8286 130.006 7.89725 130.397 7.11506C130.791 6.33286 131.33 5.7313 132.013 5.31037C132.699 4.88944 133.479 4.67898 134.354 4.67898C134.881 4.67898 135.377 4.75521 135.841 4.90767C136.305 5.06013 136.721 5.28385 137.089 5.57883C137.46 5.8705 137.768 6.22514 138.013 6.64276C138.259 7.06037 138.426 7.53764 138.516 8.07457ZM140.193 15V7.36364H141.51V8.55185H141.59C141.726 8.15412 141.973 7.83759 142.331 7.60227C142.689 7.36364 143.095 7.24432 143.549 7.24432C143.758 7.24432 143.943 7.26918 144.106 7.31889C144.268 7.36861 144.411 7.43655 144.533 7.52273L144.091 8.67116C144.005 8.62476 143.905 8.5883 143.792 8.56179C143.68 8.53527 143.551 8.52202 143.405 8.52202C143.05 8.52202 142.734 8.59825 142.455 8.75071C142.177 8.90317 141.956 9.11032 141.794 9.37216C141.635 9.634 141.555 9.93395 141.555 10.272V15H140.193ZM148.582 15.1591C147.836 15.1591 147.193 14.9967 146.653 14.6719C146.116 14.3438 145.702 13.8864 145.41 13.2997C145.122 12.7098 144.978 12.022 144.978 11.2365C144.978 10.4543 145.122 9.76491 145.41 9.16832C145.702 8.56842 146.11 8.10109 146.633 7.76633C147.157 7.43158 147.768 7.2642 148.468 7.2642C148.889 7.2642 149.298 7.33381 149.696 7.47301C150.093 7.6089 150.451 7.82765 150.77 8.12926C151.091 8.43087 151.345 8.82528 151.53 9.3125C151.719 9.79972 151.814 10.393 151.814 11.0923V11.6094H145.813V10.5355H150.461C150.461 10.1278 150.378 9.76657 150.213 9.4517C150.05 9.13352 149.82 8.88329 149.522 8.70099C149.227 8.51539 148.879 8.42259 148.478 8.42259C148.04 8.42259 147.661 8.5303 147.339 8.74574C147.018 8.95786 146.769 9.23627 146.593 9.58097C146.421 9.92566 146.335 10.2952 146.335 10.6896V11.4801C146.335 12.017 146.429 12.4728 146.618 12.8473C146.807 13.2218 147.071 13.5069 147.409 13.7024C147.747 13.898 148.14 13.9957 148.587 13.9957C148.882 13.9957 149.149 13.9543 149.387 13.8714C149.626 13.7886 149.832 13.6626 150.004 13.4936C150.18 13.3246 150.316 13.1158 150.412 12.8672L151.709 13.1456C151.593 13.5466 151.391 13.8996 151.103 14.2045C150.818 14.5062 150.461 14.7415 150.034 14.9105C149.606 15.0762 149.122 15.1591 148.582 15.1591ZM155.671 15.174C155.187 15.174 154.748 15.0829 154.354 14.9006C153.962 14.7183 153.653 14.4548 153.424 14.1101C153.195 13.7621 153.081 13.3378 153.081 12.8374C153.081 12.4032 153.165 12.0485 153.334 11.7734C153.503 11.495 153.729 11.2763 154.011 11.1172C154.296 10.9581 154.612 10.8388 154.96 10.7592C155.311 10.6797 155.666 10.6167 156.024 10.5703C156.485 10.514 156.858 10.4692 157.143 10.4361C157.431 10.4029 157.64 10.3482 157.769 10.272C157.902 10.1925 157.968 10.0616 157.968 9.87926V9.83949C157.968 9.38542 157.842 9.03243 157.59 8.78054C157.338 8.52865 156.959 8.4027 156.452 8.4027C155.928 8.4027 155.515 8.51705 155.214 8.74574C154.915 8.97443 154.708 9.22633 154.592 9.50142L153.31 9.14844C153.489 8.68442 153.74 8.31487 154.065 8.03977C154.39 7.76468 154.756 7.56747 155.164 7.44815C155.575 7.32552 155.994 7.2642 156.422 7.2642C156.703 7.2642 157.012 7.29735 157.346 7.36364C157.681 7.42992 157.998 7.55587 158.296 7.74148C158.598 7.92708 158.845 8.19721 159.037 8.55185C159.232 8.90317 159.33 9.36719 159.33 9.94389V15H157.993V13.9609H157.933C157.844 14.1399 157.704 14.3239 157.516 14.5128C157.327 14.6984 157.08 14.8558 156.775 14.9851C156.47 15.111 156.102 15.174 155.671 15.174ZM155.935 14.0355C156.369 14.0355 156.737 13.951 157.038 13.782C157.343 13.6096 157.575 13.3875 157.734 13.1158C157.893 12.8407 157.973 12.549 157.973 12.2408V11.2216C157.92 11.2779 157.814 11.3293 157.655 11.3757C157.499 11.4188 157.32 11.4586 157.118 11.495C156.916 11.5282 156.718 11.5563 156.526 11.5795C156.337 11.6027 156.18 11.6226 156.054 11.6392C155.762 11.679 155.492 11.742 155.243 11.8281C154.995 11.9143 154.796 12.0402 154.647 12.206C154.498 12.3717 154.423 12.5937 154.423 12.8722C154.423 13.2566 154.566 13.5466 154.851 13.7422C155.136 13.9377 155.497 14.0355 155.935 14.0355ZM164.762 7.36364V8.47727H160.676V7.36364H164.762ZM161.804 5.53409H163.166V12.7827C163.166 13.0843 163.211 13.313 163.301 13.4688C163.393 13.6212 163.511 13.724 163.654 13.777C163.8 13.8267 163.955 13.8516 164.121 13.8516C164.247 13.8516 164.353 13.8449 164.439 13.8317C164.525 13.8151 164.593 13.8018 164.643 13.7919L164.902 14.9503C164.815 14.9801 164.696 15.0116 164.544 15.0447C164.391 15.0812 164.201 15.0994 163.972 15.0994C163.604 15.1027 163.254 15.0331 162.923 14.8906C162.595 14.7448 162.326 14.5227 162.117 14.2244C161.909 13.9228 161.804 13.545 161.804 13.0909V5.53409ZM169.531 15.1591C168.785 15.1591 168.142 14.9967 167.602 14.6719C167.065 14.3438 166.651 13.8864 166.359 13.2997C166.071 12.7098 165.926 12.022 165.926 11.2365C165.926 10.4543 166.071 9.76491 166.359 9.16832C166.651 8.56842 167.058 8.10109 167.582 7.76633C168.106 7.43158 168.717 7.2642 169.416 7.2642C169.837 7.2642 170.247 7.33381 170.644 7.47301C171.042 7.6089 171.4 7.82765 171.718 8.12926C172.04 8.43087 172.293 8.82528 172.479 9.3125C172.668 9.79972 172.762 10.393 172.762 11.0923V11.6094H166.762V10.5355H171.41C171.41 10.1278 171.327 9.76657 171.162 9.4517C170.999 9.13352 170.769 8.88329 170.47 8.70099C170.175 8.51539 169.827 8.42259 169.426 8.42259C168.989 8.42259 168.609 8.5303 168.288 8.74574C167.966 8.95786 167.718 9.23627 167.542 9.58097C167.37 9.92566 167.284 10.2952 167.284 10.6896V11.4801C167.284 12.017 167.378 12.4728 167.567 12.8473C167.756 13.2218 168.019 13.5069 168.358 13.7024C168.696 13.898 169.088 13.9957 169.536 13.9957C169.831 13.9957 170.098 13.9543 170.336 13.8714C170.575 13.7886 170.78 13.6626 170.953 13.4936C171.128 13.3246 171.264 13.1158 171.36 12.8672L172.658 13.1456C172.542 13.5466 172.34 13.8996 172.051 14.2045C171.766 14.5062 171.41 14.7415 170.983 14.9105C170.555 15.0762 170.071 15.1591 169.531 15.1591ZM180.171 15L177.363 4.81818H178.834L180.872 12.8672H180.967L183.075 4.81818H184.591L186.694 12.8722H186.794L188.832 4.81818H190.304L187.495 15H186.058L183.87 7.17969H183.791L181.608 15H180.171ZM193.024 15.174C192.54 15.174 192.101 15.0829 191.706 14.9006C191.315 14.7183 191.005 14.4548 190.777 14.1101C190.548 13.7621 190.434 13.3378 190.434 12.8374C190.434 12.4032 190.518 12.0485 190.687 11.7734C190.856 11.495 191.082 11.2763 191.363 11.1172C191.648 10.9581 191.965 10.8388 192.313 10.7592C192.664 10.6797 193.019 10.6167 193.377 10.5703C193.837 10.514 194.21 10.4692 194.495 10.4361C194.784 10.4029 194.993 10.3482 195.122 10.272C195.254 10.1925 195.321 10.0616 195.321 9.87926V9.83949C195.321 9.38542 195.195 9.03243 194.943 8.78054C194.691 8.52865 194.311 8.4027 193.804 8.4027C193.281 8.4027 192.868 8.51705 192.566 8.74574C192.268 8.97443 192.061 9.22633 191.945 9.50142L190.662 9.14844C190.841 8.68442 191.093 8.31487 191.418 8.03977C191.743 7.76468 192.109 7.56747 192.517 7.44815C192.928 7.32552 193.347 7.2642 193.774 7.2642C194.056 7.2642 194.364 7.29735 194.699 7.36364C195.034 7.42992 195.35 7.55587 195.649 7.74148C195.95 7.92708 196.197 8.19721 196.39 8.55185C196.585 8.90317 196.683 9.36719 196.683 9.94389V15H195.346V13.9609H195.286C195.196 14.1399 195.057 14.3239 194.868 14.5128C194.679 14.6984 194.432 14.8558 194.127 14.9851C193.823 15.111 193.455 15.174 193.024 15.174ZM193.287 14.0355C193.721 14.0355 194.089 13.951 194.391 13.782C194.696 13.6096 194.928 13.3875 195.087 13.1158C195.246 12.8407 195.326 12.549 195.326 12.2408V11.2216C195.273 11.2779 195.167 11.3293 195.007 11.3757C194.852 11.4188 194.673 11.4586 194.471 11.495C194.268 11.5282 194.071 11.5563 193.879 11.5795C193.69 11.6027 193.533 11.6226 193.407 11.6392C193.115 11.679 192.845 11.742 192.596 11.8281C192.348 11.9143 192.149 12.0402 192 12.206C191.85 12.3717 191.776 12.5937 191.776 12.8722C191.776 13.2566 191.918 13.5466 192.203 13.7422C192.489 13.9377 192.85 14.0355 193.287 14.0355ZM200.007 4.81818V15H198.645V4.81818H200.007ZM203.335 4.81818V15H201.973V4.81818H203.335ZM208.557 15.1591C207.811 15.1591 207.169 14.9967 206.628 14.6719C206.091 14.3438 205.677 13.8864 205.385 13.2997C205.097 12.7098 204.953 12.022 204.953 11.2365C204.953 10.4543 205.097 9.76491 205.385 9.16832C205.677 8.56842 206.085 8.10109 206.608 7.76633C207.132 7.43158 207.744 7.2642 208.443 7.2642C208.864 7.2642 209.273 7.33381 209.671 7.47301C210.069 7.6089 210.427 7.82765 210.745 8.12926C211.066 8.43087 211.32 8.82528 211.505 9.3125C211.694 9.79972 211.789 10.393 211.789 11.0923V11.6094H205.788V10.5355H210.436C210.436 10.1278 210.354 9.76657 210.188 9.4517C210.026 9.13352 209.795 8.88329 209.497 8.70099C209.202 8.51539 208.854 8.42259 208.453 8.42259C208.015 8.42259 207.636 8.5303 207.314 8.74574C206.993 8.95786 206.744 9.23627 206.569 9.58097C206.396 9.92566 206.31 10.2952 206.31 10.6896V11.4801C206.31 12.017 206.405 12.4728 206.593 12.8473C206.782 13.2218 207.046 13.5069 207.384 13.7024C207.722 13.898 208.115 13.9957 208.562 13.9957C208.857 13.9957 209.124 13.9543 209.363 13.8714C209.601 13.7886 209.807 13.6626 209.979 13.4936C210.155 13.3246 210.291 13.1158 210.387 12.8672L211.684 13.1456C211.568 13.5466 211.366 13.8996 211.078 14.2045C210.793 14.5062 210.436 14.7415 210.009 14.9105C209.581 15.0762 209.097 15.1591 208.557 15.1591ZM216.884 7.36364V8.47727H212.797V7.36364H216.884ZM213.926 5.53409H215.288V12.7827C215.288 13.0843 215.333 13.313 215.422 13.4688C215.515 13.6212 215.633 13.724 215.775 13.777C215.921 13.8267 216.077 13.8516 216.243 13.8516C216.369 13.8516 216.475 13.8449 216.561 13.8317C216.647 13.8151 216.715 13.8018 216.765 13.7919L217.023 14.9503C216.937 14.9801 216.818 15.0116 216.665 15.0447C216.513 15.0812 216.322 15.0994 216.094 15.0994C215.726 15.1027 215.376 15.0331 215.045 14.8906C214.717 14.7448 214.448 14.5227 214.239 14.2244C214.03 13.9228 213.926 13.545 213.926 13.0909V5.53409Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 2 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: .5
                                                },
                                                d: "M130.849 55H129.353L133.047 44.8182H134.618L138.312 55H136.815L133.872 46.5732H133.793L130.849 55ZM131.202 51.0178H136.457V52.2308H131.202V51.0178ZM142.405 55.1541C141.779 55.1541 141.224 54.995 140.74 54.6768C140.259 54.3554 139.881 53.8996 139.606 53.3097C139.331 52.7197 139.194 52.017 139.194 51.2017C139.194 50.383 139.331 49.6804 139.606 49.0938C139.885 48.5038 140.266 48.0514 140.75 47.7365C141.237 47.4216 141.794 47.2642 142.42 47.2642C142.904 47.2642 143.29 47.3454 143.579 47.5078C143.867 47.6669 144.091 47.8509 144.25 48.0597C144.409 48.2652 144.533 48.4425 144.623 48.5916H144.712V44.8182H146.074V55H144.752V53.8168H144.623C144.533 53.9692 144.406 54.1515 144.24 54.3636C144.077 54.5724 143.849 54.7564 143.554 54.9155C143.262 55.0746 142.879 55.1541 142.405 55.1541ZM142.669 53.9709C143.113 53.9709 143.488 53.8532 143.792 53.6179C144.101 53.3826 144.334 53.0561 144.493 52.6385C144.656 52.2209 144.737 51.7353 144.737 51.1818C144.737 50.6349 144.658 50.156 144.498 49.745C144.343 49.334 144.111 49.0142 143.802 48.7855C143.494 48.5568 143.116 48.4425 142.669 48.4425C142.202 48.4425 141.812 48.5634 141.501 48.8054C141.189 49.0473 140.955 49.3755 140.8 49.7898C140.644 50.2008 140.566 50.6648 140.566 51.1818C140.566 51.7055 140.644 52.1795 140.8 52.6037C140.959 53.0246 141.194 53.3577 141.506 53.603C141.817 53.8482 142.205 53.9709 142.669 53.9709ZM151.052 55.1541C150.425 55.1541 149.87 54.995 149.386 54.6768C148.906 54.3554 148.528 53.8996 148.253 53.3097C147.978 52.7197 147.84 52.017 147.84 51.2017C147.84 50.383 147.978 49.6804 148.253 49.0938C148.531 48.5038 148.912 48.0514 149.396 47.7365C149.883 47.4216 150.44 47.2642 151.067 47.2642C151.551 47.2642 151.937 47.3454 152.225 47.5078C152.513 47.6669 152.737 47.8509 152.896 48.0597C153.055 48.2652 153.18 48.4425 153.269 48.5916H153.359V44.8182H154.721V55H153.398V53.8168H153.269C153.18 53.9692 153.052 54.1515 152.886 54.3636C152.724 54.5724 152.495 54.7564 152.2 54.9155C151.908 55.0746 151.526 55.1541 151.052 55.1541ZM151.315 53.9709C151.759 53.9709 152.134 53.8532 152.439 53.6179C152.747 53.3826 152.981 53.0561 153.14 52.6385C153.302 52.2209 153.383 51.7353 153.383 51.1818C153.383 50.6349 153.304 50.156 153.145 49.745C152.989 49.334 152.757 49.0142 152.449 48.7855C152.14 48.5568 151.763 48.4425 151.315 48.4425C150.848 48.4425 150.458 48.5634 150.147 48.8054C149.835 49.0473 149.602 49.3755 149.446 49.7898C149.29 50.2008 149.212 50.6648 149.212 51.1818C149.212 51.7055 149.29 52.1795 149.446 52.6037C149.605 53.0246 149.84 53.3577 150.152 53.603C150.463 53.8482 150.851 53.9709 151.315 53.9709ZM160.674 55V44.8182H166.964V46.0462H162.091V49.2876H166.635V50.5156H162.091V53.772H167.028V55H160.674ZM169.912 47.3636L171.657 50.3963L173.407 47.3636H174.924L172.508 51.1818L174.934 55H173.422L171.657 52.1016L169.897 55H168.376L170.772 51.1818L168.391 47.3636H169.912ZM176.425 55V47.3636H177.787V55H176.425ZM177.116 46.1506C176.867 46.1506 176.655 46.0677 176.479 45.902C176.304 45.733 176.216 45.5308 176.216 45.2955C176.216 45.0634 176.304 44.8646 176.479 44.6989C176.655 44.5298 176.867 44.4453 177.116 44.4453C177.361 44.4453 177.571 44.5298 177.747 44.6989C177.923 44.8646 178.011 45.0634 178.011 45.2955C178.011 45.5308 177.923 45.733 177.747 45.902C177.571 46.0677 177.361 46.1506 177.116 46.1506ZM185.351 49.1683L184.118 49.4318C184.058 49.2562 183.965 49.0888 183.839 48.9297C183.717 48.7673 183.549 48.6347 183.337 48.532C183.128 48.4292 182.863 48.3778 182.542 48.3778C182.104 48.3778 181.738 48.4773 181.443 48.6761C181.151 48.8717 181.005 49.1236 181.005 49.4318C181.005 49.7036 181.105 49.9207 181.304 50.0831C181.503 50.2422 181.818 50.3731 182.248 50.4759L183.432 50.7543C184.128 50.92 184.645 51.1719 184.983 51.5099C185.324 51.848 185.495 52.2855 185.495 52.8224C185.495 53.2732 185.366 53.6742 185.107 54.0256C184.849 54.3769 184.489 54.6536 184.028 54.8558C183.571 55.058 183.037 55.1591 182.427 55.1591C181.602 55.1591 180.926 54.9818 180.399 54.6271C179.872 54.2692 179.544 53.7588 179.415 53.0959L180.722 52.8473C180.818 53.2384 181.009 53.5334 181.294 53.7322C181.582 53.9278 181.955 54.0256 182.412 54.0256C182.926 54.0256 183.334 53.9179 183.635 53.7024C183.94 53.487 184.093 53.2251 184.093 52.9169C184.093 52.665 184.002 52.4545 183.819 52.2855C183.64 52.1165 183.365 51.9889 182.994 51.9027L181.711 51.6143C181.002 51.4519 180.48 51.1934 180.145 50.8388C179.811 50.4841 179.643 50.04 179.643 49.5064C179.643 49.0623 179.768 48.6728 180.016 48.3381C180.265 48 180.606 47.7365 181.04 47.5476C181.478 47.3587 181.977 47.2642 182.537 47.2642C183.332 47.2642 183.959 47.4382 184.416 47.7862C184.873 48.1309 185.185 48.5916 185.351 49.1683ZM190.557 47.3636V48.4773H186.47V47.3636H190.557ZM187.599 45.5341H188.961V52.7827C188.961 53.0843 189.005 53.313 189.095 53.4688C189.188 53.6212 189.305 53.724 189.448 53.777C189.594 53.8267 189.75 53.8516 189.915 53.8516C190.041 53.8516 190.147 53.8449 190.233 53.8317C190.32 53.8151 190.388 53.8018 190.437 53.7919L190.696 54.9503C190.61 54.9801 190.49 55.0116 190.338 55.0447C190.185 55.0812 189.995 55.0994 189.766 55.0994C189.398 55.1027 189.049 55.0331 188.717 54.8906C188.389 54.7448 188.121 54.5227 187.912 54.2244C187.703 53.9228 187.599 53.545 187.599 53.0909V45.5341ZM192.151 55V47.3636H193.513V55H192.151ZM192.842 46.1506C192.593 46.1506 192.381 46.0677 192.205 45.902C192.03 45.733 191.942 45.5308 191.942 45.2955C191.942 45.0634 192.03 44.8646 192.205 44.6989C192.381 44.5298 192.593 44.4453 192.842 44.4453C193.087 44.4453 193.298 44.5298 193.473 44.6989C193.649 44.8646 193.737 45.0634 193.737 45.2955C193.737 45.5308 193.649 45.733 193.473 45.902C193.298 46.0677 193.087 46.1506 192.842 46.1506ZM196.841 50.4411V55H195.479V47.3636H196.786V48.5866H196.886C197.061 48.1889 197.335 47.8691 197.706 47.6271C198.077 47.3852 198.551 47.2642 199.128 47.2642C199.648 47.2642 200.102 47.3719 200.49 47.5874C200.878 47.8028 201.179 48.1243 201.395 48.5518C201.614 48.9761 201.723 49.508 201.723 50.1477V55H200.361V50.2869C200.361 49.7135 200.212 49.2661 199.913 48.9446C199.615 48.6198 199.207 48.4574 198.69 48.4574C198.332 48.4574 198.014 48.5353 197.736 48.6911C197.457 48.8468 197.239 49.0722 197.08 49.3672C196.92 49.6622 196.841 50.0201 196.841 50.4411ZM206.84 58.0227C206.25 58.0227 205.742 57.9465 205.318 57.794C204.894 57.6416 204.544 57.4394 204.269 57.1875C203.997 56.9356 203.789 56.6638 203.643 56.3722L204.786 55.7955C204.882 55.938 205.008 56.0938 205.164 56.2628C205.32 56.4351 205.532 56.5826 205.8 56.7053C206.069 56.8279 206.419 56.8892 206.849 56.8892C207.436 56.8892 207.92 56.7467 208.301 56.4616C208.682 56.1799 208.873 55.7325 208.873 55.1193V53.598H208.773C208.687 53.7538 208.561 53.9328 208.396 54.1349C208.233 54.3338 208.005 54.5078 207.71 54.657C207.418 54.8061 207.033 54.8807 206.556 54.8807C205.95 54.8807 205.403 54.7382 204.916 54.4531C204.432 54.1648 204.049 53.7438 203.767 53.1903C203.485 52.6335 203.345 51.9524 203.345 51.147C203.345 50.3482 203.482 49.6589 203.757 49.0788C204.036 48.4955 204.417 48.0481 204.901 47.7365C205.388 47.4216 205.945 47.2642 206.571 47.2642C207.055 47.2642 207.443 47.3454 207.734 47.5078C208.026 47.6669 208.253 47.8509 208.416 48.0597C208.578 48.2652 208.702 48.4425 208.788 48.5916H208.903V47.3636H210.23V55.1889C210.23 55.8452 210.079 56.3821 209.778 56.7997C209.476 57.2173 209.068 57.5256 208.555 57.7244C208.044 57.9233 207.473 58.0227 206.84 58.0227ZM206.82 53.7223C207.264 53.7223 207.638 53.6196 207.943 53.4141C208.251 53.2053 208.485 52.907 208.644 52.5192C208.807 52.1314 208.888 51.6674 208.888 51.1271C208.888 50.6001 208.808 50.1361 208.649 49.7351C208.493 49.3307 208.261 49.0142 207.953 48.7855C207.645 48.5568 207.267 48.4425 206.82 48.4425C206.352 48.4425 205.963 48.5634 205.651 48.8054C205.34 49.044 205.106 49.3655 204.95 49.7699C204.795 50.1742 204.717 50.6267 204.717 51.1271C204.717 51.6409 204.795 52.0933 204.95 52.4844C205.109 52.8722 205.345 53.1754 205.656 53.3942C205.968 53.6129 206.356 53.7223 206.82 53.7223Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 3 ? "show" : "hidden",
                                                variants: k,
                                                transition: y,
                                                d: "M246.58 44.8182V55H245.163V44.8182H246.58ZM248.685 55V47.3636H249.993V48.5866H250.092C250.251 48.1723 250.51 47.8492 250.868 47.6172C251.226 47.3819 251.655 47.2642 252.155 47.2642C252.662 47.2642 253.087 47.3819 253.428 47.6172C253.773 47.8492 254.033 48.1723 254.209 48.5866H254.288C254.477 48.1856 254.769 47.8658 255.163 47.6271C255.558 47.3852 256.03 47.2642 256.58 47.2642C257.269 47.2642 257.831 47.4796 258.265 47.9105C258.703 48.3414 258.922 48.9993 258.922 49.8842V55H257.56V49.9688C257.56 49.4318 257.414 49.0457 257.122 48.8104C256.83 48.575 256.484 48.4574 256.083 48.4574C255.576 48.4574 255.183 48.6115 254.905 48.9197C254.626 49.2247 254.487 49.6141 254.487 50.0881V55H253.12V49.8643C253.12 49.4401 252.986 49.1004 252.717 48.8452C252.449 48.5866 252.102 48.4574 251.678 48.4574C251.386 48.4574 251.116 48.5336 250.868 48.6861C250.622 48.8385 250.424 49.0507 250.271 49.3224C250.122 49.5942 250.047 49.9091 250.047 50.267V55H248.685ZM260.886 57.8636V47.3636H262.209V48.5916H262.338C262.427 48.4425 262.552 48.2652 262.711 48.0597C262.87 47.8509 263.094 47.6669 263.382 47.5078C263.67 47.3454 264.056 47.2642 264.54 47.2642C265.167 47.2642 265.722 47.4216 266.206 47.7365C266.693 48.0514 267.074 48.5038 267.349 49.0938C267.628 49.6804 267.767 50.383 267.767 51.2017C267.767 52.017 267.629 52.7197 267.354 53.3097C267.079 53.8996 266.7 54.3554 266.216 54.6768C265.735 54.995 265.182 55.1541 264.555 55.1541C264.081 55.1541 263.697 55.0746 263.402 54.9155C263.11 54.7564 262.881 54.5724 262.716 54.3636C262.553 54.1515 262.427 53.9692 262.338 53.8168H262.248V57.8636H260.886ZM262.224 51.1818C262.224 51.7353 262.303 52.2209 262.462 52.6385C262.625 53.0561 262.858 53.3826 263.163 53.6179C263.471 53.8532 263.848 53.9709 264.292 53.9709C264.756 53.9709 265.144 53.8482 265.455 53.603C265.767 53.3577 266 53.0246 266.156 52.6037C266.315 52.1795 266.395 51.7055 266.395 51.1818C266.395 50.6648 266.317 50.2008 266.161 49.7898C266.005 49.3755 265.772 49.0473 265.46 48.8054C265.149 48.5634 264.759 48.4425 264.292 48.4425C263.841 48.4425 263.462 48.5568 263.153 48.7855C262.848 49.0142 262.616 49.334 262.457 49.745C262.301 50.156 262.224 50.6349 262.224 51.1818ZM272.568 55.1591C271.862 55.1591 271.245 54.995 270.718 54.6669C270.191 54.3355 269.78 53.8748 269.485 53.2848C269.194 52.6948 269.048 52.0071 269.048 51.2216C269.048 50.4261 269.194 49.7318 269.485 49.1385C269.78 48.5452 270.191 48.0845 270.718 47.7564C271.245 47.4283 271.862 47.2642 272.568 47.2642C273.274 47.2642 273.89 47.4283 274.417 47.7564C274.944 48.0845 275.353 48.5452 275.645 49.1385C275.94 49.7318 276.088 50.4261 276.088 51.2216C276.088 52.0071 275.94 52.6948 275.645 53.2848C275.353 53.8748 274.944 54.3355 274.417 54.6669C273.89 54.995 273.274 55.1591 272.568 55.1591ZM272.568 53.9858C273.058 53.9858 273.461 53.8582 273.776 53.603C274.094 53.3478 274.329 53.0114 274.482 52.5938C274.638 52.1728 274.715 51.7138 274.715 51.2166C274.715 50.7195 274.638 50.2604 274.482 49.8395C274.329 49.4152 274.094 49.0755 273.776 48.8203C273.461 48.5618 273.058 48.4325 272.568 48.4325C272.077 48.4325 271.673 48.5618 271.355 48.8203C271.036 49.0755 270.799 49.4152 270.644 49.8395C270.491 50.2604 270.415 50.7195 270.415 51.2166C270.415 51.7138 270.491 52.1728 270.644 52.5938C270.799 53.0114 271.036 53.3478 271.355 53.603C271.673 53.8582 272.077 53.9858 272.568 53.9858ZM277.714 55V47.3636H279.032V48.5518H279.111C279.25 48.1541 279.497 47.8376 279.852 47.6023C280.21 47.3636 280.616 47.2443 281.07 47.2443C281.159 47.2443 281.267 47.2476 281.393 47.2543C281.522 47.2609 281.623 47.2692 281.696 47.2791V48.6065C281.643 48.5933 281.542 48.5767 281.393 48.5568C281.247 48.5336 281.096 48.522 280.941 48.522C280.583 48.522 280.263 48.5966 279.981 48.7457C279.703 48.8949 279.482 49.102 279.32 49.3672C279.157 49.6323 279.076 49.9339 279.076 50.272V55H277.714ZM286.877 47.3636V48.4773H282.791V47.3636H286.877ZM283.919 45.5341H285.282V52.7827C285.282 53.0843 285.326 53.313 285.416 53.4688C285.509 53.6212 285.626 53.724 285.769 53.777C285.915 53.8267 286.07 53.8516 286.236 53.8516C286.362 53.8516 286.468 53.8449 286.554 53.8317C286.64 53.8151 286.708 53.8018 286.758 53.7919L287.017 54.9503C286.93 54.9801 286.811 55.0116 286.659 55.0447C286.506 55.0812 286.316 55.0994 286.087 55.0994C285.719 55.1027 285.369 55.0331 285.038 54.8906C284.71 54.7448 284.441 54.5227 284.233 54.2244C284.024 53.9228 283.919 53.545 283.919 53.0909V45.5341Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 3 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: .5
                                                },
                                                d: "M245.163 175V164.818H248.718C249.51 164.818 250.165 164.954 250.682 165.226C251.199 165.494 251.583 165.867 251.835 166.344C252.09 166.822 252.218 167.367 252.218 167.98C252.218 168.597 252.09 169.138 251.835 169.606C251.58 170.073 251.194 170.439 250.677 170.705C250.163 170.966 249.512 171.097 248.723 171.097H245.959V169.859H248.624C249.141 169.859 249.558 169.785 249.876 169.636C250.198 169.487 250.432 169.273 250.577 168.994C250.727 168.713 250.801 168.375 250.801 167.98C250.801 167.586 250.727 167.244 250.577 166.956C250.432 166.664 250.196 166.441 249.871 166.285C249.55 166.126 249.127 166.046 248.604 166.046H246.58V175H245.163ZM250.095 170.416L252.606 175H250.985L248.519 170.416H250.095ZM257.096 175.159C256.35 175.159 255.707 174.997 255.167 174.672C254.63 174.344 254.216 173.886 253.924 173.3C253.636 172.71 253.491 172.022 253.491 171.237C253.491 170.454 253.636 169.765 253.924 169.168C254.216 168.568 254.623 168.101 255.147 167.766C255.671 167.432 256.282 167.264 256.982 167.264C257.402 167.264 257.812 167.334 258.21 167.473C258.607 167.609 258.965 167.828 259.283 168.129C259.605 168.431 259.858 168.825 260.044 169.312C260.233 169.8 260.327 170.393 260.327 171.092V171.609H254.327V170.536H258.975C258.975 170.128 258.892 169.767 258.727 169.452C258.564 169.134 258.334 168.883 258.036 168.701C257.741 168.515 257.393 168.423 256.991 168.423C256.554 168.423 256.175 168.53 255.853 168.746C255.532 168.958 255.283 169.236 255.107 169.581C254.935 169.926 254.849 170.295 254.849 170.69V171.48C254.849 172.017 254.943 172.473 255.132 172.847C255.321 173.222 255.585 173.507 255.923 173.702C256.261 173.898 256.653 173.996 257.101 173.996C257.396 173.996 257.663 173.954 257.901 173.871C258.14 173.789 258.345 173.663 258.518 173.494C258.693 173.325 258.829 173.116 258.925 172.867L260.223 173.146C260.107 173.547 259.905 173.9 259.616 174.205C259.331 174.506 258.975 174.741 258.548 174.911C258.12 175.076 257.636 175.159 257.096 175.159ZM267.551 169.168L266.318 169.432C266.258 169.256 266.165 169.089 266.039 168.93C265.917 168.767 265.749 168.635 265.537 168.532C265.328 168.429 265.063 168.378 264.742 168.378C264.304 168.378 263.938 168.477 263.643 168.676C263.351 168.872 263.205 169.124 263.205 169.432C263.205 169.704 263.305 169.921 263.504 170.083C263.703 170.242 264.018 170.373 264.448 170.476L265.632 170.754C266.328 170.92 266.845 171.172 267.183 171.51C267.524 171.848 267.695 172.286 267.695 172.822C267.695 173.273 267.566 173.674 267.307 174.026C267.049 174.377 266.689 174.654 266.228 174.856C265.771 175.058 265.237 175.159 264.627 175.159C263.802 175.159 263.126 174.982 262.599 174.627C262.072 174.269 261.744 173.759 261.615 173.096L262.922 172.847C263.018 173.238 263.209 173.533 263.494 173.732C263.782 173.928 264.155 174.026 264.612 174.026C265.126 174.026 265.534 173.918 265.835 173.702C266.14 173.487 266.293 173.225 266.293 172.917C266.293 172.665 266.202 172.455 266.019 172.286C265.84 172.116 265.565 171.989 265.194 171.903L263.911 171.614C263.202 171.452 262.68 171.193 262.345 170.839C262.011 170.484 261.843 170.04 261.843 169.506C261.843 169.062 261.968 168.673 262.216 168.338C262.465 168 262.806 167.737 263.24 167.548C263.678 167.359 264.177 167.264 264.737 167.264C265.532 167.264 266.159 167.438 266.616 167.786C267.073 168.131 267.385 168.592 267.551 169.168ZM272.757 167.364V168.477H268.67V167.364H272.757ZM269.799 165.534H271.161V172.783C271.161 173.084 271.205 173.313 271.295 173.469C271.388 173.621 271.505 173.724 271.648 173.777C271.794 173.827 271.95 173.852 272.115 173.852C272.241 173.852 272.347 173.845 272.433 173.832C272.52 173.815 272.588 173.802 272.637 173.792L272.896 174.95C272.81 174.98 272.69 175.012 272.538 175.045C272.385 175.081 272.195 175.099 271.966 175.099C271.598 175.103 271.249 175.033 270.917 174.891C270.589 174.745 270.321 174.523 270.112 174.224C269.903 173.923 269.799 173.545 269.799 173.091V165.534ZM277.441 175.159C276.735 175.159 276.118 174.995 275.591 174.667C275.064 174.335 274.653 173.875 274.358 173.285C274.067 172.695 273.921 172.007 273.921 171.222C273.921 170.426 274.067 169.732 274.358 169.138C274.653 168.545 275.064 168.085 275.591 167.756C276.118 167.428 276.735 167.264 277.441 167.264C278.147 167.264 278.763 167.428 279.29 167.756C279.817 168.085 280.226 168.545 280.518 169.138C280.813 169.732 280.96 170.426 280.96 171.222C280.96 172.007 280.813 172.695 280.518 173.285C280.226 173.875 279.817 174.335 279.29 174.667C278.763 174.995 278.147 175.159 277.441 175.159ZM277.441 173.986C277.931 173.986 278.334 173.858 278.649 173.603C278.967 173.348 279.202 173.011 279.355 172.594C279.51 172.173 279.588 171.714 279.588 171.217C279.588 170.719 279.51 170.26 279.355 169.839C279.202 169.415 278.967 169.076 278.649 168.82C278.334 168.562 277.931 168.433 277.441 168.433C276.95 168.433 276.546 168.562 276.228 168.82C275.909 169.076 275.672 169.415 275.517 169.839C275.364 170.26 275.288 170.719 275.288 171.217C275.288 171.714 275.364 172.173 275.517 172.594C275.672 173.011 275.909 173.348 276.228 173.603C276.546 173.858 276.95 173.986 277.441 173.986ZM282.587 175V167.364H283.904V168.552H283.984C284.12 168.154 284.367 167.838 284.725 167.602C285.083 167.364 285.489 167.244 285.943 167.244C286.152 167.244 286.337 167.269 286.5 167.319C286.662 167.369 286.804 167.437 286.927 167.523L286.485 168.671C286.398 168.625 286.299 168.588 286.186 168.562C286.074 168.535 285.944 168.522 285.799 168.522C285.444 168.522 285.127 168.598 284.849 168.751C284.571 168.903 284.35 169.11 284.188 169.372C284.029 169.634 283.949 169.934 283.949 170.272V175H282.587ZM290.976 175.159C290.23 175.159 289.587 174.997 289.047 174.672C288.51 174.344 288.096 173.886 287.804 173.3C287.516 172.71 287.372 172.022 287.372 171.237C287.372 170.454 287.516 169.765 287.804 169.168C288.096 168.568 288.503 168.101 289.027 167.766C289.551 167.432 290.162 167.264 290.862 167.264C291.283 167.264 291.692 167.334 292.09 167.473C292.487 167.609 292.845 167.828 293.163 168.129C293.485 168.431 293.739 168.825 293.924 169.312C294.113 169.8 294.208 170.393 294.208 171.092V171.609H288.207V170.536H292.855C292.855 170.128 292.772 169.767 292.607 169.452C292.444 169.134 292.214 168.883 291.916 168.701C291.621 168.515 291.273 168.423 290.872 168.423C290.434 168.423 290.055 168.53 289.733 168.746C289.412 168.958 289.163 169.236 288.987 169.581C288.815 169.926 288.729 170.295 288.729 170.69V171.48C288.729 172.017 288.823 172.473 289.012 172.847C289.201 173.222 289.465 173.507 289.803 173.702C290.141 173.898 290.534 173.996 290.981 173.996C291.276 173.996 291.543 173.954 291.781 173.871C292.02 173.789 292.226 173.663 292.398 173.494C292.574 173.325 292.709 173.116 292.806 172.867L294.103 173.146C293.987 173.547 293.785 173.9 293.497 174.205C293.212 174.506 292.855 174.741 292.428 174.911C292 175.076 291.516 175.159 290.976 175.159Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 3 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: .75
                                                },
                                                d: "M247.102 215L244.293 204.818H245.765L247.803 212.867H247.898L250.006 204.818H251.522L253.625 212.872H253.724L255.763 204.818H257.234L254.425 215H252.989L250.801 207.18H250.722L248.539 215H247.102ZM259.955 215.174C259.471 215.174 259.032 215.083 258.637 214.901C258.246 214.718 257.936 214.455 257.707 214.11C257.479 213.762 257.364 213.338 257.364 212.837C257.364 212.403 257.449 212.049 257.618 211.773C257.787 211.495 258.012 211.276 258.294 211.117C258.579 210.958 258.896 210.839 259.244 210.759C259.595 210.68 259.95 210.617 260.308 210.57C260.768 210.514 261.141 210.469 261.426 210.436C261.715 210.403 261.923 210.348 262.053 210.272C262.185 210.192 262.251 210.062 262.251 209.879V209.839C262.251 209.385 262.125 209.032 261.874 208.781C261.622 208.529 261.242 208.403 260.735 208.403C260.211 208.403 259.799 208.517 259.497 208.746C259.199 208.974 258.992 209.226 258.876 209.501L257.593 209.148C257.772 208.684 258.024 208.315 258.349 208.04C258.674 207.765 259.04 207.567 259.447 207.448C259.858 207.326 260.278 207.264 260.705 207.264C260.987 207.264 261.295 207.297 261.63 207.364C261.965 207.43 262.281 207.556 262.58 207.741C262.881 207.927 263.128 208.197 263.32 208.552C263.516 208.903 263.614 209.367 263.614 209.944V215H262.276V213.961H262.217C262.127 214.14 261.988 214.324 261.799 214.513C261.61 214.698 261.363 214.856 261.058 214.985C260.753 215.111 260.385 215.174 259.955 215.174ZM260.218 214.036C260.652 214.036 261.02 213.951 261.322 213.782C261.627 213.61 261.859 213.388 262.018 213.116C262.177 212.841 262.256 212.549 262.256 212.241V211.222C262.203 211.278 262.097 211.329 261.938 211.376C261.782 211.419 261.603 211.459 261.401 211.495C261.199 211.528 261.002 211.556 260.81 211.58C260.621 211.603 260.463 211.623 260.337 211.639C260.046 211.679 259.776 211.742 259.527 211.828C259.278 211.914 259.08 212.04 258.93 212.206C258.781 212.372 258.707 212.594 258.707 212.872C258.707 213.257 258.849 213.547 259.134 213.742C259.419 213.938 259.781 214.036 260.218 214.036ZM269.046 207.364V208.477H264.959V207.364H269.046ZM266.088 205.534H267.45V212.783C267.45 213.084 267.495 213.313 267.584 213.469C267.677 213.621 267.795 213.724 267.937 213.777C268.083 213.827 268.239 213.852 268.405 213.852C268.53 213.852 268.637 213.845 268.723 213.832C268.809 213.815 268.877 213.802 268.927 213.792L269.185 214.95C269.099 214.98 268.98 215.012 268.827 215.045C268.675 215.081 268.484 215.099 268.255 215.099C267.887 215.103 267.538 215.033 267.206 214.891C266.878 214.745 266.61 214.523 266.401 214.224C266.192 213.923 266.088 213.545 266.088 213.091V205.534ZM273.73 215.159C273.001 215.159 272.373 214.99 271.846 214.652C271.319 214.314 270.914 213.848 270.633 213.255C270.351 212.662 270.21 211.984 270.21 211.222C270.21 210.443 270.354 209.757 270.642 209.163C270.934 208.57 271.342 208.106 271.865 207.771C272.389 207.433 273.004 207.264 273.71 207.264C274.273 207.264 274.777 207.369 275.221 207.577C275.665 207.783 276.027 208.073 276.305 208.447C276.584 208.822 276.753 209.259 276.812 209.76H275.475C275.392 209.405 275.203 209.097 274.908 208.835C274.616 208.57 274.225 208.438 273.735 208.438C273.304 208.438 272.926 208.55 272.601 208.776C272.28 209.001 272.028 209.319 271.846 209.73C271.667 210.141 271.577 210.625 271.577 211.182C271.577 211.752 271.665 212.246 271.841 212.663C272.02 213.081 272.27 213.406 272.591 213.638C272.916 213.866 273.297 213.981 273.735 213.981C274.026 213.981 274.29 213.928 274.525 213.822C274.764 213.716 274.964 213.565 275.127 213.369C275.293 213.17 275.409 212.933 275.475 212.658H276.812C276.753 213.136 276.59 213.563 276.325 213.941C276.06 214.316 275.707 214.612 275.266 214.831C274.829 215.05 274.316 215.159 273.73 215.159ZM279.719 210.441V215H278.357V204.818H279.704V208.587H279.803C279.982 208.182 280.254 207.861 280.619 207.622C280.983 207.384 281.462 207.264 282.055 207.264C282.579 207.264 283.037 207.37 283.428 207.582C283.822 207.795 284.127 208.114 284.342 208.542C284.561 208.966 284.671 209.501 284.671 210.148V215H283.308V210.287C283.308 209.707 283.159 209.258 282.861 208.94C282.563 208.618 282.148 208.457 281.618 208.457C281.253 208.457 280.927 208.535 280.639 208.691C280.354 208.847 280.128 209.072 279.962 209.367C279.8 209.662 279.719 210.02 279.719 210.441Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 4 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: e >= 4 ? 1 : 0
                                                },
                                                d: "M326.722 207.438C326.665 206.958 326.437 206.583 326.036 206.315C325.638 206.046 325.141 205.912 324.544 205.912C324.113 205.912 323.739 205.982 323.42 206.121C323.106 206.257 322.86 206.444 322.685 206.683C322.509 206.921 322.421 207.191 322.421 207.493C322.418 207.748 322.478 207.967 322.6 208.149C322.723 208.331 322.88 208.484 323.072 208.607C323.268 208.726 323.475 208.825 323.694 208.905C323.913 208.984 324.12 209.049 324.315 209.099L325.33 209.367C325.628 209.44 325.944 209.543 326.279 209.675C326.617 209.808 326.932 209.982 327.224 210.197C327.519 210.413 327.759 210.685 327.945 211.013C328.134 211.341 328.228 211.739 328.228 212.206C328.228 212.773 328.082 213.28 327.79 213.727C327.499 214.171 327.075 214.524 326.518 214.786C325.961 215.045 325.286 215.174 324.494 215.174C323.749 215.174 323.101 215.055 322.55 214.816C322.004 214.577 321.574 214.241 321.263 213.807C320.955 213.369 320.782 212.854 320.746 212.261H322.183C322.212 212.635 322.335 212.947 322.55 213.195C322.769 213.441 323.048 213.623 323.386 213.742C323.724 213.862 324.092 213.921 324.489 213.921C324.94 213.921 325.341 213.85 325.692 213.707C326.047 213.562 326.327 213.359 326.533 213.101C326.738 212.839 326.841 212.536 326.841 212.191C326.841 211.873 326.751 211.614 326.572 211.415C326.393 211.213 326.155 211.049 325.857 210.923C325.562 210.794 325.233 210.681 324.872 210.585L323.649 210.242C322.84 210.017 322.201 209.69 321.73 209.263C321.259 208.835 321.024 208.272 321.024 207.572C321.024 206.992 321.182 206.487 321.496 206.056C321.811 205.622 322.237 205.284 322.774 205.042C323.311 204.8 323.913 204.679 324.579 204.679C325.255 204.679 325.853 204.798 326.374 205.037C326.897 205.276 327.31 205.604 327.612 206.021C327.916 206.436 328.076 206.908 328.089 207.438H326.722ZM333.178 215.159C332.432 215.159 331.789 214.997 331.249 214.672C330.712 214.344 330.298 213.886 330.006 213.3C329.718 212.71 329.574 212.022 329.574 211.237C329.574 210.454 329.718 209.765 330.006 209.168C330.298 208.568 330.705 208.101 331.229 207.766C331.753 207.432 332.364 207.264 333.064 207.264C333.485 207.264 333.894 207.334 334.292 207.473C334.689 207.609 335.047 207.828 335.365 208.129C335.687 208.431 335.94 208.825 336.126 209.312C336.315 209.8 336.409 210.393 336.409 211.092V211.609H330.409V210.536H335.057C335.057 210.128 334.974 209.767 334.809 209.452C334.646 209.134 334.416 208.883 334.118 208.701C333.823 208.515 333.475 208.423 333.074 208.423C332.636 208.423 332.257 208.53 331.935 208.746C331.614 208.958 331.365 209.236 331.189 209.581C331.017 209.926 330.931 210.295 330.931 210.69V211.48C330.931 212.017 331.025 212.473 331.214 212.847C331.403 213.222 331.667 213.507 332.005 213.702C332.343 213.898 332.735 213.996 333.183 213.996C333.478 213.996 333.745 213.954 333.983 213.871C334.222 213.789 334.427 213.663 334.6 213.494C334.775 213.325 334.911 213.116 335.007 212.867L336.305 213.146C336.189 213.547 335.987 213.9 335.699 214.205C335.413 214.506 335.057 214.741 334.63 214.911C334.202 215.076 333.718 215.159 333.178 215.159ZM340.267 215.174C339.783 215.174 339.344 215.083 338.949 214.901C338.558 214.718 338.248 214.455 338.02 214.11C337.791 213.762 337.677 213.338 337.677 212.837C337.677 212.403 337.761 212.049 337.93 211.773C338.099 211.495 338.325 211.276 338.606 211.117C338.891 210.958 339.208 210.839 339.556 210.759C339.907 210.68 340.262 210.617 340.62 210.57C341.081 210.514 341.453 210.469 341.739 210.436C342.027 210.403 342.236 210.348 342.365 210.272C342.497 210.192 342.564 210.062 342.564 209.879V209.839C342.564 209.385 342.438 209.032 342.186 208.781C341.934 208.529 341.555 208.403 341.047 208.403C340.524 208.403 340.111 208.517 339.81 208.746C339.511 208.974 339.304 209.226 339.188 209.501L337.905 209.148C338.084 208.684 338.336 208.315 338.661 208.04C338.986 207.765 339.352 207.567 339.76 207.448C340.171 207.326 340.59 207.264 341.018 207.264C341.299 207.264 341.608 207.297 341.942 207.364C342.277 207.43 342.594 207.556 342.892 207.741C343.194 207.927 343.44 208.197 343.633 208.552C343.828 208.903 343.926 209.367 343.926 209.944V215H342.589V213.961H342.529C342.439 214.14 342.3 214.324 342.111 214.513C341.922 214.698 341.676 214.856 341.371 214.985C341.066 215.111 340.698 215.174 340.267 215.174ZM340.53 214.036C340.965 214.036 341.332 213.951 341.634 213.782C341.939 213.61 342.171 213.388 342.33 213.116C342.489 212.841 342.569 212.549 342.569 212.241V211.222C342.516 211.278 342.41 211.329 342.251 211.376C342.095 211.419 341.916 211.459 341.714 211.495C341.511 211.528 341.314 211.556 341.122 211.58C340.933 211.603 340.776 211.623 340.65 211.639C340.358 211.679 340.088 211.742 339.839 211.828C339.591 211.914 339.392 212.04 339.243 212.206C339.094 212.372 339.019 212.594 339.019 212.872C339.019 213.257 339.162 213.547 339.447 213.742C339.732 213.938 340.093 214.036 340.53 214.036ZM345.888 215V207.364H347.205V208.552H347.285C347.421 208.154 347.668 207.838 348.026 207.602C348.384 207.364 348.79 207.244 349.244 207.244C349.453 207.244 349.638 207.269 349.801 207.319C349.963 207.369 350.106 207.437 350.228 207.523L349.786 208.671C349.7 208.625 349.6 208.588 349.487 208.562C349.375 208.535 349.246 208.522 349.1 208.522C348.745 208.522 348.429 208.598 348.15 208.751C347.872 208.903 347.651 209.11 347.489 209.372C347.33 209.634 347.25 209.934 347.25 210.272V215H345.888ZM354.193 215.159C353.463 215.159 352.835 214.99 352.308 214.652C351.781 214.314 351.377 213.848 351.095 213.255C350.814 212.662 350.673 211.984 350.673 211.222C350.673 210.443 350.817 209.757 351.105 209.163C351.397 208.57 351.805 208.106 352.328 207.771C352.852 207.433 353.467 207.264 354.173 207.264C354.736 207.264 355.24 207.369 355.684 207.577C356.128 207.783 356.489 208.073 356.768 208.447C357.046 208.822 357.215 209.259 357.275 209.76H355.938C355.855 209.405 355.666 209.097 355.371 208.835C355.079 208.57 354.688 208.438 354.198 208.438C353.767 208.438 353.389 208.55 353.064 208.776C352.743 209.001 352.491 209.319 352.308 209.73C352.129 210.141 352.04 210.625 352.04 211.182C352.04 211.752 352.128 212.246 352.303 212.663C352.482 213.081 352.733 213.406 353.054 213.638C353.379 213.866 353.76 213.981 354.198 213.981C354.489 213.981 354.753 213.928 354.988 213.822C355.227 213.716 355.427 213.565 355.59 213.369C355.755 213.17 355.871 212.933 355.938 212.658H357.275C357.215 213.136 357.053 213.563 356.788 213.941C356.523 214.316 356.17 214.612 355.729 214.831C355.291 215.05 354.779 215.159 354.193 215.159ZM360.182 210.441V215H358.819V204.818H360.167V208.587H360.266C360.445 208.182 360.717 207.861 361.081 207.622C361.446 207.384 361.925 207.264 362.518 207.264C363.042 207.264 363.499 207.37 363.89 207.582C364.285 207.795 364.59 208.114 364.805 208.542C365.024 208.966 365.133 209.501 365.133 210.148V215H363.771V210.287C363.771 209.707 363.622 209.258 363.324 208.94C363.025 208.618 362.611 208.457 362.081 208.457C361.716 208.457 361.39 208.535 361.101 208.691C360.816 208.847 360.591 209.072 360.425 209.367C360.263 209.662 360.182 210.02 360.182 210.441ZM371.628 215H370.131L373.825 204.818H375.396L379.09 215H377.594L374.65 206.573H374.571L371.628 215ZM371.981 211.018H377.236V212.231H371.981V211.018ZM383.184 215.154C382.557 215.154 382.002 214.995 381.518 214.677C381.038 214.355 380.66 213.9 380.385 213.31C380.109 212.72 379.972 212.017 379.972 211.202C379.972 210.383 380.109 209.68 380.385 209.094C380.663 208.504 381.044 208.051 381.528 207.737C382.015 207.422 382.572 207.264 383.199 207.264C383.682 207.264 384.069 207.345 384.357 207.508C384.645 207.667 384.869 207.851 385.028 208.06C385.187 208.265 385.311 208.442 385.401 208.592H385.49V204.818H386.853V215H385.53V213.817H385.401C385.311 213.969 385.184 214.152 385.018 214.364C384.856 214.572 384.627 214.756 384.332 214.915C384.04 215.075 383.658 215.154 383.184 215.154ZM383.447 213.971C383.891 213.971 384.266 213.853 384.571 213.618C384.879 213.383 385.113 213.056 385.272 212.638C385.434 212.221 385.515 211.735 385.515 211.182C385.515 210.635 385.436 210.156 385.277 209.745C385.121 209.334 384.889 209.014 384.581 208.786C384.272 208.557 383.895 208.442 383.447 208.442C382.98 208.442 382.59 208.563 382.279 208.805C381.967 209.047 381.734 209.375 381.578 209.79C381.422 210.201 381.344 210.665 381.344 211.182C381.344 211.705 381.422 212.179 381.578 212.604C381.737 213.025 381.972 213.358 382.284 213.603C382.595 213.848 382.983 213.971 383.447 213.971ZM391.83 215.154C391.203 215.154 390.648 214.995 390.164 214.677C389.684 214.355 389.306 213.9 389.031 213.31C388.756 212.72 388.618 212.017 388.618 211.202C388.618 210.383 388.756 209.68 389.031 209.094C389.309 208.504 389.69 208.051 390.174 207.737C390.662 207.422 391.218 207.264 391.845 207.264C392.329 207.264 392.715 207.345 393.003 207.508C393.292 207.667 393.515 207.851 393.674 208.06C393.833 208.265 393.958 208.442 394.047 208.592H394.137V204.818H395.499V215H394.177V213.817H394.047C393.958 213.969 393.83 214.152 393.664 214.364C393.502 214.572 393.273 214.756 392.978 214.915C392.687 215.075 392.304 215.154 391.83 215.154ZM392.093 213.971C392.538 213.971 392.912 213.853 393.217 213.618C393.525 213.383 393.759 213.056 393.918 212.638C394.08 212.221 394.162 211.735 394.162 211.182C394.162 210.635 394.082 210.156 393.923 209.745C393.767 209.334 393.535 209.014 393.227 208.786C392.919 208.557 392.541 208.442 392.093 208.442C391.626 208.442 391.237 208.563 390.925 208.805C390.614 209.047 390.38 209.375 390.224 209.79C390.068 210.201 389.99 210.665 389.99 211.182C389.99 211.705 390.068 212.179 390.224 212.604C390.383 213.025 390.619 213.358 390.93 213.603C391.242 213.848 391.629 213.971 392.093 213.971ZM397.608 215V207.364H398.925V208.552H399.005C399.141 208.154 399.387 207.838 399.745 207.602C400.103 207.364 400.509 207.244 400.963 207.244C401.172 207.244 401.358 207.269 401.52 207.319C401.683 207.369 401.825 207.437 401.948 207.523L401.505 208.671C401.419 208.625 401.32 208.588 401.207 208.562C401.094 208.535 400.965 208.522 400.819 208.522C400.465 208.522 400.148 208.598 399.87 208.751C399.591 208.903 399.371 209.11 399.208 209.372C399.049 209.634 398.97 209.934 398.97 210.272V215H397.608ZM405.997 215.159C405.251 215.159 404.608 214.997 404.068 214.672C403.531 214.344 403.116 213.886 402.825 213.3C402.536 212.71 402.392 212.022 402.392 211.237C402.392 210.454 402.536 209.765 402.825 209.168C403.116 208.568 403.524 208.101 404.048 207.766C404.571 207.432 405.183 207.264 405.882 207.264C406.303 207.264 406.713 207.334 407.11 207.473C407.508 207.609 407.866 207.828 408.184 208.129C408.506 208.431 408.759 208.825 408.945 209.312C409.134 209.8 409.228 210.393 409.228 211.092V211.609H403.228V210.536H407.876C407.876 210.128 407.793 209.767 407.627 209.452C407.465 209.134 407.235 208.883 406.936 208.701C406.641 208.515 406.293 208.423 405.892 208.423C405.455 208.423 405.075 208.53 404.754 208.746C404.432 208.958 404.184 209.236 404.008 209.581C403.836 209.926 403.75 210.295 403.75 210.69V211.48C403.75 212.017 403.844 212.473 404.033 212.847C404.222 213.222 404.485 213.507 404.823 213.702C405.161 213.898 405.554 213.996 406.002 213.996C406.297 213.996 406.563 213.954 406.802 213.871C407.041 213.789 407.246 213.663 407.419 213.494C407.594 213.325 407.73 213.116 407.826 212.867L409.124 213.146C409.008 213.547 408.806 213.9 408.517 214.205C408.232 214.506 407.876 214.741 407.448 214.911C407.021 215.076 406.537 215.159 405.997 215.159ZM416.451 209.168L415.218 209.432C415.159 209.256 415.066 209.089 414.94 208.93C414.817 208.767 414.65 208.635 414.438 208.532C414.229 208.429 413.964 208.378 413.642 208.378C413.205 208.378 412.839 208.477 412.544 208.676C412.252 208.872 412.106 209.124 412.106 209.432C412.106 209.704 412.206 209.921 412.405 210.083C412.603 210.242 412.918 210.373 413.349 210.476L414.532 210.754C415.228 210.92 415.745 211.172 416.084 211.51C416.425 211.848 416.596 212.286 416.596 212.822C416.596 213.273 416.466 213.674 416.208 214.026C415.949 214.377 415.59 214.654 415.129 214.856C414.672 215.058 414.138 215.159 413.528 215.159C412.703 215.159 412.027 214.982 411.5 214.627C410.973 214.269 410.645 213.759 410.515 213.096L411.823 212.847C411.919 213.238 412.11 213.533 412.395 213.732C412.683 213.928 413.056 214.026 413.513 214.026C414.027 214.026 414.435 213.918 414.736 213.702C415.041 213.487 415.194 213.225 415.194 212.917C415.194 212.665 415.102 212.455 414.92 212.286C414.741 212.116 414.466 211.989 414.095 211.903L412.812 211.614C412.103 211.452 411.581 211.193 411.246 210.839C410.911 210.484 410.744 210.04 410.744 209.506C410.744 209.062 410.868 208.673 411.117 208.338C411.365 208 411.707 207.737 412.141 207.548C412.579 207.359 413.077 207.264 413.638 207.264C414.433 207.264 415.059 207.438 415.517 207.786C415.974 208.131 416.286 208.592 416.451 209.168ZM423.785 209.168L422.552 209.432C422.493 209.256 422.4 209.089 422.274 208.93C422.151 208.767 421.984 208.635 421.772 208.532C421.563 208.429 421.298 208.378 420.976 208.378C420.539 208.378 420.173 208.477 419.878 208.676C419.586 208.872 419.44 209.124 419.44 209.432C419.44 209.704 419.54 209.921 419.738 210.083C419.937 210.242 420.252 210.373 420.683 210.476L421.866 210.754C422.562 210.92 423.079 211.172 423.417 211.51C423.759 211.848 423.929 212.286 423.929 212.822C423.929 213.273 423.8 213.674 423.542 214.026C423.283 214.377 422.924 214.654 422.463 214.856C422.005 215.058 421.472 215.159 420.862 215.159C420.037 215.159 419.361 214.982 418.834 214.627C418.307 214.269 417.978 213.759 417.849 213.096L419.157 212.847C419.253 213.238 419.443 213.533 419.728 213.732C420.017 213.928 420.39 214.026 420.847 214.026C421.361 214.026 421.768 213.918 422.07 213.702C422.375 213.487 422.527 213.225 422.527 212.917C422.527 212.665 422.436 212.455 422.254 212.286C422.075 212.116 421.8 211.989 421.429 211.903L420.146 211.614C419.437 211.452 418.915 211.193 418.58 210.839C418.245 210.484 418.078 210.04 418.078 209.506C418.078 209.062 418.202 208.673 418.451 208.338C418.699 208 419.041 207.737 419.475 207.548C419.912 207.359 420.411 207.264 420.971 207.264C421.767 207.264 422.393 207.438 422.851 207.786C423.308 208.131 423.62 208.592 423.785 209.168Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 4 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: e >= 4 ? .1 : 0
                                                },
                                                d: "M326.722 47.4382C326.665 46.9576 326.437 46.5831 326.036 46.3146C325.638 46.0462 325.141 45.9119 324.544 45.9119C324.113 45.9119 323.739 45.9815 323.42 46.1207C323.106 46.2566 322.86 46.4439 322.685 46.6825C322.509 46.9212 322.421 47.1913 322.421 47.4929C322.418 47.7481 322.478 47.9669 322.6 48.1491C322.723 48.3314 322.88 48.4839 323.072 48.6065C323.268 48.7259 323.475 48.8253 323.694 48.9048C323.913 48.9844 324.12 49.049 324.315 49.0987L325.33 49.3672C325.628 49.4401 325.944 49.5429 326.279 49.6754C326.617 49.808 326.932 49.982 327.224 50.1974C327.519 50.4129 327.759 50.6847 327.945 51.0128C328.134 51.3409 328.228 51.7386 328.228 52.206C328.228 52.7727 328.082 53.2798 327.79 53.7273C327.499 54.1714 327.075 54.5244 326.518 54.7862C325.961 55.0447 325.286 55.174 324.494 55.174C323.749 55.174 323.101 55.0547 322.55 54.8161C322.004 54.5774 321.574 54.241 321.263 53.8068C320.955 53.3693 320.782 52.8539 320.746 52.2607H322.183C322.212 52.6352 322.335 52.9467 322.55 53.1953C322.769 53.4406 323.048 53.6229 323.386 53.7422C323.724 53.8615 324.092 53.9212 324.489 53.9212C324.94 53.9212 325.341 53.8499 325.692 53.7074C326.047 53.5616 326.327 53.3594 326.533 53.1009C326.738 52.839 326.841 52.5357 326.841 52.1911C326.841 51.8729 326.751 51.6143 326.572 51.4155C326.393 51.2133 326.155 51.0492 325.857 50.9233C325.562 50.794 325.233 50.6813 324.872 50.5852L323.649 50.2422C322.84 50.0168 322.201 49.6903 321.73 49.2628C321.259 48.8352 321.024 48.2718 321.024 47.5724C321.024 46.9924 321.182 46.487 321.496 46.0561C321.811 45.6219 322.237 45.2839 322.774 45.0419C323.311 44.8 323.913 44.679 324.579 44.679C325.255 44.679 325.853 44.7983 326.374 45.0369C326.897 45.2756 327.31 45.6037 327.612 46.0213C327.916 46.4356 328.076 46.9079 328.089 47.4382H326.722ZM333.178 55.1591C332.432 55.1591 331.789 54.9967 331.249 54.6719C330.712 54.3438 330.298 53.8864 330.006 53.2997C329.718 52.7098 329.574 52.022 329.574 51.2365C329.574 50.4543 329.718 49.7649 330.006 49.1683C330.298 48.5684 330.705 48.1011 331.229 47.7663C331.753 47.4316 332.364 47.2642 333.064 47.2642C333.485 47.2642 333.894 47.3338 334.292 47.473C334.689 47.6089 335.047 47.8277 335.365 48.1293C335.687 48.4309 335.94 48.8253 336.126 49.3125C336.315 49.7997 336.409 50.393 336.409 51.0923V51.6094H330.409V50.5355H335.057C335.057 50.1278 334.974 49.7666 334.809 49.4517C334.646 49.1335 334.416 48.8833 334.118 48.701C333.823 48.5154 333.475 48.4226 333.074 48.4226C332.636 48.4226 332.257 48.5303 331.935 48.7457C331.614 48.9579 331.365 49.2363 331.189 49.581C331.017 49.9257 330.931 50.2952 330.931 50.6896V51.4801C330.931 52.017 331.025 52.4728 331.214 52.8473C331.403 53.2218 331.667 53.5069 332.005 53.7024C332.343 53.898 332.735 53.9957 333.183 53.9957C333.478 53.9957 333.745 53.9543 333.983 53.8714C334.222 53.7886 334.427 53.6626 334.6 53.4936C334.775 53.3246 334.911 53.1158 335.007 52.8672L336.305 53.1456C336.189 53.5466 335.987 53.8996 335.699 54.2045C335.413 54.5062 335.057 54.7415 334.63 54.9105C334.202 55.0762 333.718 55.1591 333.178 55.1591ZM341.207 55.1591C340.477 55.1591 339.849 54.9901 339.322 54.652C338.795 54.3139 338.391 53.8482 338.109 53.255C337.828 52.6617 337.687 51.9839 337.687 51.2216C337.687 50.4427 337.831 49.7566 338.119 49.1634C338.411 48.5701 338.819 48.1061 339.342 47.7713C339.866 47.4332 340.481 47.2642 341.187 47.2642C341.75 47.2642 342.254 47.3686 342.698 47.5774C343.142 47.7829 343.503 48.0729 343.782 48.4474C344.06 48.822 344.229 49.2595 344.289 49.7599H342.952C342.869 49.4053 342.68 49.0971 342.385 48.8352C342.093 48.5701 341.702 48.4375 341.212 48.4375C340.781 48.4375 340.403 48.5502 340.078 48.7756C339.756 49.0009 339.505 49.3191 339.322 49.7301C339.143 50.1411 339.054 50.625 339.054 51.1818C339.054 51.7519 339.142 52.2457 339.317 52.6634C339.496 53.081 339.747 53.4058 340.068 53.6378C340.393 53.8665 340.774 53.9808 341.212 53.9808C341.503 53.9808 341.767 53.9278 342.002 53.8217C342.241 53.7157 342.441 53.5649 342.604 53.3693C342.769 53.1705 342.885 52.9335 342.952 52.6584H344.289C344.229 53.1357 344.067 53.5632 343.802 53.9411C343.537 54.3156 343.184 54.6122 342.743 54.831C342.305 55.0497 341.793 55.1591 341.207 55.1591ZM345.833 55V47.3636H347.151V48.5518H347.23C347.366 48.1541 347.613 47.8376 347.971 47.6023C348.329 47.3636 348.735 47.2443 349.189 47.2443C349.398 47.2443 349.584 47.2692 349.746 47.3189C349.908 47.3686 350.051 47.4366 350.174 47.5227L349.731 48.6712C349.645 48.6248 349.545 48.5883 349.433 48.5618C349.32 48.5353 349.191 48.522 349.045 48.522C348.69 48.522 348.374 48.5982 348.095 48.7507C347.817 48.9032 347.597 49.1103 347.434 49.3722C347.275 49.634 347.196 49.9339 347.196 50.272V55H345.833ZM354.222 55.1591C353.477 55.1591 352.834 54.9967 352.293 54.6719C351.756 54.3438 351.342 53.8864 351.051 53.2997C350.762 52.7098 350.618 52.022 350.618 51.2365C350.618 50.4543 350.762 49.7649 351.051 49.1683C351.342 48.5684 351.75 48.1011 352.274 47.7663C352.797 47.4316 353.409 47.2642 354.108 47.2642C354.529 47.2642 354.938 47.3338 355.336 47.473C355.734 47.6089 356.092 47.8277 356.41 48.1293C356.731 48.4309 356.985 48.8253 357.171 49.3125C357.359 49.7997 357.454 50.393 357.454 51.0923V51.6094H351.453V50.5355H356.102C356.102 50.1278 356.019 49.7666 355.853 49.4517C355.691 49.1335 355.46 48.8833 355.162 48.701C354.867 48.5154 354.519 48.4226 354.118 48.4226C353.68 48.4226 353.301 48.5303 352.979 48.7457C352.658 48.9579 352.409 49.2363 352.234 49.581C352.061 49.9257 351.975 50.2952 351.975 50.6896V51.4801C351.975 52.017 352.07 52.4728 352.259 52.8473C352.448 53.2218 352.711 53.5069 353.049 53.7024C353.387 53.898 353.78 53.9957 354.227 53.9957C354.522 53.9957 354.789 53.9543 355.028 53.8714C355.266 53.7886 355.472 53.6626 355.644 53.4936C355.82 53.3246 355.956 53.1158 356.052 52.8672L357.35 53.1456C357.234 53.5466 357.031 53.8996 356.743 54.2045C356.458 54.5062 356.102 54.7415 355.674 54.9105C355.247 55.0762 354.763 55.1591 354.222 55.1591ZM362.549 47.3636V48.4773H358.463V47.3636H362.549ZM359.591 45.5341H360.953V52.7827C360.953 53.0843 360.998 53.313 361.088 53.4688C361.18 53.6212 361.298 53.724 361.441 53.777C361.586 53.8267 361.742 53.8516 361.908 53.8516C362.034 53.8516 362.14 53.8449 362.226 53.8317C362.312 53.8151 362.38 53.8018 362.43 53.7919L362.688 54.9503C362.602 54.9801 362.483 55.0116 362.331 55.0447C362.178 55.0812 361.987 55.0994 361.759 55.0994C361.391 55.1027 361.041 55.0331 360.71 54.8906C360.382 54.7448 360.113 54.5227 359.904 54.2244C359.696 53.9228 359.591 53.545 359.591 53.0909V45.5341ZM367.988 55V44.8182H371.543C372.335 44.8182 372.99 44.9541 373.507 45.2259C374.024 45.4943 374.408 45.8672 374.66 46.3445C374.916 46.8217 375.043 47.367 375.043 47.9801C375.043 48.5966 374.916 49.1385 374.66 49.6058C374.405 50.0732 374.019 50.4394 373.502 50.7045C372.988 50.9664 372.337 51.0973 371.548 51.0973H368.784V49.8594H371.449C371.966 49.8594 372.383 49.7848 372.701 49.6357C373.023 49.4865 373.257 49.2727 373.402 48.9943C373.552 48.7126 373.626 48.3745 373.626 47.9801C373.626 47.5857 373.552 47.2443 373.402 46.956C373.257 46.6643 373.021 46.4406 372.697 46.2848C372.375 46.1257 371.952 46.0462 371.429 46.0462H369.405V55H367.988ZM372.92 50.4162L375.431 55H373.81L371.344 50.4162H372.92ZM379.921 55.1591C379.175 55.1591 378.532 54.9967 377.992 54.6719C377.455 54.3438 377.041 53.8864 376.749 53.2997C376.461 52.7098 376.317 52.022 376.317 51.2365C376.317 50.4543 376.461 49.7649 376.749 49.1683C377.041 48.5684 377.448 48.1011 377.972 47.7663C378.496 47.4316 379.107 47.2642 379.807 47.2642C380.228 47.2642 380.637 47.3338 381.035 47.473C381.432 47.6089 381.79 47.8277 382.108 48.1293C382.43 48.4309 382.684 48.8253 382.869 49.3125C383.058 49.7997 383.153 50.393 383.153 51.0923V51.6094H377.152V50.5355H381.8C381.8 50.1278 381.717 49.7666 381.552 49.4517C381.389 49.1335 381.159 48.8833 380.861 48.701C380.566 48.5154 380.218 48.4226 379.817 48.4226C379.379 48.4226 379 48.5303 378.678 48.7457C378.357 48.9579 378.108 49.2363 377.932 49.581C377.76 49.9257 377.674 50.2952 377.674 50.6896V51.4801C377.674 52.017 377.768 52.4728 377.957 52.8473C378.146 53.2218 378.41 53.5069 378.748 53.7024C379.086 53.898 379.479 53.9957 379.926 53.9957C380.221 53.9957 380.488 53.9543 380.726 53.8714C380.965 53.7886 381.171 53.6626 381.343 53.4936C381.519 53.3246 381.654 53.1158 381.751 52.8672L383.048 53.1456C382.932 53.5466 382.73 53.8996 382.442 54.2045C382.157 54.5062 381.8 54.7415 381.373 54.9105C380.945 55.0762 380.461 55.1591 379.921 55.1591ZM387.95 55.1591C387.22 55.1591 386.592 54.9901 386.065 54.652C385.538 54.3139 385.134 53.8482 384.852 53.255C384.571 52.6617 384.43 51.9839 384.43 51.2216C384.43 50.4427 384.574 49.7566 384.862 49.1634C385.154 48.5701 385.562 48.1061 386.085 47.7713C386.609 47.4332 387.224 47.2642 387.93 47.2642C388.493 47.2642 388.997 47.3686 389.441 47.5774C389.885 47.7829 390.246 48.0729 390.525 48.4474C390.803 48.822 390.972 49.2595 391.032 49.7599H389.695C389.612 49.4053 389.423 49.0971 389.128 48.8352C388.836 48.5701 388.445 48.4375 387.955 48.4375C387.524 48.4375 387.146 48.5502 386.821 48.7756C386.5 49.0009 386.248 49.3191 386.065 49.7301C385.886 50.1411 385.797 50.625 385.797 51.1818C385.797 51.7519 385.885 52.2457 386.06 52.6634C386.239 53.081 386.49 53.4058 386.811 53.6378C387.136 53.8665 387.517 53.9808 387.955 53.9808C388.246 53.9808 388.51 53.9278 388.745 53.8217C388.984 53.7157 389.184 53.5649 389.347 53.3693C389.512 53.1705 389.628 52.9335 389.695 52.6584H391.032C390.972 53.1357 390.81 53.5632 390.545 53.9411C390.28 54.3156 389.927 54.6122 389.486 54.831C389.048 55.0497 388.536 55.1591 387.95 55.1591ZM395.748 55.1591C395.042 55.1591 394.426 54.995 393.899 54.6669C393.372 54.3355 392.961 53.8748 392.666 53.2848C392.374 52.6948 392.228 52.0071 392.228 51.2216C392.228 50.4261 392.374 49.7318 392.666 49.1385C392.961 48.5452 393.372 48.0845 393.899 47.7564C394.426 47.4283 395.042 47.2642 395.748 47.2642C396.454 47.2642 397.071 47.4283 397.598 47.7564C398.125 48.0845 398.534 48.5452 398.826 49.1385C399.121 49.7318 399.268 50.4261 399.268 51.2216C399.268 52.0071 399.121 52.6948 398.826 53.2848C398.534 53.8748 398.125 54.3355 397.598 54.6669C397.071 54.995 396.454 55.1591 395.748 55.1591ZM395.748 53.9858C396.239 53.9858 396.641 53.8582 396.956 53.603C397.275 53.3478 397.51 53.0114 397.662 52.5938C397.818 52.1728 397.896 51.7138 397.896 51.2166C397.896 50.7195 397.818 50.2604 397.662 49.8395C397.51 49.4152 397.275 49.0755 396.956 48.8203C396.641 48.5618 396.239 48.4325 395.748 48.4325C395.258 48.4325 394.853 48.5618 394.535 48.8203C394.217 49.0755 393.98 49.4152 393.824 49.8395C393.672 50.2604 393.596 50.7195 393.596 51.2166C393.596 51.7138 393.672 52.1728 393.824 52.5938C393.98 53.0114 394.217 53.3478 394.535 53.603C394.853 53.8582 395.258 53.9858 395.748 53.9858ZM407.039 47.3636L404.245 55H402.814L400.02 47.3636H401.486L403.49 53.3246H403.569L405.573 47.3636H407.039ZM411.389 55.1591C410.643 55.1591 410 54.9967 409.46 54.6719C408.923 54.3438 408.509 53.8864 408.217 53.2997C407.929 52.7098 407.785 52.022 407.785 51.2365C407.785 50.4543 407.929 49.7649 408.217 49.1683C408.509 48.5684 408.917 48.1011 409.44 47.7663C409.964 47.4316 410.575 47.2642 411.275 47.2642C411.696 47.2642 412.105 47.3338 412.503 47.473C412.9 47.6089 413.258 47.8277 413.577 48.1293C413.898 48.4309 414.152 48.8253 414.337 49.3125C414.526 49.7997 414.621 50.393 414.621 51.0923V51.6094H408.62V50.5355H413.268C413.268 50.1278 413.186 49.7666 413.02 49.4517C412.857 49.1335 412.627 48.8833 412.329 48.701C412.034 48.5154 411.686 48.4226 411.285 48.4226C410.847 48.4226 410.468 48.5303 410.146 48.7457C409.825 48.9579 409.576 49.2363 409.4 49.581C409.228 49.9257 409.142 50.2952 409.142 50.6896V51.4801C409.142 52.017 409.236 52.4728 409.425 52.8473C409.614 53.2218 409.878 53.5069 410.216 53.7024C410.554 53.898 410.947 53.9957 411.394 53.9957C411.689 53.9957 411.956 53.9543 412.195 53.8714C412.433 53.7886 412.639 53.6626 412.811 53.4936C412.987 53.3246 413.123 53.1158 413.219 52.8672L414.516 53.1456C414.4 53.5466 414.198 53.8996 413.91 54.2045C413.625 54.5062 413.268 54.7415 412.841 54.9105C412.413 55.0762 411.929 55.1591 411.389 55.1591ZM416.246 55V47.3636H417.563V48.5518H417.643C417.782 48.1541 418.029 47.8376 418.384 47.6023C418.742 47.3636 419.148 47.2443 419.602 47.2443C419.691 47.2443 419.799 47.2476 419.925 47.2543C420.054 47.2609 420.155 47.2692 420.228 47.2791V48.6065C420.175 48.5933 420.074 48.5767 419.925 48.5568C419.779 48.5336 419.628 48.522 419.472 48.522C419.114 48.522 418.795 48.5966 418.513 48.7457C418.234 48.8949 418.014 49.102 417.852 49.3672C417.689 49.6323 417.608 49.9339 417.608 50.272V55H416.246ZM422.572 57.8636C422.36 57.8636 422.167 57.8471 421.995 57.8139C421.823 57.7808 421.698 57.746 421.622 57.7095L421.955 56.5661C422.234 56.639 422.481 56.6671 422.696 56.6506C422.911 56.6373 423.102 56.5511 423.268 56.392C423.433 56.233 423.583 55.9744 423.715 55.6165L423.914 55.0746L421.105 47.3636H422.572L424.575 53.3544H424.655L426.658 47.3636H428.125L424.938 56.054C424.792 56.4517 424.608 56.7848 424.386 57.0533C424.168 57.325 423.907 57.5272 423.606 57.6598C423.304 57.7957 422.959 57.8636 422.572 57.8636ZM433.337 55V44.8182H436.891C437.687 44.8182 438.341 44.9624 438.855 45.2507C439.372 45.5391 439.757 45.9302 440.009 46.424C440.264 46.9178 440.391 47.4714 440.391 48.0845C440.391 48.701 440.264 49.2578 440.009 49.755C439.757 50.2488 439.372 50.6416 438.855 50.9332C438.341 51.2216 437.688 51.3658 436.896 51.3658H434.41V50.1428H436.797C437.317 50.1428 437.736 50.0533 438.055 49.8743C438.373 49.6953 438.605 49.4517 438.751 49.1435C438.9 48.8319 438.974 48.4789 438.974 48.0845C438.974 47.6901 438.9 47.3404 438.751 47.0355C438.605 46.7273 438.371 46.4853 438.05 46.3097C437.728 46.134 437.304 46.0462 436.777 46.0462H434.754V55H433.337ZM443.402 50.4411V55H442.04V44.8182H443.387V48.5866H443.487C443.666 48.1823 443.938 47.8608 444.302 47.6222C444.667 47.3835 445.146 47.2642 445.739 47.2642C446.263 47.2642 446.72 47.3703 447.111 47.5824C447.506 47.7945 447.81 48.1143 448.026 48.5419C448.245 48.9661 448.354 49.5014 448.354 50.1477V55H446.992V50.2869C446.992 49.7069 446.843 49.2578 446.544 48.9396C446.246 48.6181 445.832 48.4574 445.301 48.4574C444.937 48.4574 444.61 48.5353 444.322 48.6911C444.037 48.8468 443.812 49.0722 443.646 49.3672C443.484 49.6622 443.402 50.0201 443.402 50.4411ZM450.317 55V47.3636H451.635V48.5518H451.714C451.85 48.1541 452.097 47.8376 452.455 47.6023C452.813 47.3636 453.219 47.2443 453.673 47.2443C453.882 47.2443 454.068 47.2692 454.23 47.3189C454.392 47.3686 454.535 47.4366 454.658 47.5227L454.215 48.6712C454.129 48.6248 454.029 48.5883 453.917 48.5618C453.804 48.5353 453.675 48.522 453.529 48.522C453.174 48.522 452.858 48.5982 452.579 48.7507C452.301 48.9032 452.081 49.1103 451.918 49.3722C451.759 49.634 451.68 49.9339 451.68 50.272V55H450.317ZM457.901 55.174C457.417 55.174 456.978 55.0829 456.583 54.9006C456.192 54.7183 455.883 54.4548 455.654 54.1101C455.425 53.7621 455.311 53.3378 455.311 52.8374C455.311 52.4032 455.395 52.0485 455.564 51.7734C455.733 51.495 455.959 51.2763 456.24 51.1172C456.525 50.9581 456.842 50.8388 457.19 50.7592C457.541 50.6797 457.896 50.6167 458.254 50.5703C458.715 50.514 459.088 50.4692 459.373 50.4361C459.661 50.4029 459.87 50.3482 459.999 50.272C460.132 50.1925 460.198 50.0616 460.198 49.8793V49.8395C460.198 49.3854 460.072 49.0324 459.82 48.7805C459.568 48.5286 459.189 48.4027 458.682 48.4027C458.158 48.4027 457.745 48.517 457.444 48.7457C457.145 48.9744 456.938 49.2263 456.822 49.5014L455.539 49.1484C455.718 48.6844 455.97 48.3149 456.295 48.0398C456.62 47.7647 456.986 47.5675 457.394 47.4482C457.805 47.3255 458.224 47.2642 458.652 47.2642C458.933 47.2642 459.242 47.2973 459.576 47.3636C459.911 47.4299 460.228 47.5559 460.526 47.7415C460.828 47.9271 461.074 48.1972 461.267 48.5518C461.462 48.9032 461.56 49.3672 461.56 49.9439V55H460.223V53.9609H460.163C460.074 54.1399 459.934 54.3239 459.745 54.5128C459.557 54.6984 459.31 54.8558 459.005 54.9851C458.7 55.111 458.332 55.174 457.901 55.174ZM458.164 54.0355C458.599 54.0355 458.967 53.951 459.268 53.782C459.573 53.6096 459.805 53.3875 459.964 53.1158C460.123 52.8407 460.203 52.549 460.203 52.2408V51.2216C460.15 51.2779 460.044 51.3293 459.885 51.3757C459.729 51.4188 459.55 51.4586 459.348 51.495C459.146 51.5282 458.948 51.5563 458.756 51.5795C458.567 51.6027 458.41 51.6226 458.284 51.6392C457.992 51.679 457.722 51.742 457.473 51.8281C457.225 51.9143 457.026 52.0402 456.877 52.206C456.728 52.3717 456.653 52.5937 456.653 52.8722C456.653 53.2566 456.796 53.5466 457.081 53.7422C457.366 53.9377 457.727 54.0355 458.164 54.0355ZM469.12 49.1683L467.887 49.4318C467.827 49.2562 467.735 49.0888 467.609 48.9297C467.486 48.7673 467.319 48.6347 467.107 48.532C466.898 48.4292 466.633 48.3778 466.311 48.3778C465.874 48.3778 465.507 48.4773 465.212 48.6761C464.921 48.8717 464.775 49.1236 464.775 49.4318C464.775 49.7036 464.874 49.9207 465.073 50.0831C465.272 50.2422 465.587 50.3731 466.018 50.4759L467.201 50.7543C467.897 50.92 468.414 51.1719 468.752 51.5099C469.094 51.848 469.264 52.2855 469.264 52.8224C469.264 53.2732 469.135 53.6742 468.876 54.0256C468.618 54.3769 468.258 54.6536 467.798 54.8558C467.34 55.058 466.807 55.1591 466.197 55.1591C465.372 55.1591 464.695 54.9818 464.168 54.6271C463.641 54.2692 463.313 53.7588 463.184 53.0959L464.492 52.8473C464.588 53.2384 464.778 53.5334 465.063 53.7322C465.352 53.9278 465.724 54.0256 466.182 54.0256C466.696 54.0256 467.103 53.9179 467.405 53.7024C467.71 53.487 467.862 53.2251 467.862 52.9169C467.862 52.665 467.771 52.4545 467.589 52.2855C467.41 52.1165 467.135 51.9889 466.764 51.9027L465.481 51.6143C464.772 51.4519 464.25 51.1934 463.915 50.8388C463.58 50.4841 463.413 50.04 463.413 49.5064C463.413 49.0623 463.537 48.6728 463.786 48.3381C464.034 48 464.376 47.7365 464.81 47.5476C465.247 47.3587 465.746 47.2642 466.306 47.2642C467.102 47.2642 467.728 47.4382 468.185 47.7862C468.643 48.1309 468.954 48.5916 469.12 49.1683ZM474.112 55.1591C473.367 55.1591 472.724 54.9967 472.183 54.6719C471.646 54.3438 471.232 53.8864 470.94 53.2997C470.652 52.7098 470.508 52.022 470.508 51.2365C470.508 50.4543 470.652 49.7649 470.94 49.1683C471.232 48.5684 471.64 48.1011 472.163 47.7663C472.687 47.4316 473.299 47.2642 473.998 47.2642C474.419 47.2642 474.828 47.3338 475.226 47.473C475.624 47.6089 475.982 47.8277 476.3 48.1293C476.621 48.4309 476.875 48.8253 477.06 49.3125C477.249 49.7997 477.344 50.393 477.344 51.0923V51.6094H471.343V50.5355H475.992C475.992 50.1278 475.909 49.7666 475.743 49.4517C475.581 49.1335 475.35 48.8833 475.052 48.701C474.757 48.5154 474.409 48.4226 474.008 48.4226C473.57 48.4226 473.191 48.5303 472.869 48.7457C472.548 48.9579 472.299 49.2363 472.124 49.581C471.951 49.9257 471.865 50.2952 471.865 50.6896V51.4801C471.865 52.017 471.96 52.4728 472.149 52.8473C472.337 53.2218 472.601 53.5069 472.939 53.7024C473.277 53.898 473.67 53.9957 474.117 53.9957C474.412 53.9957 474.679 53.9543 474.918 53.8714C475.156 53.7886 475.362 53.6626 475.534 53.4936C475.71 53.3246 475.846 53.1158 475.942 52.8672L477.239 53.1456C477.123 53.5466 476.921 53.8996 476.633 54.2045C476.348 54.5062 475.992 54.7415 475.564 54.9105C475.136 55.0762 474.653 55.1591 474.112 55.1591Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 4 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: e >= 4 ? .4 : 0
                                                },
                                                d: "M321.163 95V84.8182H324.718C325.513 84.8182 326.168 84.9624 326.682 85.2507C327.199 85.5391 327.583 85.9302 327.835 86.424C328.09 86.9178 328.218 87.4714 328.218 88.0845C328.218 88.701 328.09 89.2578 327.835 89.755C327.583 90.2488 327.199 90.6416 326.682 90.9332C326.168 91.2216 325.515 91.3658 324.723 91.3658H322.237V90.1428H324.624C325.144 90.1428 325.563 90.0533 325.881 89.8743C326.2 89.6953 326.432 89.4517 326.577 89.1435C326.727 88.8319 326.801 88.4789 326.801 88.0845C326.801 87.6901 326.727 87.3404 326.577 87.0355C326.432 86.7273 326.198 86.4853 325.876 86.3097C325.555 86.134 325.131 86.0462 324.604 86.0462H322.58V95H321.163ZM329.867 95V87.3636H331.184V88.5518H331.264C331.403 88.1541 331.65 87.8376 332.005 87.6023C332.363 87.3636 332.769 87.2443 333.223 87.2443C333.312 87.2443 333.42 87.2476 333.546 87.2543C333.675 87.2609 333.776 87.2692 333.849 87.2791V88.6065C333.796 88.5933 333.695 88.5767 333.546 88.5568C333.4 88.5336 333.249 88.522 333.093 88.522C332.735 88.522 332.416 88.5966 332.134 88.7457C331.855 88.8949 331.635 89.102 331.473 89.3672C331.31 89.6323 331.229 89.9339 331.229 90.272V95H329.867ZM335.095 95V87.3636H336.457V95H335.095ZM335.786 86.1506C335.538 86.1506 335.326 86.0677 335.15 85.902C334.974 85.733 334.886 85.5308 334.886 85.2955C334.886 85.0634 334.974 84.8646 335.15 84.6989C335.326 84.5298 335.538 84.4453 335.786 84.4453C336.032 84.4453 336.242 84.5298 336.418 84.6989C336.593 84.8646 336.681 85.0634 336.681 85.2955C336.681 85.5308 336.593 85.733 336.418 85.902C336.242 86.0677 336.032 86.1506 335.786 86.1506ZM344.842 87.3636L342.047 95H340.616L337.822 87.3636H339.288L341.292 93.3246H341.371L343.375 87.3636H344.842ZM348.208 95.174C347.724 95.174 347.285 95.0829 346.891 94.9006C346.499 94.7183 346.19 94.4548 345.961 94.1101C345.732 93.7621 345.618 93.3378 345.618 92.8374C345.618 92.4032 345.702 92.0485 345.871 91.7734C346.04 91.495 346.266 91.2763 346.547 91.1172C346.833 90.9581 347.149 90.8388 347.497 90.7592C347.848 90.6797 348.203 90.6167 348.561 90.5703C349.022 90.514 349.395 90.4692 349.68 90.4361C349.968 90.4029 350.177 90.3482 350.306 90.272C350.439 90.1925 350.505 90.0616 350.505 89.8793V89.8395C350.505 89.3854 350.379 89.0324 350.127 88.7805C349.875 88.5286 349.496 88.4027 348.989 88.4027C348.465 88.4027 348.052 88.517 347.751 88.7457C347.452 88.9744 347.245 89.2263 347.129 89.5014L345.846 89.1484C346.025 88.6844 346.277 88.3149 346.602 88.0398C346.927 87.7647 347.293 87.5675 347.701 87.4482C348.112 87.3255 348.531 87.2642 348.959 87.2642C349.24 87.2642 349.549 87.2973 349.883 87.3636C350.218 87.4299 350.535 87.5559 350.833 87.7415C351.135 87.9271 351.382 88.1972 351.574 88.5518C351.769 88.9032 351.867 89.3672 351.867 89.9439V95H350.53V93.9609H350.47C350.381 94.1399 350.241 94.3239 350.052 94.5128C349.864 94.6984 349.617 94.8558 349.312 94.9851C349.007 95.111 348.639 95.174 348.208 95.174ZM348.471 94.0355C348.906 94.0355 349.274 93.951 349.575 93.782C349.88 93.6096 350.112 93.3875 350.271 93.1158C350.43 92.8407 350.51 92.549 350.51 92.2408V91.2216C350.457 91.2779 350.351 91.3293 350.192 91.3757C350.036 91.4188 349.857 91.4586 349.655 91.495C349.453 91.5282 349.255 91.5563 349.063 91.5795C348.874 91.6027 348.717 91.6226 348.591 91.6392C348.299 91.679 348.029 91.742 347.78 91.8281C347.532 91.9143 347.333 92.0402 347.184 92.206C347.035 92.3717 346.96 92.5937 346.96 92.8722C346.96 93.2566 347.103 93.5466 347.388 93.7422C347.673 93.9377 348.034 94.0355 348.471 94.0355ZM357.299 87.3636V88.4773H353.213V87.3636H357.299ZM354.341 85.5341H355.703V92.7827C355.703 93.0843 355.748 93.313 355.838 93.4688C355.93 93.6212 356.048 93.724 356.191 93.777C356.336 93.8267 356.492 93.8516 356.658 93.8516C356.784 93.8516 356.89 93.8449 356.976 93.8317C357.062 93.8151 357.13 93.8018 357.18 93.7919L357.438 94.9503C357.352 94.9801 357.233 95.0116 357.081 95.0447C356.928 95.0812 356.737 95.0994 356.509 95.0994C356.141 95.1027 355.791 95.0331 355.46 94.8906C355.132 94.7448 354.863 94.5227 354.654 94.2244C354.446 93.9228 354.341 93.545 354.341 93.0909V85.5341ZM362.068 95.1591C361.322 95.1591 360.679 94.9967 360.139 94.6719C359.602 94.3438 359.188 93.8864 358.896 93.2997C358.608 92.7098 358.463 92.022 358.463 91.2365C358.463 90.4543 358.608 89.7649 358.896 89.1683C359.188 88.5684 359.595 88.1011 360.119 87.7663C360.643 87.4316 361.254 87.2642 361.953 87.2642C362.374 87.2642 362.784 87.3338 363.181 87.473C363.579 87.6089 363.937 87.8277 364.255 88.1293C364.577 88.4309 364.83 88.8253 365.016 89.3125C365.205 89.7997 365.299 90.393 365.299 91.0923V91.6094H359.299V90.5355H363.947C363.947 90.1278 363.864 89.7666 363.698 89.4517C363.536 89.1335 363.306 88.8833 363.007 88.701C362.712 88.5154 362.364 88.4226 361.963 88.4226C361.526 88.4226 361.146 88.5303 360.825 88.7457C360.503 88.9579 360.255 89.2363 360.079 89.581C359.907 89.9257 359.821 90.2952 359.821 90.6896V91.4801C359.821 92.017 359.915 92.4728 360.104 92.8473C360.293 93.2218 360.556 93.5069 360.894 93.7024C361.233 93.898 361.625 93.9957 362.073 93.9957C362.368 93.9957 362.635 93.9543 362.873 93.8714C363.112 93.7886 363.317 93.6626 363.49 93.4936C363.665 93.3246 363.801 93.1158 363.897 92.8672L365.195 93.1456C365.079 93.5466 364.877 93.8996 364.588 94.2045C364.303 94.5062 363.947 94.7415 363.519 94.9105C363.092 95.0762 362.608 95.1591 362.068 95.1591ZM370.77 95V84.8182H372.186V89.755H372.311L376.701 84.8182H378.505L374.329 89.407L378.515 95H376.805L373.414 90.3764L372.186 91.7784V95H370.77ZM382.47 95.1591C381.724 95.1591 381.081 94.9967 380.541 94.6719C380.004 94.3438 379.589 93.8864 379.298 93.2997C379.009 92.7098 378.865 92.022 378.865 91.2365C378.865 90.4543 379.009 89.7649 379.298 89.1683C379.589 88.5684 379.997 88.1011 380.521 87.7663C381.044 87.4316 381.656 87.2642 382.355 87.2642C382.776 87.2642 383.186 87.3338 383.583 87.473C383.981 87.6089 384.339 87.8277 384.657 88.1293C384.979 88.4309 385.232 88.8253 385.418 89.3125C385.607 89.7997 385.701 90.393 385.701 91.0923V91.6094H379.7V90.5355H384.349C384.349 90.1278 384.266 89.7666 384.1 89.4517C383.938 89.1335 383.708 88.8833 383.409 88.701C383.114 88.5154 382.766 88.4226 382.365 88.4226C381.928 88.4226 381.548 88.5303 381.227 88.7457C380.905 88.9579 380.657 89.2363 380.481 89.581C380.309 89.9257 380.222 90.2952 380.222 90.6896V91.4801C380.222 92.017 380.317 92.4728 380.506 92.8473C380.695 93.2218 380.958 93.5069 381.296 93.7024C381.634 93.898 382.027 93.9957 382.475 93.9957C382.77 93.9957 383.036 93.9543 383.275 93.8714C383.514 93.7886 383.719 93.6626 383.892 93.4936C384.067 93.3246 384.203 93.1158 384.299 92.8672L385.597 93.1456C385.481 93.5466 385.279 93.8996 384.99 94.2045C384.705 94.5062 384.349 94.7415 383.921 94.9105C383.494 95.0762 383.01 95.1591 382.47 95.1591ZM387.959 97.8636C387.747 97.8636 387.555 97.8471 387.382 97.8139C387.21 97.7808 387.086 97.746 387.009 97.7095L387.343 96.5661C387.621 96.639 387.868 96.6671 388.083 96.6506C388.299 96.6373 388.489 96.5511 388.655 96.392C388.821 96.233 388.97 95.9744 389.102 95.6165L389.301 95.0746L386.492 87.3636H387.959L389.963 93.3544H390.042L392.046 87.3636H393.512L390.325 96.054C390.18 96.4517 389.996 96.7848 389.774 97.0533C389.555 97.325 389.295 97.5272 388.993 97.6598C388.691 97.7957 388.347 97.8636 387.959 97.8636Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 4 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: e >= 4 ? .6 : 0
                                                },
                                                d: "M321.163 135V124.818H327.398V126.046H322.58V129.288H326.94V130.516H322.58V135H321.163ZM329.047 135V127.364H330.364V128.552H330.444C330.579 128.154 330.826 127.838 331.184 127.602C331.542 127.364 331.948 127.244 332.402 127.244C332.611 127.244 332.797 127.269 332.959 127.319C333.122 127.369 333.264 127.437 333.387 127.523L332.944 128.671C332.858 128.625 332.759 128.588 332.646 128.562C332.533 128.535 332.404 128.522 332.258 128.522C331.904 128.522 331.587 128.598 331.309 128.751C331.03 128.903 330.81 129.11 330.647 129.372C330.488 129.634 330.409 129.934 330.409 130.272V135H329.047ZM337.351 135.159C336.645 135.159 336.029 134.995 335.502 134.667C334.975 134.335 334.564 133.875 334.269 133.285C333.977 132.695 333.831 132.007 333.831 131.222C333.831 130.426 333.977 129.732 334.269 129.138C334.564 128.545 334.975 128.085 335.502 127.756C336.029 127.428 336.645 127.264 337.351 127.264C338.057 127.264 338.674 127.428 339.201 127.756C339.727 128.085 340.137 128.545 340.428 129.138C340.723 129.732 340.871 130.426 340.871 131.222C340.871 132.007 340.723 132.695 340.428 133.285C340.137 133.875 339.727 134.335 339.201 134.667C338.674 134.995 338.057 135.159 337.351 135.159ZM337.351 133.986C337.842 133.986 338.244 133.858 338.559 133.603C338.877 133.348 339.113 133.011 339.265 132.594C339.421 132.173 339.499 131.714 339.499 131.217C339.499 130.719 339.421 130.26 339.265 129.839C339.113 129.415 338.877 129.076 338.559 128.82C338.244 128.562 337.842 128.433 337.351 128.433C336.861 128.433 336.456 128.562 336.138 128.82C335.82 129.076 335.583 129.415 335.427 129.839C335.275 130.26 335.198 130.719 335.198 131.217C335.198 131.714 335.275 132.173 335.427 132.594C335.583 133.011 335.82 133.348 336.138 133.603C336.456 133.858 336.861 133.986 337.351 133.986ZM342.497 135V127.364H343.805V128.587H343.904C344.063 128.172 344.322 127.849 344.68 127.617C345.038 127.382 345.467 127.264 345.968 127.264C346.475 127.264 346.899 127.382 347.24 127.617C347.585 127.849 347.845 128.172 348.021 128.587H348.1C348.289 128.186 348.581 127.866 348.975 127.627C349.37 127.385 349.842 127.264 350.392 127.264C351.082 127.264 351.643 127.48 352.078 127.911C352.515 128.341 352.734 128.999 352.734 129.884V135H351.372V129.969C351.372 129.432 351.226 129.046 350.934 128.81C350.643 128.575 350.296 128.457 349.895 128.457C349.388 128.457 348.995 128.612 348.717 128.92C348.438 129.225 348.299 129.614 348.299 130.088V135H346.932V129.864C346.932 129.44 346.798 129.1 346.529 128.845C346.261 128.587 345.915 128.457 345.49 128.457C345.199 128.457 344.929 128.534 344.68 128.686C344.435 128.839 344.236 129.051 344.083 129.322C343.934 129.594 343.86 129.909 343.86 130.267V135H342.497ZM359.96 124.818V135H358.543V124.818H359.96ZM363.428 130.441V135H362.065V127.364H363.373V128.587H363.472C363.648 128.189 363.921 127.869 364.293 127.627C364.664 127.385 365.138 127.264 365.714 127.264C366.235 127.264 366.689 127.372 367.077 127.587C367.464 127.803 367.766 128.124 367.981 128.552C368.2 128.976 368.31 129.508 368.31 130.148V135H366.947V130.287C366.947 129.714 366.798 129.266 366.5 128.945C366.202 128.62 365.794 128.457 365.277 128.457C364.919 128.457 364.601 128.535 364.322 128.691C364.044 128.847 363.825 129.072 363.666 129.367C363.507 129.662 363.428 130.02 363.428 130.441ZM373.143 135.154C372.516 135.154 371.961 134.995 371.477 134.677C370.997 134.355 370.619 133.9 370.344 133.31C370.069 132.72 369.931 132.017 369.931 131.202C369.931 130.383 370.069 129.68 370.344 129.094C370.622 128.504 371.003 128.051 371.487 127.737C371.974 127.422 372.531 127.264 373.158 127.264C373.642 127.264 374.028 127.345 374.316 127.508C374.604 127.667 374.828 127.851 374.987 128.06C375.146 128.265 375.271 128.442 375.36 128.592H375.45V124.818H376.812V135H375.489V133.817H375.36C375.271 133.969 375.143 134.152 374.977 134.364C374.815 134.572 374.586 134.756 374.291 134.915C373.999 135.075 373.617 135.154 373.143 135.154ZM373.406 133.971C373.85 133.971 374.225 133.853 374.53 133.618C374.838 133.383 375.072 133.056 375.231 132.638C375.393 132.221 375.474 131.735 375.474 131.182C375.474 130.635 375.395 130.156 375.236 129.745C375.08 129.334 374.848 129.014 374.54 128.786C374.232 128.557 373.854 128.442 373.406 128.442C372.939 128.442 372.549 128.563 372.238 128.805C371.926 129.047 371.693 129.375 371.537 129.79C371.381 130.201 371.303 130.665 371.303 131.182C371.303 131.705 371.381 132.179 371.537 132.604C371.696 133.025 371.931 133.358 372.243 133.603C372.554 133.848 372.942 133.971 373.406 133.971ZM382.177 135.159C381.431 135.159 380.788 134.997 380.248 134.672C379.711 134.344 379.297 133.886 379.005 133.3C378.717 132.71 378.572 132.022 378.572 131.237C378.572 130.454 378.717 129.765 379.005 129.168C379.297 128.568 379.704 128.101 380.228 127.766C380.752 127.432 381.363 127.264 382.062 127.264C382.483 127.264 382.893 127.334 383.29 127.473C383.688 127.609 384.046 127.828 384.364 128.129C384.686 128.431 384.939 128.825 385.125 129.312C385.314 129.8 385.408 130.393 385.408 131.092V131.609H379.408V130.536H384.056C384.056 130.128 383.973 129.767 383.808 129.452C383.645 129.134 383.415 128.883 383.116 128.701C382.821 128.515 382.473 128.423 382.072 128.423C381.635 128.423 381.255 128.53 380.934 128.746C380.612 128.958 380.364 129.236 380.188 129.581C380.016 129.926 379.93 130.295 379.93 130.69V131.48C379.93 132.017 380.024 132.473 380.213 132.847C380.402 133.222 380.665 133.507 381.004 133.702C381.342 133.898 381.734 133.996 382.182 133.996C382.477 133.996 382.744 133.954 382.982 133.871C383.221 133.789 383.426 133.663 383.599 133.494C383.774 133.325 383.91 133.116 384.006 132.867L385.304 133.146C385.188 133.547 384.986 133.9 384.697 134.205C384.412 134.506 384.056 134.741 383.629 134.911C383.201 135.076 382.717 135.159 382.177 135.159ZM387.896 127.364L389.641 130.396L391.391 127.364H392.908L390.491 131.182L392.917 135H391.406L389.641 132.102L387.881 135H386.36L388.756 131.182L386.375 127.364H387.896Z",
                                                fill: "#5F5F5F"
                                            }), (0, c.jsx)(h.E.path, {
                                                animate: e >= 4 ? "show" : "hidden",
                                                variants: k,
                                                transition: { ...y,
                                                    delay: e >= 4 ? .8 : 0
                                                },
                                                d: "M329.163 175V164.818H332.718C333.513 164.818 334.168 164.962 334.682 165.251C335.199 165.539 335.583 165.93 335.835 166.424C336.09 166.918 336.218 167.471 336.218 168.085C336.218 168.701 336.09 169.258 335.835 169.755C335.583 170.249 335.199 170.642 334.682 170.933C334.168 171.222 333.515 171.366 332.723 171.366H330.237V170.143H332.624C333.144 170.143 333.563 170.053 333.881 169.874C334.2 169.695 334.432 169.452 334.577 169.143C334.727 168.832 334.801 168.479 334.801 168.085C334.801 167.69 334.727 167.34 334.577 167.036C334.432 166.727 334.198 166.485 333.876 166.31C333.555 166.134 333.131 166.046 332.604 166.046H330.58V175H329.163ZM337.867 175V167.364H339.184V168.552H339.264C339.403 168.154 339.65 167.838 340.005 167.602C340.363 167.364 340.769 167.244 341.223 167.244C341.312 167.244 341.42 167.248 341.546 167.254C341.675 167.261 341.776 167.269 341.849 167.279V168.607C341.796 168.593 341.695 168.577 341.546 168.557C341.4 168.534 341.249 168.522 341.093 168.522C340.735 168.522 340.416 168.597 340.134 168.746C339.855 168.895 339.635 169.102 339.473 169.367C339.31 169.632 339.229 169.934 339.229 170.272V175H337.867ZM343.095 175V167.364H344.457V175H343.095ZM343.786 166.151C343.538 166.151 343.326 166.068 343.15 165.902C342.974 165.733 342.886 165.531 342.886 165.295C342.886 165.063 342.974 164.865 343.15 164.699C343.326 164.53 343.538 164.445 343.786 164.445C344.032 164.445 344.242 164.53 344.418 164.699C344.593 164.865 344.681 165.063 344.681 165.295C344.681 165.531 344.593 165.733 344.418 165.902C344.242 166.068 344.032 166.151 343.786 166.151ZM352.842 167.364L350.047 175H348.616L345.822 167.364H347.288L349.292 173.325H349.371L351.375 167.364H352.842ZM356.208 175.174C355.724 175.174 355.285 175.083 354.891 174.901C354.499 174.718 354.19 174.455 353.961 174.11C353.732 173.762 353.618 173.338 353.618 172.837C353.618 172.403 353.702 172.049 353.871 171.773C354.04 171.495 354.266 171.276 354.547 171.117C354.833 170.958 355.149 170.839 355.497 170.759C355.848 170.68 356.203 170.617 356.561 170.57C357.022 170.514 357.395 170.469 357.68 170.436C357.968 170.403 358.177 170.348 358.306 170.272C358.439 170.192 358.505 170.062 358.505 169.879V169.839C358.505 169.385 358.379 169.032 358.127 168.781C357.875 168.529 357.496 168.403 356.989 168.403C356.465 168.403 356.052 168.517 355.751 168.746C355.452 168.974 355.245 169.226 355.129 169.501L353.846 169.148C354.025 168.684 354.277 168.315 354.602 168.04C354.927 167.765 355.293 167.567 355.701 167.448C356.112 167.326 356.531 167.264 356.959 167.264C357.24 167.264 357.549 167.297 357.883 167.364C358.218 167.43 358.535 167.556 358.833 167.741C359.135 167.927 359.382 168.197 359.574 168.552C359.769 168.903 359.867 169.367 359.867 169.944V175H358.53V173.961H358.47C358.381 174.14 358.241 174.324 358.052 174.513C357.864 174.698 357.617 174.856 357.312 174.985C357.007 175.111 356.639 175.174 356.208 175.174ZM356.471 174.036C356.906 174.036 357.274 173.951 357.575 173.782C357.88 173.61 358.112 173.388 358.271 173.116C358.43 172.841 358.51 172.549 358.51 172.241V171.222C358.457 171.278 358.351 171.329 358.192 171.376C358.036 171.419 357.857 171.459 357.655 171.495C357.453 171.528 357.255 171.556 357.063 171.58C356.874 171.603 356.717 171.623 356.591 171.639C356.299 171.679 356.029 171.742 355.78 171.828C355.532 171.914 355.333 172.04 355.184 172.206C355.035 172.372 354.96 172.594 354.96 172.872C354.96 173.257 355.103 173.547 355.388 173.742C355.673 173.938 356.034 174.036 356.471 174.036ZM365.299 167.364V168.477H361.213V167.364H365.299ZM362.341 165.534H363.703V172.783C363.703 173.084 363.748 173.313 363.838 173.469C363.93 173.621 364.048 173.724 364.191 173.777C364.336 173.827 364.492 173.852 364.658 173.852C364.784 173.852 364.89 173.845 364.976 173.832C365.062 173.815 365.13 173.802 365.18 173.792L365.438 174.95C365.352 174.98 365.233 175.012 365.081 175.045C364.928 175.081 364.737 175.099 364.509 175.099C364.141 175.103 363.791 175.033 363.46 174.891C363.132 174.745 362.863 174.523 362.654 174.224C362.446 173.923 362.341 173.545 362.341 173.091V165.534ZM370.068 175.159C369.322 175.159 368.679 174.997 368.139 174.672C367.602 174.344 367.188 173.886 366.896 173.3C366.608 172.71 366.463 172.022 366.463 171.237C366.463 170.454 366.608 169.765 366.896 169.168C367.188 168.568 367.595 168.101 368.119 167.766C368.643 167.432 369.254 167.264 369.953 167.264C370.374 167.264 370.784 167.334 371.181 167.473C371.579 167.609 371.937 167.828 372.255 168.129C372.577 168.431 372.83 168.825 373.016 169.312C373.205 169.8 373.299 170.393 373.299 171.092V171.609H367.299V170.536H371.947C371.947 170.128 371.864 169.767 371.698 169.452C371.536 169.134 371.306 168.883 371.007 168.701C370.712 168.515 370.364 168.423 369.963 168.423C369.526 168.423 369.146 168.53 368.825 168.746C368.503 168.958 368.255 169.236 368.079 169.581C367.907 169.926 367.821 170.295 367.821 170.69V171.48C367.821 172.017 367.915 172.473 368.104 172.847C368.293 173.222 368.556 173.507 368.894 173.702C369.233 173.898 369.625 173.996 370.073 173.996C370.368 173.996 370.635 173.954 370.873 173.871C371.112 173.789 371.317 173.663 371.49 173.494C371.665 173.325 371.801 173.116 371.897 172.867L373.195 173.146C373.079 173.547 372.877 173.9 372.588 174.205C372.303 174.506 371.947 174.741 371.519 174.911C371.092 175.076 370.608 175.159 370.068 175.159ZM378.77 175V164.818H380.186V169.755H380.311L384.701 164.818H386.505L382.329 169.407L386.515 175H384.805L381.414 170.376L380.186 171.778V175H378.77ZM390.47 175.159C389.724 175.159 389.081 174.997 388.541 174.672C388.004 174.344 387.589 173.886 387.298 173.3C387.009 172.71 386.865 172.022 386.865 171.237C386.865 170.454 387.009 169.765 387.298 169.168C387.589 168.568 387.997 168.101 388.521 167.766C389.044 167.432 389.656 167.264 390.355 167.264C390.776 167.264 391.186 167.334 391.583 167.473C391.981 167.609 392.339 167.828 392.657 168.129C392.979 168.431 393.232 168.825 393.418 169.312C393.607 169.8 393.701 170.393 393.701 171.092V171.609H387.7V170.536H392.349C392.349 170.128 392.266 169.767 392.1 169.452C391.938 169.134 391.708 168.883 391.409 168.701C391.114 168.515 390.766 168.423 390.365 168.423C389.928 168.423 389.548 168.53 389.227 168.746C388.905 168.958 388.657 169.236 388.481 169.581C388.309 169.926 388.222 170.295 388.222 170.69V171.48C388.222 172.017 388.317 172.473 388.506 172.847C388.695 173.222 388.958 173.507 389.296 173.702C389.634 173.898 390.027 173.996 390.475 173.996C390.77 173.996 391.036 173.954 391.275 173.871C391.514 173.789 391.719 173.663 391.892 173.494C392.067 173.325 392.203 173.116 392.299 172.867L393.597 173.146C393.481 173.547 393.279 173.9 392.99 174.205C392.705 174.506 392.349 174.741 391.921 174.911C391.494 175.076 391.01 175.159 390.47 175.159ZM395.959 177.864C395.747 177.864 395.555 177.847 395.382 177.814C395.21 177.781 395.086 177.746 395.009 177.71L395.343 176.566C395.621 176.639 395.868 176.667 396.083 176.651C396.299 176.637 396.489 176.551 396.655 176.392C396.821 176.233 396.97 175.974 397.102 175.616L397.301 175.075L394.492 167.364H395.959L397.963 173.354H398.042L400.046 167.364H401.512L398.325 176.054C398.18 176.452 397.996 176.785 397.774 177.053C397.555 177.325 397.295 177.527 396.993 177.66C396.691 177.796 396.347 177.864 395.959 177.864Z",
                                                fill: "#5F5F5F"
                                            })]
                                        })]
                                    })
                                })
                            })
                        })
                    }, {}),
                    fluidity: (0, c.jsx)(() => (0, c.jsx)(eH, {
                        children: (0, c.jsx)("div", {
                            style: {
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "1rem",
                                padding: "3rem 0"
                            },
                            children: (0, c.jsx)(v, {})
                        })
                    }), {}),
                    delight: (0, c.jsx)(() => (0, c.jsx)(eH, {
                        children: (0, c.jsx)("div", {
                            className: m().container,
                            children: (0, c.jsx)(x, {
                                children: e => {
                                    let {
                                        create: t
                                    } = e;
                                    return (0, c.jsx)(g, {
                                        createParticle: t
                                    })
                                }
                            })
                        })
                    }), {}),
                    "delight-impact-curve": (0, c.jsx)(() => (0, c.jsx)(eH, {
                        children: (0, c.jsx)("div", {
                            style: {
                                paddingRight: "3.75rem"
                            },
                            children: (0, c.jsxs)("svg", {
                                width: "367",
                                height: "263",
                                viewBox: "0 0 367 263",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0, c.jsx)("path", {
                                    d: "M136.96 260V252H142.023V253.145H138.312V255.422H141.667V256.566H138.312V260H136.96ZM143.296 260V254H144.569V254.98H144.632C144.741 254.645 144.931 254.383 145.202 254.195C145.473 254.005 145.783 253.91 146.132 253.91C146.293 253.91 146.44 253.93 146.573 253.969C146.706 254.008 146.823 254.061 146.925 254.129L146.514 255.227C146.441 255.19 146.359 255.16 146.268 255.137C146.18 255.113 146.078 255.102 145.964 255.102C145.708 255.102 145.478 255.159 145.272 255.273C145.069 255.385 144.908 255.54 144.788 255.738C144.671 255.934 144.612 256.16 144.612 256.418V260H143.296ZM150.185 260.121C149.586 260.121 149.071 259.995 148.639 259.742C148.209 259.487 147.877 259.129 147.642 258.668C147.411 258.204 147.295 257.66 147.295 257.035C147.295 256.421 147.411 255.879 147.642 255.41C147.877 254.941 148.204 254.577 148.623 254.316C149.045 254.053 149.54 253.922 150.107 253.922C150.464 253.922 150.805 253.98 151.131 254.098C151.456 254.212 151.745 254.392 151.998 254.637C152.251 254.879 152.45 255.191 152.596 255.574C152.741 255.957 152.814 256.414 152.814 256.945V257.371H147.955V256.449H151.541C151.541 256.165 151.481 255.913 151.361 255.691C151.244 255.467 151.079 255.292 150.865 255.164C150.654 255.034 150.407 254.969 150.123 254.969C149.816 254.969 149.547 255.043 149.318 255.191C149.092 255.337 148.916 255.53 148.791 255.77C148.666 256.007 148.602 256.266 148.6 256.547V257.316C148.6 257.686 148.666 258.003 148.799 258.266C148.932 258.526 149.118 258.725 149.357 258.863C149.597 259.001 149.878 259.07 150.201 259.07C150.412 259.07 150.605 259.04 150.779 258.98C150.954 258.921 151.103 258.831 151.228 258.711C151.353 258.591 151.45 258.443 151.517 258.266L152.752 258.434C152.666 258.772 152.507 259.068 152.275 259.32C152.044 259.573 151.751 259.77 151.396 259.91C151.042 260.051 150.639 260.121 150.185 260.121ZM158.129 262.25V259.059H158.067C157.994 259.197 157.889 259.348 157.754 259.512C157.619 259.676 157.436 259.816 157.207 259.934C156.981 260.051 156.692 260.109 156.34 260.109C155.863 260.109 155.438 259.988 155.063 259.746C154.688 259.501 154.392 259.148 154.176 258.687C153.96 258.224 153.852 257.665 153.852 257.012C153.852 256.35 153.961 255.79 154.18 255.332C154.401 254.871 154.699 254.521 155.074 254.281C155.452 254.042 155.875 253.922 156.344 253.922C156.706 253.922 157 253.983 157.227 254.105C157.453 254.225 157.632 254.368 157.762 254.535C157.892 254.699 157.994 254.849 158.067 254.984H158.152V254H159.445V262.25H158.129ZM156.68 259.016C156.995 259.016 157.262 258.932 157.481 258.766C157.699 258.596 157.866 258.361 157.981 258.059C158.095 257.754 158.152 257.401 158.152 257C158.152 256.602 158.095 256.254 157.981 255.957C157.869 255.658 157.703 255.426 157.484 255.262C157.266 255.098 156.997 255.016 156.68 255.016C156.352 255.016 156.077 255.102 155.856 255.273C155.634 255.445 155.468 255.681 155.356 255.98C155.246 256.277 155.192 256.617 155.192 257C155.192 257.385 155.247 257.73 155.359 258.035C155.474 258.34 155.641 258.579 155.859 258.754C156.081 258.928 156.354 259.016 156.68 259.016ZM164.815 257.492V254H166.131V260H164.85V258.945H164.787C164.649 259.273 164.427 259.544 164.119 259.758C163.815 259.971 163.436 260.078 162.983 260.078C162.595 260.078 162.251 259.991 161.951 259.816C161.655 259.642 161.422 259.387 161.252 259.051C161.083 258.715 160.998 258.303 160.998 257.816V254H162.315V257.629C162.315 258.022 162.422 258.335 162.635 258.566C162.851 258.798 163.134 258.914 163.483 258.914C163.696 258.914 163.905 258.862 164.108 258.758C164.311 258.654 164.479 258.496 164.612 258.285C164.747 258.074 164.815 257.81 164.815 257.492ZM170.305 260.121C169.706 260.121 169.191 259.995 168.758 259.742C168.329 259.487 167.997 259.129 167.762 258.668C167.53 258.204 167.415 257.66 167.415 257.035C167.415 256.421 167.53 255.879 167.762 255.41C167.997 254.941 168.323 254.577 168.743 254.316C169.165 254.053 169.659 253.922 170.227 253.922C170.584 253.922 170.925 253.98 171.25 254.098C171.576 254.212 171.865 254.392 172.118 254.637C172.37 254.879 172.569 255.191 172.715 255.574C172.861 255.957 172.934 256.414 172.934 256.945V257.371H168.075V256.449H171.661C171.661 256.165 171.601 255.913 171.481 255.691C171.364 255.467 171.198 255.292 170.985 255.164C170.774 255.034 170.527 254.969 170.243 254.969C169.935 254.969 169.667 255.043 169.438 255.191C169.211 255.337 169.036 255.53 168.911 255.77C168.786 256.007 168.722 256.266 168.719 256.547V257.316C168.719 257.686 168.786 258.003 168.918 258.266C169.051 258.526 169.237 258.725 169.477 258.863C169.717 259.001 169.998 259.07 170.321 259.07C170.532 259.07 170.724 259.04 170.899 258.98C171.073 258.921 171.223 258.831 171.348 258.711C171.473 258.591 171.569 258.443 171.637 258.266L172.872 258.434C172.786 258.772 172.627 259.068 172.395 259.32C172.163 259.573 171.87 259.77 171.516 259.91C171.162 260.051 170.758 260.121 170.305 260.121ZM175.542 256.465V260H174.225V254H175.483V255.004H175.557C175.695 254.673 175.914 254.41 176.214 254.215C176.513 254.02 176.888 253.922 177.339 253.922C177.75 253.922 178.109 254.009 178.417 254.184C178.724 254.358 178.962 254.613 179.132 254.949C179.303 255.285 179.389 255.697 179.389 256.184V260H178.073V256.371C178.073 255.954 177.965 255.63 177.749 255.398C177.535 255.164 177.24 255.047 176.862 255.047C176.604 255.047 176.376 255.103 176.178 255.215C175.981 255.324 175.824 255.486 175.71 255.699C175.598 255.91 175.542 256.165 175.542 256.465ZM183.507 260.121C182.916 260.121 182.408 259.99 181.983 259.727C181.559 259.461 181.232 259.096 181.003 258.633C180.776 258.167 180.663 257.632 180.663 257.027C180.663 256.415 180.779 255.876 181.011 255.41C181.242 254.944 181.571 254.579 181.995 254.316C182.419 254.053 182.919 253.922 183.495 253.922C183.972 253.922 184.393 254.009 184.761 254.184C185.128 254.358 185.422 254.603 185.643 254.918C185.867 255.233 185.998 255.602 186.034 256.023H184.768C184.711 255.734 184.576 255.492 184.362 255.297C184.151 255.099 183.869 255 183.515 255C183.21 255 182.943 255.081 182.714 255.242C182.487 255.404 182.31 255.634 182.183 255.934C182.058 256.23 181.995 256.586 181.995 257C181.995 257.419 182.058 257.781 182.183 258.086C182.308 258.388 182.483 258.621 182.71 258.785C182.939 258.949 183.207 259.031 183.515 259.031C183.728 259.031 183.921 258.991 184.093 258.91C184.267 258.829 184.412 258.714 184.526 258.562C184.643 258.409 184.724 258.225 184.768 258.012H186.034C185.998 258.421 185.871 258.784 185.655 259.102C185.442 259.419 185.153 259.669 184.788 259.852C184.423 260.031 183.996 260.121 183.507 260.121ZM188.115 262.25C187.928 262.25 187.756 262.236 187.6 262.207C187.446 262.178 187.326 262.146 187.24 262.109L187.553 261.066C187.761 261.124 187.947 261.15 188.111 261.145C188.275 261.142 188.42 261.087 188.545 260.98C188.67 260.876 188.778 260.703 188.869 260.461L188.998 260.105L186.815 254H188.217L189.65 258.582H189.713L191.154 254H192.561L190.131 260.754C190.016 261.072 189.868 261.342 189.686 261.566C189.506 261.79 189.286 261.96 189.025 262.074C188.768 262.191 188.464 262.25 188.115 262.25ZM199.072 260.121C198.494 260.121 197.992 259.992 197.568 259.734C197.143 259.474 196.814 259.112 196.58 258.648C196.345 258.185 196.228 257.645 196.228 257.027C196.228 256.405 196.345 255.861 196.58 255.395C196.814 254.928 197.143 254.566 197.568 254.309C197.992 254.051 198.494 253.922 199.072 253.922C199.647 253.922 200.147 254.051 200.572 254.309C200.999 254.566 201.33 254.928 201.564 255.395C201.798 255.861 201.916 256.405 201.916 257.027C201.916 257.645 201.798 258.185 201.564 258.648C201.33 259.112 200.999 259.474 200.572 259.734C200.147 259.992 199.647 260.121 199.072 260.121ZM199.076 259.047C199.414 259.047 199.694 258.956 199.916 258.773C200.139 258.591 200.306 258.348 200.416 258.043C200.528 257.736 200.583 257.395 200.583 257.02C200.583 256.647 200.528 256.307 200.416 256C200.306 255.693 200.139 255.447 199.916 255.262C199.694 255.077 199.414 254.984 199.076 254.984C198.735 254.984 198.451 255.077 198.224 255.262C198 255.447 197.833 255.693 197.724 256C197.615 256.307 197.56 256.647 197.56 257.02C197.56 257.395 197.615 257.736 197.724 258.043C197.833 258.348 198 258.591 198.224 258.773C198.451 258.956 198.735 259.047 199.076 259.047ZM206.165 254V255.031H202.68V254H206.165ZM203.587 260V253.383C203.587 252.99 203.669 252.664 203.833 252.406C203.999 252.146 204.222 251.951 204.501 251.82C204.779 251.69 205.087 251.625 205.423 251.625C205.665 251.625 205.876 251.645 206.055 251.684C206.235 251.72 206.369 251.754 206.458 251.785L206.176 252.824C206.119 252.806 206.046 252.786 205.958 252.766C205.869 252.745 205.768 252.734 205.653 252.734C205.38 252.734 205.186 252.801 205.071 252.934C204.959 253.064 204.903 253.253 204.903 253.5V260H203.587ZM210.292 260V252H215.355V253.145H211.644V255.422H214.999V256.566H211.644V260H210.292ZM218.902 260.121C218.303 260.121 217.787 259.995 217.355 259.742C216.925 259.487 216.593 259.129 216.359 258.668C216.127 258.204 216.011 257.66 216.011 257.035C216.011 256.421 216.127 255.879 216.359 255.41C216.593 254.941 216.92 254.577 217.339 254.316C217.761 254.053 218.256 253.922 218.824 253.922C219.18 253.922 219.521 253.98 219.847 254.098C220.172 254.212 220.462 254.392 220.714 254.637C220.967 254.879 221.166 255.191 221.312 255.574C221.458 255.957 221.531 256.414 221.531 256.945V257.371H216.671V256.449H220.257C220.257 256.165 220.197 255.913 220.077 255.691C219.96 255.467 219.795 255.292 219.581 255.164C219.37 255.034 219.123 254.969 218.839 254.969C218.532 254.969 218.264 255.043 218.034 255.191C217.808 255.337 217.632 255.53 217.507 255.77C217.382 256.007 217.318 256.266 217.316 256.547V257.316C217.316 257.686 217.382 258.003 217.515 258.266C217.648 258.526 217.834 258.725 218.074 258.863C218.313 259.001 218.594 259.07 218.917 259.07C219.128 259.07 219.321 259.04 219.495 258.98C219.67 258.921 219.82 258.831 219.945 258.711C220.07 258.591 220.166 258.443 220.234 258.266L221.468 258.434C221.382 258.772 221.223 259.068 220.992 259.32C220.76 259.573 220.467 259.77 220.113 259.91C219.758 260.051 219.355 260.121 218.902 260.121ZM224.556 260.125C224.176 260.125 223.833 260.056 223.529 259.918C223.224 259.78 222.983 259.577 222.806 259.309C222.629 259.038 222.541 258.706 222.541 258.312C222.541 257.974 222.604 257.694 222.732 257.473C222.86 257.251 223.033 257.076 223.251 256.945C223.47 256.815 223.715 256.717 223.986 256.652C224.259 256.585 224.539 256.534 224.826 256.5C225.182 256.461 225.47 256.427 225.689 256.398C225.91 256.37 226.072 256.324 226.173 256.262C226.275 256.197 226.326 256.096 226.326 255.961V255.934C226.326 255.621 226.235 255.379 226.052 255.207C225.873 255.035 225.608 254.949 225.259 254.949C224.895 254.949 224.606 255.03 224.392 255.191C224.181 255.35 224.038 255.534 223.962 255.742L222.732 255.527C222.847 255.163 223.025 254.862 223.267 254.625C223.512 254.388 223.804 254.212 224.142 254.098C224.483 253.98 224.852 253.922 225.248 253.922C225.516 253.922 225.789 253.953 226.068 254.016C226.349 254.078 226.608 254.186 226.845 254.34C227.082 254.493 227.274 254.706 227.419 254.977C227.568 255.245 227.642 255.585 227.642 255.996V260H226.369V259.176H226.322C226.241 259.337 226.124 259.491 225.97 259.637C225.817 259.78 225.623 259.897 225.388 259.988C225.154 260.079 224.876 260.125 224.556 260.125ZM224.876 259.129C225.176 259.129 225.434 259.069 225.65 258.949C225.869 258.829 226.037 258.673 226.154 258.48C226.271 258.285 226.33 258.073 226.33 257.844V257.109C226.285 257.148 226.207 257.185 226.095 257.219C225.986 257.25 225.862 257.279 225.724 257.305C225.586 257.328 225.449 257.349 225.314 257.367C225.179 257.385 225.064 257.401 224.97 257.414C224.754 257.443 224.559 257.491 224.384 257.559C224.21 257.624 224.072 257.716 223.97 257.836C223.869 257.956 223.818 258.112 223.818 258.305C223.818 258.576 223.917 258.781 224.115 258.922C224.315 259.06 224.569 259.129 224.876 259.129ZM232.085 254V255.031H228.706V254H232.085ZM229.565 252.562H230.885V258.215C230.885 258.418 230.915 258.573 230.975 258.68C231.038 258.784 231.12 258.855 231.221 258.895C231.323 258.931 231.435 258.949 231.557 258.949C231.646 258.949 231.725 258.943 231.796 258.93C231.869 258.917 231.926 258.906 231.967 258.898L232.194 259.945C232.121 259.971 232.018 259.999 231.885 260.027C231.753 260.059 231.589 260.077 231.393 260.082C231.057 260.09 230.75 260.035 230.471 259.918C230.195 259.801 229.975 259.62 229.811 259.375C229.647 259.13 229.565 258.822 229.565 258.449V252.562ZM237.18 257.492V254H238.496V260H237.215V258.945H237.152C237.014 259.273 236.792 259.544 236.484 259.758C236.18 259.971 235.801 260.078 235.348 260.078C234.96 260.078 234.616 259.991 234.316 259.816C234.019 259.642 233.786 259.387 233.617 259.051C233.448 258.715 233.363 258.303 233.363 257.816V254H234.68V257.629C234.68 258.022 234.786 258.335 235 258.566C235.216 258.798 235.499 258.914 235.848 258.914C236.061 258.914 236.269 258.862 236.473 258.758C236.676 258.654 236.844 258.496 236.976 258.285C237.112 258.074 237.18 257.81 237.18 257.492ZM240.041 260V254H241.315V254.98H241.377C241.486 254.645 241.677 254.383 241.947 254.195C242.218 254.005 242.528 253.91 242.877 253.91C243.039 253.91 243.186 253.93 243.318 253.969C243.451 254.008 243.568 254.061 243.67 254.129L243.26 255.227C243.187 255.19 243.105 255.16 243.014 255.137C242.925 255.113 242.824 255.102 242.709 255.102C242.454 255.102 242.223 255.159 242.018 255.273C241.815 255.385 241.653 255.54 241.533 255.738C241.416 255.934 241.358 256.16 241.358 256.418V260H240.041ZM246.931 260.121C246.332 260.121 245.816 259.995 245.384 259.742C244.954 259.487 244.622 259.129 244.388 258.668C244.156 258.204 244.04 257.66 244.04 257.035C244.04 256.421 244.156 255.879 244.388 255.41C244.622 254.941 244.949 254.577 245.368 254.316C245.79 254.053 246.285 253.922 246.853 253.922C247.21 253.922 247.551 253.98 247.876 254.098C248.202 254.212 248.491 254.392 248.743 254.637C248.996 254.879 249.195 255.191 249.341 255.574C249.487 255.957 249.56 256.414 249.56 256.945V257.371H244.7V256.449H248.286C248.286 256.165 248.227 255.913 248.107 255.691C247.99 255.467 247.824 255.292 247.611 255.164C247.4 255.034 247.152 254.969 246.868 254.969C246.561 254.969 246.293 255.043 246.064 255.191C245.837 255.337 245.661 255.53 245.536 255.77C245.411 256.007 245.348 256.266 245.345 256.547V257.316C245.345 257.686 245.411 258.003 245.544 258.266C245.677 258.526 245.863 258.725 246.103 258.863C246.342 259.001 246.624 259.07 246.947 259.07C247.158 259.07 247.35 259.04 247.525 258.98C247.699 258.921 247.849 258.831 247.974 258.711C248.099 258.591 248.195 258.443 248.263 258.266L249.497 258.434C249.411 258.772 249.253 259.068 249.021 259.32C248.789 259.573 248.496 259.77 248.142 259.91C247.788 260.051 247.384 260.121 246.931 260.121ZM258.865 252H260.217V257.242C260.217 257.81 260.082 258.31 259.814 258.742C259.549 259.174 259.174 259.513 258.689 259.758C258.207 260.003 257.644 260.125 256.998 260.125C256.349 260.125 255.784 260.003 255.302 259.758C254.821 259.513 254.446 259.174 254.177 258.742C253.912 258.31 253.779 257.81 253.779 257.242V252H255.131V257.129C255.131 257.473 255.206 257.779 255.357 258.047C255.511 258.315 255.727 258.526 256.006 258.68C256.284 258.833 256.615 258.91 256.998 258.91C257.381 258.91 257.711 258.833 257.99 258.68C258.271 258.526 258.487 258.315 258.638 258.047C258.789 257.779 258.865 257.473 258.865 257.129V252ZM266.488 255.539L265.289 255.699C265.25 255.566 265.183 255.441 265.09 255.324C264.999 255.204 264.875 255.108 264.719 255.035C264.565 254.96 264.375 254.922 264.148 254.922C263.838 254.922 263.579 254.991 263.371 255.129C263.163 255.264 263.06 255.44 263.062 255.656C263.06 255.839 263.128 255.987 263.266 256.102C263.406 256.216 263.634 256.31 263.949 256.383L264.941 256.602C265.504 256.727 265.922 256.923 266.195 257.191C266.471 257.457 266.611 257.802 266.613 258.227C266.611 258.599 266.503 258.927 266.289 259.211C266.075 259.495 265.78 259.717 265.402 259.879C265.025 260.04 264.588 260.121 264.094 260.121C263.383 260.121 262.808 259.971 262.371 259.672C261.933 259.37 261.669 258.947 261.578 258.402L262.855 258.254C262.923 258.535 263.061 258.747 263.269 258.891C263.48 259.031 263.753 259.102 264.086 259.102C264.443 259.102 264.728 259.029 264.941 258.883C265.155 258.737 265.263 258.556 265.266 258.34C265.263 258.163 265.194 258.016 265.058 257.898C264.926 257.779 264.719 257.687 264.437 257.625L263.418 257.406C262.848 257.284 262.427 257.082 262.156 256.801C261.885 256.517 261.75 256.159 261.75 255.727C261.75 255.362 261.85 255.046 262.051 254.777C262.251 254.507 262.531 254.297 262.891 254.148C263.25 253.997 263.664 253.922 264.133 253.922C264.815 253.922 265.351 254.068 265.742 254.359C266.133 254.651 266.381 255.044 266.488 255.539ZM269.611 260.125C269.231 260.125 268.889 260.056 268.584 259.918C268.279 259.78 268.039 259.577 267.861 259.309C267.684 259.038 267.596 258.706 267.596 258.312C267.596 257.974 267.66 257.694 267.787 257.473C267.915 257.251 268.088 257.076 268.307 256.945C268.525 256.815 268.77 256.717 269.041 256.652C269.315 256.585 269.594 256.534 269.881 256.5C270.238 256.461 270.525 256.427 270.744 256.398C270.966 256.37 271.127 256.324 271.229 256.262C271.33 256.197 271.381 256.096 271.381 255.961V255.934C271.381 255.621 271.29 255.379 271.108 255.207C270.928 255.035 270.664 254.949 270.315 254.949C269.95 254.949 269.661 255.03 269.447 255.191C269.236 255.35 269.093 255.534 269.018 255.742L267.787 255.527C267.902 255.163 268.08 254.862 268.322 254.625C268.567 254.388 268.859 254.212 269.197 254.098C269.539 253.98 269.907 253.922 270.303 253.922C270.571 253.922 270.844 253.953 271.123 254.016C271.404 254.078 271.664 254.186 271.9 254.34C272.137 254.493 272.329 254.706 272.475 254.977C272.623 255.245 272.697 255.585 272.697 255.996V260H271.424V259.176H271.377C271.296 259.337 271.179 259.491 271.025 259.637C270.872 259.78 270.678 259.897 270.443 259.988C270.209 260.079 269.932 260.125 269.611 260.125ZM269.932 259.129C270.231 259.129 270.489 259.069 270.705 258.949C270.924 258.829 271.092 258.673 271.209 258.48C271.326 258.285 271.385 258.073 271.385 257.844V257.109C271.341 257.148 271.262 257.185 271.15 257.219C271.041 257.25 270.917 257.279 270.779 257.305C270.641 257.328 270.505 257.349 270.369 257.367C270.234 257.385 270.119 257.401 270.025 257.414C269.809 257.443 269.614 257.491 269.44 257.559C269.265 257.624 269.127 257.716 269.025 257.836C268.924 257.956 268.873 258.112 268.873 258.305C268.873 258.576 268.972 258.781 269.17 258.922C269.371 259.06 269.624 259.129 269.932 259.129ZM276.792 262.375C276.297 262.375 275.872 262.309 275.515 262.176C275.161 262.046 274.874 261.87 274.656 261.648C274.437 261.43 274.279 261.188 274.183 260.922L275.347 260.57C275.412 260.685 275.501 260.803 275.613 260.926C275.727 261.048 275.881 261.151 276.074 261.234C276.269 261.318 276.515 261.359 276.812 261.359C277.231 261.359 277.577 261.258 277.851 261.055C278.124 260.852 278.261 260.523 278.261 260.07V258.914H278.187C278.117 259.055 278.012 259.202 277.874 259.355C277.739 259.509 277.557 259.641 277.327 259.75C277.098 259.857 276.808 259.91 276.456 259.91C275.99 259.91 275.568 259.801 275.191 259.582C274.816 259.363 274.518 259.036 274.296 258.602C274.077 258.167 273.968 257.626 273.968 256.98C273.968 256.329 274.077 255.776 274.296 255.32C274.518 254.865 274.816 254.518 275.191 254.281C275.568 254.042 275.992 253.922 276.46 253.922C276.822 253.922 277.117 253.983 277.343 254.105C277.572 254.225 277.753 254.368 277.886 254.535C278.019 254.699 278.12 254.849 278.191 254.984H278.269V254H279.566V260.113C279.566 260.626 279.445 261.049 279.202 261.383C278.96 261.716 278.63 261.965 278.21 262.129C277.794 262.293 277.321 262.375 276.792 262.375ZM276.796 258.859C277.111 258.859 277.378 258.784 277.597 258.633C277.816 258.482 277.982 258.266 278.097 257.984C278.212 257.701 278.269 257.362 278.269 256.969C278.269 256.578 278.212 256.237 278.097 255.945C277.985 255.654 277.82 255.426 277.601 255.262C277.382 255.098 277.114 255.016 276.796 255.016C276.468 255.016 276.193 255.102 275.972 255.273C275.751 255.443 275.584 255.674 275.472 255.969C275.363 256.263 275.308 256.596 275.308 256.969C275.308 257.346 275.364 257.677 275.476 257.961C275.59 258.245 275.757 258.466 275.976 258.625C276.197 258.781 276.471 258.859 276.796 258.859ZM283.744 260.121C283.145 260.121 282.629 259.995 282.197 259.742C281.767 259.487 281.435 259.129 281.201 258.668C280.969 258.204 280.853 257.66 280.853 257.035C280.853 256.421 280.969 255.879 281.201 255.41C281.435 254.941 281.762 254.577 282.181 254.316C282.603 254.053 283.098 253.922 283.666 253.922C284.022 253.922 284.363 253.98 284.689 254.098C285.014 254.212 285.304 254.392 285.556 254.637C285.809 254.879 286.008 255.191 286.154 255.574C286.3 255.957 286.373 256.414 286.373 256.945V257.371H281.513V256.449H285.099C285.099 256.165 285.039 255.913 284.919 255.691C284.802 255.467 284.637 255.292 284.423 255.164C284.212 255.034 283.965 254.969 283.681 254.969C283.374 254.969 283.106 255.043 282.876 255.191C282.65 255.337 282.474 255.53 282.349 255.77C282.224 256.007 282.16 256.266 282.158 256.547V257.316C282.158 257.686 282.224 258.003 282.357 258.266C282.49 258.526 282.676 258.725 282.916 258.863C283.155 259.001 283.436 259.07 283.759 259.07C283.97 259.07 284.163 259.04 284.337 258.98C284.512 258.921 284.662 258.831 284.787 258.711C284.912 258.591 285.008 258.443 285.076 258.266L286.31 258.434C286.224 258.772 286.065 259.068 285.833 259.32C285.602 259.573 285.309 259.77 284.955 259.91C284.6 260.051 284.197 260.121 283.744 260.121Z",
                                    fill: "#989897"
                                }), (0, c.jsx)("path", {
                                    d: "M148.432 13H145.284V3.54545H148.506C149.442 3.54545 150.245 3.73473 150.916 4.11328C151.587 4.48875 152.102 5.02888 152.462 5.73366C152.822 6.43845 153.002 7.28018 153.002 8.25888C153.002 9.24373 152.821 10.0916 152.458 10.8026C152.098 11.5104 151.576 12.0536 150.893 12.4322C150.213 12.8107 149.392 13 148.432 13ZM146.881 11.6104H148.354C149.034 11.6104 149.602 11.4843 150.057 11.2319C150.513 10.9795 150.853 10.6056 151.077 10.1101C151.305 9.61151 151.419 8.99444 151.419 8.25888C151.419 7.52947 151.307 6.91856 151.082 6.42614C150.857 5.93063 150.522 5.55824 150.076 5.30895C149.629 5.05966 149.075 4.93501 148.414 4.93501H146.881V11.6104ZM157.76 13.1431C157.052 13.1431 156.443 12.9938 155.932 12.6953C155.424 12.3937 155.032 11.9705 154.755 11.4258C154.481 10.878 154.344 10.2347 154.344 9.49609C154.344 8.76977 154.481 8.12962 154.755 7.57564C155.032 7.02166 155.418 6.59079 155.914 6.28303C156.412 5.97218 156.997 5.81676 157.668 5.81676C158.089 5.81676 158.493 5.88601 158.877 6.0245C159.262 6.15992 159.604 6.37228 159.902 6.66158C160.201 6.9478 160.436 7.31712 160.609 7.76953C160.781 8.22195 160.867 8.76207 160.867 9.38991V9.89311H155.124V8.80362H159.362C159.362 8.46816 159.291 8.16963 159.15 7.90803C159.011 7.64335 158.816 7.43561 158.563 7.2848C158.314 7.13092 158.022 7.05398 157.686 7.05398C157.323 7.05398 157.006 7.14169 156.735 7.31712C156.468 7.48946 156.26 7.71721 156.112 8.00035C155.964 8.28042 155.889 8.58665 155.886 8.91903V9.82848C155.886 10.2655 155.964 10.6394 156.121 10.9503C156.278 11.258 156.498 11.4935 156.781 11.6566C157.065 11.8197 157.397 11.9013 157.779 11.9013C158.028 11.9013 158.256 11.8659 158.462 11.7951C158.668 11.7243 158.845 11.6181 158.993 11.4766C159.14 11.335 159.254 11.1596 159.334 10.9503L160.793 11.1488C160.692 11.5489 160.504 11.8982 160.23 12.1967C159.956 12.4953 159.61 12.7276 159.191 12.8938C158.773 13.06 158.296 13.1431 157.76 13.1431ZM163.94 3.54545V13H162.384V3.54545H163.94ZM165.76 13V5.90909H167.316V13H165.76ZM166.545 4.87038C166.289 4.87038 166.069 4.78421 165.885 4.61186C165.703 4.43951 165.612 4.23331 165.612 3.99325C165.612 3.7532 165.703 3.54853 165.885 3.37926C166.069 3.20691 166.289 3.12074 166.545 3.12074C166.8 3.12074 167.019 3.20691 167.2 3.37926C167.382 3.54853 167.473 3.7532 167.473 3.99325C167.473 4.23331 167.382 4.43951 167.2 4.61186C167.019 4.78421 166.8 4.87038 166.545 4.87038ZM172.174 15.8068C171.589 15.8068 171.086 15.7283 170.664 15.5714C170.246 15.4175 169.907 15.2098 169.649 14.9482C169.39 14.6896 169.204 14.4034 169.09 14.0895L170.466 13.674C170.543 13.8094 170.647 13.9495 170.78 14.0941C170.915 14.2388 171.097 14.3603 171.324 14.4588C171.555 14.5573 171.846 14.6065 172.197 14.6065C172.692 14.6065 173.102 14.4865 173.425 14.2464C173.748 14.0064 173.91 13.6186 173.91 13.0831V11.7166H173.822C173.739 11.8828 173.616 12.0567 173.453 12.2383C173.293 12.4199 173.077 12.5753 172.806 12.7045C172.536 12.8307 172.192 12.8938 171.777 12.8938C171.226 12.8938 170.727 12.7646 170.281 12.506C169.838 12.2475 169.486 11.8613 169.224 11.3473C168.965 10.8333 168.836 10.1947 168.836 9.43146C168.836 8.66205 168.965 8.00805 169.224 7.46946C169.486 6.93087 169.838 6.52154 170.281 6.24148C170.727 5.95833 171.228 5.81676 171.782 5.81676C172.209 5.81676 172.557 5.88909 172.825 6.03374C173.096 6.17531 173.31 6.34458 173.467 6.54155C173.623 6.73544 173.744 6.9124 173.827 7.07244H173.919V5.90909H175.452V13.1339C175.452 13.7402 175.308 14.2403 175.022 14.6342C174.736 15.0282 174.345 15.3221 173.85 15.516C173.357 15.7099 172.799 15.8068 172.174 15.8068ZM172.179 11.652C172.551 11.652 172.866 11.5627 173.125 11.3842C173.383 11.2057 173.58 10.9503 173.716 10.6179C173.851 10.2824 173.919 9.88234 173.919 9.41761C173.919 8.95597 173.851 8.55279 173.716 8.2081C173.583 7.8634 173.388 7.59411 173.13 7.40021C172.871 7.20632 172.554 7.10938 172.179 7.10938C171.791 7.10938 171.466 7.21094 171.204 7.41406C170.943 7.61411 170.746 7.88802 170.614 8.2358C170.484 8.58357 170.42 8.97751 170.42 9.41761C170.42 9.86387 170.486 10.2547 170.618 10.5902C170.754 10.9257 170.951 11.1873 171.209 11.375C171.471 11.5597 171.794 11.652 172.179 11.652ZM178.829 8.82209V13H177.273V3.54545H178.797V7.09553H178.884C179.047 6.70159 179.301 6.39074 179.646 6.163C179.994 5.93217 180.442 5.81676 180.989 5.81676C181.479 5.81676 181.905 5.91832 182.268 6.12145C182.634 6.32457 182.919 6.62464 183.122 7.02166C183.325 7.41868 183.427 7.90803 183.427 8.4897V13H181.871V8.71129C181.871 8.21579 181.743 7.83108 181.488 7.55717C181.236 7.28326 180.882 7.14631 180.426 7.14631C180.118 7.14631 179.843 7.21248 179.6 7.34482C179.36 7.47408 179.171 7.66489 179.032 7.91726C178.897 8.16655 178.829 8.46816 178.829 8.82209ZM188.681 5.90909V7.12784H184.688V5.90909H188.681ZM185.703 4.21023H187.264V10.8903C187.264 11.1303 187.299 11.3134 187.37 11.4396C187.444 11.5627 187.541 11.6474 187.661 11.6935C187.781 11.7366 187.913 11.7582 188.058 11.7582C188.162 11.7582 188.256 11.7505 188.339 11.7351C188.425 11.7197 188.493 11.7074 188.542 11.6982L188.81 12.9354C188.724 12.9661 188.602 12.9985 188.445 13.0323C188.288 13.0692 188.095 13.0908 187.864 13.0969C187.467 13.1062 187.104 13.0415 186.774 12.9031C186.448 12.7646 186.188 12.5507 185.994 12.2614C185.8 11.9721 185.703 11.6074 185.703 11.1673V4.21023ZM194.206 8.38352V9.68999H189.973V8.38352H194.206ZM197.732 3.54545V13H196.135V3.54545H197.732ZM199.639 13V5.90909H201.126V7.09553H201.213C201.361 6.69543 201.604 6.38305 201.943 6.15838C202.281 5.93063 202.686 5.81676 203.157 5.81676C203.634 5.81676 204.036 5.93063 204.362 6.15838C204.691 6.38613 204.928 6.69851 205.073 7.09553H205.147C205.307 6.70774 205.573 6.39844 205.945 6.16761C206.318 5.93371 206.761 5.81676 207.275 5.81676C207.924 5.81676 208.454 6.02143 208.863 6.43075C209.272 6.84008 209.477 7.4433 209.477 8.24041V13H207.921V8.44815C207.921 7.99266 207.798 7.66027 207.552 7.45099C207.309 7.24171 207.012 7.13707 206.661 7.13707C206.239 7.13707 205.91 7.26787 205.673 7.52947C205.439 7.79107 205.322 8.12654 205.322 8.53587V13H203.789V8.37429C203.789 8.00189 203.676 7.70336 203.448 7.47869C203.22 7.25095 202.923 7.13707 202.557 7.13707C202.311 7.13707 202.083 7.2017 201.874 7.33097C201.667 7.46023 201.503 7.63873 201.38 7.86648C201.257 8.09422 201.195 8.3589 201.195 8.66051V13H199.639ZM211.28 15.6591V5.90909H212.803V7.07244H212.91C212.993 6.9124 213.111 6.73544 213.265 6.54155C213.422 6.34458 213.634 6.17531 213.902 6.03374C214.17 5.88909 214.516 5.81676 214.941 5.81676C215.498 5.81676 215.998 5.95833 216.441 6.24148C216.887 6.52462 217.24 6.93857 217.498 7.48331C217.757 8.02498 217.886 8.68667 217.886 9.46839C217.886 10.2409 217.758 10.901 217.503 11.4489C217.251 11.9936 216.903 12.4106 216.46 12.6999C216.017 12.9862 215.513 13.1293 214.95 13.1293C214.532 13.1293 214.187 13.06 213.916 12.9215C213.648 12.783 213.434 12.6168 213.274 12.4229C213.117 12.229 212.996 12.0505 212.91 11.8874H212.836V15.6591H211.28ZM212.803 9.45455C212.803 9.9285 212.871 10.3455 213.007 10.7056C213.142 11.0626 213.339 11.3411 213.597 11.5412C213.859 11.7382 214.176 11.8366 214.548 11.8366C214.93 11.8366 215.252 11.7335 215.513 11.5273C215.775 11.3211 215.972 11.038 216.104 10.6779C216.24 10.3178 216.307 9.91004 216.307 9.45455C216.307 9.00213 216.241 8.6005 216.109 8.24964C215.977 7.89571 215.78 7.61719 215.518 7.41406C215.259 7.21094 214.936 7.10938 214.548 7.10938C214.17 7.10938 213.851 7.20632 213.593 7.40021C213.334 7.59411 213.137 7.86802 213.002 8.22195C212.87 8.5728 212.803 8.98366 212.803 9.45455ZM221.467 13.1477C221.017 13.1477 220.613 13.0662 220.253 12.9031C219.892 12.7399 219.608 12.4999 219.398 12.1829C219.189 11.8628 219.085 11.4704 219.085 11.0057C219.085 10.6056 219.16 10.2747 219.311 10.0131C219.462 9.75154 219.666 9.5438 219.925 9.38991C220.183 9.23603 220.473 9.12062 220.793 9.04368C221.116 8.96366 221.447 8.90365 221.785 8.86364C222.207 8.81747 222.547 8.77746 222.805 8.74361C223.067 8.70975 223.258 8.65589 223.378 8.58203C223.498 8.50509 223.558 8.3866 223.558 8.22656V8.19425C223.558 7.82493 223.45 7.53871 223.235 7.33558C223.022 7.13246 222.71 7.03089 222.298 7.03089C221.867 7.03089 221.525 7.1263 221.273 7.31712C221.023 7.50485 220.854 7.72183 220.765 7.96804L219.311 7.71413C219.446 7.28326 219.657 6.92779 219.943 6.64773C220.233 6.36766 220.577 6.15992 220.977 6.0245C221.38 5.88601 221.816 5.81676 222.284 5.81676C222.601 5.81676 222.924 5.85369 223.253 5.92756C223.586 6.00142 223.892 6.12914 224.172 6.31072C224.452 6.49231 224.678 6.74313 224.851 7.06321C225.026 7.38021 225.114 7.78184 225.114 8.26811V13H223.609V12.0259H223.553C223.458 12.2167 223.319 12.3983 223.138 12.5707C222.956 12.7399 222.727 12.8784 222.45 12.9862C222.173 13.0939 221.845 13.1477 221.467 13.1477ZM221.845 11.9705C222.199 11.9705 222.504 11.8997 222.759 11.7582C223.018 11.6166 223.216 11.4319 223.355 11.2042C223.493 10.9734 223.563 10.7225 223.563 10.4517V9.58381C223.51 9.62997 223.418 9.67306 223.286 9.71307C223.156 9.75 223.01 9.78385 222.847 9.81463C222.684 9.84233 222.522 9.86695 222.362 9.88849C222.202 9.91004 222.067 9.9285 221.956 9.94389C221.701 9.97775 221.47 10.0347 221.264 10.1147C221.057 10.1916 220.894 10.3009 220.774 10.4425C220.654 10.584 220.594 10.7687 220.594 10.9964C220.594 11.3165 220.711 11.5597 220.945 11.7259C221.182 11.889 221.482 11.9705 221.845 11.9705ZM229.958 13.1431C229.259 13.1431 228.659 12.9877 228.157 12.6768C227.656 12.3629 227.27 11.9321 226.999 11.3842C226.731 10.8333 226.597 10.2009 226.597 9.48686C226.597 8.76361 226.734 8.12654 227.008 7.57564C227.282 7.02474 227.67 6.59387 228.171 6.28303C228.673 5.97218 229.264 5.81676 229.944 5.81676C230.507 5.81676 231.006 5.91986 231.44 6.12606C231.874 6.33227 232.221 6.62157 232.483 6.99396C232.748 7.36636 232.902 7.80185 232.945 8.30043H231.449C231.381 7.95881 231.221 7.67258 230.969 7.44176C230.72 7.20786 230.386 7.09091 229.967 7.09091C229.607 7.09091 229.292 7.18632 229.021 7.37713C228.753 7.56794 228.544 7.84032 228.393 8.19425C228.245 8.5451 228.171 8.9652 228.171 9.45455C228.171 9.95005 228.245 10.3778 228.393 10.7379C228.541 11.0949 228.748 11.3704 229.016 11.5643C229.287 11.7582 229.604 11.8551 229.967 11.8551C230.219 11.8551 230.447 11.8074 230.65 11.712C230.857 11.6166 231.027 11.4796 231.163 11.3011C231.301 11.1196 231.397 10.9026 231.449 10.6502H232.945C232.902 11.1334 232.752 11.5627 232.497 11.9382C232.245 12.3137 231.903 12.6091 231.472 12.8246C231.041 13.0369 230.536 13.1431 229.958 13.1431ZM237.87 5.90909V7.12784H233.876V5.90909H237.87ZM234.892 4.21023H236.452V10.8903C236.452 11.1303 236.488 11.3134 236.559 11.4396C236.633 11.5627 236.729 11.6474 236.849 11.6935C236.97 11.7366 237.102 11.7582 237.247 11.7582C237.351 11.7582 237.445 11.7505 237.528 11.7351C237.614 11.7197 237.682 11.7074 237.731 11.6982L237.999 12.9354C237.913 12.9661 237.791 12.9985 237.634 13.0323C237.477 13.0692 237.283 13.0908 237.053 13.0969C236.656 13.1062 236.292 13.0415 235.963 12.9031C235.637 12.7646 235.377 12.5507 235.183 12.2614C234.989 11.9721 234.892 11.6074 234.892 11.1673V4.21023ZM250.819 6.68928H249.207C249.155 6.3969 249.06 6.13838 248.921 5.91371C248.783 5.68596 248.61 5.49361 248.404 5.33665C248.198 5.17969 247.966 5.0612 247.707 4.98118C247.449 4.90116 247.173 4.86115 246.881 4.86115C246.354 4.86115 245.885 4.99349 245.473 5.25817C245.063 5.51977 244.742 5.90447 244.508 6.41229C244.274 6.9201 244.157 7.54025 244.157 8.27273C244.157 9.01444 244.274 9.6392 244.508 10.147C244.745 10.6548 245.068 11.038 245.477 11.2965C245.887 11.555 246.353 11.6843 246.876 11.6843C247.165 11.6843 247.438 11.6458 247.693 11.5689C247.952 11.492 248.184 11.3781 248.39 11.2273C248.596 11.0734 248.77 10.8857 248.912 10.6641C249.054 10.4394 249.152 10.1839 249.207 9.89773L250.819 9.90234C250.751 10.3609 250.608 10.7856 250.389 11.1765C250.174 11.5674 249.894 11.9105 249.549 12.206C249.207 12.4983 248.809 12.7261 248.353 12.8892C247.901 13.0492 247.402 13.1293 246.858 13.1293C246.03 13.1293 245.293 12.9354 244.646 12.5476C244 12.1598 243.491 11.6043 243.118 10.881C242.746 10.1547 242.56 9.28527 242.56 8.27273C242.56 7.2571 242.747 6.38767 243.123 5.66442C243.498 4.93809 244.009 4.38258 244.656 3.99787C245.302 3.61008 246.036 3.41619 246.858 3.41619C247.372 3.41619 247.852 3.49006 248.298 3.63778C248.744 3.78243 249.143 3.99633 249.494 4.27947C249.848 4.55954 250.138 4.90116 250.366 5.30433C250.594 5.7075 250.745 6.16915 250.819 6.68928ZM256.918 10.0362V5.90909H258.474V13H256.96V11.7536H256.886C256.723 12.1413 256.46 12.4614 256.097 12.7138C255.737 12.9661 255.289 13.0923 254.753 13.0923C254.295 13.0923 253.888 12.9892 253.535 12.783C253.184 12.5768 252.908 12.2752 252.708 11.8782C252.508 11.4812 252.408 10.9949 252.408 10.4194V5.90909H253.964V10.1978C253.964 10.6625 254.09 11.0318 254.342 11.3058C254.598 11.5797 254.932 11.7166 255.344 11.7166C255.597 11.7166 255.843 11.6551 256.083 11.532C256.323 11.4089 256.521 11.2227 256.678 10.9734C256.838 10.7241 256.918 10.4117 256.918 10.0362ZM260.291 13V5.90909H261.796V7.06783H261.87C261.999 6.67081 262.224 6.36151 262.544 6.13991C262.864 5.91525 263.23 5.80291 263.643 5.80291C263.732 5.80291 263.835 5.80753 263.952 5.81676C264.069 5.82292 264.164 5.83369 264.238 5.84908V7.29865C264.171 7.27711 264.063 7.2571 263.915 7.23864C263.767 7.21709 263.624 7.20632 263.486 7.20632C263.169 7.20632 262.887 7.27249 262.641 7.40483C262.395 7.53717 262.201 7.72183 262.059 7.95881C261.918 8.19271 261.847 8.462 261.847 8.76669V13H260.291ZM271.875 5.90909L269.332 13H267.633L265.085 5.90909H266.747L268.445 11.2504H268.519L270.213 5.90909H271.875ZM276.003 13.1431C275.295 13.1431 274.686 12.9938 274.175 12.6953C273.667 12.3937 273.275 11.9705 272.998 11.4258C272.724 10.878 272.587 10.2347 272.587 9.49609C272.587 8.76977 272.724 8.12962 272.998 7.57564C273.275 7.02166 273.661 6.59079 274.156 6.28303C274.655 5.97218 275.24 5.81676 275.911 5.81676C276.332 5.81676 276.735 5.88601 277.12 6.0245C277.505 6.15992 277.846 6.37228 278.145 6.66158C278.444 6.9478 278.679 7.31712 278.851 7.76953C279.024 8.22195 279.11 8.76207 279.11 9.38991V9.89311H273.367V8.80362H277.605C277.605 8.46816 277.534 8.16963 277.392 7.90803C277.254 7.64335 277.059 7.43561 276.806 7.2848C276.557 7.13092 276.265 7.05398 275.929 7.05398C275.566 7.05398 275.249 7.14169 274.978 7.31712C274.71 7.48946 274.503 7.71721 274.355 8.00035C274.207 8.28042 274.132 8.58665 274.129 8.91903V9.82848C274.129 10.2655 274.207 10.6394 274.364 10.9503C274.521 11.258 274.741 11.4935 275.024 11.6566C275.307 11.8197 275.64 11.9013 276.021 11.9013C276.271 11.9013 276.498 11.8659 276.705 11.7951C276.911 11.7243 277.088 11.6181 277.236 11.4766C277.383 11.335 277.497 11.1596 277.577 10.9503L279.036 11.1488C278.934 11.5489 278.747 11.8982 278.473 12.1967C278.199 12.4953 277.853 12.7276 277.434 12.8938C277.015 13.06 276.538 13.1431 276.003 13.1431Z",
                                    fill: "#111111"
                                }), (0, c.jsx)("path", {
                                    d: "M10.9995 182.759L2.99951 182.759L2.99951 179.817C2.99951 179.2 3.11409 178.685 3.34326 178.271C3.56982 177.856 3.88102 177.544 4.27686 177.333C4.67269 177.122 5.12191 177.017 5.62451 177.017C6.12972 177.017 6.58024 177.123 6.97607 177.337C7.37191 177.548 7.68441 177.862 7.91357 178.278C8.14014 178.695 8.25342 179.212 8.25342 179.829L8.25342 181.81L7.12842 181.81L7.12842 179.993C7.12842 179.618 7.06331 179.313 6.93311 179.079C6.8029 178.845 6.62581 178.672 6.40186 178.56C6.17529 178.448 5.91618 178.392 5.62451 178.392C5.33545 178.392 5.07894 178.448 4.85498 178.56C4.63102 178.672 4.45654 178.846 4.33154 179.083C4.20394 179.317 4.14014 179.623 4.14014 180.001L4.14014 181.407L10.9995 181.407L10.9995 182.759ZM11.1206 173.229C11.1206 173.807 10.9917 174.309 10.7339 174.733C10.4735 175.158 10.1115 175.487 9.64795 175.721C9.18441 175.956 8.64404 176.073 8.02685 176.073C7.40446 176.073 6.86019 175.956 6.39404 175.721C5.9279 175.487 5.56592 175.158 5.30811 174.733C5.05029 174.309 4.92139 173.807 4.92139 173.229C4.92139 172.654 5.05029 172.154 5.3081 171.729C5.56592 171.302 5.9279 170.971 6.39404 170.737C6.86019 170.503 7.40446 170.386 8.02685 170.386C8.64404 170.386 9.18441 170.503 9.64795 170.737C10.1115 170.971 10.4735 171.302 10.7339 171.729C10.9917 172.154 11.1206 172.654 11.1206 173.229ZM10.0464 173.225C10.0464 172.887 9.95524 172.607 9.77295 172.386C9.59066 172.162 9.34717 171.995 9.04248 171.886C8.73519 171.774 8.39404 171.718 8.01904 171.718C7.64665 171.718 7.3068 171.774 6.99951 171.886C6.69222 171.995 6.44613 172.162 6.26123 172.386C6.07633 172.607 5.98389 172.887 5.98389 173.225C5.98389 173.567 6.07633 173.85 6.26123 174.077C6.44613 174.301 6.69222 174.468 6.99951 174.577C7.3068 174.686 7.64665 174.741 8.01904 174.741C8.39404 174.741 8.73519 174.686 9.04248 174.577C9.34717 174.468 9.59066 174.301 9.77295 174.077C9.95524 173.85 10.0464 173.567 10.0464 173.225ZM4.99951 166.183L6.03076 166.183L6.03076 169.562L4.99951 169.562L4.99951 166.183ZM3.56201 168.703L3.56201 167.382L9.21435 167.382C9.41748 167.382 9.57243 167.352 9.6792 167.293C9.78337 167.23 9.85498 167.148 9.89404 167.046C9.9305 166.945 9.94873 166.833 9.94873 166.711C9.94873 166.622 9.94222 166.543 9.9292 166.472C9.91618 166.399 9.90576 166.342 9.89795 166.3L10.9448 166.074C10.9709 166.147 10.9982 166.25 11.0269 166.382C11.0581 166.515 11.0763 166.679 11.0815 166.875C11.0894 167.211 11.0347 167.518 10.9175 167.796C10.8003 168.073 10.6193 168.293 10.3745 168.457C10.1297 168.621 9.82113 168.703 9.44873 168.703L3.56201 168.703ZM11.1206 162.34C11.1206 162.939 10.9943 163.455 10.7417 163.887C10.4865 164.317 10.1284 164.649 9.66748 164.883C9.20394 165.115 8.65967 165.231 8.03467 165.231C7.42008 165.231 6.87842 165.115 6.40967 164.883C5.94092 164.649 5.57633 164.322 5.31592 163.903C5.0529 163.481 4.92139 162.986 4.92139 162.418C4.92139 162.062 4.97998 161.72 5.09717 161.395C5.21175 161.069 5.39144 160.78 5.63623 160.528C5.87842 160.275 6.19092 160.076 6.57373 159.93C6.95654 159.784 7.41357 159.711 7.94482 159.711L8.3706 159.711L8.3706 164.571L7.44873 164.571L7.44873 160.985C7.16488 160.985 6.91227 161.045 6.69092 161.164C6.46696 161.282 6.29118 161.447 6.16357 161.661C6.03336 161.871 5.96826 162.119 5.96826 162.403C5.96826 162.71 6.04248 162.978 6.19092 163.207C6.33675 163.434 6.52946 163.61 6.76904 163.735C7.00602 163.86 7.26514 163.924 7.54639 163.926L8.31592 163.926C8.68571 163.926 9.00211 163.86 9.26514 163.727C9.52555 163.594 9.72477 163.408 9.86279 163.168C10.0008 162.929 10.0698 162.648 10.0698 162.325C10.0698 162.114 10.0399 161.921 9.97998 161.746C9.92008 161.572 9.83024 161.422 9.71045 161.297C9.59066 161.172 9.44222 161.076 9.26514 161.008L9.4331 159.774C9.77165 159.86 10.0672 160.019 10.3198 160.25C10.5724 160.482 10.769 160.775 10.9097 161.129C11.0503 161.483 11.1206 161.887 11.1206 162.34ZM7.46435 157.104L10.9995 157.104L10.9995 158.42L4.99951 158.42L4.99951 157.162L6.00342 157.162L6.00342 157.088C5.67269 156.95 5.40967 156.731 5.21435 156.432C5.01904 156.132 4.92139 155.757 4.92139 155.307C4.92139 154.895 5.00862 154.536 5.1831 154.229C5.35758 153.921 5.61279 153.683 5.94873 153.514C6.28467 153.342 6.69612 153.256 7.1831 153.256L10.9995 153.256L10.9995 154.572L7.3706 154.572C6.95394 154.572 6.62972 154.681 6.39795 154.897C6.16357 155.11 6.04639 155.406 6.04639 155.783C6.04639 156.041 6.10238 156.269 6.21435 156.467C6.32373 156.665 6.48519 156.821 6.69873 156.936C6.90967 157.048 7.16488 157.104 7.46435 157.104ZM4.99951 148.803L6.03076 148.803L6.03076 152.182L4.99951 152.182L4.99951 148.803ZM3.56201 151.322L3.56201 150.002L9.21435 150.002C9.41748 150.002 9.57243 149.972 9.6792 149.912C9.78336 149.85 9.85498 149.768 9.89404 149.666C9.9305 149.564 9.94873 149.452 9.94873 149.33C9.94873 149.242 9.94222 149.162 9.9292 149.092C9.91618 149.019 9.90576 148.962 9.89795 148.92L10.9448 148.693C10.9709 148.766 10.9982 148.869 11.0269 149.002C11.0581 149.135 11.0763 149.299 11.0815 149.494C11.0894 149.83 11.0347 150.137 10.9175 150.416C10.8003 150.692 10.6193 150.912 10.3745 151.076C10.1297 151.24 9.82112 151.322 9.44873 151.322L3.56201 151.322ZM10.9995 147.524L4.99951 147.524L4.99951 146.208L10.9995 146.208L10.9995 147.524ZM4.1206 146.86C4.1206 147.076 4.04769 147.263 3.90185 147.419C3.75602 147.572 3.58154 147.649 3.37842 147.649C3.17529 147.649 3.00211 147.572 2.85889 147.419C2.71305 147.263 2.64014 147.076 2.64014 146.86C2.64014 146.644 2.71305 146.459 2.85889 146.305C3.00211 146.152 3.17529 146.075 3.37842 146.075C3.58154 146.075 3.75602 146.152 3.90185 146.305C4.04769 146.459 4.1206 146.644 4.1206 146.86ZM11.1245 142.925C11.1245 143.306 11.0555 143.648 10.9175 143.953C10.7795 144.257 10.5763 144.498 10.3081 144.675C10.0373 144.852 9.70524 144.941 9.31201 144.941C8.97347 144.941 8.69352 144.877 8.47217 144.75C8.25081 144.622 8.07503 144.449 7.94482 144.23C7.81461 144.011 7.71696 143.767 7.65185 143.496C7.58415 143.222 7.53336 142.942 7.49951 142.656C7.46045 142.299 7.42659 142.011 7.39795 141.793C7.3693 141.571 7.32373 141.41 7.26123 141.308C7.19612 141.207 7.09586 141.156 6.96045 141.156L6.9331 141.156C6.6206 141.156 6.37842 141.247 6.20654 141.429C6.03467 141.609 5.94873 141.873 5.94873 142.222C5.94873 142.587 6.02946 142.876 6.19092 143.089C6.34977 143.3 6.53336 143.444 6.7417 143.519L6.52685 144.75C6.16227 144.635 5.86149 144.457 5.62451 144.214C5.38753 143.97 5.21175 143.678 5.09717 143.339C4.97998 142.998 4.92138 142.63 4.92138 142.234C4.92138 141.966 4.95263 141.692 5.01513 141.414C5.07763 141.132 5.18571 140.873 5.33935 140.636C5.493 140.399 5.70524 140.208 5.97607 140.062C6.2443 139.914 6.58415 139.839 6.9956 139.839L10.9995 139.839L10.9995 141.113L10.1753 141.113L10.1753 141.16C10.3367 141.24 10.4904 141.358 10.6362 141.511C10.7795 141.665 10.8966 141.859 10.9878 142.093C11.0789 142.328 11.1245 142.605 11.1245 142.925ZM10.1284 142.605C10.1284 142.306 10.0685 142.048 9.94873 141.832C9.82894 141.613 9.67269 141.445 9.47998 141.328C9.28467 141.211 9.07243 141.152 8.84326 141.152L8.10888 141.152C8.14795 141.196 8.18441 141.274 8.21826 141.386C8.24951 141.496 8.27816 141.619 8.3042 141.757C8.32763 141.895 8.34847 142.032 8.3667 142.168C8.38493 142.303 8.40055 142.418 8.41357 142.511C8.44222 142.727 8.4904 142.923 8.5581 143.097C8.62321 143.272 8.71566 143.41 8.83545 143.511C8.95524 143.613 9.11149 143.664 9.3042 143.664C9.57503 143.664 9.78076 143.565 9.92138 143.367C10.0594 143.166 10.1284 142.912 10.1284 142.605ZM2.99951 136.998L10.9995 136.998L10.9995 138.315L2.99951 138.315L2.99951 136.998ZM4.99951 129.632L6.03076 129.632L6.03076 133.116L4.99951 133.116L4.99951 129.632ZM10.9995 132.21L4.38232 132.21C3.98909 132.21 3.66357 132.128 3.40576 131.964C3.14534 131.797 2.95003 131.575 2.81982 131.296C2.68961 131.017 2.62451 130.71 2.62451 130.374C2.62451 130.132 2.64404 129.921 2.6831 129.741C2.71956 129.562 2.75342 129.427 2.78467 129.339L3.82373 129.62C3.8055 129.677 3.78597 129.75 3.76513 129.839C3.7443 129.927 3.73388 130.029 3.73388 130.144C3.73388 130.417 3.80029 130.611 3.9331 130.726C4.06331 130.838 4.25211 130.894 4.49951 130.894L10.9995 130.894L10.9995 132.21ZM11.1206 126.076C11.1206 126.654 10.9917 127.155 10.7339 127.58C10.4735 128.004 10.1115 128.334 9.64795 128.568C9.18441 128.803 8.64404 128.92 8.02685 128.92C7.40446 128.92 6.86019 128.803 6.39404 128.568C5.92789 128.334 5.56592 128.004 5.3081 127.58C5.05029 127.155 4.92138 126.654 4.92138 126.076C4.92138 125.5 5.05029 125 5.3081 124.576C5.56592 124.149 5.92789 123.818 6.39404 123.584C6.86019 123.349 7.40446 123.232 8.02685 123.232C8.64404 123.232 9.1844 123.349 9.64795 123.584C10.1115 123.818 10.4735 124.149 10.7339 124.576C10.9917 125 11.1206 125.5 11.1206 126.076ZM10.0464 126.072C10.0464 125.734 9.95524 125.454 9.77295 125.232C9.59065 125.008 9.34717 124.842 9.04248 124.732C8.73519 124.62 8.39404 124.564 8.01904 124.564C7.64664 124.564 7.3068 124.62 6.99951 124.732C6.69222 124.842 6.44612 125.008 6.26123 125.232C6.07633 125.454 5.98388 125.734 5.98388 126.072C5.98388 126.413 6.07633 126.697 6.26123 126.924C6.44612 127.148 6.69222 127.314 6.99951 127.424C7.3068 127.533 7.64664 127.588 8.01904 127.588C8.39404 127.588 8.73519 127.533 9.04248 127.424C9.34717 127.314 9.59066 127.148 9.77295 126.924C9.95524 126.697 10.0464 126.413 10.0464 126.072ZM10.9995 121.948L4.99951 121.948L4.99951 120.674L5.97998 120.674L5.97998 120.612C5.64404 120.503 5.38232 120.312 5.19482 120.042C5.00472 119.771 4.90966 119.461 4.90966 119.112C4.90966 119.036 4.91357 118.949 4.92138 118.85C4.92659 118.751 4.93571 118.671 4.94873 118.608L6.17529 118.608C6.15706 118.665 6.14013 118.756 6.12451 118.881C6.10628 119.006 6.09717 119.128 6.09717 119.245C6.09717 119.513 6.15315 119.751 6.26513 119.96C6.37711 120.168 6.53336 120.332 6.73388 120.452C6.9318 120.572 7.15967 120.631 7.41748 120.631L10.9995 120.631L10.9995 121.948ZM10.9995 111.998L10.9995 114.662L2.99951 114.662L2.99951 111.936C2.99951 111.144 3.15966 110.464 3.47998 109.897C3.79769 109.329 4.25472 108.893 4.85107 108.588C5.44743 108.283 6.15966 108.131 6.98779 108.131C7.82112 108.131 8.53857 108.285 9.14013 108.592C9.73909 108.897 10.1987 109.338 10.519 109.916C10.8394 110.492 10.9995 111.186 10.9995 111.998ZM9.82373 113.311L9.82373 112.065C9.82373 111.489 9.71696 111.009 9.50341 110.623C9.28987 110.238 8.97347 109.95 8.5542 109.76C8.13232 109.567 7.61019 109.471 6.98779 109.471C6.3706 109.471 5.85368 109.566 5.43701 109.756C5.01774 109.946 4.70263 110.23 4.4917 110.608C4.28076 110.985 4.17529 111.454 4.17529 112.014L4.17529 113.311L9.82373 113.311ZM11.1206 104.098C11.1206 104.697 10.9943 105.212 10.7417 105.645C10.4865 106.074 10.1284 106.406 9.66748 106.641C9.20394 106.872 8.65966 106.988 8.03466 106.988C7.42008 106.988 6.87841 106.872 6.40966 106.641C5.94091 106.406 5.57633 106.079 5.31591 105.66C5.05289 105.238 4.92138 104.743 4.92138 104.176C4.92138 103.819 4.97998 103.478 5.09716 103.152C5.21175 102.827 5.39143 102.538 5.63623 102.285C5.87841 102.033 6.19091 101.833 6.57373 101.687C6.95654 101.542 7.41357 101.469 7.94482 101.469L8.3706 101.469L8.3706 106.328L7.44873 106.328L7.44873 102.742C7.16487 102.742 6.91227 102.802 6.69091 102.922C6.46696 103.039 6.29117 103.204 6.16357 103.418C6.03336 103.629 5.96826 103.876 5.96826 104.16C5.96826 104.467 6.04248 104.736 6.19091 104.965C6.33675 105.191 6.52946 105.367 6.76904 105.492C7.00602 105.617 7.26513 105.681 7.54638 105.684L8.31591 105.684C8.68571 105.684 9.00211 105.617 9.26513 105.484C9.52555 105.352 9.72477 105.165 9.86279 104.926C10.0008 104.686 10.0698 104.405 10.0698 104.082C10.0698 103.871 10.0399 103.678 9.97998 103.504C9.92008 103.329 9.83024 103.18 9.71045 103.055C9.59065 102.93 9.44222 102.833 9.26513 102.766L9.4331 101.531C9.77164 101.617 10.0672 101.776 10.3198 102.008C10.5724 102.24 10.769 102.533 10.9097 102.887C11.0503 103.241 11.1206 103.645 11.1206 104.098ZM2.99951 98.8611L10.9995 98.8611L10.9995 100.178L2.99951 100.178L2.99951 98.8611ZM10.9995 97.3131L4.99951 97.3131L4.99951 95.9967L10.9995 95.9967L10.9995 97.3131ZM4.1206 96.649C4.1206 96.8652 4.04768 97.0514 3.90185 97.2076C3.75602 97.3613 3.58154 97.4381 3.37841 97.4381C3.17529 97.4381 3.00211 97.3613 2.85888 97.2076C2.71305 97.0514 2.64013 96.8652 2.64013 96.649C2.64013 96.4329 2.71305 96.248 2.85888 96.0943C3.00211 95.9407 3.17529 95.8639 3.37841 95.8639C3.58154 95.8639 3.75602 95.9407 3.90185 96.0943C4.04768 96.248 4.1206 96.4329 4.1206 96.649ZM13.3745 91.8783C13.3745 92.3731 13.3081 92.7989 13.1753 93.1557C13.0451 93.5098 12.8693 93.7963 12.6479 94.015C12.4292 94.2338 12.187 94.3913 11.9214 94.4877L11.5698 93.3236C11.6844 93.2585 11.8029 93.17 11.9253 93.058C12.0477 92.9434 12.1505 92.7898 12.2339 92.5971C12.3172 92.4018 12.3589 92.1557 12.3589 91.8588C12.3589 91.4395 12.2573 91.0932 12.0542 90.8197C11.8511 90.5463 11.5229 90.4096 11.0698 90.4096L9.91357 90.4096L9.91357 90.4838C10.0542 90.5541 10.2013 90.6583 10.355 90.7963C10.5086 90.9317 10.6401 91.114 10.7495 91.3432C10.8563 91.5723 10.9097 91.8627 10.9097 92.2143C10.9097 92.6804 10.8003 93.1023 10.5815 93.4799C10.3628 93.8549 10.036 94.1531 9.60107 94.3744C9.16617 94.5932 8.62581 94.7025 7.97998 94.7025C7.32893 94.7025 6.77555 94.5932 6.31982 94.3744C5.86409 94.1531 5.51774 93.8549 5.28076 93.4799C5.04117 93.1023 4.92138 92.6791 4.92138 92.2103C4.92138 91.8484 4.98258 91.5541 5.10498 91.3275C5.22477 91.0984 5.368 90.9174 5.53466 90.7846C5.69873 90.6518 5.84847 90.5502 5.98388 90.4799L5.98388 90.4018L4.99951 90.4018L4.99951 89.1049L11.1128 89.1049C11.6258 89.1049 12.049 89.226 12.3823 89.4682C12.7157 89.7103 12.9644 90.0411 13.1284 90.4603C13.2925 90.877 13.3745 91.3497 13.3745 91.8783ZM9.85888 91.8744C9.85888 91.5593 9.78336 91.2924 9.63232 91.0736C9.48128 90.8549 9.26513 90.6882 8.98388 90.5736C8.70003 90.459 8.36149 90.4018 7.96826 90.4018C7.57763 90.4018 7.23649 90.459 6.94482 90.5736C6.65315 90.6856 6.42529 90.851 6.26123 91.0697C6.09716 91.2885 6.01513 91.5567 6.01513 91.8744C6.01513 92.2025 6.10107 92.4773 6.27295 92.6986C6.44222 92.92 6.67399 93.0867 6.96826 93.1986C7.26253 93.308 7.59586 93.3627 7.96826 93.3627C8.34586 93.3627 8.67659 93.3067 8.96045 93.1947C9.2443 93.0801 9.46565 92.9135 9.62451 92.6947C9.78076 92.4734 9.85888 92.1999 9.85888 91.8744ZM7.46435 86.2395L10.9995 86.2395L10.9995 87.5559L2.99951 87.5559L2.99951 86.2668L6.00341 86.2668L6.00341 86.1926C5.67008 86.0546 5.40706 85.8397 5.21435 85.548C5.01904 85.2538 4.92138 84.8749 4.92138 84.4113C4.92138 83.9973 5.00732 83.6366 5.17919 83.3293C5.35107 83.0194 5.60498 82.7785 5.94091 82.6066C6.27685 82.4348 6.69091 82.3488 7.1831 82.3488L10.9995 82.3488L10.9995 83.6652L7.3706 83.6652C6.95133 83.6652 6.62581 83.7733 6.39404 83.9895C6.16227 84.203 6.04638 84.5025 6.04638 84.8879C6.04638 85.1483 6.10237 85.3814 6.21435 85.5871C6.32373 85.7902 6.48518 85.9504 6.69873 86.0676C6.90966 86.1822 7.16487 86.2395 7.46435 86.2395ZM4.99951 77.8955L6.03076 77.8955L6.03076 81.2744L4.99951 81.2744L4.99951 77.8955ZM3.56201 80.415L3.56201 79.0947L9.21435 79.0947C9.41748 79.0947 9.57242 79.0648 9.67919 79.0049C9.78336 78.9424 9.85498 78.8604 9.89404 78.7588C9.9305 78.6572 9.94873 78.5452 9.94873 78.4229C9.94873 78.3343 9.94222 78.2549 9.92919 78.1846C9.91617 78.1117 9.90576 78.0544 9.89794 78.0127L10.9448 77.7861C10.9709 77.859 10.9982 77.9619 11.0269 78.0947C11.0581 78.2275 11.0763 78.3916 11.0815 78.5869C11.0894 78.9229 11.0347 79.2301 10.9175 79.5088C10.8003 79.7848 10.6193 80.0049 10.3745 80.1689C10.1297 80.333 9.82112 80.415 9.44873 80.415L3.56201 80.415Z",
                                    fill: "#989897"
                                }), (0, c.jsxs)("g", {
                                    children: [(0, c.jsx)("path", {
                                        d: "M62 47L65 121L66.746 152.777C67.8931 173.655 68.4667 184.094 72.8668 192.085C76.7411 199.121 82.6439 204.828 89.8068 208.462C97.9417 212.59 108.394 212.81 129.299 213.252L259.5 216L365 217",
                                        stroke: "#EBEBEB",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)(h.E.path, {
                                        d: "M62 47L65 121L66.746 152.777C67.8931 173.655 68.4667 184.094 72.8668 192.085C76.7411 199.121 82.6439 204.828 89.8068 208.462C97.9417 212.59 108.394 212.81 129.299 213.252L259.5 216L365 217",
                                        stroke: "#3C81F7",
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        animate: {
                                            pathLength: [0, 1, 1],
                                            pathOffset: [0, 0, 1],
                                            transition: {
                                                duration: 3,
                                                ease: "easeInOut",
                                                repeat: 1 / 0
                                            }
                                        }
                                    })]
                                }), (0, c.jsxs)("g", {
                                    children: [(0, c.jsx)("path", {
                                        d: "M84 91L128 47",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M321 196L365 152",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M101 180L234 47",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M151 193L297 47",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M212 193L361 44",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M90 135L178 47",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }), (0, c.jsx)("path", {
                                        d: "M266 193L361 98",
                                        stroke: "#F2F2F2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    })]
                                })]
                            })
                        })
                    }), {}),
                    imessages: (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)([{
                            id: crypto.randomUUID(),
                            sender: "me",
                            timeSent: new Date,
                            rows: Math.floor(5 * Math.random()) + 1
                        }, {
                            id: crypto.randomUUID(),
                            sender: "you",
                            timeSent: new Date,
                            rows: Math.floor(5 * Math.random()) + 1
                        }]), n = () => {
                            t(e => {
                                let t = "me" === e[e.length - 1].sender ? "you" : "me";
                                return e.length > 7 && e.shift(), [...e, {
                                    id: crypto.randomUUID(),
                                    sender: t,
                                    timeSent: new Date,
                                    rows: Math.floor(5 * Math.random()) + 1
                                }]
                            })
                        };
                        return (0, u.useEffect)(() => {
                            let e = setInterval(() => {
                                n()
                            }, 1200);
                            return () => clearInterval(e)
                        }, []), (0, c.jsx)(eH, {
                            height: 390,
                            children: (0, c.jsx)("div", {
                                className: L().container,
                                children: (0, c.jsx)("div", {
                                    className: L().content,
                                    children: (0, c.jsx)("div", {
                                        className: L().chatMessages,
                                        children: e.map(e => (0, c.jsx)(b, {
                                            message: e
                                        }, e.id))
                                    })
                                })
                            })
                        })
                    }, {}),
                    "imessage-features": (0, c.jsx)(() => (0, c.jsx)(eH, {
                        height: 300,
                        children: (0, c.jsx)("div", {
                            className: L().container,
                            children: (0, c.jsx)("div", {
                                className: L().content,
                                children: (0, c.jsxs)("div", {
                                    className: L().chatMessages,
                                    children: [(0, c.jsx)(M, {
                                        status: "read",
                                        message: {
                                            id: crypto.randomUUID(),
                                            sender: "me",
                                            timeSent: new Date,
                                            rows: 6
                                        }
                                    }), (0, c.jsx)(M, {
                                        status: "pending",
                                        message: {
                                            id: crypto.randomUUID(),
                                            sender: "you",
                                            timeSent: new Date,
                                            rows: Math.floor(5 * Math.random()) + 1
                                        }
                                    })]
                                })
                            })
                        })
                    }), {}),
                    trash: (0, c.jsx)(() => {
                        let e = ["#1A88F8", "#1A88F8", "#FF8252", "#FF4C4C", "#1A88F8"],
                            [t, n] = (0, u.useState)(0);
                        return (0, u.useEffect)(() => {
                            let t = setInterval(() => {
                                n(t => (t + 1) % e.length)
                            }, 750);
                            return () => clearInterval(t)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsxs)("svg", {
                                width: "160",
                                height: "180",
                                viewBox: "0 0 160 180",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                children: [(0, c.jsxs)("mask", {
                                    id: "trashMask",
                                    style: {
                                        maskType: "alpha"
                                    },
                                    maskUnits: "userSpaceOnUse",
                                    x: "0",
                                    y: "0",
                                    width: "160",
                                    height: "180",
                                    children: [(0, c.jsx)("path", {
                                        d: "M79.778 161.499C69.7113 161.499 56.4022 160.133 47.098 159C40.3914 158.184 35.0721 153.089 33.863 146.442C32.0128 136.27 29.3795 121.087 27.9585 109.68C26.4213 97.3399 25.1693 80.321 24.5007 70.2621C24.1969 65.6906 27.8275 61.8467 32.4091 61.8467H127.147C131.728 61.8467 135.359 65.6906 135.055 70.2621C134.387 80.321 133.135 97.3399 131.597 109.68C130.176 121.087 127.543 136.27 125.693 146.442C124.484 153.089 119.165 158.184 112.458 159C103.154 160.133 89.8447 161.499 79.778 161.499Z",
                                        fill: "#FF0000"
                                    }), (0, c.jsx)(h.E.path, {
                                        d: "M16 38.0926V35.8773C16 27.5776 22.3546 20.6729 30.6352 20.109C44.2183 19.1839 64.5722 18 79.7778 18C94.9834 18 115.337 19.1839 128.92 20.109C137.201 20.6729 143.556 27.5776 143.556 35.8774V38.0926C143.556 42.4317 140.094 45.9728 135.756 46.0521C123.134 46.2829 97.8285 46.7 79.7778 46.7C61.727 46.7 36.4212 46.2829 23.7997 46.0521C19.4613 45.9728 16 42.4317 16 38.0926Z",
                                        fill: "#FF0000",
                                        initial: {
                                            originX: 1,
                                            originY: 1
                                        },
                                        animate: {
                                            rotate: 4 === t ? [0, 10, 0] : 0
                                        },
                                        transition: {
                                            duration: .3,
                                            ease: "easeInOut"
                                        }
                                    })]
                                }), (0, c.jsxs)(h.E.g, {
                                    initial: {
                                        originY: .75
                                    },
                                    animate: {
                                        rotate: 3 === t ? [0, 3, -3, 3, -3, 0] : 0,
                                        scale: 4 === t ? [1, .96, 1] : 1
                                    },
                                    transition: {
                                        duration: .4,
                                        ease: "easeInOut"
                                    },
                                    children: [(0, c.jsxs)("g", {
                                        mask: "url(#trashMask)",
                                        children: [(0, c.jsx)("rect", {
                                            width: "160",
                                            height: "180",
                                            fill: "#D2D2D2"
                                        }), (0, c.jsx)(h.E.g, {
                                            initial: {
                                                y: 0 === t || 4 === t ? 180 : 0
                                            },
                                            animate: {
                                                y: 0 === t || 1 === t || 2 === t ? [180, 150, 150, 120, 70, 70, 35, 35, 0] : 4 === t ? 180 : 0
                                            },
                                            transition: {
                                                duration: 3 === t ? .2 : 4 === t ? .5 : 2,
                                                ease: "easeInOut"
                                            },
                                            children: (0, c.jsx)(h.E.rect, {
                                                width: "160",
                                                height: "180",
                                                fill: e[t],
                                                animate: {
                                                    fill: e[t]
                                                },
                                                transition: {
                                                    duration: .2,
                                                    ease: "easeInOut"
                                                }
                                            })
                                        })]
                                    }), (0, c.jsx)(h.E.path, {
                                        d: "M55.8612 93.7363L59.8473 125.625",
                                        stroke: "white",
                                        strokeWidth: "15.9444",
                                        strokeLinecap: "round",
                                        animate: {
                                            d: 3 === t ? "M61,91L99.1,129.1" : "M55.8612 93.7363L59.8473 125.625"
                                        },
                                        transition: {
                                            duration: .2,
                                            ease: "easeInOut"
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        d: "M103.694 93.7363L99.7084 125.625",
                                        stroke: "white",
                                        strokeWidth: "15.9444",
                                        strokeLinecap: "round",
                                        animate: {
                                            d: 3 === t ? "M99.1 91L61 129.1" : "M103.694 93.7363L99.7084 125.625"
                                        },
                                        transition: {
                                            duration: .2,
                                            ease: "easeInOut"
                                        }
                                    })]
                                })]
                            })
                        })
                    }, {}),
                    "honk-typography": (0, c.jsx)(() => {
                        var e;
                        let [t, n] = (0, u.useState)("chat");
                        return (0, c.jsxs)("div", {
                            className: _().container,
                            children: [(0, c.jsx)("div", {
                                className: _().faces,
                                children: V.map(e => (0, c.jsx)("button", {
                                    type: "button",
                                    "aria-pressed": t === e.id,
                                    onClick: () => n(e.id),
                                    children: e.label
                                }, e.id))
                            }), (0, c.jsx)("div", {
                                className: _().set,
                                role: "img",
                                "aria-label": "The ".concat(null === (e = V.find(e => e.id === t)) || void 0 === e ? void 0 : e.label, " character set"),
                                "data-face": t,
                                children: Z.map(e => (0, c.jsx)("span", {
                                    className: _().cell,
                                    "aria-hidden": "true",
                                    children: V.map(t => (0, c.jsx)("span", {
                                        "data-of": t.id,
                                        style: {
                                            fontFamily: t.family
                                        },
                                        children: e
                                    }, t.id))
                                }, e))
                            })]
                        })
                    }, {}),
                    "honk-audio": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(!1), [n, s] = (0, u.useState)([]), [i, a] = (0, u.useState)(null), [r, o] = (0, u.useState)(0), [C, l] = (0, u.useState)("up"), d = e => {
                            o(t => (t !== e && l(e > t ? "up" : "down"), e))
                        }, [h, p] = (0, u.useState)({}), m = (0, u.useRef)(new Map), f = e => {
                            let t = m.current.get(e);
                            return t || ((t = new Audio(e)).preload = "auto", m.current.set(e, t)), t
                        }, g = e => {
                            a(e), null !== e && (d(e), f(P[e].src))
                        }, x = e => {
                            let t = f(P[e].src);
                            t.currentTime = 0, t.play().catch(() => {}), d(e), p(t => {
                                var n;
                                return { ...t,
                                    [e]: (null !== (n = t[e]) && void 0 !== n ? n : 0) + 1
                                }
                            }), s(t => t.includes(P[e].src) ? t : [...t, P[e].src])
                        }, v = (0, u.useRef)(null), y = P.every(e => n.includes(e.src));
                        return (0, c.jsxs)(c.Fragment, {
                            children: [e && (0, c.jsx)(B, {}), y && !e && (0, c.jsx)("div", {
                                className: F().honkOverlay,
                                children: (0, c.jsx)("div", {
                                    className: F().honk,
                                    onClick: () => t(!0),
                                    children: (0, c.jsx)(S, {
                                        mood: "cheeky"
                                    })
                                })
                            }), (0, c.jsxs)("div", {
                                className: F().container,
                                id: "honk-sounds",
                                children: [(0, c.jsxs)("p", {
                                    className: F().name,
                                    "data-on": null !== i || void 0,
                                    "aria-live": "off",
                                    children: [(0, c.jsxs)("span", {
                                        className: F().rest,
                                        children: [P.length, " sounds. Press one to hear it."]
                                    }), (0, c.jsxs)("span", {
                                        className: F().named,
                                        "aria-hidden": null === i,
                                        children: [(0, c.jsx)(R.k, {
                                            className: F().kind,
                                            align: "end",
                                            direction: C,
                                            duration: 260,
                                            children: P[r].kind
                                        }), (0, c.jsx)(R.k, {
                                            align: "start",
                                            direction: C,
                                            duration: 260,
                                            children: P[r].label
                                        })]
                                    })]
                                }), (0, c.jsx)("div", {
                                    ref: v,
                                    className: F().set,
                                    role: "group",
                                    "aria-label": "Honk sounds",
                                    onKeyDown: e => {
                                        var t, n;
                                        let s = {
                                            ArrowLeft: -1,
                                            ArrowRight: 1,
                                            ArrowUp: -8,
                                            ArrowDown: 8
                                        }[e.key];
                                        if (!s) return;
                                        let i = r + s;
                                        i < 0 || i >= P.length || (e.preventDefault(), null === (n = v.current) || void 0 === n || null === (t = n.querySelectorAll("button")[i]) || void 0 === t || t.focus())
                                    },
                                    onPointerLeave: () => g(null),
                                    onBlur: e => {
                                        e.currentTarget.contains(e.relatedTarget) || g(null)
                                    },
                                    children: P.map((e, t) => {
                                        var n;
                                        let s = null !== (n = I[e.src]) && void 0 !== n ? n : {
                                            ms: 600,
                                            bars: [.4]
                                        };
                                        return (0, c.jsxs)("button", {
                                            type: "button",
                                            className: F().cell,
                                            tabIndex: t === r ? 0 : -1,
                                            "aria-label": "".concat(e.kind, ": ").concat(e.label),
                                            onPointerEnter: e => "mouse" === e.pointerType && g(t),
                                            onFocus: () => g(t),
                                            onClick: () => x(t),
                                            children: [(0, c.jsx)(z, {
                                                bars: s.bars
                                            }), void 0 !== h[t] && (0, c.jsx)("span", {
                                                className: F().ink,
                                                style: {
                                                    "--ms": "".concat(s.ms, "ms")
                                                },
                                                children: (0, c.jsx)(z, {
                                                    bars: s.bars,
                                                    live: !0
                                                })
                                            }, h[t])]
                                        }, "".concat(e.kind, " ").concat(e.label))
                                    })
                                })]
                            })]
                        })
                    }, {}),
                    "toggle-switch": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(!1);
                        return (0, u.useEffect)(() => {
                            let e = setInterval(() => {
                                t(e => !e)
                            }, 1500);
                            return () => clearInterval(e)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsx)(h.E.div, {
                                style: {
                                    width: 64,
                                    height: 36,
                                    borderRadius: 18,
                                    padding: 4,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: e ? "flex-end" : "flex-start"
                                },
                                animate: {
                                    backgroundColor: e ? "#4DAFFF" : "#E5E5E5"
                                },
                                transition: {
                                    duration: .2,
                                    ease: "easeOut"
                                },
                                children: (0, c.jsx)(h.E.div, {
                                    style: {
                                        width: 28,
                                        height: 28,
                                        borderRadius: 14,
                                        backgroundColor: "#FFFFFF",
                                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                                    },
                                    layout: !0,
                                    transition: U
                                })
                            })
                        })
                    }, {}),
                    "save-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle");
                        return (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await X(1200), t("pressed"), await X(150), t("saving"), await X(1200), t("success"), await X(1200)
                            };
                            e();
                            let n = setInterval(e, 3750);
                            return () => clearInterval(n)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsx)(h.E.button, {
                                style: {
                                    border: "none",
                                    borderRadius: 10,
                                    padding: "12px 24px",
                                    minWidth: 100,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    backgroundColor: "#eaeaea"
                                },
                                animate: {
                                    scale: "pressed" === e ? .97 : 1,
                                    backgroundColor: "success" === e ? "#e0e0e0" : "#eaeaea"
                                },
                                transition: q,
                                children: (0, c.jsxs)(G.M, {
                                    mode: "wait",
                                    children: [("idle" === e || "pressed" === e) && (0, c.jsx)(h.E.span, {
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
                                        style: {
                                            fontSize: 14,
                                            fontWeight: 500,
                                            color: "#333"
                                        },
                                        children: "Save"
                                    }, "idle"), "saving" === e && (0, c.jsx)(h.E.div, {
                                        initial: {
                                            opacity: 0
                                        },
                                        animate: {
                                            opacity: 1,
                                            rotate: 360
                                        },
                                        exit: {
                                            opacity: 0
                                        },
                                        transition: {
                                            opacity: {
                                                duration: .15
                                            },
                                            rotate: {
                                                duration: .8,
                                                repeat: 1 / 0,
                                                ease: "linear"
                                            }
                                        },
                                        style: {
                                            width: 16,
                                            height: 16,
                                            border: "2px solid rgba(0,0,0,0.1)",
                                            borderTopColor: "#333",
                                            borderRadius: "50%"
                                        }
                                    }, "saving"), "success" === e && (0, c.jsx)(h.E.svg, {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 16 16",
                                        fill: "none",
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
                                        children: (0, c.jsx)(h.E.path, {
                                            d: "M3 8L6.5 11.5L13 5",
                                            stroke: "#333",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            initial: {
                                                pathLength: 0
                                            },
                                            animate: {
                                                pathLength: 1
                                            },
                                            transition: {
                                                duration: .25,
                                                ease: "easeOut"
                                            }
                                        })
                                    }, "success")]
                                })
                            })
                        })
                    }, {}),
                    "notification-dot": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("empty");
                        return (0, u.useEffect)(() => {
                            let e = async () => {
                                t("empty"), await J(1200), t("arriving"), await J(400), t("present"), await J(1500), t("clearing"), await J(400)
                            };
                            e();
                            let n = setInterval(e, 3500);
                            return () => clearInterval(n)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.div, {
                                style: {
                                    position: "relative",
                                    display: "inline-block"
                                },
                                animate: {
                                    rotate: "arriving" === e ? [0, 8, -8, 4, -4, 0] : 0
                                },
                                transition: {
                                    duration: .35,
                                    ease: "anticipate"
                                },
                                children: [(0, c.jsxs)("svg", {
                                    width: "40",
                                    height: "40",
                                    viewBox: "0 0 32 32",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: [(0, c.jsx)("path", {
                                        d: "M16 4C12.134 4 9 7.134 9 11V17L7 21H25L23 17V11C23 7.134 19.866 4 16 4Z",
                                        stroke: "#333",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none"
                                    }), (0, c.jsx)("path", {
                                        d: "M13 21V22C13 23.6569 14.3431 25 16 25C17.6569 25 19 23.6569 19 22V21",
                                        stroke: "#333",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })]
                                }), (0, c.jsx)(h.E.div, {
                                    style: {
                                        position: "absolute",
                                        top: -2,
                                        right: -4,
                                        width: 12,
                                        height: 12,
                                        borderRadius: "50%",
                                        backgroundColor: "#FF3F3F",
                                        border: "2px solid #fff"
                                    },
                                    initial: {
                                        scale: 0
                                    },
                                    animate: {
                                        scale: "present" === e ? 1 : 0
                                    },
                                    transition: Y
                                })]
                            })
                        })
                    }, {}),
                    checkbox: (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("unchecked");
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                t("unchecked"), await K(1200), t("pressed"), await K(150), t("filling"), await K(300), t("checked"), await K(1500), t("idle"), await K(1e3)
                            };
                            e();
                            let n = setInterval(e, 4150);
                            return () => clearInterval(n)
                        }, []);
                        let n = "checked" === e || "idle" === e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsx)(h.E.div, {
                                style: {
                                    width: 32,
                                    height: 32,
                                    position: "relative",
                                    cursor: "pointer"
                                },
                                animate: {
                                    scale: "pressed" === e ? .85 : "checked" === e ? [1, 1.08, 1] : 1
                                },
                                transition: "checked" === e ? {
                                    duration: .4,
                                    ease: [.34, 1.56, .64, 1],
                                    times: [0, .5, 1]
                                } : Q,
                                children: (0, c.jsxs)("svg", {
                                    width: "32",
                                    height: "32",
                                    viewBox: "0 0 32 32",
                                    fill: "none",
                                    style: {
                                        position: "absolute",
                                        top: 0,
                                        left: 0
                                    },
                                    children: [(0, c.jsx)("rect", {
                                        x: "1",
                                        y: "1",
                                        width: "30",
                                        height: "30",
                                        rx: "7",
                                        stroke: n ? "#34C759" : "pressed" === e || "filling" === e ? "#4DAFFF" : "#D2D2D2",
                                        strokeWidth: "2",
                                        fill: "none",
                                        style: {
                                            transition: "stroke 0.15s ease-out"
                                        }
                                    }), (0, c.jsxs)("defs", {
                                        children: [(0, c.jsxs)("mask", {
                                            id: "checkboxFillMask",
                                            children: [(0, c.jsx)("rect", {
                                                x: "0",
                                                y: "0",
                                                width: "32",
                                                height: "32",
                                                fill: "black"
                                            }), (0, c.jsx)("rect", {
                                                x: "2",
                                                y: "2",
                                                width: "28",
                                                height: "28",
                                                rx: "6",
                                                fill: "white"
                                            })]
                                        }), (0, c.jsx)("clipPath", {
                                            id: "checkboxClip",
                                            children: (0, c.jsx)("rect", {
                                                x: "2",
                                                y: "2",
                                                width: "28",
                                                height: "28",
                                                rx: "6"
                                            })
                                        })]
                                    }), (0, c.jsx)("g", {
                                        clipPath: "url(#checkboxClip)",
                                        children: (0, c.jsx)(h.E.circle, {
                                            cx: "16",
                                            cy: "16",
                                            fill: "#34C759",
                                            initial: {
                                                r: 0
                                            },
                                            animate: {
                                                r: "filling" === e || "checked" === e || "idle" === e ? 24 : 0
                                            },
                                            transition: {
                                                duration: .35,
                                                ease: [.4, 0, .2, 1]
                                            }
                                        })
                                    }), (0, c.jsx)(h.E.path, {
                                        d: "M9 16.5L13.5 21L23 11",
                                        stroke: "white",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none",
                                        style: {
                                            overflow: "visible"
                                        },
                                        initial: {
                                            pathLength: 0,
                                            opacity: 0
                                        },
                                        animate: {
                                            pathLength: n ? [0, 1.1, 1] : 0,
                                            opacity: n ? 1 : 0
                                        },
                                        transition: {
                                            pathLength: {
                                                duration: .4,
                                                ease: [.4, 0, .2, 1],
                                                times: [0, .7, 1],
                                                delay: "checked" === e ? .1 : 0
                                            },
                                            opacity: {
                                                duration: .1,
                                                delay: "checked" === e ? .1 : 0
                                            }
                                        }
                                    })]
                                })
                            })
                        })
                    }, {}),
                    "refresh-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle"), n = (0, $.c)(0), s = (0, u.useRef)(null);
                        (0, u.useEffect)(() => {
                            if ("syncing" === e) {
                                let e = () => {
                                    let t = n.get();
                                    s.current = (0, ee.j)(n, t + 360, {
                                        duration: .8,
                                        ease: "linear",
                                        onComplete: () => {
                                            s.current && e()
                                        }
                                    })
                                };
                                e()
                            } else s.current && (s.current.stop(), s.current = null), "idle" === e && n.set(0);
                            return () => {
                                s.current && (s.current.stop(), s.current = null)
                            }
                        }, [e, n]), (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await en(1200), t("pressed"), await en(150), t("syncing"), await en(2e3), t("success"), await en(1200)
                            };
                            e();
                            let n = setInterval(e, 4550);
                            return () => clearInterval(n)
                        }, []);
                        let i = () => "syncing" === e ? "#4DAFFF" : "success" === e ? "#34C759" : "#666",
                            a = "success" === e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.button, {
                                style: {
                                    border: "none",
                                    borderRadius: 20,
                                    padding: "12px 20px",
                                    minWidth: 100,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    backgroundColor: "#eaeaea"
                                },
                                animate: {
                                    scale: "pressed" === e ? .95 : 1
                                },
                                transition: et,
                                children: [(0, c.jsxs)(h.E.svg, {
                                    width: "18",
                                    height: "18",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    style: {
                                        overflow: "visible",
                                        rotate: n
                                    },
                                    children: [(0, c.jsx)(h.E.path, {
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M 6 13 L 9 16 L 10 17" : "M 12 4 C 17.5 4 20 8.5 20 12 C 20 17.5 15.5 20 12 20 C 6.5 20 4 15.5 4 12",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: et,
                                            stroke: {
                                                duration: .2,
                                                ease: "easeInOut"
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M 10 17 L 14 13 L 18 9" : "M 8 4 L 12 4 L 12 8",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: et,
                                            stroke: {
                                                duration: .2,
                                                ease: "easeInOut"
                                            }
                                        }
                                    })]
                                }), (0, c.jsx)("div", {
                                    style: {
                                        position: "relative",
                                        height: 20,
                                        overflow: "hidden"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "popLayout",
                                        initial: !1,
                                        children: (0, c.jsx)(h.E.span, {
                                            initial: {
                                                y: 20,
                                                opacity: 0
                                            },
                                            animate: {
                                                y: 0,
                                                opacity: 1,
                                                color: "syncing" === e ? "#4DAFFF" : "success" === e ? "#34C759" : "#333"
                                            },
                                            exit: {
                                                y: -20,
                                                opacity: 0
                                            },
                                            transition: et,
                                            style: {
                                                display: "block",
                                                fontSize: 14,
                                                fontWeight: 500,
                                                lineHeight: "20px"
                                            },
                                            children: "success" === e ? "Synced" : "Sync"
                                        }, "success" === e ? "synced" : "sync")
                                    })
                                })]
                            })
                        })
                    }, {}),
                    accordion: (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(0), n = 1 === e || 2 === e;
                        return (0, u.useEffect)(() => {
                            let n = setTimeout(() => {
                                t(e => (e + 1) % 4)
                            }, [1200, 800, 1200, 800][e]);
                            return () => clearTimeout(n)
                        }, [e]), (0, c.jsx)(eH, {
                            children: (0, c.jsxs)("div", {
                                style: {
                                    width: 280,
                                    borderRadius: "0.5rem",
                                    boxShadow: "inset 0 0 0 1px rgba(0, 0, 0, 0.08)",
                                    overflow: "hidden",
                                    background: "#fff"
                                },
                                children: [(0, c.jsxs)(h.E.div, {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        padding: "0.75rem 1rem",
                                        cursor: "pointer",
                                        userSelect: "none",
                                        borderRadius: "0.5rem"
                                    },
                                    animate: {
                                        backgroundColor: n ? "rgba(77, 175, 255, 0.08)" : "rgba(0, 0, 0, 0)"
                                    },
                                    transition: {
                                        duration: .3,
                                        ease: "easeInOut"
                                    },
                                    children: [(0, c.jsx)(h.E.div, {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            width: 14,
                                            height: 14
                                        },
                                        animate: {
                                            rotate: n ? 90 : 0
                                        },
                                        transition: es,
                                        children: (0, c.jsx)(h.E.svg, {
                                            width: "14",
                                            height: "14",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            children: (0, c.jsx)(h.E.path, {
                                                d: "M9 18l6-6-6-6",
                                                stroke: "currentColor",
                                                strokeWidth: "2.5",
                                                animate: {
                                                    stroke: n ? "#4DAFFF" : "#666"
                                                },
                                                transition: {
                                                    duration: .3,
                                                    ease: "easeInOut"
                                                }
                                            })
                                        })
                                    }), (0, c.jsx)("span", {
                                        style: {
                                            fontSize: "0.875rem",
                                            fontWeight: 500,
                                            color: "#333",
                                            letterSpacing: "-0.01em"
                                        },
                                        children: "Notification Settings"
                                    })]
                                }), (0, c.jsx)(h.E.div, {
                                    style: {
                                        overflow: "hidden"
                                    },
                                    animate: {
                                        height: n ? 94 : 0
                                    },
                                    transition: es,
                                    children: (0, c.jsx)("div", {
                                        style: {
                                            padding: "0 1rem 0.875rem 2.375rem"
                                        },
                                        children: (0, c.jsx)("div", {
                                            style: {
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: "0.625rem"
                                            },
                                            children: [{
                                                label: "Push notifications",
                                                checked: !0
                                            }, {
                                                label: "Email digest",
                                                checked: !1
                                            }, {
                                                label: "Sound alerts",
                                                checked: !0
                                            }].map((e, t) => (0, c.jsx)(h.E.div, {
                                                animate: {
                                                    y: n ? 0 : -4,
                                                    opacity: n ? 1 : 0
                                                },
                                                transition: {
                                                    y: { ...es,
                                                        delay: n ? .08 + .04 * t : 0
                                                    },
                                                    opacity: {
                                                        duration: .15,
                                                        delay: n ? .08 + .04 * t : 0
                                                    }
                                                },
                                                children: (0, c.jsx)(ei, {
                                                    label: e.label,
                                                    defaultChecked: e.checked
                                                })
                                            }, e.label))
                                        })
                                    })
                                })]
                            })
                        })
                    }, {}),
                    "copy-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle");
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await er(1500), t("pressed"), await er(150), t("copied"), await er(300), t("settle"), await er(1200)
                            };
                            e();
                            let n = setInterval(e, 3150);
                            return () => clearInterval(n)
                        }, []);
                        let n = "copied" === e || "settle" === e,
                            s = n ? "#34C759" : "#666";
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsx)(h.E.div, {
                                style: {
                                    width: 56,
                                    height: 56,
                                    borderRadius: 14,
                                    backgroundColor: "#f5f5f5",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer"
                                },
                                animate: {
                                    scale: "pressed" === e ? .88 : "copied" === e ? 1.06 : 1
                                },
                                transition: ea,
                                children: (0, c.jsxs)("svg", {
                                    width: "32",
                                    height: "32",
                                    viewBox: "0 0 32 32",
                                    fill: "none",
                                    style: {
                                        overflow: "visible"
                                    },
                                    children: [(0, c.jsx)(h.E.rect, {
                                        x: "10",
                                        y: "4",
                                        width: "18",
                                        height: "20",
                                        rx: "2",
                                        stroke: s,
                                        strokeWidth: "2.5",
                                        fill: "none",
                                        animate: {
                                            opacity: n ? 0 : 1,
                                            stroke: s
                                        },
                                        transition: {
                                            opacity: {
                                                duration: .15
                                            },
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none",
                                        animate: {
                                            d: n ? "M 8 18 L 14 24" : "M 6 10 L 6 26 C 6 27.5 7 28 8 28 L 24 28 C 25.5 28 26 27 26 26 L 26 10",
                                            stroke: s
                                        },
                                        transition: {
                                            d: ea,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none",
                                        animate: {
                                            d: n ? "M 14 24 L 28 10" : "M 26 10 C 26 8.5 25 8 24 8 L 8 8 C 6.5 8 6 9 6 10",
                                            stroke: s
                                        },
                                        transition: {
                                            d: ea,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.circle, {
                                        cx: "16",
                                        cy: "18",
                                        fill: "none",
                                        stroke: "#34C759",
                                        strokeWidth: "2",
                                        initial: {
                                            r: 6,
                                            opacity: 0
                                        },
                                        animate: {
                                            r: "copied" === e ? [6, 24] : 6,
                                            opacity: "copied" === e ? [.7, 0] : 0
                                        },
                                        transition: {
                                            duration: .4,
                                            ease: "easeOut"
                                        }
                                    })]
                                })
                            })
                        })
                    }, {}),
                    "delete-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle");
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await eC(1500), t("pressed"), await eC(150), t("confirm"), await eC(1500), t("confirm-pressed"), await eC(150), t("deleting"), await eC(1400), t("deleted"), await eC(1500)
                            };
                            e();
                            let n = setInterval(e, 6200);
                            return () => clearInterval(n)
                        }, []);
                        let n = "pressed" === e || "confirm-pressed" === e,
                            s = "confirm" === e || "confirm-pressed" === e,
                            i = "deleting" === e,
                            a = "deleted" === e,
                            r = s || i,
                            o = a ? "#34C759" : r ? "#FF3F3F" : "#666",
                            C = () => a ? "Deleted" : i ? "Deleting..." : s ? "Confirm?" : "Delete";
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.button, {
                                style: {
                                    border: "none",
                                    borderRadius: 20,
                                    padding: "12px 20px",
                                    minWidth: 140,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8
                                },
                                animate: {
                                    scale: n ? .96 : 1,
                                    backgroundColor: a ? "rgba(52, 199, 89, 0.1)" : r ? "rgba(255, 63, 63, 0.08)" : n ? "#e8e8e8" : "#f5f5f5",
                                    ...s && !n ? {
                                        x: [0, -2, 2, -2, 2, -1, 1, 0]
                                    } : {
                                        x: 0
                                    }
                                },
                                transition: { ...eo,
                                    x: {
                                        duration: .5,
                                        ease: "easeInOut",
                                        repeat: s && !n ? 1 / 0 : 0,
                                        repeatDelay: .8
                                    }
                                },
                                children: [(0, c.jsxs)(h.E.svg, {
                                    width: 16,
                                    height: 16,
                                    viewBox: "0 0 14 14",
                                    fill: "none",
                                    style: {
                                        flexShrink: 0
                                    },
                                    animate: {
                                        rotate: i ? 360 : 0
                                    },
                                    transition: {
                                        rotate: i ? {
                                            duration: .7,
                                            repeat: 1 / 0,
                                            ease: "linear"
                                        } : {
                                            duration: 0
                                        }
                                    },
                                    children: [(0, c.jsx)(h.E.path, {
                                        stroke: o,
                                        strokeWidth: 1.5,
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M2.5 7 L5.5 10" : i ? "M7 2 L11 6" : r ? "M3 3 L11 11" : "M5 3 L5 11",
                                            stroke: o
                                        },
                                        transition: {
                                            d: eo,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: o,
                                        strokeWidth: 1.5,
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M5.5 10 L11.5 4" : i ? "M3 6 L7 2" : r ? "M11 3 L3 11" : "M9 3 L9 11",
                                            stroke: o
                                        },
                                        transition: {
                                            d: eo,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: o,
                                        strokeWidth: 1.5,
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M7 7 L7 7.01" : i ? "M7 12 L11 8" : "M7 7 L7 7.01",
                                            stroke: o
                                        },
                                        transition: {
                                            d: eo,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: o,
                                        strokeWidth: 1.5,
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: a ? "M7 7 L7 7.01" : i ? "M3 8 L7 12" : "M7 7 L7 7.01",
                                            stroke: o
                                        },
                                        transition: {
                                            d: eo,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    })]
                                }), (0, c.jsx)("div", {
                                    style: {
                                        position: "relative",
                                        height: 18,
                                        overflow: "hidden"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "popLayout",
                                        initial: !1,
                                        children: (0, c.jsx)(h.E.span, {
                                            initial: {
                                                y: 20,
                                                opacity: 0
                                            },
                                            animate: {
                                                y: 0,
                                                opacity: 1,
                                                color: o
                                            },
                                            exit: {
                                                y: -20,
                                                opacity: 0
                                            },
                                            transition: eo,
                                            style: {
                                                display: "block",
                                                fontSize: 14,
                                                fontWeight: 500,
                                                lineHeight: "18px",
                                                whiteSpace: "nowrap"
                                            },
                                            children: C()
                                        }, C())
                                    })
                                })]
                            })
                        })
                    }, {}),
                    "like-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(0);
                        (0, u.useEffect)(() => {
                            let n = setTimeout(() => {
                                t(e => (e + 1) % 5)
                            }, [1200, 200, 400, 1e3, 500][e]);
                            return () => clearTimeout(n)
                        }, [e]);
                        let n = 1 === e,
                            s = 2 === e,
                            i = 2 === e || 3 === e,
                            a = 3 === e,
                            r = "M32 14C26 6 15 6 10 14C4 24 8 35 32 54C56 35 60 24 54 14C49 6 38 6 32 14Z";
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsx)(h.E.div, {
                                animate: {
                                    scale: n ? .75 : s ? 1.15 : 1,
                                    rotate: n ? -8 : a ? [0, 4, -2, 0] : 0
                                },
                                transition: s ? {
                                    type: "spring",
                                    mass: 2,
                                    stiffness: 600,
                                    damping: 40,
                                    restDelta: 1e-4
                                } : {
                                    type: "spring",
                                    mass: 4,
                                    stiffness: 800,
                                    damping: 80,
                                    restDelta: 1e-4
                                },
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer"
                                },
                                children: (0, c.jsxs)("svg", {
                                    width: "64",
                                    height: "64",
                                    viewBox: "0 0 64 64",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    style: {
                                        overflow: "visible"
                                    },
                                    "data-element": "heart icon",
                                    children: [(0, c.jsx)("defs", {
                                        children: (0, c.jsx)("clipPath", {
                                            id: "likeHeartClip",
                                            children: (0, c.jsx)(h.E.circle, {
                                                cx: "32",
                                                cy: "32",
                                                initial: {
                                                    r: 0
                                                },
                                                animate: {
                                                    r: i ? 50 : 0
                                                },
                                                transition: {
                                                    duration: .2,
                                                    ease: [.34, 1.56, .64, 1]
                                                }
                                            })
                                        })
                                    }), (0, c.jsx)(h.E.circle, {
                                        cx: "32",
                                        cy: "34",
                                        fill: "none",
                                        stroke: "#FF3F3F",
                                        strokeWidth: "2",
                                        "data-element": "ring (outer)",
                                        initial: {
                                            r: 20,
                                            opacity: 0
                                        },
                                        animate: {
                                            r: s ? [20, 55] : 20,
                                            opacity: s ? [.8, 0] : 0,
                                            strokeWidth: s ? [3, .5] : 2
                                        },
                                        transition: {
                                            duration: .4,
                                            ease: "easeOut"
                                        }
                                    }), (0, c.jsx)(h.E.circle, {
                                        cx: "32",
                                        cy: "34",
                                        fill: "none",
                                        stroke: "#FF8080",
                                        strokeWidth: "1.5",
                                        "data-element": "ring (inner)",
                                        initial: {
                                            r: 15,
                                            opacity: 0
                                        },
                                        animate: {
                                            r: s ? [15, 45] : 15,
                                            opacity: s ? [.5, 0] : 0
                                        },
                                        transition: {
                                            duration: .35,
                                            ease: "easeOut",
                                            delay: .05
                                        }
                                    }), [{
                                        angle: 0,
                                        distance: 40
                                    }, {
                                        angle: 45,
                                        distance: 35
                                    }, {
                                        angle: 90,
                                        distance: 40
                                    }, {
                                        angle: 135,
                                        distance: 35
                                    }, {
                                        angle: 180,
                                        distance: 40
                                    }, {
                                        angle: 225,
                                        distance: 35
                                    }, {
                                        angle: 270,
                                        distance: 40
                                    }, {
                                        angle: 315,
                                        distance: 35
                                    }].map((e, t) => {
                                        let n = e.angle * Math.PI / 180,
                                            i = 32 + Math.cos(n) * e.distance,
                                            a = 34 + Math.sin(n) * e.distance,
                                            r = e.angle + 45;
                                        return (0, c.jsx)(h.E.g, {
                                            "data-element": "particle",
                                            initial: {
                                                x: 32,
                                                y: 34,
                                                scale: 0,
                                                opacity: 0
                                            },
                                            animate: {
                                                x: s ? [32, i] : 32,
                                                y: s ? [34, a] : 34,
                                                scale: s ? [0, 1, .6] : 0,
                                                opacity: s ? [0, 1, 0] : 0,
                                                rotate: r
                                            },
                                            transition: {
                                                duration: .4,
                                                ease: "easeOut",
                                                delay: .02 * t
                                            },
                                            children: (0, c.jsx)("path", {
                                                d: "M4 1.75C3.25 0.75 2.125 0.75 1.375 1.75C0.5 3 0.875 4.375 4 6.75C7.125 4.375 7.5 3 6.625 1.75C5.875 0.75 4.75 0.75 4 1.75Z",
                                                fill: "#FF3F3F",
                                                transform: "translate(-4, -4)",
                                                "data-element": "particle"
                                            })
                                        }, t)
                                    }), (0, c.jsx)("path", {
                                        d: r,
                                        fill: "#FF3F3F",
                                        clipPath: "url(#likeHeartClip)",
                                        "data-element": "heart fill"
                                    }), (0, c.jsx)("path", {
                                        d: r,
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        fill: "none",
                                        stroke: "#FF3F3F",
                                        "data-element": "heart outline"
                                    })]
                                })
                            })
                        })
                    }, {}),
                    "download-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle");
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await ec(1200), t("pressed"), await ec(150), t("downloading"), await ec(1500), t("complete"), await ec(1800)
                            };
                            e();
                            let n = setInterval(e, 4650);
                            return () => clearInterval(n)
                        }, []);
                        let n = () => "downloading" === e ? "Downloading" : "complete" === e ? "Complete" : "Download",
                            s = "complete" === e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.button, {
                                style: {
                                    border: "none",
                                    padding: "12px 24px",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    backgroundColor: "#eaeaea",
                                    minWidth: 160
                                },
                                animate: {
                                    scale: "pressed" === e ? .97 : 1,
                                    borderRadius: 50
                                },
                                layout: !0,
                                transition: ed,
                                children: [(0, c.jsx)("div", {
                                    style: {
                                        width: 18,
                                        height: 18,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "wait",
                                        initial: !1,
                                        children: "downloading" === e ? (0, c.jsx)(h.E.div, {
                                            initial: {
                                                opacity: 0,
                                                scale: .5
                                            },
                                            animate: {
                                                opacity: 1,
                                                scale: 1
                                            },
                                            exit: {
                                                opacity: 0,
                                                scale: .5
                                            },
                                            transition: {
                                                duration: .15
                                            },
                                            children: (0, c.jsxs)(h.E.svg, {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 18 18",
                                                fill: "none",
                                                animate: {
                                                    rotate: 360
                                                },
                                                transition: {
                                                    duration: .8,
                                                    repeat: 1 / 0,
                                                    ease: "linear"
                                                },
                                                children: [(0, c.jsx)("circle", {
                                                    cx: "9",
                                                    cy: "9",
                                                    r: "7",
                                                    stroke: "#ddd",
                                                    strokeWidth: "2",
                                                    fill: "none"
                                                }), (0, c.jsx)("circle", {
                                                    cx: "9",
                                                    cy: "9",
                                                    r: "7",
                                                    stroke: "#333",
                                                    strokeWidth: "2",
                                                    fill: "none",
                                                    strokeLinecap: "round",
                                                    strokeDasharray: "44",
                                                    strokeDashoffset: "33"
                                                })]
                                            })
                                        }, "spinner") : (0, c.jsx)(h.E.div, {
                                            initial: {
                                                opacity: 0,
                                                scale: .5
                                            },
                                            animate: {
                                                opacity: 1,
                                                scale: 1
                                            },
                                            exit: {
                                                opacity: 0,
                                                scale: .5
                                            },
                                            transition: {
                                                duration: .15
                                            },
                                            style: {
                                                color: s ? "#34C759" : "#333"
                                            },
                                            children: (0, c.jsx)(el.MorphingIcon, {
                                                icon: s ? "check" : "download",
                                                size: 18
                                            })
                                        }, "morphing-icon")
                                    })
                                }), (0, c.jsx)("div", {
                                    style: {
                                        position: "relative",
                                        height: 20,
                                        overflow: "hidden"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "popLayout",
                                        initial: !1,
                                        children: (0, c.jsx)(h.E.span, {
                                            initial: {
                                                y: 20,
                                                opacity: 0
                                            },
                                            animate: {
                                                y: 0,
                                                opacity: 1
                                            },
                                            exit: {
                                                y: -20,
                                                opacity: 0
                                            },
                                            transition: ed,
                                            style: {
                                                display: "block",
                                                fontSize: 14,
                                                fontWeight: 500,
                                                lineHeight: "20px",
                                                whiteSpace: "nowrap",
                                                color: s ? "#34C759" : "#333"
                                            },
                                            children: n()
                                        }, n())
                                    })
                                })]
                            })
                        })
                    }, {}),
                    "star-rating": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle"), [n, s] = (0, u.useState)(0);
                        return (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), s(0), await ef(1200), t("hovering"), await ef(400), t("filling");
                                for (let e = 1; e <= 5; e++) s(e), await ef(100);
                                t("filled"), await ef(1600)
                            };
                            e();
                            let n = setInterval(e, 3700);
                            return () => clearInterval(n)
                        }, []), (0, c.jsx)(eH, {
                            children: (0, c.jsx)("div", {
                                style: {
                                    display: "flex",
                                    gap: 6,
                                    alignItems: "center"
                                },
                                children: Array.from({
                                    length: 5
                                }).map((t, s) => (0, c.jsx)(em, {
                                    index: s,
                                    isFilled: n > s,
                                    isCurrentlyFilling: "filling" === e && n === s + 1,
                                    isHovering: "hovering" === e
                                }, s))
                            })
                        })
                    }, {}),
                    "volume-toggle": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("unmuted");
                        (0, u.useEffect)(() => {
                            let n = {
                                    unmuted: "pressing-to-mute",
                                    "pressing-to-mute": "muted",
                                    muted: "pressing-to-unmute",
                                    "pressing-to-unmute": "unmuted"
                                },
                                s = setTimeout(() => {
                                    t(n[e])
                                }, {
                                    unmuted: 1200,
                                    "pressing-to-mute": 150,
                                    muted: 1200,
                                    "pressing-to-unmute": 150
                                }[e]);
                            return () => clearTimeout(s)
                        }, [e]);
                        let n = "muted" === e || "pressing-to-unmute" === e,
                            s = "pressing-to-mute" === e || "pressing-to-unmute" === e,
                            i = "#8E8E93",
                            a = "#4DAFFF";
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.svg, {
                                width: "72",
                                height: "56",
                                viewBox: "0 0 72 56",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                animate: {
                                    scale: s ? .92 : 1
                                },
                                transition: eg,
                                children: [(0, c.jsx)(h.E.path, {
                                    d: "M10 22 Q8 22 8 24 L8 32 Q8 34 10 34 L16 34 L26 42 L26 14 L16 22 Z",
                                    animate: {
                                        fill: n ? i : a
                                    },
                                    transition: {
                                        fill: {
                                            duration: .2
                                        }
                                    }
                                }), (0, c.jsx)(h.E.path, {
                                    fill: "none",
                                    strokeWidth: "3.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    animate: {
                                        d: n ? "M32 22 C36 26 40 30 44 34" : "M32 22 C42 22 42 34 32 34",
                                        stroke: n ? i : a
                                    },
                                    transition: {
                                        d: eg,
                                        stroke: {
                                            duration: .2
                                        }
                                    }
                                }), (0, c.jsx)(h.E.path, {
                                    fill: "none",
                                    strokeWidth: "3.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    animate: {
                                        d: n ? "M32 34 C36 30 40 26 44 22" : "M36 16 C52 16 52 40 36 40",
                                        stroke: n ? i : a
                                    },
                                    transition: {
                                        d: eg,
                                        stroke: {
                                            duration: .2
                                        }
                                    }
                                })]
                            })
                        })
                    }, {}),
                    "search-expand": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle");
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                t("idle"), await ev(1200), t("pressed"), await ev(150), t("expanded"), await ev(2e3)
                            };
                            e();
                            let n = setInterval(e, 3350);
                            return () => clearInterval(n)
                        }, []);
                        let n = "pressed" === e,
                            s = "expanded" === e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)("svg", {
                                width: 200,
                                height: 48,
                                viewBox: "0 0 ".concat(200, " ").concat(48),
                                fill: "none",
                                children: [(0, c.jsx)(h.E.rect, {
                                    fill: "#fff",
                                    strokeWidth: 2.5,
                                    stroke: "#888",
                                    initial: {
                                        x: 89,
                                        y: 13,
                                        width: 22,
                                        height: 22,
                                        rx: 11
                                    },
                                    animate: {
                                        x: s ? 20 : 89,
                                        y: s ? 6 : 13,
                                        width: s ? 160 : 22,
                                        height: s ? 36 : 22,
                                        rx: s ? 18 : 11,
                                        stroke: s ? "#4DAFFF" : "#888",
                                        scale: n ? .9 : 1
                                    },
                                    transition: { ...ex,
                                        stroke: {
                                            duration: .15,
                                            ease: "easeOut"
                                        },
                                        scale: {
                                            type: "spring",
                                            mass: 1,
                                            stiffness: 600,
                                            damping: 30
                                        }
                                    }
                                }), (0, c.jsx)(h.E.line, {
                                    strokeWidth: 2.5,
                                    strokeLinecap: "round",
                                    stroke: "#888",
                                    initial: {
                                        x1: 107.777,
                                        y1: 31.777,
                                        x2: 113.433,
                                        y2: 37.433
                                    },
                                    animate: {
                                        x1: s ? 38 : 107.777,
                                        y1: s ? 15 : 31.777,
                                        x2: s ? 38 : 113.433,
                                        y2: s ? 33 : 37.433,
                                        stroke: s ? "#4DAFFF" : "#888",
                                        scale: n ? .9 : 1,
                                        opacity: s ? [1, 1, 0, 0] : 1
                                    },
                                    transition: {
                                        x1: ex,
                                        y1: ex,
                                        x2: ex,
                                        y2: ex,
                                        stroke: {
                                            duration: .15,
                                            ease: "easeOut"
                                        },
                                        scale: {
                                            type: "spring",
                                            mass: 1,
                                            stiffness: 600,
                                            damping: 30
                                        },
                                        opacity: s ? {
                                            duration: 1,
                                            repeat: 1 / 0,
                                            times: [0, .5, .5, 1],
                                            delay: .4
                                        } : {
                                            duration: .15
                                        }
                                    }
                                })]
                            })
                        })
                    }, {}),
                    "password-toggle": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(0), [n, s] = (0, u.useState)(!1), [i, a] = (0, u.useState)(0), r = 2 === e || 3 === e, o = (0, u.useMemo)(() => Array.from({
                            length: 8
                        }, () => ek(6)), []);
                        return (0, u.useEffect)(() => {
                            let n = setTimeout(() => {
                                1 === e && (s(!0), a(e => e + 1), setTimeout(() => s(!1), 400)), t((e + 1) % 4)
                            }, [1500, 150, 1500, 150][e]);
                            return () => clearTimeout(n)
                        }, [e]), (0, c.jsx)(eH, {
                            children: (0, c.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 8
                                },
                                children: [(0, c.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        width: 220,
                                        height: 44,
                                        borderRadius: 8,
                                        backgroundColor: "#FFFFFF",
                                        boxShadow: "inset 0 0 0 1.5px #2563EB",
                                        overflow: "hidden"
                                    },
                                    children: [(0, c.jsx)("div", {
                                        style: {
                                            flex: 1,
                                            paddingLeft: 14,
                                            paddingRight: 8,
                                            display: "flex",
                                            alignItems: "center",
                                            overflow: "hidden"
                                        },
                                        children: (0, c.jsx)("div", {
                                            style: {
                                                display: "flex",
                                                gap: 2
                                            },
                                            children: "abc12345".split("").map((e, t) => (0, c.jsxs)("div", {
                                                style: {
                                                    position: "relative",
                                                    width: 12,
                                                    display: "flex",
                                                    justifyContent: "center"
                                                },
                                                children: [(0, c.jsx)(h.E.span, {
                                                    style: {
                                                        fontFamily: "monospace",
                                                        fontSize: 16,
                                                        color: "#2563EB",
                                                        display: "inline-block",
                                                        width: 12,
                                                        textAlign: "center"
                                                    },
                                                    initial: !1,
                                                    children: (0, c.jsx)(G.M, {
                                                        mode: "popLayout",
                                                        initial: !1,
                                                        children: (0, c.jsx)(h.E.span, {
                                                            initial: {
                                                                opacity: 0,
                                                                scale: .5,
                                                                y: 4
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                scale: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                scale: .5,
                                                                y: -4
                                                            },
                                                            transition: { ...ew,
                                                                delay: .025 * t
                                                            },
                                                            style: {
                                                                display: "block"
                                                            },
                                                            children: r ? e : "•"
                                                        }, r ? e : "dot")
                                                    })
                                                }), (0, c.jsx)(G.M, {
                                                    children: n && (0, c.jsx)(c.Fragment, {
                                                        children: o[t].map(e => (0, c.jsx)(h.E.div, {
                                                            style: {
                                                                position: "absolute",
                                                                width: e.size,
                                                                height: e.size,
                                                                borderRadius: "50%",
                                                                backgroundColor: "#2563EB",
                                                                top: "50%",
                                                                left: "50%",
                                                                pointerEvents: "none"
                                                            },
                                                            initial: {
                                                                x: "-50%",
                                                                y: "-50%",
                                                                scale: 1,
                                                                opacity: .8
                                                            },
                                                            animate: {
                                                                x: "calc(-50% + ".concat(Math.cos(e.angle * Math.PI / 180) * e.distance, "px)"),
                                                                y: "calc(-50% + ".concat(Math.sin(e.angle * Math.PI / 180) * e.distance, "px)"),
                                                                scale: 0,
                                                                opacity: 0
                                                            },
                                                            exit: {
                                                                opacity: 0
                                                            },
                                                            transition: {
                                                                duration: .4,
                                                                delay: .025 * t + e.delay,
                                                                ease: "easeOut"
                                                            }
                                                        }, "".concat(i, "-").concat(e.id)))
                                                    })
                                                })]
                                            }, t))
                                        })
                                    }), (0, c.jsx)("button", {
                                        style: {
                                            width: 44,
                                            height: 44,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            background: "none",
                                            border: "none",
                                            cursor: "pointer",
                                            padding: 0
                                        },
                                        children: (0, c.jsxs)("svg", {
                                            width: "24",
                                            height: "24",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            children: [(0, c.jsx)(h.E.path, {
                                                d: "M12 5C7 5 2.73 8.11 1 12.5C2.73 16.89 7 20 12 20C17 20 21.27 16.89 23 12.5C21.27 8.11 17 5 12 5Z",
                                                stroke: "#2563EB",
                                                strokeWidth: "1.75",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                fill: "none"
                                            }), (0, c.jsx)(h.E.circle, {
                                                cx: "12",
                                                cy: "12.5",
                                                stroke: "#2563EB",
                                                strokeWidth: "1.75",
                                                fill: "none",
                                                animate: {
                                                    r: r ? 4 : 3
                                                },
                                                transition: ey
                                            }), (0, c.jsxs)(h.E.g, {
                                                initial: !1,
                                                animate: {
                                                    opacity: r ? 0 : 1,
                                                    scale: r ? .8 : 1
                                                },
                                                transition: {
                                                    opacity: {
                                                        duration: .15,
                                                        ease: "easeOut"
                                                    },
                                                    scale: { ...ey
                                                    }
                                                },
                                                style: {
                                                    transformOrigin: "12px 12.5px"
                                                },
                                                children: [(0, c.jsx)("line", {
                                                    x1: "4",
                                                    y1: "20",
                                                    x2: "20",
                                                    y2: "5",
                                                    stroke: "#FFFFFF",
                                                    strokeWidth: "4",
                                                    strokeLinecap: "round"
                                                }), (0, c.jsx)("line", {
                                                    x1: "4",
                                                    y1: "20",
                                                    x2: "20",
                                                    y2: "5",
                                                    stroke: "#2563EB",
                                                    strokeWidth: "2",
                                                    strokeLinecap: "round"
                                                })]
                                            })]
                                        })
                                    })]
                                }), (0, c.jsx)("div", {
                                    style: {
                                        height: 16,
                                        position: "relative"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "popLayout",
                                        initial: !1,
                                        children: (0, c.jsx)(h.E.span, {
                                            style: {
                                                fontSize: 12,
                                                color: r ? "#2563EB" : "#6B7280",
                                                position: "absolute",
                                                left: "50%",
                                                whiteSpace: "nowrap"
                                            },
                                            initial: {
                                                opacity: 0,
                                                y: 8,
                                                x: "-50%"
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0,
                                                x: "-50%"
                                            },
                                            exit: {
                                                opacity: 0,
                                                y: -8,
                                                x: "-50%"
                                            },
                                            transition: {
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30
                                            },
                                            children: r ? "Visible" : "Hidden"
                                        }, r ? "visible" : "hidden")
                                    })
                                })]
                            })
                        })
                    }, {}),
                    "submit-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)("idle"), [n, s] = (0, u.useState)(0);
                        (0, u.useEffect)(() => {
                            let e = async () => {
                                let e = n % 2 == 0;
                                t("idle"), await eL(1200), t("pressed"), await eL(150), t("validating"), await eL(1400), e ? (t("success"), await eL(1200)) : (t("error"), await eL(100), t("errorHold"), await eL(1100)), s(e => e + 1)
                            };
                            e();
                            let i = setInterval(e, 3850);
                            return () => clearInterval(i)
                        }, [n]);
                        let i = () => "validating" === e ? "#4DAFFF" : "success" === e ? "#34C759" : "error" === e || "errorHold" === e ? "#FF3F3F" : "#666",
                            a = () => "success" === e ? "Sent" : "error" === e || "errorHold" === e ? "Failed" : "validating" === e ? "Sending" : "Submit",
                            r = "validating" === e;
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.button, {
                                style: {
                                    border: "none",
                                    borderRadius: 12,
                                    padding: "14px 24px",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 10,
                                    backgroundColor: "#f5f5f5"
                                },
                                animate: {
                                    scale: "pressed" === e ? .96 : 1,
                                    x: "error" === e ? [0, -3, 3, -3, 3, -2, 2, 0] : 0
                                },
                                transition: { ...ej,
                                    x: {
                                        duration: .5,
                                        ease: "easeInOut"
                                    }
                                },
                                children: [(0, c.jsxs)(h.E.svg, {
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 18 18",
                                    fill: "none",
                                    style: {
                                        flexShrink: 0
                                    },
                                    animate: {
                                        rotate: r ? 360 : 0
                                    },
                                    transition: {
                                        rotate: r ? {
                                            duration: .7,
                                            repeat: 1 / 0,
                                            ease: "linear"
                                        } : {
                                            duration: 0
                                        }
                                    },
                                    children: [(0, c.jsx)(h.E.path, {
                                        stroke: i(),
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: "validating" === e ? "M 9 3 L 15 9" : "success" === e ? "M 5 10 L 9 14" : "error" === e || "errorHold" === e ? "M 5 5 L 13 13" : "M 9 4 L 9 11",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: ej,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: i(),
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: "validating" === e ? "M 15 9 L 9 15" : "success" === e ? "M 9 14 L 16 7" : "error" === e || "errorHold" === e ? "M 13 5 L 5 13" : "M 5.5 8 L 9 11.5",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: ej,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: i(),
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: "validating" === e ? "M 9 15 L 3 9" : "success" === e || "error" === e || "errorHold" === e ? "M 9 9 L 9 9.01" : "M 12.5 8 L 9 11.5",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: ej,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    }), (0, c.jsx)(h.E.path, {
                                        stroke: i(),
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        fill: "none",
                                        animate: {
                                            d: "validating" === e ? "M 3 9 L 9 3" : "M 9 9 L 9 9.01",
                                            stroke: i()
                                        },
                                        transition: {
                                            d: ej,
                                            stroke: {
                                                duration: .2
                                            }
                                        }
                                    })]
                                }), (0, c.jsx)("div", {
                                    style: {
                                        position: "relative",
                                        height: 20,
                                        overflow: "hidden"
                                    },
                                    children: (0, c.jsx)(G.M, {
                                        mode: "popLayout",
                                        initial: !1,
                                        children: (0, c.jsx)(h.E.span, {
                                            initial: {
                                                y: 20,
                                                opacity: 0
                                            },
                                            animate: {
                                                y: 0,
                                                opacity: 1,
                                                color: i()
                                            },
                                            exit: {
                                                y: -20,
                                                opacity: 0
                                            },
                                            transition: ej,
                                            style: {
                                                display: "block",
                                                fontSize: 15,
                                                fontWeight: 500,
                                                lineHeight: "20px",
                                                whiteSpace: "nowrap"
                                            },
                                            children: a()
                                        }, a())
                                    })
                                })]
                            })
                        })
                    }, {}),
                    "send-button": (0, c.jsx)(() => {
                        let [e, t] = (0, u.useState)(0);
                        (0, u.useEffect)(() => {
                            let n = setTimeout(() => {
                                t(e => (e + 1) % 4)
                            }, [1500, 1e3, 1200, 300][e]);
                            return () => clearTimeout(n)
                        }, [e]);
                        let n = 0 === e,
                            s = 1 === e,
                            i = 2 === e,
                            a = {
                                type: "spring",
                                stiffness: 400,
                                damping: 30
                            };
                        return (0, c.jsx)(eH, {
                            children: (0, c.jsxs)(h.E.button, {
                                "data-element": "button",
                                animate: {
                                    backgroundColor: i ? "#10B981" : "#3B82F6",
                                    width: s ? 48 : 120
                                },
                                transition: a,
                                style: {
                                    height: 48,
                                    borderRadius: 24,
                                    border: "none",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    padding: "0 20px",
                                    overflow: "hidden",
                                    position: "relative"
                                },
                                children: [(0, c.jsx)(h.E.span, {
                                    "data-element": "label",
                                    animate: {
                                        opacity: s ? 0 : 1,
                                        x: s ? -20 : 0
                                    },
                                    transition: {
                                        duration: .2
                                    },
                                    style: {
                                        color: "white",
                                        fontSize: 16,
                                        fontWeight: 600,
                                        whiteSpace: "nowrap"
                                    },
                                    children: i ? "Sent!" : "Send"
                                }), (0, c.jsx)(h.E.svg, {
                                    "data-element": "arrow icon",
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 20 20",
                                    fill: "none",
                                    animate: {
                                        x: s ? 60 : 0,
                                        opacity: s || i ? 0 : 1
                                    },
                                    transition: a,
                                    style: {
                                        position: n ? "relative" : "absolute"
                                    },
                                    children: (0, c.jsx)(h.E.path, {
                                        "data-element": "arrow",
                                        d: "M3 10H17M17 10L12 5M17 10L12 15",
                                        stroke: "white",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                }), (0, c.jsxs)(h.E.svg, {
                                    "data-element": "spinner",
                                    width: "24",
                                    height: "24",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    animate: {
                                        opacity: s ? 1 : 0,
                                        rotate: s ? 360 : 0
                                    },
                                    transition: {
                                        opacity: {
                                            duration: .2
                                        },
                                        rotate: {
                                            duration: .8,
                                            repeat: 1 / 0,
                                            ease: "linear"
                                        }
                                    },
                                    style: {
                                        position: "absolute"
                                    },
                                    children: [(0, c.jsx)(h.E.circle, {
                                        "data-element": "spinner track",
                                        cx: "12",
                                        cy: "12",
                                        r: "9",
                                        stroke: "rgba(255,255,255,0.3)",
                                        strokeWidth: "2.5",
                                        fill: "none"
                                    }), (0, c.jsx)(h.E.path, {
                                        "data-element": "spinner arc",
                                        d: "M12 3C16.9706 3 21 7.02944 21 12",
                                        stroke: "white",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        fill: "none"
                                    })]
                                }), (0, c.jsx)(h.E.svg, {
                                    "data-element": "checkmark icon",
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 20 20",
                                    fill: "none",
                                    initial: {
                                        scale: 0
                                    },
                                    animate: {
                                        scale: i ? 1 : 0,
                                        opacity: i ? 1 : 0
                                    },
                                    transition: a,
                                    style: {
                                        position: "absolute",
                                        right: i ? "auto" : 14
                                    },
                                    children: (0, c.jsx)(h.E.path, {
                                        "data-element": "checkmark",
                                        d: "M4 10L8 14L16 6",
                                        stroke: "white",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        initial: {
                                            pathLength: 0
                                        },
                                        animate: {
                                            pathLength: i ? 1 : 0
                                        },
                                        transition: {
                                            duration: .3,
                                            delay: .1
                                        }
                                    })
                                })]
                            })
                        })
                    }, {})
                },
                eb = e => {
                    let {
                        name: t,
                        caption: n
                    } = e;
                    return (0, c.jsxs)(h.E.div, {
                        style: {
                            padding: "2rem 0"
                        },
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        children: [eM[t], n && (0, c.jsx)("p", {
                            className: "figure-caption",
                            style: {
                                padding: "0.75rem 0 0",
                                textAlign: "center",
                                fontSize: "0.75rem",
                                color: "rgba(0, 0, 0, 0.40)"
                            },
                            children: n
                        })]
                    })
                },
                eH = e => {
                    let {
                        children: t,
                        height: n
                    } = e;
                    return (0, c.jsx)("div", {
                        style: {
                            padding: "2em 2rem",
                            minHeight: "14.375rem",
                            height: null != n ? n : "auto",
                            overflow: "hidden",
                            position: "relative",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "1rem",
                            borderRadius: "var(--frame-radius, 0.5rem)",
                            boxShadow: "var(--frame-line, inset 0 0 0 1px #f2f2f2)",
                            background: "var(--frame-fill, transparent)"
                        },
                        children: t
                    })
                }
        },
        24283: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                AccordionItem: function() {
                    return C
                }
            });
            var s = n(27618),
                i = n(45750),
                a = n(81770),
                r = n(23680),
                o = n.n(r);
            let C = e => {
                let {
                    summary: t,
                    children: n
                } = e, [r, C] = (0, a.useState)(!1);
                return (0, s.jsxs)("div", {
                    className: o().container,
                    itemScope: !0,
                    itemProp: "mainEntity",
                    itemType: "https://schema.org/Question",
                    children: [(0, s.jsx)("button", {
                        "data-open": r,
                        className: o().summary,
                        itemProp: "name",
                        onClick: () => C(!r),
                        children: t
                    }), (0, s.jsx)(i.E.div, {
                        className: o().content,
                        animate: {
                            height: r ? "auto" : "0px"
                        },
                        transition: {
                            type: "spring",
                            mass: .2,
                            damping: 18,
                            stiffness: 280
                        },
                        initial: {
                            height: "0px"
                        },
                        itemScope: !0,
                        itemProp: "acceptedAnswer",
                        itemType: "https://schema.org/Answer",
                        children: (0, s.jsx)(i.E.div, {
                            initial: !1,
                            animate: {
                                opacity: r ? 1 : 0
                            },
                            transition: {
                                delay: r ? .1 : 0,
                                type: "spring",
                                mass: .5,
                                damping: 18,
                                stiffness: 200
                            },
                            children: n
                        })
                    })]
                })
            }
        },
        89629: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Annotation: function() {
                    return d
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(74563),
                r = n.n(a),
                o = n(30959),
                C = n(60358),
                l = n(73255);
            let d = e => {
                let {
                    children: t,
                    comment: n,
                    variant: a = "cursive"
                } = e, {
                    width: d
                } = (0, C.i)(), c = (0, i.useRef)(null), h = (0, l.Y)(c, {
                    once: !0
                }), u = (0, i.useRef)(null), p = (0, i.useRef)(null);
                return ((0, i.useEffect)(() => {
                    let e = u.current;
                    if (!e) return;
                    let t = e.offsetHeight,
                        n = new ResizeObserver(() => {
                            let n = e.offsetHeight;
                            if (n === t) return;
                            t = n;
                            let s = p.current;
                            (null == s ? void 0 : s.isShowing()) && (s.hide(), s.show())
                        });
                    return n.observe(e), () => n.disconnect()
                }, []), n) ? (0, s.jsxs)("div", {
                    className: "".concat(r().notation, " annotated"),
                    ref: c,
                    children: [(0, s.jsx)("div", {
                        ref: u,
                        children: "cursive" === a ? (0, s.jsx)(o.c, {
                            type: "bracket",
                            show: h,
                            getAnnotationObject: e => p.current = e,
                            brackets: d > 1080 ? "right" : "bottom",
                            padding: d > 1080 ? [4, 6] : [6, 4],
                            children: t
                        }, d > 1080 ? "right" : "bottom") : t
                    }), (0, s.jsx)("div", {
                        className: r().container,
                        "data-variant": a,
                        children: n
                    })]
                }) : (0, s.jsx)("div", {
                    className: r().container,
                    "data-variant": a,
                    children: t
                })
            }
        },
        3687: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                ArticleLink: function() {
                    return o
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(24380),
                r = n(61168);
            let o = e => {
                let {
                    href: t,
                    children: n
                } = e, o = (0, i.useRef)(null), [C, l] = (0, i.useState)(!1);
                return ((0, i.useEffect)(() => {
                    o.current && l(!!o.current.closest(".footnotes"))
                }, []), C) ? (0, s.jsxs)(a.default, {
                    ref: o,
                    href: t,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "styled-link",
                    children: [n, (0, s.jsx)(r.J, {
                        name: "externalLink"
                    })]
                }) : (0, s.jsx)(a.default, {
                    ref: o,
                    href: t,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "basic-link",
                    children: n
                })
            }
        },
        55492: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Callout: function() {
                    return l
                }
            });
            var s = n(27618),
                i = n(24380),
                a = n(62027),
                r = n.n(a),
                o = n(61168);
            let C = () => (0, s.jsx)("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 14 14",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, s.jsx)("path", {
                        d: "M10.6286 10.3714L10.6287 3.62874M10.6287 3.62874L3.88599 3.62871M10.6287 3.62874L2.5 11.5",
                        stroke: "currentColor"
                    })
                }),
                l = e => {
                    let {
                        children: t,
                        href: n,
                        warning: a,
                        success: l,
                        orange: d,
                        blue: c,
                        icon: h,
                        ...u
                    } = e, p = a ? "warning" : l ? "success" : d ? "orange" : c ? "blue" : "default", m = (0, s.jsxs)(s.Fragment, {
                        children: [u.header && (0, s.jsx)("header", {
                            children: (0, s.jsx)("h3", {
                                children: u.header
                            })
                        }), (0, s.jsxs)("div", {
                            className: r().content,
                            ...u,
                            children: [h && (0, s.jsx)("div", {
                                className: r().icon,
                                "data-callout-icon": "",
                                children: (0, s.jsx)(o.J, {
                                    name: h
                                })
                            }), (0, s.jsx)("div", {
                                children: t
                            }), n && (0, s.jsx)("div", {
                                className: r().externalLinkIcon,
                                "data-callout-arrow": "",
                                children: (0, s.jsx)(C, {})
                            })]
                        })]
                    });
                    return n ? (0, s.jsx)(i.default, {
                        href: n,
                        className: r().container,
                        "data-callout": "",
                        "data-type": p,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: m
                    }) : (0, s.jsx)("div", {
                        className: r().container,
                        "data-callout": "",
                        "data-type": p,
                        children: m
                    })
                }
        },
        66056: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                ComponentName: function() {
                    return d
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(45750),
                r = n(77918),
                o = n(21460),
                C = n.n(o);
            let l = () => (0, s.jsx)("svg", {
                    width: "12",
                    height: "12",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, s.jsx)(a.E.path, {
                        d: "M4 9.5L7.5 13L14 5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        initial: {
                            pathLength: 0
                        },
                        animate: {
                            pathLength: 1
                        },
                        transition: {
                            duration: .3,
                            ease: "easeOut"
                        }
                    })
                }),
                d = e => {
                    let {
                        children: t
                    } = e, [n, o] = (0, i.useState)(!1), d = async () => {
                        await navigator.clipboard.writeText(t), o(!0), setTimeout(() => o(!1), 1500)
                    };
                    return (0, s.jsxs)("button", {
                        className: C().container,
                        onClick: d,
                        children: [(0, s.jsx)("code", {
                            className: C().code,
                            children: t
                        }), (0, s.jsx)(r.M, {
                            children: n && (0, s.jsx)(a.E.span, {
                                className: C().icon,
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
                                children: (0, s.jsx)(l, {})
                            })
                        })]
                    })
                }
        },
        82935: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                CopyCode: function() {
                    return l
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(45750),
                r = n(35424),
                o = n.n(r);

            function C(e) {
                let {
                    code: t
                } = e, [n, r] = (0, i.useState)(!1), C = (0, i.useId)(), l = async () => {
                    await navigator.clipboard.writeText(t), r(!0), setTimeout(() => r(!1), 2e3)
                }, d = n ? {
                    rx: 7.25,
                    width: 14.5,
                    height: 14.5
                } : {
                    rx: 2,
                    width: 10.5,
                    height: 10.5
                }, c = {
                    duration: .12,
                    ease: "easeOut",
                    delay: n ? 0 : .13
                };
                return (0, s.jsx)("button", {
                    onClick: l,
                    className: o().copyButton,
                    "aria-label": n ? "Copied" : "Copy to clipboard",
                    children: (0, s.jsxs)("svg", {
                        style: {
                            overflow: "visible"
                        },
                        viewBox: "0 0 24 24",
                        xmlns: "http://www.w3.org/2000/svg",
                        fill: "none",
                        "aria-hidden": "true",
                        children: [(0, s.jsx)(a.E.rect, {
                            x: "4.75",
                            y: "8.75",
                            width: "10.5",
                            height: "10.5",
                            rx: "2",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            initial: !1,
                            animate: {
                                y: n ? -4 : 0,
                                ...d
                            },
                            transition: c
                        }), (0, s.jsx)("g", {
                            mask: "url(#".concat(C, ")"),
                            children: (0, s.jsx)(a.E.rect, {
                                x: "8.75",
                                y: "4.75",
                                width: "10.5",
                                height: "10.5",
                                rx: "2",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                initial: !1,
                                animate: {
                                    x: n ? -4 : 0,
                                    ...d
                                },
                                transition: c
                            })
                        }), (0, s.jsx)(a.E.path, {
                            d: "M9.25 12.25L11 14.25L15 10",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            initial: {
                                pathLength: 0,
                                pathOffset: 1,
                                opacity: 0
                            },
                            animate: {
                                pathLength: n ? 1 : 0,
                                pathOffset: n ? 0 : 1,
                                opacity: n ? 1 : 0
                            },
                            transition: {
                                pathLength: {
                                    duration: .1,
                                    delay: n ? .09 : 0
                                },
                                pathOffset: {
                                    duration: n ? 0 : .1
                                },
                                opacity: {
                                    duration: 0,
                                    delay: n ? 0 : .1
                                }
                            }
                        }), (0, s.jsxs)("mask", {
                            id: C,
                            maskUnits: "userSpaceOnUse",
                            children: [(0, s.jsx)("rect", {
                                width: "24",
                                height: "24",
                                fill: "#fff"
                            }), (0, s.jsx)(a.E.rect, {
                                x: "4.75",
                                y: "8.75",
                                width: "10.5",
                                height: "10.5",
                                rx: "2",
                                fill: "#000",
                                stroke: "#000",
                                strokeWidth: "1.5",
                                initial: !1,
                                animate: {
                                    y: n ? -4 : 0,
                                    ...d
                                },
                                transition: c
                            })]
                        })]
                    })
                })
            }

            function l(e) {
                let {
                    children: t,
                    code: n
                } = e;
                return (0, s.jsxs)("div", {
                    className: o().container,
                    children: [t, (0, s.jsx)(C, {
                        code: n
                    })]
                })
            }
        },
        33103: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                DefineWord: function() {
                    return d
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(96474),
                r = n.n(a),
                o = n(45750);
            let C = function() {
                let {
                    onEnd: e
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, [t, n] = (0, i.useState)(!1);
                return {
                    speak: t => {
                        window.speechSynthesis.speaking && window.speechSynthesis.cancel();
                        let s = new SpeechSynthesisUtterance(t),
                            i = window.speechSynthesis.getVoices();
                        s.voice = i[Math.floor(Math.random() * i.length)], s.lang = "en-US", s.rate = 1, s.pitch = 1, s.volume = 1, window.speechSynthesis.speak(s), n(!0), s.onend = () => {
                            n(!1), null == e || e()
                        }
                    },
                    isSpeaking: t
                }
            };
            var l = n(6660);
            let d = e => {
                let {
                    src: t,
                    word: n,
                    phonetics: a,
                    type: d,
                    description: c
                } = e, [h, u] = i.useState(0), [p, m] = i.useState(0), f = () => {
                    m(0)
                }, g = p > 10, {
                    speak: x,
                    isSpeaking: v
                } = C({
                    onEnd: f
                }), {
                    play: y,
                    isPlaying: w
                } = (0, l.U)({
                    src: null != t ? t : "",
                    playbackRate: g ? .5 + 2 * Math.random() : 1,
                    interrupt: !0,
                    onEnd: f
                }), k = v || w, j = ["M9.25 6C9.8903 6.53049 10.25 7.24989 10.25 8C10.25 8.75011 9.8903 9.46951 9.25 10", "M14.4233 4.746C15.3295 5.65248 15.8386 6.88177 15.8386 8.16353C15.8386 9.4453 15.3295 10.6746 14.4233 11.5811", "M17.8359 1.33331C19.6484 3.14627 20.6665 5.60485 20.6665 8.16838C20.6665 10.7319 19.6484 13.1905 17.8359 15.0034", "M21 -3.33163C24.2015 -0.28133 26 3.85523 26 8.16837C26 12.48147 24.2015 16.6181 21 19.6684"];
                return (0, s.jsxs)("div", {
                    className: r().container,
                    children: [(0, s.jsxs)("div", {
                        className: r().wordContainer,
                        children: [(0, s.jsx)("button", {
                            onClick: () => {
                                m(e => e + 1), u(e => e + 1), y ? y() : x(n)
                            },
                            className: r().button,
                            children: (0, s.jsxs)("svg", {
                                width: "22",
                                height: "16",
                                viewBox: "0 0 22 16",
                                fill: "none",
                                xmlns: "http://www.w3.org/2000/svg",
                                overflow: "visible",
                                children: [(0, s.jsx)(o.E.path, {
                                    d: "M10.1455 1.89908C10.1014 1.50782 9.64338 1.33259 9.34351 1.58774L5.33331 5H1.88904C1.56714 5 1.29158 5.23003 1.24184 5.54806C1.14316 6.17897 1 7.22746 1 8C1 8.77254 1.14316 9.82103 1.24184 10.4519C1.29158 10.77 1.56714 11 1.88904 11H5.33331L9.34351 14.4123C9.64338 14.6674 10.1014 14.4922 10.1455 14.1009C10.2833 12.8787 10.5 10.5509 10.5 8C10.5 5.44911 10.2833 3.12129 10.1455 1.89908Z",
                                    fill: "white",
                                    stroke: "white",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    animate: {
                                        scaleX: k ? [1.1, 1] : 1,
                                        scaleY: k ? [.9, 1] : 1
                                    },
                                    transition: {
                                        duration: .2,
                                        ease: "easeInOut"
                                    }
                                }, h), j.map((e, t) => {
                                    let n = (t + h) % j.length,
                                        i = (t + h + 1) % j.length,
                                        a = 0 === i || i === j.length - 1 ? 0 : 1;
                                    return (0, s.jsx)(o.E.path, {
                                        d: j[i],
                                        opacity: a,
                                        stroke: "white",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        animate: {
                                            d: [j[n], j[i]],
                                            opacity: a
                                        }
                                    }, t)
                                })]
                            })
                        }), (0, s.jsxs)("div", {
                            className: r().word,
                            children: [(0, s.jsx)("h4", {
                                style: g ? {
                                    transitionDuration: "50ms",
                                    transform: "translateX(".concat(400 * Math.random(), "px)\n                    translateY(").concat(50 * Math.random() - 30 * Math.random(), "px)\n                    rotate(").concat((p % 2 ? 1 : -1) * Math.random() * 50, "deg)\n                    skewX(").concat((p % 2 ? 1 : -1) * Math.random() * 50, "deg) \n                      scale(").concat(1 + .5 * Math.random(), ")\n                    ")
                                } : void 0,
                                children: n
                            }), (0, s.jsx)("p", {
                                children: a
                            })]
                        })]
                    }), (0, s.jsxs)("div", {
                        className: r().definition,
                        children: [(0, s.jsx)("p", {
                            className: r().kind,
                            children: d
                        }), (0, s.jsx)("p", {
                            children: c
                        })]
                    })]
                })
            }
        },
        63502: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Doodle: function() {
                    return u
                },
                MarginDoodle: function() {
                    return m
                },
                TitleDoodle: function() {
                    return p
                }
            });
            var s = n(27618),
                i = n(99798),
                a = n(84057),
                r = n.n(a);
            let o = function(e, t, n) {
                    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n,
                        i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                        a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2 * Math.PI,
                        r = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 26;
                    return Array.from({
                        length: r
                    }, (o, C) => {
                        let l = i + C / (r - 1) * (a - i);
                        return [e + Math.cos(l) * n, t + Math.sin(l) * s]
                    })
                },
                C = (e, t) => [
                    [e, t],
                    [e + .4, t]
                ],
                l = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1.8;
                    return [
                        [e, t - n],
                        [e, t + n]
                    ]
                };

            function d(e, t) {
                return {
                    box: e,
                    way: t.map(e => {
                        let [t] = e;
                        return t
                    }),
                    inks: t.map(e => {
                        let [, t] = e;
                        return t
                    })
                }
            }
            let c = function(e, t, n) {
                    let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .18,
                        i = [0, 1, 2, 3, 0].map(s => {
                            let i = s * Math.PI / 2 - Math.PI / 2;
                            return [e + Math.cos(i) * n, t + Math.sin(i) * n]
                        }),
                        a = [];
                    for (let n = 0; n < 4; n++) {
                        let [r, o] = i[n], [C, l] = i[n + 1], d = e + ((r + C) / 2 - e) * s, c = t + ((o + l) / 2 - t) * s;
                        for (let e = 0; e < 8; e++) {
                            let t = e / 8,
                                n = 1 - t;
                            a.push([n * n * r + 2 * n * t * d + t * t * C, n * n * o + 2 * n * t * c + t * t * l])
                        }
                    }
                    return a.push(i[4]), a
                },
                h = {
                    blob: {
                        box: [58, 54],
                        way: [o(29, 28, 22, 20), o(21, 25, 4.5, 4, Math.PI, 2 * Math.PI, 10), o(37, 25, 4.5, 4, Math.PI, 2 * Math.PI, 10), o(29, 33, 5, 4, .25, Math.PI - .25, 10), [
                                [12, 33],
                                [16, 33]
                            ],
                            [
                                [42, 33],
                                [46, 33]
                            ]
                        ]
                    },
                    cat: d([60, 50], [
                        [o(30, 30, 21, 16.5, 0, 2 * Math.PI, 30)],
                        [
                            [
                                [12.5, 22],
                                [11, 11],
                                [12.5, 6.5],
                                [16, 7],
                                [24.5, 14.5]
                            ]
                        ],
                        [
                            [
                                [47.5, 22],
                                [49, 11],
                                [47.5, 6.5],
                                [44, 7],
                                [35.5, 14.5]
                            ]
                        ],
                        [l(23, 28, 2.2)],
                        [l(37, 28, 2.2)],
                        [
                            [
                                [26, 34],
                                [28, 36.5],
                                [30, 34.5],
                                [32, 36.5],
                                [34, 34]
                            ]
                        ],
                        [
                            [
                                [1, 29],
                                [8, 30.5]
                            ]
                        ],
                        [
                            [
                                [2, 37],
                                [8.5, 35.5]
                            ]
                        ],
                        [
                            [
                                [59, 29],
                                [52, 30.5]
                            ]
                        ],
                        [
                            [
                                [58, 37],
                                [51.5, 35.5]
                            ]
                        ]
                    ]),
                    cloud: {
                        box: [78, 50],
                        way: [
                            [
                                [10, 38], ...o(21, 30, 11, 11, Math.PI, 2 * Math.PI, 12), ...o(40, 27, 14, 13, Math.PI, 2 * Math.PI, 14), ...o(58, 31, 10, 10, Math.PI, 2 * Math.PI, 12), [69, 38],
                                [10, 38]
                            ], C(32, 30), C(48, 30), o(40, 33, 5, 4, .25, Math.PI - .25, 10)
                        ]
                    },
                    ghost: {
                        box: [50, 60],
                        way: [
                            [...o(25, 26, 18, 20, Math.PI, 2 * Math.PI, 18), [43, 45], ...o(37, 45, 6, 5, 0, Math.PI, 10), ...o(25, 45, 6, 5, 0, Math.PI, 10), ...o(13, 45, 6, 5, 0, Math.PI, 10), [7, 26]], C(18, 24), C(32, 24), o(25, 31, 4, 4.5, .2, Math.PI - .2, 9)
                        ]
                    },
                    mushroom: {
                        box: [58, 56],
                        way: [
                            [...o(29, 26, 25, 20, Math.PI, 2 * Math.PI, 20), ...o(29, 26, 25, 3, 0, Math.PI, 12)], o(19, 16, 4.4, 3.8, 0, 2 * Math.PI, 18), o(33.5, 10, 2.8, 2.5, 0, 2 * Math.PI, 14), o(41, 18.5, 3.2, 2.8, 0, 2 * Math.PI, 14), [
                                [18, 29],
                                [16.5, 38],
                                [17, 45], ...o(29, 45, 12, 6, Math.PI, 0, 14), [41.5, 38],
                                [40, 29]
                            ], C(24, 37), C(34, 37), o(29, 40.5, 3.6, 3, .25, Math.PI - .25, 9)
                        ]
                    },
                    bear: {
                        box: [62, 56],
                        way: [o(15, 12, 7.5), o(45, 12, 7.5), o(30, 32, 18, 17), C(24, 29), C(36, 29), C(30, 35), o(30, 38, 5.5, 4, .25, Math.PI - .25, 10)]
                    },
                    frog: {
                        box: [64, 50],
                        way: [o(20, 12, 8.5), o(44, 12, 8.5), C(20, 13), C(44, 13), o(32, 31, 21, 15), o(32, 32, 10, 7, .25, Math.PI - .25, 12)]
                    },
                    snail: {
                        box: [76, 54],
                        way: [
                            [
                                [6, 46],
                                [14, 48],
                                [30, 48],
                                [43, 47],
                                [52, 44],
                                [58, 38],
                                [60, 31],
                                [60, 27]
                            ], o(28, 25, 18, 17.2), Array.from({
                                length: 30
                            }, (e, t) => {
                                let n = t / 29 * Math.PI * 2.7,
                                    s = 3.5 + n / (2.7 * Math.PI) * 8.5,
                                    i = n + 2.5;
                                return [28 + Math.cos(i) * s, 25 + Math.sin(i) * s * .97]
                            }), [
                                [58, 28],
                                [55, 19],
                                [56, 14]
                            ],
                            [
                                [62, 28],
                                [66, 21],
                                [69, 17]
                            ], o(56, 12.5, 1), o(70, 15.5, 1)
                        ]
                    },
                    hat: {
                        box: [66, 47],
                        way: [o(33, 8, 13, 3.4, 0, 2 * Math.PI, 22), [
                                [20, 8],
                                [21.5, 38]
                            ],
                            [
                                [46, 8],
                                [44.5, 38]
                            ],
                            [
                                [21, 30],
                                [45, 30]
                            ],
                            [
                                [21.3, 35],
                                [44.7, 35]
                            ],
                            [
                                [21.5, 38],
                                [12, 36.5],
                                [5, 34.5],
                                [4, 36.5],
                                [8, 39.5], ...o(33, 39.5, 25, 3.5, .1, Math.PI - .1, 16).reverse(), [58, 39.5],
                                [62, 36.5],
                                [61, 34.5],
                                [54, 36.5],
                                [44.5, 38]
                            ]
                        ]
                    },
                    wand: (() => {
                        let [e, t] = [
                            [10, 53],
                            [32, 31]
                        ], n = (n, s) => [e[0] + (t[0] - e[0]) * n + 2 * s, e[1] + (t[1] - e[1]) * n + 2 * s], s = Array.from({
                            length: 11
                        }, (e, t) => {
                            let n = t * Math.PI / 5 - Math.PI / 2,
                                s = t % 2 ? 5.6 : 12.5;
                            return [40 + Math.cos(n) * s, 22 + Math.sin(n) * s]
                        });
                        return d([60, 60], [
                            [
                                [n(1, -1), n(0, -1), ...o(e[0], e[1], 2.8, 2.8, -3 * Math.PI / 4, -7 * Math.PI / 4, 8), n(0, 1), n(1, 1)]
                            ],
                            [
                                [n(.72, -1), n(.72, 1)]
                            ],
                            [s],
                            [c(55, 44, 5, .14)],
                            [C(19, 12)],
                            [C(55, 6)]
                        ])
                    })(),
                    star: {
                        box: [58, 56],
                        way: [
                            [
                                [29, 5],
                                [36, 20],
                                [53, 22],
                                [40, 33],
                                [44, 50],
                                [29, 41],
                                [14, 50],
                                [18, 33],
                                [5, 22],
                                [22, 20],
                                [29, 5]
                            ], C(24, 27), C(34, 27), o(29, 31, 4, 3.2, .25, Math.PI - .25, 9)
                        ]
                    }
                };

            function u(e) {
                var t;
                let {
                    shape: n = "blob",
                    color: a = "#e03131",
                    seed: o = 9,
                    rotate: C = 0,
                    scale: l = 1,
                    pen: d = 2.6
                } = e, c = null !== (t = h[n]) && void 0 !== t ? t : h.blob, u = [c.box[0] * l, c.box[1] * l], p = c.way.map(e => e.map(e => {
                    let [t, n] = e;
                    return [t * l, n * l]
                }));
                return (0, s.jsx)("svg", {
                    className: r().doodle,
                    viewBox: "0 0 ".concat(u[0], " ").concat(u[1]),
                    style: {
                        width: u[0],
                        rotate: "".concat(C, "deg")
                    },
                    "aria-hidden": !0,
                    children: p.map((e, t) => {
                        var n, r;
                        let C = d / 2.6;
                        return (0, s.jsx)("path", {
                            d: (0, i.Xn)("pen", d, function(e) {
                                let t, {
                                        per: n = 2.2,
                                        wobble: s = 1.4,
                                        seed: i = 5
                                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                                    a = (t = i, () => (t = (1664525 * t + 1013904223) % 4294967296) / 4294967296 - .5),
                                    r = [],
                                    o = a() * s * 2,
                                    C = a() * s * 2,
                                    l = .22 * s;
                                for (let t = 0; t < e.length - 1; t++) {
                                    let [s, i] = e[t], [d, c] = e[t + 1], h = Math.max(2, Math.round(Math.hypot(d - s, c - i) / n));
                                    for (let n = 0; n < h; n++) {
                                        let u = n / h,
                                            p = (t + u) / (e.length - 1);
                                        r.push([s + (d - s) * u + a() * l + Math.sin(5.2 * p) * o, i + (c - i) * u + a() * l + Math.cos(4.1 * p) * C, .5])
                                    }
                                }
                                let d = e[e.length - 1];
                                return r.push([d[0], d[1], .5]), r
                            }(e, {
                                per: 2.2 * C,
                                wobble: 1.1 * C,
                                seed: o + 17 * t
                            })),
                            fill: null !== (r = null === (n = c.inks) || void 0 === n ? void 0 : n[t]) && void 0 !== r ? r : a
                        }, t)
                    })
                })
            }

            function p(e) {
                var t;
                let {
                    shape: n = "snail",
                    color: i = "#e8590c",
                    seed: a = 4,
                    rotate: o = -4,
                    size: C = 42
                } = e, l = (null !== (t = h[n]) && void 0 !== t ? t : h.blob).box[0];
                return (0, s.jsx)("span", {
                    className: r().title,
                    style: {
                        width: C
                    },
                    children: (0, s.jsx)(u, {
                        shape: n,
                        color: i,
                        seed: a,
                        rotate: o,
                        scale: C / l,
                        pen: 2
                    })
                })
            }

            function m(e) {
                let {
                    side: t = "left",
                    nudge: n = 0,
                    tuck: i = 0,
                    ...a
                } = e;
                return (0, s.jsx)("span", {
                    className: r().margin,
                    "data-side": t,
                    "data-tucked": i > 0 || void 0,
                    style: {
                        "--nudge": "".concat(n, "px"),
                        "--tuck": "".concat(i, "px")
                    },
                    children: (0, s.jsx)(u, { ...a
                    })
                })
            }
        },
        69397: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                DrawesomeDemo: function() {
                    return C
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(99798);
            n(60746);
            var r = n(48753),
                o = n.n(r);

            function C() {
                let e = (0, i.useRef)(null),
                    t = (0, i.useRef)(null),
                    n = function() {
                        let [e, t] = (0, i.useState)(!1);
                        return (0, i.useEffect)(() => {
                            let e = window.matchMedia("(max-width: 680px)"),
                                n = () => t(e.matches);
                            return n(), e.addEventListener("change", n), () => e.removeEventListener("change", n)
                        }, []), e
                    }(),
                    [r, C] = (0, i.useState)(!1),
                    l = async () => {
                        var e, n, s;
                        let i = t.current;
                        if (!i) return;
                        let {
                            w: a,
                            h: r
                        } = i.getSize(), o = i.toSvg().replace("<svg ", '<svg x="0" y="0" '), C = await (e = '<svg xmlns="http://www.w3.org/2000/svg" width="'.concat(3 * a, '" height="').concat(3 * r, '" viewBox="0 0 ').concat(a, " ").concat(r, '">').concat(function(e, t) {
                            let n = (n, s) => {
                                let i = [];
                                for (let s = e / 2 % n; s < e; s += n) i.push("M".concat(s.toFixed(1), " 0V").concat(t));
                                for (let s = t / 2 % n; s < t; s += n) i.push("M0 ".concat(s.toFixed(1), "H").concat(e));
                                return '<path d="'.concat(i.join(""), '" stroke="').concat(s, '" stroke-width="1" fill="none"/>')
                            };
                            return ['<rect width="'.concat(e, '" height="').concat(t, '" fill="#fdfcf8"/>'), n(28, "rgba(96,112,138,0.024)"), n(140, "rgba(96,112,138,0.05)")].join("")
                        }(a, r)).concat(o, "</svg>"), n = 3 * a, s = 3 * r, new Promise((t, i) => {
                            let a = URL.createObjectURL(new Blob([e], {
                                    type: "image/svg+xml;charset=utf-8"
                                })),
                                r = new Image;
                            r.onload = () => {
                                let e = document.createElement("canvas");
                                e.width = n, e.height = s;
                                let o = e.getContext("2d");
                                null == o || o.drawImage(r, 0, 0), URL.revokeObjectURL(a), e.toBlob(e => e ? t(e) : i(Error("no blob")))
                            }, r.onerror = () => {
                                URL.revokeObjectURL(a), i(Error("could not rasterise"))
                            }, r.src = a
                        })), l = URL.createObjectURL(C), d = document.createElement("a");
                        d.href = l, d.download = "Masterpiece.png", d.click(), setTimeout(() => URL.revokeObjectURL(l), 0)
                    },
                    [d, c] = (0, i.useState)(!1);
                return (0, i.useEffect)(() => {
                    let t = e.current;
                    if (!t) return;
                    let n = new IntersectionObserver(e => {
                        let [t] = e;
                        t.isIntersecting && (n.disconnect(), setTimeout(() => c(!0), 180))
                    }, {
                        threshold: .35
                    });
                    return n.observe(t), () => n.disconnect()
                }, []), (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsx)("div", {
                        ref: e,
                        className: o().frame,
                        children: d && (0, s.jsx)(a.hG, {
                            ref: t,
                            look: "studio",
                            ...n ? {
                                placement: "left",
                                tools: ["pencil", "pen", "marker", "highlighter", "brush"],
                                controls: {
                                    undo: !1,
                                    clear: !1,
                                    opacity: !1,
                                    custom: !1
                                },
                                swatches: ["#111111", "#ffffff", "#e03131", "#f59f00", "#2f9e44", "#1c7ed6"]
                            } : {},
                            theme: "auto",
                            onChange: e => C(e.length > 0),
                            background: "transparent",
                            className: o().canvas
                        })
                    }), (0, s.jsxs)("button", {
                        type: "button",
                        className: o().save,
                        onClick: l,
                        disabled: !r,
                        children: ["Save Masterpiece", (0, s.jsxs)("svg", {
                            viewBox: "0 0 16 16",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": !0,
                            children: [(0, s.jsx)("path", {
                                d: "M8 2.75v6.5"
                            }), (0, s.jsx)("path", {
                                d: "M5.25 6.5 8 9.25l2.75-2.75"
                            }), (0, s.jsx)("path", {
                                d: "M3.25 12.75h9.5"
                            })]
                        })]
                    })]
                })
            }
        },
        25041: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                DrawesomePens: function() {
                    return d
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(99798);
            n(60746);
            var r = n(54782),
                o = n.n(r);
            let C = ["pencil", "pen", "fineliner", "marker", "highlighter", "brush", "fountain"];

            function l() {
                let e = [];
                for (let t = 0; t <= 46; t++) {
                    let n = t / 46,
                        s = n < .5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2;
                    e.push([9 + 120 * s, 39 - 12 * n + 5 * Math.sin(n * Math.PI), .5])
                }
                return e
            }

            function d() {
                let e = (0, i.useMemo)(l, []);
                return (0, s.jsxs)("div", {
                    className: "sd ".concat(o().grid),
                    children: [C.map(t => {
                        var n;
                        let i = a.SQ[t],
                            r = null !== (n = i.defaultColor) && void 0 !== n ? n : "#1c1b19";
                        return (0, s.jsxs)("div", {
                            className: o().cell,
                            children: [(0, s.jsx)("span", {
                                className: o().disc,
                                children: (0, s.jsx)(a.xD, {
                                    id: t,
                                    color: r,
                                    size: 34,
                                    look: "studio"
                                })
                            }), (0, s.jsx)("span", {
                                className: o().name,
                                children: i.name
                            }), (0, s.jsx)("svg", {
                                className: o().sample,
                                viewBox: "0 0 ".concat(138, " ").concat(54),
                                "aria-hidden": !0,
                                children: (0, s.jsx)("path", {
                                    d: (0, a.Xn)(t, i.defaultSize, e),
                                    fill: r,
                                    fillOpacity: i.defaultOpacity,
                                    fillRule: "nonzero"
                                })
                            })]
                        }, t)
                    }), (0, s.jsxs)("div", {
                        className: o().cell,
                        children: [(0, s.jsx)("span", {
                            className: o().disc,
                            children: (0, s.jsx)(a.xD, {
                                id: "eraser",
                                color: "#1c1b19",
                                size: 34,
                                look: "studio"
                            })
                        }), (0, s.jsx)("span", {
                            className: o().name,
                            children: "Eraser"
                        }), (0, s.jsxs)("svg", {
                            className: o().sample,
                            viewBox: "0 0 ".concat(138, " ").concat(54),
                            "aria-hidden": !0,
                            children: [(0, s.jsxs)("mask", {
                                id: "sd-erase",
                                children: [(0, s.jsx)("rect", {
                                    width: 138,
                                    height: 54,
                                    fill: "#fff"
                                }), (0, s.jsx)("path", {
                                    d: (0, a.Xn)("marker", 26, [
                                        [58, 4, .5],
                                        [70, 22, .5],
                                        [82, 44, .5]
                                    ]),
                                    fill: "#000"
                                })]
                            }), (0, s.jsx)("path", {
                                d: (0, a.Xn)("marker", a.SQ.marker.defaultSize, e),
                                fill: "#1c1b19",
                                mask: "url(#sd-erase)"
                            })]
                        })]
                    })]
                })
            }
        },
        1534: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                FileDownload: function() {
                    return l
                }
            });
            var s = n(27618),
                i = n(20407),
                a = n.n(i);
            let r = () => (0, s.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    height: "18",
                    viewBox: "0 0 20 20",
                    width: "18",
                    fill: "currentColor",
                    children: [(0, s.jsx)("path", {
                        d: "M4,6.25v1.5C4,8.16,3.66,8.5,3.25,8.5h0C2.56,8.5,2,9.06,2,9.75v0.5c0,0.69,0.56,1.25,1.25,1.25h0 C3.66,11.5,4,11.84,4,12.25v1.5C4,14.99,5.01,16,6.25,16h1C7.66,16,8,15.66,8,15.25v0c0-0.41-0.34-0.75-0.75-0.75h-1 c-0.41,0-0.75-0.34-0.75-0.75v-1.5c0-1.16-0.88-2.11-2-2.24V9.99c1.12-0.12,2-1.08,2-2.24v-1.5c0-0.41,0.34-0.75,0.75-0.75h1 C7.66,5.5,8,5.16,8,4.75v0C8,4.34,7.66,4,7.25,4h-1C5.01,4,4,5.01,4,6.25z"
                    }), (0, s.jsx)("path", {
                        d: "M16.75,8.5C16.34,8.5,16,8.16,16,7.75v-1.5C16,5.01,14.99,4,13.75,4h-1C12.34,4,12,4.34,12,4.75v0 c0,0.41,0.34,0.75,0.75,0.75h1c0.41,0,0.75,0.34,0.75,0.75v1.5c0,1.16,0.88,2.11,2,2.24v0.03c-1.12,0.12-2,1.08-2,2.24v1.5 c0,0.41-0.34,0.75-0.75,0.75h-1c-0.41,0-0.75,0.34-0.75,0.75v0c0,0.41,0.34,0.75,0.75,0.75h1c1.24,0,2.25-1.01,2.25-2.25v-1.5 c0-0.41,0.34-0.75,0.75-0.75h0c0.69,0,1.25-0.56,1.25-1.25v-0.5C18,9.06,17.44,8.5,16.75,8.5L16.75,8.5z"
                    })]
                }),
                o = () => (0, s.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    height: "16",
                    viewBox: "0 0 24 24",
                    width: "16",
                    fill: "currentColor",
                    children: (0, s.jsx)("path", {
                        d: "M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"
                    })
                }),
                C = () => (0, s.jsx)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    height: "18",
                    viewBox: "0 0 20 20",
                    width: "18",
                    fill: "currentColor",
                    children: (0, s.jsx)("path", {
                        d: "M16.5,6H10L8,4H3.5C2.67,4,2,4.67,2,5.5v9C2,15.33,2.67,16,3.5,16h13c0.83,0,1.5-0.67,1.5-1.5v-7C18,6.67,17.33,6,16.5,6z M3.5,14.5v-9h3.88l2,2h4.12V9H12v1.5h1.5V12H12v1.5h1.5V12H15v-1.5h-1.5V9H15V7.5h1.5v7H3.5z"
                    })
                }),
                l = e => {
                    let {
                        href: t,
                        name: n,
                        format: i,
                        size: l,
                        variant: d = "file"
                    } = e;
                    return "bookmark" === d ? (0, s.jsxs)("a", {
                        href: t,
                        download: !0,
                        className: a().bookmark,
                        children: [(0, s.jsx)("span", {
                            className: a().bookmarkTab,
                            children: (0, s.jsx)(o, {})
                        }), (0, s.jsxs)("span", {
                            className: a().bookmarkContent,
                            children: [(0, s.jsx)("span", {
                                className: a().name,
                                children: n
                            }), (0, s.jsx)("span", {
                                className: a().divider
                            }), (0, s.jsxs)("span", {
                                className: a().meta,
                                children: [i.toUpperCase(), " \xb7 ", l]
                            })]
                        })]
                    }) : (0, s.jsxs)("a", {
                        href: t,
                        download: !0,
                        className: a().file,
                        children: [(0, s.jsx)("zip" === d ? C : r, {}), (0, s.jsx)("span", {
                            className: a().name,
                            children: n
                        }), (0, s.jsx)("span", {
                            className: a().divider
                        }), (0, s.jsxs)("span", {
                            className: a().meta,
                            children: [i.toUpperCase(), " \xb7 ", l]
                        })]
                    })
                }
        },
        77733: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Flipbook: function() {
                    return o
                }
            });
            var s = n(27618),
                i = n(81770);
            let a = new Map,
                r = e => {
                    let t = a.get(e);
                    return t || ((t = fetch(e).then(t => {
                        if (!t.ok) throw Error("".concat(e, ": ").concat(t.status));
                        return t.json()
                    })).catch(() => a.delete(e)), a.set(e, t)), t
                },
                o = e => {
                    let {
                        src: t,
                        width: n,
                        height: a,
                        alt: o,
                        rest: C = 0,
                        fps: l,
                        style: d
                    } = e, c = (0, i.useRef)(null), h = (0, i.useRef)(null);
                    return (0, i.useEffect)(() => {
                        let e = c.current,
                            n = h.current;
                        if (!e || !n) return;
                        let s = !1,
                            i = null,
                            a = [],
                            o = [],
                            d = !1,
                            u = 0,
                            p = 0,
                            m = 0,
                            f = window.matchMedia("(prefers-reduced-motion: reduce)"),
                            g = e => {
                                if (i)
                                    for (let t = 0; t < a.length; t++) {
                                        let n = i.order[t][e];
                                        n !== o[t] && (a[t].setAttribute("d", i.drawings[n]), o[t] = n)
                                    }
                            },
                            x = e => {
                                u = 0, i && (p += Math.min(100, e - m) / 1e3, m = e, g(Math.floor(p * (null != l ? l : i.fps)) % i.frames), u = requestAnimationFrame(x))
                            },
                            v = () => {
                                let e = i && d && !document.hidden && !f.matches;
                                e && !u ? (m = performance.now(), u = requestAnimationFrame(x)) : !e && u && (cancelAnimationFrame(u), u = 0), i && f.matches && g(Math.min(C, i.frames - 1))
                            },
                            y = e => {
                                if (s) return;
                                i = e, n.setAttribute("viewBox", e.viewBox), n.setAttribute("fill", e.ink);
                                let t = e => {
                                    let t = document.createElementNS("http://www.w3.org/2000/svg", "path");
                                    return e && t.setAttribute("d", e), n.appendChild(t)
                                };
                                n.replaceChildren(), t(e.still), a = e.order.map(() => t()), o = e.order.map(() => -1), g(f.matches ? Math.min(C, e.frames - 1) : 0), v()
                            },
                            w = new IntersectionObserver(e => {
                                let [n] = e;
                                n.isIntersecting && (w.disconnect(), r(t).then(y, () => {}))
                            }, {
                                rootMargin: "1200px 0px"
                            }),
                            k = new IntersectionObserver(e => {
                                let [t] = e;
                                d = t.isIntersecting, v()
                            });
                        return w.observe(e), k.observe(e), document.addEventListener("visibilitychange", v), f.addEventListener("change", v), () => {
                            s = !0, w.disconnect(), k.disconnect(), document.removeEventListener("visibilitychange", v), f.removeEventListener("change", v), u && cancelAnimationFrame(u), n.replaceChildren()
                        }
                    }, [t, C, l]), (0, s.jsx)("figure", {
                        ref: c,
                        style: {
                            width: "100%",
                            ...d
                        },
                        children: (0, s.jsx)("svg", {
                            ref: h,
                            "data-flipbook": "",
                            role: "img",
                            "aria-label": o,
                            viewBox: "0 0 ".concat(n, " ").concat(a),
                            style: {
                                display: "block",
                                width: "100%",
                                height: "auto",
                                aspectRatio: "".concat(n, " / ").concat(a)
                            }
                        })
                    })
                }
        },
        76221: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                FooterBunny: function() {
                    return l
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(27085),
                r = n(45750);
            let o = {
                    x: [6.477, 7.277, 7.277, 5.477, 6.477, 5.977, 6.477],
                    y: [18.666, 18.666, 18.666, 18.066, 18.666, 19.166, 18.666],
                    scaleY: [1, 1, .1, 1, 1, 1, .1, 1, 1, 1],
                    transition: {
                        x: {
                            duration: 5,
                            times: [0, .1, .2, .4, .55, .75, 1],
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        y: {
                            duration: 5,
                            times: [0, .1, .2, .4, .55, .75, 1],
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        scaleY: {
                            duration: 5,
                            times: [0, .19, .21, .23, .5, .52, .54, .56, .9, 1],
                            repeat: 1 / 0
                        }
                    }
                },
                C = {
                    x: [18.078, 18.878, 18.878, 16.578, 18.078, 17.078, 18.078],
                    y: [18.666, 18.666, 18.666, 18.066, 18.666, 19.166, 18.666],
                    scaleY: [1, 1, .1, 1, 1, 1, .1, 1, 1, 1],
                    transition: {
                        x: {
                            duration: 5,
                            times: [0, .1, .2, .4, .55, .75, 1],
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        y: {
                            duration: 5,
                            times: [0, .1, .2, .4, .55, .75, 1],
                            repeat: 1 / 0,
                            ease: "easeInOut"
                        },
                        scaleY: {
                            duration: 5,
                            times: [0, .19, .21, .23, .5, .52, .54, .56, .9, 1],
                            repeat: 1 / 0
                        }
                    }
                },
                l = e => {
                    let {
                        size: t = 24,
                        sleeping: n = !1,
                        color: l = "rgba(0, 0, 0, 0.4)",
                        zCompact: d = !1
                    } = e, c = (0, a.E)(), h = (0, a.E)();
                    return (0, i.useEffect)(() => {
                        n || (c.start(o), h.start(C))
                    }, [n, c, h]), (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 40 40",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        style: {
                            overflow: "visible"
                        },
                        children: [(0, s.jsx)("style", {
                            children: "\n        .footer-ear-left-".concat(n ? "sleep" : "awake", ", .footer-ear-right-").concat(n ? "sleep" : "awake", " {\n          transform-origin: bottom center;\n          transform-box: fill-box;\n        }\n        ").concat(n ? "\n          @keyframes sleepingLeftEar {\n            0%, 100% { transform: rotate(0deg); }\n            50% { transform: rotate(3deg); }\n          }\n          @keyframes sleepingRightEar {\n            0%, 100% { transform: rotate(0deg); }\n            50% { transform: rotate(-3deg); }\n          }\n          .footer-ear-left-sleep { animation: sleepingLeftEar 4s ease-in-out infinite; }\n          .footer-ear-right-sleep { animation: sleepingRightEar 4s ease-in-out infinite; }\n        " : "\n          @keyframes awakeLeftEarTwitch {\n            0%, 9% { transform: rotate(0deg); }\n            12% { transform: rotate(-8deg); }\n            16%, 34% { transform: rotate(0deg); }\n            38% { transform: rotate(-12deg); }\n            42% { transform: rotate(-6deg); }\n            48%, 58% { transform: rotate(0deg); }\n            62% { transform: rotate(-30deg); }\n            70% { transform: rotate(-28deg); }\n            78% { transform: rotate(0deg); }\n            100% { transform: rotate(0deg); }\n          }\n          @keyframes awakeRightEarTwitch {\n            0%, 9% { transform: rotate(0deg); }\n            12% { transform: rotate(6deg); }\n            16%, 34% { transform: rotate(0deg); }\n            38% { transform: rotate(10deg); }\n            42% { transform: rotate(4deg); }\n            48%, 58% { transform: rotate(0deg); }\n            62% { transform: rotate(-30deg); }\n            70% { transform: rotate(-28deg); }\n            78% { transform: rotate(0deg); }\n            100% { transform: rotate(0deg); }\n          }\n          .footer-ear-left-awake { animation: awakeLeftEarTwitch 12s ease-in-out infinite; }\n          .footer-ear-right-awake { animation: awakeRightEarTwitch 12s ease-in-out infinite; }\n        ", "\n        @keyframes zFloat1 {\n          0% { transform: translate(0, 0) scale(0.7); opacity: 0; }\n          10% { opacity: 1; }\n          80% { opacity: 1; }\n          100% { transform: translate(").concat(d ? "2px, -2px" : "4px, -14px", ") scale(1); opacity: 0; }\n        }\n        @keyframes zFloat2 {\n          0% { transform: translate(0, 0) scale(0.6); opacity: 0; }\n          10% { opacity: 1; }\n          80% { opacity: 1; }\n          100% { transform: translate(").concat(d ? "3px, -3px" : "6px, -16px", ") scale(0.9); opacity: 0; }\n        }\n        @keyframes zFloat3 {\n          0% { transform: translate(0, 0) scale(0.5); opacity: 0; }\n          10% { opacity: 1; }\n          80% { opacity: 1; }\n          100% { transform: translate(").concat(d ? "4px, -4px" : "8px, -18px", ") scale(0.8); opacity: 0; }\n        }\n      ")
                        }), (0, s.jsxs)("g", {
                            transform: "translate(6, 8)",
                            children: [(0, s.jsx)("g", {
                                transform: n ? "rotate(-15, 7, 10) translate(0, 1)" : void 0,
                                children: (0, s.jsx)("path", {
                                    className: "footer-ear-left-".concat(n ? "sleep" : "awake"),
                                    d: "M3.738 10.2164L7.224 2.007H9.167L5.676 10.2164H3.738ZM10.791 6.42705C10.791 5.90346 10.726 5.42764 10.596 4.99959C10.47 4.57155 10.292 4.16643 10.063 3.78425C9.833 3.39825 9.56 3.01797 9.243 2.64343C8.926 2.26507 8.767 2.07589 8.767 2.07589L10.24 0.957996C10.24 0.957996 10.433 1.17203 10.819 1.60007C11.209 2.0243 11.559 2.49056 11.869 2.99886C12.178 3.50717 12.413 4.04222 12.574 4.60403C12.734 5.16584 12.814 5.77352 12.814 6.42705C12.814 7.10734 12.73 7.7303 12.562 8.29593C12.394 8.85774 12.153 9.3966 11.84 9.9126C11.526 10.4247 11.181 10.8833 10.802 11.2884C10.428 11.6974 10.24 11.9018 10.24 11.9018L8.767 10.7839C8.767 10.7839 8.924 10.5948 9.237 10.2164C9.554 9.8419 9.83 9.4597 10.063 9.06985C10.3 8.6762 10.479 8.26726 10.602 7.84304C10.728 7.41499 10.791 6.943 10.791 6.42705Z",
                                    fill: l
                                })
                            }), (0, s.jsx)("g", {
                                transform: n ? "rotate(15, 19, 10) translate(0, 1)" : void 0,
                                children: (0, s.jsx)("path", {
                                    className: "footer-ear-right-".concat(n ? "sleep" : "awake"),
                                    d: "M15.003 10.2164L18.489 2.007H20.432L16.941 10.2164H15.003ZM22.056 6.42705C22.056 5.90346 21.991 5.42764 21.861 4.99959C21.735 4.57155 21.557 4.16643 21.328 3.78425C21.098 3.39825 20.825 3.01797 20.508 2.64343C20.191 2.26507 20.032 2.07589 20.032 2.07589L21.505 0.957996C21.505 0.957996 21.698 1.17203 22.084 1.60007C22.474 2.0243 22.824 2.49056 23.133 2.99886C23.443 3.50717 23.678 4.04222 23.839 4.60403C23.999 5.16584 24.079 5.77352 24.079 6.42705C24.079 7.10734 23.995 7.7303 23.827 8.29593C23.659 8.85774 23.418 9.3966 23.105 9.9126C22.791 10.4247 22.445 10.8833 22.067 11.2884C21.693 11.6974 21.505 11.9018 21.505 11.9018L20.032 10.7839C20.032 10.7839 20.189 10.5948 20.502 10.2164C20.819 9.8419 21.094 9.4597 21.328 9.06985C21.565 8.6762 21.744 8.26726 21.866 7.84304C21.993 7.41499 22.056 6.943 22.056 6.42705Z",
                                    fill: l
                                })
                            }), (0, s.jsx)("path", {
                                d: "M2.03 20.4328C2.03 20.9564 2.093 21.4322 2.219 21.8602C2.345 22.2883 2.523 22.6953 2.752 23.0813C2.981 23.4635 3.254 23.8419 3.572 24.2164C3.889 24.5948 4.047 24.7839 4.047 24.7839L2.574 25.9018C2.574 25.9018 2.379 25.6878 1.989 25.2598C1.603 24.8355 1.256 24.3693 0.946 23.861C0.636 23.3527 0.401 22.8176 0.241 22.2558C0.08 21.694 0 21.0863 0 20.4328C0 19.7525 0.084 19.1314 0.252 18.5696C0.421 18.004 0.661 17.4651 0.975 16.953C1.288 16.4371 1.632 15.9765 2.007 15.5714C2.385 15.1625 2.574 14.958 2.574 14.958L4.047 16.0759C4.047 16.0759 3.889 16.2651 3.572 16.6434C3.258 17.018 2.983 17.4021 2.746 17.7957C2.513 18.1855 2.335 18.5945 2.213 19.0225C2.091 19.4467 2.03 19.9168 2.03 20.4328ZM23.687 20.4271C23.687 19.9035 23.622 19.4276 23.492 18.9996C23.366 18.5715 23.188 18.1664 22.959 17.7843C22.729 17.3982 22.456 17.018 22.139 16.6434C21.822 16.2651 21.663 16.0759 21.663 16.0759L23.136 14.958C23.136 14.958 23.329 15.172 23.715 15.6001C24.105 16.0243 24.455 16.4906 24.765 16.9989C25.074 17.5072 25.309 18.0422 25.47 18.604C25.63 19.1658 25.71 19.7735 25.71 20.4271C25.71 21.1073 25.626 21.7303 25.458 22.2959C25.29 22.8577 25.049 23.3966 24.736 23.9126C24.422 24.4247 24.077 24.8833 23.698 25.2884C23.324 25.6974 23.136 25.9018 23.136 25.9018L21.663 24.7839C21.663 24.7839 21.82 24.5948 22.133 24.2164C22.45 23.8419 22.726 23.4597 22.959 23.0698C23.196 22.6762 23.375 22.2673 23.498 21.843C23.624 21.415 23.687 20.943 23.687 20.4271Z",
                                fill: l
                            }), n ? (0, s.jsxs)(s.Fragment, {
                                children: [(0, s.jsx)("rect", {
                                    fill: l,
                                    x: 5.777,
                                    y: 19.766,
                                    width: 5,
                                    height: 1.4,
                                    rx: .7,
                                    ry: .7
                                }), (0, s.jsx)("rect", {
                                    fill: l,
                                    x: 17.378,
                                    y: 19.766,
                                    width: 5,
                                    height: 1.4,
                                    rx: .7,
                                    ry: .7
                                })]
                            }) : (0, s.jsxs)(s.Fragment, {
                                children: [(0, s.jsx)(r.E.rect, {
                                    fill: l,
                                    initial: {
                                        x: 6.477,
                                        y: 18.666,
                                        width: 3.6,
                                        height: 3.6,
                                        rx: 1.8,
                                        ry: 1.8,
                                        scaleY: 1
                                    },
                                    animate: c,
                                    style: {
                                        transformOrigin: "center",
                                        transformBox: "fill-box"
                                    }
                                }), (0, s.jsx)(r.E.rect, {
                                    fill: l,
                                    initial: {
                                        x: 18.078,
                                        y: 18.666,
                                        width: 3.6,
                                        height: 3.6,
                                        rx: 1.8,
                                        ry: 1.8,
                                        scaleY: 1
                                    },
                                    animate: h,
                                    style: {
                                        transformOrigin: "center",
                                        transformBox: "fill-box"
                                    }
                                })]
                            })]
                        }), n && (0, s.jsxs)("g", {
                            stroke: l,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            fill: "none",
                            children: [(0, s.jsx)("g", {
                                style: {
                                    animation: "zFloat1 3s ease-out infinite",
                                    animationFillMode: "both"
                                },
                                strokeWidth: "1.5",
                                children: (0, s.jsx)("path", {
                                    d: "M32 5 L36 5 L32 9 L36 9"
                                })
                            }), (0, s.jsx)("g", {
                                style: {
                                    animation: "zFloat2 3s ease-out infinite 1s",
                                    animationFillMode: "both"
                                },
                                strokeWidth: "1.3",
                                children: (0, s.jsx)("path", {
                                    d: "M34 3 L37 3 L34 6 L37 6"
                                })
                            }), (0, s.jsx)("g", {
                                style: {
                                    animation: "zFloat3 3s ease-out infinite 2s",
                                    animationFillMode: "both"
                                },
                                strokeWidth: "1.1",
                                children: (0, s.jsx)("path", {
                                    d: "M36 1 L38.5 1 L36 3.5 L38.5 3.5"
                                })
                            })]
                        })]
                    })
                }
        },
        50524: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                HandWritten: function() {
                    return c
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(94970),
                r = n.n(a),
                o = n(30959),
                C = n(60358),
                l = n(73255);
            let d = ["rgb(255,0,170)", "rgb(0,255,170)", "rgb(255,170,0)", "rgb(0,170,255)", "rgb(170,0,255)", "rgb(170,255,0)"],
                c = e => {
                    var t;
                    let {
                        children: n,
                        color: a,
                        animate: c = !0,
                        inline: h = !1,
                        ...u
                    } = e, {
                        width: p
                    } = (0, C.i)(), m = (0, i.useRef)(null), f = (0, l.Y)(m, {
                        once: !0
                    }), g = n.length % d.length;
                    return a = a || d[g], (0, s.jsx)("span", {
                        className: "".concat(r().notation).concat(h ? " ".concat(r().inline) : ""),
                        ref: m,
                        children: (0, s.jsx)(o.c, { ...u,
                            animationDelay: 0,
                            animationDuration: c ? null !== (t = u.animationDuration) && void 0 !== t ? t : 2e3 : 0,
                            show: !c || f,
                            color: a,
                            multiline: !0,
                            strokeWidth: 1.5,
                            brackets: p > 1080 ? "right" : "bottom",
                            padding: p > 1080 ? [4, 6] : [6, 4],
                            children: n
                        })
                    })
                }
        },
        15638: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Highlight: function() {
                    return h
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(54625),
                r = n.n(a),
                o = n(45750),
                C = n(73255);
            let l = [{
                    start: "#3d67ff",
                    end: "#fd269a"
                }, {
                    start: "#ffc93d",
                    end: "#fd268d"
                }, {
                    start: "#37e472",
                    end: "#cd14eb"
                }, {
                    start: "#f727d6",
                    end: "#fd9a26"
                }, {
                    start: "#3d67ff",
                    end: "#fd269a"
                }],
                d = (e, t) => e.map(e => {
                    let {
                        start: n,
                        end: s
                    } = e, i = (parseInt(s.slice(1, 3), 16) - parseInt(n.slice(1, 3), 16)) / t, a = (parseInt(s.slice(3, 5), 16) - parseInt(n.slice(3, 5), 16)) / t, r = (parseInt(s.slice(5, 7), 16) - parseInt(n.slice(5, 7), 16)) / t;
                    return Array.from({
                        length: t
                    }, (e, t) => {
                        let s = Math.floor(parseInt(n.slice(1, 3), 16) + i * t),
                            o = Math.floor(parseInt(n.slice(3, 5), 16) + a * t),
                            C = Math.floor(parseInt(n.slice(5, 7), 16) + r * t);
                        return "rgb(".concat(s, ", ").concat(o, ", ").concat(C, ")")
                    })
                }).flat(),
                c = e => {
                    let {
                        children: t,
                        colors: n,
                        animate: a,
                        delay: r
                    } = e;
                    return "string" == typeof t ? (0, s.jsx)("span", {
                        "aria-label": t,
                        children: t.split("").map((e, i) => {
                            let r = d([n], t.length),
                                C = r.concat(r).concat(r.reverse());
                            return (0, s.jsx)(o.E.span, {
                                style: {
                                    "--color": C[i]
                                },
                                children: (0, s.jsx)(o.E.span, {
                                    initial: {
                                        scale: 1,
                                        opacity: 1
                                    },
                                    animate: a ? {
                                        y: [0, -2, 0],
                                        scale: [1, 1.2, 1],
                                        opacity: [1, .4, 1]
                                    } : {
                                        scale: 1,
                                        opacity: 1
                                    },
                                    transition: {
                                        delay: .1 + .02 * i,
                                        repeat: 1 / 0,
                                        duration: .6,
                                        repeatDelay: 30
                                    },
                                    children: (0, s.jsx)(o.E.span, {
                                        children: " " === e ? (0, s.jsx)(s.Fragment, {
                                            children: "\xa0"
                                        }) : e
                                    })
                                })
                            }, i)
                        })
                    }) : i.Children.map(t, (e, t) => (0, s.jsx)("span", {
                        children: e
                    }, t))
                },
                h = e => {
                    let {
                        children: t,
                        animated: n
                    } = e, a = (0, i.useRef)(null), o = (0, C.Y)(a, {
                        once: !0
                    }), d = t.split("").reduce((e, t) => " " === t ? e : e + t.charCodeAt(0), 0);
                    return (0, s.jsx)("span", {
                        className: r().highlight,
                        ref: a,
                        children: (0, s.jsx)(c, {
                            animate: !!n && o,
                            colors: l[d % l.length],
                            delay: 0,
                            children: t
                        })
                    })
                }
        },
        61168: function(e, t, n) {
            "use strict";
            n.d(t, {
                J: function() {
                    return C
                }
            });
            var s = n(27618),
                i = n(9010),
                a = n(66930),
                r = n.n(a);
            let o = {
                    clock: i.jo,
                    info: i.aU,
                    plus: i.SC,
                    minus: i.Ur,
                    warning: i.FC,
                    success: i.R$,
                    remove: i.HF,
                    times: i.AI,
                    chevronLeft: i.ed,
                    externalLink: i.Tq,
                    code: i.se
                },
                C = e => {
                    let {
                        name: t,
                        align: n,
                        color: i
                    } = e, a = o[t];
                    return (0, s.jsx)("span", {
                        className: r().container,
                        style: {
                            verticalAlign: n,
                            color: i
                        },
                        children: (0, s.jsx)(a, {})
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
                    return C
                },
                HF: function() {
                    return d
                },
                R$: function() {
                    return l
                },
                SC: function() {
                    return r
                },
                Tq: function() {
                    return u
                },
                Ur: function() {
                    return o
                },
                aU: function() {
                    return a
                },
                ed: function() {
                    return h
                },
                jo: function() {
                    return i
                },
                se: function() {
                    return p
                }
            });
            var s = n(27618);
            let i = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M9 6V9L10.5 10.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                a = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M9 8.5V9.5V12",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M9 6V7.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                r = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M9 6.5V9.5V11.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M11.5 9L8.5 9L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                o = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M11.5 9L8.5 9L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                C = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 9.5V10V12.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M9 7V8.5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M8.13396 4C8.51886 3.33333 9.48111 3.33333 9.86601 4L15.0622 13C15.4471 13.6667 14.9659 14.5 14.1961 14.5H3.80383C3.03403 14.5 2.5529 13.6667 2.9378 13L8.13396 4Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                l = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M11.5 7L8.5 10.5L6.5 9",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                d = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 14.4375C12.003 14.4375 14.4375 12.003 14.4375 9C14.4375 5.99695 12.003 3.5625 9 3.5625C5.99695 3.5625 3.5625 5.99695 3.5625 9C3.5625 12.003 5.99695 14.4375 9 14.4375Z",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M11 7L7 11",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M11 11L7 7",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                c = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 18 18",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M13 5L5 13",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    }), (0, s.jsx)("path", {
                        d: "M13 13L5 5",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })]
                }),
                h = () => (0, s.jsx)("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, s.jsx)("path", {
                        fillRule: "evenodd",
                        clipRule: "evenodd",
                        d: "M9.44194 3.55806C9.68602 3.80214 9.68602 4.19786 9.44194 4.44194L5.88388 8L9.44194 11.5581C9.68602 11.8021 9.68602 12.1979 9.44194 12.4419C9.19786 12.686 8.80214 12.686 8.55806 12.4419L4.55806 8.44194C4.31398 8.19786 4.31398 7.80214 4.55806 7.55806L8.55806 3.55806C8.80214 3.31398 9.19786 3.31398 9.44194 3.55806Z",
                        fill: "currentColor"
                    })
                }),
                u = () => (0, s.jsxs)("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 16 16",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M8 5H5C3.89543 5 3 5.89543 3 7V12C3 13.1046 3.89543 14 5 14H10C11.1046 14 12 13.1046 12 12V8.5",
                        stroke: "currentColor",
                        strokeWidth: "1.25",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, s.jsx)("path", {
                        d: "M7.5 9.5L14 3M14 3V7M14 3H10",
                        stroke: "currentColor",
                        strokeWidth: "1.25",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                p = () => (0, s.jsxs)("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, s.jsx)("path", {
                        d: "M9 8.5L5.5 12L9 15.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, s.jsx)("path", {
                        d: "M15 8.5L18.5 12L15 15.5",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                })
        },
        98915: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Image: function() {
                    return C
                }
            });
            var s = n(27618),
                i = n(13914),
                a = n.n(i),
                r = n(81770),
                o = n(13254);
            let C = e => {
                let {
                    src: t,
                    alt: n,
                    title: i,
                    width: C = "auto",
                    height: l = "auto",
                    radius: d,
                    fadeOnMount: c,
                    expandedSrc: h
                } = e, u = (0, r.useRef)(null), [p, m] = (0, r.useState)(!1), f = (0, r.useCallback)(e => {
                    h && m(e)
                }, [h]);
                (0, r.useEffect)(() => {
                    if (!u.current || !t) return;
                    let e = new Image;
                    e.src = t, e.complete || (u.current.style.opacity = "0"), e.onload = () => {
                        var e;
                        u.current && (u.current.style.opacity = "1", null === (e = u.current.parentElement) || void 0 === e || e.classList.add(a().loaded))
                    }
                }, [t]);
                let g = (0, s.jsx)("img", {
                    ref: u,
                    src: t,
                    alt: n,
                    width: C,
                    height: l,
                    style: c ? {
                        opacity: 0
                    } : void 0
                });
                return (0, s.jsxs)("figure", {
                    className: a().figure,
                    children: [(0, s.jsx)("div", {
                        className: a().image,
                        style: {
                            borderRadius: d
                        },
                        children: h ? (0, s.jsx)(o.C, {
                            isZoomed: p,
                            onZoomChange: f,
                            zoomMargin: 24,
                            children: (0, s.jsx)("div", {
                                className: a().image,
                                children: g
                            })
                        }) : g
                    }), i && (0, s.jsx)("figcaption", {
                        children: i
                    })]
                })
            }
        },
        10290: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                PhoneRecording: function() {
                    return c
                }
            });
            var s = n(27618),
                i = n(89716),
                a = n.n(i),
                r = n(81770),
                o = n(73255),
                C = n(83540),
                l = n(80786);
            let d = e => {
                    let {
                        src: t,
                        videoSrc: n,
                        syncId: i,
                        sequential: d,
                        playing: c = !0,
                        showUI: h = !0,
                        size: u = "sm",
                        speed: p = 1,
                        onEnded: m
                    } = e, f = (0, r.useRef)(null), g = (0, r.useRef)(null), x = (0, o.Y)(f), v = {
                        sm: {
                            width: 182,
                            height: 360
                        },
                        md: {
                            width: 227.5,
                            height: 450
                        },
                        lg: {
                            width: 318.5,
                            height: 630
                        }
                    }, y = (0, l.O)(), w = i === n;
                    return (0, s.jsx)("div", {
                        className: a().phoneContainer,
                        ref: f,
                        "data-sync-id": i,
                        children: (0, s.jsxs)("div", {
                            className: a().phone,
                            children: [(0, s.jsx)("img", {
                                src: h ? "/assets/phone.png" : "/assets/phone-no-island.png",
                                alt: "Phone",
                                width: v[u].width,
                                height: v[u].height
                            }), (0, s.jsx)("div", {
                                className: a().phoneContent,
                                ref: g,
                                style: {
                                    background: "url(".concat(t.replaceAll(" ", "%20"), ") no-repeat center"),
                                    backgroundSize: "auto 100%"
                                },
                                children: (0, s.jsx)("div", {
                                    className: a().player,
                                    children: y && x && (0, s.jsx)(C.J, {
                                        playbackRate: p,
                                        playsinline: !0,
                                        url: n,
                                        playing: c,
                                        loop: !i,
                                        muted: !0,
                                        width: "100%",
                                        height: "100%",
                                        onEnded: () => {
                                            null == m || m(), i && w && !d && document.querySelectorAll('[data-sync-id="'.concat(i, '"]')).forEach(e => {
                                                let t = e.querySelector("video");
                                                t && setTimeout(() => {
                                                    t.currentTime = 0, t.play()
                                                }, 1e3)
                                            })
                                        },
                                        onReady: () => {
                                            g.current && g.current.setAttribute("data-ready", "true")
                                        }
                                    })
                                })
                            })]
                        })
                    })
                },
                c = e => {
                    let { ...t
                    } = e, [n, i] = (0, r.useState)(1), [o, C] = (0, r.useState)(0), l = () => {
                        C(e => (e + 1) % t.src.length)
                    }, c = t.alt, h = "string" == typeof t.src && "string" == typeof t.poster && {
                        src: t.src,
                        poster: t.poster
                    };
                    return (0, s.jsxs)("div", {
                        className: a().container,
                        children: [(0, s.jsxs)("div", {
                            className: a().content,
                            style: {
                                justifyContent: "string" == typeof t.src ? "center" : "space-between"
                            },
                            children: [(0, s.jsx)("div", {
                                className: a().controls,
                                children: (0, s.jsxs)("button", {
                                    style: {
                                        width: 1 === n ? "1.75rem" : "2.5rem"
                                    },
                                    onClick: () => i(1 === n ? .5 : 1),
                                    children: [(0, s.jsx)("span", {
                                        "data-active": 1 === n,
                                        children: "1x"
                                    }), (0, s.jsx)("span", {
                                        "data-active": .5 === n,
                                        children: "0.5x"
                                    })]
                                })
                            }), h ? (0, s.jsx)("div", {
                                style: (null == t ? void 0 : t.zoom) ? {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginBottom: (null == t ? void 0 : t.zoom) === "honk-chat" ? "-69%" : (null == t ? void 0 : t.zoom) === "top" ? "-85%" : (null == t ? void 0 : t.zoom) === "center" ? "-40%" : void 0,
                                    marginTop: (null == t ? void 0 : t.zoom) === "bottom" ? "-55%" : (null == t ? void 0 : t.zoom) === "center" ? "-40%" : void 0
                                } : void 0,
                                children: (0, s.jsx)(d, {
                                    size: (null == t ? void 0 : t.zoom) ? "lg" : "md",
                                    showUI: !0,
                                    playing: !0,
                                    videoSrc: h.src,
                                    src: h.poster,
                                    speed: n
                                })
                            }) : t.src.map((e, i) => (0, s.jsx)(d, {
                                syncId: t.src[0],
                                showUI: !0,
                                playing: !t.sequential || o === i,
                                sequential: t.sequential,
                                videoSrc: e,
                                src: t.poster[i],
                                speed: n,
                                onEnded: () => {
                                    t.sequential && l()
                                }
                            }, i))]
                        }), (0, s.jsx)("figcaption", {
                            "data-frame-note": "",
                            style: {
                                padding: "1rem 2rem 2rem",
                                color: "rgba(0, 0, 0, 0.40)",
                                fontSize: "0.75rem",
                                fontWeight: 460,
                                lineHeight: 1.2,
                                letterSpacing: "0.00063rem",
                                textAlign: "center"
                            },
                            children: c
                        })]
                    })
                }
        },
        63811: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                PlaySound: function() {
                    return C
                }
            });
            var s = n(27618);
            n(81770);
            var i = n(74351),
                a = n.n(i),
                r = n(45750),
                o = n(6660);
            let C = e => {
                let {
                    children: t,
                    src: n
                } = e, {
                    play: i
                } = (0, o.U)({
                    src: n
                });
                return (0, s.jsx)("span", {
                    className: a().container,
                    children: (0, s.jsx)(r.E.span, {
                        className: a().inner,
                        onMouseOver: () => {
                            i()
                        },
                        whileHover: {
                            rotate: [0, 2, -2, 1, -1, 0],
                            scale: [1.05, 1]
                        },
                        initial: {
                            scale: 1,
                            rotate: 0
                        },
                        transition: {
                            duration: .2
                        },
                        children: t
                    })
                })
            }
        },
        83540: function(e, t, n) {
            "use strict";
            n.d(t, {
                J: function() {
                    return o
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(10210),
                r = n.n(a);
            let o = i.forwardRef((e, t) => (0, s.jsx)(r(), { ...e,
                ref: t
            }));
            o.displayName = "Player"
        },
        6427: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                PrecisionLossDiagram: function() {
                    return u
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(73255),
                r = n(77918),
                o = n(45750),
                C = n(30959),
                l = n(37177),
                d = n.n(l);
            let c = [{
                    label: "Direct observation",
                    text: null,
                    precision: 100
                }, {
                    label: "Gut reaction",
                    text: "Timing is off...",
                    precision: 70
                }, {
                    label: "Rough description",
                    text: "The animation is too fast",
                    precision: 40
                }, {
                    label: "Generic instruction",
                    text: "Make the button slower",
                    precision: 15
                }],
                h = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                u = e => {
                    let {
                        caption: t
                    } = e, [n, l] = (0, i.useState)(0), [h, u] = (0, i.useState)(!1), p = (0, i.useRef)(null);
                    (0, a.Y)(p, {
                        once: !0
                    }), (0, i.useEffect)(() => {
                        n >= 2 && !h && u(!0)
                    }, [n, h]), (0, i.useEffect)(() => {
                        let e = setTimeout(() => {
                            l(e => (e + 1) % c.length)
                        }, [3500, 3500, 3500, 4e3][n]);
                        return () => clearTimeout(e)
                    }, [n]);
                    let m = c[n];
                    return (0, s.jsxs)("div", {
                        className: d().wrapper,
                        ref: p,
                        children: [(0, s.jsxs)("div", {
                            className: d().container,
                            children: [(0, s.jsx)("div", {
                                className: d().leftPanel,
                                children: (0, s.jsx)(g, {})
                            }), (0, s.jsxs)("div", {
                                className: d().rightPanel,
                                children: [(0, s.jsxs)("div", {
                                    className: d().topRow,
                                    children: [(0, s.jsx)(f, {
                                        value: m.precision
                                    }), (0, s.jsx)("span", {
                                        className: d().precisionLabel,
                                        children: (0, s.jsx)(C.c, {
                                            type: "underline",
                                            show: h,
                                            color: "#FF3F3F",
                                            strokeWidth: 1.5,
                                            animationDelay: 0,
                                            animationDuration: 600,
                                            children: "Feedback Precision"
                                        })
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: d().feedbackSection,
                                    children: (0, s.jsx)(r.M, {
                                        mode: "wait",
                                        children: (0, s.jsxs)(o.E.div, {
                                            initial: {
                                                opacity: 0,
                                                y: 4
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            exit: {
                                                opacity: 0,
                                                y: -4
                                            },
                                            transition: {
                                                duration: .25,
                                                ease: "easeOut"
                                            },
                                            className: d().feedbackContent,
                                            children: [(0, s.jsx)("div", {
                                                className: m.text ? d().feedbackText : d().feedbackPlaceholder,
                                                children: m.text ? '"'.concat(m.text, '"') : "(initial impression)"
                                            }), (0, s.jsx)("div", {
                                                className: d().stageLabel,
                                                children: m.label
                                            })]
                                        }, n)
                                    })
                                }), (0, s.jsx)("div", {
                                    className: d().stepIndicator,
                                    children: c.map((e, t) => (0, s.jsx)(o.E.div, {
                                        className: d().stepDash,
                                        animate: {
                                            opacity: t === n ? 1 : .2
                                        },
                                        transition: {
                                            duration: .3
                                        }
                                    }, t))
                                })]
                            })]
                        }), t && (0, s.jsx)("p", {
                            "data-frame-note": "",
                            style: {
                                padding: "0.75rem 0 0",
                                textAlign: "center",
                                fontSize: "0.75rem",
                                color: "rgba(0, 0, 0, 0.40)",
                                margin: 0
                            },
                            children: t
                        })]
                    })
                },
                p = e => e >= 100 ? "rgba(0, 0, 0, 0.3)" : e >= 50 ? "#FF8252" : "#FF3F3F",
                m = {
                    type: "spring",
                    mass: 1,
                    stiffness: 400,
                    damping: 40
                },
                f = e => {
                    let {
                        value: t
                    } = e, n = 14 * Math.PI, a = n - t / 100 * n, r = p(t), C = (0, i.useRef)(t), l = t > C.current;
                    return (0, i.useEffect)(() => {
                        C.current = t
                    }, [t]), (0, s.jsxs)("svg", {
                        width: 16,
                        height: 16,
                        className: d().progressRing,
                        children: [(0, s.jsx)("circle", {
                            className: d().progressTrack,
                            strokeWidth: 2,
                            fill: "transparent",
                            r: 7,
                            cx: 8,
                            cy: 8
                        }), (0, s.jsx)(o.E.circle, {
                            strokeWidth: 2,
                            fill: "transparent",
                            r: 7,
                            cx: 8,
                            cy: 8,
                            strokeLinecap: "round",
                            initial: !1,
                            animate: {
                                strokeDashoffset: a,
                                stroke: r
                            },
                            transition: l ? m : h,
                            style: {
                                strokeDasharray: n,
                                transformOrigin: "center",
                                transform: "rotate(-90deg)"
                            }
                        })]
                    })
                },
                g = () => {
                    let [e, t] = (0, i.useState)(0);
                    (0, i.useEffect)(() => {
                        let n = setTimeout(() => {
                            t(e => (e + 1) % 4)
                        }, [900, 100, 300, 600][e]);
                        return () => clearTimeout(n)
                    }, [e]);
                    let n = 1 === e,
                        a = 2 === e;
                    return (0, s.jsx)(o.E.div, {
                        className: d().miniButton,
                        animate: {
                            scale: n ? .95 : 1
                        },
                        transition: h,
                        children: (0, s.jsx)(r.M, {
                            mode: "wait",
                            children: a ? (0, s.jsx)(o.E.div, {
                                className: d().spinner,
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1,
                                    rotate: 360
                                },
                                exit: {
                                    opacity: 0
                                },
                                transition: {
                                    opacity: {
                                        duration: .08
                                    },
                                    rotate: {
                                        duration: .6,
                                        repeat: 1 / 0,
                                        ease: "linear"
                                    }
                                }
                            }, "spinner") : (0, s.jsx)(o.E.span, {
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
                                    duration: .08
                                },
                                children: "Save"
                            }, "text")
                        })
                    })
                }
        },
        61482: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Separator: function() {
                    return o
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(74940),
                r = n.n(a);
            let o = e => {
                let {
                    children: t,
                    variant: n
                } = e, a = "string" != typeof t && i.Children.toArray(t).some(e => !!i.isValidElement(e) && ["h1", "h2", "h3", "h4", "h5", "h6"].includes(e.type.toString()));
                return (0, s.jsxs)("div", {
                    "data-heading": a,
                    className: "secondary" === n ? r().secondary : "tertiary" === n ? r().tertiary : "small" === n ? r().small : "dashed" === n ? r().dashed : "dots" === n ? r().dots : r().solid,
                    children: [(0, s.jsx)("div", {
                        className: r().hr,
                        children: (0, s.jsx)("hr", {})
                    }), a ? (0, s.jsx)("div", {
                        className: r().heading,
                        children: (0, s.jsx)("span", {
                            children: t
                        })
                    }) : (0, s.jsx)("div", {
                        className: r().content,
                        children: (0, s.jsx)("span", {
                            children: t
                        })
                    })]
                })
            }
        },
        35528: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Tooltip: function() {
                    return p
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(40265),
                r = n(64213);
            let o = e => {
                let {
                    open: t,
                    duration: n = 0,
                    options: s
                } = e, [a, o] = (0, r.Y)({
                    timeout: n,
                    preEnter: !0,
                    mountOnEnter: !0,
                    unmountOnExit: !0,
                    initialEntered: t,
                    ...s
                });
                i.useEffect(() => o(t), [t, o]);
                let C = !("exited" === a.status || "unmounted" === a.status),
                    l = "unmounted" !== a.status && ("preEnter" === a.status || "exiting" !== a.status);
                return {
                    state: a,
                    toggle: o,
                    isMounted: C,
                    isRendered: l
                }
            };
            var C = n(21358),
                l = n.n(C),
                d = n(64130),
                c = n.n(d),
                h = n(24380);
            let u = e => {
                    let { ...t
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: "14",
                        height: "15",
                        viewBox: "0 0 14 15",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        ...t,
                        children: (0, s.jsx)("path", {
                            d: "M10.6286 11.3167L10.6287 4.57405M10.6287 4.57405L3.88599 4.57402M10.6287 4.57405L2.5 12.4453",
                            stroke: "currentColor"
                        })
                    })
                },
                p = e => {
                    let {
                        attention: t,
                        side: n = "top",
                        sideOffset: r = 0,
                        disableHoverableContent: C,
                        message: d,
                        href: p,
                        children: m,
                        cursor: f = "default",
                        disabled: g,
                        variant: x = "primary",
                        open: v,
                        onOpenChange: y,
                        unstyled: w = !1
                    } = e, [k, j] = i.useState(!1), L = void 0 !== v, {
                        isMounted: M,
                        isRendered: b
                    } = o({
                        open: !g && (L ? v : k),
                        duration: 100
                    });
                    return (0, s.jsx)(a.zt, {
                        delayDuration: 0,
                        skipDelayDuration: 0,
                        children: (0, s.jsxs)(a.fC, {
                            open: M,
                            onOpenChange: L ? y : j,
                            disableHoverableContent: C,
                            children: [(0, s.jsx)(a.xz, {
                                asChild: !0,
                                children: (0, s.jsx)("span", {
                                    "data-rendered": b,
                                    className: w ? void 0 : l().trigger,
                                    style: {
                                        cursor: f
                                    },
                                    children: m
                                })
                            }), (0, s.jsx)(a.h_, {
                                children: (0, s.jsx)(a.VY, {
                                    side: n,
                                    sideOffset: r,
                                    className: "".concat(l().content, " ").concat(t ? c().attentionAnim : ""),
                                    "data-variant": x,
                                    children: (0, s.jsxs)("div", {
                                        className: "".concat(l().container, " ").concat(b ? c().contentAnimEnter : c().contentAnimExit),
                                        children: [(0, s.jsx)("div", {
                                            className: l().inner,
                                            children: p ? (0, s.jsxs)(h.default, {
                                                href: p,
                                                children: [(0, s.jsx)("span", {
                                                    children: d
                                                }), " ", (0, s.jsx)(u, {})]
                                            }) : d
                                        }), "compact" !== x && (0, s.jsx)(a.Eh, {
                                            className: l().arrow,
                                            asChild: !0,
                                            children: (0, s.jsxs)("svg", {
                                                width: "22",
                                                height: "7",
                                                viewBox: "0 0 22 7",
                                                fill: "none",
                                                xmlns: "http://www.w3.org/2000/svg",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M22 0H0C0.775631 0 1.52247 0.29145 2.09018 0.815683L7.90411 6.18432C9.0819 7.27189 10.9067 7.27189 12.0845 6.18432L16.4262 2.17515C17.9401 0.777197 19.9317 0 22 0Z",
                                                    fill: "var(--background)",
                                                    stroke: "var(--border)",
                                                    strokeWidth: 1.25
                                                }), (0, s.jsx)("path", {
                                                    d: "M22 0H0C0.775631 0 1.52247 0.29145 2.09018 0.815683L7.90411 6.18432C9.0819 7.27189 10.9067 7.27189 12.0845 6.18432L16.4262 2.17515C17.9401 0.777197 19.9317 0 22 0Z",
                                                    fill: "var(--background)",
                                                    style: {
                                                        transform: "translateY(-0.5px)"
                                                    }
                                                })]
                                            })
                                        })]
                                    })
                                })
                            })]
                        })
                    })
                }
        },
        89511: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                Video: function() {
                    return C
                }
            });
            var s = n(27618),
                i = n(81770),
                a = n(73255),
                r = n(83540),
                o = n(80786);
            let C = e => {
                let {
                    id: t,
                    src: n,
                    poster: C,
                    caption: l,
                    alt: d,
                    playing: c = !0,
                    onEnded: h
                } = e, u = (0, i.useRef)(null), p = (0, a.Y)(u), m = (0, o.O)();
                return (0, s.jsxs)("figure", {
                    style: {
                        width: "100%",
                        padding: "4rem 0 1rem",
                        ..."honk-rip" === t ? {
                            paddingRight: "2.5rem",
                            mixBlendMode: "darken"
                        } : void 0
                    },
                    ref: u,
                    children: [m && (0, s.jsx)(r.J, {
                        style: {
                            background: "url(".concat(C, ") no-repeat center"),
                            backgroundSize: "cover"
                        },
                        playsinline: !0,
                        url: n,
                        playing: p && c,
                        loop: !h,
                        muted: !0,
                        width: "100%",
                        height: "100%",
                        onEnded: h
                    }), l && (0, s.jsx)("figcaption", {
                        style: {
                            paddingTop: "1rem",
                            paddingBottom: "2rem",
                            color: "rgba(0, 0, 0, 0.40)",
                            fontSize: "0.75rem",
                            fontWeight: 460,
                            lineHeight: 1.2,
                            letterSpacing: "0.00063rem",
                            textAlign: "center"
                        },
                        children: l
                    })]
                })
            }
        },
        80786: function(e, t, n) {
            "use strict";
            n.d(t, {
                O: function() {
                    return i
                }
            });
            var s = n(81770);

            function i() {
                let [e, t] = (0, s.useState)(!1);
                return (0, s.useEffect)(() => {
                    t(!0)
                }, []), e
            }
        },
        6660: function(e, t, n) {
            "use strict";
            n.d(t, {
                U: function() {
                    return a
                }
            });
            var s = n(81770),
                i = n(82049);
            let a = e => {
                let {
                    src: t,
                    interrupt: n = !0,
                    playbackRate: a = 1,
                    onEnd: r
                } = e, [o, C] = (0, s.useState)(!1), [l, d] = (0, s.useState)(0), [c, h] = (0, i.Z)(t, {
                    interrupt: n,
                    playbackRate: a,
                    onend: () => {
                        C(!1), null == r || r()
                    }
                });
                return {
                    play: () => {
                        (!o || n) && (d(e => e + 1), C(!0), c())
                    },
                    duration: h.duration,
                    isPlaying: o,
                    playbackCount: l
                }
            }
        },
        60358: function(e, t, n) {
            "use strict";
            n.d(t, {
                i: function() {
                    return i
                }
            });
            var s = n(81770);
            let i = () => {
                let [e, t] = (0, s.useState)({
                    width: 1440,
                    height: 1440
                });
                return (0, s.useEffect)(() => {
                    let e = () => {
                        t({
                            width: window.innerWidth,
                            height: window.innerHeight
                        })
                    };
                    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, []), e
            }
        },
        85023: function(e) {
            e.exports = {
                container: "styles_container__0sspk",
                particles: "styles_particles__Hbg2R",
                pointer: "styles_pointer__FLvSo",
                particle: "styles_particle__7L_uD"
            }
        },
        20203: function(e) {
            e.exports = {
                container: "styles_container__cJF2C",
                name: "styles_name__7EDQB",
                named: "styles_named__qXdcc",
                kind: "styles_kind__Usy2S",
                rest: "styles_rest__4hiIm",
                set: "styles_set__SDz9x",
                cell: "styles_cell__nIr8Z",
                ink: "styles_ink__7psL9",
                "honk-bar": "styles_honk-bar__kZGOV",
                "honk-bar-still": "styles_honk-bar-still__zU9ns",
                honkOverlay: "styles_honkOverlay__PKVlR",
                honkIn: "styles_honkIn__DW4Tc",
                honk: "styles_honk__SCk2q"
            }
        },
        40726: function(e) {
            e.exports = {
                container: "styles_container__cr0Yx",
                faces: "styles_faces__LLxB_",
                set: "styles_set__DpfXP",
                cell: "styles_cell__oj5Tk"
            }
        },
        73620: function(e) {
            e.exports = {
                container: "styles_container__Zm9p6",
                content: "styles_content__zd1sQ",
                chatMessages: "styles_chatMessages__YkIbT",
                readText: "styles_readText__sQGb0",
                messageContainer: "styles_messageContainer__tXHb0",
                bubbleContainer: "styles_bubbleContainer__LOmJA",
                tail: "styles_tail__fVARh",
                bubble: "styles_bubble__rxP7o",
                pending: "styles_pending__DLHxB",
                fadeDot: "styles_fadeDot__HGDF4"
            }
        },
        23680: function(e) {
            e.exports = {
                container: "styles_container__BK9qG",
                summary: "styles_summary__63y_K",
                content: "styles_content__GG3EH"
            }
        },
        74563: function(e) {
            e.exports = {
                container: "styles_container__WctBv",
                notation: "styles_notation__Xpz_o"
            }
        },
        14544: function(e) {
            e.exports = {
                container: "styles_container__zz_ot",
                children: "styles_children__xNsGa",
                label: "styles_label__5B_6H",
                hoverChildren: "styles_hoverChildren__sb5mD",
                prefixIcon: "styles_prefixIcon__QlWDQ",
                suffixIcon: "styles_suffixIcon__HNdWW",
                buttonGroup: "styles_buttonGroup__pI58n"
            }
        },
        95546: function(e) {
            e.exports = {
                container: "styles_container__At_jz",
                children: "styles_children__Z1U5q",
                label: "styles_label__Ke1J7",
                prefixIcon: "styles_prefixIcon__G_dnt",
                suffixIcon: "styles_suffixIcon__Xc9XE",
                buttonGroup: "styles_buttonGroup__z9C2N"
            }
        },
        62027: function(e) {
            e.exports = {
                container: "styles_container__joqXD",
                content: "styles_content__Eifnh",
                icon: "styles_icon__6ptcM",
                externalLinkIcon: "styles_externalLinkIcon__DEVFZ"
            }
        },
        47319: function(e) {
            e.exports = {
                container: "styles_container__VbSZL",
                group: "styles_group__9Fs6D"
            }
        },
        21460: function(e) {
            e.exports = {
                container: "styles_container__3Fcld",
                code: "styles_code__3iQZ8",
                icon: "styles_icon__WVhjb"
            }
        },
        35424: function(e) {
            e.exports = {
                container: "styles_container__X8qbd",
                copyButton: "styles_copyButton__Zd8M6"
            }
        },
        96474: function(e) {
            e.exports = {
                button: "styles_button__uT0H_",
                container: "styles_container__3bPqP",
                wordContainer: "styles_wordContainer__8_cAS",
                word: "styles_word__xhMLu",
                definition: "styles_definition__N1_hM",
                kind: "styles_kind__ETPcX"
            }
        },
        84057: function(e) {
            e.exports = {
                doodle: "doodles_doodle__S6JKU",
                title: "doodles_title__rUzqn",
                margin: "doodles_margin__JXknZ"
            }
        },
        54782: function(e) {
            e.exports = {
                grid: "pens_grid__kJUQ7",
                cell: "pens_cell__XNipK",
                disc: "pens_disc__hx8CW",
                name: "pens_name__lpTGS",
                sample: "pens_sample__3Wyfm"
            }
        },
        48753: function(e) {
            e.exports = {
                frame: "styles_frame__3Gt4_",
                canvas: "styles_canvas__ekaCo",
                save: "styles_save__vFEG2"
            }
        },
        20407: function(e) {
            e.exports = {
                file: "styles_file__jqtUB",
                name: "styles_name___tzIS",
                divider: "styles_divider__cpKOq",
                meta: "styles_meta__UE4Um",
                bookmark: "styles_bookmark__A2qDR",
                bookmarkTab: "styles_bookmarkTab__RwXaf",
                bookmarkContent: "styles_bookmarkContent__DAWNT"
            }
        },
        83975: function(e) {
            e.exports = {
                container: "styles_container___hQ_D"
            }
        },
        94970: function(e) {
            e.exports = {
                container: "styles_container__bXq61",
                notation: "styles_notation__tcV52",
                inline: "styles_inline__5mVrd"
            }
        },
        54625: function(e) {
            e.exports = {
                highlight: "styles_highlight__Kkadx"
            }
        },
        60494: function(e) {
            e.exports = {
                iconLink: "styles_iconLink__jwgGJ"
            }
        },
        66930: function(e) {
            e.exports = {
                container: "styles_container__c4x6R"
            }
        },
        50150: function(e) {
            e.exports = {
                figure: "styles_figure__jojxx",
                imageGroup: "styles_imageGroup__OmdBr"
            }
        },
        13914: function(e) {
            e.exports = {
                figure: "styles_figure__JJzXk",
                image: "styles_image__3SgTZ",
                loading: "styles_loading__kLz3f",
                loaded: "styles_loaded__9S3g2"
            }
        },
        89716: function(e) {
            e.exports = {
                container: "styles_container__QFrDO",
                content: "styles_content__SdU4C",
                controls: "styles_controls__DYGlm",
                phoneContainer: "styles_phoneContainer__GxGqP",
                phone: "styles_phone__LMCgc",
                phoneContent: "styles_phoneContent__wjrTi",
                pulse: "styles_pulse__ExEix",
                player: "styles_player__GFdwU"
            }
        },
        74351: function(e) {
            e.exports = {
                container: "styles_container__HuQEk",
                inner: "styles_inner__9pTfo"
            }
        },
        37177: function(e) {
            e.exports = {
                wrapper: "styles_wrapper__Yu3dF",
                container: "styles_container__axShQ",
                leftPanel: "styles_leftPanel__bAwLG",
                rightPanel: "styles_rightPanel__9l_Nk",
                topRow: "styles_topRow__dIcZ1",
                precisionLabel: "styles_precisionLabel__vCDxU",
                progressRing: "styles_progressRing__pOqk4",
                progressTrack: "styles_progressTrack__dM1eZ",
                progressFill: "styles_progressFill__YgNOQ",
                feedbackSection: "styles_feedbackSection__nvfaV",
                feedbackContent: "styles_feedbackContent__L6Iif",
                feedbackText: "styles_feedbackText___hSBS",
                feedbackPlaceholder: "styles_feedbackPlaceholder__1m0al",
                stageLabel: "styles_stageLabel__EPOzE",
                stepIndicator: "styles_stepIndicator__x_cd1",
                stepDash: "styles_stepDash__jVNuC",
                miniButton: "styles_miniButton___Um_h",
                spinner: "styles_spinner__WNvZ_"
            }
        },
        85299: function(e) {
            e.exports = {
                prompt: "styles_prompt__8S00J"
            }
        },
        6364: function(e) {
            e.exports = {
                wrapper: "styles_wrapper__mO_u4",
                list: "styles_list__prUvI",
                item: "styles_item__NpWJy",
                header: "styles_header__7kJR3",
                name: "styles_name__vyhb8",
                type: "styles_type__Hr0eS",
                default: "styles_default__2vtRE",
                description: "styles_description__LanlQ"
            }
        },
        74940: function(e) {
            e.exports = {
                content: "styles_content__ysXbz",
                heading: "styles_heading__htSqG",
                solid: "styles_solid__Y_Bgu",
                hr: "styles_hr__SlBPO",
                secondary: "styles_secondary__6Wzig",
                tertiary: "styles_tertiary__hpsTf",
                small: "styles_small__87cfm",
                dashed: "styles_dashed__17z_B",
                dots: "styles_dots__y1ZJ7"
            }
        },
        51056: function(e) {
            e.exports = {
                container: "styles_container__NsZSj"
            }
        },
        15212: function(e) {
            e.exports = {
                container: "styles_container__kwgjb",
                label: "styles_label__wFKVM",
                children: "styles_children__wiZzS"
            }
        },
        72070: function(e) {
            e.exports = {
                container: "styles_container__8eSL9",
                children: "styles_children__62lPV",
                label: "styles_label__GEIZN",
                hash: "styles_hash__UQiTX",
                prefixIcon: "styles_prefixIcon__2LTct",
                suffixIcon: "styles_suffixIcon__Tr8b6"
            }
        },
        64130: function(e) {
            e.exports = {
                contentAnimEnter: "animations_contentAnimEnter__p8on_",
                enterPop: "animations_enterPop__to_UT",
                contentAnimExit: "animations_contentAnimExit__YNwLg",
                exitPop: "animations_exitPop__bv9S9",
                attentionAnim: "animations_attentionAnim__t9pgN",
                attention: "animations_attention__8ts_6"
            }
        },
        21358: function(e) {
            e.exports = {
                trigger: "styles_trigger__hR8vE",
                content: "styles_content__0dEHA",
                inner: "styles_inner__akci_",
                container: "styles_container__45n0P",
                arrow: "styles_arrow___mJR7"
            }
        }
    }
]);