(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2029], {
        22029: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                FeedbackToolDemo: function() {
                    return h
                },
                FeedbackToolDemoLike: function() {
                    return y
                }
            });
            var a = n(27618),
                i = n(81770),
                s = n(45750),
                l = n(77918),
                o = n(3533),
                r = n(95343),
                c = n.n(r);
            let d = {
                    type: "spring",
                    mass: 4,
                    stiffness: 800,
                    damping: 80,
                    restDelta: 1e-4
                },
                u = e => new Promise(t => setTimeout(t, e)),
                p = e => {
                    let {
                        onStateChange: t
                    } = e, [n, o] = (0, i.useState)("idle");
                    return (0, i.useEffect)(() => {
                        let e = !1,
                            n = e => {
                                o(e), null == t || t(e)
                            },
                            a = async () => {
                                !e && (n("idle"), await u(1200), !e) && (n("pressed"), await u(150), !e && (n("saving"), await u(1200), e || (n("success"), await u(1200))))
                            };
                        a();
                        let i = setInterval(a, 3750);
                        return () => {
                            e = !0, clearInterval(i)
                        }
                    }, [t]), (0, a.jsx)(s.E.button, {
                        className: c().saveButton,
                        animate: {
                            scale: "pressed" === n ? .97 : 1,
                            backgroundColor: "success" === n ? "#e0e0e0" : "#eaeaea"
                        },
                        transition: d,
                        children: (0, a.jsxs)(l.M, {
                            mode: "wait",
                            children: [("idle" === n || "pressed" === n) && (0, a.jsx)(s.E.span, {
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
                                className: c().buttonLabel,
                                children: "Save"
                            }, "idle"), "saving" === n && (0, a.jsx)(s.E.div, {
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
                                className: c().spinner
                            }, "saving"), "success" === n && (0, a.jsx)(s.E.svg, {
                                width: "20",
                                height: "20",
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
                                children: (0, a.jsx)(s.E.path, {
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
                },
                h = e => {
                    let {
                        caption: t
                    } = e, [n, r] = (0, i.useState)([]), [d, u] = (0, i.useState)(null), [h, m] = (0, i.useState)(""), [y, g] = (0, i.useState)(!1), [f, x] = (0, i.useState)(null), [v, j] = (0, i.useState)(!0), [k, b] = (0, i.useState)(null), [w, C] = (0, i.useState)(0), [_, N] = (0, i.useState)("idle"), [E, M] = (0, i.useState)(!1), [S, A] = (0, i.useState)(0), [P, T] = (0, i.useState)(!1), F = (0, i.useRef)(null), B = (0, i.useRef)(null), L = (0, i.useRef)(null), z = (0, i.useRef)(null), W = (0, i.useRef)("idle");
                    (0, i.useEffect)(() => {
                        let e = () => M(window.innerWidth < 768);
                        return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }, []);
                    let I = [{
                        id: "default-1",
                        x: 50,
                        y: 45,
                        comment: "Slow this down",
                        element: "spinner",
                        animationState: "saving"
                    }, {
                        id: "default-2",
                        x: 50,
                        y: 58,
                        comment: "Make this more rounded",
                        element: "button",
                        animationState: "idle"
                    }];
                    (0, i.useEffect)(() => {
                        let e = setTimeout(() => {
                            r(I), g(!0)
                        }, 800);
                        return () => clearTimeout(e)
                    }, []);
                    let D = (0, i.useCallback)(() => {
                            let e = B.current,
                                t = F.current;
                            if (!e || !t) return;
                            W.current = _;
                            let n = e.cloneNode(!0);
                            n.style.position = "absolute", n.style.top = "50%", n.style.left = "50%", n.style.transform = "translate(-50%, -50%)", n.setAttribute("data-frozen", "true");
                            let a = t.querySelector("[data-frozen]");
                            a && a.remove(), t.appendChild(n), e.style.visibility = "hidden", L.current = n
                        }, [_]),
                        R = (0, i.useCallback)(() => {
                            let e = B.current,
                                t = F.current;
                            if (!e || !t) return;
                            let n = t.querySelector("[data-frozen]");
                            n && n.remove(), L.current = null, e.style.visibility = "visible", C(e => e + 1)
                        }, []),
                        O = (0, i.useCallback)(e => {
                            let t = F.current,
                                n = B.current;
                            if (!t || !n) return;
                            let a = e.target,
                                i = t.querySelector("[data-frozen]"),
                                s = n.contains(a),
                                l = null == i ? void 0 : i.contains(a);
                            if (!s && !l || a === n || a.hasAttribute("data-frozen")) {
                                x(null);
                                return
                            }
                            let o = function(e) {
                                    var t, n;
                                    let a = e.tagName.toLowerCase();
                                    if ("button" === a) {
                                        let n = null === (t = e.textContent) || void 0 === t ? void 0 : t.trim();
                                        return n ? 'button "'.concat(n, '"') : "button"
                                    }
                                    if ("span" === a) {
                                        let t = null === (n = e.textContent) || void 0 === n ? void 0 : n.trim();
                                        return t && t.length < 20 ? '"'.concat(t, '"') : "text"
                                    }
                                    if ("path" === a) return "checkmark";
                                    if ("svg" === a) return "icon";
                                    if ("div" === a) {
                                        let t = e.className;
                                        if ("string" == typeof t) {
                                            if (t.includes("spinner")) return "spinner";
                                            if (t.includes("Button") || t.includes("button")) return "button"
                                        }
                                        return "container"
                                    }
                                    return a
                                }(a),
                                r = t.getBoundingClientRect(),
                                c = (e.clientX - r.left) / r.width * 100,
                                d = (e.clientY - r.top) / r.height * 100,
                                u = null;
                            try {
                                let e = a.getBoundingClientRect();
                                u = {
                                    left: (e.left - r.left) / r.width * 100,
                                    top: (e.top - r.top) / r.height * 100,
                                    width: e.width / r.width * 100,
                                    height: e.height / r.height * 100
                                }
                            } catch (e) {}
                            x({
                                element: o,
                                x: c,
                                y: d,
                                rect: u
                            })
                        }, []),
                        H = (0, i.useCallback)(() => {
                            x(null)
                        }, []),
                        q = (0, i.useCallback)(e => {
                            if (!F.current) return;
                            let t = e.target;
                            if (t.closest(".".concat(c().marker)) || t.closest(".".concat(c().playPauseButton)) || t.closest(".".concat(c().refreshButton))) return;
                            if (d) {
                                T(!0), setTimeout(() => T(!1), 250);
                                return
                            }
                            let n = F.current.getBoundingClientRect(),
                                a = (e.clientX - n.left) / n.width * 100,
                                i = (e.clientY - n.top) / n.height * 100,
                                s = (null == f ? void 0 : f.element) || "element";
                            v && (D(), j(!1)), u({
                                x: a,
                                y: i,
                                element: s
                            }), m(""), setTimeout(() => {
                                var e;
                                return null === (e = z.current) || void 0 === e ? void 0 : e.focus()
                            }, 50)
                        }, [f, v, D, d]),
                        Y = () => {
                            if (!d || !h.trim()) return;
                            let e = {
                                id: Date.now().toString(),
                                x: d.x,
                                y: d.y,
                                comment: h.trim(),
                                element: d.element,
                                animationState: W.current
                            };
                            r(t => [...t, e]), u(null), m(""), g(!0)
                        },
                        K = e => {
                            r(t => t.filter(t => t.id !== e)), n.length <= 1 && g(!1)
                        },
                        X = (0, i.useCallback)(e => {
                            e.stopPropagation(), v ? (D(), j(!1)) : (R(), j(!0)), u(null)
                        }, [v, D, R]),
                        V = (0, i.useCallback)(e => {
                            e.stopPropagation(), A(e => e + 360), r([]), g(!1), u(null), m(""), v || (R(), j(!0))
                        }, [v, R]),
                        U = {
                            idle: "idle state (before interaction)",
                            pressed: "pressed state (button down)",
                            saving: "saving state (loading spinner visible)",
                            success: "success state (checkmark visible)"
                        },
                        Z = n.length > 0 ? "## Visual Feedback\n\n".concat(n.map((e, t) => "### Note ".concat(t + 1, "\n**Element:** ").concat(e.element, "\n**Timing:** During ").concat(U[e.animationState], "\n**Position:** ").concat(Math.round(e.x), "%, ").concat(Math.round(e.y), '%\n**File:** src/animations/save-button/index.tsx\n**Feedback:** "').concat(e.comment, '"\n')).join("\n"), "\nPlease address this feedback while maintaining the existing interaction pattern.") : "";
                    if (E) {
                        let e = "## Visual Feedback\n\n".concat(I.map((e, t) => "### Note ".concat(t + 1, "\n**Element:** ").concat(e.element, "\n**Timing:** During ").concat(U[e.animationState], "\n**Position:** ").concat(Math.round(e.x), "%, ").concat(Math.round(e.y), '%\n**File:** src/animations/save-button/index.tsx\n**Feedback:** "').concat(e.comment, '"\n')).join("\n"), "\nPlease address this feedback while maintaining the existing interaction pattern.");
                        return (0, a.jsxs)("div", {
                            className: c().wrapper,
                            children: [(0, a.jsx)("div", {
                                className: c().demoContainer,
                                children: (0, a.jsxs)("div", {
                                    className: c().animationArea,
                                    children: [(0, a.jsx)(p, {
                                        onStateChange: N
                                    }), I.map((e, t) => (0, a.jsx)("div", {
                                        className: c().marker,
                                        style: {
                                            left: "".concat(e.x, "%"),
                                            top: "".concat(e.y, "%")
                                        },
                                        children: t + 1
                                    }, e.id))]
                                })
                            }), (0, a.jsx)("div", {
                                className: c().hint,
                                style: {
                                    whiteSpace: "nowrap"
                                },
                                children: "To try the interactive demo, view on desktop."
                            }), (0, a.jsxs)("div", {
                                className: c().outputAreaWrapper,
                                style: {
                                    marginTop: "1.5rem"
                                },
                                children: [(0, a.jsx)("span", {
                                    className: c().outputLabel,
                                    children: "Prompt Example"
                                }), (0, a.jsx)("div", {
                                    className: c().outputArea,
                                    children: e
                                })]
                            })]
                        })
                    }
                    return (0, a.jsxs)("div", {
                        className: c().wrapper,
                        children: [(0, a.jsx)("div", {
                            className: c().demoContainer,
                            children: (0, a.jsxs)(s.E.div, {
                                ref: F,
                                className: c().animationArea,
                                onClick: q,
                                onMouseMove: O,
                                onMouseLeave: H,
                                children: [(0, a.jsx)("div", {
                                    ref: B,
                                    children: (0, a.jsx)(p, {
                                        onStateChange: N
                                    }, w)
                                }), (0, a.jsx)(s.E.button, {
                                    className: c().refreshButton,
                                    onClick: V,
                                    title: "Clear annotations",
                                    disabled: 0 === n.length,
                                    animate: {
                                        rotate: S
                                    },
                                    transition: {
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 20
                                    },
                                    children: (0, a.jsx)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        children: (0, a.jsx)("path", {
                                            d: "M14.83 4.83L12.7 2.7c-.62-.62-1.7-.18-1.7.71v.66C7.06 4.56 4 7.92 4 12c0 3.64 2.43 6.71 5.77 7.68.62.18 1.23-.32 1.23-.96v-.03c0-.43-.27-.82-.68-.94C7.82 17.03 6 14.73 6 12c0-2.97 2.16-5.43 5-5.91v1.53c0 .89 1.07 1.33 1.7.71l2.13-2.08c.4-.38.4-1.02 0-1.42zm4.84 4.93c-.16-.55-.38-1.08-.66-1.59-.31-.57-1.1-.66-1.56-.2l-.01.01c-.31.31-.38.78-.17 1.16.2.37.36.76.48 1.16.12.42.51.7.94.7h.02c.65 0 1.15-.62.96-1.24zM13 18.68v.02c0 .65.62 1.14 1.24.96.55-.16 1.08-.38 1.59-.66.57-.31.66-1.1.2-1.56l-.02-.02c-.31-.31-.78-.38-1.16-.17-.37.21-.76.37-1.16.49-.41.12-.69.51-.69.94zm4.44-2.65c.46.46 1.25.37 1.56-.2.28-.51.5-1.04.67-1.59.18-.62-.31-1.24-.96-1.24h-.02c-.44 0-.82.28-.94.7-.12.4-.28.79-.48 1.17-.21.38-.13.86.17 1.16z"
                                        })
                                    })
                                }), (0, a.jsx)("button", {
                                    className: c().playPauseButton,
                                    onClick: X,
                                    title: v ? "Pause" : "Play",
                                    children: (0, a.jsx)(o.MorphingIcon, {
                                        icon: v ? "pause" : "play",
                                        size: 16
                                    })
                                }), (0, a.jsx)(l.M, {
                                    children: (null == f ? void 0 : f.rect) && (0, a.jsx)(s.E.div, {
                                        className: c().hoverHighlight,
                                        initial: {
                                            opacity: 0
                                        },
                                        animate: {
                                            opacity: 1,
                                            left: "".concat(f.rect.left, "%"),
                                            top: "".concat(f.rect.top, "%"),
                                            width: "".concat(f.rect.width, "%"),
                                            height: "".concat(f.rect.height, "%")
                                        },
                                        exit: {
                                            opacity: 0
                                        },
                                        transition: {
                                            opacity: {
                                                duration: .08
                                            },
                                            left: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            top: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            width: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            height: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            }
                                        }
                                    }, "hover-highlight")
                                }), (0, a.jsx)(l.M, {
                                    children: f && (0, a.jsx)(s.E.div, {
                                        className: c().hoverTooltip,
                                        initial: {
                                            opacity: 0,
                                            scale: .96
                                        },
                                        animate: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        exit: {
                                            opacity: 0,
                                            scale: .96
                                        },
                                        transition: {
                                            duration: .1
                                        },
                                        style: {
                                            left: "".concat(Math.min(f.x, 85), "%"),
                                            top: "".concat(Math.max(f.y - 12, 2), "%")
                                        },
                                        children: f.element
                                    }, "hover-tooltip")
                                }), (0, a.jsx)(l.M, {
                                    children: n.map((e, t) => (0, a.jsxs)(s.E.div, {
                                        className: "".concat(c().marker, " ").concat(k === e.id ? c().hovered : ""),
                                        style: {
                                            left: "".concat(e.x, "%"),
                                            top: "".concat(e.y, "%")
                                        },
                                        initial: {
                                            scale: 0,
                                            opacity: 0
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1
                                        },
                                        exit: {
                                            scale: 0,
                                            opacity: 0
                                        },
                                        transition: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 30
                                        },
                                        onMouseEnter: () => b(e.id),
                                        onMouseLeave: () => b(null),
                                        onClick: t => {
                                            t.stopPropagation(), K(e.id)
                                        },
                                        children: [t + 1, (0, a.jsx)(l.M, {
                                            children: k === e.id && (0, a.jsxs)(s.E.div, {
                                                className: c().markerTooltip,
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
                                                    y: 4
                                                },
                                                transition: {
                                                    duration: .15
                                                },
                                                children: [(0, a.jsx)("span", {
                                                    className: c().markerNote,
                                                    children: e.comment
                                                }), (0, a.jsx)("span", {
                                                    className: c().markerHint,
                                                    children: "Click to Remove"
                                                })]
                                            })
                                        })]
                                    }, e.id))
                                }), (0, a.jsx)(l.M, {
                                    children: d && (0, a.jsxs)(s.E.div, {
                                        className: c().annotationPopup,
                                        style: {
                                            left: "".concat(Math.min(Math.max(d.x, 15), 85), "%"),
                                            top: "".concat(d.y + 5, "%")
                                        },
                                        initial: {
                                            scale: .95,
                                            opacity: 0,
                                            y: 4
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1,
                                            y: 0,
                                            x: P ? [0, -2, 2, -2, 0] : 0
                                        },
                                        exit: {
                                            scale: .95,
                                            opacity: 0,
                                            y: 4
                                        },
                                        transition: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 35,
                                            x: P ? {
                                                duration: .25,
                                                ease: "easeInOut"
                                            } : void 0
                                        },
                                        onClick: e => e.stopPropagation(),
                                        children: [(0, a.jsx)("textarea", {
                                            ref: z,
                                            value: h,
                                            onChange: e => m(e.target.value),
                                            onKeyDown: e => {
                                                "Enter" !== e.key || e.shiftKey || (e.preventDefault(), Y()), "Escape" === e.key && (u(null), m(""))
                                            },
                                            placeholder: "What should change?",
                                            className: c().annotationInput,
                                            rows: 2
                                        }), (0, a.jsxs)("div", {
                                            className: c().annotationActions,
                                            children: [(0, a.jsx)("button", {
                                                className: c().cancelButton,
                                                onClick: () => {
                                                    u(null), m("")
                                                },
                                                children: "Cancel"
                                            }), (0, a.jsx)("button", {
                                                className: c().submitButton,
                                                onClick: Y,
                                                disabled: !h.trim(),
                                                children: "Add"
                                            })]
                                        })]
                                    })
                                })]
                            })
                        }), (0, a.jsx)("div", {
                            className: c().hint,
                            children: "Click anywhere to add feedback"
                        }), (0, a.jsx)(l.M, {
                            mode: "wait",
                            children: y && n.length > 0 && (0, a.jsxs)(s.E.div, {
                                className: c().outputAreaWrapper,
                                initial: {
                                    opacity: 0,
                                    height: 0,
                                    marginTop: 0
                                },
                                animate: {
                                    opacity: 1,
                                    height: "auto",
                                    marginTop: "1.5rem"
                                },
                                exit: {
                                    opacity: 0,
                                    height: 0,
                                    marginTop: 0
                                },
                                transition: {
                                    height: {
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 40
                                    },
                                    marginTop: {
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 40
                                    },
                                    opacity: {
                                        duration: .15
                                    }
                                },
                                children: [(0, a.jsx)("span", {
                                    className: c().outputLabel,
                                    children: "Prompt Example"
                                }), (0, a.jsx)("div", {
                                    className: c().outputArea,
                                    children: Z
                                })]
                            })
                        }), t && (0, a.jsx)("p", {
                            style: {
                                padding: "0.75rem 0 0",
                                textAlign: "center",
                                fontSize: "0.75rem",
                                color: "rgba(0, 0, 0, 0.40)"
                            },
                            children: t
                        })]
                    })
                },
                m = e => {
                    let {
                        onStateChange: t
                    } = e, [n, l] = (0, i.useState)("empty");
                    (0, i.useEffect)(() => {
                        let e = !1,
                            n = e => {
                                l(e), null == t || t(e)
                            },
                            a = async () => {
                                !e && (n("empty"), await u(1200), !e) && (n("pressed"), await u(150), !e) && (n("pop"), await u(350), !e && (n("settling"), await u(600), e || (n("filled"), await u(1e3))))
                            };
                        a();
                        let i = setInterval(a, 3300);
                        return () => {
                            e = !0, clearInterval(i)
                        }
                    }, [t]);
                    let o = "pressed" === n,
                        r = "pop" === n,
                        c = "pop" === n || "settling" === n || "filled" === n,
                        d = "M32 53C27 50 9 39 9 24C9 16.8 14.6 11 21.6 11C25.9 11 29.7 13.2 32 16.6C34.3 13.2 38.1 11 42.4 11C49.4 11 55 16.8 55 24C55 39 37 50 32 53Z";
                    return (0, a.jsx)(s.E.div, {
                        animate: {
                            scale: o ? .75 : r ? 1.15 : 1,
                            rotate: o ? -8 : "settling" === n ? [0, 4, -2, 0] : 0
                        },
                        transition: r ? {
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
                        children: (0, a.jsxs)("svg", {
                            width: "64",
                            height: "64",
                            viewBox: "0 0 64 64",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            style: {
                                overflow: "visible"
                            },
                            children: [(0, a.jsx)("defs", {
                                children: (0, a.jsx)("clipPath", {
                                    id: "likeHeartClipDemo",
                                    children: (0, a.jsx)(s.E.circle, {
                                        cx: "32",
                                        cy: "32",
                                        initial: {
                                            r: 0
                                        },
                                        animate: {
                                            r: c ? 50 : 0
                                        },
                                        transition: {
                                            duration: .2,
                                            ease: [.34, 1.56, .64, 1]
                                        }
                                    })
                                })
                            }), (0, a.jsx)(s.E.circle, {
                                cx: "32",
                                cy: "32",
                                fill: "none",
                                stroke: "#FF3F3F",
                                strokeWidth: "2",
                                initial: {
                                    r: 20,
                                    opacity: 0
                                },
                                animate: {
                                    r: r ? [20, 55] : 20,
                                    opacity: r ? [.8, 0] : 0,
                                    strokeWidth: r ? [3, .5] : 2
                                },
                                transition: {
                                    duration: .4,
                                    ease: "easeOut"
                                }
                            }), (0, a.jsx)(s.E.circle, {
                                cx: "32",
                                cy: "32",
                                fill: "none",
                                stroke: "#FF8080",
                                strokeWidth: "1.5",
                                initial: {
                                    r: 15,
                                    opacity: 0
                                },
                                animate: {
                                    r: r ? [15, 45] : 15,
                                    opacity: r ? [.5, 0] : 0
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
                                    l = 32 + Math.sin(n) * e.distance,
                                    o = e.angle + 45;
                                return (0, a.jsx)(s.E.g, {
                                    initial: {
                                        x: 32,
                                        y: 32,
                                        scale: 0,
                                        opacity: 0
                                    },
                                    animate: {
                                        x: r ? [32, i] : 32,
                                        y: r ? [32, l] : 32,
                                        scale: r ? [0, 1, .6] : 0,
                                        opacity: r ? [0, 1, 0] : 0,
                                        rotate: o
                                    },
                                    transition: {
                                        duration: .4,
                                        ease: "easeOut",
                                        delay: .02 * t
                                    },
                                    children: (0, a.jsx)("path", {
                                        d: "M4 6.625C3.375 6.25 1.125 4.875 1.125 3C1.125 2.1 1.825 1.375 2.7 1.375C3.2375 1.375 3.7125 1.65 4 2.075C4.2875 1.65 4.7625 1.375 5.3 1.375C6.175 1.375 6.875 2.1 6.875 3C6.875 4.875 4.625 6.25 4 6.625Z",
                                        fill: "#FF3F3F",
                                        transform: "translate(-4, -4)"
                                    })
                                }, t)
                            }), (0, a.jsx)("path", {
                                d: d,
                                fill: "#FF3F3F",
                                clipPath: "url(#likeHeartClipDemo)"
                            }), (0, a.jsx)(s.E.path, {
                                d: d,
                                strokeWidth: "3",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                fill: "none",
                                initial: {
                                    stroke: "#9CA3AF"
                                },
                                animate: {
                                    stroke: c ? "#FF3F3F" : "#9CA3AF"
                                },
                                transition: {
                                    duration: .15,
                                    ease: "easeInOut"
                                }
                            })]
                        })
                    })
                },
                y = e => {
                    let {
                        caption: t
                    } = e, [n, r] = (0, i.useState)([]), [d, u] = (0, i.useState)(null), [p, h] = (0, i.useState)(""), [y, g] = (0, i.useState)(!1), [f, x] = (0, i.useState)(null), [v, j] = (0, i.useState)(!0), [k, b] = (0, i.useState)(null), [w, C] = (0, i.useState)(0), [_, N] = (0, i.useState)("empty"), [E, M] = (0, i.useState)(!1), [S, A] = (0, i.useState)(0), [P, T] = (0, i.useState)(!1), F = (0, i.useRef)(null), B = (0, i.useRef)(null), L = (0, i.useRef)(null), z = (0, i.useRef)(null), W = (0, i.useRef)("empty");
                    (0, i.useEffect)(() => {
                        let e = () => M(window.innerWidth < 768);
                        return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }, []);
                    let I = [{
                        id: "default-1",
                        x: 55,
                        y: 44,
                        comment: "Fade particles more gradually",
                        element: "heart particles",
                        animationState: "pop"
                    }, {
                        id: "default-2",
                        x: 48,
                        y: 54,
                        comment: "Add a subtle bounce",
                        element: "heart",
                        animationState: "settling"
                    }];
                    (0, i.useEffect)(() => {
                        let e = setTimeout(() => {
                            r(I), g(!0)
                        }, 800);
                        return () => clearTimeout(e)
                    }, []);
                    let D = (0, i.useCallback)(() => {
                            let e = B.current,
                                t = F.current;
                            if (!e || !t) return;
                            W.current = _;
                            let n = e.cloneNode(!0);
                            n.style.position = "absolute", n.style.top = "50%", n.style.left = "50%", n.style.transform = "translate(-50%, -50%)", n.setAttribute("data-frozen", "true");
                            let a = t.querySelector("[data-frozen]");
                            a && a.remove(), t.appendChild(n), e.style.visibility = "hidden", L.current = n
                        }, [_]),
                        R = (0, i.useCallback)(() => {
                            let e = B.current,
                                t = F.current;
                            if (!e || !t) return;
                            let n = t.querySelector("[data-frozen]");
                            n && n.remove(), L.current = null, e.style.visibility = "visible", C(e => e + 1)
                        }, []),
                        O = (0, i.useCallback)(e => {
                            let t = F.current,
                                n = B.current;
                            if (!t || !n) return;
                            let a = e.target,
                                i = t.querySelector("[data-frozen]"),
                                s = n.contains(a),
                                l = null == i ? void 0 : i.contains(a);
                            if (!s && !l || a === n || a.hasAttribute("data-frozen")) {
                                x(null);
                                return
                            }
                            let o = a.tagName.toLowerCase(),
                                r = "element";
                            "path" === o ? r = "heart" : "circle" === o ? r = "ring pulse" : "g" === o ? r = "heart particles" : "svg" === o && (r = "heart icon");
                            let c = t.getBoundingClientRect(),
                                d = (e.clientX - c.left) / c.width * 100,
                                u = (e.clientY - c.top) / c.height * 100,
                                p = null;
                            try {
                                let e = a.getBoundingClientRect();
                                p = {
                                    left: (e.left - c.left) / c.width * 100,
                                    top: (e.top - c.top) / c.height * 100,
                                    width: e.width / c.width * 100,
                                    height: e.height / c.height * 100
                                }
                            } catch (e) {}
                            x({
                                element: r,
                                x: d,
                                y: u,
                                rect: p
                            })
                        }, []),
                        H = (0, i.useCallback)(() => {
                            x(null)
                        }, []),
                        q = (0, i.useCallback)(e => {
                            if (!F.current) return;
                            let t = e.target;
                            if (t.closest(".".concat(c().marker)) || t.closest(".".concat(c().playPauseButton)) || t.closest(".".concat(c().refreshButton))) return;
                            if (d) {
                                T(!0), setTimeout(() => T(!1), 250);
                                return
                            }
                            let n = F.current.getBoundingClientRect(),
                                a = (e.clientX - n.left) / n.width * 100,
                                i = (e.clientY - n.top) / n.height * 100,
                                s = (null == f ? void 0 : f.element) || "element";
                            v && (D(), j(!1)), u({
                                x: a,
                                y: i,
                                element: s
                            }), h(""), setTimeout(() => {
                                var e;
                                return null === (e = z.current) || void 0 === e ? void 0 : e.focus()
                            }, 50)
                        }, [f, v, D, d]),
                        Y = () => {
                            if (!d || !p.trim()) return;
                            let e = {
                                id: Date.now().toString(),
                                x: d.x,
                                y: d.y,
                                comment: p.trim(),
                                element: d.element,
                                animationState: W.current
                            };
                            r(t => [...t, e]), u(null), h(""), g(!0)
                        },
                        K = e => {
                            r(t => t.filter(t => t.id !== e)), n.length <= 1 && g(!1)
                        },
                        X = (0, i.useCallback)(e => {
                            e.stopPropagation(), v ? (D(), j(!1)) : (R(), j(!0)), u(null)
                        }, [v, D, R]),
                        V = (0, i.useCallback)(e => {
                            e.stopPropagation(), A(e => e + 360), r([]), g(!1), u(null), h(""), v || (R(), j(!0))
                        }, [v, R]),
                        U = {
                            empty: "empty state (unfilled heart)",
                            pressed: "pressed state (scale down)",
                            pop: "pop state (burst animation)",
                            settling: "settling state (wobble)",
                            filled: "filled state (red heart)"
                        },
                        Z = n.length > 0 ? "## Visual Feedback\n\n".concat(n.map((e, t) => "### Note ".concat(t + 1, "\n**Element:** ").concat(e.element, "\n**Timing:** During ").concat(U[e.animationState], "\n**Position:** ").concat(Math.round(e.x), "%, ").concat(Math.round(e.y), '%\n**File:** src/animations/like-button/index.tsx\n**Feedback:** "').concat(e.comment, '"\n')).join("\n"), "\nPlease address this feedback while maintaining the existing interaction pattern.") : "";
                    if (E) {
                        let e = "## Visual Feedback\n\n".concat(I.map((e, t) => "### Note ".concat(t + 1, "\n**Element:** ").concat(e.element, "\n**Timing:** During ").concat(U[e.animationState], "\n**Position:** ").concat(Math.round(e.x), "%, ").concat(Math.round(e.y), '%\n**File:** src/animations/like-button/index.tsx\n**Feedback:** "').concat(e.comment, '"\n')).join("\n"), "\nPlease address this feedback while maintaining the existing interaction pattern.");
                        return (0, a.jsxs)("div", {
                            className: c().wrapper,
                            children: [(0, a.jsx)("div", {
                                className: c().demoContainer,
                                children: (0, a.jsxs)("div", {
                                    className: c().animationArea,
                                    children: [(0, a.jsx)(m, {
                                        onStateChange: N
                                    }), I.map((e, t) => (0, a.jsx)("div", {
                                        className: c().marker,
                                        style: {
                                            left: "".concat(e.x, "%"),
                                            top: "".concat(e.y, "%")
                                        },
                                        children: t + 1
                                    }, e.id))]
                                })
                            }), (0, a.jsx)("div", {
                                className: c().hint,
                                style: {
                                    whiteSpace: "nowrap"
                                },
                                children: "To try the interactive demo, view on desktop."
                            }), (0, a.jsxs)("div", {
                                className: c().outputAreaWrapper,
                                style: {
                                    marginTop: "1.5rem"
                                },
                                children: [(0, a.jsx)("span", {
                                    className: c().outputLabel,
                                    children: "Prompt Example"
                                }), (0, a.jsx)("div", {
                                    className: c().outputArea,
                                    children: e
                                })]
                            })]
                        })
                    }
                    return (0, a.jsxs)("div", {
                        className: c().wrapper,
                        children: [(0, a.jsx)("div", {
                            className: c().demoContainer,
                            children: (0, a.jsxs)(s.E.div, {
                                ref: F,
                                className: c().animationArea,
                                onClick: q,
                                onMouseMove: O,
                                onMouseLeave: H,
                                children: [(0, a.jsx)("div", {
                                    ref: B,
                                    children: (0, a.jsx)(m, {
                                        onStateChange: N
                                    }, w)
                                }), (0, a.jsx)(s.E.button, {
                                    className: c().refreshButton,
                                    onClick: V,
                                    title: "Clear annotations",
                                    disabled: 0 === n.length,
                                    animate: {
                                        rotate: S
                                    },
                                    transition: {
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 20
                                    },
                                    children: (0, a.jsx)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        children: (0, a.jsx)("path", {
                                            d: "M14.83 4.83L12.7 2.7c-.62-.62-1.7-.18-1.7.71v.66C7.06 4.56 4 7.92 4 12c0 3.64 2.43 6.71 5.77 7.68.62.18 1.23-.32 1.23-.96v-.03c0-.43-.27-.82-.68-.94C7.82 17.03 6 14.73 6 12c0-2.97 2.16-5.43 5-5.91v1.53c0 .89 1.07 1.33 1.7.71l2.13-2.08c.4-.38.4-1.02 0-1.42zm4.84 4.93c-.16-.55-.38-1.08-.66-1.59-.31-.57-1.1-.66-1.56-.2l-.01.01c-.31.31-.38.78-.17 1.16.2.37.36.76.48 1.16.12.42.51.7.94.7h.02c.65 0 1.15-.62.96-1.24zM13 18.68v.02c0 .65.62 1.14 1.24.96.55-.16 1.08-.38 1.59-.66.57-.31.66-1.1.2-1.56l-.02-.02c-.31-.31-.78-.38-1.16-.17-.37.21-.76.37-1.16.49-.41.12-.69.51-.69.94zm4.44-2.65c.46.46 1.25.37 1.56-.2.28-.51.5-1.04.67-1.59.18-.62-.31-1.24-.96-1.24h-.02c-.44 0-.82.28-.94.7-.12.4-.28.79-.48 1.17-.21.38-.13.86.17 1.16z"
                                        })
                                    })
                                }), (0, a.jsx)("button", {
                                    className: c().playPauseButton,
                                    onClick: X,
                                    title: v ? "Pause" : "Play",
                                    children: (0, a.jsx)(o.MorphingIcon, {
                                        icon: v ? "pause" : "play",
                                        size: 16
                                    })
                                }), (0, a.jsx)(l.M, {
                                    children: (null == f ? void 0 : f.rect) && (0, a.jsx)(s.E.div, {
                                        className: c().hoverHighlight,
                                        initial: {
                                            opacity: 0
                                        },
                                        animate: {
                                            opacity: 1,
                                            left: "".concat(f.rect.left, "%"),
                                            top: "".concat(f.rect.top, "%"),
                                            width: "".concat(f.rect.width, "%"),
                                            height: "".concat(f.rect.height, "%")
                                        },
                                        exit: {
                                            opacity: 0
                                        },
                                        transition: {
                                            opacity: {
                                                duration: .08
                                            },
                                            left: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            top: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            width: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            },
                                            height: {
                                                type: "spring",
                                                stiffness: 1500,
                                                damping: 60
                                            }
                                        }
                                    }, "hover-highlight")
                                }), (0, a.jsx)(l.M, {
                                    children: f && (0, a.jsx)(s.E.div, {
                                        className: c().hoverTooltip,
                                        initial: {
                                            opacity: 0,
                                            scale: .96
                                        },
                                        animate: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        exit: {
                                            opacity: 0,
                                            scale: .96
                                        },
                                        transition: {
                                            duration: .1
                                        },
                                        style: {
                                            left: "".concat(Math.min(f.x, 85), "%"),
                                            top: "".concat(Math.max(f.y - 12, 2), "%")
                                        },
                                        children: f.element
                                    }, "hover-tooltip")
                                }), (0, a.jsx)(l.M, {
                                    children: n.map((e, t) => (0, a.jsxs)(s.E.div, {
                                        className: "".concat(c().marker, " ").concat(k === e.id ? c().hovered : ""),
                                        style: {
                                            left: "".concat(e.x, "%"),
                                            top: "".concat(e.y, "%")
                                        },
                                        initial: {
                                            scale: 0,
                                            opacity: 0
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1
                                        },
                                        exit: {
                                            scale: 0,
                                            opacity: 0
                                        },
                                        transition: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 30
                                        },
                                        onMouseEnter: () => b(e.id),
                                        onMouseLeave: () => b(null),
                                        onClick: t => {
                                            t.stopPropagation(), K(e.id)
                                        },
                                        children: [t + 1, (0, a.jsx)(l.M, {
                                            children: k === e.id && (0, a.jsxs)(s.E.div, {
                                                className: c().markerTooltip,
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
                                                    y: 4
                                                },
                                                transition: {
                                                    duration: .15
                                                },
                                                children: [(0, a.jsx)("span", {
                                                    className: c().markerNote,
                                                    children: e.comment
                                                }), (0, a.jsx)("span", {
                                                    className: c().markerHint,
                                                    children: "Click to Remove"
                                                })]
                                            })
                                        })]
                                    }, e.id))
                                }), (0, a.jsx)(l.M, {
                                    children: d && (0, a.jsxs)(s.E.div, {
                                        className: c().annotationPopup,
                                        style: {
                                            left: "".concat(Math.min(Math.max(d.x, 15), 85), "%"),
                                            top: "".concat(d.y + 5, "%")
                                        },
                                        initial: {
                                            scale: .95,
                                            opacity: 0,
                                            y: 4
                                        },
                                        animate: {
                                            scale: 1,
                                            opacity: 1,
                                            y: 0,
                                            x: P ? [0, -2, 2, -2, 0] : 0
                                        },
                                        exit: {
                                            scale: .95,
                                            opacity: 0,
                                            y: 4
                                        },
                                        transition: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 35,
                                            x: P ? {
                                                duration: .25,
                                                ease: "easeInOut"
                                            } : void 0
                                        },
                                        onClick: e => e.stopPropagation(),
                                        children: [(0, a.jsx)("textarea", {
                                            ref: z,
                                            value: p,
                                            onChange: e => h(e.target.value),
                                            onKeyDown: e => {
                                                "Enter" !== e.key || e.shiftKey || (e.preventDefault(), Y()), "Escape" === e.key && (u(null), h(""))
                                            },
                                            placeholder: "What should change?",
                                            className: c().annotationInput,
                                            rows: 2
                                        }), (0, a.jsxs)("div", {
                                            className: c().annotationActions,
                                            children: [(0, a.jsx)("button", {
                                                className: c().cancelButton,
                                                onClick: () => {
                                                    u(null), h("")
                                                },
                                                children: "Cancel"
                                            }), (0, a.jsx)("button", {
                                                className: c().submitButton,
                                                onClick: Y,
                                                disabled: !p.trim(),
                                                children: "Add"
                                            })]
                                        })]
                                    })
                                })]
                            })
                        }), (0, a.jsx)("div", {
                            className: c().hint,
                            children: "Click anywhere to add feedback"
                        }), (0, a.jsx)(l.M, {
                            mode: "wait",
                            children: y && n.length > 0 && (0, a.jsxs)(s.E.div, {
                                className: c().outputAreaWrapper,
                                initial: {
                                    opacity: 0,
                                    height: 0,
                                    marginTop: 0
                                },
                                animate: {
                                    opacity: 1,
                                    height: "auto",
                                    marginTop: "1.5rem"
                                },
                                exit: {
                                    opacity: 0,
                                    height: 0,
                                    marginTop: 0
                                },
                                transition: {
                                    height: {
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 40
                                    },
                                    marginTop: {
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 40
                                    },
                                    opacity: {
                                        duration: .15
                                    }
                                },
                                children: [(0, a.jsx)("span", {
                                    className: c().outputLabel,
                                    children: "Prompt Example"
                                }), (0, a.jsx)("div", {
                                    className: c().outputArea,
                                    children: Z
                                })]
                            })
                        }), t && (0, a.jsx)("p", {
                            style: {
                                padding: "0.75rem 0 0",
                                textAlign: "center",
                                fontSize: "0.75rem",
                                color: "rgba(0, 0, 0, 0.40)"
                            },
                            children: t
                        })]
                    })
                }
        },
        95343: function(e) {
            e.exports = {
                wrapper: "styles_wrapper__WxE5f",
                demoContainer: "styles_demoContainer__OKd_T",
                animationArea: "styles_animationArea__MA2Oh",
                saveButton: "styles_saveButton__qcIt6",
                buttonLabel: "styles_buttonLabel__89slY",
                spinner: "styles_spinner__UXK_7",
                refreshButton: "styles_refreshButton__bf9Z1",
                playPauseButton: "styles_playPauseButton__40W48",
                hoverHighlight: "styles_hoverHighlight__2OGbY",
                hoverTooltip: "styles_hoverTooltip__gQ7uu",
                marker: "styles_marker__y0CUe",
                pending: "styles_pending__CUWWr",
                hovered: "styles_hovered__hJroW",
                markerTooltip: "styles_markerTooltip__IsWmh",
                markerNote: "styles_markerNote__8IXbI",
                markerHint: "styles_markerHint__eK5Wq",
                annotationPopup: "styles_annotationPopup__oMo9Y",
                annotationInput: "styles_annotationInput__MsoQW",
                annotationActions: "styles_annotationActions__UbrIp",
                cancelButton: "styles_cancelButton__GmLh4",
                submitButton: "styles_submitButton__Ed3uV",
                hint: "styles_hint__TLxAS",
                outputAreaWrapper: "styles_outputAreaWrapper__IEbO2",
                outputLabel: "styles_outputLabel__YmC1a",
                outputArea: "styles_outputArea__DXspA"
            }
        }
    }
]);