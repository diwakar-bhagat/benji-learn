(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3700], {
        53700: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                AnimationPauseDemo: function() {
                    return m
                },
                AreaSelectionDemo: function() {
                    return x
                },
                ElementClickDemo: function() {
                    return c
                },
                FeaturesDemo: function() {
                    return d
                },
                HeroDemo: function() {
                    return o
                },
                MultiSelectDemo: function() {
                    return h
                },
                SettingsDemo: function() {
                    return b
                },
                SmartIdentificationDemo: function() {
                    return v
                },
                TextSelectionDemo: function() {
                    return l
                }
            });
            var s = n(27618),
                i = n(81770);

            function o() {
                let [e, t] = (0, i.useState)(!0), [n, o] = (0, i.useState)(!0);
                (0, i.useEffect)(() => {
                    let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                        n = () => t(e.matches),
                        s = () => o("visible" === document.visibilityState);
                    return n(), s(), e.addEventListener("change", n), document.addEventListener("visibilitychange", s), () => {
                        e.removeEventListener("change", n), document.removeEventListener("visibilitychange", s)
                    }
                }, []);
                let [r, d] = (0, i.useState)(""), [l, c] = (0, i.useState)({
                    x: 280,
                    y: 180
                }), [h, x] = (0, i.useState)(!1), [m, u] = (0, i.useState)(!1), [p, g] = (0, i.useState)(!1), [b, v] = (0, i.useState)(!1), [f, j] = (0, i.useState)(!1), [w, y] = (0, i.useState)(!1), [k, N] = (0, i.useState)(!1), [C, L] = (0, i.useState)({
                    x: 20,
                    y: 82,
                    width: 68,
                    height: 33
                }), [S, M] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), [R, B] = (0, i.useState)(!1), [W, z] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), [E, T] = (0, i.useState)(!1), [I, A] = (0, i.useState)({
                    x: 0,
                    y: 0
                }), [H, F] = (0, i.useState)(!1), [D, V] = (0, i.useState)(!1), [Y, Z] = (0, i.useState)(!1), [P, O] = (0, i.useState)(""), [X, _] = (0, i.useState)("button.submit-btn"), [q, G] = (0, i.useState)({
                    x: 0,
                    y: 0
                }), [J] = (0, i.useState)("Benji's dashboard"), [K, U] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0
                }), [Q, $] = (0, i.useState)(!1), [ee, et] = (0, i.useState)({
                    x: 0,
                    y: 0
                }), [en, es] = (0, i.useState)(!1), [ei, eo] = (0, i.useState)(!1), [ea, er] = (0, i.useState)([]), [ed, el] = (0, i.useState)([]), ec = (0, i.useRef)(null), eh = (0, i.useRef)(null), ex = (0, i.useRef)({
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), em = (0, i.useRef)(null), eu = (0, i.useRef)(null), ep = (0, i.useRef)(null), eg = (0, i.useRef)(null), eb = (0, i.useRef)(null), ev = (0, i.useRef)({
                    x: 20,
                    y: 82,
                    width: 68,
                    height: 33
                }), ef = (0, i.useRef)({
                    x: 0,
                    y: 26,
                    width: 175,
                    height: 58
                }), ej = (0, i.useRef)({
                    x: 280,
                    y: 210
                }), ew = (0, i.useRef)({
                    x: 10,
                    y: 40,
                    width: 24,
                    height: 70
                }), ey = () => {
                    if (ec.current && em.current) {
                        let e = ec.current.getBoundingClientRect(),
                            t = em.current.getBoundingClientRect(),
                            n = {
                                x: e.left - t.left,
                                y: e.top - t.top,
                                width: e.width,
                                height: e.height
                            };
                        ev.current = n, L(n)
                    }
                    if (ep.current && em.current) {
                        let e = ep.current.getBoundingClientRect(),
                            t = em.current.getBoundingClientRect(),
                            n = .72 * e.width;
                        ef.current = {
                            x: e.left - t.left,
                            y: e.top - t.top,
                            width: n,
                            height: e.height
                        }
                    }
                    if (eg.current && em.current) {
                        let e = eg.current.getBoundingClientRect(),
                            t = em.current.getBoundingClientRect();
                        ej.current = {
                            x: e.right - t.left - e.height / 2,
                            y: e.top - t.top + e.height / 2
                        }
                    }
                    if (eb.current && em.current) {
                        let e = eb.current.getBoundingClientRect(),
                            t = em.current.getBoundingClientRect();
                        ew.current = {
                            x: e.left - t.left,
                            y: e.top - t.top,
                            width: e.width,
                            height: e.height
                        }
                    }
                    if (eh.current && em.current) {
                        let e = eh.current.getBoundingClientRect(),
                            t = em.current.getBoundingClientRect();
                        ex.current = {
                            x: e.left - t.left,
                            y: e.top - t.top,
                            width: e.width,
                            height: e.height
                        }
                    }
                };
                (0, i.useEffect)(() => {
                    let e = setTimeout(ey, 100);
                    return window.addEventListener("resize", ey), () => {
                        clearTimeout(e), window.removeEventListener("resize", ey)
                    }
                }, []);
                let ek = "Change to primary style",
                    eN = "Add hover states",
                    eC = e => e ? '## Page Feedback\n\n### 1. button.export-btn\nChange to primary style\n\n### 2. Metrics cards\nAdd hover states\n\n### 3. "'.concat(J, '"\nMake this more prominent') : '## Page Feedback\n\n### 1. button.export-btn\nChange to primary style\n\n### 2. Sidebar icons\nAdd hover states\n\n### 3. "'.concat(J, '"\nMake this more prominent');
                return (0, i.useEffect)(() => {
                    let t = !1,
                        s = () => {
                            d(""), c({
                                x: 400,
                                y: 180
                            }), x(!1), u(!1), g(!1), v(!1), j(!1), y(!1), N(!1), M({
                                visible: !1,
                                x: 0,
                                y: 0,
                                width: 0,
                                height: 0
                            }), B(!1), z({
                                visible: !1,
                                x: 0,
                                y: 0,
                                width: 0,
                                height: 0
                            }), T(!1), F(!1), V(!1), Z(!1), O(""), _("button.submit-btn"), G({
                                x: 0,
                                y: 0
                            }), U({
                                visible: !1,
                                x: 0,
                                y: 0,
                                width: 0
                            }), $(!1), es(!1), eo(window.innerWidth <= 640), er([]), el([])
                        },
                        i = async () => {
                            var e, n, i;
                            s();
                            let o = window.innerWidth <= 640;
                            if (eo(o), t || (await a(600), t)) return;
                            let r = ej.current;
                            if (c({
                                    x: r.x,
                                    y: r.y
                                }), await a(400), t || (u(!0), await a(300), t) || (g(!0), await a(100), t) || (g(!1), u(!1), x(!0), await a(400), t) || (N(!0), await a(200), t)) return;
                            let l = ev.current;
                            if (c({
                                    x: l.x + l.width / 2,
                                    y: l.y + l.height / 2
                                }), await a(500), t || (v(!0), await a(400), t) || (v(!1), await a(100), t)) return;
                            let h = (null === (e = em.current) || void 0 === e ? void 0 : e.offsetWidth) || 300;
                            if (G({
                                    x: Math.min(Math.max(100, l.x + l.width / 2 - 80), h - 100),
                                    y: l.y + l.height + 7
                                }), j(!0), await a(300), t) return;
                            for (let e = 0; e <= ek.length; e++) {
                                if (t) return;
                                d(ek.slice(0, e)), await a(35)
                            }
                            if (t || (await a(300), t) || (j(!1), await a(200), t) || (y(!0), await a(600), t)) return;
                            if (o) {
                                let e = ef.current,
                                    n = e.x - 2,
                                    s = e.y + e.height / 2;
                                if (c({
                                        x: n,
                                        y: s
                                    }), await a(400), t) return;
                                B(!0);
                                let o = e.x + e.width,
                                    r = e.y + e.height + 2;
                                M({
                                    visible: !0,
                                    x: n,
                                    y: e.y - 2,
                                    width: 0,
                                    height: 0
                                });
                                for (let i = 1; i <= 12; i++) {
                                    if (t) return;
                                    let r = i / 12,
                                        d = n + (o - n) * r;
                                    c({
                                        x: d,
                                        y: s
                                    }), M({
                                        visible: !0,
                                        x: e.x - 2,
                                        y: e.y - 2,
                                        width: d - n,
                                        height: e.height + 4
                                    }), r > .2 && el(e => e.includes(0) ? e : [...e, 0]), r > .5 && el(e => e.includes(1) ? e : [...e, 1]), r > .8 && el(e => e.includes(2) ? e : [...e, 2]), await a(25)
                                }
                                if (t || (await a(150), t)) return;
                                B(!1), M({
                                    visible: !1,
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                }), el([]), z({
                                    visible: !0,
                                    x: e.x - 2,
                                    y: e.y - 2,
                                    width: e.width + 2,
                                    height: e.height + 4
                                }), _("Metrics cards"), d("");
                                let l = (null === (i = em.current) || void 0 === i ? void 0 : i.offsetWidth) || 300;
                                if (G({
                                        x: Math.min(e.x + e.width / 2, l - 100),
                                        y: r + 7
                                    }), j(!0), await a(250), t) return;
                                let h = "Add hover states";
                                for (let e = 0; e <= h.length; e++) {
                                    if (t) return;
                                    d(h.slice(0, e)), await a(30)
                                }
                                if (t || (await a(250), t) || (j(!1), await a(150), t) || (A({
                                        x: o,
                                        y: e.y + e.height / 2
                                    }), T(!0), await a(300), t)) return
                            } else {
                                let e = ew.current,
                                    n = e.x + e.width + 2,
                                    s = e.y + e.height + 2;
                                if (c({
                                        x: n,
                                        y: s
                                    }), await a(500), t) return;
                                B(!0);
                                let i = e.x - 2,
                                    o = e.y - 2;
                                M({
                                    visible: !0,
                                    x: n,
                                    y: s,
                                    width: 0,
                                    height: 0
                                });
                                for (let e = 1; e <= 16; e++) {
                                    if (t) return;
                                    let r = e / 16,
                                        d = n + (i - n) * r,
                                        l = s + (o - s) * r;
                                    c({
                                        x: d,
                                        y: l
                                    }), M({
                                        visible: !0,
                                        x: Math.min(n, d),
                                        y: Math.min(s, l),
                                        width: Math.abs(d - n),
                                        height: Math.abs(l - s)
                                    }), r > .25 && er(e => e.includes(2) ? e : [...e, 2]), r > .5 && er(e => e.includes(1) ? e : [...e, 1]), r > .75 && er(e => e.includes(0) ? e : [...e, 0]), await a(25)
                                }
                                if (t || (await a(200), t) || (B(!1), M({
                                        visible: !1,
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }), er([]), z({
                                        visible: !0,
                                        x: Math.min(n, i),
                                        y: Math.min(s, o),
                                        width: Math.abs(i - n),
                                        height: Math.abs(o - s)
                                    }), _("Sidebar icons"), d(""), G({
                                        x: i + 110,
                                        y: (s + o) / 2 - 40
                                    }), j(!0), await a(300), t)) return;
                                for (let e = 0; e <= eN.length; e++) {
                                    if (t) return;
                                    d(eN.slice(0, e)), await a(35)
                                }
                                if (t || (await a(300), t) || (j(!1), await a(200), t) || (A({
                                        x: n,
                                        y: o
                                    }), T(!0), await a(400), t)) return
                            }
                            let m = ex.current,
                                p = m.x,
                                b = m.x + m.width,
                                f = m.y + m.height / 2;
                            if (N(!1), es(!0), c({
                                    x: p,
                                    y: f
                                }), await a(500), t) return;
                            B(!0), U({
                                visible: !0,
                                x: p,
                                y: m.y,
                                width: 0
                            });
                            for (let e = 1; e <= 12; e++) {
                                if (t) return;
                                let n = p + e / 12 * (b - p);
                                c({
                                    x: n,
                                    y: f
                                }), U({
                                    visible: !0,
                                    x: p,
                                    y: m.y - 2,
                                    width: n - p
                                }), await a(30)
                            }
                            if (t || (await a(200), t) || (B(!1), _('"'.concat(J, '"')), d(""), G({
                                    x: Math.min(Math.max(100, (p + b) / 2), ((null === (n = em.current) || void 0 === n ? void 0 : n.offsetWidth) || 300) - 100),
                                    y: m.y + m.height + 7
                                }), j(!0), await a(300), t)) return;
                            let w = "Make this more prominent";
                            for (let e = 0; e <= w.length; e++) {
                                if (t) return;
                                d(w.slice(0, e)), await a(35)
                            }
                            if (t || (await a(300), t) || (j(!1), await a(200), t) || (et({
                                    x: b + 2,
                                    y: m.y + m.height / 2
                                }), $(!0), U({
                                    visible: !1,
                                    x: 0,
                                    y: 0,
                                    width: 0
                                }), es(!1), N(!0), await a(400), t)) return;
                            let k = 400,
                                C = 222;
                            if (eu.current && em.current) {
                                let e = eu.current.getBoundingClientRect(),
                                    t = em.current.getBoundingClientRect();
                                k = e.left - t.left + e.width / 2, C = e.top - t.top + e.height / 2
                            }
                            if (c({
                                    x: k,
                                    y: C
                                }), await a(350), t || (N(!1), V(!0), await a(400), t) || (V(!1), F(!0), await a(400), t) || (Z(!0), await a(600), t)) return;
                            let L = eC(o).split("\n"),
                                S = "";
                            for (let e of L) {
                                if (t) return;
                                O((S += e + "\n").trim()), await a(80)
                            }!t && (await a(800), t || (y(!1), T(!1), $(!1), z({
                                visible: !1,
                                x: 0,
                                y: 0,
                                width: 0,
                                height: 0
                            }), F(!1), V(!1), Z(!1), x(!1), N(!1), await a(400)))
                        };
                    if (e) {
                        s(), Z(!0), O(eC(window.innerWidth <= 640));
                        return
                    }
                    if (n) return (async () => {
                        for (; !t;) await i()
                    })(), () => {
                        t = !0
                    }
                }, [e, n]), (0, s.jsxs)("div", {
                    className: "hero-demo-container".concat(e ? " reduced-motion" : ""),
                    children: [(0, s.jsx)("style", {
                        suppressHydrationWarning: !0,
                        children: '\n        .hero-demo-container {\n          position: relative;\n          width: 100%;\n          margin: 1.5rem 0 2rem;\n        }\n\n        .hero-demo-browser {\n          position: relative;\n          width: 100%;\n          height: 300px;\n          background: #F6F5F4;\n          border-radius: 12px;\n          overflow: hidden;\n          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 4px 16px rgba(0, 0, 0, 0.08);\n        }\n\n        .hero-demo-browser-bar {\n          display: flex;\n          align-items: center;\n          gap: 6px;\n          padding: 10px 12px;\n          background: #fff;\n          border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n        }\n\n        .hero-demo-dot {\n          width: 8px;\n          height: 8px;\n          border-radius: 50%;\n        }\n\n        .hero-demo-dot.red { background: #ff5f57; }\n        .hero-demo-dot.yellow { background: #febc2e; }\n        .hero-demo-dot.green { background: #28c840; }\n\n        .hero-demo-url-bar {\n          flex: 1;\n          margin-left: 8px;\n          padding: 4px 10px;\n          background: rgba(0, 0, 0, 0.04);\n          border-radius: 6px;\n          font-size: 10px;\n          color: rgba(0, 0, 0, 0.4);\n          font-family: system-ui, -apple-system, sans-serif;\n        }\n\n        .hero-demo-content {\n          position: relative;\n          height: calc(100% - 38px);\n          display: flex;\n          overflow: hidden;\n        }\n\n        /* Sidebar - narrow icon-only */\n        .hero-demo-sidebar {\n          width: 44px;\n          background: #fff;\n          border-right: 1px solid rgba(0, 0, 0, 0.06);\n          padding: 12px 0;\n          display: flex;\n          flex-direction: column;\n          align-items: center;\n          gap: 8px;\n          flex-shrink: 0;\n        }\n\n        .hero-demo-sidebar-logo {\n          width: 20px;\n          height: 20px;\n          background: rgba(0, 0, 0, 0.1);\n          border-radius: 5px;\n          margin-bottom: 8px;\n        }\n\n        .hero-demo-sidebar-icon {\n          width: 16px;\n          height: 16px;\n          background: rgba(0, 0, 0, 0.08);\n          border-radius: 4px;\n        }\n\n        .hero-demo-sidebar-icon.active {\n          background: rgba(0, 0, 0, 0.15);\n        }\n\n        .hero-demo-sidebar-icon.selected {\n          box-shadow: 0 0 0 2px #22c55e;\n          background: rgba(34, 197, 94, 0.15);\n        }\n\n        .hero-demo-sidebar-icon.circle {\n          border-radius: 50%;\n        }\n\n        .hero-demo-sidebar-icons {\n          display: flex;\n          flex-direction: column;\n          gap: 8px;\n        }\n\n        .hero-demo-sidebar-bottom {\n          margin-top: auto;\n        }\n\n        /* Main content area */\n        .hero-demo-main {\n          flex: 1;\n          padding: 14px;\n          display: flex;\n          flex-direction: column;\n          gap: 10px;\n          position: relative;\n          overflow: hidden;\n        }\n\n        /* Header row */\n        .hero-demo-header {\n          display: flex;\n          align-items: center;\n          justify-content: space-between;\n        }\n\n        .hero-demo-header-left {\n          display: flex;\n          align-items: center;\n          gap: 8px;\n        }\n\n        .hero-demo-logo {\n          width: 18px;\n          height: 18px;\n          background: linear-gradient(135deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.08) 100%);\n          border-radius: 5px;\n        }\n\n        .hero-demo-title-text {\n          font-size: 11px;\n          font-weight: 500;\n          color: rgba(0, 0, 0, 0.5);\n          font-family: system-ui, -apple-system, sans-serif;\n        }\n\n        .hero-demo-button {\n          width: 55px;\n          height: 26px;\n          background: rgba(0, 0, 0, 0.08);\n          border-radius: 5px;\n        }\n\n        .hero-demo-avatar {\n          width: 28px;\n          height: 28px;\n          border-radius: 50%;\n          background: rgba(0, 0, 0, 0.1);\n          flex-shrink: 0;\n        }\n\n        /* Metrics row */\n        .hero-demo-metrics {\n          display: flex;\n          gap: 12px;\n        }\n\n        .hero-demo-metric {\n          flex: 1;\n          background: white;\n          border-radius: 8px;\n          padding: 12px;\n          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n          transition: box-shadow 0.15s ease, background 0.15s ease;\n        }\n\n        .hero-demo-metric.selected {\n          box-shadow: 0 0 0 2px #22c55e;\n          background: rgba(34, 197, 94, 0.04);\n        }\n\n        .hero-demo-metric-label {\n          width: 45px;\n          height: 5px;\n          background: rgba(0, 0, 0, 0.08);\n          border-radius: 2px;\n          margin-bottom: 8px;\n        }\n\n        .hero-demo-metric-value {\n          width: 50px;\n          height: 18px;\n          background: rgba(0, 0, 0, 0.1);\n          border-radius: 3px;\n        }\n\n        .hero-demo-metric-value.wide {\n          width: 65px;\n        }\n\n        /* Table */\n        .hero-demo-table {\n          flex: 1;\n          background: white;\n          border-radius: 8px;\n          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n          overflow: hidden;\n        }\n\n        .hero-demo-table-header {\n          display: flex;\n          padding: 10px 14px;\n          border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n          gap: 20px;\n        }\n\n        .hero-demo-th {\n          height: 6px;\n          background: rgba(0, 0, 0, 0.1);\n          border-radius: 2px;\n        }\n\n        .hero-demo-table-row {\n          display: flex;\n          padding: 12px 14px;\n          border-bottom: 1px solid rgba(0, 0, 0, 0.04);\n          gap: 20px;\n          align-items: center;\n        }\n\n        .hero-demo-td {\n          height: 7px;\n          background: rgba(0, 0, 0, 0.06);\n          border-radius: 2px;\n        }\n\n        .hero-demo-td-pill {\n          width: 48px;\n          height: 18px;\n          background: rgba(0, 0, 0, 0.04);\n          border-radius: 9px;\n        }\n\n        .hero-demo-button-highlight {\n          position: absolute;\n          border: 2px solid rgba(59, 130, 246, 0.7);\n          border-radius: 8px;\n          background: transparent;\n          opacity: 0;\n          transform: scale(0.98);\n          transition: opacity 0.12s ease-out, transform 0.12s ease-out;\n          pointer-events: none;\n          box-sizing: border-box;\n        }\n\n        .hero-demo-button-highlight.visible {\n          opacity: 1;\n          transform: scale(1);\n        }\n\n        /* Drag selection box - dashed style like FeaturesDemo */\n        .hero-demo-drag-box {\n          position: absolute;\n          border: 1.5px dashed #22c55e;\n          border-radius: 8px;\n          background: rgba(34, 197, 94, 0.08);\n          pointer-events: none;\n          z-index: 45;\n        }\n\n        /* Area outline - stays visible after drag */\n        .hero-demo-area-outline {\n          position: absolute;\n          border: 2px dashed #22c55e;\n          border-radius: 8px;\n          opacity: 0;\n          transition: opacity 0.15s ease;\n          pointer-events: none;\n          background: rgba(34, 197, 94, 0.05);\n          z-index: 44;\n        }\n\n        .hero-demo-area-outline.visible {\n          opacity: 1;\n        }\n\n        /* Cursor */\n        .hero-demo-cursor {\n          position: absolute;\n          pointer-events: none;\n          z-index: 100;\n          transition: left 0.35s cubic-bezier(0.4, 0, 0.2, 1), top 0.35s cubic-bezier(0.4, 0, 0.2, 1);\n          display: grid;\n        }\n\n        .hero-demo-cursor.dragging {\n          transition: none;\n        }\n\n        .hero-demo-cursor.dragging * {\n          transition: none !important;\n        }\n\n        .hero-demo-cursor-pointer,\n        .hero-demo-cursor-crosshair,\n        .hero-demo-cursor-ibeam {\n          grid-area: 1 / 1;\n          transform: scale(1);\n          transform-origin: top left;\n          transition: transform 0.2s ease, opacity 0.2s ease;\n        }\n\n        .hero-demo-cursor-pointer.hidden {\n          transform: scale(0);\n          opacity: 0;\n        }\n\n        .hero-demo-cursor-crosshair.hidden {\n          transform: scale(0);\n          opacity: 0;\n        }\n\n        .hero-demo-cursor-ibeam.hidden {\n          transform: scale(0);\n          opacity: 0;\n        }\n\n        .hero-demo-cursor-ibeam {\n          transform-origin: center center;\n        }\n\n        .hero-demo-cursor svg {\n          display: block;\n          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));\n        }\n\n        /* Toolbar - dark mode */\n        .hero-demo-toolbar {\n          position: absolute;\n          bottom: 12px;\n          right: 12px;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          background: #1a1a1a;\n          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25), 0 4px 16px rgba(0, 0, 0, 0.15);\n          transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), transform 0.36s cubic-bezier(0.19, 1, 0.22, 1), background 0.15s ease;\n          width: 36px;\n          height: 36px;\n          border-radius: 18px;\n        }\n\n        .hero-demo-toolbar.hovered:not(.expanded) {\n          background: #2a2a2a;\n        }\n\n        .hero-demo-toolbar.clicking:not(.expanded) {\n          background: #333;\n          transform: scale(0.95);\n        }\n\n        .hero-demo-toolbar.expanded {\n          width: 200px;\n        }\n\n        /* One persistent end-cap icon, matching ToolbarToggleIcon in the package. */\n        .hero-demo-toolbar-icon {\n          position: absolute;\n          top: 0;\n          right: 0;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          width: 36px;\n          height: 36px;\n          color: rgba(255, 255, 255, 0.85);\n        }\n\n        .hero-demo-toolbar-icon svg { overflow: visible; }\n        .hero-demo-toolbar-icon path {\n          transform-box: fill-box;\n          transform-origin: center;\n          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;\n        }\n        .hero-demo-toggle-top,\n        .hero-demo-toggle-middle { vector-effect: non-scaling-stroke; }\n        .hero-demo-toolbar-icon .hero-demo-toggle-bottom { transform-origin: left center; }\n        .expanded .hero-demo-toggle-top { transform: translateY(5.25px) rotate(45deg) scaleX(1.1422494); }\n        .expanded .hero-demo-toggle-middle { transform: translateX(3.5px) rotate(-45deg) scaleX(2.4748737); }\n        .expanded .hero-demo-toggle-bottom { transform: scaleX(0); opacity: 0; }\n        .expanded .hero-demo-toggle-sparkle { transform: scale(0); opacity: 0; }\n\n        .hero-demo-toolbar-buttons {\n          position: absolute;\n          right: 4px;\n          top: 4px;\n          display: flex;\n          align-items: center;\n          gap: 3px;\n          pointer-events: none;\n          opacity: 0;\n          filter: blur(6px);\n          transform: scale(0.4);\n          transform-origin: right center;\n          transition: filter 0.14s ease-out, opacity 0.14s ease-out, transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);\n        }\n\n        .hero-demo-toolbar.expanded .hero-demo-toolbar-buttons {\n          opacity: 1;\n          filter: blur(0);\n          transform: scale(1);\n          transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease-out, transform 0.42s cubic-bezier(0.19, 1, 0.22, 1);\n        }\n\n        @media (prefers-reduced-motion: reduce) {\n          .hero-demo-toolbar,\n          .hero-demo-toolbar-icon path,\n          .hero-demo-toolbar-buttons,\n          .hero-demo-toolbar.expanded .hero-demo-toolbar-buttons { transition: none; }\n          .hero-demo-toolbar-buttons { filter: none; transform: none; }\n        }\n\n        .hero-demo-toolbar-btn {\n          flex-shrink: 0;\n          width: 28px;\n          height: 28px;\n          border-radius: 50%;\n          background: transparent;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          color: rgba(255, 255, 255, 0.85);\n          transition: color 0.2s ease, background-color 0.2s ease, opacity 0.2s ease;\n        }\n\n        .hero-demo-toolbar-btn.active {\n          color: #3b82f6;\n          background-color: rgba(59, 130, 246, 0.25);\n        }\n\n        .hero-demo-toolbar-btn.hovered {\n          background-color: rgba(255, 255, 255, 0.1);\n        }\n\n        .hero-demo-toolbar-btn.disabled {\n          opacity: 0.35;\n        }\n\n        .hero-demo-toolbar-divider {\n          width: 1px;\n          height: 12px;\n          background: rgba(255, 255, 255, 0.15);\n          margin: 0 2px;\n        }\n\n        /* Popup - dark mode */\n        .hero-demo-popup {\n          position: absolute;\n          width: 200px;\n          padding: 10px 12px 12px;\n          background: #1a1a1a;\n          border-radius: 14px;\n          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n          opacity: 0;\n          transform: translate(-50%, 0) scale(0.95) translateY(4px);\n          transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);\n          z-index: 50;\n        }\n\n        .hero-demo-popup.visible {\n          opacity: 1;\n          transform: translate(-50%, 0) scale(1) translateY(0);\n        }\n\n        .hero-demo-popup-header {\n          font-size: 10px;\n          font-weight: 500;\n          color: rgba(255, 255, 255, 0.5);\n          margin-bottom: 6px;\n          font-family: system-ui, -apple-system, sans-serif;\n        }\n\n        .hero-demo-popup-input {\n          width: 100%;\n          height: 40px;\n          padding: 6px 8px;\n          background: rgba(255, 255, 255, 0.06);\n          border: 1px solid rgba(255, 255, 255, 0.1);\n          border-radius: 6px;\n          font-size: 11px;\n          color: #fff;\n          font-family: system-ui, -apple-system, sans-serif;\n          line-height: 1.4;\n          box-sizing: border-box;\n        }\n\n        .hero-demo-popup-actions {\n          display: flex;\n          justify-content: flex-end;\n          gap: 5px;\n          margin-top: 6px;\n        }\n\n        .hero-demo-popup-btn {\n          padding: 5px 12px;\n          font-size: 10px;\n          font-weight: 500;\n          border-radius: 14px;\n          font-family: system-ui, -apple-system, sans-serif;\n        }\n\n        .hero-demo-popup-btn.cancel {\n          background: transparent;\n          color: rgba(255, 255, 255, 0.5);\n        }\n\n        .hero-demo-popup-btn.submit {\n          background: #3b82f6;\n          color: white;\n        }\n\n        .hero-demo-popup-btn.submit.green {\n          background: #22c55e;\n        }\n\n        .hero-demo-popup-btn.submit.orange {\n          background: #f59e0b;\n        }\n\n        /* Marker - matches real marker */\n        .hero-demo-marker {\n          position: absolute;\n          width: 22px;\n          height: 22px;\n          background: #3b82f6;\n          color: white;\n          border-radius: 50%;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          font-size: 11px;\n          font-weight: 600;\n          font-family: system-ui, -apple-system, sans-serif;\n          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);\n          opacity: 0;\n          transform: translate(-50%, -50%) scale(0.3);\n          transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);\n          z-index: 40;\n        }\n\n        .hero-demo-marker.visible {\n          opacity: 1;\n          transform: translate(-50%, -50%) scale(1);\n        }\n\n        .hero-demo-marker.green {\n          background: #34c759;\n          border-radius: 6px;\n          width: 26px;\n          height: 26px;\n        }\n\n        .hero-demo-marker.orange {\n          background: #f59e0b;\n        }\n\n        /* Text selection highlight */\n        .hero-demo-text-selection {\n          position: absolute;\n          background: rgba(59, 130, 246, 0.25);\n          border-radius: 2px;\n          pointer-events: none;\n          z-index: 35;\n          height: 16px;\n        }\n\n        /* Browser fades when terminal appears */\n        .hero-demo-browser {\n          transition: opacity 0.3s ease;\n        }\n\n        .hero-demo-browser.faded {\n          opacity: 0.4;\n        }\n\n        /* Copied output */\n        .hero-demo-terminal {\n          position: absolute;\n          top: 20px;\n          right: 25px;\n          width: 340px;\n          height: 280px;\n          background: #fff;\n          border-radius: 10px;\n          overflow: hidden;\n          border: 1px solid rgba(0, 0, 0, 0.09);\n          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);\n          opacity: 0;\n          transform: translateY(8px) scale(0.98);\n          transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n          z-index: 60;\n        }\n\n        .hero-demo-terminal.visible {\n          opacity: 1;\n          transform: translateY(0) scale(1);\n        }\n\n        .hero-demo-terminal-bar {\n          display: flex;\n          align-items: center;\n          gap: 6px;\n          padding: 10px 12px;\n          background: #fff;\n          border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n        }\n\n        .hero-demo-terminal-dot {\n          width: 8px;\n          height: 8px;\n          border-radius: 50%;\n        }\n\n        .hero-demo-terminal-dot.red { background: #ff5f57; }\n        .hero-demo-terminal-dot.yellow { background: #febc2e; }\n        .hero-demo-terminal-dot.green { background: #28c840; }\n\n        .hero-demo-terminal-title {\n          flex: 1;\n          text-align: left;\n          font-size: 11px;\n          font-weight: 600;\n          color: rgba(0, 0, 0, 0.85);\n          font-family: system-ui, -apple-system, sans-serif;\n          margin-right: 36px;\n        }\n\n        .hero-demo-terminal-content {\n          padding: 12px 14px;\n          font-family: "SF Mono", "SFMono-Regular", ui-monospace, Consolas, monospace;\n          font-size: 10px;\n          line-height: 1.6;\n          color: rgba(0, 0, 0, 0.7);\n          white-space: pre-wrap;\n          overflow: hidden;\n        }\n\n        .hero-demo-terminal-welcome {\n          margin-bottom: 8px;\n        }\n\n        /* Mobile responsive */\n        @media (max-width: 640px) {\n          .hero-demo-browser {\n            height: 260px;\n            border-radius: 10px;\n          }\n\n          .hero-demo-browser-bar {\n            padding: 8px 10px;\n          }\n\n          .hero-demo-dot {\n            width: 6px;\n            height: 6px;\n          }\n\n          .hero-demo-url-bar {\n            font-size: 9px;\n            padding: 3px 8px;\n          }\n\n          .hero-demo-sidebar {\n            display: none;\n          }\n\n          .hero-demo-main {\n            padding: 12px;\n            gap: 10px;\n          }\n\n          .hero-demo-logo {\n            width: 14px;\n            height: 14px;\n          }\n\n          .hero-demo-title-text {\n            font-size: 10px;\n          }\n\n          .hero-demo-button {\n            width: 45px;\n            height: 22px;\n          }\n\n          .hero-demo-avatar {\n            width: 22px;\n            height: 22px;\n          }\n\n          .hero-demo-metrics {\n            gap: 8px;\n          }\n\n          .hero-demo-metric {\n            padding: 10px;\n          }\n\n          .hero-demo-metric-label {\n            width: 35px;\n            height: 4px;\n            margin-bottom: 6px;\n          }\n\n          .hero-demo-metric-value {\n            width: 40px;\n            height: 14px;\n          }\n\n          .hero-demo-table-header {\n            padding: 8px 10px;\n            gap: 14px;\n          }\n\n          .hero-demo-th {\n            height: 5px;\n          }\n\n          .hero-demo-table-row {\n            padding: 10px;\n            gap: 14px;\n          }\n\n          .hero-demo-td {\n            height: 6px;\n          }\n\n          .hero-demo-td-pill {\n            width: 38px;\n            height: 14px;\n          }\n\n          .hero-demo-toolbar {\n            width: 28px;\n            height: 28px;\n            border-radius: 14px;\n            bottom: 8px;\n            right: 8px;\n          }\n\n          .hero-demo-toolbar.expanded { width: 165px; }\n          .hero-demo-toolbar-icon { width: 28px; height: 28px; }\n          .hero-demo-toolbar-icon svg { width: 16px; height: 16px; }\n          .hero-demo-toolbar-buttons { top: 3px; right: 3px; }\n\n          .hero-demo-toolbar-btn {\n            width: 22px;\n            height: 22px;\n          }\n\n          .hero-demo-toolbar-btn svg {\n            width: 13px;\n            height: 13px;\n          }\n\n          .hero-demo-toolbar-divider {\n            height: 16px;\n            margin: 0 4px;\n          }\n\n          .hero-demo-popup {\n            width: 190px;\n            padding: 8px 10px 10px;\n            border-radius: 12px;\n          }\n\n          .hero-demo-popup-header {\n            font-size: 9px;\n          }\n\n          .hero-demo-popup-input {\n            height: 32px;\n            font-size: 9px;\n          }\n\n          .hero-demo-popup-btn {\n            padding: 4px 10px;\n            font-size: 9px;\n          }\n\n          .hero-demo-marker {\n            width: 18px;\n            height: 18px;\n            font-size: 10px;\n          }\n\n          .hero-demo-marker.green {\n            width: 22px;\n            height: 22px;\n          }\n\n          .hero-demo-marker.orange {\n            width: 18px;\n            height: 18px;\n          }\n\n          .hero-demo-terminal {\n            top: 10px;\n            right: 10px;\n            left: 10px;\n            width: auto;\n            height: 240px;\n            border-radius: 8px;\n          }\n\n          .hero-demo-terminal-bar {\n            padding: 10px 12px;\n          }\n\n          .hero-demo-terminal-dot {\n            width: 10px;\n            height: 10px;\n          }\n\n          .hero-demo-terminal-title {\n            font-size: 11px;\n            margin-right: 30px;\n          }\n\n          .hero-demo-terminal-content {\n            padding: 10px 12px;\n            font-size: 9px;\n          }\n        }\n      '
                    }), (0, s.jsxs)("div", {
                        "aria-hidden": "true",
                        className: "hero-demo-browser ".concat(Y ? "faded" : ""),
                        children: [(0, s.jsxs)("div", {
                            className: "hero-demo-browser-bar",
                            children: [(0, s.jsx)("div", {
                                className: "hero-demo-dot red"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-dot yellow"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-dot green"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-url-bar",
                                children: "localhost:3000"
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "hero-demo-content",
                            ref: em,
                            children: [(0, s.jsxs)("div", {
                                className: "hero-demo-sidebar",
                                children: [(0, s.jsx)("div", {
                                    className: "hero-demo-sidebar-logo"
                                }), (0, s.jsxs)("div", {
                                    className: "hero-demo-sidebar-icons",
                                    ref: eb,
                                    children: [(0, s.jsx)("div", {
                                        className: "hero-demo-sidebar-icon ".concat(ea.includes(0) ? "selected" : "")
                                    }), (0, s.jsx)("div", {
                                        className: "hero-demo-sidebar-icon active ".concat(ea.includes(1) ? "selected" : "")
                                    }), (0, s.jsx)("div", {
                                        className: "hero-demo-sidebar-icon ".concat(ea.includes(2) ? "selected" : "")
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: "hero-demo-sidebar-bottom",
                                    children: (0, s.jsx)("div", {
                                        className: "hero-demo-sidebar-icon circle"
                                    })
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "hero-demo-main",
                                children: [(0, s.jsxs)("div", {
                                    className: "hero-demo-header",
                                    children: [(0, s.jsxs)("div", {
                                        className: "hero-demo-header-left",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-logo"
                                        }), (0, s.jsx)("span", {
                                            className: "hero-demo-title-text",
                                            ref: eh,
                                            children: J
                                        })]
                                    }), (0, s.jsx)("div", {
                                        className: "hero-demo-button",
                                        ref: ec
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "hero-demo-metrics",
                                    ref: ep,
                                    children: [(0, s.jsxs)("div", {
                                        className: "hero-demo-metric ".concat(ed.includes(0) ? "selected" : ""),
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-metric-label"
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-metric-value"
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-metric ".concat(ed.includes(1) ? "selected" : ""),
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-metric-label",
                                            style: {
                                                width: 55
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-metric-value wide"
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-metric ".concat(ed.includes(2) ? "selected" : ""),
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-metric-label",
                                            style: {
                                                width: 38
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-metric-value",
                                            style: {
                                                width: 40
                                            }
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "hero-demo-table",
                                    children: [(0, s.jsxs)("div", {
                                        className: "hero-demo-table-header",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-th",
                                            style: {
                                                width: 60
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-th",
                                            style: {
                                                width: 45
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-th",
                                            style: {
                                                width: 40
                                            }
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-table-row",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 70
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 50
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td-pill"
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-table-row",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 55
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 42
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td-pill",
                                            style: {
                                                width: 42
                                            }
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-table-row",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 62
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td",
                                            style: {
                                                width: 38
                                            }
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-td-pill"
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    ref: eg,
                                    className: "hero-demo-toolbar ".concat(h ? "expanded" : "", " ").concat(m ? "hovered" : "", " ").concat(p ? "clicking" : ""),
                                    children: [(0, s.jsx)("div", {
                                        className: "hero-demo-toolbar-icon",
                                        children: (0, s.jsxs)("svg", {
                                            width: "20",
                                            height: "20",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "1.5",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round",
                                            "aria-hidden": "true",
                                            children: [(0, s.jsx)("path", {
                                                className: "hero-demo-toggle-top",
                                                d: "M5.5 6.75H18.5"
                                            }), (0, s.jsx)("path", {
                                                className: "hero-demo-toggle-middle",
                                                d: "M5.5 12H11.5"
                                            }), (0, s.jsx)("path", {
                                                className: "hero-demo-toggle-bottom",
                                                d: "M5.5 17.25H9.25"
                                            }), (0, s.jsx)("path", {
                                                className: "hero-demo-toggle-sparkle",
                                                d: "M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z"
                                            })]
                                        })
                                    }), (0, s.jsxs)("div", {
                                        className: "hero-demo-toolbar-buttons",
                                        children: [(0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-btn",
                                            children: (0, s.jsxs)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M8 6L8 18",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M16 18L16 6",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                })]
                                            })
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-btn",
                                            children: (0, s.jsxs)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })]
                                            })
                                        }), (0, s.jsx)("div", {
                                            ref: eu,
                                            className: "hero-demo-toolbar-btn ".concat(H ? "active" : "", " ").concat(D ? "hovered" : ""),
                                            children: H ? (0, s.jsx)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: (0, s.jsx)("path", {
                                                    d: "M5 12L10 17L19 7",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                })
                                            }) : (0, s.jsxs)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5"
                                                }), (0, s.jsx)("path", {
                                                    d: "M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                })]
                                            })
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-btn",
                                            children: (0, s.jsxs)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M10 11.5L10.125 15.5",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M14 11.5L13.87 15.5",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M9 7.5V6.25C9 5.42157 9.67157 4.75 10.5 4.75H13.5C14.3284 4.75 15 5.42157 15 6.25V7.5",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M5.5 7.75H18.5",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                }), (0, s.jsx)("path", {
                                                    d: "M6.75 7.75L7.11691 16.189C7.16369 17.2649 7.18708 17.8028 7.41136 18.2118C7.60875 18.5717 7.91211 18.8621 8.28026 19.0437C8.69854 19.25 9.23699 19.25 10.3139 19.25H13.6861C14.763 19.25 15.3015 19.25 15.7197 19.0437C16.0879 18.8621 16.3912 18.5717 16.5886 18.2118C16.8129 17.8028 16.8363 17.2649 16.8831 16.189L17.25 7.75",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                })]
                                            })
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-btn",
                                            children: (0, s.jsxs)("svg", {
                                                width: "18",
                                                height: "18",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                children: [(0, s.jsx)("path", {
                                                    d: "M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round"
                                                }), (0, s.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "2.5",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.5"
                                                })]
                                            })
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-divider"
                                        }), (0, s.jsx)("div", {
                                            className: "hero-demo-toolbar-btn",
                                            "aria-hidden": "true"
                                        })]
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-button-highlight ".concat(b ? "visible" : ""),
                                style: {
                                    top: C.y - 4,
                                    left: C.x - 4,
                                    width: C.width + 8,
                                    height: C.height + 8
                                }
                            }), S.visible && (0, s.jsx)("div", {
                                className: "hero-demo-drag-box",
                                style: {
                                    left: S.x,
                                    top: S.y,
                                    width: S.width,
                                    height: S.height
                                }
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-area-outline ".concat(W.visible ? "visible" : ""),
                                style: {
                                    left: W.x,
                                    top: W.y,
                                    width: W.width,
                                    height: W.height
                                }
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-marker visible",
                                style: {
                                    top: "52px",
                                    left: "104px"
                                },
                                children: "1"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-marker visible",
                                style: {
                                    top: "105px",
                                    left: "224px"
                                },
                                children: "2"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-marker ".concat(w ? "visible" : ""),
                                style: {
                                    top: C.y + C.height / 2,
                                    left: C.x + C.width / 2
                                },
                                children: "3"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-marker green ".concat(E ? "visible" : ""),
                                style: {
                                    top: I.y,
                                    left: I.x
                                },
                                children: "4"
                            }), K.visible && (0, s.jsx)("div", {
                                className: "hero-demo-text-selection",
                                style: {
                                    left: K.x,
                                    top: K.y,
                                    width: K.width
                                }
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-marker orange ".concat(Q ? "visible" : ""),
                                style: {
                                    top: ee.y,
                                    left: ee.x
                                },
                                children: ei ? 3 : 5
                            }), (0, s.jsxs)("div", {
                                className: "hero-demo-popup ".concat(f ? "visible" : ""),
                                style: {
                                    left: q.x,
                                    top: q.y
                                },
                                children: [(0, s.jsx)("div", {
                                    className: "hero-demo-popup-header",
                                    children: X
                                }), (0, s.jsxs)("div", {
                                    className: "hero-demo-popup-input",
                                    children: [r, (0, s.jsx)("span", {
                                        style: {
                                            opacity: .4
                                        },
                                        children: "|"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "hero-demo-popup-actions",
                                    children: [(0, s.jsx)("div", {
                                        className: "hero-demo-popup-btn cancel",
                                        children: "Cancel"
                                    }), (0, s.jsx)("div", {
                                        className: "hero-demo-popup-btn submit ".concat("Sidebar icons" === X ? "green" : "", " ").concat(X.startsWith('"') ? "orange" : ""),
                                        children: "Add"
                                    })]
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "hero-demo-cursor ".concat(R ? "dragging" : ""),
                                style: {
                                    left: l.x,
                                    top: l.y
                                },
                                children: [(0, s.jsx)("div", {
                                    className: "hero-demo-cursor-pointer ".concat(k || en ? "hidden" : ""),
                                    children: (0, s.jsx)("svg", {
                                        height: "24",
                                        width: "24",
                                        viewBox: "0 0 32 32",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: (0, s.jsxs)("g", {
                                            fill: "none",
                                            fillRule: "evenodd",
                                            transform: "translate(10 7)",
                                            children: [(0, s.jsx)("path", {
                                                d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                                fill: "#fff"
                                            }), (0, s.jsx)("path", {
                                                d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                                fill: "#000"
                                            })]
                                        })
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "hero-demo-cursor-crosshair ".concat(k && !en ? "" : "hidden"),
                                    children: (0, s.jsxs)("svg", {
                                        width: "17",
                                        height: "17",
                                        viewBox: "0 0 17 17",
                                        fill: "none",
                                        children: [(0, s.jsx)("line", {
                                            x1: "8.5",
                                            y1: "0",
                                            x2: "8.5",
                                            y2: "17",
                                            stroke: "black",
                                            strokeWidth: "1"
                                        }), (0, s.jsx)("line", {
                                            x1: "0",
                                            y1: "8.5",
                                            x2: "17",
                                            y2: "8.5",
                                            stroke: "black",
                                            strokeWidth: "1"
                                        })]
                                    })
                                }), (0, s.jsx)("div", {
                                    className: "hero-demo-cursor-ibeam ".concat(en ? "" : "hidden"),
                                    children: (0, s.jsx)("svg", {
                                        width: "10",
                                        height: "16",
                                        viewBox: "0 0 10 16",
                                        fill: "none",
                                        children: (0, s.jsx)("path", {
                                            d: "M3 1H7M3 15H7M5 1V15",
                                            stroke: "black",
                                            strokeWidth: "1",
                                            strokeLinecap: "round"
                                        })
                                    })
                                })]
                            })]
                        })]
                    }), (0, s.jsxs)("div", {
                        "aria-hidden": "true",
                        className: "hero-demo-terminal ".concat(Y ? "visible" : ""),
                        children: [(0, s.jsxs)("div", {
                            className: "hero-demo-terminal-bar",
                            children: [(0, s.jsx)("div", {
                                className: "hero-demo-terminal-dot red"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-terminal-dot yellow"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-terminal-dot green"
                            }), (0, s.jsx)("div", {
                                className: "hero-demo-terminal-title",
                                children: "Feedback for your agent"
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "hero-demo-terminal-content",
                            children: [P, (0, s.jsx)("span", {
                                style: {
                                    opacity: .4
                                },
                                children: "█"
                            })]
                        })]
                    })]
                })
            }

            function a(e) {
                return new Promise(t => setTimeout(t, e))
            }
            n(63530);
            let r = [{
                key: "text-selection",
                label: "Text",
                caption: "Select text to annotate typos, content issues, or copy changes."
            }, {
                key: "element-click",
                label: "Elements",
                caption: "Click any element to add feedback. Agentation identifies it by class name, ID, or semantic content."
            }, {
                key: "multi-select",
                label: "Multi-Select",
                caption: "Drag to select multiple elements at once."
            }, {
                key: "area-selection",
                label: "Area",
                caption: "Drag to select any region, even empty space."
            }, {
                key: "animation-pause",
                label: "Animation",
                caption: "Freeze CSS animations to annotate specific states."
            }];

            function d() {
                let [e, t] = (0, i.useState)("text-selection"), [n, o] = (0, i.useState)(0), a = e => {
                    t(e), o(e => e + 1)
                }, d = r.find(t => t.key === e);
                return (0, s.jsxs)("div", {
                    className: "fd-container",
                    children: [(0, s.jsx)("div", {
                        className: "fd-tabs",
                        children: r.map(t => (0, s.jsx)("button", {
                            className: "fd-tab ".concat(e === t.key ? "active" : ""),
                            onClick: () => a(t.key),
                            children: t.label
                        }, t.key))
                    }), (0, s.jsxs)("div", {
                        className: "fd-demo",
                        children: ["text-selection" === e && (0, s.jsx)(l, {}, n), "element-click" === e && (0, s.jsx)(c, {}, n), "multi-select" === e && (0, s.jsx)(h, {}, n), "area-selection" === e && (0, s.jsx)(x, {}, n), "animation-pause" === e && (0, s.jsx)(m, {}, n)]
                    }), (0, s.jsx)("p", {
                        style: {
                            marginTop: "0.75rem",
                            fontSize: "0.75rem",
                            color: "rgba(0,0,0,0.4)",
                            textAlign: "center",
                            lineHeight: 1.4,
                            animation: "fadeIn 0.3s ease"
                        },
                        children: d.caption
                    }, e)]
                })
            }

            function l() {
                let [e, t] = (0, i.useState)(""), [n, o] = (0, i.useState)({
                    x: 300,
                    y: 180
                }), [a, r] = (0, i.useState)(!1), [d, l] = (0, i.useState)(0), [c, h] = (0, i.useState)(!1), [x, m] = (0, i.useState)(!1), [p, g] = (0, i.useState)(!1), [b, v] = (0, i.useState)(!1), [j, w] = (0, i.useState)({
                    x: 52,
                    y: 57,
                    width: 44
                }), y = (0, i.useRef)(null), k = (0, i.useRef)(null), N = (0, i.useRef)({
                    x: 52,
                    y: 57,
                    width: 44
                }), C = () => {
                    if (y.current && k.current) {
                        let e = y.current.getBoundingClientRect(),
                            t = k.current.getBoundingClientRect(),
                            n = {
                                x: e.left - t.left,
                                y: e.top - t.top,
                                width: e.width
                            };
                        N.current = n, w(n)
                    }
                };
                (0, i.useEffect)(() => {
                    let e = setTimeout(C, 100);
                    return window.addEventListener("resize", C), () => {
                        clearTimeout(e), window.removeEventListener("resize", C)
                    }
                }, []);
                let L = "Fix typo",
                    S = b ? j.x + d : n.x;
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            if (t(""), o({
                                    x: 300,
                                    y: 180
                                }), r(!1), l(0), h(!1), m(!1), g(!1), v(!1), await f(600), e) return;
                            let n = N.current;
                            if (o({
                                    x: n.x,
                                    y: n.y
                                }), await f(180), e || (g(!0), await f(250), e)) return;
                            v(!0), r(!0);
                            let s = n.width,
                                i = s / 14;
                            for (let t = 0; t <= 14; t++) {
                                if (e) return;
                                l(Math.round(t * i)), await f(20)
                            }
                            if (o({
                                    x: n.x + s,
                                    y: n.y
                                }), v(!1), await f(250), !e && (h(!0), await f(300), !e)) {
                                for (let n = 0; n <= L.length; n++) {
                                    if (e) return;
                                    t(L.slice(0, n)), await f(30)
                                }
                                await f(400), !e && (h(!1), await f(200), !e && (m(!0), await f(1800), e || (m(!1), r(!1), await f(200))))
                            }
                        };
                    n();
                    let s = setInterval(n, 6e3),
                        i = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(s), setTimeout(() => {
                                e = !1, n(), s = setInterval(n, 7e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", i), () => {
                        e = !0, clearInterval(s), document.removeEventListener("visibilitychange", i)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "demo-window text-demo",
                    children: [(0, s.jsxs)("div", {
                        className: "demo-browser-bar",
                        children: [(0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-url",
                            children: "localhost:3000/blog"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "demo-content",
                        ref: k,
                        children: [(0, s.jsxs)("p", {
                            className: "demo-quote",
                            children: ["“Simple can be harder than complex: You have to work hard to get your thinking clean to make it ", (0, s.jsx)("span", {
                                ref: y,
                                children: "simpl"
                            }), ". But it's worth it in the end because once you get there, you can move mountains.”"]
                        }), (0, s.jsx)("p", {
                            className: "demo-quote-author",
                            children: "— Steve Jobs"
                        }), (0, s.jsx)("div", {
                            className: "tsd-highlight ".concat(a ? "visible" : ""),
                            style: {
                                left: j.x - 2,
                                top: j.y - 1,
                                width: d + 4,
                                height: 16
                            }
                        }), (0, s.jsx)("div", {
                            className: "demo-marker ".concat(x ? "visible" : ""),
                            style: {
                                top: j.y + 1,
                                left: j.x + j.width
                            },
                            children: "1"
                        }), (0, s.jsxs)("div", {
                            className: "demo-popup ".concat(c ? "visible" : ""),
                            children: [(0, s.jsx)("div", {
                                className: "demo-popup-header",
                                children: "“simpl”"
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-input",
                                children: [e, (0, s.jsx)("span", {
                                    style: {
                                        opacity: .4
                                    },
                                    children: "|"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-actions",
                                children: [(0, s.jsx)("div", {
                                    className: "demo-popup-btn cancel",
                                    children: "Cancel"
                                }), (0, s.jsx)("div", {
                                    className: "demo-popup-btn submit",
                                    children: "Add"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-cursor ".concat(b ? "selecting" : ""),
                            style: {
                                left: S,
                                top: n.y
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-cursor-crosshair ".concat(p ? "hidden" : ""),
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor-text ".concat(p ? "" : "hidden"),
                                children: (0, s.jsx)("svg", {
                                    width: "10",
                                    height: "16",
                                    viewBox: "0 0 10 16",
                                    fill: "none",
                                    children: (0, s.jsx)("path", {
                                        d: "M3 1H7M3 15H7M5 1V15",
                                        stroke: "#000",
                                        strokeWidth: "1",
                                        strokeLinecap: "round"
                                    })
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "demo-toolbar",
                            children: (0, s.jsxs)("div", {
                                className: "demo-toolbar-buttons",
                                children: [(0, s.jsx)(u, {
                                    icon: "pause"
                                }), (0, s.jsx)(u, {
                                    icon: "eye",
                                    disabled: !x
                                }), (0, s.jsx)(u, {
                                    icon: "copy",
                                    disabled: !x
                                }), (0, s.jsx)(u, {
                                    icon: "trash",
                                    disabled: !x
                                }), (0, s.jsx)(u, {
                                    icon: "settings"
                                }), (0, s.jsx)("div", {
                                    className: "demo-toolbar-divider"
                                }), (0, s.jsx)(u, {
                                    icon: "close"
                                })]
                            })
                        })]
                    })]
                })
            }

            function c() {
                let [e, t] = (0, i.useState)({
                    x: 350,
                    y: 80
                }), [n, o] = (0, i.useState)(!1), [a, r] = (0, i.useState)(!1), [d, l] = (0, i.useState)(!1), [c, h] = (0, i.useState)(""), [x, m] = (0, i.useState)(!1), [p, g] = (0, i.useState)({
                    x: 20,
                    y: 181,
                    width: 330,
                    height: 32
                }), b = (0, i.useRef)(null), v = (0, i.useRef)(null), j = (0, i.useRef)({
                    x: 20,
                    y: 181,
                    width: 330,
                    height: 32
                }), w = () => {
                    if (b.current && v.current) {
                        let e = b.current.getBoundingClientRect(),
                            t = v.current.getBoundingClientRect(),
                            n = {
                                x: e.left - t.left,
                                y: e.top - t.top,
                                width: e.width,
                                height: e.height
                            };
                        j.current = n, g(n)
                    }
                };
                (0, i.useEffect)(() => {
                    let e = setTimeout(w, 100);
                    return window.addEventListener("resize", w), () => {
                        clearTimeout(e), window.removeEventListener("resize", w)
                    }
                }, []);
                let y = "Make this more prominent";
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            if (t({
                                    x: 350,
                                    y: 80
                                }), o(!1), r(!1), l(!1), h(""), m(!0), await f(600), e) return;
                            let n = j.current;
                            if (t({
                                    x: n.x + n.width / 2,
                                    y: n.y + n.height / 2
                                }), await f(400), !e && (o(!0), await f(300), !e) && (await f(200), !e) && (r(!0), await f(300), !e)) {
                                for (let t = 0; t <= y.length; t++) {
                                    if (e) return;
                                    h(y.slice(0, t)), await f(30)
                                }
                                await f(400), !e && (r(!1), await f(200), !e && (l(!0), await f(2500), e || (l(!1), o(!1), await f(300))))
                            }
                        };
                    n();
                    let s = setInterval(n, 8e3),
                        i = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(s), setTimeout(() => {
                                e = !1, n(), s = setInterval(n, 8e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", i), () => {
                        e = !0, clearInterval(s), document.removeEventListener("visibilitychange", i)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "demo-window",
                    children: [(0, s.jsxs)("div", {
                        className: "demo-browser-bar",
                        children: [(0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-url",
                            children: "localhost:3000/account"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "demo-content",
                        ref: v,
                        children: [(0, s.jsx)("div", {
                            className: "ecd-faux-title"
                        }), (0, s.jsxs)("div", {
                            className: "ecd-plan-card",
                            children: [(0, s.jsxs)("div", {
                                className: "ecd-plan-header",
                                children: [(0, s.jsx)("div", {
                                    className: "ecd-faux-badge"
                                }), (0, s.jsxs)("div", {
                                    className: "ecd-plan-usage",
                                    children: [(0, s.jsx)("div", {
                                        className: "ecd-faux-label"
                                    }), (0, s.jsx)("div", {
                                        className: "ecd-faux-value"
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                className: "ecd-plan-progress",
                                children: (0, s.jsx)("div", {
                                    className: "ecd-plan-progress-fill"
                                })
                            }), (0, s.jsxs)("div", {
                                className: "ecd-plan-features",
                                children: [(0, s.jsxs)("div", {
                                    className: "ecd-feature",
                                    children: [(0, s.jsx)("div", {
                                        className: "ecd-faux-check"
                                    }), (0, s.jsx)("div", {
                                        className: "ecd-faux-text",
                                        style: {
                                            width: 50
                                        }
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "ecd-feature",
                                    children: [(0, s.jsx)("div", {
                                        className: "ecd-faux-check"
                                    }), (0, s.jsx)("div", {
                                        className: "ecd-faux-text",
                                        style: {
                                            width: 70
                                        }
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "ecd-feature disabled",
                                    children: [(0, s.jsx)("div", {
                                        className: "ecd-faux-x"
                                    }), (0, s.jsx)("div", {
                                        className: "ecd-faux-text",
                                        style: {
                                            width: 80
                                        }
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                className: "ecd-upgrade-btn",
                                ref: b
                            })]
                        }), (0, s.jsx)("div", {
                            className: "ecd-highlight ".concat(n ? "visible" : ""),
                            style: {
                                top: p.y - 4,
                                left: p.x - 4,
                                width: p.width + 8,
                                height: p.height + 8
                            }
                        }), (0, s.jsx)("div", {
                            className: "demo-marker ".concat(d ? "visible" : ""),
                            style: {
                                top: p.y + p.height / 2,
                                left: p.x + p.width / 2
                            },
                            children: "1"
                        }), (0, s.jsxs)("div", {
                            className: "demo-popup ecd-popup ".concat(a ? "visible" : ""),
                            style: {
                                top: 115
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-popup-header",
                                children: "<button.upgrade-btn>"
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-input",
                                children: [c, (0, s.jsx)("span", {
                                    style: {
                                        opacity: .4
                                    },
                                    children: "|"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-actions",
                                children: [(0, s.jsx)("div", {
                                    className: "demo-popup-btn cancel",
                                    children: "Cancel"
                                }), (0, s.jsx)("div", {
                                    className: "demo-popup-btn submit",
                                    children: "Add"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-cursor",
                            style: {
                                left: e.x,
                                top: e.y
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-cursor-pointer ".concat(x ? "hidden" : ""),
                                children: (0, s.jsx)("svg", {
                                    height: "24",
                                    width: "24",
                                    viewBox: "0 0 32 32",
                                    children: (0, s.jsxs)("g", {
                                        fill: "none",
                                        fillRule: "evenodd",
                                        transform: "translate(10 7)",
                                        children: [(0, s.jsx)("path", {
                                            d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                            fill: "#fff"
                                        }), (0, s.jsx)("path", {
                                            d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                            fill: "#000"
                                        })]
                                    })
                                })
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor-crosshair ".concat(x ? "" : "hidden"),
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "demo-toolbar",
                            children: (0, s.jsxs)("div", {
                                className: "demo-toolbar-buttons",
                                children: [(0, s.jsx)(u, {
                                    icon: "pause"
                                }), (0, s.jsx)(u, {
                                    icon: "eye",
                                    disabled: !d
                                }), (0, s.jsx)(u, {
                                    icon: "copy",
                                    disabled: !d
                                }), (0, s.jsx)(u, {
                                    icon: "trash",
                                    disabled: !d
                                }), (0, s.jsx)(u, {
                                    icon: "settings"
                                }), (0, s.jsx)("div", {
                                    className: "demo-toolbar-divider"
                                }), (0, s.jsx)(u, {
                                    icon: "close"
                                })]
                            })
                        })]
                    })]
                })
            }

            function h() {
                let [e, t] = (0, i.useState)({
                    x: 300,
                    y: 180
                }), [n, o] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), [a, r] = (0, i.useState)([]), [d, l] = (0, i.useState)(!1), [c, h] = (0, i.useState)(!1), [x, m] = (0, i.useState)(""), [p, g] = (0, i.useState)(!1), [b, v] = (0, i.useState)(!1), j = "Add priority labels";
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            if (t({
                                    x: 300,
                                    y: 180
                                }), o({
                                    visible: !1,
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                }), r([]), l(!1), h(!1), m(""), g(!0), v(!1), await f(600), !e && (t({
                                    x: 10,
                                    y: 148
                                }), await f(400), !e) && (await f(200), !e)) {
                                v(!0), o({
                                    visible: !0,
                                    x: 15,
                                    y: 153,
                                    width: 0,
                                    height: 0
                                });
                                for (let n = 0; n <= 20; n++) {
                                    if (e) return;
                                    let s = n / 20,
                                        i = 15 + 185 * s,
                                        a = 153 + -90 * s;
                                    t({
                                        x: i,
                                        y: a
                                    }), o({
                                        visible: !0,
                                        x: 15,
                                        y: Math.min(153, a),
                                        width: i - 15,
                                        height: Math.abs(a - 153)
                                    }), s > .3 && r(e => e.includes(2) ? e : [...e, 2]), s > .5 && r(e => e.includes(1) ? e : [...e, 1]), s > .7 && r(e => e.includes(0) ? e : [...e, 0]), await f(25)
                                }
                                if (await f(200), !e && (v(!1), o({
                                        visible: !1,
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }), l(!0), await f(300), !e)) {
                                    for (let t = 0; t <= j.length; t++) {
                                        if (e) return;
                                        m(j.slice(0, t)), await f(30)
                                    }
                                    await f(400), !e && (l(!1), await f(200), !e && (h(!0), await f(2500), e || (h(!1), r([]), await f(300))))
                                }
                            }
                        };
                    n();
                    let s = setInterval(n, 9e3),
                        i = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(s), setTimeout(() => {
                                e = !1, n(), s = setInterval(n, 9e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", i), () => {
                        e = !0, clearInterval(s), document.removeEventListener("visibilitychange", i)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "demo-window",
                    children: [(0, s.jsxs)("div", {
                        className: "demo-browser-bar",
                        children: [(0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-url",
                            children: "localhost:3000/tasks"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "demo-content",
                        children: [(0, s.jsx)("div", {
                            className: "msd-faux-title"
                        }), (0, s.jsx)("div", {
                            className: "msd-items",
                            children: [100, 80, 65].map((e, t) => (0, s.jsxs)("div", {
                                className: "msd-item ".concat(a.includes(t) ? "selected" : ""),
                                children: [(0, s.jsx)("div", {
                                    className: "msd-checkbox"
                                }), (0, s.jsx)("div", {
                                    className: "msd-faux-text",
                                    style: {
                                        width: e
                                    }
                                })]
                            }, t))
                        }), n.visible && (0, s.jsx)("div", {
                            className: "msd-drag-box",
                            style: {
                                left: n.x,
                                top: n.y,
                                width: n.width,
                                height: n.height
                            }
                        }), (0, s.jsx)("div", {
                            className: "demo-marker green ".concat(c ? "visible" : ""),
                            style: {
                                top: 63,
                                left: 200
                            },
                            children: "1"
                        }), (0, s.jsxs)("div", {
                            className: "demo-popup ".concat(d ? "visible" : ""),
                            style: {
                                top: 100
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-popup-header",
                                children: "3 elements selected"
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-input",
                                children: [x, (0, s.jsx)("span", {
                                    style: {
                                        opacity: .4
                                    },
                                    children: "|"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-actions",
                                children: [(0, s.jsx)("div", {
                                    className: "demo-popup-btn cancel",
                                    children: "Cancel"
                                }), (0, s.jsx)("div", {
                                    className: "demo-popup-btn submit green",
                                    children: "Add"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-cursor ".concat(b ? "dragging" : ""),
                            style: {
                                left: e.x,
                                top: e.y
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-cursor-pointer ".concat(p ? "hidden" : ""),
                                children: (0, s.jsx)("svg", {
                                    height: "24",
                                    width: "24",
                                    viewBox: "0 0 32 32",
                                    children: (0, s.jsxs)("g", {
                                        fill: "none",
                                        fillRule: "evenodd",
                                        transform: "translate(10 7)",
                                        children: [(0, s.jsx)("path", {
                                            d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                            fill: "#fff"
                                        }), (0, s.jsx)("path", {
                                            d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                            fill: "#000"
                                        })]
                                    })
                                })
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor-crosshair ".concat(p ? "" : "hidden"),
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "demo-toolbar",
                            children: (0, s.jsxs)("div", {
                                className: "demo-toolbar-buttons",
                                children: [(0, s.jsx)(u, {
                                    icon: "pause"
                                }), (0, s.jsx)(u, {
                                    icon: "eye",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "copy",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "trash",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "settings"
                                }), (0, s.jsx)("div", {
                                    className: "demo-toolbar-divider"
                                }), (0, s.jsx)(u, {
                                    icon: "close"
                                })]
                            })
                        })]
                    })]
                })
            }

            function x() {
                let [e, t] = (0, i.useState)({
                    x: 300,
                    y: 180
                }), [n, o] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), [a, r] = (0, i.useState)({
                    visible: !1,
                    x: 0,
                    y: 0,
                    width: 0,
                    height: 0
                }), [d, l] = (0, i.useState)(!1), [c, h] = (0, i.useState)(!1), [x, m] = (0, i.useState)(""), [p, g] = (0, i.useState)(!1), [b, v] = (0, i.useState)(!1), j = "Add chart here";
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            if (t({
                                    x: 300,
                                    y: 180
                                }), o({
                                    visible: !1,
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                }), r({
                                    visible: !1,
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                }), l(!1), h(!1), m(""), g(!0), v(!1), await f(600), !e && (t({
                                    x: 25,
                                    y: 115
                                }), await f(400), !e) && (await f(200), !e)) {
                                v(!0), o({
                                    visible: !0,
                                    x: 30,
                                    y: 120,
                                    width: 0,
                                    height: 0
                                });
                                for (let n = 0; n <= 16; n++) {
                                    if (e) return;
                                    let s = n / 16,
                                        i = 30 + 320 * s,
                                        a = 120 + 55 * s;
                                    t({
                                        x: i,
                                        y: a
                                    }), o({
                                        visible: !0,
                                        x: 30,
                                        y: 120,
                                        width: i - 30,
                                        height: a - 120
                                    }), await f(25)
                                }
                                if (await f(200), !e && (v(!1), o({
                                        visible: !1,
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }), r({
                                        visible: !0,
                                        x: 30,
                                        y: 120,
                                        width: 320,
                                        height: 55
                                    }), l(!0), await f(300), !e)) {
                                    for (let t = 0; t <= j.length; t++) {
                                        if (e) return;
                                        m(j.slice(0, t)), await f(30)
                                    }
                                    await f(400), !e && (l(!1), await f(200), !e && (h(!0), await f(2500), e || (h(!1), r({
                                        visible: !1,
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }), await f(300))))
                                }
                            }
                        };
                    n();
                    let s = setInterval(n, 9e3),
                        i = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(s), setTimeout(() => {
                                e = !1, n(), s = setInterval(n, 9e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", i), () => {
                        e = !0, clearInterval(s), document.removeEventListener("visibilitychange", i)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "demo-window",
                    children: [(0, s.jsxs)("div", {
                        className: "demo-browser-bar",
                        children: [(0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-url",
                            children: "localhost:3000/landing"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "demo-content",
                        children: [(0, s.jsxs)("div", {
                            className: "asd-header",
                            children: [(0, s.jsxs)("div", {
                                className: "asd-header-left",
                                children: [(0, s.jsx)("div", {
                                    className: "asd-logo"
                                }), (0, s.jsx)("div", {
                                    className: "asd-faux-title"
                                })]
                            }), (0, s.jsx)("div", {
                                className: "asd-faux-btn"
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "asd-stats-row",
                            children: [(0, s.jsxs)("div", {
                                className: "asd-stat-card",
                                children: [(0, s.jsx)("div", {
                                    className: "asd-faux-label"
                                }), (0, s.jsx)("div", {
                                    className: "asd-faux-value"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "asd-stat-card",
                                children: [(0, s.jsx)("div", {
                                    className: "asd-faux-label",
                                    style: {
                                        width: 38
                                    }
                                }), (0, s.jsx)("div", {
                                    className: "asd-faux-value",
                                    style: {
                                        width: 50
                                    }
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "asd-stat-card",
                                children: [(0, s.jsx)("div", {
                                    className: "asd-faux-label",
                                    style: {
                                        width: 30
                                    }
                                }), (0, s.jsx)("div", {
                                    className: "asd-faux-value",
                                    style: {
                                        width: 38
                                    }
                                })]
                            })]
                        }), (0, s.jsx)("div", {
                            className: "asd-empty-section"
                        }), n.visible && (0, s.jsx)("div", {
                            className: "asd-drag-box",
                            style: {
                                left: n.x,
                                top: n.y,
                                width: n.width,
                                height: n.height
                            }
                        }), (0, s.jsx)("div", {
                            className: "asd-area-outline ".concat(a.visible ? "visible" : ""),
                            style: {
                                top: a.y,
                                left: a.x,
                                width: a.width,
                                height: a.height
                            }
                        }), (0, s.jsx)("div", {
                            className: "demo-marker green ".concat(c ? "visible" : ""),
                            style: {
                                top: 148,
                                left: 350
                            },
                            children: "1"
                        }), (0, s.jsxs)("div", {
                            className: "demo-popup ".concat(d ? "visible" : ""),
                            style: {
                                top: 65
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-popup-header",
                                children: "Area selection"
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-input",
                                children: [x, (0, s.jsx)("span", {
                                    style: {
                                        opacity: .4
                                    },
                                    children: "|"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-actions",
                                children: [(0, s.jsx)("div", {
                                    className: "demo-popup-btn cancel",
                                    children: "Cancel"
                                }), (0, s.jsx)("div", {
                                    className: "demo-popup-btn submit green",
                                    children: "Add"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-cursor ".concat(b ? "dragging" : ""),
                            style: {
                                left: e.x,
                                top: e.y
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-cursor-pointer ".concat(p ? "hidden" : ""),
                                children: (0, s.jsx)("svg", {
                                    height: "24",
                                    width: "24",
                                    viewBox: "0 0 32 32",
                                    children: (0, s.jsxs)("g", {
                                        fill: "none",
                                        fillRule: "evenodd",
                                        transform: "translate(10 7)",
                                        children: [(0, s.jsx)("path", {
                                            d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                            fill: "#fff"
                                        }), (0, s.jsx)("path", {
                                            d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                            fill: "#000"
                                        })]
                                    })
                                })
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor-crosshair ".concat(p ? "" : "hidden"),
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "demo-toolbar",
                            children: (0, s.jsxs)("div", {
                                className: "demo-toolbar-buttons",
                                children: [(0, s.jsx)(u, {
                                    icon: "pause"
                                }), (0, s.jsx)(u, {
                                    icon: "eye",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "copy",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "trash",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "settings"
                                }), (0, s.jsx)("div", {
                                    className: "demo-toolbar-divider"
                                }), (0, s.jsx)(u, {
                                    icon: "close"
                                })]
                            })
                        })]
                    })]
                })
            }

            function m() {
                let [e, t] = (0, i.useState)({
                    x: 300,
                    y: 100
                }), [n, o] = (0, i.useState)(!1), [a, r] = (0, i.useState)(!1), [d, l] = (0, i.useState)(!1), [c, h] = (0, i.useState)(!1), [x, m] = (0, i.useState)(""), [p, g] = (0, i.useState)(!1), [b, v] = (0, i.useState)({
                    x: 20,
                    y: 138,
                    width: 330,
                    height: 12
                }), [j, w] = (0, i.useState)({
                    x: 218,
                    y: 275,
                    width: 28,
                    height: 28
                }), y = (0, i.useRef)(null), k = (0, i.useRef)(null), N = (0, i.useRef)(null), C = (0, i.useRef)({
                    x: 20,
                    y: 138,
                    width: 330,
                    height: 12
                }), L = (0, i.useRef)({
                    x: 218,
                    y: 275,
                    width: 28,
                    height: 28
                }), S = () => {
                    if (y.current && k.current) {
                        let e = y.current.getBoundingClientRect(),
                            t = k.current.getBoundingClientRect(),
                            n = {
                                x: e.left - t.left,
                                y: e.top - t.top,
                                width: e.width,
                                height: e.height
                            };
                        C.current = n, v(n)
                    }
                    if (N.current && k.current) {
                        let e = N.current.getBoundingClientRect(),
                            t = k.current.getBoundingClientRect(),
                            n = {
                                x: e.left - t.left,
                                y: e.top - t.top,
                                width: e.width,
                                height: e.height
                            };
                        L.current = n, w(n)
                    }
                };
                (0, i.useEffect)(() => {
                    let e = setTimeout(S, 100);
                    return window.addEventListener("resize", S), () => {
                        clearTimeout(e), window.removeEventListener("resize", S)
                    }
                }, []);
                let M = "Skeleton pulses too fast";
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            if (t({
                                    x: 300,
                                    y: 100
                                }), o(!1), r(!1), l(!1), h(!1), m(""), g(!0), await f(800), e) return;
                            g(!1);
                            let n = L.current;
                            if (t({
                                    x: n.x + n.width / 2,
                                    y: n.y + n.height / 2
                                }), await f(450), e || (await f(150), e) || (o(!0), await f(500), e)) return;
                            g(!0);
                            let s = C.current;
                            if (t({
                                    x: s.x + s.width / 2,
                                    y: s.y + s.height / 2
                                }), await f(450), !e && (r(!0), await f(300), !e) && (l(!0), await f(300), !e)) {
                                for (let t = 0; t <= M.length; t++) {
                                    if (e) return;
                                    m(M.slice(0, t)), await f(30)
                                }
                                await f(400), !e && (l(!1), await f(200), !e && (h(!0), await f(2500), e || (h(!1), r(!1), o(!1), await f(300))))
                            }
                        };
                    n();
                    let s = setInterval(n, 1e4),
                        i = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(s), setTimeout(() => {
                                e = !1, n(), s = setInterval(n, 1e4)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", i), () => {
                        e = !0, clearInterval(s), document.removeEventListener("visibilitychange", i)
                    }
                }, []), (0, s.jsxs)("div", {
                    className: "demo-window",
                    children: [(0, s.jsxs)("div", {
                        className: "demo-browser-bar",
                        children: [(0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-dot"
                        }), (0, s.jsx)("div", {
                            className: "demo-url",
                            children: "localhost:3000/upload"
                        })]
                    }), (0, s.jsxs)("div", {
                        className: "demo-content",
                        ref: k,
                        children: [(0, s.jsxs)("div", {
                            className: "apd-skeleton-card",
                            ref: y,
                            children: [(0, s.jsx)("div", {
                                className: "apd-skeleton-avatar ".concat(n ? "paused" : "")
                            }), (0, s.jsxs)("div", {
                                className: "apd-skeleton-lines",
                                children: [(0, s.jsx)("div", {
                                    className: "apd-skeleton-line ".concat(n ? "paused" : ""),
                                    style: {
                                        width: "70%"
                                    }
                                }), (0, s.jsx)("div", {
                                    className: "apd-skeleton-line short ".concat(n ? "paused" : ""),
                                    style: {
                                        width: "45%"
                                    }
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "apd-skeleton-card",
                            children: [(0, s.jsx)("div", {
                                className: "apd-skeleton-avatar ".concat(n ? "paused" : "")
                            }), (0, s.jsxs)("div", {
                                className: "apd-skeleton-lines",
                                children: [(0, s.jsx)("div", {
                                    className: "apd-skeleton-line ".concat(n ? "paused" : ""),
                                    style: {
                                        width: "85%"
                                    }
                                }), (0, s.jsx)("div", {
                                    className: "apd-skeleton-line short ".concat(n ? "paused" : ""),
                                    style: {
                                        width: "55%"
                                    }
                                })]
                            })]
                        }), (0, s.jsx)("div", {
                            className: "apd-highlight ".concat(a ? "visible" : ""),
                            style: {
                                top: b.y - 4,
                                left: b.x - 4,
                                width: b.width + 8,
                                height: b.height + 8
                            }
                        }), (0, s.jsx)("div", {
                            className: "demo-marker ".concat(c ? "visible" : ""),
                            style: {
                                top: b.y + b.height / 2,
                                left: b.x + b.width / 2
                            },
                            children: "1"
                        }), (0, s.jsxs)("div", {
                            className: "demo-popup ".concat(d ? "visible" : ""),
                            style: {
                                top: 70
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-popup-header",
                                children: "<div.skeleton-card>"
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-input",
                                children: [x, (0, s.jsx)("span", {
                                    style: {
                                        opacity: .4
                                    },
                                    children: "|"
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "demo-popup-actions",
                                children: [(0, s.jsx)("div", {
                                    className: "demo-popup-btn cancel",
                                    children: "Cancel"
                                }), (0, s.jsx)("div", {
                                    className: "demo-popup-btn submit",
                                    children: "Add"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-cursor",
                            style: {
                                left: e.x,
                                top: e.y
                            },
                            children: [(0, s.jsx)("div", {
                                className: "demo-cursor-pointer ".concat(p ? "hidden" : ""),
                                children: (0, s.jsx)("svg", {
                                    height: "24",
                                    width: "24",
                                    viewBox: "0 0 32 32",
                                    children: (0, s.jsxs)("g", {
                                        fill: "none",
                                        fillRule: "evenodd",
                                        transform: "translate(10 7)",
                                        children: [(0, s.jsx)("path", {
                                            d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                            fill: "#fff"
                                        }), (0, s.jsx)("path", {
                                            d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                            fill: "#000"
                                        })]
                                    })
                                })
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor-crosshair ".concat(p ? "" : "hidden"),
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "demo-toolbar",
                            children: (0, s.jsxs)("div", {
                                className: "demo-toolbar-buttons",
                                children: [(0, s.jsx)("div", {
                                    ref: N,
                                    style: {
                                        display: "flex"
                                    },
                                    children: (0, s.jsx)(u, {
                                        icon: n ? "play" : "pause",
                                        active: n
                                    })
                                }), (0, s.jsx)(u, {
                                    icon: "eye",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "copy",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "trash",
                                    disabled: !c
                                }), (0, s.jsx)(u, {
                                    icon: "settings"
                                }), (0, s.jsx)("div", {
                                    className: "demo-toolbar-divider"
                                }), (0, s.jsx)(u, {
                                    icon: "close"
                                })]
                            })
                        })]
                    })]
                })
            }

            function u(e) {
                let {
                    icon: t,
                    active: n = !1,
                    disabled: o = !1
                } = e, [a, r] = (0, i.useState)(t), [d, l] = (0, i.useState)(!1);
                (0, i.useEffect)(() => {
                    if (t !== a) {
                        l(!0), r(t);
                        let e = setTimeout(() => l(!1), 200);
                        return () => clearTimeout(e)
                    }
                }, [t, a]);
                let c = {
                    pause: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M8 6L8 18",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        }), (0, s.jsx)("path", {
                            d: "M16 18L16 6",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })]
                    }),
                    play: (0, s.jsx)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: (0, s.jsx)("path", {
                            d: "M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        })
                    }),
                    eye: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    }),
                    copy: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        }), (0, s.jsx)("path", {
                            d: "M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })]
                    }),
                    trash: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M10 11.5L10.125 15.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M14 11.5L13.87 15.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M9 7.5V6.25C9 5.42157 9.67157 4.75 10.5 4.75H13.5C14.3284 4.75 15 5.42157 15 6.25V7.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M5.5 7.75H18.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        }), (0, s.jsx)("path", {
                            d: "M6.75 7.75L7.11691 16.189C7.16369 17.2649 7.18708 17.8028 7.41136 18.2118C7.60875 18.5717 7.91211 18.8621 8.28026 19.0437C8.69854 19.25 9.23699 19.25 10.3139 19.25H13.6861C14.763 19.25 15.3015 19.25 15.7197 19.0437C16.0879 18.8621 16.3912 18.5717 16.5886 18.2118C16.8129 17.8028 16.8363 17.2649 16.8831 16.189L17.25 7.75",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })]
                    }),
                    settings: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("circle", {
                            cx: "12",
                            cy: "12",
                            r: "2.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        })]
                    }),
                    close: (0, s.jsxs)("svg", {
                        width: "18",
                        height: "18",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M16.25 16.25L7.75 7.75",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M7.75 16.25L16.25 7.75",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    })
                };
                return (0, s.jsx)("div", {
                    className: "demo-toolbar-btn ".concat(n ? "active" : ""),
                    style: { ...n ? {
                            color: "#3b82f6",
                            backgroundColor: "rgba(59, 130, 246, 0.25)",
                            borderRadius: "50%"
                        } : void 0,
                        ...o ? {
                            opacity: .35
                        } : void 0
                    },
                    children: (0, s.jsx)("div", {
                        className: "demo-toolbar-icon ".concat(d ? "animating" : ""),
                        children: c[t]
                    })
                })
            }
            let p = ["Compact", "Standard", "Detailed", "Forensic"],
                g = [{
                    value: "#AF52DE",
                    label: "Purple"
                }, {
                    value: "#3c82f7",
                    label: "Blue"
                }, {
                    value: "#5AC8FA",
                    label: "Cyan"
                }, {
                    value: "#34C759",
                    label: "Green"
                }, {
                    value: "#FFD60A",
                    label: "Yellow"
                }, {
                    value: "#FF9500",
                    label: "Orange"
                }, {
                    value: "#FF3B30",
                    label: "Red"
                }];

            function b() {
                let [e, t] = (0, i.useState)(!0), [n, o] = (0, i.useState)(!0), [a, r] = (0, i.useState)(1), [d, l] = (0, i.useState)(1), [c, h] = (0, i.useState)(!0), [x, m] = (0, i.useState)(!1), [u, b] = (0, i.useState)(!1), [v, j] = (0, i.useState)({
                    x: 190,
                    y: 20
                }), [w, y] = (0, i.useState)(!1), [k, N] = (0, i.useState)("output"), C = (0, i.useRef)(null), L = (0, i.useRef)(null), S = (0, i.useRef)(null), M = (0, i.useRef)(null), R = (0, i.useRef)(null), B = (0, i.useRef)(null), W = (0, i.useRef)(null), z = (0, i.useRef)(null), E = (0, i.useRef)({
                    cycleBtn: {
                        x: 178,
                        y: 82
                    },
                    reactToggle: {
                        x: 195,
                        y: 112
                    },
                    greenColor: {
                        x: 106,
                        y: 175
                    },
                    clearCheckbox: {
                        x: 24,
                        y: 220
                    },
                    blockCheckbox: {
                        x: 24,
                        y: 242
                    },
                    themeToggle: {
                        x: 194,
                        y: 42
                    },
                    mcpLink: {
                        x: 105,
                        y: 280
                    }
                }), T = () => {
                    if (!C.current) return;
                    let e = C.current.getBoundingClientRect(),
                        t = t => {
                            if (!t.current) return null;
                            let n = t.current.getBoundingClientRect();
                            return {
                                x: n.left - e.left + n.width / 2,
                                y: n.top - e.top + n.height / 2
                            }
                        },
                        n = t(L),
                        s = t(S),
                        i = t(M),
                        o = t(R),
                        a = t(B),
                        r = t(W),
                        d = t(z);
                    n && (E.current.cycleBtn = n), s && (E.current.reactToggle = s), i && (E.current.greenColor = i), o && (E.current.clearCheckbox = o), a && (E.current.blockCheckbox = a), r && (E.current.themeToggle = r), d && (E.current.mcpLink = d)
                };
                return (0, i.useEffect)(() => {
                    let e = setTimeout(T, 100);
                    return window.addEventListener("resize", T), () => {
                        clearTimeout(e), window.removeEventListener("resize", T)
                    }
                }, []), (0, i.useEffect)(() => {
                    let e = !1,
                        n = async () => {
                            y(!0), await f(100), e || y(!1)
                        },
                        s = async () => {
                            t(!0), o(!0), r(1), l(1), h(!0), m(!1), b(!1), N("output"), await f(100), T();
                            let s = E.current;
                            j(s.cycleBtn), await f(1400), !e && (await n(), r(2), await f(2200), !e) && (N("react"), j(s.reactToggle), await f(1e3), !e) && (await n(), h(!1), await f(2200), !e) && (N("color"), j(s.greenColor), await f(1e3), !e) && (await n(), l(3), await f(2200), !e) && (N("clear"), j(s.clearCheckbox), await f(1e3), !e) && (await n(), m(!0), await f(2200), !e) && (N("block"), j(s.blockCheckbox), await f(1e3), !e) && (await n(), b(!0), await f(2200), !e) && (N("theme"), j(s.themeToggle), await f(1e3), !e && (await n(), o(!1), await f(2500), e || await f(1500)))
                        };
                    s();
                    let i = setInterval(s, 28e3),
                        a = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(i), setTimeout(() => {
                                e = !1, s(), i = setInterval(s, 28e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", a), () => {
                        e = !0, clearInterval(i), document.removeEventListener("visibilitychange", a)
                    }
                }, []), g[d].value, (0, s.jsx)("div", {
                    className: "sd-outer",
                    children: (0, s.jsxs)("div", {
                        className: "sd-container",
                        ref: C,
                        children: [(0, s.jsxs)("div", {
                            className: "sd-panel ".concat(e ? "visible" : "", " ").concat(n ? "dark" : "light"),
                            onClickCapture: e => e.stopPropagation(),
                            children: [(0, s.jsxs)("div", {
                                className: "sd-header",
                                children: [(0, s.jsx)("span", {
                                    className: "sd-brand",
                                    children: "Agentation"
                                }), (0, s.jsx)("span", {
                                    className: "sd-version",
                                    children: "v3.0.2"
                                }), (0, s.jsx)("button", {
                                    ref: W,
                                    className: "sd-theme-toggle",
                                    onClick: () => o(!n),
                                    children: n ? (0, s.jsxs)("svg", {
                                        width: "14",
                                        height: "14",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        children: [(0, s.jsx)("circle", {
                                            cx: "12",
                                            cy: "12",
                                            r: "4",
                                            stroke: "currentColor",
                                            strokeWidth: "2"
                                        }), (0, s.jsx)("path", {
                                            d: "M12 2V4M12 20V22M4 12H2M22 12H20M5.64 5.64L4.22 4.22M19.78 19.78L18.36 18.36M5.64 18.36L4.22 19.78M19.78 4.22L18.36 5.64",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round"
                                        })]
                                    }) : (0, s.jsx)("svg", {
                                        width: "14",
                                        height: "14",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        children: (0, s.jsx)("path", {
                                            d: "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            strokeLinecap: "round",
                                            strokeLinejoin: "round"
                                        })
                                    })
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "sd-section",
                                children: [(0, s.jsxs)("div", {
                                    className: "sd-row",
                                    children: [(0, s.jsxs)("span", {
                                        className: "sd-label",
                                        children: ["Output Detail", (0, s.jsx)("span", {
                                            className: "sd-help-icon",
                                            children: (0, s.jsxs)("svg", {
                                                width: "14",
                                                height: "14",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                children: [(0, s.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10"
                                                }), (0, s.jsx)("path", {
                                                    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                                                }), (0, s.jsx)("path", {
                                                    d: "M12 17h.01"
                                                })]
                                            })
                                        })]
                                    }), (0, s.jsxs)("button", {
                                        ref: L,
                                        className: "sd-cycle-btn",
                                        children: [(0, s.jsx)("span", {
                                            className: "sd-cycle-text",
                                            children: p[a]
                                        }, a), (0, s.jsx)("span", {
                                            className: "sd-cycle-dots",
                                            children: p.map((e, t) => (0, s.jsx)("span", {
                                                className: "sd-cycle-dot ".concat(a === t ? "active" : "")
                                            }, t))
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "sd-row sd-row-margin-top",
                                    children: [(0, s.jsxs)("span", {
                                        className: "sd-label",
                                        children: ["React Components", (0, s.jsx)("span", {
                                            className: "sd-help-icon",
                                            children: (0, s.jsxs)("svg", {
                                                width: "14",
                                                height: "14",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                children: [(0, s.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10"
                                                }), (0, s.jsx)("path", {
                                                    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                                                }), (0, s.jsx)("path", {
                                                    d: "M12 17h.01"
                                                })]
                                            })
                                        })]
                                    }), (0, s.jsxs)("label", {
                                        ref: S,
                                        className: "sd-toggle-switch",
                                        children: [(0, s.jsx)("input", {
                                            type: "checkbox",
                                            checked: c,
                                            readOnly: !0
                                        }), (0, s.jsx)("span", {
                                            className: "sd-toggle-slider ".concat(c ? "checked" : "")
                                        })]
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "sd-row sd-row-margin-top",
                                    children: [(0, s.jsxs)("span", {
                                        className: "sd-label",
                                        children: ["Hide Until Restart", (0, s.jsx)("span", {
                                            className: "sd-help-icon",
                                            children: (0, s.jsxs)("svg", {
                                                width: "14",
                                                height: "14",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                children: [(0, s.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10"
                                                }), (0, s.jsx)("path", {
                                                    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                                                }), (0, s.jsx)("path", {
                                                    d: "M12 17h.01"
                                                })]
                                            })
                                        })]
                                    }), (0, s.jsxs)("label", {
                                        className: "sd-toggle-switch",
                                        children: [(0, s.jsx)("input", {
                                            type: "checkbox",
                                            checked: !1,
                                            readOnly: !0
                                        }), (0, s.jsx)("span", {
                                            className: "sd-toggle-slider"
                                        })]
                                    })]
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "sd-section",
                                children: [(0, s.jsx)("span", {
                                    className: "sd-label sd-label-marker",
                                    children: "Marker Colour"
                                }), (0, s.jsx)("div", {
                                    className: "sd-colors",
                                    children: g.map((e, t) => (0, s.jsx)("div", {
                                        ref: 3 === t ? M : void 0,
                                        className: "sd-color-ring ".concat(d === t ? "selected" : ""),
                                        style: {
                                            borderColor: d === t ? e.value : "transparent"
                                        },
                                        children: (0, s.jsx)("div", {
                                            className: "sd-color ".concat(d === t ? "selected" : ""),
                                            style: {
                                                backgroundColor: e.value
                                            }
                                        })
                                    }, e.value))
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "sd-section",
                                children: [(0, s.jsxs)("label", {
                                    className: "sd-checkbox-row",
                                    children: [(0, s.jsx)("span", {
                                        ref: R,
                                        className: "sd-checkbox ".concat(x ? "checked" : ""),
                                        children: x && (0, s.jsx)("svg", {
                                            width: "10",
                                            height: "10",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            children: (0, s.jsx)("path", {
                                                d: "M5 12l5 5L19 7",
                                                stroke: "currentColor",
                                                strokeWidth: "3",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })
                                        })
                                    }), (0, s.jsxs)("span", {
                                        className: "sd-checkbox-label",
                                        children: ["Clear on copy/send", (0, s.jsx)("span", {
                                            className: "sd-help-icon",
                                            children: (0, s.jsxs)("svg", {
                                                width: "14",
                                                height: "14",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                children: [(0, s.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10"
                                                }), (0, s.jsx)("path", {
                                                    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                                                }), (0, s.jsx)("path", {
                                                    d: "M12 17h.01"
                                                })]
                                            })
                                        })]
                                    })]
                                }), (0, s.jsxs)("label", {
                                    className: "sd-checkbox-row sd-checkbox-row-margin-bottom",
                                    children: [(0, s.jsx)("span", {
                                        ref: B,
                                        className: "sd-checkbox ".concat(u ? "checked" : ""),
                                        children: u && (0, s.jsx)("svg", {
                                            width: "10",
                                            height: "10",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            children: (0, s.jsx)("path", {
                                                d: "M5 12l5 5L19 7",
                                                stroke: "currentColor",
                                                strokeWidth: "3",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })
                                        })
                                    }), (0, s.jsx)("span", {
                                        className: "sd-checkbox-label",
                                        children: "Block page interactions"
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                className: "sd-section sd-section-extra-padding",
                                children: (0, s.jsxs)("button", {
                                    ref: z,
                                    className: "sd-nav-link",
                                    children: [(0, s.jsx)("span", {
                                        children: "Manage MCP & Webhooks"
                                    }), (0, s.jsx)("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        children: (0, s.jsx)("polyline", {
                                            points: "9 18 15 12 9 6"
                                        })
                                    })]
                                })
                            })]
                        }), (0, s.jsx)("div", {
                            className: "sd-cursor ".concat(w ? "clicking" : ""),
                            style: {
                                left: v.x,
                                top: v.y
                            },
                            children: (0, s.jsx)("svg", {
                                height: "24",
                                width: "24",
                                viewBox: "0 0 32 32",
                                children: (0, s.jsxs)("g", {
                                    fill: "none",
                                    fillRule: "evenodd",
                                    transform: "translate(10 7)",
                                    children: [(0, s.jsx)("path", {
                                        d: "m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z",
                                        fill: "#fff"
                                    }), (0, s.jsx)("path", {
                                        d: "m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z",
                                        fill: "#000"
                                    })]
                                })
                            })
                        })]
                    })
                })
            }

            function v() {
                let [e, t] = (0, i.useState)({
                    x: 100,
                    y: 80
                }), [n, o] = (0, i.useState)(null), [a, r] = (0, i.useState)("button"), [d, l] = (0, i.useState)(!1), [c, h] = (0, i.useState)({
                    x: 0,
                    y: 0,
                    below: !1
                }), x = (0, i.useRef)(null), m = (0, i.useRef)(null), u = (0, i.useRef)(null), p = (0, i.useRef)(null), g = (0, i.useRef)(null), b = (0, i.useRef)(null), v = (0, i.useRef)(null), j = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    if (!e.current || !x.current) return null;
                    let n = x.current.getBoundingClientRect(),
                        s = e.current.getBoundingClientRect(),
                        i = s.left - n.left + 14,
                        o = s.top - n.top + 14,
                        a = Math.max(70, Math.min(s.left - n.left + s.width / 2, n.width - 70)),
                        r = s.top - n.top,
                        d = t || r < 30;
                    return {
                        cursorX: i,
                        cursorY: o,
                        labelX: a,
                        labelY: d ? Math.min(s.bottom - n.top + 8, n.height - 30) : Math.max(s.top - n.top - 8, 30),
                        below: d
                    }
                };
                return (0, i.useEffect)(() => {
                    let e = !1,
                        n = async function(n, s) {
                            let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1600;
                            if (e) return;
                            l(!1), o(null), r(n);
                            let d = j(s, i);
                            d && (t({
                                x: d.cursorX,
                                y: d.cursorY
                            }), await f(400), !e && (o(n), h({
                                x: d.labelX,
                                y: d.labelY,
                                below: d.below
                            }), l(!0), await f(a), e || (l(!1), o(null), await f(60))))
                        },
                        s = async () => {
                            t({
                                x: 100,
                                y: 80
                            }), o(null), l(!1), await f(400), !e && (await n("button", m, !0), !e) && (await n("link", u, !0), !e) && (await n("heading", p, !0), !e) && (await n("image", g), !e) && (await n("input", b), !e && (await n("card", v), e || await f(500)))
                        };
                    s();
                    let i = setInterval(s, 14e3),
                        a = () => {
                            "visible" === document.visibilityState && (e = !0, clearInterval(i), setTimeout(() => {
                                e = !1, s(), i = setInterval(s, 14e3)
                            }, 100))
                        };
                    return document.addEventListener("visibilitychange", a), () => {
                        e = !0, clearInterval(i), document.removeEventListener("visibilitychange", a)
                    }
                }, []), (0, s.jsx)("div", {
                    className: "fd-container",
                    children: (0, s.jsxs)("div", {
                        className: "demo-window sid-demo",
                        children: [(0, s.jsxs)("div", {
                            className: "demo-browser-bar",
                            children: [(0, s.jsx)("div", {
                                className: "demo-dot"
                            }), (0, s.jsx)("div", {
                                className: "demo-dot"
                            }), (0, s.jsx)("div", {
                                className: "demo-dot"
                            }), (0, s.jsx)("div", {
                                className: "demo-url",
                                children: "localhost:3000/@benjitaylor"
                            })]
                        }), (0, s.jsxs)("div", {
                            className: "demo-content sid-page",
                            ref: x,
                            children: [(0, s.jsx)("div", {
                                ref: v,
                                className: "sid-banner ".concat("card" === n ? "hovered" : "")
                            }), (0, s.jsx)("img", {
                                ref: g,
                                src: "/demo-avatar.png",
                                alt: "avatar",
                                className: "sid-avatar ".concat("image" === n ? "hovered" : "")
                            }), (0, s.jsx)("button", {
                                ref: m,
                                className: "sid-follow-btn ".concat("button" === n ? "hovered" : ""),
                                children: "Follow"
                            }), (0, s.jsxs)("div", {
                                className: "sid-profile-info",
                                children: [(0, s.jsx)("h3", {
                                    ref: p,
                                    className: "sid-name ".concat("heading" === n ? "hovered" : ""),
                                    children: "Benji Taylor"
                                }), (0, s.jsx)("span", {
                                    className: "sid-handle",
                                    children: "@benjitaylor"
                                }), (0, s.jsxs)("p", {
                                    className: "sid-bio",
                                    children: ["head of design ", (0, s.jsx)("span", {
                                        className: "sid-mention",
                                        children: "@base"
                                    }), ". founder ", (0, s.jsx)("span", {
                                        className: "sid-mention",
                                        children: "@family"
                                    }), " (acq by ", (0, s.jsx)("span", {
                                        className: "sid-mention",
                                        children: "@aave"
                                    }), "). tools ", (0, s.jsx)("span", {
                                        className: "sid-mention",
                                        children: "@dip"
                                    }), "."]
                                }), (0, s.jsxs)("div", {
                                    className: "sid-meta",
                                    children: [(0, s.jsx)("span", {
                                        className: "sid-location",
                                        children: "Los Angeles, CA"
                                    }), (0, s.jsx)("a", {
                                        ref: u,
                                        className: "sid-link ".concat("link" === n ? "hovered" : ""),
                                        children: "benji.org"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "sid-stats",
                                    children: [(0, s.jsxs)("span", {
                                        children: [(0, s.jsx)("strong", {
                                            children: "394"
                                        }), " Following"]
                                    }), (0, s.jsxs)("span", {
                                        children: [(0, s.jsx)("strong", {
                                            children: "28.3K"
                                        }), " Followers"]
                                    })]
                                })]
                            }), (0, s.jsx)("div", {
                                className: "sid-tabs",
                                children: (0, s.jsx)("input", {
                                    ref: b,
                                    type: "text",
                                    placeholder: "Search posts",
                                    className: "sid-search ".concat("input" === n ? "hovered" : ""),
                                    readOnly: !0
                                })
                            }), d && n && (0, s.jsx)("div", {
                                className: "sid-label ".concat(c.below ? "below" : "above"),
                                style: {
                                    left: c.x,
                                    top: c.y
                                },
                                children: {
                                    button: "button.Follow",
                                    link: "a.benji.org",
                                    heading: "h3.Benji Taylor",
                                    image: 'img[alt="avatar"]',
                                    input: "input[placeholder]",
                                    card: ".header-banner"
                                }[n]
                            }), (0, s.jsx)("div", {
                                className: "demo-cursor",
                                style: {
                                    left: e.x,
                                    top: e.y
                                },
                                children: (0, s.jsxs)("svg", {
                                    width: "17",
                                    height: "17",
                                    viewBox: "0 0 17 17",
                                    fill: "none",
                                    children: [(0, s.jsx)("line", {
                                        x1: "8.5",
                                        y1: "0",
                                        x2: "8.5",
                                        y2: "17",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    }), (0, s.jsx)("line", {
                                        x1: "0",
                                        y1: "8.5",
                                        x2: "17",
                                        y2: "8.5",
                                        stroke: "black",
                                        strokeWidth: "1"
                                    })]
                                })
                            })]
                        })]
                    })
                })
            }

            function f(e) {
                return new Promise(t => setTimeout(t, e))
            }
        },
        63530: function() {}
    }
]);