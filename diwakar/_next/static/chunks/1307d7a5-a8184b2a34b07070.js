"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7038], {
        68091: function(e, t, n) {
            n.d(t, {
                Lg: function() {
                    return no
                }
            });
            var o, r, l = n(81770),
                a = n(15183),
                s = n(27618),
                i = ["data-feedback-toolbar", "data-annotation-popup", "data-annotation-marker"],
                c = i.flatMap(e => [":not([".concat(e, "])"), ":not([".concat(e, "] *)")]).join(""),
                d = "feedback-freeze-styles",
                _ = "__agentation_freeze",
                u = null !== (o = window[_]) && void 0 !== o ? o : {
                    frozen: !1,
                    installed: !1,
                    origSetTimeout: window.setTimeout.bind(window),
                    origSetInterval: window.setInterval.bind(window),
                    origRAF: window.requestAnimationFrame.bind(window),
                    pausedAnimations: [],
                    frozenTimeoutQueue: [],
                    frozenRAFQueue: []
                };

            function h() {
                var e;
                let t = window;
                (u = null !== (e = t[_]) && void 0 !== e ? e : t[_] = u).installed || (window.setTimeout = function(e, t) {
                    for (var n = arguments.length, o = Array(n > 2 ? n - 2 : 0), r = 2; r < n; r++) o[r - 2] = arguments[r];
                    return "string" == typeof e ? u.origSetTimeout(e, t) : u.origSetTimeout(function() {
                        for (var t = arguments.length, n = Array(t), o = 0; o < t; o++) n[o] = arguments[o];
                        u.frozen ? u.frozenTimeoutQueue.push(() => e(...n)) : e(...n)
                    }, t, ...o)
                }, window.setInterval = function(e, t) {
                    for (var n = arguments.length, o = Array(n > 2 ? n - 2 : 0), r = 2; r < n; r++) o[r - 2] = arguments[r];
                    return "string" == typeof e ? u.origSetInterval(e, t) : u.origSetInterval(function() {
                        for (var t = arguments.length, n = Array(t), o = 0; o < t; o++) n[o] = arguments[o];
                        u.frozen || e(...n)
                    }, t, ...o)
                }, window.requestAnimationFrame = e => u.origRAF(t => {
                    u.frozen ? u.frozenRAFQueue.push(e) : e(t)
                }), u.installed = !0)
            }
            var m = u.origSetTimeout,
                g = u.origSetInterval,
                p = u.origRAF;

            function y() {
                var e;
                if ("undefined" == typeof document || !u.frozen) return;
                u.frozen = !1;
                let t = u.frozenTimeoutQueue;
                for (let e of (u.frozenTimeoutQueue = [], t)) u.origSetTimeout(() => {
                    if (u.frozen) {
                        u.frozenTimeoutQueue.push(e);
                        return
                    }
                    try {
                        e()
                    } catch (e) {
                        console.warn("[agentation] Error replaying queued timeout:", e)
                    }
                }, 0);
                let n = u.frozenRAFQueue;
                for (let e of (u.frozenRAFQueue = [], n)) u.origRAF(t => {
                    if (u.frozen) {
                        u.frozenRAFQueue.push(e);
                        return
                    }
                    e(t)
                });
                for (let e of u.pausedAnimations) try {
                    e.play()
                } catch (e) {
                    console.warn("[agentation] Error resuming animation:", e)
                }
                u.pausedAnimations = [], null === (e = document.getElementById(d)) || void 0 === e || e.remove(), document.querySelectorAll("video").forEach(e => {
                    "false" === e.dataset.wasPaused && (e.play().catch(() => {}), delete e.dataset.wasPaused)
                })
            }

            function f() {
                let e = (0, l.useMemo)(() => {
                    let e = 0,
                        t = new Set,
                        n = t => t === e;
                    return {
                        start: () => (t.forEach(clearTimeout), t.clear(), ++e),
                        isCurrent: n,
                        schedule: (e, o, r) => {
                            if (!n(e)) return;
                            let l = m(() => {
                                t.delete(l), n(e) && o()
                            }, r);
                            t.add(l)
                        }
                    }
                }, []);
                return (0, l.useEffect)(() => () => {
                    e.start()
                }, [e]), e
            }

            function x(e) {
                if ("IFRAME" !== e.tagName) return null;
                try {
                    return e.contentDocument
                } catch (e) {
                    return null
                }
            }

            function b(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
                if (e === t) return null;
                try {
                    var n;
                    return null === (n = e.defaultView) || void 0 === n ? void 0 : n.frameElement
                } catch (e) {
                    return null
                }
            }

            function v(e) {
                return 11 === e.nodeType && "host" in e
            }

            function w(e) {
                var t;
                let n = e.getBoundingClientRect(),
                    o = e.offsetWidth ? n.width / e.offsetWidth : 1,
                    r = e.offsetHeight ? n.height / e.offsetHeight : 1,
                    l = null === (t = e.ownerDocument.defaultView) || void 0 === t ? void 0 : t.getComputedStyle(e),
                    a = e => parseFloat(e || "0") || 0,
                    s = a(null == l ? void 0 : l.paddingLeft),
                    i = a(null == l ? void 0 : l.paddingTop),
                    c = e.clientWidth - s - a(null == l ? void 0 : l.paddingRight),
                    d = e.clientHeight - i - a(null == l ? void 0 : l.paddingBottom);
                return {
                    x: n.left + (e.clientLeft + s) * o,
                    y: n.top + (e.clientTop + i) * r,
                    sx: o,
                    sy: r,
                    width: c * o,
                    height: d * r
                }
            }

            function k(e) {
                try {
                    let t = new URL(e);
                    return t.origin + t.pathname
                } catch (t) {
                    return e
                }
            }

            function j(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document,
                    n = e.getBoundingClientRect();
                return C(e.ownerDocument, n, t)
            }

            function C(e, t, n) {
                if (!b(e, n)) return t;
                let o = t.left,
                    r = t.top,
                    l = t.right,
                    a = t.bottom,
                    s = b(e, n);
                for (; s;) {
                    let e = w(s);
                    o = Math.max(e.x, e.x + o * e.sx), r = Math.max(e.y, e.y + r * e.sy), l = Math.min(e.x + e.width, e.x + l * e.sx), a = Math.min(e.y + e.height, e.y + a * e.sy), s = b(s.ownerDocument, n)
                }
                return new DOMRect(o, r, Math.max(0, l - o), Math.max(0, a - r))
            }

            function S(e) {
                let t = [];
                for (let n of e.querySelectorAll("*")) "IFRAME" === n.tagName && t.push(n), n.shadowRoot && "AGENTATION-TOOLBAR" !== n.tagName && t.push(...S(n.shadowRoot));
                return t
            }
            var M = ["data-testid", "data-test", "data-qa", "data-cy", "data-component"];

            function N(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : M,
                    n = {};
                for (let o of [...new Set(t)].slice(0, 16)) {
                    if (!/^[a-zA-Z_][\w:.-]*$/.test(o)) continue;
                    let t = e.getAttribute(o);
                    null != t && t.length <= 500 && Object.defineProperty(n, o, {
                        value: t,
                        enumerable: !0
                    })
                }
                return n
            }

            function L(e) {
                if (e.parentElement) return e.parentElement;
                let t = e.getRootNode();
                return v(t) ? t.host : null
            }

            function R(e, t) {
                let n = e;
                for (; n;) {
                    if (n.matches(t)) return n;
                    n = L(n)
                }
                return null
            }

            function E(e, t) {
                var n, o, r, l, a, s, i, c;
                let d = function e(t) {
                    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
                        o = arguments.length > 2 ? arguments[2] : void 0,
                        r = [],
                        l = t,
                        a = 0;
                    for (; l && a < n;) {
                        let e = l.tagName.toLowerCase();
                        if ("html" === e || "body" === e) {
                            0 === r.length && r.push(e);
                            break
                        }
                        let t = e;
                        if (l.id) t = "#".concat(l.id);
                        else if (l.className && "string" == typeof l.className) {
                            let e = l.className.split(/\s+/).find(e => e.length > 2 && !e.match(/^[a-z]{1,2}$/) && !e.match(/[A-Z0-9]{5,}/));
                            e && (t = ".".concat(e.split("_")[0]))
                        }
                        t += function(e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : M;
                            return Object.entries(N(e, t)).filter(e => {
                                let [t, n] = e;
                                return /^data-[a-z0-9_-]+$/.test(t) && n.length <= 120
                            }).slice(0, 2).map(e => {
                                let [t, n] = e;
                                return "[".concat(t, '="').concat(n.replace(/[\\"\n\r\f\0]/g, e => "\\" === e || '"' === e ? "\\".concat(e) : "\\".concat(e.charCodeAt(0).toString(16), " ")), '"]')
                            }).join("")
                        }(l, o);
                        let n = L(l);
                        !l.parentElement && n && (t = "⟨shadow⟩ ".concat(t)), r.unshift(t), l = n, a++
                    }
                    let s = b(t.ownerDocument);
                    return (s ? e(s, 2) + " > ⟨iframe⟩ " : "") + r.join(" > ")
                }(e, 4, t);
                if (e.dataset.element) return {
                    name: e.dataset.element,
                    path: d
                };
                let _ = e.tagName.toLowerCase();
                if (["path", "circle", "rect", "line", "g"].includes(_)) {
                    let t = R(e, "svg");
                    if (t) {
                        let e = L(t);
                        if ((null == e ? void 0 : e.namespaceURI) === "http://www.w3.org/1999/xhtml") {
                            let t = E(e).name;
                            return {
                                name: "graphic in ".concat(t),
                                path: d
                            }
                        }
                    }
                    return {
                        name: "graphic element",
                        path: d
                    }
                }
                if ("svg" === _) {
                    let t = L(e);
                    if ((null == t ? void 0 : t.tagName.toLowerCase()) === "button") {
                        let e = null === (n = t.textContent) || void 0 === n ? void 0 : n.trim();
                        return {
                            name: e ? 'icon in "'.concat(e, '" button') : "button icon",
                            path: d
                        }
                    }
                    return {
                        name: "icon",
                        path: d
                    }
                }
                if ("button" === _) {
                    let t = null === (o = e.textContent) || void 0 === o ? void 0 : o.trim(),
                        n = e.getAttribute("aria-label");
                    return n ? {
                        name: "button [".concat(n, "]"),
                        path: d
                    } : {
                        name: t ? 'button "'.concat(t.slice(0, 25), '"') : "button",
                        path: d
                    }
                }
                if ("a" === _) {
                    let t = null === (r = e.textContent) || void 0 === r ? void 0 : r.trim(),
                        n = e.getAttribute("href");
                    return t ? {
                        name: 'link "'.concat(t.slice(0, 25), '"'),
                        path: d
                    } : n ? {
                        name: "link to ".concat(n.slice(0, 30)),
                        path: d
                    } : {
                        name: "link",
                        path: d
                    }
                }
                if ("input" === _) {
                    let t = e.getAttribute("type") || "text",
                        n = e.getAttribute("placeholder"),
                        o = e.getAttribute("name");
                    return n ? {
                        name: 'input "'.concat(n, '"'),
                        path: d
                    } : o ? {
                        name: "input [".concat(o, "]"),
                        path: d
                    } : {
                        name: "".concat(t, " input"),
                        path: d
                    }
                }
                if (["h1", "h2", "h3", "h4", "h5", "h6"].includes(_)) {
                    let t = null === (l = e.textContent) || void 0 === l ? void 0 : l.trim();
                    return {
                        name: t ? "".concat(_, ' "').concat(t.slice(0, 35), '"') : _,
                        path: d
                    }
                }
                if ("p" === _) {
                    let t = null === (a = e.textContent) || void 0 === a ? void 0 : a.trim();
                    return t ? {
                        name: 'paragraph: "'.concat(t.slice(0, 40)).concat(t.length > 40 ? "..." : "", '"'),
                        path: d
                    } : {
                        name: "paragraph",
                        path: d
                    }
                }
                if ("span" === _ || "label" === _) {
                    let t = null === (s = e.textContent) || void 0 === s ? void 0 : s.trim();
                    return t && t.length < 40 ? {
                        name: '"'.concat(t, '"'),
                        path: d
                    } : {
                        name: _,
                        path: d
                    }
                }
                if ("li" === _) {
                    let t = null === (i = e.textContent) || void 0 === i ? void 0 : i.trim();
                    return t && t.length < 40 ? {
                        name: 'list item: "'.concat(t.slice(0, 35), '"'),
                        path: d
                    } : {
                        name: "list item",
                        path: d
                    }
                }
                if ("blockquote" === _) return {
                    name: "blockquote",
                    path: d
                };
                if ("code" === _) {
                    let t = null === (c = e.textContent) || void 0 === c ? void 0 : c.trim();
                    return t && t.length < 30 ? {
                        name: "code: `".concat(t, "`"),
                        path: d
                    } : {
                        name: "code",
                        path: d
                    }
                }
                if ("pre" === _) return {
                    name: "code block",
                    path: d
                };
                if ("img" === _) {
                    let t = e.getAttribute("alt");
                    return {
                        name: t ? 'image "'.concat(t.slice(0, 30), '"') : "image",
                        path: d
                    }
                }
                if ("video" === _) return {
                    name: "video",
                    path: d
                };
                if (["div", "section", "article", "nav", "header", "footer", "aside", "main"].includes(_)) {
                    let t = e.className,
                        n = e.getAttribute("role"),
                        o = e.getAttribute("aria-label");
                    if (o) return {
                        name: "".concat(_, " [").concat(o, "]"),
                        path: d
                    };
                    if (n) return {
                        name: "".concat(n),
                        path: d
                    };
                    let r = function(e) {
                        let t = "";
                        for (let o of e.childNodes)
                            if (o.nodeType === Node.TEXT_NODE) {
                                var n;
                                let e = null === (n = o.textContent) || void 0 === n ? void 0 : n.trim();
                                e && (t += (t ? " " : "") + e)
                            }
                        return t
                    }(e);
                    if (r && r.length < 50) return {
                        name: '"'.concat(r, '"'),
                        path: d
                    };
                    if ("string" == typeof t && t) {
                        let e = t.split(/[\s_-]+/).map(e => e.replace(/[A-Z0-9]{5,}.*$/, "")).filter(e => e.length > 2 && !/^[a-z]{1,2}$/.test(e)).slice(0, 2);
                        if (e.length > 0) return {
                            name: e.join(" "),
                            path: d
                        }
                    }
                    return {
                        name: "div" === _ ? "container" : _,
                        path: d
                    }
                }
                return {
                    name: _,
                    path: d
                }
            }

            function I(e) {
                var t, n, o;
                let r = [],
                    l = null === (t = e.textContent) || void 0 === t ? void 0 : t.trim();
                l && l.length < 100 && r.push(l);
                let a = e.previousElementSibling;
                if (a) {
                    let e = null === (n = a.textContent) || void 0 === n ? void 0 : n.trim();
                    e && e.length < 50 && r.unshift('[before: "'.concat(e.slice(0, 40), '"]'))
                }
                let s = e.nextElementSibling;
                if (s) {
                    let e = null === (o = s.textContent) || void 0 === o ? void 0 : o.trim();
                    e && e.length < 50 && r.push('[after: "'.concat(e.slice(0, 40), '"]'))
                }
                return r.join(" ")
            }

            function B(e) {
                let t = L(e);
                if (!t) return "";
                let n = (v(e.getRootNode()) && e.parentElement ? Array.from(e.parentElement.children) : Array.from(t.children)).filter(t => t !== e && "http://www.w3.org/1999/xhtml" === t.namespaceURI);
                if (0 === n.length) return "";
                let o = n.slice(0, 4).map(e => {
                        let t = e.tagName.toLowerCase(),
                            n = e.className,
                            o = "";
                        if ("string" == typeof n && n) {
                            let e = n.split(/\s+/).map(e => e.replace(/[_][a-zA-Z0-9]{5,}.*$/, "")).find(e => e.length > 2 && !/^[a-z]{1,2}$/.test(e));
                            e && (o = ".".concat(e))
                        }
                        if ("button" === t || "a" === t) {
                            var r;
                            let n = null === (r = e.textContent) || void 0 === r ? void 0 : r.trim().slice(0, 15);
                            if (n) return "".concat(t).concat(o, ' "').concat(n, '"')
                        }
                        return "".concat(t).concat(o)
                    }),
                    r = t.tagName.toLowerCase();
                if ("string" == typeof t.className && t.className) {
                    let e = t.className.split(/\s+/).map(e => e.replace(/[_][a-zA-Z0-9]{5,}.*$/, "")).find(e => e.length > 2 && !/^[a-z]{1,2}$/.test(e));
                    e && (r = ".".concat(e))
                }
                let l = t.children.length,
                    a = l > o.length + 1 ? " (".concat(l, " total in ").concat(r, ")") : "";
                return o.join(", ") + a
            }

            function D(e) {
                let t = e.className;
                return "string" == typeof t && t ? t.split(/\s+/).filter(e => e.length > 0).map(e => {
                    let t = e.match(/^([a-zA-Z][a-zA-Z0-9_-]*?)(?:_[a-zA-Z0-9]{5,})?$/);
                    return t ? t[1] : e
                }).filter((e, t, n) => n.indexOf(e) === t).join(", ") : ""
            }
            var T = new Set(["none", "normal", "auto", "0px", "rgba(0, 0, 0, 0)", "transparent", "static", "visible"]),
                z = new Set(["p", "span", "h1", "h2", "h3", "h4", "h5", "h6", "label", "li", "td", "th", "blockquote", "figcaption", "caption", "legend", "dt", "dd", "pre", "code", "em", "strong", "b", "i", "a", "time", "cite", "q"]),
                P = new Set(["input", "textarea", "select"]),
                W = new Set(["img", "video", "canvas", "svg"]),
                O = new Set(["div", "section", "article", "nav", "header", "footer", "aside", "main", "ul", "ol", "form", "fieldset"]);

            function A(e) {
                var t;
                let n = (null !== (t = e.ownerDocument.defaultView) && void 0 !== t ? t : window).getComputedStyle(e),
                    o = {},
                    r = e.tagName.toLowerCase();
                for (let t of z.has(r) ? ["color", "fontSize", "fontWeight", "fontFamily", "lineHeight"] : "button" === r || "a" === r && "button" === e.getAttribute("role") ? ["backgroundColor", "color", "padding", "borderRadius", "fontSize"] : P.has(r) ? ["backgroundColor", "color", "padding", "borderRadius", "fontSize"] : W.has(r) ? ["width", "height", "objectFit", "borderRadius"] : O.has(r) ? ["display", "padding", "margin", "gap", "backgroundColor"] : ["color", "fontSize", "margin", "padding", "backgroundColor"]) {
                    let e = t.replace(/([A-Z])/g, "-$1").toLowerCase(),
                        r = n.getPropertyValue(e);
                    r && !T.has(r) && (o[t] = r)
                }
                return o
            }
            var F = ["color", "backgroundColor", "borderColor", "fontSize", "fontWeight", "fontFamily", "lineHeight", "letterSpacing", "textAlign", "width", "height", "padding", "margin", "border", "borderRadius", "display", "position", "top", "right", "bottom", "left", "zIndex", "flexDirection", "justifyContent", "alignItems", "gap", "opacity", "visibility", "overflow", "boxShadow", "transform"];

            function H(e) {
                var t;
                let n = (null !== (t = e.ownerDocument.defaultView) && void 0 !== t ? t : window).getComputedStyle(e),
                    o = [];
                for (let e of F) {
                    let t = e.replace(/([A-Z])/g, "-$1").toLowerCase(),
                        r = n.getPropertyValue(t);
                    r && !T.has(r) && o.push("".concat(t, ": ").concat(r))
                }
                return o.join("; ")
            }

            function Y(e) {
                let t = [],
                    n = e.getAttribute("role"),
                    o = e.getAttribute("aria-label"),
                    r = e.getAttribute("aria-describedby"),
                    l = e.getAttribute("tabindex"),
                    a = e.getAttribute("aria-hidden");
                return n && t.push('role="'.concat(n, '"')), o && t.push('aria-label="'.concat(o, '"')), r && t.push('aria-describedby="'.concat(r, '"')), l && t.push("tabindex=".concat(l)), "true" === a && t.push("aria-hidden"), e.matches("a, button, input, select, textarea, [tabindex]") && t.push("focusable"), t.join(", ")
            }

            function Q(e) {
                let t = [],
                    n = e;
                for (; n && "html" !== n.tagName.toLowerCase();) {
                    let e = n.tagName.toLowerCase(),
                        o = e;
                    if (n.id) o = "".concat(e, "#").concat(n.id);
                    else if (n.className && "string" == typeof n.className) {
                        let t = n.className.split(/\s+/).map(e => e.replace(/[_][a-zA-Z0-9]{5,}.*$/, "")).find(e => e.length > 2);
                        t && (o = "".concat(e, ".").concat(t))
                    }
                    let r = L(n);
                    !n.parentElement && r && (o = "⟨shadow⟩ ".concat(o)), t.unshift(o), n = r
                }
                let o = b(e.ownerDocument);
                return (o ? Q(o) + " > ⟨iframe⟩ " : "") + t.join(" > ")
            }
            var X = "agentation-toolbar, [data-agentation-root], [data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]",
                U = new Set(["DIV", "SPAN", "SECTION", "ARTICLE", "MAIN", "ASIDE", "HEADER", "FOOTER", "NAV"]);

            function q(e, t) {
                let n = document.elementFromPoint(e, t),
                    o = new Set;
                for (; n && !o.has(n);) {
                    var r, l, a;
                    let s;
                    o.add(n);
                    let i = x(n);
                    if (i) {
                        let o = w(n);
                        e = (e - o.x) / o.sx, t = (t - o.y) / o.sy, s = null === (a = i.elementFromPoint) || void 0 === a ? void 0 : a.call(i, e, t)
                    } else s = null === (l = n.shadowRoot) || void 0 === l ? void 0 : null === (r = l.elementFromPoint) || void 0 === r ? void 0 : r.call(l, e, t);
                    if (!s || s === n) break;
                    n = s
                }
                return n
            }

            function V(e, t) {
                var n, o, r;
                let l = [],
                    a = new Set,
                    s = (e, t, n) => {
                        for (let u of e) {
                            var o, r, i, c, d, _;
                            if (a.has(u)) continue;
                            if (a.add(u), u.shadowRoot) {
                                let e = u.shadowRoot,
                                    l = null !== (i = null === (o = e.elementsFromPoint) || void 0 === o ? void 0 : o.call(e, t, n)) && void 0 !== i ? i : [];
                                s(l.length ? l : [null === (r = e.elementFromPoint) || void 0 === r ? void 0 : r.call(e, t, n)].filter(Boolean), t, n)
                            }
                            let e = x(u);
                            if (e) {
                                let o = w(u),
                                    r = (t - o.x) / o.sx,
                                    l = (n - o.y) / o.sy;
                                s(null !== (_ = null === (c = e.elementsFromPoint) || void 0 === c ? void 0 : c.call(e, r, l)) && void 0 !== _ ? _ : [null === (d = e.elementFromPoint) || void 0 === d ? void 0 : d.call(e, r, l)].filter(Boolean), r, l)
                            }
                            u !== u.ownerDocument.body && u !== u.ownerDocument.documentElement && !R(u, X) && function(e) {
                                if ("function" == typeof e.checkVisibility) return e.checkVisibility({
                                    checkOpacity: !0,
                                    checkVisibilityCSS: !0
                                });
                                let t = getComputedStyle(e);
                                if ("hidden" === t.visibility || "collapse" === t.visibility) return !1;
                                let n = e;
                                for (; n;) {
                                    let e = getComputedStyle(n);
                                    if ("0" === e.opacity || "none" === e.display || "hidden" === e.contentVisibility) return !1;
                                    let t = n.getRootNode();
                                    n = n.parentElement || (v(t) ? t.host : null)
                                }
                                return !0
                            }(u) && l.push(u)
                        }
                    };
                return s(null !== (r = null === (n = (o = document).elementsFromPoint) || void 0 === n ? void 0 : n.call(o, e, t)) && void 0 !== r ? r : [document.elementFromPoint(e, t)].filter(Boolean), e, t), l
            }

            function G(e, t, n) {
                if (n.width <= 0 || n.height <= 0) return null;
                let o = null,
                    r = 1 / 0;
                for (let l of V(e, t)) {
                    let e = j(l),
                        t = e.width / n.width,
                        a = e.height / n.height;
                    if (t < .5 || t > 2 || a < .5 || a > 2) continue;
                    let s = Math.abs(Math.log(t)) + Math.abs(Math.log(a));
                    s < r && (o = l, r = s)
                }
                return o
            }

            function K(e, t) {
                let n = q(e, t);
                if (!n || R(n, X)) return null;
                let o = V(e, t);
                for (let e of o)
                    if (!U.has(e.tagName) && !e.shadowRoot || Array.from(e.childNodes).some(e => {
                            var t;
                            return e.nodeType === Node.TEXT_NODE && (null === (t = e.textContent) || void 0 === t ? void 0 : t.trim())
                        })) return e;
                let r = null,
                    l = 1 / 0;
                for (let e of o) {
                    let t = j(e),
                        n = t.width * t.height;
                    n > 0 && n < l && (r = e, l = n)
                }
                return r
            }
            var J = new Map,
                Z = l.useLayoutEffect,
                $ = e => {
                    let {
                        mode: t = "open",
                        delegatesFocus: n,
                        slotAssignment: o,
                        host: r = "div",
                        children: i,
                        className: c,
                        ...d
                    } = e, _ = (0, l.useRef)(null), [u, h] = (0, l.useState)(null);
                    return (0, l.useLayoutEffect)(() => {
                        let e = _.current;
                        e && !e.shadowRoot && h(e.attachShadow({
                            mode: t,
                            delegatesFocus: n,
                            slotAssignment: o
                        }))
                    }, []), (0, s.jsx)(r, {
                        ref: _,
                        ...d,
                        ...r.includes("-") ? {
                            class: c
                        } : {
                            className: c
                        },
                        children: u && (0, a.createPortal)(i, u)
                    })
                };

            function ee(e, t, n) {
                let o = (0, l.useRef)(n);
                (0, l.useLayoutEffect)(() => {
                    o.current = n
                }, [n]), (0, l.useLayoutEffect)(() => {
                    var n, r;
                    let l = e.current;
                    if (!t || !l) return;
                    let a = !1;
                    return Promise.allSettled((null !== (r = null === (n = l.getAnimations) || void 0 === n ? void 0 : n.call(l)) && void 0 !== r ? r : []).map(e => e.finished)).then(() => {
                        a || o.current()
                    }), () => {
                        a = !0
                    }
                }, [e, t])
            }
            var et = '@charset "UTF-8";\n.styles-module__popup___IhzrD svg[fill=none] {\n  fill: none !important;\n}\n.styles-module__popup___IhzrD svg[fill=none] :not([fill]) {\n  fill: none !important;\n}\n\n@keyframes styles-module__popupEnter___AuQDN {\n  from {\n    opacity: 0;\n    transform: translateX(-50%) scale(0.95) translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(-50%) scale(1) translateY(0);\n  }\n}\n@keyframes styles-module__popupExit___JJKQX {\n  from {\n    opacity: 1;\n    transform: translateX(-50%) scale(1) translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: translateX(-50%) scale(0.95) translateY(4px);\n  }\n}\n@keyframes styles-module__shake___jdbWe {\n  0%, 100% {\n    transform: translateX(-50%) scale(1) translateY(0) translateX(0);\n  }\n  20% {\n    transform: translateX(-50%) scale(1) translateY(0) translateX(-3px);\n  }\n  40% {\n    transform: translateX(-50%) scale(1) translateY(0) translateX(3px);\n  }\n  60% {\n    transform: translateX(-50%) scale(1) translateY(0) translateX(-2px);\n  }\n  80% {\n    transform: translateX(-50%) scale(1) translateY(0) translateX(2px);\n  }\n}\n.styles-module__popup___IhzrD {\n  position: fixed;\n  transform: translateX(-50%);\n  width: 280px;\n  padding: 0.75rem 1rem;\n  background: #1a1a1a;\n  border-radius: 16px;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n  z-index: 100001;\n  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  will-change: transform, opacity;\n  opacity: 0;\n}\n.styles-module__popup___IhzrD.styles-module__enter___L7U7N {\n  animation: styles-module__popupEnter___AuQDN 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;\n}\n.styles-module__popup___IhzrD.styles-module__entered___COX-w {\n  opacity: 1;\n  transform: translateX(-50%) scale(1) translateY(0);\n}\n.styles-module__popup___IhzrD.styles-module__exit___5eGjE {\n  pointer-events: none;\n  animation: styles-module__popupExit___JJKQX 0.15s ease-in forwards;\n}\n.styles-module__popup___IhzrD.styles-module__entered___COX-w.styles-module__shake___jdbWe {\n  animation: styles-module__shake___jdbWe 0.25s ease-out;\n}\n\n.styles-module__header___wWsSi {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 0.5625rem;\n}\n\n.styles-module__element___fTV2z {\n  font-size: 0.75rem;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.5);\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  flex: 1;\n}\n\n.styles-module__headerToggle___WpW0b {\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n  background: none;\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  flex: 1;\n  min-width: 0;\n  text-align: left;\n}\n.styles-module__headerToggle___WpW0b .styles-module__element___fTV2z {\n  flex: 1;\n}\n\n.styles-module__chevron___ZZJlR {\n  color: rgba(255, 255, 255, 0.5);\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n  flex-shrink: 0;\n}\n.styles-module__chevron___ZZJlR.styles-module__expanded___2Hxgv {\n  transform: rotate(90deg);\n}\n\n.styles-module__stylesWrapper___pnHgy {\n  display: grid;\n  grid-template-rows: 0fr;\n  transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.styles-module__stylesWrapper___pnHgy.styles-module__expanded___2Hxgv {\n  grid-template-rows: 1fr;\n}\n\n.styles-module__stylesInner___YYZe2 {\n  overflow: hidden;\n}\n\n.styles-module__stylesBlock___VfQKn {\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 0.375rem;\n  padding: 0.5rem 0.625rem;\n  margin-bottom: 0.5rem;\n  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;\n  font-size: 0.6875rem;\n  line-height: 1.5;\n}\n\n.styles-module__styleLine___1YQiD {\n  color: rgba(255, 255, 255, 0.85);\n  word-break: break-word;\n}\n\n.styles-module__styleProperty___84L1i {\n  color: #c792ea;\n}\n\n.styles-module__styleValue___q51-h {\n  color: rgba(255, 255, 255, 0.85);\n}\n\n.styles-module__timestamp___Dtpsv {\n  font-size: 0.625rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.35);\n  font-variant-numeric: tabular-nums;\n  margin-left: 0.5rem;\n  flex-shrink: 0;\n}\n\n.styles-module__quote___mcMmQ {\n  font-size: 12px;\n  font-style: italic;\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 0.5rem;\n  padding: 0.4rem 0.5rem;\n  background: rgba(255, 255, 255, 0.05);\n  border-radius: 0.25rem;\n  line-height: 1.45;\n}\n\n.styles-module__textarea___jrSae {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 0.5rem 0.625rem;\n  font-size: 0.8125rem;\n  font-family: inherit;\n  background: rgba(255, 255, 255, 0.05);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.15);\n  border-radius: 8px;\n  resize: none;\n  outline: none;\n  transition: border-color 0.15s ease;\n}\n.styles-module__textarea___jrSae:focus {\n  border-color: var(--agentation-color-blue);\n}\n.styles-module__textarea___jrSae.styles-module__green___99l3h:focus {\n  border-color: var(--agentation-color-green);\n}\n.styles-module__textarea___jrSae::placeholder {\n  color: rgba(255, 255, 255, 0.35);\n}\n.styles-module__textarea___jrSae::-webkit-scrollbar {\n  width: 6px;\n}\n.styles-module__textarea___jrSae::-webkit-scrollbar-track {\n  background: transparent;\n}\n.styles-module__textarea___jrSae::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 3px;\n}\n\n.styles-module__actions___D6x3f {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 0.375rem;\n  margin-top: 0.75rem;\n}\n\n.styles-module__sourceAction___EabJb {\n  display: block;\n  max-width: 100%;\n  margin: -2px 0 8px;\n  padding: 2px 0;\n  background: transparent;\n  color: #fff;\n  font: inherit;\n  font-size: 11px;\n  border: 0;\n  cursor: pointer;\n  opacity: 0.6;\n  transition: opacity 0.15s ease;\n}\n.styles-module__sourceAction___EabJb:hover, .styles-module__sourceAction___EabJb:focus-visible {\n  opacity: 1;\n}\n.styles-module__sourceAction___EabJb:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: 3px;\n}\n\n.styles-module__light___6AaSQ .styles-module__sourceAction___EabJb {\n  color: #111;\n}\n\n.styles-module__cancel___hRjnL,\n.styles-module__submit___K-mIR,\n.styles-module__deleteButton___4VuAE {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 1.875rem;\n  padding: 0.375rem 0.875rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  border-radius: 1rem;\n  border: none;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;\n}\n\n.styles-module__cancel___hRjnL {\n  background: transparent;\n  color: rgba(255, 255, 255, 0.5);\n}\n.styles-module__cancel___hRjnL:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: rgba(255, 255, 255, 0.8);\n}\n\n.styles-module__submit___K-mIR {\n  color: white;\n}\n.styles-module__submit___K-mIR:hover:not(:disabled) {\n  filter: brightness(0.9);\n}\n.styles-module__submit___K-mIR:disabled {\n  cursor: not-allowed;\n}\n\n.styles-module__deleteWrapper___oSjdo {\n  display: flex;\n  margin-right: auto;\n}\n\n.styles-module__deleteButton___4VuAE {\n  background: transparent;\n  color: rgba(255, 255, 255, 0.4);\n  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;\n}\n.styles-module__deleteButton___4VuAE:hover {\n  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);\n  color: var(--agentation-color-red);\n}\n.styles-module__deleteButton___4VuAE:active {\n  transform: scale(0.92);\n}\n\n.styles-module__light___6AaSQ.styles-module__popup___IhzrD {\n  background: #fff;\n  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);\n}\n.styles-module__light___6AaSQ .styles-module__element___fTV2z {\n  color: rgba(0, 0, 0, 0.6);\n}\n.styles-module__light___6AaSQ .styles-module__timestamp___Dtpsv {\n  color: rgba(0, 0, 0, 0.4);\n}\n.styles-module__light___6AaSQ .styles-module__chevron___ZZJlR {\n  color: rgba(0, 0, 0, 0.4);\n}\n.styles-module__light___6AaSQ .styles-module__stylesBlock___VfQKn {\n  background: rgba(0, 0, 0, 0.03);\n}\n.styles-module__light___6AaSQ .styles-module__styleLine___1YQiD {\n  color: rgba(0, 0, 0, 0.75);\n}\n.styles-module__light___6AaSQ .styles-module__styleProperty___84L1i {\n  color: #7c3aed;\n}\n.styles-module__light___6AaSQ .styles-module__styleValue___q51-h {\n  color: rgba(0, 0, 0, 0.75);\n}\n.styles-module__light___6AaSQ .styles-module__quote___mcMmQ {\n  color: rgba(0, 0, 0, 0.55);\n  background: rgba(0, 0, 0, 0.04);\n}\n.styles-module__light___6AaSQ .styles-module__textarea___jrSae {\n  background: rgba(0, 0, 0, 0.03);\n  color: #1a1a1a;\n  border-color: rgba(0, 0, 0, 0.12);\n}\n.styles-module__light___6AaSQ .styles-module__textarea___jrSae::placeholder {\n  color: rgba(0, 0, 0, 0.4);\n}\n.styles-module__light___6AaSQ .styles-module__textarea___jrSae::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.15);\n}\n.styles-module__light___6AaSQ .styles-module__cancel___hRjnL {\n  color: rgba(0, 0, 0, 0.5);\n}\n.styles-module__light___6AaSQ .styles-module__cancel___hRjnL:hover {\n  background: rgba(0, 0, 0, 0.06);\n  color: rgba(0, 0, 0, 0.75);\n}\n.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE {\n  color: rgba(0, 0, 0, 0.4);\n}\n.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE:hover {\n  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);\n  color: var(--agentation-color-red);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__popup___IhzrD.styles-module__enter___L7U7N, .styles-module__popup___IhzrD.styles-module__exit___5eGjE {\n    animation-duration: 1ms;\n    animation-delay: 0ms !important;\n  }\n}\n.styles-module__sharedForm___8GvQl {\n  --card-motion: 200ms cubic-bezier(0.2, 0.8, 0.2, 1);\n  padding: 0.75rem 1rem;\n  transition: padding var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__header___wWsSi {\n  transition: margin-bottom var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {\n  font-style: italic;\n  color: rgba(255, 255, 255, 0.6);\n}\n.styles-module__sharedForm___8GvQl .styles-module__previewExcerpt___DCOIL {\n  display: none;\n}\n.styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {\n  opacity: 1;\n  margin-left: 0;\n  transition: margin-left var(--card-motion), opacity 100ms ease-out, transform var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5 {\n  position: relative;\n  height: var(--editor-field-height, 57px);\n  border-radius: 8px;\n  overflow: clip;\n  transition: height var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border: 1px solid var(--field-border, rgba(255, 255, 255, 0.15));\n  border-radius: inherit;\n  background: rgba(255, 255, 255, 0.05);\n  pointer-events: none;\n  transition: opacity var(--card-motion), border-color var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedNoteContent___6q3KD {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  overflow: clip;\n  transition: width var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5[data-truncated]::after {\n  content: "…";\n  position: absolute;\n  right: 0;\n  top: 0;\n  color: #fff;\n  font-size: 13px;\n  line-height: 1.4;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 80ms ease-out;\n}\n.styles-module__sharedForm___8GvQl .styles-module__textarea___jrSae {\n  display: block;\n  width: calc(280px - 2rem);\n  max-width: calc(100vw - 24px - 2rem);\n  margin: 0;\n  background: transparent !important;\n  border-color: transparent !important;\n  transform: translate(0, 0);\n  transition: transform var(--card-motion), color var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {\n  display: grid;\n  grid-template-rows: 1fr;\n  opacity: 1;\n  transition: grid-template-rows var(--card-motion), opacity 80ms ease-out;\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {\n  transition-delay: 0ms, 120ms;\n}\n.styles-module__sharedForm___8GvQl .styles-module__sharedExtraInner___EuUh4 {\n  min-height: 0;\n  overflow: hidden;\n}\n.styles-module__sharedForm___8GvQl .styles-module__actions___D6x3f {\n  min-height: 0;\n  overflow: hidden;\n  transition: margin-top var(--card-motion);\n}\n.styles-module__sharedForm___8GvQl[data-preview] {\n  padding: 8px 12px;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__header___wWsSi {\n  margin-bottom: 5px;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__previewExcerpt___DCOIL {\n  display: inline;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__element___fTV2z {\n  line-height: 1.4;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__chevron___ZZJlR {\n  opacity: 0;\n  margin-left: -18px;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5 {\n  height: 20.2px;\n  border-radius: 0;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::before {\n  opacity: 0;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae {\n  transform: translate(-11px, calc(-9px + (1.4em - 1lh) / 2));\n  color: #fff;\n  overflow: hidden;\n  cursor: default;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedActions___6Glpl {\n  grid-template-rows: 0fr;\n  opacity: 0;\n  transition-delay: 0ms;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__actions___D6x3f {\n  margin-top: 0;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__stylesWrapper___pnHgy {\n  grid-template-rows: 0fr;\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated] .styles-module__sharedNoteContent___6q3KD {\n  width: calc(100% - 12px);\n}\n.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated]::after {\n  opacity: 1;\n}\n\n.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {\n  border-color: var(--field-border, rgba(0, 0, 0, 0.12));\n  background: rgba(0, 0, 0, 0.03);\n}\n\n.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae, .styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::after {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__sharedForm___8GvQl {\n    --card-motion: 1ms linear;\n  }\n  .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl, .styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {\n    transition: opacity 100ms ease-out;\n    transition-delay: 0ms;\n  }\n}',
                en = {
                    popup: "styles-module__popup___IhzrD",
                    enter: "styles-module__enter___L7U7N",
                    entered: "styles-module__entered___COX-w",
                    exit: "styles-module__exit___5eGjE",
                    shake: "styles-module__shake___jdbWe",
                    header: "styles-module__header___wWsSi",
                    element: "styles-module__element___fTV2z",
                    headerToggle: "styles-module__headerToggle___WpW0b",
                    chevron: "styles-module__chevron___ZZJlR",
                    expanded: "styles-module__expanded___2Hxgv",
                    stylesWrapper: "styles-module__stylesWrapper___pnHgy",
                    stylesInner: "styles-module__stylesInner___YYZe2",
                    stylesBlock: "styles-module__stylesBlock___VfQKn",
                    styleLine: "styles-module__styleLine___1YQiD",
                    styleProperty: "styles-module__styleProperty___84L1i",
                    styleValue: "styles-module__styleValue___q51-h",
                    timestamp: "styles-module__timestamp___Dtpsv",
                    quote: "styles-module__quote___mcMmQ",
                    textarea: "styles-module__textarea___jrSae",
                    actions: "styles-module__actions___D6x3f",
                    sourceAction: "styles-module__sourceAction___EabJb",
                    light: "styles-module__light___6AaSQ",
                    cancel: "styles-module__cancel___hRjnL",
                    submit: "styles-module__submit___K-mIR",
                    deleteButton: "styles-module__deleteButton___4VuAE",
                    deleteWrapper: "styles-module__deleteWrapper___oSjdo",
                    sharedForm: "styles-module__sharedForm___8GvQl",
                    previewExcerpt: "styles-module__previewExcerpt___DCOIL",
                    sharedNote: "styles-module__sharedNote___OYVi5",
                    sharedNoteContent: "styles-module__sharedNoteContent___6q3KD",
                    sharedExtra: "styles-module__sharedExtra___RUBKC",
                    sharedActions: "styles-module__sharedActions___6Glpl",
                    sharedExtraInner: "styles-module__sharedExtraInner___EuUh4"
                },
                eo = "data-agentation-styles";

            function er(e, t, n) {
                if (!n || !e) return;
                let o = 9 === e.nodeType ? e.head : 11 === e.nodeType ? e : null;
                if (!o || "function" != typeof o.querySelector || o.querySelector("style[".concat(eo, '~="toolbar"], style[').concat(eo, '~="').concat(t, '"]'))) return;
                let r = (9 === e.nodeType ? e : e.ownerDocument).createElement("style");
                r.setAttribute(eo, t), r.textContent = n, o.appendChild(r)
            }

            function el(e, t) {
                return (0, l.useCallback)(n => {
                    n && er(n.getRootNode(), e, t)
                }, [e, t])
            }

            function ea(e) {
                if (!e) return;
                let t = e => e.stopImmediatePropagation();
                document.addEventListener("focusin", t, !0), document.addEventListener("focusout", t, !0);
                try {
                    e.focus({
                        preventScroll: !0
                    })
                } finally {
                    document.removeEventListener("focusin", t, !0), document.removeEventListener("focusout", t, !0)
                }
            }
            var es = (0, l.forwardRef)(function(e, t) {
                    let {
                        element: n,
                        timestamp: o,
                        selectedText: r,
                        placeholder: a = "What should change?",
                        initialValue: i = "",
                        submitLabel: c = "Add",
                        onSubmit: d,
                        onCancel: _,
                        onDelete: u,
                        onOpenSource: h,
                        allowEmpty: g = !1,
                        accentColor: p = "#3c82f7",
                        computedStyles: y,
                        disabled: f = !1,
                        preview: x = !1,
                        resetOnPreview: b = !0,
                        variant: v = "popup"
                    } = e, w = "card" === v, [k, j] = (0, l.useState)(i), [C, S] = (0, l.useState)(!1), [M, N] = (0, l.useState)(!1), L = (0, l.useRef)(null), R = (0, l.useRef)(null), E = r ? ' "'.concat(r.slice(0, 30)).concat(r.length > 30 ? "..." : "", '"') : "";
                    (0, l.useLayoutEffect)(() => {
                        let e = R.current,
                            t = L.current;
                        if (!w || !e || !t) return;
                        let o = () => {
                            e.style.setProperty("--editor-field-height", "".concat(t.offsetHeight, "px"))
                        };
                        if (o(), "CanvasRenderingContext2D" in window) {
                            let o = document.createElement("canvas").getContext("2d");
                            if (o) {
                                var r;
                                let l = getComputedStyle(t).fontFamily;
                                o.font = "13px ".concat(l);
                                let a = o.measureText(i.replace(/\s+/g, " ")).width;
                                o.font = "italic 12px ".concat(l);
                                let s = Math.min(200, Math.max(120, Math.ceil(Math.max(a, o.measureText(n + E).width)) + 24));
                                null === (r = e.closest("[data-annotation-card]")) || void 0 === r || r.style.setProperty("--preview-width", "".concat(s, "px"));
                                let c = e.querySelector("[data-shared-note]");
                                c && c.toggleAttribute("data-truncated", a > s - 24)
                            }
                        }
                        let l = "undefined" != typeof ResizeObserver ? new ResizeObserver(o) : null;
                        return null == l || l.observe(t), () => null == l ? void 0 : l.disconnect()
                    }, [w, n, i, E]), (0, l.useLayoutEffect)(() => {
                        x && b && (j(i), N(!1), L.current && (L.current.scrollTop = 0, L.current.scrollLeft = 0))
                    }, [x, b, i]), (0, l.useImperativeHandle)(t, () => ({
                        focus() {
                            let e = L.current;
                            ea(e), e && (e.selectionStart = e.selectionEnd = e.value.length, e.scrollTop = w ? 0 : e.scrollHeight)
                        }
                    }), [w]);
                    let I = (0, l.useCallback)(() => {
                        !f && (k.trim() || g) && d(k.trim())
                    }, [f, k, g, d]);
                    return (0, s.jsxs)("div", {
                        ref: R,
                        className: w ? en.sharedForm : void 0,
                        style: w ? void 0 : {
                            display: "contents"
                        },
                        "data-annotation-editor": !0,
                        "data-preview": x || void 0,
                        children: [(0, s.jsxs)("div", {
                            className: en.header,
                            "data-editor-heading": !0,
                            children: [y && Object.keys(y).length > 0 ? (0, s.jsxs)("button", {
                                className: en.headerToggle,
                                onClick: () => {
                                    N(!M), M && m(() => ea(L.current), 0)
                                },
                                type: "button",
                                children: [(0, s.jsx)("svg", {
                                    className: "".concat(en.chevron, " ").concat(M ? en.expanded : ""),
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 14 14",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    children: (0, s.jsx)("path", {
                                        d: "M5.5 10.25L9 7.25L5.75 4",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                }), (0, s.jsxs)("span", {
                                    className: en.element,
                                    children: [n, w && E && (0, s.jsx)("span", {
                                        className: en.previewExcerpt,
                                        children: E
                                    })]
                                })]
                            }) : (0, s.jsxs)("span", {
                                className: en.element,
                                children: [n, w && E && (0, s.jsx)("span", {
                                    className: en.previewExcerpt,
                                    children: E
                                })]
                            }), o && (0, s.jsx)("span", {
                                className: en.timestamp,
                                children: o
                            })]
                        }), h && (0, s.jsx)("div", {
                            className: w ? en.sharedExtra : void 0,
                            style: w ? void 0 : {
                                display: "contents"
                            },
                            children: (0, s.jsx)("div", {
                                className: w ? en.sharedExtraInner : void 0,
                                style: w ? void 0 : {
                                    display: "contents"
                                },
                                children: (0, s.jsx)("button", {
                                    type: "button",
                                    className: en.sourceAction,
                                    onClick: h,
                                    children: "Open in editor"
                                })
                            })
                        }), y && Object.keys(y).length > 0 && (0, s.jsx)("div", {
                            className: "".concat(en.stylesWrapper, " ").concat(M ? en.expanded : ""),
                            children: (0, s.jsx)("div", {
                                className: en.stylesInner,
                                children: (0, s.jsx)("div", {
                                    className: en.stylesBlock,
                                    children: Object.entries(y).map(e => {
                                        let [t, n] = e;
                                        return (0, s.jsxs)("div", {
                                            className: en.styleLine,
                                            children: [(0, s.jsx)("span", {
                                                className: en.styleProperty,
                                                children: t.replace(/([A-Z])/g, "-$1").toLowerCase()
                                            }), ": ", (0, s.jsx)("span", {
                                                className: en.styleValue,
                                                children: n
                                            }), ";"]
                                        }, t)
                                    })
                                })
                            })
                        }), r && (0, s.jsx)("div", {
                            className: w ? en.sharedExtra : void 0,
                            style: w ? void 0 : {
                                display: "contents"
                            },
                            children: (0, s.jsx)("div", {
                                className: w ? en.sharedExtraInner : void 0,
                                style: w ? void 0 : {
                                    display: "contents"
                                },
                                children: (0, s.jsxs)("div", {
                                    className: en.quote,
                                    children: ["“", r.slice(0, 80), r.length > 80 ? "..." : "", "”"]
                                })
                            })
                        }), (0, s.jsx)("div", {
                            "data-shared-note": !0,
                            className: w ? en.sharedNote : void 0,
                            style: w ? {
                                "--field-border": C ? p : void 0
                            } : {
                                display: "contents"
                            },
                            children: (0, s.jsx)("div", {
                                className: w ? en.sharedNoteContent : void 0,
                                style: w ? void 0 : {
                                    display: "contents"
                                },
                                children: (0, s.jsx)("textarea", {
                                    ref: L,
                                    className: en.textarea,
                                    readOnly: x,
                                    "aria-hidden": x,
                                    style: w ? void 0 : {
                                        borderColor: C ? p : void 0
                                    },
                                    placeholder: a,
                                    value: x ? k.replace(/\s+/g, " ") : k,
                                    onChange: e => j(e.target.value),
                                    onFocus: () => S(!0),
                                    onBlur: () => S(!1),
                                    rows: 2,
                                    onKeyDown: e => {
                                        e.stopPropagation(), e.nativeEvent.isComposing || ("Enter" !== e.key || e.shiftKey || (e.preventDefault(), I()), "Escape" === e.key && _())
                                    }
                                })
                            })
                        }), (0, s.jsx)("div", {
                            "data-editor-actions": !0,
                            className: w ? en.sharedActions : void 0,
                            style: w ? void 0 : {
                                display: "contents"
                            },
                            children: (0, s.jsxs)("div", {
                                className: en.actions,
                                children: [u && (0, s.jsx)("div", {
                                    className: en.deleteWrapper,
                                    children: (0, s.jsx)("button", {
                                        className: en.deleteButton,
                                        onClick: u,
                                        type: "button",
                                        "aria-label": "Delete annotation",
                                        children: "Delete"
                                    })
                                }), (0, s.jsx)("button", {
                                    className: en.cancel,
                                    onClick: _,
                                    children: "Cancel"
                                }), (0, s.jsx)("button", {
                                    className: en.submit,
                                    style: {
                                        backgroundColor: p,
                                        opacity: k.trim() || g ? 1 : .4
                                    },
                                    onClick: I,
                                    disabled: f || !k.trim() && !g,
                                    children: c
                                })]
                            })
                        })]
                    })
                }),
                ei = (0, l.forwardRef)(function(e, t) {
                    let {
                        element: n,
                        timestamp: o,
                        selectedText: r,
                        placeholder: a = "What should change?",
                        initialValue: i = "",
                        submitLabel: c = "Add",
                        onSubmit: d,
                        onCancel: _,
                        onDelete: u,
                        onOpenSource: h,
                        allowEmpty: g = !1,
                        style: p,
                        accentColor: y = "#3c82f7",
                        isExiting: f = !1,
                        onExitComplete: x,
                        lightMode: b = !1,
                        computedStyles: v
                    } = e, [w, k] = (0, l.useState)(!1), [j, C] = (0, l.useState)("initial"), S = (0, l.useRef)(null), M = (0, l.useRef)(null);
                    (0, l.useEffect)(() => {
                        var e;
                        er(null === (e = M.current) || void 0 === e ? void 0 : e.getRootNode(), "annotation-popup", et)
                    }, []);
                    let N = (0, l.useRef)(null);
                    (0, l.useEffect)(() => {
                        let e = m(() => {
                            C(e => "initial" === e ? "enter" : e)
                        }, 0);
                        return () => {
                            clearTimeout(e), N.current && clearTimeout(N.current)
                        }
                    }, []), (0, l.useEffect)(() => {
                        if (f) return;
                        let e = m(() => {
                            var e;
                            return null === (e = S.current) || void 0 === e ? void 0 : e.focus()
                        }, 50);
                        return () => clearTimeout(e)
                    }, [f]);
                    let L = (0, l.useCallback)(() => {
                        N.current && clearTimeout(N.current), k(!0), N.current = m(() => {
                            var e;
                            k(!1), null === (e = S.current) || void 0 === e || e.focus()
                        }, 250)
                    }, []);
                    (0, l.useImperativeHandle)(t, () => ({
                        shake: L
                    }), [L]);
                    let R = (0, l.useCallback)(() => {
                            if (x) {
                                _();
                                return
                            }
                            C("exit")
                        }, [_, x]),
                        E = f ? "exit" : j;
                    ee(M, "exit" === E, () => {
                        f ? null == x || x() : _()
                    });
                    let I = [en.popup, b ? en.light : "", "enter" === E ? en.enter : "", "entered" === E ? en.entered : "", "exit" === E ? en.exit : "", w && "exit" !== E ? en.shake : ""].filter(Boolean).join(" ");
                    return (0, s.jsx)("div", {
                        ref: M,
                        className: I,
                        "data-annotation-popup": !0,
                        style: p,
                        onAnimationEnd: e => {
                            e.target === e.currentTarget && e.animationName.includes("popupEnter") && !f && C("entered")
                        },
                        onKeyDownCapture: e => {
                            "Escape" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), e.stopPropagation(), R())
                        },
                        onClick: e => e.stopPropagation(),
                        children: (0, s.jsx)(es, {
                            ref: S,
                            element: n,
                            timestamp: o,
                            selectedText: r,
                            placeholder: a,
                            initialValue: i,
                            submitLabel: c,
                            onSubmit: d,
                            onCancel: R,
                            onDelete: u,
                            onOpenSource: h,
                            allowEmpty: g,
                            accentColor: y,
                            computedStyles: v,
                            disabled: "exit" === E
                        })
                    })
                }),
                ec = ".icon-transitions-module__iconState___uqK9J {\n  transition: opacity 0.2s ease, transform 0.2s ease;\n  transform-origin: center;\n}\n\n.icon-transitions-module__iconStateFast___HxlMm {\n  transition: opacity 0.15s ease, transform 0.15s ease;\n  transform-origin: center;\n}\n\n.icon-transitions-module__iconFade___nPwXg {\n  transition: opacity 0.2s ease;\n}\n\n.icon-transitions-module__iconFadeFast___Ofb2t {\n  transition: opacity 0.15s ease;\n}\n\n.icon-transitions-module__visible___PlHsU {\n  opacity: 1 !important;\n}\n\n.icon-transitions-module__visibleScaled___8Qog- {\n  opacity: 1 !important;\n  transform: scale(1);\n}\n\n.icon-transitions-module__hidden___ETykt {\n  opacity: 0 !important;\n}\n\n.icon-transitions-module__hiddenScaled___JXn-m {\n  opacity: 0 !important;\n  transform: scale(0.8);\n}\n\n.icon-transitions-module__sending___uaLN- {\n  opacity: 0.5 !important;\n  transform: scale(0.8);\n}",
                ed = {
                    iconState: "icon-transitions-module__iconState___uqK9J",
                    iconStateFast: "icon-transitions-module__iconStateFast___HxlMm",
                    iconFade: "icon-transitions-module__iconFade___nPwXg",
                    iconFadeFast: "icon-transitions-module__iconFadeFast___Ofb2t",
                    visible: "icon-transitions-module__visible___PlHsU",
                    visibleScaled: "icon-transitions-module__visibleScaled___8Qog-",
                    hidden: "icon-transitions-module__hidden___ETykt",
                    hiddenScaled: "icon-transitions-module__hiddenScaled___JXn-m",
                    sending: "icon-transitions-module__sending___uaLN-"
                },
                e_ = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        children: (0, s.jsx)("path", {
                            d: "M8 3v10M3 8h10",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })
                    })
                },
                eu = e => {
                    let {
                        size: t = 20,
                        ...n
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 20 20",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        ...n,
                        children: [(0, s.jsx)("circle", {
                            cx: "10",
                            cy: "10",
                            r: "5.375",
                            stroke: "currentColor",
                            strokeWidth: "1.25"
                        }), (0, s.jsx)("path", {
                            d: "M8.5 8.5C8.73 7.85 9.31 7.49 10 7.5C10.86 7.51 11.5 8.13 11.5 9C11.5 10.08 10 10.5 10 10.5V10.75",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("circle", {
                            cx: "10",
                            cy: "12.625",
                            r: "0.625",
                            fill: "currentColor"
                        })]
                    })
                },
                eh = e => {
                    let {
                        size: t = 24,
                        copied: n = !1,
                        tint: o
                    } = e;
                    return (0, s.jsxs)("svg", {
                        ref: el("icon-transitions", ec),
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        style: o ? {
                            color: o,
                            transition: "color 0.3s ease"
                        } : void 0,
                        children: [(0, s.jsxs)("g", {
                            className: "".concat(ed.iconState, " ").concat(n ? ed.hiddenScaled : ed.visibleScaled),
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
                        }), (0, s.jsxs)("g", {
                            className: "".concat(ed.iconState, " ").concat(n ? ed.visibleScaled : ed.hiddenScaled),
                            children: [(0, s.jsx)("path", {
                                d: "M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",
                                stroke: "var(--agentation-color-green)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0, s.jsx)("path", {
                                d: "M15 10L11 14.25L9.25 12.25",
                                stroke: "var(--agentation-color-green)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        })]
                    })
                },
                em = e => {
                    let {
                        size: t = 24,
                        state: n = "idle"
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("g", {
                            className: "".concat(ed.iconStateFast, " ").concat("idle" === n ? ed.visibleScaled : "sending" === n ? ed.sending : ed.hiddenScaled),
                            children: (0, s.jsx)("path", {
                                d: "M9.875 14.125L12.3506 19.6951C12.7184 20.5227 13.9091 20.4741 14.2083 19.6193L18.8139 6.46032C19.0907 5.6695 18.3305 4.90933 17.5397 5.18611L4.38072 9.79174C3.52589 10.0909 3.47731 11.2816 4.30494 11.6494L9.875 14.125ZM9.875 14.125L13.375 10.625",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        }), (0, s.jsxs)("g", {
                            className: "".concat(ed.iconStateFast, " ").concat("sent" === n ? ed.visibleScaled : ed.hiddenScaled),
                            children: [(0, s.jsx)("path", {
                                d: "M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",
                                stroke: "var(--agentation-color-green)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0, s.jsx)("path", {
                                d: "M15 10L11 14.25L9.25 12.25",
                                stroke: "var(--agentation-color-green)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })]
                        }), (0, s.jsxs)("g", {
                            className: "".concat(ed.iconStateFast, " ").concat("failed" === n ? ed.visibleScaled : ed.hiddenScaled),
                            children: [(0, s.jsx)("path", {
                                d: "M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",
                                stroke: "var(--agentation-color-red)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }), (0, s.jsx)("path", {
                                d: "M12 8V12",
                                stroke: "var(--agentation-color-red)",
                                strokeWidth: "1.5",
                                strokeLinecap: "round"
                            }), (0, s.jsx)("circle", {
                                cx: "12",
                                cy: "15",
                                r: "0.5",
                                fill: "var(--agentation-color-red)",
                                stroke: "var(--agentation-color-red)",
                                strokeWidth: "1"
                            })]
                        })]
                    })
                },
                eg = e => {
                    let {
                        size: t = 24,
                        isOpen: n = !0
                    } = e;
                    return (0, s.jsxs)("svg", {
                        ref: el("icon-transitions", ec),
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsxs)("g", {
                            className: "".concat(ed.iconFade, " ").concat(n ? ed.visible : ed.hidden),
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
                        }), (0, s.jsxs)("g", {
                            className: "".concat(ed.iconFade, " ").concat(n ? ed.hidden : ed.visible),
                            children: [(0, s.jsx)("path", {
                                d: "M18.6025 9.28503C18.9174 8.9701 19.4364 8.99481 19.7015 9.35271C20.1484 9.95606 20.4943 10.507 20.7342 10.9199C21.134 11.6086 21.1329 12.4454 20.7303 13.1328C20.2144 14.013 19.2151 15.5225 17.7723 16.8193C16.3293 18.1162 14.3852 19.2497 12.0008 19.25C11.4192 19.25 10.8638 19.1823 10.3355 19.0613C9.77966 18.934 9.63498 18.2525 10.0382 17.8493C10.2412 17.6463 10.5374 17.573 10.8188 17.6302C11.1993 17.7076 11.5935 17.75 12.0008 17.75C13.8848 17.7497 15.4867 16.8568 16.7693 15.7041C18.0522 14.5511 18.9606 13.1867 19.4363 12.375C19.5656 12.1543 19.5659 11.8943 19.4373 11.6729C19.2235 11.3049 18.921 10.8242 18.5364 10.3003C18.3085 9.98991 18.3302 9.5573 18.6025 9.28503ZM12.0008 4.75C12.5814 4.75006 13.1358 4.81803 13.6632 4.93953C14.2182 5.06741 14.362 5.74812 13.9593 6.15091C13.7558 6.35435 13.4589 6.42748 13.1771 6.36984C12.7983 6.29239 12.4061 6.25006 12.0008 6.25C10.1167 6.25 8.51415 7.15145 7.23028 8.31543C5.94678 9.47919 5.03918 10.8555 4.56426 11.6729C4.43551 11.8945 4.43582 12.1542 4.56524 12.375C4.77587 12.7343 5.07189 13.2012 5.44718 13.7105C5.67623 14.0213 5.65493 14.4552 5.38193 14.7282C5.0671 15.0431 4.54833 15.0189 4.28292 14.6614C3.84652 14.0736 3.50813 13.5369 3.27129 13.1328C2.86831 12.4451 2.86717 11.6088 3.26739 10.9199C3.78185 10.0345 4.77959 8.51239 6.22247 7.2041C7.66547 5.89584 9.61202 4.75 12.0008 4.75Z",
                                fill: "currentColor"
                            }), (0, s.jsx)("path", {
                                d: "M5 19L19 5",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round"
                            })]
                        })]
                    })
                },
                ep = e => {
                    let {
                        size: t = 24,
                        isPaused: n = !1
                    } = e;
                    return (0, s.jsxs)("svg", {
                        ref: el("icon-transitions", ec),
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsxs)("g", {
                            className: "".concat(ed.iconFadeFast, " ").concat(n ? ed.hidden : ed.visible),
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
                        }), (0, s.jsx)("path", {
                            className: "".concat(ed.iconFadeFast, " ").concat(n ? ed.visible : ed.hidden),
                            d: "M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        })]
                    })
                },
                ey = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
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
                },
                ef = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: (0, s.jsx)("path", {
                            d: "M13.5 4C14.7426 4 15.75 5.00736 15.75 6.25V7H18.5C18.9142 7 19.25 7.33579 19.25 7.75C19.25 8.16421 18.9142 8.5 18.5 8.5H17.9678L17.6328 16.2217C17.61 16.7475 17.5912 17.1861 17.5469 17.543C17.5015 17.9087 17.4225 18.2506 17.2461 18.5723C16.9747 19.0671 16.5579 19.4671 16.0518 19.7168C15.7227 19.8791 15.3772 19.9422 15.0098 19.9717C14.6514 20.0004 14.2126 20 13.6865 20H10.3135C9.78735 20 9.34856 20.0004 8.99023 19.9717C8.62278 19.9422 8.27729 19.8791 7.94824 19.7168C7.44205 19.4671 7.02532 19.0671 6.75391 18.5723C6.57751 18.2506 6.49853 17.9087 6.45312 17.543C6.40883 17.1861 6.39005 16.7475 6.36719 16.2217L6.03223 8.5H5.5C5.08579 8.5 4.75 8.16421 4.75 7.75C4.75 7.33579 5.08579 7 5.5 7H8.25V6.25C8.25 5.00736 9.25736 4 10.5 4H13.5ZM7.86621 16.1562C7.89013 16.7063 7.90624 17.0751 7.94141 17.3584C7.97545 17.6326 8.02151 17.7644 8.06934 17.8516C8.19271 18.0763 8.38239 18.2577 8.6123 18.3711C8.70153 18.4151 8.83504 18.4545 9.11035 18.4766C9.39482 18.4994 9.76335 18.5 10.3135 18.5H13.6865C14.2367 18.5 14.6052 18.4994 14.8896 18.4766C15.165 18.4545 15.2985 18.4151 15.3877 18.3711C15.6176 18.2577 15.8073 18.0763 15.9307 17.8516C15.9785 17.7644 16.0245 17.6326 16.0586 17.3584C16.0938 17.0751 16.1099 16.7063 16.1338 16.1562L16.4668 8.5H7.5332L7.86621 16.1562ZM9.97656 10.75C10.3906 10.7371 10.7371 11.0626 10.75 11.4766L10.875 15.4766C10.8879 15.8906 10.5624 16.2371 10.1484 16.25C9.73443 16.2629 9.38794 15.9374 9.375 15.5234L9.25 11.5234C9.23706 11.1094 9.56255 10.7629 9.97656 10.75ZM14.0244 10.75C14.4384 10.7635 14.7635 11.1105 14.75 11.5244L14.6201 15.5244C14.6066 15.9384 14.2596 16.2634 13.8457 16.25C13.4317 16.2365 13.1067 15.8896 13.1201 15.4756L13.251 11.4756C13.2645 11.0617 13.6105 10.7366 14.0244 10.75ZM10.5 5.5C10.0858 5.5 9.75 5.83579 9.75 6.25V7H14.25V6.25C14.25 5.83579 13.9142 5.5 13.5 5.5H10.5Z",
                            fill: "currentColor"
                        })
                    })
                },
                ex = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsxs)("g", {
                            clipPath: "url(#clip0_2_53)",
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
                        }), (0, s.jsx)("defs", {
                            children: (0, s.jsx)("clipPath", {
                                id: "clip0_2_53",
                                children: (0, s.jsx)("rect", {
                                    width: "24",
                                    height: "24",
                                    fill: "white"
                                })
                            })
                        })]
                    })
                },
                eb = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 20 20",
                        fill: "none",
                        children: [(0, s.jsx)("path", {
                            d: "M9.99999 12.7082C11.4958 12.7082 12.7083 11.4956 12.7083 9.99984C12.7083 8.50407 11.4958 7.2915 9.99999 7.2915C8.50422 7.2915 7.29166 8.50407 7.29166 9.99984C7.29166 11.4956 8.50422 12.7082 9.99999 12.7082Z",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M10 3.9585V5.05698",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M10 14.9429V16.0414",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M5.7269 5.72656L6.50682 6.50649",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M13.4932 13.4932L14.2731 14.2731",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M3.95834 10H5.05683",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M14.9432 10H16.0417",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M5.7269 14.2731L6.50682 13.4932",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        }), (0, s.jsx)("path", {
                            d: "M13.4932 6.50649L14.2731 5.72656",
                            stroke: "currentColor",
                            strokeWidth: "1.25",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    })
                },
                ev = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 20 20",
                        fill: "none",
                        children: (0, s.jsx)("path", {
                            d: "M15.5 10.4955C15.4037 11.5379 15.0124 12.5314 14.3721 13.3596C13.7317 14.1878 12.8688 14.8165 11.8841 15.1722C10.8995 15.5278 9.83397 15.5957 8.81217 15.3679C7.79038 15.1401 6.8546 14.6259 6.11434 13.8857C5.37408 13.1454 4.85995 12.2096 4.63211 11.1878C4.40427 10.166 4.47215 9.10048 4.82781 8.11585C5.18346 7.13123 5.81218 6.26825 6.64039 5.62791C7.4686 4.98756 8.46206 4.59634 9.5045 4.5C8.89418 5.32569 8.60049 6.34302 8.67685 7.36695C8.75321 8.39087 9.19454 9.35339 9.92058 10.0794C10.6466 10.8055 11.6091 11.2468 12.6331 11.3231C13.657 11.3995 14.6743 11.1058 15.5 10.4955Z",
                            stroke: "currentColor",
                            strokeWidth: "1.13793",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                },
                ew = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0, s.jsx)("path", {
                            d: "M11.3799 6.9572L9.05645 4.63375M11.3799 6.9572L6.74949 11.5699C6.61925 11.6996 6.45577 11.791 6.277 11.8339L4.29549 12.3092C3.93194 12.3964 3.60478 12.0683 3.69297 11.705L4.16585 9.75693C4.20893 9.57947 4.29978 9.4172 4.42854 9.28771L9.05645 4.63375M11.3799 6.9572L12.3455 5.98759C12.9839 5.34655 12.9839 4.31002 12.3455 3.66897C11.7033 3.02415 10.6594 3.02415 10.0172 3.66897L9.06126 4.62892L9.05645 4.63375",
                            stroke: "currentColor",
                            strokeWidth: "0.9",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                },
                ek = e => {
                    let {
                        size: t = 16
                    } = e;
                    return (0, s.jsx)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        xmlns: "http://www.w3.org/2000/svg",
                        children: (0, s.jsx)("path", {
                            d: "M8.5 3.5L4 8L8.5 12.5",
                            stroke: "currentColor",
                            strokeWidth: "1.5",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })
                    })
                },
                ej = e => {
                    let {
                        size: t = 24
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: t,
                        height: t,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        children: [(0, s.jsx)("rect", {
                            x: "3",
                            y: "3",
                            width: "18",
                            height: "18",
                            rx: "2",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        }), (0, s.jsx)("line", {
                            x1: "3",
                            y1: "9",
                            x2: "21",
                            y2: "9",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        }), (0, s.jsx)("line", {
                            x1: "9",
                            y1: "9",
                            x2: "9",
                            y2: "21",
                            stroke: "currentColor",
                            strokeWidth: "1.5"
                        })]
                    })
                },
                eC = e => {
                    let {
                        content: t,
                        children: n,
                        ...o
                    } = e, [r, i] = (0, l.useState)(!1), [c, d] = (0, l.useState)(!1), [_, u] = (0, l.useState)({
                        top: 0,
                        right: 0
                    }), h = (0, l.useRef)(null), g = (0, l.useRef)(null), p = (0, l.useRef)(null), y = () => {
                        if (h.current) {
                            let e = h.current.getBoundingClientRect();
                            u({
                                top: e.top + e.height / 2,
                                right: window.innerWidth - e.left + 8
                            })
                        }
                    };
                    return (0, l.useEffect)(() => () => {
                        g.current && clearTimeout(g.current), p.current && clearTimeout(p.current)
                    }, []), (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsx)("span", {
                            ref: h,
                            onMouseEnter: () => {
                                d(!0), p.current && (clearTimeout(p.current), p.current = null), y(), g.current = m(() => {
                                    i(!0)
                                }, 500)
                            },
                            onMouseLeave: () => {
                                g.current && (clearTimeout(g.current), g.current = null), i(!1), p.current = m(() => {
                                    d(!1)
                                }, 150)
                            },
                            ...o,
                            children: n
                        }), c && (0, a.createPortal)((0, s.jsx)("div", {
                            "data-feedback-toolbar": !0,
                            style: {
                                position: "fixed",
                                top: _.top,
                                right: _.right,
                                transform: "translateY(-50%)",
                                padding: "6px 10px",
                                background: "#383838",
                                color: "rgba(255, 255, 255, 0.7)",
                                fontSize: "11px",
                                fontWeight: 400,
                                lineHeight: "14px",
                                borderRadius: "10px",
                                width: "180px",
                                textAlign: "left",
                                zIndex: 100020,
                                pointerEvents: "none",
                                boxShadow: "0px 1px 8px rgba(0, 0, 0, 0.28)",
                                opacity: r ? 1 : 0,
                                transition: "opacity 0.15s ease"
                            },
                            children: t
                        }), document.body)]
                    })
                },
                eS = e => {
                    let {
                        content: t
                    } = e;
                    return (0, s.jsx)(eC, {
                        className: "styles-module__tooltip___mcXL2",
                        content: t,
                        children: (0, s.jsx)(eu, {
                            className: "styles-module__tooltipIcon___Nq2nD"
                        })
                    })
                },
                eM = {
                    toolbar: "styles-module__toolbar___wNsdK",
                    markersLayer: "styles-module__markersLayer___-25j1",
                    fixedMarkersLayer: "styles-module__fixedMarkersLayer___ffyX6",
                    controlsContent: "styles-module__controlsContent___9GJWU",
                    disableTransitions: "styles-module__disableTransitions___EopxO",
                    positionContext: "styles-module__positionContext___AZFHE",
                    toolbarContainer: "styles-module__toolbarContainer___dIhma",
                    entrance: "styles-module__entrance___sgHd8",
                    toolbarEnter: "styles-module__toolbarEnter___u8RRu",
                    hiding: "styles-module__hiding___1td44",
                    toolbarHide: "styles-module__toolbarHide___y8kaT",
                    collapsed: "styles-module__collapsed___Rydsn",
                    expanded: "styles-module__expanded___ofKPx",
                    serverConnected: "styles-module__serverConnected___Gfbou",
                    buttonWrapper: "styles-module__buttonWrapper___rBcdv",
                    toggleWrapper: "styles-module__toggleWrapper___7N0-q",
                    togglePlaceholder: "styles-module__togglePlaceholder___wnqrL",
                    toggleContent: "styles-module__toggleContent___0yfyP",
                    expandedToggle: "styles-module__expandedToggle___F7SRN",
                    toggleGlyph: "styles-module__toggleGlyph___R7Oom",
                    toggleIcon: "styles-module__toggleIcon___Jbtus",
                    toggleTopLine: "styles-module__toggleTopLine___hQaCm",
                    toggleMiddleLine: "styles-module__toggleMiddleLine___sFFVe",
                    toggleBottomLine: "styles-module__toggleBottomLine___V-jX3",
                    toggleSparkle: "styles-module__toggleSparkle___eeF99",
                    controlButton: "styles-module__controlButton___8Q0jc",
                    visible: "styles-module__visible___KHwEW",
                    hidden: "styles-module__hidden___Ae8H4",
                    badge: "styles-module__badge___2XsgF",
                    fadeOut: "styles-module__fadeOut___6Ut6-",
                    badgeEnter: "styles-module__badgeEnter___mVQLj",
                    statusShowing: "styles-module__statusShowing___te6iu",
                    buttonBadge: "styles-module__buttonBadge___NeFWb",
                    mcpIndicator: "styles-module__mcpIndicator___zGJeL",
                    connected: "styles-module__connected___7c28g",
                    mcpIndicatorPulseConnected: "styles-module__mcpIndicatorPulseConnected___EDodZ",
                    connecting: "styles-module__connecting___uo-CW",
                    mcpIndicatorPulseConnecting: "styles-module__mcpIndicatorPulseConnecting___cCYte",
                    connectionIndicatorWrapper: "styles-module__connectionIndicatorWrapper___L-e-3",
                    connectionIndicator: "styles-module__connectionIndicator___afk9p",
                    connectionIndicatorVisible: "styles-module__connectionIndicatorVisible___C-i5B",
                    connectionIndicatorConnected: "styles-module__connectionIndicatorConnected___IY8pR",
                    connectionPulse: "styles-module__connectionPulse___-Zycw",
                    connectionIndicatorDisconnected: "styles-module__connectionIndicatorDisconnected___kmpaZ",
                    connectionIndicatorConnecting: "styles-module__connectionIndicatorConnecting___QmSLH",
                    buttonTooltip: "styles-module__buttonTooltip___Burd9",
                    tooltipsInSession: "styles-module__tooltipsInSession___-0lHH",
                    sendButtonWrapper: "styles-module__sendButtonWrapper___UUxG6",
                    sendButtonVisible: "styles-module__sendButtonVisible___WPSQU",
                    shortcut: "styles-module__shortcut___lEAQk",
                    tooltipBelow: "styles-module__tooltipBelow___m6ats",
                    tooltipsHidden: "styles-module__tooltipsHidden___VtLJG",
                    tooltipVisible: "styles-module__tooltipVisible___0jcCv",
                    buttonWrapperAlignLeft: "styles-module__buttonWrapperAlignLeft___myzIp",
                    buttonWrapperAlignRight: "styles-module__buttonWrapperAlignRight___HCQFR",
                    divider: "styles-module__divider___c--s1",
                    overlay: "styles-module__overlay___Q1O9y",
                    hoverHighlight: "styles-module__hoverHighlight___ogakW",
                    enter: "styles-module__enter___WFIki",
                    hoverHighlightIn: "styles-module__hoverHighlightIn___6WYHY",
                    multiSelectOutline: "styles-module__multiSelectOutline___cSJ-m",
                    fadeIn: "styles-module__fadeIn___b9qmf",
                    exit: "styles-module__exit___fyOJ0",
                    singleSelectOutline: "styles-module__singleSelectOutline___QhX-O",
                    hoverTooltip: "styles-module__hoverTooltip___bvLk7",
                    hoverTooltipIn: "styles-module__hoverTooltipIn___FYGQx",
                    hoverReactPath: "styles-module__hoverReactPath___gx1IJ",
                    hoverElementName: "styles-module__hoverElementName___QMLMl",
                    marker: "styles-module__marker___6sQrs",
                    clearing: "styles-module__clearing___FQ--7",
                    markerIn: "styles-module__markerIn___5FaAP",
                    markerOut: "styles-module__markerOut___GU5jX",
                    pending: "styles-module__pending___2IHLC",
                    fixed: "styles-module__fixed___dBMHC",
                    multiSelect: "styles-module__multiSelect___YWiuz",
                    hovered: "styles-module__hovered___ZgXIy",
                    renumber: "styles-module__renumber___nCTxD",
                    renumberRoll: "styles-module__renumberRoll___Wgbq3",
                    markerTooltip: "styles-module__markerTooltip___aLJID",
                    tooltipIn: "styles-module__tooltipIn___0N31w",
                    markerQuote: "styles-module__markerQuote___FHmrz",
                    markerNote: "styles-module__markerNote___QkrrS",
                    markerHint: "styles-module__markerHint___2iF-6",
                    settingsPanel: "styles-module__settingsPanel___OxX3Y",
                    settingsHeader: "styles-module__settingsHeader___pwDY9",
                    settingsBrand: "styles-module__settingsBrand___0gJeM",
                    settingsBrandSlash: "styles-module__settingsBrandSlash___uTG18",
                    settingsVersion: "styles-module__settingsVersion___TUcFq",
                    settingsSection: "styles-module__settingsSection___m-YM2",
                    settingsLabel: "styles-module__settingsLabel___8UjfX",
                    cycleButton: "styles-module__cycleButton___FMKfw",
                    cycleDot: "styles-module__cycleDot___nPgLY",
                    dropdownButton: "styles-module__dropdownButton___16NPz",
                    toggleLabel: "styles-module__toggleLabel___Xm8Aa",
                    customCheckbox: "styles-module__customCheckbox___U39ax",
                    sliderLabel: "styles-module__sliderLabel___U8sPr",
                    slider: "styles-module__slider___GLdxp",
                    themeToggle: "styles-module__themeToggle___2rUjA",
                    settingsOption: "styles-module__settingsOption___UNa12",
                    selected: "styles-module__selected___OwRqP",
                    settingsPanelContainer: "styles-module__settingsPanelContainer___Xksv8",
                    settingsPage: "styles-module__settingsPage___6YfHH",
                    slideLeft: "styles-module__slideLeft___Ps01J",
                    automationsPage: "styles-module__automationsPage___uvCq6",
                    slideIn: "styles-module__slideIn___4-qXe",
                    settingsNavLink: "styles-module__settingsNavLink___wCzJt",
                    settingsNavLinkRight: "styles-module__settingsNavLinkRight___ZWwhj",
                    mcpNavIndicator: "styles-module__mcpNavIndicator___cl9pO",
                    mcpPulse: "styles-module__mcpPulse___uNggr",
                    settingsBackButton: "styles-module__settingsBackButton___bIe2j",
                    automationHeader: "styles-module__automationHeader___InP0r",
                    automationDescription: "styles-module__automationDescription___NKlmo",
                    learnMoreLink: "styles-module__learnMoreLink___8xv-x",
                    autoSendRow: "styles-module__autoSendRow___UblX5",
                    autoSendLabel: "styles-module__autoSendLabel___icDc2",
                    active: "styles-module__active___-zoN6",
                    webhookUrlInput: "styles-module__webhookUrlInput___2375C",
                    settingsSectionExtraPadding: "styles-module__settingsSectionExtraPadding___jdhFV",
                    settingsSectionGrow: "styles-module__settingsSectionGrow___h-5HZ",
                    settingsRow: "styles-module__settingsRow___3sdhc",
                    settingsRowMarginTop: "styles-module__settingsRowMarginTop___zA0Sp",
                    dropdownContainer: "styles-module__dropdownContainer___BVnxe",
                    settingsRowDisabled: "styles-module__settingsRowDisabled___EgS0V",
                    toggleSwitch: "styles-module__toggleSwitch___l4Ygm",
                    cycleButtonText: "styles-module__cycleButtonText___fD1LR",
                    cycleTextIn: "styles-module__cycleTextIn___Q6zJf",
                    cycleDots: "styles-module__cycleDots___LWuoQ",
                    dropdownMenu: "styles-module__dropdownMenu___k73ER",
                    scaleIn: "styles-module__scaleIn___c-r1K",
                    dropdownItem: "styles-module__dropdownItem___ylsLj",
                    settingsLabelMarker: "styles-module__settingsLabelMarker___ewdtV",
                    settingsOptions: "styles-module__settingsOptions___LyrBA",
                    sliderContainer: "styles-module__sliderContainer___ducXj",
                    sliderLabels: "styles-module__sliderLabels___FhLDB",
                    colorOptions: "styles-module__colorOptions___iHCNX",
                    colorOption: "styles-module__colorOption___IodiY",
                    colorOptionRing: "styles-module__colorOptionRing___U2xpo",
                    settingsToggle: "styles-module__settingsToggle___fBrFn",
                    settingsToggleMarginBottom: "styles-module__settingsToggleMarginBottom___MZUyF",
                    mcpStatusDot: "styles-module__mcpStatusDot___ibgkc",
                    disconnected: "styles-module__disconnected___cHPxR",
                    mcpPulseError: "styles-module__mcpPulseError___fov9B",
                    drawCanvas: "styles-module__drawCanvas___7cG9U",
                    dragSelection: "styles-module__dragSelection___kZLq2",
                    dragCount: "styles-module__dragCount___KM90j",
                    highlightsContainer: "styles-module__highlightsContainer___-0xzG",
                    selectedElementHighlight: "styles-module__selectedElementHighlight___fyVlI",
                    scaleOut: "styles-module__scaleOut___Wctwz",
                    slideUp: "styles-module__slideUp___kgD36",
                    slideDown: "styles-module__slideDown___zcdje"
                };

            function eN(e) {
                let {
                    active: t
                } = e;
                return (0, s.jsxs)("svg", {
                    className: eM.toggleGlyph,
                    "data-active": t,
                    width: "24",
                    height: "24",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    children: [(0, s.jsx)("path", {
                        className: eM.toggleTopLine,
                        d: "M5.5 6.75H18.5"
                    }), (0, s.jsx)("path", {
                        className: eM.toggleMiddleLine,
                        d: "M5.5 12H11.5"
                    }), (0, s.jsx)("path", {
                        className: eM.toggleBottomLine,
                        d: "M5.5 17.25H9.25"
                    }), (0, s.jsx)("path", {
                        className: eM.toggleSparkle,
                        d: "M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z"
                    })]
                })
            }
            var eL = {
                    navigation: {
                        width: 800,
                        height: 56
                    },
                    hero: {
                        width: 800,
                        height: 320
                    },
                    header: {
                        width: 800,
                        height: 80
                    },
                    section: {
                        width: 800,
                        height: 400
                    },
                    sidebar: {
                        width: 240,
                        height: 400
                    },
                    footer: {
                        width: 800,
                        height: 160
                    },
                    modal: {
                        width: 480,
                        height: 300
                    },
                    card: {
                        width: 280,
                        height: 240
                    },
                    text: {
                        width: 400,
                        height: 120
                    },
                    image: {
                        width: 320,
                        height: 200
                    },
                    video: {
                        width: 480,
                        height: 270
                    },
                    table: {
                        width: 560,
                        height: 220
                    },
                    grid: {
                        width: 600,
                        height: 300
                    },
                    list: {
                        width: 300,
                        height: 180
                    },
                    chart: {
                        width: 400,
                        height: 240
                    },
                    button: {
                        width: 140,
                        height: 40
                    },
                    input: {
                        width: 280,
                        height: 56
                    },
                    form: {
                        width: 360,
                        height: 320
                    },
                    tabs: {
                        width: 480,
                        height: 240
                    },
                    dropdown: {
                        width: 200,
                        height: 200
                    },
                    toggle: {
                        width: 44,
                        height: 24
                    },
                    search: {
                        width: 320,
                        height: 44
                    },
                    avatar: {
                        width: 48,
                        height: 48
                    },
                    badge: {
                        width: 80,
                        height: 28
                    },
                    breadcrumb: {
                        width: 300,
                        height: 24
                    },
                    pagination: {
                        width: 300,
                        height: 36
                    },
                    progress: {
                        width: 240,
                        height: 8
                    },
                    divider: {
                        width: 600,
                        height: 1
                    },
                    accordion: {
                        width: 400,
                        height: 200
                    },
                    carousel: {
                        width: 600,
                        height: 300
                    },
                    toast: {
                        width: 320,
                        height: 64
                    },
                    tooltip: {
                        width: 180,
                        height: 40
                    },
                    pricing: {
                        width: 300,
                        height: 360
                    },
                    testimonial: {
                        width: 360,
                        height: 200
                    },
                    cta: {
                        width: 600,
                        height: 160
                    },
                    alert: {
                        width: 400,
                        height: 56
                    },
                    banner: {
                        width: 800,
                        height: 48
                    },
                    stat: {
                        width: 200,
                        height: 120
                    },
                    stepper: {
                        width: 480,
                        height: 48
                    },
                    tag: {
                        width: 72,
                        height: 28
                    },
                    rating: {
                        width: 160,
                        height: 28
                    },
                    map: {
                        width: 480,
                        height: 300
                    },
                    timeline: {
                        width: 360,
                        height: 320
                    },
                    fileUpload: {
                        width: 360,
                        height: 180
                    },
                    codeBlock: {
                        width: 480,
                        height: 200
                    },
                    calendar: {
                        width: 300,
                        height: 300
                    },
                    notification: {
                        width: 360,
                        height: 72
                    },
                    productCard: {
                        width: 280,
                        height: 360
                    },
                    profile: {
                        width: 280,
                        height: 200
                    },
                    drawer: {
                        width: 320,
                        height: 400
                    },
                    popover: {
                        width: 240,
                        height: 160
                    },
                    logo: {
                        width: 120,
                        height: 40
                    },
                    faq: {
                        width: 560,
                        height: 320
                    },
                    gallery: {
                        width: 560,
                        height: 360
                    },
                    checkbox: {
                        width: 20,
                        height: 20
                    },
                    radio: {
                        width: 20,
                        height: 20
                    },
                    slider: {
                        width: 240,
                        height: 32
                    },
                    datePicker: {
                        width: 300,
                        height: 320
                    },
                    skeleton: {
                        width: 320,
                        height: 120
                    },
                    chip: {
                        width: 96,
                        height: 32
                    },
                    icon: {
                        width: 24,
                        height: 24
                    },
                    spinner: {
                        width: 32,
                        height: 32
                    },
                    feature: {
                        width: 360,
                        height: 200
                    },
                    team: {
                        width: 560,
                        height: 280
                    },
                    login: {
                        width: 360,
                        height: 360
                    },
                    contact: {
                        width: 400,
                        height: 320
                    }
                },
                eR = [{
                    section: "Layout",
                    items: [{
                        type: "navigation",
                        label: "Navigation",
                        ...eL.navigation
                    }, {
                        type: "header",
                        label: "Header",
                        ...eL.header
                    }, {
                        type: "hero",
                        label: "Hero",
                        ...eL.hero
                    }, {
                        type: "section",
                        label: "Section",
                        ...eL.section
                    }, {
                        type: "sidebar",
                        label: "Sidebar",
                        ...eL.sidebar
                    }, {
                        type: "footer",
                        label: "Footer",
                        ...eL.footer
                    }, {
                        type: "modal",
                        label: "Modal",
                        ...eL.modal
                    }, {
                        type: "banner",
                        label: "Banner",
                        ...eL.banner
                    }, {
                        type: "drawer",
                        label: "Drawer",
                        ...eL.drawer
                    }, {
                        type: "popover",
                        label: "Popover",
                        ...eL.popover
                    }, {
                        type: "divider",
                        label: "Divider",
                        ...eL.divider
                    }]
                }, {
                    section: "Content",
                    items: [{
                        type: "card",
                        label: "Card",
                        ...eL.card
                    }, {
                        type: "text",
                        label: "Text",
                        ...eL.text
                    }, {
                        type: "image",
                        label: "Image",
                        ...eL.image
                    }, {
                        type: "video",
                        label: "Video",
                        ...eL.video
                    }, {
                        type: "table",
                        label: "Table",
                        ...eL.table
                    }, {
                        type: "grid",
                        label: "Grid",
                        ...eL.grid
                    }, {
                        type: "list",
                        label: "List",
                        ...eL.list
                    }, {
                        type: "chart",
                        label: "Chart",
                        ...eL.chart
                    }, {
                        type: "codeBlock",
                        label: "Code Block",
                        ...eL.codeBlock
                    }, {
                        type: "map",
                        label: "Map",
                        ...eL.map
                    }, {
                        type: "timeline",
                        label: "Timeline",
                        ...eL.timeline
                    }, {
                        type: "calendar",
                        label: "Calendar",
                        ...eL.calendar
                    }, {
                        type: "accordion",
                        label: "Accordion",
                        ...eL.accordion
                    }, {
                        type: "carousel",
                        label: "Carousel",
                        ...eL.carousel
                    }, {
                        type: "logo",
                        label: "Logo",
                        ...eL.logo
                    }, {
                        type: "faq",
                        label: "FAQ",
                        ...eL.faq
                    }, {
                        type: "gallery",
                        label: "Gallery",
                        ...eL.gallery
                    }]
                }, {
                    section: "Controls",
                    items: [{
                        type: "button",
                        label: "Button",
                        ...eL.button
                    }, {
                        type: "input",
                        label: "Input",
                        ...eL.input
                    }, {
                        type: "search",
                        label: "Search",
                        ...eL.search
                    }, {
                        type: "form",
                        label: "Form",
                        ...eL.form
                    }, {
                        type: "tabs",
                        label: "Tabs",
                        ...eL.tabs
                    }, {
                        type: "dropdown",
                        label: "Dropdown",
                        ...eL.dropdown
                    }, {
                        type: "toggle",
                        label: "Toggle",
                        ...eL.toggle
                    }, {
                        type: "stepper",
                        label: "Stepper",
                        ...eL.stepper
                    }, {
                        type: "rating",
                        label: "Rating",
                        ...eL.rating
                    }, {
                        type: "fileUpload",
                        label: "File Upload",
                        ...eL.fileUpload
                    }, {
                        type: "checkbox",
                        label: "Checkbox",
                        ...eL.checkbox
                    }, {
                        type: "radio",
                        label: "Radio",
                        ...eL.radio
                    }, {
                        type: "slider",
                        label: "Slider",
                        ...eL.slider
                    }, {
                        type: "datePicker",
                        label: "Date Picker",
                        ...eL.datePicker
                    }]
                }, {
                    section: "Elements",
                    items: [{
                        type: "avatar",
                        label: "Avatar",
                        ...eL.avatar
                    }, {
                        type: "badge",
                        label: "Badge",
                        ...eL.badge
                    }, {
                        type: "tag",
                        label: "Tag",
                        ...eL.tag
                    }, {
                        type: "breadcrumb",
                        label: "Breadcrumb",
                        ...eL.breadcrumb
                    }, {
                        type: "pagination",
                        label: "Pagination",
                        ...eL.pagination
                    }, {
                        type: "progress",
                        label: "Progress",
                        ...eL.progress
                    }, {
                        type: "alert",
                        label: "Alert",
                        ...eL.alert
                    }, {
                        type: "toast",
                        label: "Toast",
                        ...eL.toast
                    }, {
                        type: "notification",
                        label: "Notification",
                        ...eL.notification
                    }, {
                        type: "tooltip",
                        label: "Tooltip",
                        ...eL.tooltip
                    }, {
                        type: "stat",
                        label: "Stat",
                        ...eL.stat
                    }, {
                        type: "skeleton",
                        label: "Skeleton",
                        ...eL.skeleton
                    }, {
                        type: "chip",
                        label: "Chip",
                        ...eL.chip
                    }, {
                        type: "icon",
                        label: "Icon",
                        ...eL.icon
                    }, {
                        type: "spinner",
                        label: "Spinner",
                        ...eL.spinner
                    }]
                }, {
                    section: "Blocks",
                    items: [{
                        type: "pricing",
                        label: "Pricing",
                        ...eL.pricing
                    }, {
                        type: "testimonial",
                        label: "Testimonial",
                        ...eL.testimonial
                    }, {
                        type: "cta",
                        label: "CTA",
                        ...eL.cta
                    }, {
                        type: "productCard",
                        label: "Product Card",
                        ...eL.productCard
                    }, {
                        type: "profile",
                        label: "Profile",
                        ...eL.profile
                    }, {
                        type: "feature",
                        label: "Feature",
                        ...eL.feature
                    }, {
                        type: "team",
                        label: "Team",
                        ...eL.team
                    }, {
                        type: "login",
                        label: "Login",
                        ...eL.login
                    }, {
                        type: "contact",
                        label: "Contact",
                        ...eL.contact
                    }]
                }],
                eE = {};
            for (let e of eR)
                for (let t of e.items) eE[t.type] = t;

            function eI(e) {
                let {
                    w: t,
                    h: n = 3,
                    strong: o
                } = e;
                return (0, s.jsx)("div", {
                    style: {
                        width: "number" == typeof t ? "".concat(t, "px") : t,
                        height: n,
                        borderRadius: 2,
                        background: o ? "var(--agd-bar-strong)" : "var(--agd-bar)",
                        flexShrink: 0
                    }
                })
            }

            function eB(e) {
                let {
                    w: t,
                    h: n,
                    radius: o = 3,
                    style: r
                } = e;
                return (0, s.jsx)("div", {
                    style: {
                        width: "number" == typeof t ? "".concat(t, "px") : t,
                        height: "number" == typeof n ? "".concat(n, "px") : n,
                        borderRadius: o,
                        border: "1px dashed var(--agd-stroke)",
                        background: "var(--agd-fill)",
                        flexShrink: 0,
                        ...r
                    }
                })
            }

            function eD(e) {
                let {
                    size: t
                } = e;
                return (0, s.jsx)("div", {
                    style: {
                        width: t,
                        height: t,
                        borderRadius: "50%",
                        border: "1px dashed var(--agd-stroke)",
                        background: "var(--agd-fill)",
                        flexShrink: 0
                    }
                })
            }
            var eT = {
                navigation: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            height: "100%",
                            padding: "0 ".concat(Math.max(8, .2 * n), "px"),
                            gap: .02 * t
                        },
                        children: [(0, s.jsx)(eB, {
                            w: Math.max(20, .5 * n),
                            h: Math.max(12, .4 * n),
                            radius: 2
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                gap: .03 * t,
                                marginLeft: .04 * t
                            },
                            children: [(0, s.jsx)(eI, {
                                w: .06 * t
                            }), (0, s.jsx)(eI, {
                                w: .07 * t
                            }), (0, s.jsx)(eI, {
                                w: .05 * t
                            }), (0, s.jsx)(eI, {
                                w: .06 * t
                            })]
                        }), (0, s.jsx)(eB, {
                            w: .1 * t,
                            h: Math.min(28, .5 * n),
                            radius: 4
                        })]
                    })
                },
                hero: function(e) {
                    let {
                        width: t,
                        height: n,
                        text: o
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: .05 * n
                        },
                        children: [o ? (0, s.jsx)("span", {
                            style: {
                                fontSize: Math.min(20, .08 * n),
                                fontWeight: 600,
                                color: "var(--agd-text-3)",
                                textAlign: "center",
                                maxWidth: "80%"
                            },
                            children: o
                        }) : (0, s.jsx)(eI, {
                            w: .5 * t,
                            h: Math.max(6, .04 * n),
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .6 * t
                        }), (0, s.jsx)(eI, {
                            w: .4 * t
                        }), (0, s.jsx)(eB, {
                            w: Math.min(140, .2 * t),
                            h: Math.min(36, .12 * n),
                            radius: 6,
                            style: {
                                marginTop: .06 * n
                            }
                        })]
                    })
                },
                sidebar: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            padding: .08 * t,
                            display: "flex",
                            flexDirection: "column",
                            gap: .03 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .6 * t,
                            h: 4,
                            strong: !0
                        }), Array.from({
                            length: Math.max(3, Math.floor(n / 36))
                        }, (e, n) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [(0, s.jsx)(eB, {
                                w: 10,
                                h: 10,
                                radius: 2
                            }), (0, s.jsx)(eI, {
                                w: t * (.4 + 17 * n % 30 / 100)
                            })]
                        }, n))]
                    })
                },
                footer: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            padding: "".concat(.12 * n, "px ").concat(.03 * t, "px"),
                            gap: .05 * t
                        },
                        children: Array.from({
                            length: Math.max(2, Math.min(4, Math.floor(t / 160)))
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 4
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "60%",
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "80%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "70%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "60%",
                                h: 2
                            })]
                        }, t))
                    })
                },
                modal: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                padding: "10px 12px",
                                borderBottom: "1px solid var(--agd-stroke)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between"
                            },
                            children: [(0, s.jsx)(eI, {
                                w: .3 * t,
                                h: 4,
                                strong: !0
                            }), (0, s.jsx)("div", {
                                style: {
                                    width: 14,
                                    height: 14,
                                    border: "1px solid var(--agd-stroke)",
                                    borderRadius: 3
                                }
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                padding: 12,
                                display: "flex",
                                flexDirection: "column",
                                gap: 6
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "90%"
                            }), (0, s.jsx)(eI, {
                                w: "70%"
                            }), (0, s.jsx)(eI, {
                                w: "80%"
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                padding: "10px 12px",
                                borderTop: "1px solid var(--agd-stroke)",
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: 8
                            },
                            children: [(0, s.jsx)(eB, {
                                w: 70,
                                h: 26,
                                radius: 4
                            }), (0, s.jsx)(eB, {
                                w: 70,
                                h: 26,
                                radius: 4,
                                style: {
                                    background: "var(--agd-bar)"
                                }
                            })]
                        })]
                    })
                },
                card: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                height: "40%",
                                background: "var(--agd-fill)",
                                borderBottom: "1px dashed var(--agd-stroke)"
                            }
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                padding: 10,
                                display: "flex",
                                flexDirection: "column",
                                gap: 5
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "70%",
                                h: 4,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "95%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "85%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "50%",
                                h: 2
                            })]
                        })]
                    })
                },
                text: function(e) {
                    let {
                        width: t,
                        height: n,
                        text: o
                    } = e;
                    return o ? (0, s.jsx)("div", {
                        style: {
                            padding: 4,
                            fontSize: Math.min(14, .3 * n),
                            lineHeight: 1.5,
                            color: "var(--agd-text-3)",
                            wordBreak: "break-word",
                            overflow: "hidden"
                        },
                        children: o
                    }) : (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 6,
                            padding: 4
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .6 * t,
                            h: 5,
                            strong: !0
                        }), Array.from({
                            length: Math.max(2, Math.floor(n / 18))
                        }, (e, t) => (0, s.jsx)(eI, {
                            w: "".concat(70 + 13 * t % 25, "%"),
                            h: 2
                        }, t))]
                    })
                },
                image: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            height: "100%",
                            position: "relative"
                        },
                        children: (0, s.jsxs)("svg", {
                            width: "100%",
                            height: "100%",
                            viewBox: "0 0 ".concat(t, " ").concat(n),
                            preserveAspectRatio: "none",
                            fill: "none",
                            children: [(0, s.jsx)("line", {
                                x1: "0",
                                y1: "0",
                                x2: t,
                                y2: n,
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "1"
                            }), (0, s.jsx)("line", {
                                x1: t,
                                y1: "0",
                                x2: "0",
                                y2: n,
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "1"
                            }), (0, s.jsx)("circle", {
                                cx: .3 * t,
                                cy: .3 * n,
                                r: .08 * Math.min(t, n),
                                fill: "var(--agd-fill)",
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "0.8"
                            })]
                        })
                    })
                },
                table: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(2, Math.min(5, Math.floor(t / 100)));
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                display: "flex",
                                borderBottom: "1px solid var(--agd-stroke)",
                                padding: "6px 0"
                            },
                            children: Array.from({
                                length: o
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    flex: 1,
                                    padding: "0 8px"
                                },
                                children: (0, s.jsx)(eI, {
                                    w: "70%",
                                    h: 3,
                                    strong: !0
                                })
                            }, t))
                        }), Array.from({
                            length: Math.max(2, Math.min(6, Math.floor(n / 32)))
                        }, (e, t) => (0, s.jsx)("div", {
                            style: {
                                display: "flex",
                                borderBottom: "1px solid rgba(255,255,255,0.03)",
                                padding: "6px 0"
                            },
                            children: Array.from({
                                length: o
                            }, (e, n) => (0, s.jsx)("div", {
                                style: {
                                    flex: 1,
                                    padding: "0 8px"
                                },
                                children: (0, s.jsx)(eI, {
                                    w: "".concat(50 + (7 * t + 13 * n) % 40, "%"),
                                    h: 2
                                })
                            }, n))
                        }, t))]
                    })
                },
                list: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 4,
                            padding: 4
                        },
                        children: Array.from({
                            length: Math.max(2, Math.floor(n / 28))
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                padding: "4px 0"
                            },
                            children: [(0, s.jsx)(eD, {
                                size: 8
                            }), (0, s.jsx)(eI, {
                                w: "".concat(55 + 17 * t % 35, "%"),
                                h: 2
                            })]
                        }, t))
                    })
                },
                button: function(e) {
                    let {
                        width: t,
                        height: n,
                        text: o
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            height: "100%",
                            borderRadius: Math.min(8, n / 3),
                            border: "1px solid var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: o ? (0, s.jsx)("span", {
                            style: {
                                fontSize: Math.min(13, .4 * n),
                                fontWeight: 500,
                                color: "var(--agd-text-3)",
                                letterSpacing: "-0.01em"
                            },
                            children: o
                        }) : (0, s.jsx)(eI, {
                            w: Math.max(20, .5 * t),
                            h: 3,
                            strong: !0
                        })
                    })
                },
                input: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 4,
                            height: "100%",
                            justifyContent: "center"
                        },
                        children: [(0, s.jsx)(eI, {
                            w: Math.min(80, .3 * t),
                            h: 2
                        }), (0, s.jsx)("div", {
                            style: {
                                height: Math.min(36, .6 * n),
                                borderRadius: 4,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                alignItems: "center",
                                paddingLeft: 8
                            },
                            children: (0, s.jsx)(eI, {
                                w: "40%",
                                h: 2
                            })
                        })]
                    })
                },
                form: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: .04 * n,
                            padding: 8
                        },
                        children: [Array.from({
                            length: Math.max(2, Math.min(5, Math.floor(n / 56)))
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: 4
                            },
                            children: [(0, s.jsx)(eI, {
                                w: 60 + 17 * t % 30,
                                h: 2
                            }), (0, s.jsx)(eB, {
                                w: "100%",
                                h: 28,
                                radius: 4
                            })]
                        }, t)), (0, s.jsx)(eB, {
                            w: Math.min(120, .35 * t),
                            h: 30,
                            radius: 6,
                            style: {
                                marginTop: 8,
                                alignSelf: "flex-end",
                                background: "var(--agd-bar)"
                            }
                        })]
                    })
                },
                tabs: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                display: "flex",
                                gap: 2,
                                borderBottom: "1px solid var(--agd-stroke)"
                            },
                            children: Array.from({
                                length: Math.max(2, Math.min(4, Math.floor(t / 120)))
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    padding: "8px 12px",
                                    borderBottom: 0 === t ? "2px solid var(--agd-bar-strong)" : "none"
                                },
                                children: (0, s.jsx)(eI, {
                                    w: 60,
                                    h: 3,
                                    strong: 0 === t
                                })
                            }, t))
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                padding: 12,
                                display: "flex",
                                flexDirection: "column",
                                gap: 6
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "80%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "65%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "75%",
                                h: 2
                            })]
                        })]
                    })
                },
                avatar: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n) / 2;
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("circle", {
                            cx: t / 2,
                            cy: n / 2,
                            r: o - 1,
                            stroke: "var(--agd-stroke)",
                            fill: "var(--agd-fill)",
                            strokeWidth: "1.5",
                            strokeDasharray: "3 2"
                        }), (0, s.jsx)("circle", {
                            cx: t / 2,
                            cy: .38 * n,
                            r: .28 * o,
                            stroke: "var(--agd-stroke)",
                            fill: "var(--agd-fill)",
                            strokeWidth: "0.8"
                        }), (0, s.jsx)("path", {
                            d: "M".concat(t / 2 - .55 * o, " ").concat(.78 * n, " C").concat(t / 2 - .55 * o, " ").concat(.55 * n, " ").concat(t / 2 + .55 * o, " ").concat(.55 * n, " ").concat(t / 2 + .55 * o, " ").concat(.78 * n),
                            stroke: "var(--agd-stroke)",
                            fill: "var(--agd-fill)",
                            strokeWidth: "0.8"
                        })]
                    })
                },
                badge: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            height: "100%",
                            borderRadius: n / 2,
                            border: "1px solid var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: (0, s.jsx)(eI, {
                            w: Math.max(16, .5 * t),
                            h: 2,
                            strong: !0
                        })
                    })
                },
                header: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: .08 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .5 * t,
                            h: Math.max(5, .06 * n),
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .35 * t
                        })]
                    })
                },
                section: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                            gap: .04 * n,
                            padding: .04 * t
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .3 * t,
                            h: 4,
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .7 * t
                        }), (0, s.jsx)(eI, {
                            w: .5 * t
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                gap: .03 * t,
                                marginTop: .06 * n
                            },
                            children: [(0, s.jsx)(eB, {
                                w: "33%",
                                h: "100%",
                                radius: 4
                            }), (0, s.jsx)(eB, {
                                w: "33%",
                                h: "100%",
                                radius: 4
                            }), (0, s.jsx)(eB, {
                                w: "33%",
                                h: "100%",
                                radius: 4
                            })]
                        })]
                    })
                },
                grid: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(2, Math.min(4, Math.floor(t / 140))), r = Math.max(1, Math.min(3, Math.floor(n / 120)));
                    return (0, s.jsx)("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(".concat(o, ", 1fr)"),
                            gridTemplateRows: "repeat(".concat(r, ", 1fr)"),
                            gap: 6,
                            height: "100%"
                        },
                        children: Array.from({
                            length: o * r
                        }, (e, t) => (0, s.jsx)(eB, {
                            w: "100%",
                            h: "100%",
                            radius: 4
                        }, t))
                    })
                },
                dropdown: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                padding: "6px 8px",
                                borderBottom: "1px solid var(--agd-stroke)"
                            },
                            children: (0, s.jsx)(eI, {
                                w: .5 * t,
                                h: 3,
                                strong: !0
                            })
                        }), (0, s.jsx)("div", {
                            style: {
                                flex: 1,
                                padding: 4,
                                display: "flex",
                                flexDirection: "column",
                                gap: 2
                            },
                            children: Array.from({
                                length: Math.max(2, Math.floor((n - 32) / 28))
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    padding: "4px 6px",
                                    borderRadius: 3,
                                    background: 0 === t ? "var(--agd-fill)" : "transparent"
                                },
                                children: (0, s.jsx)(eI, {
                                    w: "".concat(50 + 17 * t % 35, "%"),
                                    h: 2,
                                    strong: 0 === t
                                })
                            }, t))
                        })]
                    })
                },
                toggle: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n) / 2;
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("rect", {
                            x: "1",
                            y: "1",
                            width: t - 2,
                            height: n - 2,
                            rx: o,
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "1"
                        }), (0, s.jsx)("circle", {
                            cx: t - o,
                            cy: n / 2,
                            r: .7 * o,
                            fill: "var(--agd-bar)"
                        })]
                    })
                },
                search: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(n / 2, 20);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: o,
                            border: "1px dashed var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 ".concat(.6 * o, "px"),
                            gap: 6
                        },
                        children: [(0, s.jsx)(eD, {
                            size: Math.min(14, .4 * n)
                        }), (0, s.jsx)(eI, {
                            w: "50%",
                            h: 2
                        })]
                    })
                },
                toast: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 8,
                            border: "1px dashed var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 10px",
                            gap: 8
                        },
                        children: [(0, s.jsx)(eD, {
                            size: Math.min(20, .5 * n)
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 3
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "60%",
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "80%",
                                h: 2
                            })]
                        }), (0, s.jsx)("div", {
                            style: {
                                width: 14,
                                height: 14,
                                border: "1px solid var(--agd-stroke)",
                                borderRadius: 3,
                                flexShrink: 0
                            }
                        })]
                    })
                },
                progress: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("rect", {
                            x: "0",
                            y: "0",
                            width: t,
                            height: n,
                            rx: n / 2,
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "0.8"
                        }), (0, s.jsx)("rect", {
                            x: "1",
                            y: "1",
                            width: .65 * t,
                            height: n - 2,
                            rx: (n - 2) / 2,
                            fill: "var(--agd-bar)"
                        })]
                    })
                },
                chart: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(3, Math.min(7, Math.floor(t / 50))), r = t / (2 * o);
                    return (0, s.jsx)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-around",
                            padding: "0 4px",
                            borderBottom: "1px solid var(--agd-stroke)"
                        },
                        children: Array.from({
                            length: o
                        }, (e, t) => {
                            let n = 30 + (37 * t + 17) % 55;
                            return (0, s.jsx)(eB, {
                                w: r,
                                h: "".concat(n, "%"),
                                radius: 2
                            }, t)
                        })
                    })
                },
                video: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = .12 * Math.min(t, n);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        },
                        children: [(0, s.jsx)(eB, {
                            w: "100%",
                            h: "100%",
                            radius: 4
                        }), (0, s.jsx)("div", {
                            style: {
                                position: "absolute",
                                width: 2 * o,
                                height: 2 * o,
                                borderRadius: "50%",
                                border: "1.5px solid var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            },
                            children: (0, s.jsx)("div", {
                                style: {
                                    width: 0,
                                    height: 0,
                                    borderLeft: "".concat(.6 * o, "px solid var(--agd-bar-strong)"),
                                    borderTop: "".concat(.4 * o, "px solid transparent"),
                                    borderBottom: "".concat(.4 * o, "px solid transparent"),
                                    marginLeft: .15 * o
                                }
                            })
                        })]
                    })
                },
                tooltip: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                flex: 1,
                                width: "100%",
                                borderRadius: 6,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            },
                            children: (0, s.jsx)(eI, {
                                w: "60%",
                                h: 2
                            })
                        }), (0, s.jsx)("div", {
                            style: {
                                width: 8,
                                height: 8,
                                background: "var(--agd-fill)",
                                border: "1px dashed var(--agd-stroke)",
                                borderTop: "none",
                                borderLeft: "none",
                                transform: "rotate(45deg)",
                                marginTop: -5
                            }
                        })]
                    })
                },
                breadcrumb: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(2, Math.min(4, Math.floor(t / 80)));
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            height: "100%",
                            gap: 4
                        },
                        children: Array.from({
                            length: o
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 4
                            },
                            children: [t > 0 && (0, s.jsx)("span", {
                                style: {
                                    color: "var(--agd-stroke)",
                                    fontSize: 10
                                },
                                children: "/"
                            }), (0, s.jsx)(eI, {
                                w: 40 + 13 * t % 20,
                                h: 2,
                                strong: t === o - 1
                            })]
                        }, t))
                    })
                },
                pagination: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(28, .8 * n);
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: 4
                        },
                        children: Array.from({
                            length: Math.max(3, Math.min(5, Math.floor(t / 40)))
                        }, (e, t) => (0, s.jsx)(eB, {
                            w: o,
                            h: o,
                            radius: 4,
                            style: 1 === t ? {
                                background: "var(--agd-bar)"
                            } : void 0
                        }, t))
                    })
                },
                divider: function(e) {
                    let {
                        width: t
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            height: "100%"
                        },
                        children: (0, s.jsx)("div", {
                            style: {
                                width: "100%",
                                height: 1,
                                background: "var(--agd-stroke)"
                            }
                        })
                    })
                },
                accordion: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            height: "100%"
                        },
                        children: Array.from({
                            length: Math.max(2, Math.min(4, Math.floor(n / 40)))
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                borderBottom: "1px solid var(--agd-stroke)",
                                padding: "8px 6px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 0 === t ? 2 : 1
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "".concat(40 + 17 * t % 25, "%"),
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)("span", {
                                style: {
                                    fontSize: 8,
                                    color: "var(--agd-stroke)"
                                },
                                children: 0 === t ? "▼" : "▶"
                            })]
                        }, t))
                    })
                },
                carousel: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 6
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                gap: 6,
                                alignItems: "center"
                            },
                            children: [(0, s.jsx)("span", {
                                style: {
                                    fontSize: 12,
                                    color: "var(--agd-stroke)"
                                },
                                children: "‹"
                            }), (0, s.jsx)(eB, {
                                w: "100%",
                                h: "100%",
                                radius: 4
                            }), (0, s.jsx)("span", {
                                style: {
                                    fontSize: 12,
                                    color: "var(--agd-stroke)"
                                },
                                children: "›"
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                justifyContent: "center",
                                gap: 4
                            },
                            children: [(0, s.jsx)(eD, {
                                size: 5
                            }), (0, s.jsx)(eD, {
                                size: 5
                            }), (0, s.jsx)(eD, {
                                size: 5
                            })]
                        })]
                    })
                },
                pricing: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            padding: 10,
                            gap: .04 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .4 * t,
                            h: 3,
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .3 * t,
                            h: 6,
                            strong: !0
                        }), (0, s.jsx)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 4,
                                width: "100%",
                                padding: "8px 0"
                            },
                            children: Array.from({
                                length: 4
                            }, (e, t) => (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 4
                                },
                                children: [(0, s.jsx)(eD, {
                                    size: 5
                                }), (0, s.jsx)(eI, {
                                    w: "".concat(50 + 17 * t % 35, "%"),
                                    h: 2
                                })]
                            }, t))
                        }), (0, s.jsx)(eB, {
                            w: .7 * t,
                            h: Math.min(32, .1 * n),
                            radius: 6,
                            style: {
                                background: "var(--agd-bar)"
                            }
                        })]
                    })
                },
                testimonial: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            padding: 10,
                            gap: 8
                        },
                        children: [(0, s.jsx)("span", {
                            style: {
                                fontSize: 18,
                                lineHeight: 1,
                                color: "var(--agd-stroke)",
                                fontFamily: "serif"
                            },
                            children: "“"
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 4
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "90%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "75%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "60%",
                                h: 2
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 6
                            },
                            children: [(0, s.jsx)(eD, {
                                size: 20
                            }), (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 2
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 60,
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: 40,
                                    h: 2
                                })]
                            })]
                        })]
                    })
                },
                cta: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: .08 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .5 * t,
                            h: Math.max(4, .05 * n),
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .35 * t
                        }), (0, s.jsx)(eB, {
                            w: Math.min(140, .25 * t),
                            h: Math.min(32, .15 * n),
                            radius: 6,
                            style: {
                                marginTop: .04 * n,
                                background: "var(--agd-bar)"
                            }
                        })]
                    })
                },
                alert: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 6,
                            border: "1px dashed var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 10px",
                            gap: 8
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                border: "1.5px solid var(--agd-bar-strong)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                            },
                            children: (0, s.jsx)("div", {
                                style: {
                                    width: 2,
                                    height: 6,
                                    background: "var(--agd-bar-strong)",
                                    borderRadius: 1
                                }
                            })
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 3
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "40%",
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "70%",
                                h: 2
                            })]
                        })]
                    })
                },
                banner: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            padding: "0 12px"
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .4 * t,
                            h: 3,
                            strong: !0
                        }), (0, s.jsx)(eB, {
                            w: 60,
                            h: Math.min(24, .6 * n),
                            radius: 4
                        })]
                    })
                },
                stat: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: .06 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .5 * t,
                            h: 2
                        }), (0, s.jsx)(eI, {
                            w: .4 * t,
                            h: Math.max(8, .18 * n),
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .3 * t,
                            h: 2
                        })]
                    })
                },
                stepper: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(3, Math.min(5, Math.floor(t / 100))), r = Math.min(12, .35 * n);
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            height: "100%",
                            padding: "0 8px"
                        },
                        children: Array.from({
                            length: o
                        }, (e, t) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 0,
                                flex: 1
                            },
                            children: [(0, s.jsx)("div", {
                                style: {
                                    width: r,
                                    height: r,
                                    borderRadius: "50%",
                                    border: "1.5px solid var(--agd-stroke)",
                                    background: 0 === t ? "var(--agd-bar)" : "transparent",
                                    flexShrink: 0
                                }
                            }), t < o - 1 && (0, s.jsx)("div", {
                                style: {
                                    flex: 1,
                                    height: 1,
                                    background: "var(--agd-stroke)",
                                    margin: "0 4px"
                                }
                            })]
                        }, t))
                    })
                },
                tag: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 4,
                            border: "1px solid var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 4,
                            padding: "0 6px"
                        },
                        children: [(0, s.jsx)(eI, {
                            w: Math.max(16, .5 * t),
                            h: 2,
                            strong: !0
                        }), (0, s.jsx)("div", {
                            style: {
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                border: "1px solid var(--agd-stroke)",
                                flexShrink: 0
                            }
                        })]
                    })
                },
                rating: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(.7 * n, t / 7.5);
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: .2 * o
                        },
                        children: Array.from({
                            length: 5
                        }, (e, t) => (0, s.jsx)("svg", {
                            width: o,
                            height: o,
                            viewBox: "0 0 16 16",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M8 1.5l2 4 4.5.7-3.25 3.1.75 4.5L8 11.4l-4 2.4.75-4.5L1.5 6.2 6 5.5z",
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "0.8",
                                fill: t < 3 ? "var(--agd-bar)" : "none"
                            })
                        }, t))
                    })
                },
                map: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            position: "relative",
                            borderRadius: 4,
                            border: "1px dashed var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            overflow: "hidden"
                        },
                        children: [(0, s.jsxs)("svg", {
                            width: "100%",
                            height: "100%",
                            viewBox: "0 0 ".concat(t, " ").concat(n),
                            fill: "none",
                            style: {
                                position: "absolute",
                                inset: 0
                            },
                            children: [(0, s.jsx)("line", {
                                x1: 0,
                                y1: .3 * n,
                                x2: t,
                                y2: .7 * n,
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("line", {
                                x1: 0,
                                y1: .6 * n,
                                x2: t,
                                y2: .2 * n,
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "0.5",
                                opacity: ".15"
                            }), (0, s.jsx)("line", {
                                x1: .4 * t,
                                y1: 0,
                                x2: .6 * t,
                                y2: n,
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "0.5",
                                opacity: ".15"
                            })]
                        }), (0, s.jsx)("div", {
                            style: {
                                position: "absolute",
                                left: "50%",
                                top: "40%",
                                transform: "translate(-50%, -100%)"
                            },
                            children: (0, s.jsxs)("svg", {
                                width: "16",
                                height: "22",
                                viewBox: "0 0 16 22",
                                fill: "none",
                                children: [(0, s.jsx)("path", {
                                    d: "M8 0C3.6 0 0 3.6 0 8c0 6 8 14 8 14s8-8 8-14c0-4.4-3.6-8-8-8z",
                                    fill: "var(--agd-bar)",
                                    opacity: ".4"
                                }), (0, s.jsx)("circle", {
                                    cx: "8",
                                    cy: "8",
                                    r: "3",
                                    fill: "var(--agd-fill)"
                                })]
                            })
                        })]
                    })
                },
                timeline: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(3, Math.min(5, Math.floor(n / 60)));
                    return (0, s.jsxs)("div", {
                        style: {
                            display: "flex",
                            height: "100%",
                            padding: "8px 0"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                width: 16,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            },
                            children: Array.from({
                                length: o
                            }, (e, t) => (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    flex: 1
                                },
                                children: [(0, s.jsx)(eD, {
                                    size: 8
                                }), t < o - 1 && (0, s.jsx)("div", {
                                    style: {
                                        flex: 1,
                                        width: 1,
                                        background: "var(--agd-stroke)"
                                    }
                                })]
                            }, t))
                        }), (0, s.jsx)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-around",
                                paddingLeft: 8
                            },
                            children: Array.from({
                                length: o
                            }, (e, t) => (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: "".concat(35 + 13 * t % 25, "%"),
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: "".concat(50 + 17 * t % 30, "%"),
                                    h: 2
                                })]
                            }, t))
                        })]
                    })
                },
                fileUpload: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 8,
                            border: "2px dashed var(--agd-stroke)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: .06 * n
                        },
                        children: [(0, s.jsxs)("svg", {
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            children: [(0, s.jsx)("path", {
                                d: "M12 16V4m0 0l-4 4m4-4l4 4",
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "1.5"
                            }), (0, s.jsx)("path", {
                                d: "M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2",
                                stroke: "var(--agd-stroke)",
                                strokeWidth: "1.5"
                            })]
                        }), (0, s.jsx)(eI, {
                            w: .4 * t,
                            h: 2
                        }), (0, s.jsx)(eI, {
                            w: .25 * t,
                            h: 2
                        })]
                    })
                },
                codeBlock: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(3, Math.min(8, Math.floor(n / 20)));
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 6,
                            background: "var(--agd-fill)",
                            border: "1px solid var(--agd-stroke)",
                            padding: 8,
                            display: "flex",
                            flexDirection: "column",
                            gap: 4
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: 3,
                                marginBottom: 4
                            },
                            children: [(0, s.jsx)(eD, {
                                size: 6
                            }), (0, s.jsx)(eD, {
                                size: 6
                            }), (0, s.jsx)(eD, {
                                size: 6
                            })]
                        }), Array.from({
                            length: o
                        }, (e, t) => (0, s.jsx)("div", {
                            style: {
                                display: "flex",
                                gap: 6,
                                paddingLeft: t > 0 && t < o - 1 ? 12 : 0
                            },
                            children: (0, s.jsx)(eI, {
                                w: "".concat(25 + 23 * t % 50, "%"),
                                h: 2,
                                strong: 0 === t
                            })
                        }, t))]
                    })
                },
                calendar: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min((t - 16) / 7, (n - 40) / 6);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "6px 8px"
                            },
                            children: [(0, s.jsx)("span", {
                                style: {
                                    fontSize: 8,
                                    color: "var(--agd-stroke)"
                                },
                                children: "‹"
                            }), (0, s.jsx)(eI, {
                                w: .3 * t,
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)("span", {
                                style: {
                                    fontSize: 8,
                                    color: "var(--agd-stroke)"
                                },
                                children: "›"
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: "repeat(".concat(7, ", 1fr)"),
                                gap: 2,
                                padding: "0 4px",
                                flex: 1
                            },
                            children: [Array.from({
                                length: 7
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    height: .6 * o
                                },
                                children: (0, s.jsx)(eI, {
                                    w: .5 * o,
                                    h: 2
                                })
                            }, "h".concat(t))), Array.from({
                                length: 35
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    height: o
                                },
                                children: (0, s.jsx)("div", {
                                    style: {
                                        width: .6 * o,
                                        height: .6 * o,
                                        borderRadius: "50%",
                                        background: 12 === t ? "var(--agd-bar)" : "transparent",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    },
                                    children: (0, s.jsx)("div", {
                                        style: {
                                            width: 2,
                                            height: 2,
                                            borderRadius: 1,
                                            background: "var(--agd-bar-strong)",
                                            opacity: 12 === t ? 1 : .3
                                        }
                                    })
                                })
                            }, t))]
                        })]
                    })
                },
                notification: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            borderRadius: 8,
                            border: "1px dashed var(--agd-stroke)",
                            background: "var(--agd-fill)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 10px",
                            gap: 8
                        },
                        children: [(0, s.jsx)(eD, {
                            size: Math.min(32, .55 * n)
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                display: "flex",
                                flexDirection: "column",
                                gap: 3
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "50%",
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "75%",
                                h: 2
                            })]
                        }), (0, s.jsx)(eI, {
                            w: 30,
                            h: 2
                        })]
                    })
                },
                productCard: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                height: "50%",
                                background: "var(--agd-fill)",
                                borderBottom: "1px dashed var(--agd-stroke)"
                            }
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                padding: 10,
                                display: "flex",
                                flexDirection: "column",
                                gap: 5
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "65%",
                                h: 4,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "40%",
                                h: 3
                            }), (0, s.jsx)("div", {
                                style: {
                                    flex: 1
                                }
                            }), (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between"
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: "30%",
                                    h: 5,
                                    strong: !0
                                }), (0, s.jsx)(eB, {
                                    w: Math.min(70, .3 * t),
                                    h: 26,
                                    radius: 4,
                                    style: {
                                        background: "var(--agd-bar)"
                                    }
                                })]
                            })]
                        })]
                    })
                },
                profile: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: .06 * n
                        },
                        children: [(0, s.jsx)(eD, {
                            size: Math.min(48, .3 * n)
                        }), (0, s.jsx)(eI, {
                            w: .45 * t,
                            h: 4,
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .3 * t,
                            h: 2
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: .08 * t,
                                marginTop: .04 * n
                            },
                            children: [(0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 2
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 20,
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: 28,
                                    h: 2
                                })]
                            }), (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 2
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 20,
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: 28,
                                    h: 2
                                })]
                            }), (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 2
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 20,
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: 28,
                                    h: 2
                                })]
                            })]
                        })]
                    })
                },
                drawer: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(.6 * t, 80);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                width: t - o,
                                background: "var(--agd-fill)",
                                opacity: .3
                            }
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                borderLeft: "1px solid var(--agd-stroke)",
                                display: "flex",
                                flexDirection: "column",
                                padding: .04 * t
                            },
                            children: [(0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: .06 * n
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: .4 * o,
                                    h: 4,
                                    strong: !0
                                }), (0, s.jsx)("div", {
                                    style: {
                                        width: 12,
                                        height: 12,
                                        border: "1px solid var(--agd-stroke)",
                                        borderRadius: 3
                                    }
                                })]
                            }), Array.from({
                                length: Math.max(3, Math.floor(n / 40))
                            }, (e, t) => (0, s.jsx)("div", {
                                style: {
                                    padding: "6px 0"
                                },
                                children: (0, s.jsx)(eI, {
                                    w: "".concat(50 + 17 * t % 35, "%"),
                                    h: 2,
                                    strong: 0 === t
                                })
                            }, t))]
                        })]
                    })
                },
                popover: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                width: "100%",
                                borderRadius: 8,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                padding: 10,
                                display: "flex",
                                flexDirection: "column",
                                gap: 5
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "70%",
                                h: 3,
                                strong: !0
                            }), (0, s.jsx)(eI, {
                                w: "90%",
                                h: 2
                            }), (0, s.jsx)(eI, {
                                w: "60%",
                                h: 2
                            })]
                        }), (0, s.jsx)("div", {
                            style: {
                                width: 10,
                                height: 10,
                                background: "var(--agd-fill)",
                                border: "1px dashed var(--agd-stroke)",
                                borderTop: "none",
                                borderLeft: "none",
                                transform: "rotate(45deg)",
                                marginTop: -6
                            }
                        })]
                    })
                },
                logo: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(.7 * n, .3 * t);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: .08 * t
                        },
                        children: [(0, s.jsx)(eB, {
                            w: o,
                            h: o,
                            radius: .25 * o
                        }), (0, s.jsx)(eI, {
                            w: .45 * t,
                            h: Math.max(4, .2 * n),
                            strong: !0
                        })]
                    })
                },
                faq: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            height: "100%"
                        },
                        children: Array.from({
                            length: Math.max(2, Math.min(5, Math.floor(n / 56)))
                        }, (e, n) => (0, s.jsxs)("div", {
                            style: {
                                borderBottom: "1px solid var(--agd-stroke)",
                                padding: "8px 6px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 0 === n ? 2 : 1
                            },
                            children: [(0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 6
                                },
                                children: [(0, s.jsx)("span", {
                                    style: {
                                        fontSize: 9,
                                        fontWeight: 700,
                                        color: "var(--agd-stroke)"
                                    },
                                    children: "Q"
                                }), (0, s.jsx)(eI, {
                                    w: t * (.3 + 13 * n % 25 / 100),
                                    h: 3,
                                    strong: !0
                                })]
                            }), (0, s.jsx)("span", {
                                style: {
                                    fontSize: 8,
                                    color: "var(--agd-stroke)"
                                },
                                children: 0 === n ? "▼" : "▶"
                            })]
                        }, n))
                    })
                },
                gallery: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(2, Math.min(4, Math.floor(t / 120))), r = Math.max(1, Math.min(3, Math.floor(n / 120)));
                    return (0, s.jsx)("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(".concat(o, ", 1fr)"),
                            gridTemplateRows: "repeat(".concat(r, ", 1fr)"),
                            gap: 4,
                            height: "100%"
                        },
                        children: Array.from({
                            length: o * r
                        }, (e, t) => (0, s.jsx)("div", {
                            style: {
                                borderRadius: 4,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                position: "relative",
                                overflow: "hidden"
                            },
                            children: (0, s.jsxs)("svg", {
                                width: "100%",
                                height: "100%",
                                viewBox: "0 0 100 100",
                                preserveAspectRatio: "none",
                                fill: "none",
                                children: [(0, s.jsx)("line", {
                                    x1: "0",
                                    y1: "0",
                                    x2: "100",
                                    y2: "100",
                                    stroke: "var(--agd-stroke)",
                                    strokeWidth: "0.5"
                                }), (0, s.jsx)("line", {
                                    x1: "100",
                                    y1: "0",
                                    x2: "0",
                                    y2: "100",
                                    stroke: "var(--agd-stroke)",
                                    strokeWidth: "0.5"
                                })]
                            })
                        }, t))
                    })
                },
                checkbox: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n);
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("rect", {
                            x: "1",
                            y: (n - o + 2) / 2,
                            width: o - 2,
                            height: o - 2,
                            rx: .15 * o,
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "1.5"
                        }), (0, s.jsx)("path", {
                            d: "M".concat(.25 * o, " ").concat(n / 2, "l").concat(.2 * o, " ").concat(.2 * o, " ").concat(.3 * o, "-").concat(.35 * o),
                            stroke: "var(--agd-bar)",
                            strokeWidth: "1.5",
                            fill: "none",
                            strokeLinecap: "round",
                            strokeLinejoin: "round"
                        })]
                    })
                },
                radio: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n) / 2 - 1;
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("circle", {
                            cx: t / 2,
                            cy: n / 2,
                            r: o,
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "1.5"
                        }), (0, s.jsx)("circle", {
                            cx: t / 2,
                            cy: n / 2,
                            r: .45 * o,
                            fill: "var(--agd-bar)"
                        })]
                    })
                },
                slider: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.max(2, .12 * n), r = Math.min(.35 * n, 10), l = .55 * t;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            position: "relative"
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                width: "100%",
                                height: o,
                                borderRadius: o / 2,
                                background: "var(--agd-fill)",
                                border: "1px solid var(--agd-stroke)",
                                position: "relative"
                            },
                            children: (0, s.jsx)("div", {
                                style: {
                                    width: l,
                                    height: "100%",
                                    borderRadius: o / 2,
                                    background: "var(--agd-bar)"
                                }
                            })
                        }), (0, s.jsx)("div", {
                            style: {
                                position: "absolute",
                                left: l - r,
                                width: 2 * r,
                                height: 2 * r,
                                borderRadius: "50%",
                                border: "1.5px solid var(--agd-stroke)",
                                background: "var(--agd-fill)"
                            }
                        })]
                    })
                },
                datePicker: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(36, .15 * n), r = Math.min((t - 16) / 7, (n - o - 40) / 5);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: 4
                        },
                        children: [(0, s.jsxs)("div", {
                            style: {
                                height: o,
                                borderRadius: 4,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                alignItems: "center",
                                padding: "0 8px",
                                justifyContent: "space-between"
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "40%",
                                h: 2
                            }), (0, s.jsxs)("svg", {
                                width: "12",
                                height: "12",
                                viewBox: "0 0 16 16",
                                fill: "none",
                                children: [(0, s.jsx)("rect", {
                                    x: "2",
                                    y: "3",
                                    width: "12",
                                    height: "11",
                                    rx: "1",
                                    stroke: "var(--agd-stroke)",
                                    strokeWidth: "1"
                                }), (0, s.jsx)("line", {
                                    x1: "2",
                                    y1: "6",
                                    x2: "14",
                                    y2: "6",
                                    stroke: "var(--agd-stroke)",
                                    strokeWidth: "0.5"
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                flex: 1,
                                borderRadius: 6,
                                border: "1px dashed var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                flexDirection: "column"
                            },
                            children: [(0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "4px 6px"
                                },
                                children: [(0, s.jsx)("span", {
                                    style: {
                                        fontSize: 7,
                                        color: "var(--agd-stroke)"
                                    },
                                    children: "‹"
                                }), (0, s.jsx)(eI, {
                                    w: .25 * t,
                                    h: 2,
                                    strong: !0
                                }), (0, s.jsx)("span", {
                                    style: {
                                        fontSize: 7,
                                        color: "var(--agd-stroke)"
                                    },
                                    children: "›"
                                })]
                            }), (0, s.jsx)("div", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: "repeat(".concat(7, ", 1fr)"),
                                    gap: 1,
                                    padding: "0 4px",
                                    flex: 1
                                },
                                children: Array.from({
                                    length: 28
                                }, (e, t) => (0, s.jsx)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        height: r
                                    },
                                    children: (0, s.jsx)("div", {
                                        style: {
                                            width: .5 * r,
                                            height: .5 * r,
                                            borderRadius: "50%",
                                            background: 10 === t ? "var(--agd-bar)" : "transparent"
                                        },
                                        children: (0, s.jsx)("div", {
                                            style: {
                                                width: "100%",
                                                height: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            },
                                            children: (0, s.jsx)("div", {
                                                style: {
                                                    width: 1.5,
                                                    height: 1.5,
                                                    borderRadius: 1,
                                                    background: "var(--agd-bar-strong)",
                                                    opacity: 10 === t ? 1 : .25
                                                }
                                            })
                                        })
                                    })
                                }, t))
                            })]
                        })]
                    })
                },
                skeleton: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: .08 * n,
                            padding: 4
                        },
                        children: [(0, s.jsx)("div", {
                            style: {
                                width: "100%",
                                height: .2 * n,
                                borderRadius: 4,
                                background: "var(--agd-fill)"
                            }
                        }), (0, s.jsx)("div", {
                            style: {
                                width: "70%",
                                height: Math.max(6, .1 * n),
                                borderRadius: 3,
                                background: "var(--agd-fill)"
                            }
                        }), (0, s.jsx)("div", {
                            style: {
                                width: "90%",
                                height: Math.max(4, .06 * n),
                                borderRadius: 3,
                                background: "var(--agd-fill)"
                            }
                        }), (0, s.jsx)("div", {
                            style: {
                                width: "50%",
                                height: Math.max(4, .06 * n),
                                borderRadius: 3,
                                background: "var(--agd-fill)"
                            }
                        })]
                    })
                },
                chip: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsx)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: 6
                        },
                        children: (0, s.jsxs)("div", {
                            style: {
                                height: "100%",
                                flex: 1,
                                borderRadius: n / 2,
                                border: "1px solid var(--agd-stroke)",
                                background: "var(--agd-fill)",
                                display: "flex",
                                alignItems: "center",
                                padding: "0 ".concat(.3 * n, "px"),
                                gap: 4
                            },
                            children: [(0, s.jsx)(eI, {
                                w: "60%",
                                h: 2,
                                strong: !0
                            }), (0, s.jsx)("div", {
                                style: {
                                    width: Math.max(6, .3 * n),
                                    height: Math.max(6, .3 * n),
                                    borderRadius: "50%",
                                    border: "1px solid var(--agd-stroke)",
                                    flexShrink: 0,
                                    marginLeft: "auto"
                                }
                            })]
                        })
                    })
                },
                icon: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n);
                    return (0, s.jsx)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: (0, s.jsx)("path", {
                            d: "M".concat(t / 2, " ").concat((n - o) / 2 + .1 * o, "l").concat(.12 * o, " ").concat(.25 * o, " ").concat(.28 * o, " ").concat(.04 * o, "-").concat(.2 * o, " ").concat(.2 * o, " ").concat(.05 * o, " ").concat(.28 * o, "-").concat(.25 * o, "-").concat(.12 * o, "-").concat(.25 * o, " ").concat(.12 * o, " ").concat(.05 * o, "-").concat(.28 * o, "-").concat(.2 * o, "-").concat(.2 * o, " ").concat(.28 * o, "-").concat(.04 * o, "z"),
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "1",
                            fill: "var(--agd-fill)"
                        })
                    })
                },
                spinner: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(t, n) / 2 - 2;
                    return (0, s.jsxs)("svg", {
                        width: "100%",
                        height: "100%",
                        viewBox: "0 0 ".concat(t, " ").concat(n),
                        fill: "none",
                        children: [(0, s.jsx)("circle", {
                            cx: t / 2,
                            cy: n / 2,
                            r: o,
                            stroke: "var(--agd-stroke)",
                            strokeWidth: "1.5",
                            opacity: ".2"
                        }), (0, s.jsx)("path", {
                            d: "M".concat(t / 2, " ").concat(n / 2 - o, "a").concat(o, " ").concat(o, " 0 0 1 ").concat(o, " ").concat(o),
                            stroke: "var(--agd-bar-strong)",
                            strokeWidth: "1.5",
                            strokeLinecap: "round"
                        })]
                    })
                },
                feature: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(36, .25 * n, .12 * t);
                    return (0, s.jsx)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                            justifyContent: "space-around",
                            padding: 8
                        },
                        children: Array.from({
                            length: Math.max(1, Math.min(3, Math.floor(n / 80)))
                        }, (e, n) => (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: .04 * t,
                                alignItems: "flex-start"
                            },
                            children: [(0, s.jsx)(eB, {
                                w: o,
                                h: o,
                                radius: .25 * o
                            }), (0, s.jsxs)("div", {
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 4
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: "".concat(40 + 13 * n % 20, "%"),
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: "".concat(60 + 17 * n % 25, "%"),
                                    h: 2
                                })]
                            })]
                        }, n))
                    })
                },
                team: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e, o = Math.min(36, .25 * n);
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: .06 * n,
                            padding: .06 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .3 * t,
                            h: 4,
                            strong: !0
                        }), (0, s.jsx)("div", {
                            style: {
                                display: "flex",
                                gap: .06 * t,
                                justifyContent: "center",
                                flex: 1,
                                alignItems: "center"
                            },
                            children: Array.from({
                                length: Math.max(2, Math.min(4, Math.floor(t / 120)))
                            }, (e, n) => (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 6
                                },
                                children: [(0, s.jsx)(eD, {
                                    size: o
                                }), (0, s.jsx)(eI, {
                                    w: .12 * t,
                                    h: 3,
                                    strong: !0
                                }), (0, s.jsx)(eI, {
                                    w: .08 * t,
                                    h: 2
                                })]
                            }, n))
                        })]
                    })
                },
                login: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            padding: .06 * t,
                            gap: .04 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .5 * t,
                            h: Math.max(5, .04 * n),
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .35 * t,
                            h: 2
                        }), (0, s.jsx)("div", {
                            style: {
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                gap: .03 * n,
                                marginTop: .04 * n
                            },
                            children: Array.from({
                                length: Math.max(2, Math.min(3, Math.floor(n / 80)))
                            }, (e, o) => (0, s.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: Math.min(60, .2 * t),
                                    h: 2
                                }), (0, s.jsx)(eB, {
                                    w: "100%",
                                    h: Math.min(32, .1 * n),
                                    radius: 4
                                })]
                            }, o))
                        }), (0, s.jsx)(eB, {
                            w: "100%",
                            h: Math.min(36, .12 * n),
                            radius: 6,
                            style: {
                                marginTop: .03 * n,
                                background: "var(--agd-bar)"
                            }
                        }), (0, s.jsx)(eI, {
                            w: .4 * t,
                            h: 2
                        })]
                    })
                },
                contact: function(e) {
                    let {
                        width: t,
                        height: n
                    } = e;
                    return (0, s.jsxs)("div", {
                        style: {
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            padding: .04 * t,
                            gap: .03 * n
                        },
                        children: [(0, s.jsx)(eI, {
                            w: .4 * t,
                            h: 4,
                            strong: !0
                        }), (0, s.jsx)(eI, {
                            w: .6 * t,
                            h: 2
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                gap: 6,
                                marginTop: .03 * n
                            },
                            children: [(0, s.jsxs)("div", {
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 50,
                                    h: 2
                                }), (0, s.jsx)(eB, {
                                    w: "100%",
                                    h: Math.min(28, .1 * n),
                                    radius: 4
                                })]
                            }), (0, s.jsxs)("div", {
                                style: {
                                    flex: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3
                                },
                                children: [(0, s.jsx)(eI, {
                                    w: 40,
                                    h: 2
                                }), (0, s.jsx)(eB, {
                                    w: "100%",
                                    h: Math.min(28, .1 * n),
                                    radius: 4
                                })]
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: 3
                            },
                            children: [(0, s.jsx)(eI, {
                                w: 50,
                                h: 2
                            }), (0, s.jsx)(eB, {
                                w: "100%",
                                h: Math.min(28, .1 * n),
                                radius: 4
                            })]
                        }), (0, s.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: 3,
                                flex: 1
                            },
                            children: [(0, s.jsx)(eI, {
                                w: 60,
                                h: 2
                            }), (0, s.jsx)(eB, {
                                w: "100%",
                                h: "100%",
                                radius: 4
                            })]
                        }), (0, s.jsx)(eB, {
                            w: Math.min(120, .3 * t),
                            h: Math.min(30, .1 * n),
                            radius: 6,
                            style: {
                                alignSelf: "flex-end",
                                background: "var(--agd-bar)"
                            }
                        })]
                    })
                }
            };

            function ez(e) {
                let {
                    type: t,
                    width: n,
                    height: o,
                    text: r
                } = e, l = eT[t];
                return l ? (0, s.jsx)("div", {
                    style: {
                        width: "100%",
                        height: "100%",
                        padding: 8,
                        position: "relative",
                        pointerEvents: "none"
                    },
                    children: (0, s.jsx)(l, {
                        width: n,
                        height: o,
                        text: r
                    })
                }) : (0, s.jsx)("div", {
                    style: {
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    },
                    children: (0, s.jsx)("span", {
                        style: {
                            fontSize: 10,
                            fontWeight: 600,
                            color: "var(--agd-text-3)",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            opacity: .5
                        },
                        children: t
                    })
                })
            }
            var eP = {
                overlay: "styles-module__overlay___aWh-q",
                rearrangeOverlay: "styles-module__rearrangeOverlay___-3R3t",
                overlayExiting: "styles-module__overlayExiting___iEmYr",
                overlayFadeIn: "styles-module__overlayFadeIn___aECVy",
                light: "styles-module__light___ORIft",
                wireframe: "styles-module__wireframe___itvQU",
                placing: "styles-module__placing___45yD8",
                passthrough: "styles-module__passthrough___xaFeE",
                blankCanvas: "styles-module__blankCanvas___t2Eue",
                visible: "styles-module__visible___OKKqX",
                gridActive: "styles-module__gridActive___OZ-cf",
                paletteHeader: "styles-module__paletteHeader___-Q5gQ",
                paletteHeaderTitle: "styles-module__paletteHeaderTitle___oHqZC",
                paletteHeaderDesc: "styles-module__paletteHeaderDesc___6i74T",
                wireframePurposeWrap: "styles-module__wireframePurposeWrap___To-tS",
                collapsed: "styles-module__collapsed___Ms9vS",
                wireframePurposeInner: "styles-module__wireframePurposeInner___Lrahs",
                wireframePurposeInput: "styles-module__wireframePurposeInput___7EtBN",
                canvasToggle: "styles-module__canvasToggle___-QqSy",
                active: "styles-module__active___hosp7",
                canvasToggleIcon: "styles-module__canvasToggleIcon___7pJ82",
                canvasToggleLabel: "styles-module__canvasToggleLabel___OanpY",
                placement: "styles-module__placement___zcxv8",
                placementEnter: "styles-module__placementEnter___TdRhf",
                selected: "styles-module__selected___6yrp6",
                dragging: "styles-module__dragging___le6KZ",
                exiting: "styles-module__exiting___YrM8F",
                placementContent: "styles-module__placementContent___f64A4",
                placementLabel: "styles-module__placementLabel___0KvWl",
                placementAnnotation: "styles-module__placementAnnotation___78pTr",
                annotationVisible: "styles-module__annotationVisible___mrUyA",
                sectionAnnotation: "styles-module__sectionAnnotation___aUIs0",
                handle: "styles-module__handle___Ikbxm",
                sectionOutline: "styles-module__sectionOutline___s0hy-",
                ghostOutline: "styles-module__ghostOutline___po-kO",
                handleNw: "styles-module__handleNw___4TMIj",
                handleNe: "styles-module__handleNe___mnsTh",
                handleSe: "styles-module__handleSe___oSFnk",
                handleSw: "styles-module__handleSw___pi--Z",
                handleN: "styles-module__handleN___aBA-Q",
                handleE: "styles-module__handleE___0hM5u",
                handleS: "styles-module__handleS___JjDRv",
                handleW: "styles-module__handleW___ERWGQ",
                edgeHandle: "styles-module__edgeHandle___XxXdT",
                edgeN: "styles-module__edgeN___-JJDj",
                edgeS: "styles-module__edgeS___66lMX",
                edgeE: "styles-module__edgeE___1bGDa",
                edgeW: "styles-module__edgeW___lHQNo",
                deleteButton: "styles-module__deleteButton___LkGCb",
                drawBox: "styles-module__drawBox___BrVAa",
                selectBox: "styles-module__selectBox___Iu8kB",
                sizeIndicator: "styles-module__sizeIndicator___7zJ4y",
                guideLine: "styles-module__guideLine___DUQY2",
                dragPreview: "styles-module__dragPreview___onPbU",
                dragPreviewWireframe: "styles-module__dragPreviewWireframe___jsg0G",
                palette: "styles-module__palette___C7iSH",
                paletteItem: "styles-module__paletteItem___6TlnA",
                paletteItemLabel: "styles-module__paletteItemLabel___6ncO4",
                paletteSectionTitle: "styles-module__paletteSectionTitle___PqnjX",
                paletteFooter: "styles-module__paletteFooter___QYnAG",
                paletteSection: "styles-module__paletteSection___V8DEA",
                paletteItemIcon: "styles-module__paletteItemIcon___0NPQK",
                placeScroll: "styles-module__placeScroll___7sClM",
                fadeTop: "styles-module__fadeTop___KT9tF",
                fadeBottom: "styles-module__fadeBottom___x3ShT",
                paletteFooterWrap: "styles-module__paletteFooterWrap___71-fI",
                footerHidden: "styles-module__footerHidden___fJUik",
                paletteFooterInnerContent: "styles-module__paletteFooterInnerContent___VC26h",
                paletteFooterInner: "styles-module__paletteFooterInner___dfylY",
                paletteFooterCount: "styles-module__paletteFooterCount___D3Fia",
                paletteFooterClear: "styles-module__paletteFooterClear___ybBoa",
                paletteFooterActions: "styles-module__paletteFooterActions___fLzv8",
                rollingWrap: "styles-module__rollingWrap___S75jM",
                rollingNum: "styles-module__rollingNum___1RKDx",
                exitUp: "styles-module__exitUp___AFDRW",
                numExitUp: "styles-module__numExitUp___FRQqx",
                enterUp: "styles-module__enterUp___CPlXb",
                numEnterUp: "styles-module__numEnterUp___2Yd-w",
                exitDown: "styles-module__exitDown___-1yAy",
                numExitDown: "styles-module__numExitDown___xm5by",
                enterDown: "styles-module__enterDown___DDuFR",
                numEnterDown: "styles-module__numEnterDown___hpxBk",
                hoverHighlight: "styles-module__hoverHighlight___8eT-v",
                highlightFadeIn: "styles-module__highlightFadeIn___Lg7KY",
                sectionEnter: "styles-module__sectionEnter___-8BXT",
                settled: "styles-module__settled___b5U5o",
                sectionLabel: "styles-module__sectionLabel___F80HQ",
                movedBadge: "styles-module__movedBadge___s8z-q",
                sectionDimensions: "styles-module__sectionDimensions___RcJSL",
                badgeVisible: "styles-module__badgeVisible___npbdS",
                resizedBadge: "styles-module__resizedBadge___u51V8",
                wireframeNotice: "styles-module__wireframeNotice___4GJyB",
                wireframeOpacityRow: "styles-module__wireframeOpacityRow___CJXzi",
                wireframeOpacityLabel: "styles-module__wireframeOpacityLabel___afkfT",
                wireframeOpacitySlider: "styles-module__wireframeOpacitySlider___YcoEs",
                wireframeNoticeTitleRow: "styles-module__wireframeNoticeTitleRow___PJqyG",
                wireframeNoticeTitle: "styles-module__wireframeNoticeTitle___okr08",
                wireframeNoticeDivider: "styles-module__wireframeNoticeDivider___PNKQ6",
                wireframeStartOver: "styles-module__wireframeStartOver___YFk-I",
                ghostEnter: "styles-module__ghostEnter___EC3Mb",
                ghostBadge: "styles-module__ghostBadge___tsQUK",
                badgeSlideIn: "styles-module__badgeSlideIn___typJ7",
                ghostBadgeExtra: "styles-module__ghostBadgeExtra___6CVoD",
                badgeExtraIn: "styles-module__badgeExtraIn___i4W8F",
                originalOutline: "styles-module__originalOutline___Y6DD1",
                originalLabel: "styles-module__originalLabel___HqI9g",
                connectorSvg: "styles-module__connectorSvg___Lovld",
                connectorLine: "styles-module__connectorLine___XeWh-",
                connectorDraw: "styles-module__connectorDraw___8sK5I",
                connectorDot: "styles-module__connectorDot___yvf7C",
                connectorDotIn: "styles-module__connectorDotIn___NwTUq",
                connectorExiting: "styles-module__connectorExiting___2lLOs",
                connectorOut: "styles-module__connectorOut___5QoPl",
                connectorDotOut: "styles-module__connectorDotOut___FEq7e"
            };

            function eW(e, t, n, o, r) {
                let l = 1 / 0,
                    a = 1 / 0,
                    s = e.x,
                    i = e.x + e.width,
                    c = e.x + e.width / 2,
                    d = e.y,
                    _ = e.y + e.height,
                    u = e.y + e.height / 2,
                    h = !o,
                    m = h ? [s, i, c] : [...o.left ? [s] : [], ...o.right ? [i] : []],
                    g = h ? [d, _, u] : [...o.top ? [d] : [], ...o.bottom ? [_] : []],
                    p = [];
                for (let e of t) n.has(e.id) || p.push(e);
                for (let e of (r && p.push(...r), p)) {
                    let t = e.x,
                        n = e.x + e.width,
                        o = e.x + e.width / 2,
                        r = e.y,
                        s = e.y + e.height,
                        i = e.y + e.height / 2;
                    for (let e of m)
                        for (let r of [t, n, o]) {
                            let t = r - e;
                            5 > Math.abs(t) && Math.abs(t) < Math.abs(l) && (l = t)
                        }
                    for (let e of g)
                        for (let t of [r, s, i]) {
                            let n = t - e;
                            5 > Math.abs(n) && Math.abs(n) < Math.abs(a) && (a = n)
                        }
                }
                let y = 5 > Math.abs(l) ? l : 0,
                    f = 5 > Math.abs(a) ? a : 0,
                    x = [],
                    b = new Set,
                    v = s + y,
                    w = i + y,
                    k = c + y,
                    j = d + f,
                    C = _ + f,
                    S = u + f;
                for (let e of p) {
                    let t = e.x,
                        n = e.x + e.width,
                        o = e.x + e.width / 2,
                        r = e.y,
                        l = e.y + e.height,
                        a = e.y + e.height / 2;
                    for (let e of [t, o, n])
                        for (let t of [v, k, w])
                            if (.5 > Math.abs(t - e)) {
                                let t = "x:".concat(Math.round(e));
                                b.has(t) || (b.add(t), x.push({
                                    axis: "x",
                                    pos: e
                                }))
                            }
                    for (let e of [r, a, l])
                        for (let t of [j, S, C])
                            if (.5 > Math.abs(t - e)) {
                                let t = "y:".concat(Math.round(e));
                                b.has(t) || (b.add(t), x.push({
                                    axis: "y",
                                    pos: e
                                }))
                            }
                }
                return {
                    dx: y,
                    dy: f,
                    guides: x
                }
            }

            function eO() {
                return "dp-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 7))
            }

            function eA(e) {
                let {
                    placements: t,
                    onChange: n,
                    activeComponent: o,
                    onActiveComponentChange: r,
                    isDarkMode: a,
                    exiting: i,
                    onInteractionChange: c,
                    className: d,
                    passthrough: _,
                    extraSnapRects: u,
                    onSelectionChange: h,
                    deselectSignal: g,
                    onDragMove: p,
                    onDragEnd: y,
                    clearingPlacements: f,
                    wireframe: x
                } = e, [b, v] = (0, l.useState)(new Set), [w, k] = (0, l.useState)(null), [j, C] = (0, l.useState)(null), [S, M] = (0, l.useState)(null), [N, L] = (0, l.useState)([]), [R, E] = (0, l.useState)(null), [I, B] = (0, l.useState)(!1), D = (0, l.useRef)(!1), [T, z] = (0, l.useState)(new Set), P = (0, l.useRef)(new Map), W = (0, l.useRef)(null), O = (0, l.useRef)(null), A = (0, l.useRef)(t);
                A.current = t;
                let F = (0, l.useRef)(h);
                F.current = h;
                let H = (0, l.useRef)(p);
                H.current = p;
                let Y = (0, l.useRef)(y);
                Y.current = y;
                let Q = (0, l.useRef)(g);
                (0, l.useEffect)(() => {
                    g !== Q.current && (Q.current = g, v(new Set))
                }, [g]), (0, l.useEffect)(() => {
                    (null == f ? void 0 : f.length) && (v(e => new Set([...e].filter(e => !f.some(t => t.id === e)))), O.current = null)
                }, [f]), (0, l.useEffect)(() => {
                    let e = e => {
                        let l = e.composedPath()[0] || e.target;
                        if (!("INPUT" === l.tagName || "TEXTAREA" === l.tagName || l.isContentEditable)) {
                            if (("Backspace" === e.key || "Delete" === e.key) && b.size > 0) {
                                e.preventDefault();
                                let t = new Set(b);
                                z(t), v(new Set), m(() => {
                                    n(A.current.filter(e => !t.has(e.id))), z(new Set)
                                }, 180);
                                return
                            }
                            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && b.size > 0) {
                                e.preventDefault();
                                let o = e.shiftKey ? 20 : 1,
                                    r = "ArrowLeft" === e.key ? -o : "ArrowRight" === e.key ? o : 0,
                                    l = "ArrowUp" === e.key ? -o : "ArrowDown" === e.key ? o : 0;
                                n(t.map(e => b.has(e.id) ? { ...e,
                                    x: Math.max(0, e.x + r),
                                    y: Math.max(0, e.y + l)
                                } : e));
                                return
                            }
                            if ("Escape" === e.key) {
                                o ? r(null) : b.size > 0 && v(new Set);
                                return
                            }
                        }
                    };
                    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                }, [b, o, t, n, r]);
                let X = (0, l.useCallback)(e => {
                        if (0 !== e.button || _ || e.target.closest(".".concat(eP.placement))) return;
                        e.preventDefault(), e.stopPropagation();
                        let l = window.scrollY,
                            a = e.clientX,
                            s = e.clientY;
                        if (o) {
                            O.current = "place", null == c || c(!0);
                            let e = !1,
                                i = a,
                                d = s,
                                _ = t => {
                                    i = t.clientX;
                                    let n = Math.abs((d = t.clientY) - s);
                                    if ((Math.abs(i - a) > 5 || n > 5) && (e = !0), e) {
                                        let e = Math.min(a, i),
                                            n = Math.min(s, d),
                                            o = Math.abs(i - a),
                                            r = Math.abs(d - s);
                                        k({
                                            x: e,
                                            y: n,
                                            w: o,
                                            h: r
                                        }), M({
                                            x: t.clientX + 12,
                                            y: t.clientY + 12,
                                            text: "".concat(Math.round(o), " \xd7 ").concat(Math.round(r))
                                        })
                                    }
                                },
                                u = h => {
                                    let m, g, p, y;
                                    window.removeEventListener("mousemove", _), window.removeEventListener("mouseup", u), k(null), M(null), O.current = null, null == c || c(!1);
                                    let f = eL[o];
                                    e ? (m = Math.min(a, i), g = Math.min(s, d) + l, p = Math.max(24, Math.abs(i - a)), y = Math.max(24, Math.abs(d - s))) : (p = f.width, y = f.height, m = a - p / 2, g = s + l - y / 2), m = Math.max(0, m), g = Math.max(0, g);
                                    let x = {
                                        id: eO(),
                                        type: o,
                                        x: m,
                                        y: g,
                                        width: p,
                                        height: y,
                                        scrollY: l,
                                        timestamp: Date.now()
                                    };
                                    n([...t, x]), v(new Set([x.id])), r(null)
                                };
                            window.addEventListener("mousemove", _), window.addEventListener("mouseup", u)
                        } else {
                            e.shiftKey || v(new Set), O.current = "select";
                            let n = !1,
                                o = e => {
                                    let t = Math.abs(e.clientX - a),
                                        o = Math.abs(e.clientY - s);
                                    (t > 4 || o > 4) && (n = !0), n && C({
                                        x: Math.min(a, e.clientX),
                                        y: Math.min(s, e.clientY),
                                        w: Math.abs(e.clientX - a),
                                        h: Math.abs(e.clientY - s)
                                    })
                                },
                                r = i => {
                                    if (window.removeEventListener("mousemove", o), window.removeEventListener("mouseup", r), O.current = null, n) {
                                        let n = Math.min(a, i.clientX),
                                            o = Math.min(s, i.clientY) + l,
                                            r = Math.abs(i.clientX - a),
                                            c = Math.abs(i.clientY - s),
                                            d = new Set(e.shiftKey ? b : new Set);
                                        for (let e of t) e.y, e.x + e.width > n && e.x < n + r && e.y + e.height > o && e.y < o + c && d.add(e.id);
                                        v(d)
                                    }
                                    C(null)
                                };
                            window.addEventListener("mousemove", o), window.addEventListener("mouseup", r)
                        }
                    }, [o, _, t, n, b]),
                    U = (0, l.useCallback)((e, o) => {
                        var r;
                        let l;
                        if (0 !== e.button) return;
                        let a = e.target;
                        if (a.closest(".".concat(eP.handle)) || a.closest(".".concat(eP.deleteButton))) return;
                        e.preventDefault(), e.stopPropagation(), e.shiftKey ? (l = new Set(b)).has(o) ? l.delete(o) : l.add(o) : l = new Set(b.has(o) ? b : [o]), v(l), (l.size !== b.size || [...l].some(e => !b.has(e))) && (null === (r = F.current) || void 0 === r || r.call(F, l, e.shiftKey)), window.scrollY;
                        let s = e.clientX,
                            i = e.clientY,
                            d = new Map;
                        for (let e of t) l.has(e.id) && d.set(e.id, {
                            x: e.x,
                            y: e.y
                        });
                        O.current = "move", null == c || c(!0);
                        let _ = !1,
                            h = !1,
                            m = t,
                            g = 0,
                            p = 0,
                            y = new Map;
                        for (let e of t) d.has(e.id) && y.set(e.id, {
                            w: e.width,
                            h: e.height
                        });
                        let f = e => {
                                var o;
                                let r = e.clientX - s,
                                    l = e.clientY - i;
                                if ((Math.abs(r) > 2 || Math.abs(l) > 2) && (_ = !0), !_) return;
                                if (e.altKey && !h) {
                                    h = !0;
                                    let e = [];
                                    for (let n of t) d.has(n.id) && e.push({ ...n,
                                        id: eO(),
                                        timestamp: Date.now()
                                    });
                                    m = [...t, ...e]
                                }
                                let a = 1 / 0,
                                    c = 1 / 0,
                                    f = -1 / 0,
                                    x = -1 / 0;
                                for (let [e, t] of d) {
                                    let n = y.get(e);
                                    n && (a = Math.min(a, t.x + r), c = Math.min(c, t.y + l), f = Math.max(f, t.x + r + n.w), x = Math.max(x, t.y + l + n.h))
                                }
                                let {
                                    dx: b,
                                    dy: v,
                                    guides: w
                                } = eW({
                                    x: a,
                                    y: c,
                                    width: f - a,
                                    height: x - c
                                }, m, new Set(d.keys()), void 0, u);
                                L(w);
                                let k = r + b,
                                    j = l + v;
                                g = k, p = j, n(m.map(e => {
                                    let t = d.get(e.id);
                                    return t ? { ...e,
                                        x: Math.max(0, t.x + k),
                                        y: Math.max(0, t.y + j)
                                    } : e
                                })), null === (o = H.current) || void 0 === o || o.call(H, k, j)
                            },
                            x = () => {
                                var e;
                                window.removeEventListener("mousemove", f), window.removeEventListener("mouseup", x), O.current = null, null == c || c(!1), L([]), null === (e = Y.current) || void 0 === e || e.call(Y, g, p, _)
                            };
                        window.addEventListener("mousemove", f), window.addEventListener("mouseup", x)
                    }, [b, t, n, c]),
                    q = (0, l.useCallback)((e, o, r) => {
                        e.preventDefault(), e.stopPropagation();
                        let l = t.find(e => e.id === o);
                        if (!l) return;
                        v(new Set([o])), O.current = "resize", null == c || c(!0);
                        let a = e.clientX,
                            s = e.clientY,
                            i = l.width,
                            d = l.height,
                            _ = l.x,
                            h = l.y,
                            m = {
                                left: r.includes("w"),
                                right: r.includes("e"),
                                top: r.includes("n"),
                                bottom: r.includes("s")
                            },
                            g = e => {
                                let t = e.clientX - a,
                                    l = e.clientY - s,
                                    c = i,
                                    g = d,
                                    p = _,
                                    y = h;
                                r.includes("e") && (c = Math.max(24, i + t)), r.includes("w") && (c = Math.max(24, i - t), p = _ + i - c), r.includes("s") && (g = Math.max(24, d + l)), r.includes("n") && (g = Math.max(24, d - l), y = h + d - g);
                                let {
                                    dx: f,
                                    dy: x,
                                    guides: b
                                } = eW({
                                    x: p,
                                    y: y,
                                    width: c,
                                    height: g
                                }, A.current, new Set([o]), m, u);
                                L(b), 0 !== f && (m.right ? c += f : m.left && (p += f, c -= f)), 0 !== x && (m.bottom ? g += x : m.top && (y += x, g -= x)), n(A.current.map(e => e.id === o ? { ...e,
                                    x: p,
                                    y: y,
                                    width: c,
                                    height: g
                                } : e)), M({
                                    x: e.clientX + 12,
                                    y: e.clientY + 12,
                                    text: "".concat(Math.round(c), " \xd7 ").concat(Math.round(g))
                                })
                            },
                            p = () => {
                                window.removeEventListener("mousemove", g), window.removeEventListener("mouseup", p), M(null), O.current = null, null == c || c(!1), L([])
                            };
                        window.addEventListener("mousemove", g), window.addEventListener("mouseup", p)
                    }, [t, n, c]),
                    V = (0, l.useCallback)(e => {
                        O.current = null, z(t => {
                            let n = new Set(t);
                            return n.add(e), n
                        }), v(t => {
                            let n = new Set(t);
                            return n.delete(e), n
                        }), m(() => {
                            n(A.current.filter(t => t.id !== e)), z(t => {
                                let n = new Set(t);
                                return n.delete(e), n
                            })
                        }, 180)
                    }, [n]),
                    G = {
                        hero: "Headline text",
                        button: "Button label",
                        badge: "Badge label",
                        cta: "Call to action text",
                        toast: "Notification message",
                        modal: "Dialog title",
                        card: "Card title",
                        navigation: "Brand / nav items",
                        tabs: "Tab labels",
                        input: "Placeholder text",
                        search: "Search placeholder",
                        pricing: "Plan name or price",
                        testimonial: "Quote text",
                        alert: "Alert message",
                        banner: "Banner text",
                        tag: "Tag label",
                        notification: "Notification message",
                        stat: "Metric value",
                        productCard: "Product name"
                    },
                    K = (0, l.useCallback)(e => {
                        let n = t.find(t => t.id === e);
                        n && (D.current = !!n.text, E(e), B(!1))
                    }, [t]),
                    J = (0, l.useCallback)(() => {
                        R && (B(!0), m(() => {
                            E(null), B(!1)
                        }, 150))
                    }, [R]);
                (0, l.useEffect)(() => {
                    i && R && J()
                }, [i]);
                let Z = (0, l.useCallback)(e => {
                        R && (n(t.map(t => t.id === R ? { ...t,
                            text: e.trim() || void 0
                        } : t)), J())
                    }, [R, t, n, J]),
                    $ = window.scrollY,
                    ee = ["nw", "ne", "se", "sw"],
                    et = x ? "#f97316" : "#3c82f7",
                    en = [{
                        dir: "n",
                        cls: eP.edgeN,
                        arrow: (0, s.jsx)("svg", {
                            width: "8",
                            height: "6",
                            viewBox: "0 0 8 6",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M4 0.5L1 4.5h6z",
                                fill: et
                            })
                        })
                    }, {
                        dir: "e",
                        cls: eP.edgeE,
                        arrow: (0, s.jsx)("svg", {
                            width: "6",
                            height: "8",
                            viewBox: "0 0 6 8",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M5.5 4L1.5 1v6z",
                                fill: et
                            })
                        })
                    }, {
                        dir: "s",
                        cls: eP.edgeS,
                        arrow: (0, s.jsx)("svg", {
                            width: "8",
                            height: "6",
                            viewBox: "0 0 8 6",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M4 5.5L1 1.5h6z",
                                fill: et
                            })
                        })
                    }, {
                        dir: "w",
                        cls: eP.edgeW,
                        arrow: (0, s.jsx)("svg", {
                            width: "6",
                            height: "8",
                            viewBox: "0 0 6 8",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M0.5 4L4.5 1v6z",
                                fill: et
                            })
                        })
                    }];
                return (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsx)("div", {
                        ref: W,
                        className: "".concat(eP.overlay, " ").concat(a ? "" : eP.light, " ").concat(o ? eP.placing : "", " ").concat(_ ? eP.passthrough : "", " ").concat(i ? eP.overlayExiting : "", " ").concat(x ? eP.wireframe : "").concat(d ? " ".concat(d) : ""),
                        "data-feedback-toolbar": !0,
                        onMouseDown: X,
                        children: t.map(e => {
                            var t;
                            let n = b.has(e.id),
                                o = (null === (t = eE[e.type]) || void 0 === t ? void 0 : t.label) || e.type,
                                r = e.y - $;
                            return (0, s.jsxs)("div", {
                                "data-design-placement": e.id,
                                className: "".concat(eP.placement, " ").concat(n ? eP.selected : "", " ").concat(T.has(e.id) || (null == f ? void 0 : f.includes(e)) ? eP.exiting : ""),
                                style: {
                                    left: e.x,
                                    top: r,
                                    width: e.width,
                                    height: e.height,
                                    position: "fixed"
                                },
                                onMouseDown: t => U(t, e.id),
                                onDoubleClick: () => K(e.id),
                                children: [(0, s.jsx)("span", {
                                    className: eP.placementLabel,
                                    children: o
                                }), (0, s.jsx)("span", {
                                    className: "".concat(eP.placementAnnotation, " ").concat(e.text ? eP.annotationVisible : ""),
                                    children: (e.text && P.current.set(e.id, e.text), e.text || P.current.get(e.id) || "")
                                }), (0, s.jsx)("div", {
                                    className: eP.placementContent,
                                    children: (0, s.jsx)(ez, {
                                        type: e.type,
                                        width: e.width,
                                        height: e.height,
                                        text: e.text
                                    })
                                }), (0, s.jsx)("div", {
                                    className: eP.deleteButton,
                                    onMouseDown: e => e.stopPropagation(),
                                    onClick: () => V(e.id),
                                    children: "✕"
                                }), ee.map(t => (0, s.jsx)("div", {
                                    className: "".concat(eP.handle, " ").concat(eP["handle".concat(t.charAt(0).toUpperCase()).concat(t.slice(1))]),
                                    onMouseDown: n => q(n, e.id, t)
                                }, t)), en.map(t => {
                                    let {
                                        dir: n,
                                        cls: o,
                                        arrow: r
                                    } = t;
                                    return (0, s.jsx)("div", {
                                        className: "".concat(eP.edgeHandle, " ").concat(o),
                                        onMouseDown: t => q(t, e.id, n),
                                        children: r
                                    }, n)
                                })]
                            }, e.id)
                        })
                    }), R && (() => {
                        var e, n;
                        let o;
                        let r = t.find(e => e.id === R);
                        if (!r) return null;
                        let l = r.y - $,
                            i = r.x + r.width / 2,
                            c = l - 8,
                            d = l + r.height + 8,
                            _ = d < window.innerHeight - 100,
                            u = Math.max(160, Math.min(window.innerWidth - 160, i));
                        return o = c > 200 ? {
                            left: u,
                            bottom: window.innerHeight - c
                        } : _ ? {
                            left: u,
                            top: d
                        } : {
                            left: u,
                            top: Math.max(80, window.innerHeight / 2 - 80)
                        }, (0, s.jsx)(ei, {
                            element: (null === (e = eE[r.type]) || void 0 === e ? void 0 : e.label) || r.type,
                            placeholder: G[r.type] || "Label or content text",
                            initialValue: null !== (n = r.text) && void 0 !== n ? n : "",
                            submitLabel: D.current ? "Save" : "Set",
                            onSubmit: Z,
                            onCancel: J,
                            onDelete: D.current ? () => {
                                Z("")
                            } : void 0,
                            isExiting: I,
                            lightMode: !a,
                            style: o
                        })
                    })(), w && (0, s.jsx)("div", {
                        className: eP.drawBox,
                        style: {
                            left: w.x,
                            top: w.y,
                            width: w.w,
                            height: w.h
                        },
                        "data-feedback-toolbar": !0
                    }), j && (0, s.jsx)("div", {
                        className: eP.selectBox,
                        style: {
                            left: j.x,
                            top: j.y,
                            width: j.w,
                            height: j.h
                        },
                        "data-feedback-toolbar": !0
                    }), S && (0, s.jsx)("div", {
                        className: eP.sizeIndicator,
                        style: {
                            left: S.x,
                            top: S.y
                        },
                        "data-feedback-toolbar": !0,
                        children: S.text
                    }), N.map((e, t) => (0, s.jsx)("div", {
                        className: eP.guideLine,
                        style: "x" === e.axis ? {
                            position: "fixed",
                            left: e.pos,
                            top: 0,
                            width: 1,
                            bottom: 0
                        } : {
                            position: "fixed",
                            left: 0,
                            top: e.pos - $,
                            right: 0,
                            height: 1
                        },
                        "data-feedback-toolbar": !0
                    }, "".concat(e.axis, "-").concat(e.pos, "-").concat(t)))]
                })
            }

            function eF(e) {
                let {
                    keepMounted: t = !1,
                    onExited: n
                } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, [o, r] = (0, l.useState)(t || e), a = (0, l.useRef)(null), s = (0, l.useRef)(n);
                return e && !o && r(!0), (0, l.useLayoutEffect)(() => {
                    s.current = n
                }, [n]), (0, l.useLayoutEffect)(() => {
                    var n, o;
                    let l = a.current;
                    if (!l || "true" === l.dataset.panelOpen === e) return;
                    getComputedStyle(l).opacity, l.dataset.panelPresent = "true", l.dataset.panelOpen = String(e);
                    let i = !1;
                    return Promise.allSettled((null !== (o = null === (n = l.getAnimations) || void 0 === n ? void 0 : n.call(l)) && void 0 !== o ? o : []).map(e => e.finished)).then(() => {
                        var n;
                        i || e || (delete l.dataset.panelPresent, t || r(!1), null === (n = s.current) || void 0 === n || n.call(s))
                    }), () => {
                        i = !0
                    }
                }, [e, o, t]), {
                    ref: a,
                    mounted: o
                }
            }
            var eH = "currentColor";

            function eY(e) {
                let {
                    type: t
                } = e;
                switch (t) {
                    case "navigation":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "4",
                                width: "18",
                                height: "8",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "7",
                                width: "3",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".4"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "7",
                                width: "2.5",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "11",
                                y: "7",
                                width: "2.5",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            })]
                        });
                    case "header":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "2",
                                width: "18",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "5.5",
                                width: "8",
                                height: "2",
                                rx: ".5",
                                fill: eH,
                                opacity: ".35"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "9",
                                width: "12",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "hero":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "1",
                                width: "18",
                                height: "14",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "5",
                                width: "10",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".35"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "8",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "7.5",
                                y: "10.5",
                                width: "5",
                                height: "2.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "section":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "1",
                                width: "18",
                                height: "14",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "4",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "6.5",
                                width: "14",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "9",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "sidebar":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "1",
                                width: "7",
                                height: "14",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "4",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "6.5",
                                width: "3.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "9",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "footer":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "7",
                                width: "18",
                                height: "8",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "9.5",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "9.5",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "15",
                                y: "9.5",
                                width: "3",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "modal":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "2",
                                width: "14",
                                height: "12",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "4.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "7",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "11",
                                y: "11",
                                width: "5",
                                height: "2",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "divider":
                        return (0, s.jsx)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: (0, s.jsx)("line", {
                                x1: "2",
                                y1: "8",
                                x2: "18",
                                y2: "8",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            })
                        });
                    case "card":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "5.5",
                                rx: "1",
                                fill: eH,
                                opacity: ".04"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "8.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "11",
                                width: "11",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "text":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "4",
                                width: "14",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "11",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "9.5",
                                width: "13",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "12",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "image":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "2",
                                y1: "2",
                                x2: "18",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "18",
                                y1: "2",
                                x2: "2",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            })]
                        });
                    case "video":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M8.5 5.5v5l4.5-2.5z",
                                stroke: eH,
                                strokeWidth: "0.5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "table":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "2",
                                width: "18",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "1",
                                y1: "5.5",
                                x2: "19",
                                y2: "5.5",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "1",
                                y1: "9",
                                x2: "19",
                                y2: "9",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "7",
                                y1: "2",
                                x2: "7",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "13",
                                y1: "2",
                                x2: "13",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".25"
                            })]
                        });
                    case "grid":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1.5",
                                y: "2",
                                width: "7",
                                height: "5.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "11.5",
                                y: "2",
                                width: "7",
                                height: "5.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "1.5",
                                y: "9.5",
                                width: "7",
                                height: "5.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "11.5",
                                y: "9.5",
                                width: "7",
                                height: "5.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "list":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "3.5",
                                cy: "4.5",
                                r: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "4",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "3.5",
                                cy: "8",
                                r: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "7.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "3.5",
                                cy: "11.5",
                                r: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "11",
                                width: "11",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "chart":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "9",
                                width: "2.5",
                                height: "4",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "6",
                                width: "2.5",
                                height: "7",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "11",
                                y: "3",
                                width: "2.5",
                                height: "10",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "15",
                                y: "5",
                                width: "2.5",
                                height: "8",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "accordion":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1.5",
                                y: "2",
                                width: "17",
                                height: "4",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "3.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "1.5",
                                y: "7.5",
                                width: "17",
                                height: "3",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "1.5",
                                y: "12",
                                width: "17",
                                height: "3",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "carousel":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "2",
                                width: "14",
                                height: "10",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M1.5 7L3 8.5 1.5 10",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".35"
                            }), (0, s.jsx)("path", {
                                d: "M18.5 7L17 8.5 18.5 10",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".35"
                            }), (0, s.jsx)("circle", {
                                cx: "8.5",
                                cy: "14",
                                r: ".6",
                                fill: eH,
                                opacity: ".35"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "14",
                                r: ".6",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("circle", {
                                cx: "11.5",
                                cy: "14",
                                r: ".6",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "button":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "5",
                                width: "14",
                                height: "6",
                                rx: "2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "7.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            })]
                        });
                    case "input":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "4",
                                width: "5.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "6.5",
                                width: "16",
                                height: "5.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3.5",
                                y: "8.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "search":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "4.5",
                                width: "16",
                                height: "7",
                                rx: "3.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "6",
                                cy: "8",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("line", {
                                x1: "7.5",
                                y1: "9.5",
                                x2: "9",
                                y2: "11",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "9.5",
                                y: "7.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "form":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1.5",
                                width: "5.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "3.5",
                                width: "16",
                                height: "3",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "8",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "10",
                                width: "16",
                                height: "3",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "12",
                                y: "14",
                                width: "6",
                                height: "2",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "tabs":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "5",
                                width: "18",
                                height: "10",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "1",
                                y: "2",
                                width: "6",
                                height: "3.5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "3.25",
                                width: "3",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "2",
                                width: "6",
                                height: "3.5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "dropdown":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "4",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3.5",
                                y: "3.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("path", {
                                d: "M15 3.5l1.5 1.5L18 3.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "16",
                                height: "7",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5",
                                strokeDasharray: "2 1",
                                opacity: ".3"
                            })]
                        });
                    case "toggle":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "4",
                                y: "5",
                                width: "12",
                                height: "6",
                                rx: "3",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "13",
                                cy: "8",
                                r: "2",
                                fill: eH,
                                opacity: ".3"
                            })]
                        });
                    case "avatar":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "10",
                                cy: "8",
                                r: "6",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "6.5",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M6.5 13c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "badge":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "5",
                                width: "14",
                                height: "6",
                                rx: "3",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "7.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            })]
                        });
                    case "breadcrumb":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1.5",
                                y: "7",
                                width: "3.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("path", {
                                d: "M6.5 7l1 1-1 1",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "7",
                                width: "3.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("path", {
                                d: "M14 7l1 1-1 1",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "16.5",
                                y: "7",
                                width: "2",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "pagination":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "5.5",
                                width: "3.5",
                                height: "5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "5.5",
                                width: "3.5",
                                height: "5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "11",
                                y: "5.5",
                                width: "3.5",
                                height: "5",
                                rx: "1",
                                fill: eH,
                                opacity: ".15",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "15.5",
                                y: "5.5",
                                width: "3.5",
                                height: "5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "progress":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "16",
                                height: "2",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "10",
                                height: "2",
                                rx: "1",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "toast":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "4",
                                width: "16",
                                height: "8",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "5",
                                cy: "8",
                                r: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "6.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "9",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "tooltip":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "3",
                                width: "14",
                                height: "7",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5.5",
                                y: "5.5",
                                width: "9",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("path", {
                                d: "M9 10l1 2.5 1-2.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "pricing":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "3",
                                width: "8",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "5.5",
                                width: "6",
                                height: "2",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "9",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".1"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "11",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".1"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "13",
                                width: "8",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "testimonial":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("text", {
                                x: "4",
                                y: "5.5",
                                fontSize: "4",
                                fill: eH,
                                opacity: ".2",
                                fontFamily: "serif",
                                children: "“"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "7",
                                width: "12",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "9",
                                width: "9",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            }), (0, s.jsx)("circle", {
                                cx: "5.5",
                                cy: "12.5",
                                r: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "12",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "cta":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "2",
                                width: "18",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "4.5",
                                width: "10",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "7.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "10",
                                width: "6",
                                height: "2.5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "alert":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "4",
                                width: "16",
                                height: "8",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "6",
                                cy: "8",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("line", {
                                x1: "6",
                                y1: "7",
                                x2: "6",
                                y2: "8.5",
                                stroke: eH,
                                strokeWidth: "0.6",
                                opacity: ".5"
                            }), (0, s.jsx)("circle", {
                                cx: "6",
                                cy: "9.3",
                                r: ".3",
                                fill: eH,
                                opacity: ".5"
                            }), (0, s.jsx)("rect", {
                                x: "9.5",
                                y: "7",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "banner":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1",
                                y: "5",
                                width: "18",
                                height: "6",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "7.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "14",
                                y: "7",
                                width: "3.5",
                                height: "2",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "stat":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "2",
                                width: "14",
                                height: "12",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "4.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "7",
                                width: "10",
                                height: "2.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "11",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "stepper":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "4",
                                cy: "8",
                                r: "2",
                                fill: eH,
                                opacity: ".2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "6",
                                y1: "8",
                                x2: "8",
                                y2: "8",
                                stroke: eH,
                                strokeWidth: ".4",
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "8",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "12",
                                y1: "8",
                                x2: "14",
                                y2: "8",
                                stroke: eH,
                                strokeWidth: ".4",
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "16",
                                cy: "8",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "tag":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "5",
                                width: "14",
                                height: "6",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5.5",
                                y: "7.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "14",
                                y1: "6.5",
                                x2: "15.5",
                                y2: "9.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("line", {
                                x1: "15.5",
                                y1: "6.5",
                                x2: "14",
                                y2: "9.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            })]
                        });
                    case "rating":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("path", {
                                d: "M4 5.5l1 2 2.2.3-1.6 1.5.4 2.2L4 10.3l-2 1.2.4-2.2L.8 7.8 3 7.5z",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("path", {
                                d: "M10 5.5l1 2 2.2.3-1.6 1.5.4 2.2L10 10.3l-2 1.2.4-2.2L6.8 7.8 9 7.5z",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("path", {
                                d: "M16 5.5l1 2 2.2.3-1.6 1.5.4 2.2L16 10.3l-2 1.2.4-2.2-1.6-1.5 2.2-.3z",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".25"
                            })]
                        });
                    case "map":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "2",
                                y1: "6",
                                x2: "18",
                                y2: "10",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".15"
                            }), (0, s.jsx)("line", {
                                x1: "7",
                                y1: "2",
                                x2: "11",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".3",
                                opacity: ".15"
                            }), (0, s.jsx)("path", {
                                d: "M10 5c-1.7 0-3 1.3-3 3 0 2.5 3 5 3 5s3-2.5 3-5c0-1.7-1.3-3-3-3z",
                                fill: eH,
                                opacity: ".15",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "timeline":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("line", {
                                x1: "5",
                                y1: "2",
                                x2: "5",
                                y2: "14",
                                stroke: eH,
                                strokeWidth: ".4",
                                opacity: ".25"
                            }), (0, s.jsx)("circle", {
                                cx: "5",
                                cy: "4",
                                r: "1.5",
                                fill: eH,
                                opacity: ".2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "3",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("circle", {
                                cx: "5",
                                cy: "8.5",
                                r: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "7.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("circle", {
                                cx: "5",
                                cy: "13",
                                r: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "8",
                                y: "12",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "fileUpload":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "2",
                                width: "14",
                                height: "12",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                strokeDasharray: "2 1"
                            }), (0, s.jsx)("path", {
                                d: "M10 10V5.5m0 0L7.5 8m2.5-2.5L12.5 8",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "11.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            })]
                        });
                    case "codeBlock":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "4",
                                cy: "4",
                                r: ".6",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "5.5",
                                cy: "4",
                                r: ".6",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "7",
                                cy: "4",
                                r: ".6",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "7",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "9",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "11",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "calendar":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "3",
                                width: "16",
                                height: "12",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("line", {
                                x1: "2",
                                y1: "6.5",
                                x2: "18",
                                y2: "6.5",
                                stroke: eH,
                                strokeWidth: ".4",
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "4",
                                width: "1",
                                height: "1.5",
                                rx: ".3",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "14",
                                y: "4",
                                width: "1",
                                height: "1.5",
                                rx: ".3",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "7",
                                cy: "9",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "9",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "13",
                                cy: "9",
                                r: ".6",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "7",
                                cy: "12",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "12",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "notification":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "3",
                                width: "16",
                                height: "10",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "5.5",
                                cy: "8",
                                r: "2",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "6",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "8.5",
                                width: "4.5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            }), (0, s.jsx)("circle", {
                                cx: "16.5",
                                cy: "4.5",
                                r: "1.5",
                                fill: eH,
                                opacity: ".25"
                            })]
                        });
                    case "productCard":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "1",
                                width: "14",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3",
                                y: "1",
                                width: "14",
                                height: "6",
                                rx: "1",
                                fill: eH,
                                opacity: ".04"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "8.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "10.5",
                                width: "4",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "12",
                                y: "12",
                                width: "4",
                                height: "2",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "profile":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "10",
                                cy: "5",
                                r: "3",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "10",
                                width: "10",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "12.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "drawer":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "9",
                                y: "1",
                                width: "10",
                                height: "14",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "10.5",
                                y: "4",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "10.5",
                                y: "6.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "10.5",
                                y: "9",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "1",
                                y: "1",
                                width: "7",
                                height: "14",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".15"
                            })]
                        });
                    case "popover":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "2",
                                width: "14",
                                height: "9",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "4.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "7",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("path", {
                                d: "M9 11l1 2.5 1-2.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "logo":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "3",
                                width: "10",
                                height: "10",
                                rx: "2",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M5 9.5l2-4 2 4",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            }), (0, s.jsx)("rect", {
                                x: "14",
                                y: "6",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "14",
                                y: "8.5",
                                width: "3",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "faq":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("text", {
                                x: "2.5",
                                y: "5.5",
                                fontSize: "4",
                                fill: eH,
                                opacity: ".3",
                                fontWeight: "bold",
                                children: "?"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "3",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "5.5",
                                width: "8",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            }), (0, s.jsx)("text", {
                                x: "2.5",
                                y: "11.5",
                                fontSize: "4",
                                fill: eH,
                                opacity: ".3",
                                fontWeight: "bold",
                                children: "?"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "9",
                                width: "9",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "7",
                                y: "11.5",
                                width: "7",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "gallery":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1.5",
                                y: "1.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "7.5",
                                y: "1.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "13.5",
                                y: "1.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "1.5",
                                y: "9.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "7.5",
                                y: "9.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "13.5",
                                y: "9.5",
                                width: "5",
                                height: "5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "checkbox":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "5",
                                y: "4",
                                width: "8",
                                height: "8",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M7.5 8l1.5 1.5 3-3",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".35"
                            })]
                        });
                    case "radio":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "10",
                                cy: "8",
                                r: "4",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "8",
                                r: "2",
                                fill: eH,
                                opacity: ".3"
                            })]
                        });
                    case "slider":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "7.5",
                                width: "16",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7.5",
                                width: "10",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("circle", {
                                cx: "12",
                                cy: "8",
                                r: "2.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            })]
                        });
                    case "datePicker":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "5",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "3.5",
                                y: "3",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "14",
                                y: "2.5",
                                width: "2.5",
                                height: "2",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "16",
                                height: "8",
                                rx: "1",
                                stroke: eH,
                                strokeWidth: "0.5",
                                strokeDasharray: "2 1",
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "6",
                                cy: "10",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "10",
                                r: ".6",
                                fill: eH,
                                opacity: ".3"
                            }), (0, s.jsx)("circle", {
                                cx: "14",
                                cy: "10",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "6",
                                cy: "13",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "13",
                                r: ".6",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "skeleton":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "16",
                                height: "3",
                                rx: "1",
                                fill: eH,
                                opacity: ".08"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "7",
                                width: "10",
                                height: "2",
                                rx: ".75",
                                fill: eH,
                                opacity: ".08"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "11",
                                width: "13",
                                height: "2",
                                rx: ".75",
                                fill: eH,
                                opacity: ".08"
                            })]
                        });
                    case "chip":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "1.5",
                                y: "5",
                                width: "10",
                                height: "6",
                                rx: "3",
                                fill: eH,
                                opacity: ".08",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "7.5",
                                width: "4",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("line", {
                                x1: "9.5",
                                y1: "6.5",
                                x2: "10.5",
                                y2: "9.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("line", {
                                x1: "10.5",
                                y1: "6.5",
                                x2: "9.5",
                                y2: "9.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "13",
                                y: "5",
                                width: "5.5",
                                height: "6",
                                rx: "3",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".25"
                            })]
                        });
                    case "icon":
                        return (0, s.jsx)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                d: "M10 3l1.5 3 3.5.5-2.5 2.5.5 3.5L10 11l-3 1.5.5-3.5L5 6.5l3.5-.5z",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".3"
                            })
                        });
                    case "spinner":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "10",
                                cy: "8",
                                r: "5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".12"
                            }), (0, s.jsx)("path", {
                                d: "M10 3a5 5 0 0 1 5 5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".35",
                                strokeLinecap: "round"
                            })]
                        });
                    case "feature":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "2",
                                width: "5",
                                height: "5",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("path", {
                                d: "M4.5 3.5v3m-1.5-1.5h3",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "2.5",
                                width: "8",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "5.5",
                                width: "6",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            }), (0, s.jsx)("rect", {
                                x: "2",
                                y: "10",
                                width: "5",
                                height: "5",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "10.5",
                                width: "7",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "9",
                                y: "13.5",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".12"
                            })]
                        });
                    case "team":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("circle", {
                                cx: "5",
                                cy: "5",
                                r: "2.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "2.5",
                                y: "9",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "15",
                                cy: "5",
                                r: "2.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "12.5",
                                y: "9",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("circle", {
                                cx: "10",
                                cy: "5",
                                r: "2.5",
                                stroke: eH,
                                strokeWidth: "0.5",
                                opacity: ".5"
                            }), (0, s.jsx)("rect", {
                                x: "7.5",
                                y: "9",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".15"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "12",
                                width: "12",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".1"
                            })]
                        });
                    case "login":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "3",
                                y: "1",
                                width: "14",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6",
                                y: "3",
                                width: "8",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".25"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "5.5",
                                width: "10",
                                height: "3",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "5",
                                y: "9.5",
                                width: "10",
                                height: "3",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "6.5",
                                y: "13.5",
                                width: "7",
                                height: "2",
                                rx: ".75",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    case "contact":
                        return (0, s.jsxs)("svg", {
                            viewBox: "0 0 20 16",
                            width: "20",
                            height: "16",
                            fill: "none",
                            children: [(0, s.jsx)("rect", {
                                x: "2",
                                y: "1",
                                width: "16",
                                height: "14",
                                rx: "1.5",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "3",
                                width: "5",
                                height: "1",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "5",
                                width: "12",
                                height: "2.5",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "4",
                                y: "8.5",
                                width: "12",
                                height: "4",
                                rx: ".75",
                                stroke: eH,
                                strokeWidth: "0.5"
                            }), (0, s.jsx)("rect", {
                                x: "11",
                                y: "13.5",
                                width: "5",
                                height: "1.5",
                                rx: ".5",
                                fill: eH,
                                opacity: ".2"
                            })]
                        });
                    default:
                        return null
                }
            }

            function eQ(e) {
                let {
                    activeType: t,
                    onSelect: n,
                    onDragStart: o,
                    scrollRef: r,
                    fadeClass: l,
                    blankCanvas: a
                } = e;
                return (0, s.jsx)("div", {
                    ref: r,
                    className: "".concat(eP.placeScroll, " ").concat(l || ""),
                    children: eR.map(e => (0, s.jsxs)("div", {
                        className: eP.paletteSection,
                        children: [(0, s.jsx)("div", {
                            className: eP.paletteSectionTitle,
                            children: e.section
                        }), e.items.map(e => (0, s.jsxs)("button", {
                            type: "button",
                            "aria-pressed": t === e.type,
                            className: "".concat(eP.paletteItem, " ").concat(t === e.type ? eP.active : "", " ").concat(a ? eP.wireframe : ""),
                            onClick: () => n(e.type),
                            onMouseDown: t => {
                                0 === t.button && o(e.type, t)
                            },
                            children: [(0, s.jsx)("span", {
                                className: eP.paletteItemIcon,
                                "aria-hidden": "true",
                                children: (0, s.jsx)(eY, {
                                    type: e.type
                                })
                            }), (0, s.jsx)("span", {
                                className: eP.paletteItemLabel,
                                children: e.label
                            })]
                        }, e.type))]
                    }, e.section))
                })
            }

            function eX(e) {
                let {
                    value: t,
                    suffix: n
                } = e, [o, r] = (0, l.useState)(null), [a, i] = (0, l.useState)(n), [c, d] = (0, l.useState)("up"), _ = (0, l.useRef)(t), u = (0, l.useRef)(n), h = (0, l.useRef)(), g = null !== o && a !== n;
                return ((0, l.useEffect)(() => {
                    if (t !== _.current) {
                        if (0 === t) {
                            _.current = t, u.current = n, r(null);
                            return
                        }
                        d(t > _.current ? "up" : "down"), r(_.current), i(u.current), _.current = t, u.current = n, clearTimeout(h.current), h.current = m(() => r(null), 250)
                    } else u.current = n
                }, [t, n]), null === o) ? (0, s.jsxs)(s.Fragment, {
                    children: [t, n ? " ".concat(n) : ""]
                }) : g ? (0, s.jsxs)("span", {
                    className: eP.rollingWrap,
                    children: [(0, s.jsxs)("span", {
                        style: {
                            visibility: "hidden"
                        },
                        children: [t, " ", n]
                    }), (0, s.jsxs)("span", {
                        className: "".concat(eP.rollingNum, " ").concat("up" === c ? eP.exitUp : eP.exitDown),
                        children: [o, " ", a]
                    }, "o".concat(o, "-").concat(t)), (0, s.jsxs)("span", {
                        className: "".concat(eP.rollingNum, " ").concat("up" === c ? eP.enterUp : eP.enterDown),
                        children: [t, " ", n]
                    }, "n".concat(t))]
                }) : (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsxs)("span", {
                        className: eP.rollingWrap,
                        children: [(0, s.jsx)("span", {
                            style: {
                                visibility: "hidden"
                            },
                            children: t
                        }), (0, s.jsx)("span", {
                            className: "".concat(eP.rollingNum, " ").concat("up" === c ? eP.exitUp : eP.exitDown),
                            children: o
                        }, "o".concat(o, "-").concat(t)), (0, s.jsx)("span", {
                            className: "".concat(eP.rollingNum, " ").concat("up" === c ? eP.enterUp : eP.enterDown),
                            children: t
                        }, "n".concat(t))]
                    }), n ? " ".concat(n) : ""]
                })
            }

            function eU(e) {
                let {
                    activeType: t,
                    onSelect: n,
                    isDarkMode: o,
                    sectionCount: r,
                    onDetectSections: a,
                    visible: i,
                    onExited: c,
                    placementCount: d,
                    onClearPlacements: _,
                    onDragStart: u,
                    blankCanvas: h,
                    onBlankCanvasChange: g,
                    wireframePurpose: y,
                    onWireframePurposeChange: f,
                    Tooltip: x
                } = e, {
                    ref: b,
                    mounted: v
                } = eF(i, {
                    onExited: c
                }), [w, k] = (0, l.useState)(!1), [j, C] = (0, l.useState)(!0), S = (0, l.useRef)(0), M = (0, l.useRef)(""), N = (0, l.useRef)(null), [L, R] = (0, l.useState)(""), E = d > 0 || r > 0, I = d + r;
                if (I > 0 && (S.current = I, M.current = h ? 1 === I ? "Component" : "Components" : 1 === I ? "Change" : "Changes"), (0, l.useEffect)(() => {
                        if (E) w ? C(!1) : (C(!0), k(!0), p(() => {
                            p(() => {
                                C(!1)
                            })
                        }));
                        else {
                            C(!0);
                            let e = m(() => k(!1), 300);
                            return () => clearTimeout(e)
                        }
                    }, [E]), (0, l.useEffect)(() => {
                        if (!i) return;
                        let e = N.current;
                        if (!e) return;
                        let t = () => R(function(e) {
                            if (!e) return "";
                            let t = e.scrollTop > 2,
                                n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
                            return "".concat(t ? eP.fadeTop : "", " ").concat(n ? eP.fadeBottom : "")
                        }(e));
                        e.addEventListener("scroll", t, {
                            passive: !0
                        });
                        let n = new ResizeObserver(t);
                        return n.observe(e), () => {
                            e.removeEventListener("scroll", t), n.disconnect()
                        }
                    }, [i]), !v) return null;
                let B = [];
                return d > 0 && B.push("placed"), r > 0 && B.push("captured"), (0, s.jsxs)("div", {
                    className: "".concat(eP.palette, " ").concat(o ? "" : eP.light),
                    ref: e => {
                        b.current = e, null == e || e.toggleAttribute("inert", !i)
                    },
                    "aria-hidden": !i,
                    "data-feedback-toolbar": !0,
                    "data-agentation-palette": !0,
                    onClick: e => e.stopPropagation(),
                    onMouseDown: e => e.stopPropagation(),
                    children: [(0, s.jsxs)("div", {
                        className: eP.paletteHeader,
                        children: [(0, s.jsx)("div", {
                            className: eP.paletteHeaderTitle,
                            children: "Layout Mode"
                        }), (0, s.jsxs)("div", {
                            className: eP.paletteHeaderDesc,
                            children: ["Rearrange and resize existing elements, add new components, and explore layout ideas. Agent results may vary.", " ", (0, s.jsx)("a", {
                                href: "https://agentation.com/features#layout-mode",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                children: "Learn more."
                            })]
                        })]
                    }), (0, s.jsxs)("button", {
                        type: "button",
                        "aria-pressed": h,
                        className: "".concat(eP.canvasToggle, " ").concat(h ? eP.active : ""),
                        onClick: () => g(!h),
                        children: [(0, s.jsx)("span", {
                            className: eP.canvasToggleIcon,
                            "aria-hidden": "true",
                            children: (0, s.jsxs)("svg", {
                                viewBox: "0 0 14 14",
                                width: "14",
                                height: "14",
                                fill: "none",
                                children: [(0, s.jsx)("rect", {
                                    x: "1",
                                    y: "1",
                                    width: "12",
                                    height: "12",
                                    rx: "2",
                                    stroke: "currentColor",
                                    strokeWidth: "1"
                                }), (0, s.jsx)("circle", {
                                    cx: "4.5",
                                    cy: "4.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "7",
                                    cy: "4.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "9.5",
                                    cy: "4.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "4.5",
                                    cy: "7",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "7",
                                    cy: "7",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "9.5",
                                    cy: "7",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "4.5",
                                    cy: "9.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "7",
                                    cy: "9.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                }), (0, s.jsx)("circle", {
                                    cx: "9.5",
                                    cy: "9.5",
                                    r: "0.8",
                                    fill: "currentColor",
                                    opacity: ".6"
                                })]
                            })
                        }), (0, s.jsx)("span", {
                            className: eP.canvasToggleLabel,
                            children: "Wireframe New Page"
                        })]
                    }), (0, s.jsx)("div", {
                        className: "".concat(eP.wireframePurposeWrap, " ").concat(h ? "" : eP.collapsed),
                        "aria-hidden": !h,
                        ref: e => {
                            null == e || e.toggleAttribute("inert", !h)
                        },
                        children: (0, s.jsx)("div", {
                            className: eP.wireframePurposeInner,
                            children: (0, s.jsx)("textarea", {
                                className: eP.wireframePurposeInput,
                                placeholder: "Describe this page to provide additional context for your agent.",
                                value: y,
                                onChange: e => f(e.target.value),
                                rows: 2
                            })
                        })
                    }), (0, s.jsx)(eQ, {
                        activeType: t,
                        onSelect: n,
                        onDragStart: u,
                        scrollRef: N,
                        fadeClass: L,
                        blankCanvas: h
                    }), w && (0, s.jsx)("div", {
                        className: "".concat(eP.paletteFooterWrap, " ").concat(j ? eP.footerHidden : ""),
                        children: (0, s.jsx)("div", {
                            className: eP.paletteFooterInner,
                            children: (0, s.jsx)("div", {
                                className: eP.paletteFooterInnerContent,
                                children: (0, s.jsxs)("div", {
                                    className: eP.paletteFooter,
                                    children: [(0, s.jsx)("span", {
                                        className: eP.paletteFooterCount,
                                        children: (0, s.jsx)(eX, {
                                            value: S.current,
                                            suffix: M.current
                                        })
                                    }), (0, s.jsx)("button", {
                                        className: eP.paletteFooterClear,
                                        onClick: _,
                                        children: "Clear"
                                    })]
                                })
                            })
                        })
                    })]
                })
            }
            var eq = new Set(["nav", "header", "main", "section", "article", "footer", "aside"]),
                eV = {
                    banner: "Header",
                    navigation: "Navigation",
                    main: "Main Content",
                    contentinfo: "Footer",
                    complementary: "Sidebar",
                    region: "Section"
                },
                eG = {
                    nav: "Navigation",
                    header: "Header",
                    main: "Main Content",
                    section: "Section",
                    article: "Article",
                    footer: "Footer",
                    aside: "Sidebar"
                },
                eK = new Set(["script", "style", "noscript", "link", "meta"]);

            function eJ(e) {
                let t = e;
                for (; t && t !== document.body && t !== document.documentElement;) {
                    let e = window.getComputedStyle(t).position;
                    if ("fixed" === e || "sticky" === e) return !0;
                    t = t.parentElement
                }
                return !1
            }

            function eZ(e) {
                let t = e.tagName.toLowerCase();
                if (["nav", "header", "footer", "main"].includes(t) && 1 === document.querySelectorAll(t).length) return t;
                if (e.id) return "#".concat(CSS.escape(e.id));
                if (e.className && "string" == typeof e.className) {
                    let n = e.className.split(/\s+/).filter(e => e.length > 0).find(e => e.length > 2 && !/^[a-zA-Z0-9]{6,}$/.test(e) && !/^[a-z]{1,2}$/.test(e));
                    if (n) {
                        let e = "".concat(t, ".").concat(CSS.escape(n));
                        if (1 === document.querySelectorAll(e).length) return e
                    }
                }
                let n = e.parentElement;
                if (n) {
                    let o = Array.from(n.children).indexOf(e) + 1,
                        r = n === document.body ? "body" : eZ(n);
                    return "".concat(r, " > ").concat(t, ":nth-child(").concat(o, ")")
                }
                return t
            }

            function e$(e) {
                let t = e.tagName.toLowerCase(),
                    n = e.getAttribute("aria-label");
                if (n) return n;
                let o = e.getAttribute("role");
                if (o && eV[o]) return eV[o];
                if (eG[t]) return eG[t];
                let r = e.querySelector("h1, h2, h3, h4, h5, h6");
                if (r) {
                    var l;
                    let e = null === (l = r.textContent) || void 0 === l ? void 0 : l.trim();
                    if (e && e.length <= 50) return e;
                    if (e) return e.slice(0, 47) + "..."
                }
                let {
                    name: a
                } = E(e);
                return a.charAt(0).toUpperCase() + a.slice(1)
            }

            function e0(e) {
                let t = e.className;
                return "string" == typeof t && t && t.split(/\s+/).map(e => e.replace(/[_][a-zA-Z0-9]{5,}.*$/, "")).find(e => e.length > 2 && !/^[a-z]{1,2}$/.test(e)) || null
            }

            function e1(e) {
                var t;
                let n = null === (t = e.textContent) || void 0 === t ? void 0 : t.trim();
                if (!n) return null;
                let o = n.replace(/\s+/g, " ");
                return o.length <= 30 ? o : o.slice(0, 30) + "…"
            }
            var e5 = {
                    bg: "rgba(59, 130, 246, 0.08)",
                    border: "rgba(59, 130, 246, 0.5)",
                    pill: "#3b82f6"
                },
                e2 = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

            function e6(e, t, n, o) {
                let r = 1 / 0,
                    l = 1 / 0,
                    a = e.x,
                    s = e.x + e.width,
                    i = e.x + e.width / 2,
                    c = e.y,
                    d = e.y + e.height,
                    _ = e.y + e.height / 2,
                    u = [];
                for (let e of t) n.has(e.id) || u.push(e.currentRect);
                for (let e of (o && u.push(...o), u)) {
                    let t = e.x,
                        n = e.x + e.width,
                        o = e.x + e.width / 2,
                        u = e.y,
                        h = e.y + e.height,
                        m = e.y + e.height / 2;
                    for (let e of [a, s, i])
                        for (let l of [t, n, o]) {
                            let t = l - e;
                            5 > Math.abs(t) && Math.abs(t) < Math.abs(r) && (r = t)
                        }
                    for (let e of [c, d, _])
                        for (let t of [u, h, m]) {
                            let n = t - e;
                            5 > Math.abs(n) && Math.abs(n) < Math.abs(l) && (l = n)
                        }
                }
                let h = 5 > Math.abs(r) ? r : 0,
                    m = 5 > Math.abs(l) ? l : 0,
                    g = [],
                    p = new Set,
                    y = a + h,
                    f = s + h,
                    x = i + h,
                    b = c + m,
                    v = d + m,
                    w = _ + m;
                for (let e of u) {
                    let t = e.x,
                        n = e.x + e.width,
                        o = e.x + e.width / 2,
                        r = e.y,
                        l = e.y + e.height,
                        a = e.y + e.height / 2;
                    for (let e of [t, o, n])
                        for (let t of [y, x, f])
                            if (.5 > Math.abs(t - e)) {
                                let t = "x:".concat(Math.round(e));
                                p.has(t) || (p.add(t), g.push({
                                    axis: "x",
                                    pos: e
                                }))
                            }
                    for (let e of [r, a, l])
                        for (let t of [b, w, v])
                            if (.5 > Math.abs(t - e)) {
                                let t = "y:".concat(Math.round(e));
                                p.has(t) || (p.add(t), g.push({
                                    axis: "y",
                                    pos: e
                                }))
                            }
                }
                return {
                    dx: h,
                    dy: m,
                    guides: g
                }
            }
            var e4 = new Set(["script", "style", "noscript", "link", "meta", "br", "hr"]);

            function e3(e) {
                let t = e;
                for (; t && t !== document.body && t !== document.documentElement && !t.closest("[data-feedback-toolbar]");) {
                    if (e4.has(t.tagName.toLowerCase())) {
                        t = t.parentElement;
                        continue
                    }
                    let e = t.getBoundingClientRect();
                    if (e.width >= 16 && e.height >= 16) return t;
                    t = t.parentElement
                }
                return null
            }

            function e8(e) {
                let {
                    rearrangeState: t,
                    onChange: n,
                    isDarkMode: o,
                    exiting: r,
                    className: a,
                    blankCanvas: i,
                    extraSnapRects: c,
                    onSelectionChange: d,
                    deselectSignal: _,
                    onDragMove: u,
                    onDragEnd: h,
                    clearing: g
                } = e, {
                    sections: p
                } = t, y = (0, l.useRef)(t);
                y.current = t;
                let [f, x] = (0, l.useState)(new Set);
                (0, l.useEffect)(() => {
                    g && x(new Set)
                }, [g]);
                let b = (0, l.useRef)(_);
                (0, l.useEffect)(() => {
                    _ !== b.current && (b.current = _, x(new Set))
                }, [_]);
                let [v, w] = (0, l.useState)(null), [k, j] = (0, l.useState)(!1), C = (0, l.useRef)(!1), S = (0, l.useCallback)(e => {
                    let t = p.find(t => t.id === e);
                    t && (C.current = !!t.note, w(e), j(!1))
                }, [p]), M = (0, l.useCallback)(() => {
                    v && (j(!0), m(() => {
                        w(null), j(!1)
                    }, 150))
                }, [v]), N = (0, l.useCallback)(e => {
                    v && (n({ ...t,
                        sections: p.map(t => t.id === v ? { ...t,
                            note: e.trim() || void 0
                        } : t)
                    }), M())
                }, [v, p, t, n, M]);
                (0, l.useEffect)(() => {
                    r && v && M()
                }, [r]);
                let [L, R] = (0, l.useState)(new Set), E = (0, l.useRef)(new Map), [I, B] = (0, l.useState)(null), [D, T] = (0, l.useState)(null), [z, P] = (0, l.useState)([]), [W, O] = (0, l.useState)(0), A = (0, l.useRef)(null), F = (0, l.useRef)(new Set), H = (0, l.useRef)(new Map), [Y, Q] = (0, l.useState)(new Map), [X, U] = (0, l.useState)(new Map), q = (0, l.useRef)(new Set), V = (0, l.useRef)(new Map), G = (0, l.useRef)(d);
                G.current = d;
                let K = (0, l.useRef)(u);
                K.current = u;
                let J = (0, l.useRef)(h);
                J.current = h, (0, l.useEffect)(() => {
                    i && x(new Set)
                }, [i]);
                let [Z, $] = (0, l.useState)(() => !t.sections.some(e => {
                    let t = e.originalRect,
                        n = e.currentRect;
                    return Math.abs(t.x - n.x) > 1 || Math.abs(t.y - n.y) > 1 || Math.abs(t.width - n.width) > 1 || Math.abs(t.height - n.height) > 1
                }));
                (0, l.useEffect)(() => {
                    if (!Z) {
                        let e = m(() => $(!0), 380);
                        return () => clearTimeout(e)
                    }
                }, []);
                let ee = (0, l.useRef)(new Set);
                (0, l.useEffect)(() => {
                    ee.current = new Set(p.map(e => e.selector))
                }, [p]), (0, l.useEffect)(() => {
                    let e = () => O(window.scrollY);
                    return e(), window.addEventListener("scroll", e, {
                        passive: !0
                    }), window.addEventListener("resize", e, {
                        passive: !0
                    }), () => {
                        window.removeEventListener("scroll", e), window.removeEventListener("resize", e)
                    }
                }, []), (0, l.useEffect)(() => {
                    let e = e => {
                        if (A.current) {
                            B(null);
                            return
                        }
                        let t = document.elementFromPoint(e.clientX, e.clientY);
                        if (!t || t.closest("[data-feedback-toolbar]") || t.closest("[data-design-placement]") || t.closest("[data-annotation-popup]")) {
                            B(null);
                            return
                        }
                        let n = e3(t);
                        if (!n) {
                            B(null);
                            return
                        }
                        for (let e of ee.current) try {
                            let t = document.querySelector(e);
                            if (t && (t === n || n.contains(t))) {
                                B(null);
                                return
                            }
                        } catch (e) {}
                        let o = n.getBoundingClientRect();
                        B({
                            x: o.x,
                            y: o.y,
                            w: o.width,
                            h: o.height
                        })
                    };
                    return document.addEventListener("mousemove", e, {
                        passive: !0
                    }), () => document.removeEventListener("mousemove", e)
                }, [p]), (0, l.useEffect)(() => {
                    let e = document.body.style.userSelect;
                    return document.body.style.webkitUserSelect = "none", document.body.style.userSelect = "none", () => {
                        document.body.style.webkitUserSelect = e, document.body.style.userSelect = e
                    }
                }, []), (0, l.useEffect)(() => {
                    let e = e => {
                        var o, r, l, a, s;
                        if (A.current || 0 !== e.button) return;
                        let i = null !== (o = e.composedPath()[0]) && void 0 !== o ? o : e.target;
                        if (!i || i.closest("[data-feedback-toolbar]") || i.closest("[data-design-placement]") || i.closest("[data-annotation-popup]")) return;
                        let d = e3(i),
                            _ = !1;
                        if (d)
                            for (let e of ee.current) try {
                                let t = document.querySelector(e);
                                if (t && (t === d || d.contains(t))) {
                                    _ = !0;
                                    break
                                }
                            } catch (e) {}
                        let u = !!(e.shiftKey || e.metaKey || e.ctrlKey);
                        if (d && !_) {
                            e.preventDefault(), e.stopPropagation();
                            let o = function(e) {
                                    let t = window.scrollY,
                                        n = e.getBoundingClientRect(),
                                        o = eJ(e),
                                        r = {
                                            x: n.x,
                                            y: o ? n.y : n.y + t,
                                            width: n.width,
                                            height: n.height
                                        },
                                        l = e.parentElement,
                                        a = 0;
                                    return l && (a = Array.from(l.children).indexOf(e)), {
                                        id: "rs-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 7)),
                                        label: e$(e),
                                        tagName: e.tagName.toLowerCase(),
                                        selector: eZ(e),
                                        role: e.getAttribute("role"),
                                        className: e0(e),
                                        textSnippet: e1(e),
                                        originalRect: r,
                                        currentRect: { ...r
                                        },
                                        originalIndex: a,
                                        isFixed: o
                                    }
                                }(d),
                                l = [...p, o],
                                a = [...t.originalOrder, o.id];
                            n({ ...t,
                                sections: l,
                                originalOrder: a
                            });
                            let s = new Set([o.id]);
                            x(s), null === (r = G.current) || void 0 === r || r.call(G, s, u), B(null);
                            let i = e.clientX,
                                _ = e.clientY,
                                h = {
                                    x: o.currentRect.x,
                                    y: o.currentRect.y
                                };
                            o.originalRect;
                            let m = !1,
                                g = 0,
                                y = 0;
                            A.current = "move";
                            let f = e => {
                                    var t;
                                    let n = e.clientX - i,
                                        r = e.clientY - _;
                                    if (!m && (Math.abs(n) > 2 || Math.abs(r) > 2) && (m = !0), !m) return;
                                    let a = e6({
                                        x: h.x + n,
                                        y: h.y + r,
                                        width: o.currentRect.width,
                                        height: o.currentRect.height
                                    }, l, new Set([o.id]), c);
                                    P(a.guides);
                                    let s = n + a.dx,
                                        d = r + a.dy;
                                    g = s, y = d;
                                    let u = em().querySelector('[data-rearrange-section="'.concat(o.id, '"]'));
                                    u && (u.style.transform = "translate(".concat(s, "px, ").concat(d, "px)")), Q(new Map([
                                        [o.id, {
                                            x: h.x + s,
                                            y: h.y + d,
                                            width: o.currentRect.width,
                                            height: o.currentRect.height
                                        }]
                                    ])), null === (t = K.current) || void 0 === t || t.call(K, s, d)
                                },
                                b = () => {
                                    var e;
                                    window.removeEventListener("mousemove", f), window.removeEventListener("mouseup", b), A.current = null, P([]), Q(new Map);
                                    let r = em().querySelector('[data-rearrange-section="'.concat(o.id, '"]'));
                                    r && (r.style.transform = ""), m && n({ ...t,
                                        sections: l.map(e => e.id === o.id ? { ...e,
                                            currentRect: { ...e.currentRect,
                                                x: Math.max(0, h.x + g),
                                                y: Math.max(0, h.y + y)
                                            }
                                        } : e),
                                        originalOrder: a
                                    }), null === (e = J.current) || void 0 === e || e.call(J, g, y, m)
                                };
                            window.addEventListener("mousemove", f), window.addEventListener("mouseup", b)
                        } else if (_ && d) {
                            for (let t of (e.preventDefault(), p)) try {
                                let e = document.querySelector(t.selector);
                                if (e && e === d) {
                                    let e = new Set([t.id]);
                                    x(e), null === (l = G.current) || void 0 === l || l.call(G, e, u);
                                    return
                                }
                            } catch (e) {}
                            u || (x(new Set), null === (a = G.current) || void 0 === a || a.call(G, new Set, !1))
                        } else u || (x(new Set), null === (s = G.current) || void 0 === s || s.call(G, new Set, !1))
                    };
                    return document.addEventListener("mousedown", e, !0), () => document.removeEventListener("mousedown", e, !0)
                }, [p, t, n]), (0, l.useEffect)(() => {
                    let e = e => {
                        let o = e.composedPath()[0] || e.target;
                        if ("INPUT" !== o.tagName && "TEXTAREA" !== o.tagName && !o.isContentEditable) {
                            if (("Backspace" === e.key || "Delete" === e.key) && f.size > 0) {
                                e.preventDefault();
                                let t = new Set(f);
                                R(e => {
                                    let n = new Set(e);
                                    for (let e of t) n.add(e);
                                    return n
                                }), x(new Set), m(() => {
                                    let e = y.current;
                                    n({ ...e,
                                        sections: e.sections.filter(e => !t.has(e.id)),
                                        originalOrder: e.originalOrder.filter(e => !t.has(e))
                                    }), R(e => {
                                        let n = new Set(e);
                                        for (let e of t) n.delete(e);
                                        return n
                                    })
                                }, 180);
                                return
                            }
                            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && f.size > 0) {
                                e.preventDefault();
                                let o = e.shiftKey ? 20 : 1,
                                    r = "ArrowLeft" === e.key ? -o : "ArrowRight" === e.key ? o : 0,
                                    l = "ArrowUp" === e.key ? -o : "ArrowDown" === e.key ? o : 0;
                                n({ ...t,
                                    sections: p.map(e => f.has(e.id) ? { ...e,
                                        currentRect: { ...e.currentRect,
                                            x: Math.max(0, e.currentRect.x + r),
                                            y: Math.max(0, e.currentRect.y + l)
                                        }
                                    } : e)
                                });
                                return
                            }
                            "Escape" === e.key && f.size > 0 && x(new Set)
                        }
                    };
                    return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e)
                }, [f, p, t, n]);
                let et = (0, l.useCallback)((e, o) => {
                        var r;
                        let l;
                        if (0 !== e.button) return;
                        let a = e.target;
                        if (a.closest(".".concat(eP.handle)) || a.closest(".".concat(eP.deleteButton))) return;
                        e.preventDefault(), e.stopPropagation(), e.shiftKey || e.metaKey || e.ctrlKey ? (l = new Set(f)).has(o) ? l.delete(o) : l.add(o) : l = new Set(f.has(o) ? f : [o]), x(l), (l.size !== f.size || [...l].some(e => !f.has(e))) && (null === (r = G.current) || void 0 === r || r.call(G, l, !!(e.shiftKey || e.metaKey || e.ctrlKey)));
                        let s = e.clientX,
                            i = e.clientY,
                            d = new Map;
                        for (let e of p) l.has(e.id) && d.set(e.id, {
                            x: e.currentRect.x,
                            y: e.currentRect.y
                        });
                        A.current = "move";
                        let _ = !1,
                            u = 0,
                            h = 0,
                            m = new Map;
                        for (let e of p)
                            if (l.has(e.id)) {
                                let t = em().querySelector('[data-rearrange-section="'.concat(e.id, '"]'));
                                m.set(e.id, {
                                    outlineEl: t,
                                    curW: e.currentRect.width,
                                    curH: e.currentRect.height
                                })
                            }
                        let g = e => {
                                var t;
                                let n = e.clientX - s,
                                    o = e.clientY - i;
                                if (0 === n && 0 === o) return;
                                _ = !0;
                                let r = 1 / 0,
                                    a = 1 / 0,
                                    g = -1 / 0,
                                    y = -1 / 0;
                                for (let [e, {
                                        curW: t,
                                        curH: l
                                    }] of m) {
                                    let s = d.get(e);
                                    if (!s) continue;
                                    let i = s.x + n,
                                        c = s.y + o;
                                    r = Math.min(r, i), a = Math.min(a, c), g = Math.max(g, i + t), y = Math.max(y, c + l)
                                }
                                let f = e6({
                                        x: r,
                                        y: a,
                                        width: g - r,
                                        height: y - a
                                    }, p, l, c),
                                    x = n + f.dx,
                                    b = o + f.dy;
                                for (let [, {
                                        outlineEl: e
                                    }] of (u = x, h = b, P(f.guides), m)) e && (e.style.transform = "translate(".concat(x, "px, ").concat(b, "px)"));
                                let v = new Map;
                                for (let [e, {
                                        curW: t,
                                        curH: n
                                    }] of m) {
                                    let o = d.get(e);
                                    if (o) {
                                        let r = {
                                            x: Math.max(0, o.x + x),
                                            y: Math.max(0, o.y + b),
                                            width: t,
                                            height: n
                                        };
                                        v.set(e, r)
                                    }
                                }
                                Q(v), null === (t = K.current) || void 0 === t || t.call(K, x, b)
                            },
                            y = e => {
                                var o, r;
                                for (let [, {
                                        outlineEl: e
                                    }] of (window.removeEventListener("mousemove", g), window.removeEventListener("mouseup", y), A.current = null, P([]), Q(new Map), m)) e && (e.style.transform = "");
                                if (_) {
                                    let o = e.clientX - s,
                                        l = e.clientY - i;
                                    if (5 > Math.abs(o) && 5 > Math.abs(l)) n({ ...t,
                                        sections: p.map(e => {
                                            let t = d.get(e.id);
                                            return t ? { ...e,
                                                currentRect: { ...e.currentRect,
                                                    x: t.x,
                                                    y: t.y
                                                }
                                            } : e
                                        })
                                    });
                                    else {
                                        n({ ...t,
                                            sections: p.map(e => {
                                                let t = d.get(e.id);
                                                return t ? { ...e,
                                                    currentRect: { ...e.currentRect,
                                                        x: Math.max(0, t.x + u),
                                                        y: Math.max(0, t.y + h)
                                                    }
                                                } : e
                                            })
                                        }), null === (r = J.current) || void 0 === r || r.call(J, u, h, !0);
                                        return
                                    }
                                }
                                null === (o = J.current) || void 0 === o || o.call(J, 0, 0, !1)
                            };
                        window.addEventListener("mousemove", g), window.addEventListener("mouseup", y)
                    }, [f, p, t, n]),
                    en = (0, l.useCallback)((e, o, r) => {
                        e.preventDefault(), e.stopPropagation();
                        let l = p.find(e => e.id === o);
                        if (!l) return;
                        x(new Set([o])), A.current = "resize";
                        let a = e.clientX,
                            s = e.clientY,
                            i = { ...l.currentRect
                            };
                        l.originalRect;
                        let c = i.width / i.height,
                            d = { ...i
                            },
                            _ = em().querySelector('[data-rearrange-section="'.concat(o, '"]')),
                            u = e => {
                                let t = e.clientX - a,
                                    n = e.clientY - s,
                                    l = i.x,
                                    u = i.y,
                                    h = i.width,
                                    m = i.height;
                                r.includes("e") && (h = Math.max(24, i.width + t)), r.includes("w") && (h = Math.max(24, i.width - t), l = i.x + i.width - h), r.includes("s") && (m = Math.max(24, i.height + n)), r.includes("n") && (m = Math.max(24, i.height - n), u = i.y + i.height - m), e.shiftKey && (2 === r.length ? (Math.abs(h - i.width) > Math.abs(m - i.height) ? m = h / c : h = m * c, r.includes("w") && (l = i.x + i.width - h), r.includes("n") && (u = i.y + i.height - m)) : ("e" === r || "w" === r ? m = h / c : h = m * c, "w" === r && (l = i.x + i.width - h), "n" === r && (u = i.y + i.height - m))), d = {
                                    x: l,
                                    y: u,
                                    width: h,
                                    height: m
                                }, _ && (_.style.left = "".concat(l, "px"), _.style.top = "".concat(u - W, "px"), _.style.width = "".concat(h, "px"), _.style.height = "".concat(m, "px")), T({
                                    x: e.clientX + 12,
                                    y: e.clientY + 12,
                                    text: "".concat(Math.round(h), " \xd7 ").concat(Math.round(m))
                                }), Q(new Map([
                                    [o, d]
                                ]))
                            },
                            h = () => {
                                window.removeEventListener("mousemove", u), window.removeEventListener("mouseup", h), T(null), A.current = null, Q(new Map), n({ ...t,
                                    sections: p.map(e => e.id === o ? { ...e,
                                        currentRect: d
                                    } : e)
                                })
                            };
                        window.addEventListener("mousemove", u), window.addEventListener("mouseup", h)
                    }, [p, t, n, W]),
                    eo = (0, l.useCallback)(e => {
                        R(t => {
                            let n = new Set(t);
                            return n.add(e), n
                        }), x(t => {
                            let n = new Set(t);
                            return n.delete(e), n
                        }), m(() => {
                            let t = y.current;
                            n({ ...t,
                                sections: t.sections.filter(t => t.id !== e),
                                originalOrder: t.originalOrder.filter(t => t !== e)
                            }), R(t => {
                                let n = new Set(t);
                                return n.delete(e), n
                            })
                        }, 180)
                    }, [n]),
                    er = e => {
                        let t = e.originalRect,
                            n = e.currentRect;
                        return Math.abs(t.x - n.x) > 1 || Math.abs(t.y - n.y) > 1 || Math.abs(t.width - n.width) > 1 || Math.abs(t.height - n.height) > 1
                    },
                    el = e => {
                        let t = e.originalRect,
                            n = e.currentRect;
                        return Math.abs(t.x - n.x) > 1 || Math.abs(t.y - n.y) > 1
                    },
                    ea = e => {
                        let t = e.originalRect,
                            n = e.currentRect;
                        return Math.abs(t.width - n.width) > 1 || Math.abs(t.height - n.height) > 1
                    };
                for (let e of p) !H.current.has(e.id) && (el(e) ? H.current.set(e.id, "move") : ea(e) && H.current.set(e.id, "resize"));
                for (let e of H.current.keys()) p.some(t => t.id === e) || H.current.delete(e);
                let es = p.filter(e => {
                        try {
                            if (L.has(e.id) || f.has(e.id)) return !0;
                            let t = document.querySelector(e.selector);
                            if (!t) return !1;
                            let n = t.getBoundingClientRect(),
                                o = e.originalRect;
                            return Math.abs(n.width - o.width) + Math.abs(n.height - o.height) < 200
                        } catch (e) {
                            return !1
                        }
                    }),
                    ec = es.filter(e => er(e)),
                    ed = es.filter(e => !er(e)),
                    e_ = new Set(ec.map(e => e.id));
                for (let e of F.current) e_.has(e) || F.current.delete(e);
                let eu = [...e_].sort().join(",");
                for (let e of ec) V.current.set(e.id, {
                    currentRect: e.currentRect,
                    originalRect: e.originalRect,
                    isFixed: e.isFixed
                });
                (0, l.useEffect)(() => {
                    let e = q.current;
                    q.current = e_;
                    let t = new Map;
                    for (let n of e)
                        if (!e_.has(n)) {
                            if (!p.some(e => e.id === n)) continue;
                            let e = V.current.get(n);
                            e && (t.set(n, {
                                orig: e.originalRect,
                                target: e.currentRect,
                                isFixed: e.isFixed
                            }), V.current.delete(n))
                        }
                    if (t.size > 0) {
                        U(e => {
                            let n = new Map(e);
                            for (let [e, o] of t) n.set(e, o);
                            return n
                        });
                        let e = m(() => {
                            U(e => {
                                let n = new Map(e);
                                for (let e of t.keys()) n.delete(e);
                                return n
                            })
                        }, 250);
                        return () => clearTimeout(e)
                    }
                }, [eu, p]);
                let eh = (0, l.useRef)(null),
                    em = () => {
                        var e, t;
                        return null !== (t = null === (e = eh.current) || void 0 === e ? void 0 : e.getRootNode()) && void 0 !== t ? t : document
                    };
                return (0, s.jsxs)(s.Fragment, {
                    children: [(0, s.jsxs)("div", {
                        ref: eh,
                        className: "".concat(eP.rearrangeOverlay, " ").concat(o ? "" : eP.light, " ").concat(r ? eP.overlayExiting : "").concat(a ? " ".concat(a) : ""),
                        "data-feedback-toolbar": !0,
                        children: [I && (0, s.jsx)("div", {
                            className: eP.hoverHighlight,
                            style: {
                                left: I.x,
                                top: I.y,
                                width: I.w,
                                height: I.h
                            }
                        }), ed.map(e => {
                            let t = e.currentRect,
                                n = e.isFixed ? t.y : t.y - W,
                                o = f.has(e.id);
                            return (0, s.jsxs)("div", {
                                "data-rearrange-section": e.id,
                                className: "".concat(eP.sectionOutline, " ").concat(o ? eP.selected : "", " ").concat(g || r || L.has(e.id) ? eP.exiting : ""),
                                style: {
                                    left: t.x,
                                    top: n,
                                    width: t.width,
                                    height: t.height,
                                    borderColor: e5.border,
                                    backgroundColor: e5.bg,
                                    ...Z ? {} : {
                                        opacity: 0,
                                        animation: "none",
                                        transition: "none"
                                    }
                                },
                                onMouseDown: t => et(t, e.id),
                                onDoubleClick: () => S(e.id),
                                children: [(0, s.jsx)("span", {
                                    className: eP.sectionLabel,
                                    style: {
                                        backgroundColor: e5.pill
                                    },
                                    children: e.label
                                }), (0, s.jsx)("span", {
                                    className: "".concat(eP.sectionAnnotation, " ").concat(e.note ? eP.annotationVisible : ""),
                                    children: (e.note && E.current.set(e.id, e.note), e.note || E.current.get(e.id) || "")
                                }), (0, s.jsxs)("span", {
                                    className: eP.sectionDimensions,
                                    children: [Math.round(t.width), " \xd7 ", Math.round(t.height)]
                                }), (0, s.jsx)("div", {
                                    className: eP.deleteButton,
                                    onMouseDown: e => e.stopPropagation(),
                                    onClick: () => eo(e.id),
                                    children: "✕"
                                }), e2.map(t => (0, s.jsx)("div", {
                                    className: "".concat(eP.handle, " ").concat(eP["handle".concat(t.charAt(0).toUpperCase()).concat(t.slice(1))]),
                                    onMouseDown: n => en(n, e.id, t)
                                }, t))]
                            }, e.id)
                        }), ec.map(e => {
                            let t = e.currentRect,
                                n = e.isFixed ? t.y : t.y - W,
                                o = f.has(e.id),
                                l = el(e),
                                a = ea(e);
                            if (i && !o) return null;
                            let c = !F.current.has(e.id);
                            return c && F.current.add(e.id), (0, s.jsxs)("div", {
                                "data-rearrange-section": e.id,
                                className: "".concat(eP.ghostOutline, " ").concat(o ? eP.selected : "", " ").concat(g || r || L.has(e.id) ? eP.exiting : ""),
                                style: {
                                    left: t.x,
                                    top: n,
                                    width: t.width,
                                    height: t.height,
                                    ...Z ? {} : {
                                        opacity: 0,
                                        animation: "none",
                                        transition: "none"
                                    },
                                    ...c ? {} : {
                                        animation: "none"
                                    }
                                },
                                onMouseDown: t => et(t, e.id),
                                onDoubleClick: () => S(e.id),
                                children: [(0, s.jsx)("span", {
                                    className: eP.sectionLabel,
                                    style: {
                                        backgroundColor: e5.pill
                                    },
                                    children: e.label
                                }), (0, s.jsx)("span", {
                                    className: "".concat(eP.sectionAnnotation, " ").concat(e.note ? eP.annotationVisible : ""),
                                    children: (e.note && E.current.set(e.id, e.note), e.note || E.current.get(e.id) || "")
                                }), (0, s.jsxs)("span", {
                                    className: eP.sectionDimensions,
                                    children: [Math.round(t.width), " \xd7 ", Math.round(t.height)]
                                }), (0, s.jsx)("div", {
                                    className: eP.deleteButton,
                                    onMouseDown: e => e.stopPropagation(),
                                    onClick: () => eo(e.id),
                                    children: "✕"
                                }), e2.map(t => (0, s.jsx)("div", {
                                    className: "".concat(eP.handle, " ").concat(eP["handle".concat(t.charAt(0).toUpperCase()).concat(t.slice(1))]),
                                    onMouseDown: n => en(n, e.id, t)
                                }, t)), (0, s.jsx)("span", {
                                    className: eP.ghostBadge,
                                    children: (() => {
                                        let t = H.current.get(e.id);
                                        if (l && a) {
                                            let [e, n] = "resize" === t ? ["Resize", "Move"] : ["Move", "Resize"];
                                            return (0, s.jsxs)(s.Fragment, {
                                                children: ["Suggested ", e, " ", (0, s.jsxs)("span", {
                                                    className: eP.ghostBadgeExtra,
                                                    children: ["& ", n]
                                                })]
                                            })
                                        }
                                        return "Suggested ".concat(a ? "Resize" : "Move")
                                    })()
                                })]
                            }, e.id)
                        })]
                    }), !i && (() => {
                        let e = [];
                        for (let t of ec) {
                            let n = Y.get(t.id);
                            e.push({
                                id: t.id,
                                orig: t.originalRect,
                                target: n || t.currentRect,
                                isFixed: t.isFixed,
                                isSelected: f.has(t.id),
                                isExiting: L.has(t.id)
                            })
                        }
                        for (let [t, n] of Y)
                            if (!e.some(e => e.id === t)) {
                                let o = p.find(e => e.id === t);
                                o && e.push({
                                    id: t,
                                    orig: o.originalRect,
                                    target: n,
                                    isFixed: o.isFixed,
                                    isSelected: f.has(t)
                                })
                            }
                        for (let [t, n] of X) e.some(e => e.id === t) || e.push({
                            id: t,
                            orig: n.orig,
                            target: n.target,
                            isFixed: n.isFixed,
                            isSelected: !1,
                            isExiting: !0
                        });
                        return 0 === e.length ? null : (0, s.jsxs)("svg", {
                            className: "".concat(eP.connectorSvg, " ").concat(g || r ? eP.connectorExiting : ""),
                            children: [e.map(e => {
                                let {
                                    id: t,
                                    orig: n,
                                    target: o,
                                    isFixed: r,
                                    isSelected: l,
                                    isExiting: a
                                } = e, i = n.x + n.width / 2, c = (r ? n.y : n.y - W) + n.height / 2, d = o.x + o.width / 2, _ = (r ? o.y : o.y - W) + o.height / 2, u = d - i, h = _ - c, m = Math.sqrt(u * u + h * h);
                                if (m < 2) return null;
                                let g = Math.min(1, m / 40),
                                    p = Math.min(.3 * m, 60),
                                    y = (i + d) / 2 + (m > 0 ? -h / m : 0) * p,
                                    f = (c + _) / 2 + (m > 0 ? u / m : 0) * p,
                                    x = Y.has(t),
                                    b = x || l ? 1 : .5;
                                return (0, s.jsxs)("g", {
                                    className: a ? eP.connectorExiting : "",
                                    children: [(0, s.jsx)("path", {
                                        className: eP.connectorLine,
                                        d: "M ".concat(i, " ").concat(c, " Q ").concat(y, " ").concat(f, " ").concat(d, " ").concat(_),
                                        fill: "none",
                                        stroke: "rgba(59, 130, 246, 0.45)",
                                        strokeWidth: "1.5",
                                        opacity: (x || l ? 1 : .4) * g
                                    }), (0, s.jsx)("circle", {
                                        className: eP.connectorDot,
                                        cx: i,
                                        cy: c,
                                        r: 4 * g,
                                        fill: "rgba(59, 130, 246, 0.8)",
                                        stroke: "#fff",
                                        strokeWidth: "1.5",
                                        opacity: b * g,
                                        filter: "url(#connDotShadow)"
                                    }), (0, s.jsx)("circle", {
                                        className: eP.connectorDot,
                                        cx: d,
                                        cy: _,
                                        r: 4 * g,
                                        fill: "rgba(59, 130, 246, 0.8)",
                                        stroke: "#fff",
                                        strokeWidth: "1.5",
                                        opacity: b * g,
                                        filter: "url(#connDotShadow)"
                                    })]
                                }, "conn-".concat(t))
                            }), (0, s.jsx)("defs", {
                                children: (0, s.jsx)("filter", {
                                    id: "connDotShadow",
                                    x: "-50%",
                                    y: "-50%",
                                    width: "200%",
                                    height: "200%",
                                    children: (0, s.jsx)("feDropShadow", {
                                        dx: "0",
                                        dy: "0.5",
                                        stdDeviation: "1",
                                        floodOpacity: "0.15"
                                    })
                                })
                            })]
                        })
                    })(), v && (() => {
                        var e;
                        let t;
                        let n = p.find(e => e.id === v);
                        if (!n) return null;
                        let r = n.currentRect,
                            l = n.isFixed ? r.y : r.y - W,
                            a = r.x + r.width / 2,
                            i = l - 8,
                            c = l + r.height + 8,
                            d = c < window.innerHeight - 100,
                            _ = Math.max(160, Math.min(window.innerWidth - 160, a));
                        return t = i > 200 ? {
                            left: _,
                            bottom: window.innerHeight - i
                        } : d ? {
                            left: _,
                            top: c
                        } : {
                            left: _,
                            top: Math.max(80, window.innerHeight / 2 - 80)
                        }, (0, s.jsx)(ei, {
                            element: n.label,
                            placeholder: "Add a note about this section",
                            initialValue: null !== (e = n.note) && void 0 !== e ? e : "",
                            submitLabel: C.current ? "Save" : "Set",
                            onSubmit: N,
                            onCancel: M,
                            onDelete: C.current ? () => {
                                N("")
                            } : void 0,
                            isExiting: k,
                            lightMode: !o,
                            style: t
                        })
                    })(), D && (0, s.jsx)("div", {
                        className: eP.sizeIndicator,
                        style: {
                            left: D.x,
                            top: D.y
                        },
                        "data-feedback-toolbar": !0,
                        children: D.text
                    }), z.map((e, t) => (0, s.jsx)("div", {
                        className: eP.guideLine,
                        style: "x" === e.axis ? {
                            position: "fixed",
                            left: e.pos,
                            top: 0,
                            width: 1,
                            height: "100vh"
                        } : {
                            position: "fixed",
                            left: 0,
                            top: e.pos - W,
                            width: "100vw",
                            height: 1
                        }
                    }, "".concat(e.axis, "-").concat(e.pos, "-").concat(t)))]
                })
            }
            var e7 = new Set(["script", "style", "noscript", "link", "meta", "br", "hr"]);

            function e9(e, t) {
                let n = t ? function(e) {
                        let t = window.scrollY;
                        return e.map(e => {
                            let {
                                label: n,
                                selector: o,
                                rect: r
                            } = e, l = r.y - t;
                            return {
                                label: n,
                                selector: o,
                                top: l,
                                bottom: l + r.height,
                                left: r.x,
                                right: r.x + r.width,
                                area: r.width * r.height
                            }
                        })
                    }(t) : function() {
                        let e = document.querySelector("main") || document.body,
                            t = [],
                            n = Array.from(e.children);
                        for (let o of e !== document.body && n.length < 3 ? Array.from(document.body.children) : n) {
                            if (!(o instanceof HTMLElement) || e7.has(o.tagName.toLowerCase()) || o.hasAttribute("data-feedback-toolbar")) continue;
                            let e = window.getComputedStyle(o);
                            if ("none" === e.display || "hidden" === e.visibility) continue;
                            let n = o.getBoundingClientRect();
                            if (!(n.height < 10) && !(n.width < 10))
                                for (let e of (t.push({
                                        label: e$(o),
                                        selector: eZ(o),
                                        top: n.top,
                                        bottom: n.bottom,
                                        left: n.left,
                                        right: n.right,
                                        area: n.width * n.height
                                    }), Array.from(o.children))) {
                                    if (!(e instanceof HTMLElement) || e7.has(e.tagName.toLowerCase()) || e.hasAttribute("data-feedback-toolbar")) continue;
                                    let n = window.getComputedStyle(e);
                                    if ("none" === n.display || "hidden" === n.visibility) continue;
                                    let o = e.getBoundingClientRect();
                                    o.height < 10 || o.width < 10 || t.push({
                                        label: e$(e),
                                        selector: eZ(e),
                                        top: o.top,
                                        bottom: o.bottom,
                                        left: o.left,
                                        right: o.right,
                                        area: o.width * o.height
                                    })
                                }
                        }
                        return t
                    }(),
                    o = function(e) {
                        let t = window.scrollY,
                            n = e.y - t,
                            o = e.x;
                        return {
                            top: n,
                            bottom: n + e.height,
                            left: o,
                            right: o + e.width,
                            area: e.width * e.height
                        }
                    }(e),
                    r = null,
                    l = null,
                    a = null,
                    s = null,
                    i = null;
                for (let t of n) {
                    if (2 > Math.abs(t.left - o.left) && 2 > Math.abs(t.top - o.top) && 2 > Math.abs(t.right - t.left - e.width) && 2 > Math.abs(t.bottom - t.top - e.height)) continue;
                    t.left <= o.left + 2 && t.right >= o.right - 2 && t.top <= o.top + 2 && t.bottom >= o.bottom - 2 && t.area > 1.5 * o.area && (!i || t.area < i._area) && (i = {
                        label: t.label,
                        selector: t.selector,
                        _area: t.area
                    });
                    let n = o.right > t.left + 5 && o.left < t.right - 5,
                        c = o.bottom > t.top + 5 && o.top < t.bottom - 5;
                    if (n && t.bottom <= o.top + 5) {
                        let e = Math.round(o.top - t.bottom);
                        (!r || e < r._dist) && (r = {
                            label: t.label,
                            selector: t.selector,
                            gap: Math.max(0, e),
                            _dist: e
                        })
                    }
                    if (n && t.top >= o.bottom - 5) {
                        let e = Math.round(t.top - o.bottom);
                        (!l || e < l._dist) && (l = {
                            label: t.label,
                            selector: t.selector,
                            gap: Math.max(0, e),
                            _dist: e
                        })
                    }
                    if (c && t.right <= o.left + 5) {
                        let e = Math.round(o.left - t.right);
                        (!a || e < a._dist) && (a = {
                            label: t.label,
                            selector: t.selector,
                            gap: Math.max(0, e),
                            _dist: e
                        })
                    }
                    if (c && t.left >= o.right - 5) {
                        let e = Math.round(t.left - o.right);
                        (!s || e < s._dist) && (s = {
                            label: t.label,
                            selector: t.selector,
                            gap: Math.max(0, e),
                            _dist: e
                        })
                    }
                }
                let c = window.innerWidth,
                    d = window.innerHeight,
                    _ = function(e, t) {
                        if (e.width / t > .85) return "full-width";
                        let n = e.x + e.width / 2 - t / 2;
                        return Math.abs(n) < .08 * t ? "center" : n < 0 ? "left" : "right"
                    }(e, c),
                    u = e => e ? {
                        label: e.label,
                        selector: e.selector,
                        gap: e.gap
                    } : null,
                    h = function(e, t, n, o, r, l) {
                        let a = {},
                            s = !1,
                            i = [];
                        if (e.left < -2 && i.push("left"), e.right > n + 2 && i.push("right"), e.top < -2 && i.push("top"), e.bottom > o + 2 && i.push("bottom"), i.length > 0 && (a.viewport = i, s = !0), r) {
                            let t = l.find(e => e.label === r.label && e.selector === r.selector && 10 > Math.abs(e.area - r._area));
                            if (t) {
                                let n = [];
                                e.left < t.left - 2 && n.push("left"), e.right > t.right + 2 && n.push("right"), e.top < t.top - 2 && n.push("top"), e.bottom > t.bottom + 2 && n.push("bottom"), n.length > 0 && (a.container = {
                                    label: r.label,
                                    edges: n
                                }, s = !0)
                            }
                        }
                        return s ? a : null
                    }(o, 0, c, d, i ? {
                        label: i.label,
                        selector: i.selector,
                        _area: i._area
                    } : null, n);
                return {
                    above: u(r),
                    below: u(l),
                    left: u(a),
                    right: u(s),
                    alignment: _,
                    containedIn: i ? {
                        label: i.label,
                        selector: i.selector
                    } : null,
                    outOfBounds: h
                }
            }

            function te(e) {
                switch (e) {
                    case "full-width":
                        return "full-width";
                    case "center":
                        return "centered";
                    case "left":
                        return "left-aligned";
                    case "right":
                        return "right-aligned"
                }
            }

            function tt(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = [];
                e.above && n.push("Below `".concat(e.above.label, "`").concat(e.above.gap > 0 ? " (".concat(e.above.gap, "px gap)") : "")), e.below && n.push("Above `".concat(e.below.label, "`").concat(e.below.gap > 0 ? " (".concat(e.below.gap, "px gap)") : "")), t.includeLeftRight && (e.left && n.push("Right of `".concat(e.left.label, "`").concat(e.left.gap > 0 ? " (".concat(e.left.gap, "px gap)") : "")), e.right && n.push("Left of `".concat(e.right.label, "`").concat(e.right.gap > 0 ? " (".concat(e.right.gap, "px gap)") : "")));
                let o = te(e.alignment);
                return e.containedIn ? n.push("".concat(o.charAt(0).toUpperCase() + o.slice(1), " in `").concat(e.containedIn.label, "`")) : n.push("".concat(o.charAt(0).toUpperCase() + o.slice(1), " in page")), t.includePixelRef && t.pixelRef && n.push("Pixel ref: `".concat(t.pixelRef, "`")), e.outOfBounds && (e.outOfBounds.viewport && n.push("**Outside viewport** (".concat(e.outOfBounds.viewport.join(", "), " edge").concat(e.outOfBounds.viewport.length > 1 ? "s" : "", ")")), e.outOfBounds.container && n.push("**Outside `".concat(e.outOfBounds.container.label, "`** (").concat(e.outOfBounds.container.edges.join(", "), " edge").concat(e.outOfBounds.container.edges.length > 1 ? "s" : "", ")"))), n
            }

            function tn(e) {
                if (e.length < 2) return [];
                let t = [],
                    n = new Set;
                for (let o = 0; o < e.length; o++) {
                    if (n.has(o)) continue;
                    let r = [o];
                    for (let t = o + 1; t < e.length; t++) !n.has(t) && 15 > Math.abs(e[o].rect.y - e[t].rect.y) && r.push(t);
                    if (r.length >= 2) {
                        let o = r.map(t => e[t]);
                        o.sort((e, t) => e.rect.x - t.rect.x);
                        let l = [];
                        for (let e = 0; e < o.length - 1; e++) l.push(Math.round(o[e + 1].rect.x - (o[e].rect.x + o[e].rect.width)));
                        let a = Math.round(o.reduce((e, t) => e + t.rect.y, 0) / o.length);
                        t.push({
                            labels: o.map(e => e.label),
                            type: "row",
                            sharedEdge: a,
                            gaps: l,
                            avgGap: l.length ? Math.round(l.reduce((e, t) => e + t, 0) / l.length) : 0
                        }), r.forEach(e => n.add(e))
                    }
                }
                for (let o = 0; o < e.length; o++) {
                    if (n.has(o)) continue;
                    let r = [o];
                    for (let t = o + 1; t < e.length; t++) !n.has(t) && 15 > Math.abs(e[o].rect.x - e[t].rect.x) && r.push(t);
                    if (r.length >= 2) {
                        let o = r.map(t => e[t]);
                        o.sort((e, t) => e.rect.y - t.rect.y);
                        let l = [];
                        for (let e = 0; e < o.length - 1; e++) l.push(Math.round(o[e + 1].rect.y - (o[e].rect.y + o[e].rect.height)));
                        let a = Math.round(o.reduce((e, t) => e + t.rect.x, 0) / o.length);
                        t.push({
                            labels: o.map(e => e.label),
                            type: "column",
                            sharedEdge: a,
                            gaps: l,
                            avgGap: l.length ? Math.round(l.reduce((e, t) => e + t, 0) / l.length) : 0
                        }), r.forEach(e => n.add(e))
                    }
                }
                return t
            }

            function to(e) {
                if ("undefined" == typeof document) return {
                    viewport: e,
                    contentArea: null
                };
                let t = [],
                    n = new Set,
                    o = e => {
                        !(n.has(e) || !(e instanceof HTMLElement) || e.hasAttribute("data-feedback-toolbar")) && (e7.has(e.tagName.toLowerCase()) || (n.add(e), t.push(e)))
                    },
                    r = document.querySelector("main");
                r && o(r);
                let l = document.querySelector("[role='main']");
                for (let e of (l && o(l), Array.from(document.body.children)))
                    if (o(e), e.children) {
                        for (let t of Array.from(e.children))
                            if (o(t), t.children)
                                for (let e of Array.from(t.children)) o(e)
                    }
                let a = null;
                for (let n of t) {
                    let t = n.getBoundingClientRect();
                    if (t.height < 50) continue;
                    let o = getComputedStyle(n);
                    if (o.maxWidth && "none" !== o.maxWidth && "0px" !== o.maxWidth) {
                        (!a || t.width < a.rect.width) && (a = {
                            el: n,
                            rect: t
                        });
                        continue
                    }!a && t.width < e.width - 20 && t.width > 100 && (a = {
                        el: n,
                        rect: t
                    })
                }
                if (a) {
                    let {
                        el: t,
                        rect: n
                    } = a;
                    return {
                        viewport: e,
                        contentArea: {
                            width: Math.round(n.width),
                            left: Math.round(n.left),
                            right: Math.round(n.right),
                            centerX: Math.round(n.left + n.width / 2),
                            selector: eZ(t)
                        }
                    }
                }
                return {
                    viewport: e,
                    contentArea: null
                }
            }

            function tr(e, t) {
                let n = t.contentArea,
                    o = n ? n.width : t.viewport.width,
                    r = n ? n.left : 0,
                    l = n ? n.centerX : Math.round(t.viewport.width / 2),
                    a = Math.round(e.x - r),
                    s = Math.round(r + o - (e.x + e.width)),
                    i = (e.width / o * 100).toFixed(1),
                    c = e.x + e.width / 2,
                    d = e.width / o > .95,
                    _ = [];
                return d ? _.push("`width: 100%` of container") : _.push("left `".concat(a, "px` in container, right `").concat(s, "px`, width `").concat(i, "%` (`").concat(Math.round(e.width), "px`)")), 20 > Math.abs(c - l) && !d && _.push("centered — `margin-inline: auto`"), _.join(" — ")
            }

            function tl(e) {
                let {
                    viewport: t,
                    contentArea: n
                } = e, o = "### Reference Frame\n";
                return o += "- Viewport: `".concat(t.width, "\xd7").concat(t.height, "px`\n"), n ? o += "- Content area: `".concat(n.width, "px` wide, left edge at `x=").concat(n.left, "`, right at `x=").concat(n.right, "` (`").concat(n.selector, "`)\n") + "- Pixel → CSS translation:\n" + "  - **Horizontal position in container**: `element.x - ".concat(n.left, "` → use as `margin-left` or `left`\n") + "  - **Width as % of container**: `element.width / ".concat(n.width, " \xd7 100` → use as `width: X%`\n") + "  - **Vertical gap between elements**: `nextElement.y - (prevElement.y + prevElement.height)` → use as `margin-top` or `gap`\n" + "  - **Centered**: if `|element.centerX - ".concat(n.centerX, "| < 20px` → use `margin-inline: auto`\n") : o += "- No distinct content container — elements positioned relative to full viewport\n- Pixel → CSS translation:\n" + "  - **Width as % of viewport**: `element.width / ".concat(t.width, " \xd7 100` → use as `width: X%`\n") + "  - **Centered**: if `|(element.x + element.width/2) - ".concat(Math.round(t.width / 2), "| < 20px` → use `margin-inline: auto`\n"), o += "\n"
            }

            function ta(e, t, n) {
                let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "standard";
                if (0 === e.length) return "";
                let r = [...e].sort((e, t) => 20 > Math.abs(e.y - t.y) ? e.x - t.x : e.y - t.y),
                    l = "";
                if ((null == n ? void 0 : n.blankCanvas) ? (l += "## Wireframe: New Page\n\n", n.wireframePurpose && (l += "> **Purpose:** ".concat(n.wireframePurpose, "\n>\n")), l += "> ".concat(e.length, " component").concat(1 !== e.length ? "s" : "", " placed — this is a standalone wireframe, not related to the current page.\n>\n> This wireframe is a rough sketch for exploring ideas.\n\n")) : l += "## Design Layout\n\n> ".concat(e.length, " component").concat(1 !== e.length ? "s" : "", " placed\n\n"), "compact" === o) return l += "### Components\n", r.forEach((e, t) => {
                    var n;
                    let o = (null === (n = eE[e.type]) || void 0 === n ? void 0 : n.label) || e.type;
                    l += "".concat(t + 1, ". **").concat(o, "** — `").concat(Math.round(e.width), "\xd7").concat(Math.round(e.height), "px` at `(").concat(Math.round(e.x), ", ").concat(Math.round(e.y), ")`\n"), e.text && (l += '   - Note: "'.concat(e.text, '"\n'))
                }), l;
                let a = to(t);
                l += tl(a) + "### Components\n", r.forEach((e, t) => {
                    var n;
                    let r = (null === (n = eE[e.type]) || void 0 === n ? void 0 : n.label) || e.type,
                        s = {
                            x: e.x,
                            y: e.y,
                            width: e.width,
                            height: e.height
                        };
                    for (let n of (l += "".concat(t + 1, ". **").concat(r, "** — `").concat(Math.round(e.width), "\xd7").concat(Math.round(e.height), "px` at `(").concat(Math.round(e.x), ", ").concat(Math.round(e.y), ")`\n"), e.text && (l += '   - Note: "'.concat(e.text, '"\n')), tt(e9(s), {
                            includeLeftRight: "detailed" === o || "forensic" === o
                        }))) l += "   - ".concat(n, "\n");
                    let i = tr(s, a);
                    i && (l += "   - CSS: ".concat(i, "\n"))
                }), l += "\n### Layout Analysis\n";
                let s = [];
                for (let e of r) {
                    let t = s.find(t => 30 > Math.abs(t.y - e.y));
                    t ? t.items.push(e) : s.push({
                        y: e.y,
                        items: [e]
                    })
                }
                if (s.sort((e, t) => e.y - t.y), s.forEach((e, n) => {
                        e.items.sort((e, t) => e.x - t.x);
                        let o = e.items.map(e => {
                            var t;
                            return (null === (t = eE[e.type]) || void 0 === t ? void 0 : t.label) || e.type
                        });
                        if (1 === e.items.length) {
                            let r = e.items[0].width > .8 * t.width;
                            l += "- Row ".concat(n + 1, " (y≈").concat(Math.round(e.y), "): ").concat(o[0]).concat(r ? " — full width" : "", "\n")
                        } else l += "- Row ".concat(n + 1, " (y≈").concat(Math.round(e.y), "): ").concat(o.join(" | "), " — ").concat(e.items.length, " items side by side\n")
                    }), "detailed" === o || "forensic" === o) {
                    var i, c, d, _;
                    l += "\n### Spacing & Gaps\n";
                    for (let e = 0; e < r.length - 1; e++) {
                        let t = r[e],
                            n = r[e + 1],
                            o = (null === (i = eE[t.type]) || void 0 === i ? void 0 : i.label) || t.type,
                            a = (null === (c = eE[n.type]) || void 0 === c ? void 0 : c.label) || n.type,
                            s = Math.round(n.y - (t.y + t.height)),
                            d = Math.round(n.x - (t.x + t.width));
                        30 > Math.abs(t.y - n.y) ? l += "- ".concat(o, " → ").concat(a, ": `").concat(d, "px` horizontal gap\n") : l += "- ".concat(o, " → ").concat(a, ": `").concat(s, "px` vertical gap\n")
                    }
                    if ("forensic" === o && r.length > 2) {
                        l += "\n### All Pairwise Gaps\n";
                        for (let e = 0; e < r.length; e++)
                            for (let t = e + 1; t < r.length; t++) {
                                let n = r[e],
                                    o = r[t],
                                    a = (null === (d = eE[n.type]) || void 0 === d ? void 0 : d.label) || n.type,
                                    s = (null === (_ = eE[o.type]) || void 0 === _ ? void 0 : _.label) || o.type,
                                    i = Math.round(o.y - (n.y + n.height)),
                                    c = Math.round(o.x - (n.x + n.width));
                                l += "- ".concat(a, " ↔ ").concat(s, ": h=`").concat(c, "px` v=`").concat(i, "px`\n")
                            }
                    }
                    "forensic" === o && (l += "\n### Z-Order (placement order)\n", e.forEach((e, t) => {
                        var n;
                        let o = (null === (n = eE[e.type]) || void 0 === n ? void 0 : n.label) || e.type;
                        l += "".concat(t, ". ").concat(o, " at `(").concat(Math.round(e.x), ", ").concat(Math.round(e.y), ")`\n")
                    }))
                }
                l += "\n### Suggested Implementation\n";
                let u = r.some(e => "navigation" === e.type),
                    h = r.some(e => "hero" === e.type),
                    m = r.some(e => "sidebar" === e.type),
                    g = r.some(e => "footer" === e.type),
                    p = r.filter(e => "card" === e.type),
                    y = r.filter(e => "form" === e.type),
                    f = r.filter(e => "table" === e.type),
                    x = r.filter(e => "modal" === e.type);
                if (u && (l += "- Top navigation bar with logo + nav links + CTA\n"), h && (l += "- Hero section with heading, subtext, and call-to-action\n"), m && (l += "- Sidebar layout — use CSS Grid with sidebar + main content area\n"), p.length > 1 ? l += "- ".concat(p.length, "-column card grid — use CSS Grid or Flexbox\n") : 1 === p.length && (l += "- Card component with image + content area\n"), y.length > 0 && (l += "- ".concat(y.length, " form").concat(y.length > 1 ? "s" : "", " — add proper labels, validation, and submit handling\n")), f.length > 0 && (l += "- Data table — consider sortable columns and pagination\n"), x.length > 0 && (l += "- Modal dialog — add overlay backdrop and focus trapping\n"), g && (l += "- Multi-column footer with links\n"), "detailed" === o || "forensic" === o) {
                    if (l += "\n### CSS Suggestions\n", m) {
                        let e = r.find(e => "sidebar" === e.type);
                        l += "- `display: grid; grid-template-columns: ".concat(Math.round(e.width), "px 1fr;`\n")
                    }
                    if (p.length > 1) {
                        let e = Math.round(p[0].width);
                        l += "- `display: grid; grid-template-columns: repeat(".concat(p.length, ", ").concat(e, "px); gap: 16px;`\n")
                    }
                    u && (l += "- Navigation: `position: sticky; top: 0; z-index: 50;`\n")
                }
                return l
            }

            function ts(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "standard",
                    n = arguments.length > 2 ? arguments[2] : void 0,
                    {
                        sections: o
                    } = e,
                    r = [];
                for (let e of o) {
                    let n = e.originalRect,
                        o = e.currentRect,
                        l = Math.abs(n.x - o.x) > 1 || Math.abs(n.y - o.y) > 1,
                        a = Math.abs(n.width - o.width) > 1 || Math.abs(n.height - o.height) > 1,
                        s = !!e.note;
                    if (!l && !a && !s) {
                        "forensic" === t && r.push({
                            section: e,
                            posMoved: !1,
                            sizeChanged: !1
                        });
                        continue
                    }
                    r.push({
                        section: e,
                        posMoved: l,
                        sizeChanged: a
                    })
                }
                if (0 === r.length || "forensic" !== t && r.every(e => !e.posMoved && !e.sizeChanged && !e.section.note)) return "";
                let l = "## Suggested Layout Changes\n\n",
                    a = to({
                        width: n ? n.width : window.innerWidth,
                        height: n ? n.height : window.innerHeight
                    });
                "compact" !== t && (l += tl(a)), "forensic" === t && (l += "> Detected at: `".concat(new Date(e.detectedAt).toISOString(), "`\n") + "> Total sections: ".concat(o.length, "\n\n"));
                let s = e => o.map(t => ({
                    label: t.label,
                    selector: t.selector,
                    rect: "original" === e ? t.originalRect : t.currentRect
                }));
                for (let {
                        section: e,
                        posMoved: n,
                        sizeChanged: o
                    } of (l += "**Changes:**\n", r)) {
                    let r = e.originalRect,
                        i = e.currentRect;
                    if (!n && !o) {
                        e.note ? l += "- **".concat(e.label, "** — note only\n") + '  - Note: "'.concat(e.note, '"\n') : l += "- ".concat(e.label, " — unchanged at (").concat(Math.round(i.x), ", ").concat(Math.round(i.y), ") ").concat(Math.round(i.width), "\xd7").concat(Math.round(i.height), "px\n");
                        continue
                    }
                    if ("compact" === t) {
                        n && o ? l += "- Suggested: move **".concat(e.label, "** to (").concat(Math.round(i.x), ", ").concat(Math.round(i.y), ") ").concat(Math.round(i.width), "\xd7").concat(Math.round(i.height), "px\n") : n ? l += "- Suggested: move **".concat(e.label, "** to (").concat(Math.round(i.x), ", ").concat(Math.round(i.y), ")\n") : l += "- Suggested: resize **".concat(e.label, "** to ").concat(Math.round(i.width), "\xd7").concat(Math.round(i.height), "px\n"), e.note && (l += '  - Note: "'.concat(e.note, '"\n'));
                        continue
                    }
                    if (n && o ? l += "- Suggested: move and resize **".concat(e.label, "**\n") : n ? l += "- Suggested: move **".concat(e.label, "**\n") : l += "- Suggested: resize **".concat(e.label, "** from ").concat(Math.round(r.width), "\xd7").concat(Math.round(r.height), "px to ").concat(Math.round(i.width), "\xd7").concat(Math.round(i.height), "px\n"), e.note && (l += '  - Note: "'.concat(e.note, '"\n')), n) {
                        let e = e9(r, s("original")),
                            n = e9(i, s("current")),
                            c = o ? {
                                width: r.width,
                                height: r.height
                            } : void 0;
                        l += "  - Currently ".concat(function(e, t, n) {
                            var o, r;
                            let l = [];
                            e.above && l.push("below `".concat(e.above.label, "`")), e.below && l.push("above `".concat(e.below.label, "`")), e.left && l.push("right of `".concat(e.left.label, "`")), e.right && l.push("left of `".concat(e.right.label, "`")), e.containedIn && l.push("inside `".concat(e.containedIn.label, "`")), l.push(te(e.alignment)), (null === (o = e.outOfBounds) || void 0 === o ? void 0 : o.viewport) && l.push("**outside viewport** (".concat(e.outOfBounds.viewport.join(", "), ")")), (null === (r = e.outOfBounds) || void 0 === r ? void 0 : r.container) && l.push("**outside `".concat(e.outOfBounds.container.label, "`** (").concat(e.outOfBounds.container.edges.join(", "), ")"));
                            let a = n ? ", ".concat(Math.round(n.width), "\xd7").concat(Math.round(n.height), "px") : "";
                            return "at (".concat(Math.round(t.x), ", ").concat(Math.round(t.y), ")").concat(a, ": ").concat(l.join(", "))
                        }(e, {
                            x: r.x,
                            y: r.y
                        }, c), "\n");
                        let d = o ? {
                                width: i.width,
                                height: i.height
                            } : void 0,
                            _ = "at (".concat(Math.round(i.x), ", ").concat(Math.round(i.y), ")"),
                            u = d ? ", ".concat(Math.round(d.width), "\xd7").concat(Math.round(d.height), "px") : "",
                            h = tt(n, {
                                includeLeftRight: "detailed" === t || "forensic" === t
                            });
                        if (h.length > 0) {
                            l += "  - Suggested position ".concat(_).concat(u, ": ").concat(h[0], "\n");
                            for (let e = 1; e < h.length; e++) l += "    ".concat(h[e], "\n")
                        } else l += "  - Suggested position ".concat(_).concat(u, "\n");
                        let m = tr(i, a);
                        m && (l += "  - CSS: ".concat(m, "\n"))
                    }
                    let c = function(e) {
                        let t = function(e) {
                            if ("undefined" == typeof document) return null;
                            let t = document.querySelector(e);
                            if (!(null == t ? void 0 : t.parentElement)) return null;
                            let n = getComputedStyle(t.parentElement),
                                o = {
                                    parentDisplay: n.display,
                                    parentSelector: eZ(t.parentElement)
                                };
                            return n.display.includes("flex") && (o.flexDirection = n.flexDirection), n.display.includes("grid") && "none" !== n.gridTemplateColumns && (o.gridCols = n.gridTemplateColumns), n.gap && "normal" !== n.gap && "0px" !== n.gap && (o.gap = n.gap), o
                        }(e);
                        if (!t) return null;
                        let n = "`".concat(t.parentDisplay, "`");
                        return t.flexDirection && (n += ", flex-direction: `".concat(t.flexDirection, "`")), t.gridCols && (n += ", grid-template-columns: `".concat(t.gridCols, "`")), t.gap && (n += ", gap: `".concat(t.gap, "`")), "Parent: ".concat(n, " (`").concat(t.parentSelector, "`)")
                    }(e.selector);
                    if (c && (l += "  - ".concat(c, "\n")), l += "  - Selector: `".concat(e.selector, "`\n"), "detailed" === t || "forensic" === t) {
                        let n = e.className ? "".concat(e.tagName, ".").concat(e.className.split(" ")[0]) : e.tagName;
                        n !== e.selector && (l += "  - Element: `".concat(n, "`\n")), e.role && (l += "  - Role: `".concat(e.role, "`\n")), "forensic" === t && e.textSnippet && (l += '  - Text: "'.concat(e.textSnippet, '"\n'))
                    }
                    "forensic" === t && (l += "  - Original rect: `{ x: ".concat(Math.round(r.x), ", y: ").concat(Math.round(r.y), ", w: ").concat(Math.round(r.width), ", h: ").concat(Math.round(r.height), " }`\n") + "  - Current rect: `{ x: ".concat(Math.round(i.x), ", y: ").concat(Math.round(i.y), ", w: ").concat(Math.round(i.width), ", h: ").concat(Math.round(i.height), " }`\n"))
                }
                if ("compact" !== t) {
                    let e = function(e) {
                        if (e.length < 2) return [];
                        let t = tn(e.map(e => ({
                                label: e.label,
                                rect: e.originalRect
                            }))),
                            n = tn(e.map(e => ({
                                label: e.label,
                                rect: e.currentRect
                            }))),
                            o = [],
                            r = new Set;
                        for (let e of t) {
                            let t = new Set(e.labels),
                                l = null,
                                a = 0;
                            for (let e of n) {
                                let n = e.labels.filter(e => t.has(e)).length;
                                n >= 2 && n > a && (l = e, a = n)
                            }
                            if (l) {
                                let n = l.labels.filter(e => t.has(e)),
                                    a = n.join(", ");
                                if (l.type !== e.type) {
                                    let t = "row" === e.type ? "y" : "x",
                                        n = "row" === l.type ? "y" : "x";
                                    o.push("**".concat(a, "**: ").concat(e.type, " (").concat(t, "≈").concat(e.sharedEdge, ", ").concat(e.avgGap, "px gaps) → ").concat(l.type, " (").concat(n, "≈").concat(l.sharedEdge, ", ").concat(l.avgGap, "px gaps)"))
                                } else if (Math.abs(e.sharedEdge - l.sharedEdge) > 20 || Math.abs(e.avgGap - l.avgGap) > 5) {
                                    let t = "row" === e.type ? "y" : "x",
                                        n = Math.abs(e.sharedEdge - l.sharedEdge) > 20 ? " ".concat(t, ": ").concat(e.sharedEdge, " → ").concat(l.sharedEdge) : "",
                                        r = Math.abs(e.avgGap - l.avgGap) > 5 ? " gaps: ".concat(e.avgGap, "px → ").concat(l.avgGap, "px") : "";
                                    o.push("**".concat(a, "**: ").concat(e.type, " shifted —").concat(n).concat(r))
                                }
                                n.forEach(e => r.add(e))
                            } else {
                                let t = e.labels.join(", "),
                                    n = "row" === e.type ? "y" : "x";
                                o.push("**".concat(t, "**: ").concat(e.type, " (").concat(n, "≈").concat(e.sharedEdge, ") dissolved")), e.labels.forEach(e => r.add(e))
                            }
                        }
                        for (let e of n)
                            if (!e.labels.every(e => r.has(e)) && !(e.labels.filter(e => !r.has(e)).length < 2) && !t.some(t => t.labels.filter(t => e.labels.includes(t)).length >= 2)) {
                                let t = "row" === e.type ? "y" : "x";
                                o.push("**".concat(e.labels.join(", "), "**: new ").concat(e.type, " (").concat(t, "≈").concat(e.sharedEdge, ", ").concat(e.avgGap, "px gaps)")), e.labels.forEach(e => r.add(e))
                            }
                        let l = e.filter(e => !r.has(e.label));
                        if (l.length >= 2) {
                            let e = {};
                            for (let t of l) {
                                var a;
                                let n = 5 * Math.round(t.currentRect.x / 5);
                                (null !== (a = e[n]) && void 0 !== a ? a : e[n] = []).push(t.label)
                            }
                            for (let [t, n] of Object.entries(e)) n.length >= 2 && o.push("**".concat(n.join(", "), "**: shared left edge at x≈").concat(t))
                        }
                        return o
                    }(r.filter(e => e.posMoved).map(e => ({
                        label: e.section.label,
                        originalRect: e.section.originalRect,
                        currentRect: e.section.currentRect
                    })));
                    if (e.length > 0)
                        for (let t of (l += "\n### Layout Summary\n", e)) l += "- ".concat(t, "\n")
                }
                if ("compact" !== t && o.length > 1)
                    for (let e of (l += "\n### All Sections (current positions)\n", [...o].sort((e, t) => 20 > Math.abs(e.currentRect.y - t.currentRect.y) ? e.currentRect.x - t.currentRect.x : e.currentRect.y - t.currentRect.y))) {
                        let t = e.currentRect,
                            n = Math.abs(t.x - e.originalRect.x) > 1 || Math.abs(t.y - e.originalRect.y) > 1 || Math.abs(t.width - e.originalRect.width) > 1 || Math.abs(t.height - e.originalRect.height) > 1;
                        l += "- ".concat(e.label, ": `").concat(Math.round(t.width), "\xd7").concat(Math.round(t.height), "px` at `(").concat(Math.round(t.x), ", ").concat(Math.round(t.y), ")`").concat(n ? " ← suggested" : "", "\n")
                    }
                return l
            }
            var ti = "feedback-annotations-";

            function tc(e) {
                return "".concat(ti).concat(e)
            }

            function td(e) {
                try {
                    let t = localStorage.getItem(tc(e));
                    if (!t) return [];
                    let n = JSON.parse(t),
                        o = Date.now() - 6048e5;
                    return n.filter(e => !e.timestamp || e.timestamp > o)
                } catch (e) {
                    return []
                }
            }

            function t_(e, t) {
                try {
                    localStorage.setItem(tc(e), JSON.stringify(t))
                } catch (e) {}
            }

            function tu(e, t, n) {
                t_(e, t.map(e => ({ ...e,
                    _syncedTo: n
                })))
            }
            var th = "agentation-design-",
                tm = "agentation-rearrange-",
                tg = "agentation-wireframe-";

            function tp(e, t) {
                try {
                    localStorage.setItem("".concat(tg).concat(e), JSON.stringify(t))
                } catch (e) {}
            }

            function ty(e) {
                try {
                    localStorage.removeItem("".concat(tg).concat(e))
                } catch (e) {}
            }
            var tf = "agentation-session-";

            function tx(e) {
                return "".concat(tf).concat(e)
            }

            function tb(e, t) {
                try {
                    localStorage.setItem(tx(e), t)
                } catch (e) {}
            }
            var tv = "".concat(tf, "toolbar-hidden");
            async function tw(e, t) {
                let n = await fetch("".concat(e, "/sessions"), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        url: t
                    })
                });
                if (!n.ok) throw Error("Failed to create session: ".concat(n.status));
                return n.json()
            }
            async function tk(e, t) {
                let n = await fetch("".concat(e, "/sessions/").concat(t));
                if (!n.ok) throw Error("Failed to get session: ".concat(n.status));
                return n.json()
            }
            async function tj(e, t, n) {
                n.elementPath || "body" !== n.element && "html" !== n.element || (n = { ...n,
                    elementPath: n.element
                });
                let o = await fetch("".concat(e, "/sessions/").concat(t, "/annotations"), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(n)
                });
                if (!o.ok) throw Error("Failed to sync annotation: ".concat(o.status));
                return o.json()
            }
            async function tC(e, t, n) {
                let o = await fetch("".concat(e, "/annotations/").concat(t), {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(n)
                });
                if (!o.ok) throw Error("Failed to update annotation: ".concat(o.status));
                return o.json()
            }
            async function tS(e, t) {
                let n = await fetch("".concat(e, "/annotations/").concat(t), {
                    method: "DELETE"
                });
                if (!n.ok) throw Error("Failed to delete annotation: ".concat(n.status))
            }
            var tM = {
                    FunctionComponent: 0,
                    ClassComponent: 1,
                    IndeterminateComponent: 2,
                    HostRoot: 3,
                    HostPortal: 4,
                    HostComponent: 5,
                    HostText: 6,
                    Fragment: 7,
                    Mode: 8,
                    ContextConsumer: 9,
                    ContextProvider: 10,
                    ForwardRef: 11,
                    Profiler: 12,
                    SuspenseComponent: 13,
                    MemoComponent: 14,
                    SimpleMemoComponent: 15,
                    LazyComponent: 16,
                    IncompleteClassComponent: 17,
                    DehydratedFragment: 18,
                    SuspenseListComponent: 19,
                    ScopeComponent: 21,
                    OffscreenComponent: 22,
                    LegacyHiddenComponent: 23,
                    CacheComponent: 24,
                    TracingMarkerComponent: 25,
                    HostHoistable: 26,
                    HostSingleton: 27,
                    IncompleteFunctionComponent: 28,
                    Throw: 29,
                    ViewTransitionComponent: 30,
                    ActivityComponent: 31
                },
                tN = new Set(["Component", "PureComponent", "Fragment", "Suspense", "Profiler", "StrictMode", "Routes", "Route", "Outlet", "Root", "ErrorBoundaryHandler", "HotReload", "Hot"]),
                tL = [/Boundary$/, /BoundaryHandler$/, /Provider$/, /Consumer$/, /^(Inner|Outer)/, /Router$/, /^Client(Page|Segment|Root)/, /^Segment(ViewNode|Node)$/, /^LayoutSegment/, /^Server(Root|Component|Render)/, /^RSC/, /Context$/, /^Hot(Reload)?$/, /^(Dev|React)(Overlay|Tools|Root)/, /Overlay$/, /Handler$/, /^With[A-Z]/, /Wrapper$/, /^Root$/],
                tR = [/Page$/, /View$/, /Screen$/, /Section$/, /Card$/, /List$/, /Item$/, /Form$/, /Modal$/, /Dialog$/, /Button$/, /Nav$/, /Header$/, /Footer$/, /Layout$/, /Panel$/, /Tab$/, /Menu$/],
                tE = null;

            function tI(e) {
                return Object.keys(e).some(e => e.startsWith("__reactFiber$") || e.startsWith("__reactInternalInstance$") || e.startsWith("__reactProps$"))
            }
            var tB = {
                map: new WeakMap
            };

            function tD(e) {
                return e ? e.displayName ? e.displayName : e.name ? e.name : null : null
            }
            var tT = {
                FunctionComponent: 0,
                IndeterminateComponent: 2,
                ForwardRef: 11,
                MemoComponent: 14,
                SimpleMemoComponent: 15
            };

            function tz(e) {
                if (!e.type || "string" == typeof e.type) return null;
                if ("object" == typeof e.type || "function" == typeof e.type) {
                    let t = e.type;
                    if (t.displayName) return t.displayName;
                    if (t.name) return t.name
                }
                return null
            }
            var tP = new Map;

            function tW(e) {
                let t = function(e) {
                    if (!e || "object" != typeof e) return null;
                    let t = Object.keys(e),
                        n = t.find(e => e.startsWith("__reactFiber$"));
                    if (n) return e[n] || null;
                    let o = t.find(e => e.startsWith("__reactInternalInstance$"));
                    if (o) return e[o] || null;
                    let r = t.find(t => {
                        if (!t.startsWith("__react")) return !1;
                        let n = e[t];
                        return n && "object" == typeof n && "_debugSource" in n
                    });
                    return r && e[r] || null
                }(e);
                if (!t) return {
                    found: !1,
                    reason: "no-fiber",
                    isReactApp: !1,
                    isProduction: !1
                };
                let o = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 50,
                        n = e,
                        o = 0;
                    for (; n && o < t;) {
                        var r;
                        if (n._debugSource) return {
                            source: n._debugSource,
                            componentName: tz(n)
                        };
                        if (null === (r = n._debugOwner) || void 0 === r ? void 0 : r._debugSource) return {
                            source: n._debugOwner._debugSource,
                            componentName: tz(n._debugOwner)
                        };
                        n = n.return, o++
                    }
                    return null
                }(t);
                if (o || (o = function(e) {
                        let t = e,
                            n = 0;
                        for (; t && n < 50;) {
                            let e = t;
                            for (let n of ["_debugSource", "__source", "_source", "debugSource"]) {
                                let o = e[n];
                                if (o && "object" == typeof o && "fileName" in o) return {
                                    source: o,
                                    componentName: tz(t)
                                }
                            }
                            if (t.memoizedProps) {
                                let e = t.memoizedProps;
                                if (e.__source && "object" == typeof e.__source) {
                                    let n = e.__source;
                                    if (n.fileName && n.lineNumber) return {
                                        source: {
                                            fileName: n.fileName,
                                            lineNumber: n.lineNumber,
                                            columnNumber: n.columnNumber
                                        },
                                        componentName: tz(t)
                                    }
                                }
                            }
                            t = t.return, n++
                        }
                        return null
                    }(t)), null == o ? void 0 : o.source) return {
                    found: !0,
                    source: {
                        fileName: o.source.fileName,
                        lineNumber: o.source.lineNumber,
                        columnNumber: o.source.columnNumber,
                        componentName: o.componentName || void 0
                    },
                    isReactApp: !0,
                    isProduction: !1
                };
                let a = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
                        o = e,
                        a = 0;
                    for (; o && a < t;) {
                        let e = function(e) {
                            let t = function(e) {
                                var t;
                                let n = e.tag,
                                    o = e.type,
                                    r = e.elementType;
                                if ("string" == typeof o || null == o || "function" == typeof o && (null === (t = o.prototype) || void 0 === t ? void 0 : t.isReactComponent)) return null;
                                if ((n === tT.FunctionComponent || n === tT.IndeterminateComponent) && "function" == typeof o) return o;
                                if (n === tT.ForwardRef && r) {
                                    let e = r.render;
                                    if ("function" == typeof e) return e
                                }
                                if ((n === tT.MemoComponent || n === tT.SimpleMemoComponent) && r) {
                                    let e = r.type;
                                    if ("function" == typeof e) return e
                                }
                                return "function" == typeof o ? o : null
                            }(e);
                            if (!t) return null;
                            if (tP.has(t)) return tP.get(t);
                            let o = function() {
                                let e = r || (r = n.t(l, 2)),
                                    t = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
                                if (t && "H" in t) return {
                                    get: () => t.H,
                                    set: e => {
                                        t.H = e
                                    }
                                };
                                let o = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
                                if (o) {
                                    let e = o.ReactCurrentDispatcher;
                                    if (e && "current" in e) return {
                                        get: () => e.current,
                                        set: t => {
                                            e.current = t
                                        }
                                    }
                                }
                                return null
                            }();
                            if (!o) return tP.set(t, null), null;
                            let a = o.get(),
                                s = null;
                            try {
                                let n = new Proxy({}, {
                                    get() {
                                        throw Error("probe")
                                    }
                                });
                                o.set(n);
                                try {
                                    t({})
                                } catch (n) {
                                    if (n instanceof Error && "probe" === n.message && n.stack) {
                                        let o = function(e, t) {
                                            let n = e.split("\n"),
                                                o = [/source-location/, /\/dist\/index\./, /node_modules\//, /react-dom/, /react\.development/, /react\.production/, /chunk-[A-Z0-9]+/i, /\/_next\/static\/chunks\//, /\/\.vite\/deps\//, /\/_astro\//, /\/assets\/[^\s/]+[-.][\w-]{8,}\.m?js(?:[?:]|$)/, /react-stack-bottom-frame/, /react-reconciler/, /scheduler/, /<anonymous>/],
                                                r = /^\s*at\s+(?:.*?\s+\()?(.+?):(\d+):(\d+)\)?$/,
                                                l = /^[^@]*@(.+?):(\d+):(\d+)$/;
                                            for (let e of n) {
                                                let n = e.trim();
                                                if (!n || o.some(e => e.test(n))) continue;
                                                if (t) {
                                                    let e = t.replace(/^bound /, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                                                    if (!new RegExp("(?:at (?:Object\\.)?|^)".concat(e, "(?: \\(|@| \\[)")).test(n)) continue
                                                }
                                                let a = r.exec(n) || l.exec(n);
                                                if (a) return {
                                                    fileName: a[1],
                                                    line: parseInt(a[2], 10),
                                                    column: parseInt(a[3], 10)
                                                }
                                            }
                                            return null
                                        }(n.stack, t.name);
                                        o && (s = {
                                            fileName: (0, o.fileName).replace(/[?#].*$/, "").replace(/^turbopack:\/\/\/\[project\]\//, "").replace(/^webpack-internal:\/\/\/\.\//, "").replace(/^webpack-internal:\/\/\//, "").replace(/^webpack:\/\/\/\.\//, "").replace(/^webpack:\/\/\//, "").replace(/^turbopack:\/\/\//, "").replace(/^https?:\/\/[^/]+\//, "").replace(/^file:\/\/\//, "/").replace(/^\([^)]+\)\/\.\//, "").replace(/^\.\//, ""),
                                            lineNumber: o.line,
                                            columnNumber: o.column,
                                            componentName: tz(e) || void 0
                                        })
                                    }
                                }
                            } finally {
                                o.set(a)
                            }
                            return tP.set(t, s), s
                        }(o);
                        if (e) return e;
                        o = o.return, a++
                    }
                    return null
                }(t);
                return a ? {
                    found: !0,
                    source: a,
                    isReactApp: !0,
                    isProduction: !1
                } : {
                    found: !1,
                    reason: "no-debug-source",
                    isReactApp: !0,
                    isProduction: !1
                }
            }
            var tO = [{
                value: "compact",
                label: "Compact"
            }, {
                value: "standard",
                label: "Standard"
            }, {
                value: "detailed",
                label: "Detailed"
            }, {
                value: "forensic",
                label: "Forensic"
            }];

            function tA(e, t) {
                let n = "## Page Feedback: ".concat(e, "\n"),
                    o = null == t ? void 0 : t.replace(/[\r\n\t]+/g, " ").trim();
                return o && (n += "**App:** ".concat(o.replace(/[\\`*_\[\]<>]/g, "\\$&"), "\n")), n
            }

            function tF(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "standard",
                    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                if (0 === e.length) return "";
                let r = "".concat(window.innerWidth, "\xd7").concat(window.innerHeight),
                    l = tA(t, o.appName);
                return "forensic" === n ? l += "\n**Environment:**\n" + "- Viewport: ".concat(r, "\n") + ("- URL: ".concat(window.location.href, "\n") + "- User Agent: ".concat(navigator.userAgent, "\n") + "- Timestamp: ".concat(new Date().toISOString(), "\n") + "- Device Pixel Ratio: ".concat(window.devicePixelRatio, "\n")) + "\n---\n" : "compact" !== n && (l += "**Viewport:** ".concat(r, "\n")), l += "\n", e.forEach((e, t) => {
                    "compact" === n ? (l += "".concat(t + 1, ". **").concat(e.element, "**").concat(e.sourceFile ? " (".concat(e.sourceFile, ")") : "", ": ").concat(e.comment), e.selectedText && (l += ' (re: "'.concat(e.selectedText.slice(0, 30)).concat(e.selectedText.length > 30 ? "..." : "", '")')), l += "\n") : ("forensic" === n ? (l += "### ".concat(t + 1, ". ").concat(e.element, "\n"), e.isMultiSelect && e.fullPath && (l += "*Forensic data shown for first element of selection*\n"), e.fullPath && (l += "**Full DOM Path:** ".concat(e.fullPath, "\n")), e.cssClasses && (l += "**CSS Classes:** ".concat(e.cssClasses, "\n")), e.boundingBox && (l += "**Position:** x:".concat(Math.round(e.boundingBox.x), ", y:").concat(Math.round(e.boundingBox.y), " (").concat(Math.round(e.boundingBox.width), "\xd7").concat(Math.round(e.boundingBox.height), "px)\n")), l += "**Annotation at:** ".concat(e.x.toFixed(1), "% from left, ").concat(Math.round(e.y), "px from top\n"), e.selectedText && (l += '**Selected text:** "'.concat(e.selectedText, '"\n')), e.nearbyText && !e.selectedText && (l += "**Context:** ".concat(e.nearbyText.slice(0, 100), "\n")), e.computedStyles && (l += "**Computed Styles:** ".concat(e.computedStyles, "\n")), e.accessibility && (l += "**Accessibility:** ".concat(e.accessibility, "\n")), e.nearbyElements && (l += "**Nearby Elements:** ".concat(e.nearbyElements, "\n")), e.sourceFile && (l += "**Source:** ".concat(e.sourceFile, "\n")), e.reactComponents && (l += "**React:** ".concat(e.reactComponents, "\n"))) : (l += "### ".concat(t + 1, ". ").concat(e.element, "\n") + "**Location:** ".concat(e.elementPath, "\n"), e.sourceFile && (l += "**Source:** ".concat(e.sourceFile, "\n")), e.reactComponents && (l += "**React:** ".concat(e.reactComponents, "\n")), "detailed" === n && (e.cssClasses && (l += "**Classes:** ".concat(e.cssClasses, "\n")), e.boundingBox && (l += "**Position:** ".concat(Math.round(e.boundingBox.x), "px, ").concat(Math.round(e.boundingBox.y), "px (").concat(Math.round(e.boundingBox.width), "\xd7").concat(Math.round(e.boundingBox.height), "px)\n"))), e.selectedText && (l += '**Selected text:** "'.concat(e.selectedText, '"\n')), "detailed" === n && e.nearbyText && !e.selectedText && (l += "**Context:** ".concat(e.nearbyText.slice(0, 100), "\n"))), l += "**Feedback:** ".concat(e.comment, "\n\n"))
                }), l.trim()
            }

            function tH(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "markdown";
                return "markdown" === n ? t : [...new Set(e.map(e => {
                    var t;
                    return "source" === n ? e.sourceFile : "classes" === n ? e.cssClasses : null === (t = e.attributes) || void 0 === t ? void 0 : t[n.attribute]
                }).filter(e => "string" == typeof e && e.length > 0))].join("\n")
            }
            async function tY(e) {
                try {
                    var t;
                    if (null === (t = navigator.clipboard) || void 0 === t ? void 0 : t.writeText) return await navigator.clipboard.writeText(e), !0
                } catch (e) {}
                return function(e) {
                    var t;
                    let n = document.createElement("textarea"),
                        o = document.activeElement;
                    for (; null == o ? void 0 : null === (t = o.shadowRoot) || void 0 === t ? void 0 : t.activeElement;) o = o.shadowRoot.activeElement;
                    let r = o instanceof HTMLInputElement || o instanceof HTMLTextAreaElement ? o : null,
                        l = r && null !== r.selectionStart ? {
                            start: r.selectionStart,
                            end: r.selectionEnd,
                            direction: r.selectionDirection
                        } : null,
                        a = document.getSelection(),
                        s = a ? Array.from({
                            length: a.rangeCount
                        }, (e, t) => a.getRangeAt(t).cloneRange()) : [];
                    try {
                        return n.value = e, n.setAttribute("readonly", ""), n.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;", document.body.appendChild(n), n.focus({
                            preventScroll: !0
                        }), n.select(), n.setSelectionRange(0, e.length), document.execCommand("copy")
                    } catch (e) {
                        return !1
                    } finally {
                        if (n.remove(), o instanceof HTMLElement && o.isConnected && (o.focus({
                                preventScroll: !0
                            }), r && l && r.setSelectionRange(l.start, l.end, l.direction)), a)
                            for (let e of (a.removeAllRanges(), s)) a.addRange(e)
                    }
                }(e)
            }

            function tQ(e) {
                if (!e) return e;
                try {
                    let t = new URL(e, "http://agentation.invalid");
                    return t.pathname + t.search + t.hash
                } catch (t) {
                    return e
                }
            }

            function tX(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
                    o = new Map,
                    r = new Map(n.map(e => [e.id, e])),
                    l = !1;
                async function a(n, r) {
                    if (l || r.running || r.timer) return;
                    let s = r.desired,
                        i = t.get(n);
                    if (!s && !i) {
                        o.delete(n), t.delete(n);
                        return
                    }
                    let c = s ? JSON.stringify(s) : void 0;
                    if (!s || !i || r.synced !== c) {
                        r.running = !0;
                        try {
                            if (s) {
                                if (i) await e.update(i, s), r.synced = c;
                                else {
                                    t.set(n, "");
                                    let o = await e.create(s);
                                    t.set(n, o.id), r.synced = c
                                }
                            } else await e.remove(i), t.delete(n), r.synced = void 0;
                            r.retries = 0, r.running = !1, l || o.get(n) !== r || a(n, r)
                        } catch (e) {
                            if (r.running = !1, !l && o.get(n) === r && (console.warn("[Agentation] Failed to sync layout feedback:", e), t.get(n) && r.retries < 3)) {
                                let e = 500 * 2 ** r.retries++;
                                r.timer = m(() => {
                                    r.timer = void 0, a(n, r)
                                }, e)
                            }
                        }
                    }
                }
                return {
                    replace(e) {
                        let n = new Map(e.map(e => [e.id, e]));
                        for (let [e, l] of n) {
                            let n = o.get(e);
                            if (!n) {
                                n = {
                                    running: !1,
                                    retries: 0
                                }, o.set(e, n);
                                let a = [...r.values()].find(e => e.kind === l.kind && tQ(e.url) === tQ(l.url) && ("placement" === l.kind ? e.timestamp === l.timestamp && e.element === l.element : e.element === l.element));
                                a && (t.set(e, a.id), r.delete(a.id))
                            }
                            JSON.stringify(n.desired) !== JSON.stringify(l) && (n.retries = 0, n.timer && clearTimeout(n.timer), n.timer = void 0), n.desired = l
                        }
                        for (let [e, t] of o) n.has(e) || (t.desired = void 0), a(e, t)
                    },
                    forget(e) {
                        let n = o.get(e);
                        (null == n ? void 0 : n.timer) && clearTimeout(n.timer), o.delete(e), t.delete(e)
                    },
                    dispose() {
                        for (let e of (l = !0, o.values())) e.timer && clearTimeout(e.timer)
                    }
                }
            }
            var tU = {
                    surface: "styles-module__surface___7qnpJ"
                },
                tq = (0, l.forwardRef)(function(e, t) {
                    let {
                        annotation: n,
                        editing: o,
                        exiting: r,
                        restorePreview: a,
                        editorProps: i,
                        lightMode: c,
                        scrollY: d,
                        onExited: _
                    } = e, u = (0, l.useRef)({
                        annotation: n,
                        editorProps: i
                    }), h = null != n ? n : u.current.annotation, m = n ? i : u.current.editorProps, g = (0, l.useRef)(null), p = (0, l.useRef)(null), y = (0, l.useRef)(), f = (0, l.useRef)(d), x = o && !r ? "edit" : n && (!o || a) ? "preview" : "hidden", b = "preview" === x || !o;
                    return ((0, l.useLayoutEffect)(() => {
                        n && (u.current = {
                            annotation: n,
                            editorProps: i
                        })
                    }, [n, i]), (0, l.useLayoutEffect)(() => {
                        let e = g.current;
                        if (!e || !h) return;
                        let t = "edit" === x && (y.current !== h.id || "hidden" === e.dataset.state && "0" === getComputedStyle(e).opacity);
                        t && (e.dataset.directEntry = "true");
                        let n = () => {
                                let t = h.x / 100 * window.innerWidth,
                                    n = h.isFixed ? h.y : h.y - d,
                                    r = "preview" === x || !o,
                                    l = Math.min(parseFloat(e.style.getPropertyValue("--preview-width")) || 200, window.innerWidth - 24),
                                    a = Math.max(12, Math.min(window.innerWidth - l - 12, t - l / 2)),
                                    s = r ? l : Math.min(280, window.innerWidth - 24),
                                    i = Math.min(r ? 12 : 20, (window.innerWidth - s) / 2),
                                    c = n > window.innerHeight - (r ? 101 : 290);
                                e.style.left = "".concat(Math.max(i, Math.min(window.innerWidth - s - i, a)), "px"), e.style.right = "auto", e.style.top = "".concat(Math.max(12, Math.min(window.innerHeight - 12, n + (c ? -21 : 21))), "px"), e.style.bottom = "auto", e.style.transform = c ? "translateY(-100%)" : "translateY(0)", e.style.maxHeight = "".concat(Math.max(100, c ? n - 33 : window.innerHeight - n - 33), "px")
                            },
                            r = y.current !== h.id || f.current !== d || "hidden" === e.dataset.state;
                        r && (e.dataset.positioning = "true"), n(), (r || t) && e.getBoundingClientRect(), delete e.dataset.positioning, delete e.dataset.directEntry, e.dataset.state = x, e.inert = "edit" !== x, y.current = h.id, f.current = d;
                        let l = () => {
                            e.dataset.positioning = "true", n(), e.getBoundingClientRect(), delete e.dataset.positioning
                        };
                        return window.addEventListener("resize", l), () => window.removeEventListener("resize", l)
                    }, [null == h ? void 0 : h.id, null == h ? void 0 : h.x, null == h ? void 0 : h.y, null == h ? void 0 : h.isFixed, x, o, d, null == h ? void 0 : h.comment]), (0, l.useLayoutEffect)(() => {
                        var e;
                        o && !r && (null === (e = p.current) || void 0 === e || e.focus())
                    }, [o, r, null == h ? void 0 : h.id]), ee(g, r, _), (0, l.useImperativeHandle)(t, () => ({
                        shake() {
                            var e, t, n;
                            null === (t = g.current) || void 0 === t || null === (e = t.animate) || void 0 === e || e.call(t, [{
                                translate: "0px"
                            }, {
                                translate: "-3px"
                            }, {
                                translate: "3px"
                            }, {
                                translate: "-2px"
                            }, {
                                translate: "2px"
                            }, {
                                translate: "0px"
                            }], {
                                duration: 250
                            }), null === (n = p.current) || void 0 === n || n.focus()
                        }
                    }), []), h && m) ? (0, s.jsx)("div", {
                        ref: g,
                        className: "".concat(en.popup, " ").concat(tU.surface, " ").concat(c ? en.light : ""),
                        "data-feedback-toolbar": !0,
                        "data-annotation-card": !0,
                        "data-annotation-popup": o ? "" : void 0,
                        "data-state": "hidden",
                        "aria-hidden": "hidden" === x,
                        onClick: e => e.stopPropagation(),
                        onKeyDownCapture: e => {
                            "Escape" === e.key && !e.nativeEvent.isComposing && o && (e.preventDefault(), e.stopPropagation(), m.onCancel())
                        },
                        children: (0, s.jsx)(es, {
                            ref: p,
                            ...m,
                            variant: "card",
                            preview: b,
                            resetOnPreview: !o,
                            disabled: !o || r
                        }, h.id)
                    }) : null
                }),
                tV = {
                    marker: "styles-module__marker___9CKF7",
                    previewVisible: "styles-module__previewVisible___imMag",
                    enter: "styles-module__enter___8kI3q",
                    exit: "styles-module__exit___KBdR3",
                    clearing: "styles-module__clearing___8rM7K",
                    confirm: "styles-module__confirm___BtMvq",
                    pending: "styles-module__pending___BiY-U",
                    multiSelect: "styles-module__multiSelect___CPfTC",
                    hovered: "styles-module__hovered___-mg2N",
                    renumber: "styles-module__renumber___16lvD",
                    number: "styles-module__number___1JFu9",
                    numberGlyph: "styles-module__numberGlyph___qchdk",
                    actionGlyph: "styles-module__actionGlyph___AFRt0",
                    actionVisible: "styles-module__actionVisible___Kb--l",
                    plus: "styles-module__plus___xslMP"
                },
                tG = (0, l.memo)(function(e) {
                    let {
                        annotation: t,
                        pending: n = !1,
                        globalIndex: o,
                        layerIndex: r,
                        layerSize: a,
                        isExiting: i,
                        isClearing: c,
                        isAnimated: d,
                        isNew: _,
                        isHovered: u,
                        isRemoving: h,
                        onRemoveComplete: m,
                        isEditingAny: g,
                        renumberFrom: p,
                        markerClickBehavior: y,
                        onHoverEnter: f,
                        onEnterComplete: x,
                        onHoverLeave: b,
                        onClick: v,
                        onContextMenu: w
                    } = e, [k, j] = (0, l.useState)(d), C = (0, l.useRef)(n), [S, M] = (0, l.useState)(!1), N = C.current && !n && k && !S;
                    (0, l.useLayoutEffect)(() => {
                        i && j(!1)
                    }, [i]);
                    let L = (0, l.useRef)(null),
                        R = (0, l.useRef)({
                            action: !1,
                            delete: !1
                        }),
                        E = u && !g,
                        I = E && "delete" === y;
                    (0, l.useLayoutEffect)(() => {
                        h || (R.current = {
                            action: E,
                            delete: I
                        })
                    }, [h, E, I]);
                    let B = h ? R.current.action : E,
                        D = h ? R.current.delete : I;
                    ee(L, h, () => m(t.id));
                    let T = t.isMultiSelect,
                        z = c ? tV.clearing : i || h ? tV.exit : N ? tV.confirm : d || k ? "" : tV.enter,
                        P = c ? "".concat(Math.min(20 * r, 120), "ms") : h || n || N ? "0ms" : i ? "".concat((a - 1 - r) * 20, "ms") : "".concat(_ ? 0 : 20 * r, "ms");
                    return (0, s.jsxs)("button", {
                        ref: L,
                        type: "button",
                        "aria-label": n ? "Pending annotation" : "".concat("delete" === y ? "Delete" : "Edit", " annotation ").concat(o + 1, ": ").concat(t.element),
                        disabled: n || i || h || c,
                        tabIndex: n || g ? -1 : 0,
                        className: "".concat(tV.marker, " ").concat(n ? tV.pending : "", " ").concat(T ? tV.multiSelect : "", " ").concat(z, " ").concat(!n && B ? tV.actionVisible : "", " ").concat(D ? tV.hovered : "", " ").concat(!u || g || h ? "" : tV.previewVisible),
                        "data-annotation-marker": n ? void 0 : "",
                        "data-annotation-pending": n ? "" : void 0,
                        style: {
                            left: "".concat(t.x, "%"),
                            top: t.y,
                            backgroundColor: D ? void 0 : T ? "var(--agentation-color-green)" : "var(--agentation-color-accent)",
                            animationDelay: P
                        },
                        onAnimationEnd: e => {
                            e.target !== e.currentTarget || z !== tV.enter && z !== tV.confirm || (j(!0), n || M(!0), n || x(t.id))
                        },
                        onMouseOver: () => {
                            n || f(t)
                        },
                        onMouseOut: e => {
                            let n = e.relatedTarget;
                            n instanceof Node && e.currentTarget.contains(n) || b(t.id)
                        },
                        onFocus: e => {
                            !n && e.currentTarget.matches(":focus-visible") && f(t)
                        },
                        onBlur: () => b(t.id),
                        onClick: e => {
                            e.stopPropagation(), n || i || h || v(t, e.currentTarget)
                        },
                        onContextMenu: w ? e => {
                            "delete" !== y || (e.preventDefault(), e.stopPropagation(), n || i || h || w(t, e.currentTarget))
                        } : void 0,
                        children: [(0, s.jsx)("span", {
                            className: "".concat(tV.number, " ").concat(null !== p && o >= p ? tV.renumber : ""),
                            "aria-hidden": "true",
                            children: (0, s.jsx)("span", {
                                className: tV.numberGlyph,
                                children: o + 1
                            })
                        }, o), (0, s.jsx)("span", {
                            className: tV.actionGlyph,
                            "aria-hidden": "true",
                            children: "delete" === y ? (0, s.jsx)(ex, {
                                size: T ? 18 : 16
                            }) : (0, s.jsx)(ew, {
                                size: 16
                            })
                        }), C.current && (0, s.jsx)("span", {
                            className: tV.plus,
                            "aria-hidden": "true",
                            children: (0, s.jsx)(e_, {
                                size: 12
                            })
                        })]
                    })
                }),
                tK = e => {
                    let {
                        className: t = "",
                        checked: n,
                        onChange: o,
                        ...r
                    } = e;
                    return (0, s.jsxs)("div", {
                        className: "".concat("styles-module__switchContainer___Ka-AB", " ").concat(t),
                        "data-checked": n ? "" : void 0,
                        children: [(0, s.jsx)("input", {
                            className: "styles-module__switchInput___kYDSD",
                            checked: n,
                            onChange: o,
                            type: "checkbox",
                            ...r
                        }), (0, s.jsx)("div", {
                            className: "styles-module__switchThumb___4sCPH"
                        })]
                    })
                },
                tJ = e => {
                    let {
                        className: t = "",
                        checked: n,
                        onChange: o,
                        ...r
                    } = e;
                    return (0, s.jsxs)("div", {
                        className: "".concat("styles-module__checkboxContainer___joqZk", " ").concat(t),
                        "data-checked": n ? "" : void 0,
                        children: [(0, s.jsx)("input", {
                            className: "styles-module__checkboxInput___ECzzO",
                            type: "checkbox",
                            checked: n,
                            onChange: o,
                            ...r
                        }), (0, s.jsx)("svg", {
                            className: "styles-module__checkboxCheck___fUXpr",
                            width: "14",
                            height: "14",
                            viewBox: "0 0 14 14",
                            fill: "none",
                            children: (0, s.jsx)("path", {
                                className: "styles-module__checkboxCheckPath___cDyh8",
                                d: "M3.94 7L6.13 9.19L10.5 4.81",
                                stroke: "currentColor",
                                strokeWidth: "1.5",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                },
                tZ = e => {
                    let {
                        className: t = "",
                        label: n,
                        tooltip: o,
                        checked: r,
                        onChange: a,
                        ...i
                    } = e, c = (0, l.useId)();
                    return (0, s.jsxs)("div", {
                        className: "".concat("styles-module__container___w8eAF", " ").concat(t),
                        ...i,
                        children: [(0, s.jsx)(tJ, {
                            id: c,
                            onChange: a,
                            checked: r
                        }), (0, s.jsx)("label", {
                            className: "styles-module__label___J5mxE",
                            htmlFor: c,
                            children: n
                        }), o && (0, s.jsx)(eS, {
                            content: o
                        })]
                    })
                },
                t$ = {
                    settingsPanel: "styles-module__settingsPanel___qNkn-",
                    settingsHeader: "styles-module__settingsHeader___Fn1DP",
                    settingsBrand: "styles-module__settingsBrand___OoKlM",
                    settingsVersion: "styles-module__settingsVersion___rXmL9",
                    settingsSection: "styles-module__settingsSection___n5V-4",
                    settingsLabel: "styles-module__settingsLabel___VCVOQ",
                    cycleButton: "styles-module__cycleButton___XMBx3",
                    cycleDot: "styles-module__cycleDot___zgSXY",
                    dropdownButton: "styles-module__dropdownButton___mKHe8",
                    sliderLabel: "styles-module__sliderLabel___6K5v1",
                    slider: "styles-module__slider___v5z-c",
                    themeToggle: "styles-module__themeToggle___3imlT",
                    below: "styles-module__below___Vpv-k",
                    settingsOption: "styles-module__settingsOption___JoyH-",
                    selected: "styles-module__selected___k1-Vq",
                    settingsPanelContainer: "styles-module__settingsPanelContainer___5it-H",
                    settingsPage: "styles-module__settingsPage___BMn-3",
                    slideLeft: "styles-module__slideLeft___qUvW4",
                    automationsPage: "styles-module__automationsPage___N7By0",
                    slideIn: "styles-module__slideIn___uXDSu",
                    themeIconWrapper: "styles-module__themeIconWrapper___pyaYa",
                    themeIcon: "styles-module__themeIcon___w7lAm",
                    themeIconIn: "styles-module__themeIconIn___qUWMV",
                    settingsSectionGrow: "styles-module__settingsSectionGrow___eZTRw",
                    settingsRow: "styles-module__settingsRow___y-tDE",
                    settingsRowMarginTop: "styles-module__settingsRowMarginTop___uLpGb",
                    settingsRowDisabled: "styles-module__settingsRowDisabled___ydl3Q",
                    cycleButtonText: "styles-module__cycleButtonText___mbbnD",
                    cycleTextIn: "styles-module__cycleTextIn___VBNTi",
                    cycleDots: "styles-module__cycleDots___ehp6i",
                    active: "styles-module__active___dpAhM",
                    colorOptions: "styles-module__colorOptions___pbxZx",
                    colorOption: "styles-module__colorOption___Co955",
                    settingsNavLink: "styles-module__settingsNavLink___uYIwM",
                    settingsNavLinkRight: "styles-module__settingsNavLinkRight___XBUzC",
                    settingsBackButton: "styles-module__settingsBackButton___fflll",
                    automationHeader: "styles-module__automationHeader___Avra9",
                    automationDescription: "styles-module__automationDescription___vFTmJ",
                    learnMoreLink: "styles-module__learnMoreLink___cG7OI",
                    autoSendContainer: "styles-module__autoSendContainer___VpkXk",
                    autoSendLabel: "styles-module__autoSendLabel___ngNdC",
                    disabled: "styles-module__disabled___9AZYS",
                    mcpStatusDot: "styles-module__mcpStatusDot___8AMxP",
                    connecting: "styles-module__connecting___QEO1r",
                    mcpPulse: "styles-module__mcpPulse___5Q3Jj",
                    connected: "styles-module__connected___WyFkx",
                    disconnected: "styles-module__disconnected___mvmvQ",
                    mcpPulseError: "styles-module__mcpPulseError___VHxhx",
                    mcpNavIndicator: "styles-module__mcpNavIndicator___auBHI",
                    webhookUrlInput: "styles-module__webhookUrlInput___WDDDC",
                    checkboxField: "styles-module__checkboxField___ZrSqv",
                    divider: "styles-module__divider___h6Yux",
                    scaleIn: "styles-module__scaleIn___QpQ8E"
                },
                t0 = (0, l.memo)(function(e) {
                    var t;
                    let {
                        settings: n,
                        onSettingsChange: o,
                        isDarkMode: r,
                        onToggleTheme: a,
                        isDevMode: i,
                        connectionStatus: c,
                        endpoint: d,
                        onExited: _,
                        isOpen: u,
                        toolbarNearBottom: h,
                        settingsPage: m,
                        onSettingsPageChange: g,
                        onHideToolbar: p
                    } = e, {
                        ref: y
                    } = eF(u, {
                        keepMounted: !0,
                        onExited: _
                    }), f = (0, l.useRef)(null), x = (0, l.useRef)(null), b = (0, l.useRef)(!1);
                    (0, l.useLayoutEffect)(() => {
                        var e;
                        u && b.current && (b.current = !1, null === (e = ("automations" === m ? x : f).current) || void 0 === e || e.focus())
                    }, [u, m]);
                    let v = r ? "Switch to light mode" : "Switch to dark mode";
                    return (0, s.jsx)("div", {
                        className: "".concat(t$.settingsPanel, " ").concat(h ? t$.below : ""),
                        style: h ? {
                            bottom: "auto",
                            top: "calc(100% + 0.5rem)"
                        } : void 0,
                        "data-agentation-settings-panel": !0,
                        ref: e => {
                            y.current = e, null == e || e.toggleAttribute("inert", !u)
                        },
                        role: "group",
                        "aria-label": "Feedback settings",
                        "aria-hidden": !u,
                        children: (0, s.jsxs)("div", {
                            className: t$.settingsPanelContainer,
                            children: [(0, s.jsxs)("div", {
                                className: "".concat(t$.settingsPage, " ").concat("automations" === m ? t$.slideLeft : ""),
                                ref: e => {
                                    null == e || e.toggleAttribute("inert", "main" !== m)
                                },
                                "aria-hidden": "main" !== m,
                                children: [(0, s.jsxs)("div", {
                                    className: t$.settingsHeader,
                                    children: [(0, s.jsx)("a", {
                                        className: t$.settingsBrand,
                                        href: "https://agentation.com",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        "aria-label": "Agentation",
                                        children: "Agentation"
                                    }), (0, s.jsxs)("p", {
                                        className: t$.settingsVersion,
                                        children: ["v", "3.1.2"]
                                    }), (0, s.jsx)("button", {
                                        className: t$.themeToggle,
                                        onClick: a,
                                        title: v,
                                        "aria-label": v,
                                        children: (0, s.jsx)("span", {
                                            className: t$.themeIconWrapper,
                                            children: (0, s.jsx)("span", {
                                                className: t$.themeIcon,
                                                children: r ? (0, s.jsx)(eb, {
                                                    size: 20
                                                }) : (0, s.jsx)(ev, {
                                                    size: 20
                                                })
                                            }, r ? "sun" : "moon")
                                        })
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("div", {
                                    className: t$.settingsSection,
                                    children: [(0, s.jsxs)("div", {
                                        className: t$.settingsRow,
                                        children: [(0, s.jsxs)("div", {
                                            className: t$.settingsLabel,
                                            children: ["Output Detail", (0, s.jsx)(eS, {
                                                content: "Controls how much detail is included in the copied output"
                                            })]
                                        }), (0, s.jsxs)("button", {
                                            className: t$.cycleButton,
                                            onClick: () => {
                                                let e = (tO.findIndex(e => e.value === n.outputDetail) + 1) % tO.length;
                                                o({
                                                    outputDetail: tO[e].value
                                                })
                                            },
                                            children: [(0, s.jsx)("span", {
                                                className: t$.cycleButtonText,
                                                children: null === (t = tO.find(e => e.value === n.outputDetail)) || void 0 === t ? void 0 : t.label
                                            }, n.outputDetail), (0, s.jsx)("span", {
                                                className: t$.cycleDots,
                                                children: tO.map(e => (0, s.jsx)("span", {
                                                    className: "".concat(t$.cycleDot, " ").concat(n.outputDetail === e.value ? t$.active : "")
                                                }, e.value))
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "".concat(t$.settingsRow, " ").concat(t$.settingsRowMarginTop, " ").concat(i ? "" : t$.settingsRowDisabled),
                                        children: [(0, s.jsxs)("div", {
                                            className: t$.settingsLabel,
                                            children: ["React Components", (0, s.jsx)(eS, {
                                                content: i ? "Include React component names in annotations" : "Disabled — production builds minify component names, making detection unreliable. Use in development mode."
                                            })]
                                        }), (0, s.jsx)(tK, {
                                            "aria-label": "React Components",
                                            checked: i && n.reactEnabled,
                                            onChange: e => o({
                                                reactEnabled: e.target.checked
                                            }),
                                            disabled: !i
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "".concat(t$.settingsRow, " ").concat(t$.settingsRowMarginTop),
                                        children: [(0, s.jsxs)("div", {
                                            className: t$.settingsLabel,
                                            children: ["Hide Until Restart", (0, s.jsx)(eS, {
                                                content: "Hides the toolbar until you open a new tab"
                                            })]
                                        }), (0, s.jsx)(tK, {
                                            "aria-label": "Hide Until Restart",
                                            checked: !1,
                                            onChange: e => {
                                                e.target.checked && p()
                                            }
                                        })]
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("div", {
                                    className: t$.settingsSection,
                                    children: [(0, s.jsx)("div", {
                                        className: "".concat(t$.settingsLabel, " ").concat(t$.settingsLabelMarker),
                                        children: "Marker Color"
                                    }), (0, s.jsx)("div", {
                                        className: t$.colorOptions,
                                        children: t7.map(e => (0, s.jsx)("button", {
                                            className: "".concat(t$.colorOption, " ").concat(n.annotationColorId === e.id ? t$.selected : ""),
                                            style: {
                                                "--swatch": e.srgb,
                                                "--swatch-p3": e.p3
                                            },
                                            onClick: () => o({
                                                annotationColorId: e.id
                                            }),
                                            title: e.label,
                                            "aria-label": e.label,
                                            type: "button"
                                        }, e.id))
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("div", {
                                    className: t$.settingsSection,
                                    children: [(0, s.jsx)(tZ, {
                                        className: "checkbox-field",
                                        label: "Clear on copy/send",
                                        checked: n.autoClearAfterCopy,
                                        onChange: e => o({
                                            autoClearAfterCopy: e.target.checked
                                        }),
                                        tooltip: "Automatically clear annotations after copying"
                                    }), (0, s.jsx)(tZ, {
                                        className: t$.checkboxField,
                                        label: "Block page interactions",
                                        checked: n.blockInteractions,
                                        onChange: e => o({
                                            blockInteractions: e.target.checked
                                        })
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("button", {
                                    className: t$.settingsNavLink,
                                    ref: f,
                                    onClick: e => {
                                        b.current = 0 === e.detail, e.currentTarget.blur(), g("automations")
                                    },
                                    children: [(0, s.jsx)("span", {
                                        children: "Manage MCP & Webhooks"
                                    }), (0, s.jsxs)("span", {
                                        className: t$.settingsNavLinkRight,
                                        children: [d && "disconnected" !== c && (0, s.jsx)("span", {
                                            className: "".concat(t$.mcpNavIndicator, " ").concat(t$[c])
                                        }), (0, s.jsx)("svg", {
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 16 16",
                                            fill: "none",
                                            xmlns: "http://www.w3.org/2000/svg",
                                            children: (0, s.jsx)("path", {
                                                d: "M7.5 12.5L12 8L7.5 3.5",
                                                stroke: "currentColor",
                                                strokeWidth: "1.5",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round"
                                            })
                                        })]
                                    })]
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "".concat(t$.settingsPage, " ").concat(t$.automationsPage, " ").concat("automations" === m ? t$.slideIn : ""),
                                ref: e => {
                                    null == e || e.toggleAttribute("inert", "automations" !== m)
                                },
                                "aria-hidden": "automations" !== m,
                                children: [(0, s.jsxs)("button", {
                                    className: t$.settingsBackButton,
                                    ref: x,
                                    "aria-label": "Back to settings",
                                    onClick: e => {
                                        b.current = 0 === e.detail, e.currentTarget.blur(), g("main")
                                    },
                                    children: [(0, s.jsx)(ek, {
                                        size: 16
                                    }), (0, s.jsx)("span", {
                                        children: "Manage MCP & Webhooks"
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("div", {
                                    className: t$.settingsSection,
                                    children: [(0, s.jsxs)("div", {
                                        className: t$.settingsRow,
                                        children: [(0, s.jsxs)("span", {
                                            className: t$.automationHeader,
                                            children: ["MCP Connection", (0, s.jsx)(eS, {
                                                content: "Connect via Model Context Protocol to let AI agents like Claude Code receive annotations in real-time."
                                            })]
                                        }), d && (0, s.jsx)("div", {
                                            className: "".concat(t$.mcpStatusDot, " ").concat(t$[c]),
                                            title: "connected" === c ? "Connected" : "connecting" === c ? "Connecting..." : "Disconnected"
                                        })]
                                    }), (0, s.jsxs)("p", {
                                        className: t$.automationDescription,
                                        style: {
                                            paddingBottom: 6
                                        },
                                        children: ["MCP connection allows agents to receive and act on annotations.", " ", (0, s.jsx)("a", {
                                            href: "https://agentation.com/mcp",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: t$.learnMoreLink,
                                            children: "Learn more"
                                        })]
                                    })]
                                }), (0, s.jsx)("div", {
                                    className: t$.divider
                                }), (0, s.jsxs)("div", {
                                    className: "".concat(t$.settingsSection, " ").concat(t$.settingsSectionGrow),
                                    children: [(0, s.jsxs)("div", {
                                        className: t$.settingsRow,
                                        children: [(0, s.jsxs)("span", {
                                            className: t$.automationHeader,
                                            children: ["Webhooks", (0, s.jsx)(eS, {
                                                content: "Send annotation data to any URL endpoint when annotations change. Useful for custom integrations."
                                            })]
                                        }), (0, s.jsxs)("div", {
                                            className: t$.autoSendContainer,
                                            children: [(0, s.jsx)("label", {
                                                htmlFor: "agentation-auto-send",
                                                className: "".concat(t$.autoSendLabel, " ").concat(n.webhooksEnabled ? t$.active : "", " ").concat(n.webhookUrl ? "" : t$.disabled),
                                                children: "Auto-Send"
                                            }), (0, s.jsx)(tK, {
                                                id: "agentation-auto-send",
                                                checked: n.webhooksEnabled,
                                                onChange: e => o({
                                                    webhooksEnabled: e.target.checked
                                                }),
                                                disabled: !n.webhookUrl
                                            })]
                                        })]
                                    }), (0, s.jsx)("p", {
                                        className: t$.automationDescription,
                                        children: "The webhook URL will receive live annotation changes and annotation data."
                                    }), (0, s.jsx)("textarea", {
                                        className: t$.webhookUrlInput,
                                        placeholder: "Webhook URL",
                                        "aria-label": "Webhook URL",
                                        value: n.webhookUrl,
                                        onKeyDown: e => e.stopPropagation(),
                                        onChange: e => o({
                                            webhookUrl: e.target.value
                                        })
                                    })]
                                })]
                            })]
                        })
                    })
                });

            function t1(e) {
                let {
                    x: t,
                    y: n,
                    elementName: o,
                    reactComponents: r
                } = e, a = (0, l.useRef)(null);
                return (0, l.useLayoutEffect)(() => {
                    let e = a.current;
                    if (!e) return;
                    let o = () => {
                        let o = e.offsetWidth,
                            r = e.offsetHeight;
                        e.style.left = "".concat(Math.max(8, Math.min(t, window.innerWidth - o - 8)), "px");
                        let l = n - r - 8;
                        e.style.top = "".concat(Math.max(8, Math.min(l, window.innerHeight - r - 8)), "px")
                    };
                    return o(), window.addEventListener("resize", o), () => window.removeEventListener("resize", o)
                }, [t, n, o, r]), (0, s.jsxs)("div", {
                    ref: a,
                    className: "".concat(eM.hoverTooltip, " ").concat(eM.enter),
                    children: [r && (0, s.jsx)("div", {
                        className: eM.hoverReactPath,
                        children: r
                    }), (0, s.jsx)("div", {
                        className: eM.hoverElementName,
                        children: o
                    })]
                })
            }
            var t5 = ['@charset "UTF-8";\n/* Reset box-model and set borders */\n/* ============================================ */\n*,\n::before,\n::after {\n  border-width: 0;\n  border-style: solid;\n  box-sizing: border-box;\n}\n\n/* Document */\n/* ============================================ */\n/**\n * 1. Correct line height in all browsers.\n * 2. Prevent adjustments of font size after orientation changes in iOS.\n * 3. Remove gray overlay on links for iOS.\n * 4. Render kerning consistently in all browsers.\n * 5. Correct font smoothing for macOS.\n */\n:host {\n  /* Inherited properties cross the shadow boundary, so a host page\'s\n     text-transform, letter-spacing or font would otherwise restyle the UI. */\n  font: 400 16px/1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  font-variant: normal;\n  color: initial;\n  letter-spacing: normal;\n  word-spacing: normal;\n  text-transform: none;\n  text-align: start;\n  text-indent: 0;\n  text-shadow: none;\n  white-space: normal;\n  direction: ltr;\n  writing-mode: horizontal-tb;\n  hyphens: manual;\n  word-break: normal;\n  overflow-wrap: normal;\n  tab-size: 8;\n  list-style: none;\n  quotes: initial;\n  caret-color: auto;\n  user-select: auto;\n  -webkit-text-fill-color: initial;\n  -webkit-text-stroke: 0;\n  text-rendering: auto;\n  -webkit-text-size-adjust: 100%; /* 2 */\n  -webkit-tap-highlight-color: transparent; /* 3 */\n  font-feature-settings: "kern"; /* 4 */\n  -webkit-font-feature-settings: "kern"; /* 5 */\n  -moz-font-feature-settings: "kern"; /* 5 */\n  -webkit-font-smoothing: antialiased; /* 5 */\n  -moz-osx-font-smoothing: grayscale; /* 5 */\n}\n\n/* Vertical rhythm */\n/* ============================================ */\np,\ntable,\nblockquote,\naddress,\npre,\niframe,\nform,\nfigure,\ndl {\n  margin: 0;\n}\n\n/* Headings */\n/* ============================================ */\nh1,\nh2,\nh3,\nh4,\nh5,\nh6 {\n  margin: 0;\n  font-size: inherit;\n  font-weight: inherit;\n}\n\n/* Lists (enumeration) */\n/* ============================================ */\nul,\nol,\nmenu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n/* Lists (definition) */\n/* ============================================ */\ndd {\n  margin-left: 0;\n}\n\n/* Grouping content */\n/* ============================================ */\n/**\n * 1. Add the correct box sizing in Firefox.\n * 2. Show the overflow in Edge and IE.\n */\nhr {\n  clear: both;\n  margin: 0;\n  border-top-width: 1px;\n  height: 0; /* 1 */\n  box-sizing: content-box; /* 1 */\n  overflow: visible; /* 2 */\n  color: inherit;\n}\n\n/**\n * 1. Correct the inheritance and scaling of font size in all browsers.\n * 2. Correct the odd `em` font sizing in all browsers.\n * 3. Wrap lines by default instead of overflow.\n */\npre {\n  font-family: inherit; /* 1 */\n  font-size: inherit; /* 2 */\n  white-space: pre-line; /* 3 */\n}\n\naddress {\n  font-style: inherit;\n}\n\n/* Text-level semantics */\n/* ============================================ */\n/**\n * Remove the gray background on active links in IE 10.\n */\na {\n  background-color: transparent;\n  text-decoration: none;\n  color: inherit;\n}\n\n/**\n * 1. Remove the bottom border in Chrome 57-\n * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.\n */\nabbr[title] {\n  border-bottom: none; /* 1 */\n  text-decoration: none; /* 2 */\n}\n\n/**\n * Add the correct font weight in Chrome, Edge, and Safari.\n */\nb,\nstrong {\n  font-weight: bolder;\n}\n\n/**\n * 1. Correct the inheritance and scaling of font size in all browsers.\n * 2. Correct the odd `em` font sizing in all browsers.\n */\ncode,\nkbd,\nsamp {\n  font-family: "Menlo", "Monaco", "Consolas", "Courier New", monospace; /* 1 */\n  font-size: inherit; /* 2 */\n}\n\n/**\n * Add the correct font size in all browsers.\n */\nsmall {\n  font-size: 80%;\n}\n\n/**\n * Prevent `sub` and `sup` elements from affecting the line height in all browsers.\n */\nsub,\nsup {\n  position: relative;\n  vertical-align: baseline;\n  line-height: 0;\n  font-size: 75%;\n}\n\nsub {\n  bottom: -0.25em;\n}\n\nsup {\n  top: -0.5em;\n}\n\n/* Replaced content */\n/* ============================================ */\n/**\n * Prevent vertical alignment issues.\n */\nsvg,\nimg,\nembed,\nobject,\niframe {\n  vertical-align: bottom;\n}\n\n/*\n * 1. Remove image default bottom space.\n * 2. Prevent image from overflowing the container.\n */\nimg {\n  display: block;\n  max-width: 100%;\n}\n\n/**\n * Prevent alignment issues on Safari.\n */\n@supports (background: -webkit-named-image(i)) {\n  svg {\n    will-change: transform;\n  }\n}\n/* Forms */\n/* ============================================ */\n/**\n * Reset form fields to make them styleable.\n * 1. Make form elements stylable across systems iOS especially.\n * 2. Inherit text-transform from parent.\n */\nbutton,\ninput,\noptgroup,\nselect,\ntextarea {\n  -webkit-appearance: none; /* 1 */\n  appearance: none;\n  border-radius: 0;\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  vertical-align: middle;\n  text-align: inherit;\n  text-transform: inherit; /* 2 */\n  font: inherit;\n  color: inherit;\n}\n\n/**\n * Correct cursors for clickable elements.\n */\nbutton,\n[type=button],\n[type=reset],\n[type=submit] {\n  cursor: pointer;\n}\n\nbutton:disabled,\n[type=button]:disabled,\n[type=reset]:disabled,\n[type=submit]:disabled {\n  cursor: default;\n}\n\n/**\n * Clickable labels and selects.\n */\nselect,\nlabel {\n  cursor: pointer;\n}\n\n/**\n * Improve outlines for Firefox and unify style with input elements & buttons.\n */\n:-moz-focusring {\n  outline: auto;\n}\n\nselect:disabled {\n  opacity: inherit;\n}\n\n/**\n * 1. Remove padding.\n */\noption {\n  padding: 0; /* 1 */\n}\n\n/**\n * Reset to invisible\n */\nfieldset {\n  margin: 0;\n  padding: 0;\n  min-width: 0;\n}\n\nlegend {\n  display: contents;\n  padding: 0;\n}\n\n/**\n * Add the correct vertical alignment in Chrome, Firefox, and Opera.\n */\nprogress {\n  vertical-align: baseline;\n}\n\n/**\n * Remove the default vertical scrollbar in IE 10+.\n */\ntextarea {\n  overflow: auto;\n}\n\n/**\n * Remove increment and decrement buttons in Chrome.\n */\n[type=number]::-webkit-inner-spin-button,\n[type=number]::-webkit-outer-spin-button {\n  -webkit-appearance: none;\n}\n\n/**\n * Correct the outline style in Safari.\n */\n[type=search] {\n  outline-offset: -2px;\n}\n\n/**\n * Remove the inner padding in Chrome and Safari on macOS.\n */\n[type=search]::-webkit-search-decoration {\n  -webkit-appearance: none;\n}\n\n/*\n * Remove the ‘X’ from Chrome and Safari.\n */\n[type=search]::-webkit-search-decoration,\n[type=search]::-webkit-search-cancel-button,\n[type=search]::-webkit-search-results-button,\n[type=search]::-webkit-search-results-decoration {\n  display: none;\n}\n\n/**\n * 1. Hide file input completely.\n * 2. Remove selected file text.\n * 3. Set cursor to pointer for all browsers.\n */\n[type=file] {\n  opacity: 0; /* 1 */\n  font-size: 0; /* 2 */\n  cursor: pointer; /* 3 */\n}\n\n/**\n	* Fix appearance for Firefox\n	*/\n[type=number] {\n  -moz-appearance: textfield;\n}\n\n/**\n * Set cursor to pointer for all browsers.\n */\n[type=range] {\n  cursor: pointer;\n}\n\n/**\n * Reset slider thumbs to make them styleable.\n */\n[type=range]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n}\n\n[type=range]::-moz-range-thumb {\n  -moz-appearance: none;\n  appearance: none;\n  border-width: 0;\n  border-radius: 0;\n  background-color: transparent;\n}\n\n/* Interactive */\n/* ============================================ */\n/*\n * Add the correct display in Edge, IE 10+, and Firefox.\n */\ndetails {\n  display: block;\n}\n\n/*\n * Add the correct display in all browsers.\n */\nsummary {\n  display: list-item;\n}\n\n/*\n * Remove outline for editable content.\n */\n[contenteditable]:focus {\n  outline: auto;\n}\n\n/* Tables */\n/* ============================================ */\n/**\n1. Correct table border color inheritance in all Chrome and Safari.\n*/\ntable {\n  border-color: inherit; /* 1 */\n  border-collapse: collapse;\n}\n\ncaption {\n  text-align: left;\n}\n\ntd,\nth {\n  vertical-align: top;\n  padding: 0;\n}\n\nth {\n  text-align: left;\n  font-weight: inherit;\n}\n\n/* Misc */\n/* ============================================ */\n/*\n * Make placeholder style consistent across all browsers.\n */\n::placeholder {\n  color: #999;\n  opacity: 1;\n}\n\n/*\n * Hide focus outline but keep it visible for Windows High Contrast Mode.\n */\n:focus {\n  outline-style: solid;\n  outline-color: transparent;\n}\n\n/*\n * Hide input arrow when used with datalist.\n */\n::-webkit-calendar-picker-indicator {\n  display: none !important;\n}', '.styles-module__toolbar___wNsdK svg[fill=none],\n.styles-module__markersLayer___-25j1 svg[fill=none],\n.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] {\n  fill: none !important;\n}\n.styles-module__toolbar___wNsdK svg[fill=none] :not([fill]),\n.styles-module__markersLayer___-25j1 svg[fill=none] :not([fill]),\n.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] :not([fill]) {\n  fill: none !important;\n}\n\n.styles-module__controlsContent___9GJWU :where(button, input, select, textarea, label) {\n  background: unset;\n  border: unset;\n  border-radius: unset;\n  padding: unset;\n  margin: unset;\n  color: unset;\n  font-family: unset;\n  font-weight: unset;\n  font-style: unset;\n  line-height: unset;\n  letter-spacing: unset;\n  text-transform: unset;\n  text-decoration: unset;\n  box-shadow: unset;\n  outline: unset;\n}\n\n@keyframes styles-module__toolbarEnter___u8RRu {\n  from {\n    opacity: 0;\n    transform: scale(0.5) rotate(90deg);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1) rotate(0deg);\n  }\n}\n@keyframes styles-module__toolbarHide___y8kaT {\n  from {\n    opacity: 1;\n    transform: scale(1);\n  }\n  to {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n}\n@keyframes styles-module__badgeEnter___mVQLj {\n  from {\n    opacity: 0;\n    transform: scale(0);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__scaleIn___c-r1K {\n  from {\n    opacity: 0;\n    transform: scale(0.85);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__scaleOut___Wctwz {\n  from {\n    opacity: 1;\n    transform: scale(1);\n  }\n  to {\n    opacity: 0;\n    transform: scale(0.85);\n  }\n}\n@keyframes styles-module__slideUp___kgD36 {\n  from {\n    opacity: 0;\n    transform: scale(0.85) translateY(8px);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n@keyframes styles-module__slideDown___zcdje {\n  from {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n  to {\n    opacity: 0;\n    transform: scale(0.85) translateY(8px);\n  }\n}\n@keyframes styles-module__fadeIn___b9qmf {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes styles-module__fadeOut___6Ut6- {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n@keyframes styles-module__hoverHighlightIn___6WYHY {\n  from {\n    opacity: 0;\n    transform: scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__hoverTooltipIn___FYGQx {\n  from {\n    opacity: 0;\n    transform: scale(0.95) translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1) translateY(0);\n  }\n}\n.styles-module__disableTransitions___EopxO :is(*, *::before, *::after) {\n  transition: none !important;\n}\n\n:host {\n  /* Set here rather than inline so a consumer className rule can still hide the toolbar. */\n  display: contents;\n  position: fixed;\n  top: auto;\n  left: auto;\n  bottom: 1.25rem;\n  right: 1.25rem;\n  z-index: 100000;\n}\n\n.styles-module__positionContext___AZFHE,\n.styles-module__toolbar___wNsdK {\n  position: inherit;\n  top: inherit;\n  left: inherit;\n  bottom: inherit;\n  right: inherit;\n  z-index: inherit;\n}\n\n.styles-module__toolbar___wNsdK {\n  width: 337px;\n  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  pointer-events: none;\n  transition: left 0.36s cubic-bezier(0.19, 1, 0.22, 1), top 0s, right 0s, bottom 0s;\n}\n.styles-module__toolbar___wNsdK[data-dragging=true] {\n  transition: none;\n}\n\n.styles-module__toolbarContainer___dIhma {\n  position: relative;\n  -webkit-user-select: none;\n  user-select: none;\n  margin-left: auto;\n  align-self: flex-end;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #1a1a1a;\n  color: #fff;\n  border: none;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2), 0 4px 16px rgba(0, 0, 0, 0.1);\n  pointer-events: auto;\n  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);\n}\n.styles-module__toolbarContainer___dIhma.styles-module__entrance___sgHd8 {\n  animation: styles-module__toolbarEnter___u8RRu 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;\n}\n.styles-module__toolbarContainer___dIhma.styles-module__hiding___1td44 {\n  animation: styles-module__toolbarHide___y8kaT 0.4s cubic-bezier(0.4, 0, 1, 1) forwards;\n  pointer-events: none;\n}\n.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn {\n  width: 44px;\n  height: 44px;\n  border-radius: 22px;\n  padding: 0;\n  cursor: pointer;\n}\n.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {\n  background: #2a2a2a;\n}\n.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:active {\n  transform: scale(0.95);\n}\n.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx {\n  height: 44px;\n  border-radius: 22px;\n  padding: 5px;\n  width: 297px;\n}\n.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx.styles-module__serverConnected___Gfbou {\n  width: 337px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__toolbar___wNsdK,\n  .styles-module__toolbarContainer___dIhma {\n    transition: none;\n  }\n}\n.styles-module__buttonWrapper___rBcdv.styles-module__toggleWrapper___7N0-q {\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 44px;\n  height: 44px;\n}\n\n.styles-module__togglePlaceholder___wnqrL {\n  width: 34px;\n  flex: 0 0 34px;\n  height: 34px;\n}\n\n.styles-module__toggleContent___0yfyP {\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 44px;\n  height: 44px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 0;\n  border-radius: 50%;\n  padding: 0;\n  margin: 0;\n  background: transparent;\n  color: #fff;\n  cursor: pointer;\n  transition: color 0.15s ease;\n}\n.styles-module__toggleContent___0yfyP::before {\n  content: "";\n  position: absolute;\n  inset: 5px;\n  border-radius: 50%;\n  pointer-events: none;\n  background: transparent;\n  transition: background-color 0.15s ease, transform 0.1s ease;\n}\n.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {\n  color: rgba(255, 255, 255, 0.85);\n}\n.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {\n  color: #fff;\n}\n.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {\n  background: rgba(255, 255, 255, 0.12);\n}\n.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active::before, .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active .styles-module__toggleGlyph___R7Oom {\n  transform: scale(0.92);\n}\n\n.styles-module__toggleIcon___Jbtus {\n  transform: translateY(-0.5px);\n  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.styles-module__expandedToggle___F7SRN .styles-module__toggleIcon___Jbtus {\n  transform: none;\n}\n\n.styles-module__toggleGlyph___R7Oom {\n  overflow: visible;\n  transition: transform 0.1s ease;\n}\n.styles-module__toggleGlyph___R7Oom path {\n  transform-box: fill-box;\n  transform-origin: center;\n  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;\n}\n\n.styles-module__toggleTopLine___hQaCm,\n.styles-module__toggleMiddleLine___sFFVe {\n  vector-effect: non-scaling-stroke;\n}\n\n.styles-module__toggleBottomLine___V-jX3 {\n  transform-origin: left center;\n}\n\n.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleTopLine___hQaCm {\n  transform: translateY(5.25px) rotate(45deg) scaleX(1.1422494);\n}\n.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleMiddleLine___sFFVe {\n  transform: translateX(3.5px) rotate(-45deg) scaleX(2.4748737);\n}\n.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleBottomLine___V-jX3 {\n  transform: scaleX(0);\n  opacity: 0;\n}\n.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleSparkle___eeF99 {\n  transform: scale(0);\n  opacity: 0;\n}\n\n.styles-module__toggleContent___0yfyP:focus-visible,\n.styles-module__controlButton___8Q0jc:focus-visible {\n  outline: 2px solid var(--agentation-color-accent);\n  outline-offset: 3px;\n}\n\n.styles-module__controlsContent___9GJWU {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: filter 0.14s ease-out, opacity 0.14s ease-out, transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);\n}\n.styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW {\n  transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease-out, transform 0.42s cubic-bezier(0.19, 1, 0.22, 1);\n  opacity: 1;\n  filter: blur(0px);\n  transform: scale(1);\n  visibility: visible;\n  pointer-events: auto;\n}\n.styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {\n  pointer-events: none;\n  opacity: 0;\n  filter: blur(6px);\n  transform: scale(0.4);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__controlsContent___9GJWU,\n  .styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW,\n  .styles-module__toggleContent___0yfyP,\n  .styles-module__toggleContent___0yfyP::before,\n  .styles-module__toggleGlyph___R7Oom,\n  .styles-module__toggleIcon___Jbtus,\n  .styles-module__toggleGlyph___R7Oom path {\n    transition: none;\n  }\n  .styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {\n    filter: none;\n    transform: none;\n  }\n}\n.styles-module__badge___2XsgF {\n  position: absolute;\n  top: -13px;\n  right: -13px;\n  -webkit-user-select: none;\n  user-select: none;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 9px;\n  background-color: var(--agentation-color-accent);\n  color: white;\n  font-size: 0.625rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.04);\n  opacity: 1;\n  transition: transform 0.3s ease, opacity 0.2s ease;\n  transform: scale(1);\n}\n.styles-module__badge___2XsgF.styles-module__fadeOut___6Ut6- {\n  opacity: 0;\n  transform: scale(0);\n  pointer-events: none;\n}\n.styles-module__badge___2XsgF.styles-module__entrance___sgHd8 {\n  animation: styles-module__badgeEnter___mVQLj 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) 0.4s both;\n}\n\n.styles-module__controlButton___8Q0jc {\n  position: relative;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: none;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.85);\n  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease, opacity 0.2s ease;\n}\n.styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {\n  background: rgba(255, 255, 255, 0.12);\n  color: #fff;\n}\n.styles-module__controlButton___8Q0jc:active:not(:disabled) {\n  transform: scale(0.92);\n}\n.styles-module__controlButton___8Q0jc:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n.styles-module__controlButton___8Q0jc[data-active=true] {\n  color: var(--agentation-color-blue);\n  background-color: color-mix(in srgb, var(--agentation-color-blue) 25%, transparent);\n}\n.styles-module__controlButton___8Q0jc[data-error=true] {\n  color: var(--agentation-color-red);\n  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);\n}\n.styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {\n  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);\n  color: var(--agentation-color-red);\n}\n.styles-module__controlButton___8Q0jc[data-no-hover=true], .styles-module__controlButton___8Q0jc.styles-module__statusShowing___te6iu {\n  cursor: default;\n  pointer-events: none;\n  background: transparent !important;\n}\n.styles-module__controlButton___8Q0jc[data-auto-sync=true] {\n  color: var(--agentation-color-green);\n  background: transparent;\n  cursor: default;\n}\n.styles-module__controlButton___8Q0jc[data-failed=true] {\n  color: var(--agentation-color-red);\n  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);\n}\n\n.styles-module__buttonBadge___NeFWb {\n  position: absolute;\n  top: 0px;\n  right: 0px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 8px;\n  background-color: var(--agentation-color-accent);\n  color: white;\n  font-size: 0.625rem;\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  box-shadow: 0 0 0 2px #1a1a1a, 0 1px 3px rgba(0, 0, 0, 0.2);\n  pointer-events: none;\n}\n[data-agentation-theme=light] .styles-module__buttonBadge___NeFWb {\n  box-shadow: 0 0 0 2px #fff, 0 1px 3px rgba(0, 0, 0, 0.2);\n}\n\n@keyframes styles-module__mcpIndicatorPulseConnected___EDodZ {\n  0%, 100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);\n  }\n  50% {\n    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);\n  }\n}\n@keyframes styles-module__mcpIndicatorPulseConnecting___cCYte {\n  0%, 100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-yellow) 50%, transparent);\n  }\n  50% {\n    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-yellow) 0%, transparent);\n  }\n}\n.styles-module__mcpIndicator___zGJeL {\n  position: absolute;\n  top: 3px;\n  right: 3px;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  pointer-events: none;\n  transition: background-color 0.3s ease, opacity 0.15s ease, transform 0.15s ease;\n  opacity: 1;\n  transform: scale(1);\n}\n.styles-module__mcpIndicator___zGJeL.styles-module__connected___7c28g {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__mcpIndicatorPulseConnected___EDodZ 2.5s ease-in-out infinite;\n}\n.styles-module__mcpIndicator___zGJeL.styles-module__connecting___uo-CW {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__mcpIndicatorPulseConnecting___cCYte 1.5s ease-in-out infinite;\n}\n.styles-module__mcpIndicator___zGJeL.styles-module__hidden___Ae8H4 {\n  opacity: 0;\n  transform: scale(0);\n  animation: none;\n}\n\n@keyframes styles-module__connectionPulse___-Zycw {\n  0%, 100% {\n    opacity: 1;\n    transform: scale(1);\n  }\n  50% {\n    opacity: 0.6;\n    transform: scale(0.9);\n  }\n}\n.styles-module__connectionIndicatorWrapper___L-e-3 {\n  width: 8px;\n  height: 34px;\n  margin-left: 6px;\n  margin-right: 6px;\n}\n\n.styles-module__connectionIndicator___afk9p {\n  position: relative;\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  opacity: 0;\n  transition: opacity 0.3s ease, background-color 0.3s ease;\n  cursor: default;\n}\n\n.styles-module__connectionIndicatorVisible___C-i5B {\n  opacity: 1;\n}\n\n.styles-module__connectionIndicatorConnected___IY8pR {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__connectionPulse___-Zycw 2.5s ease-in-out infinite;\n}\n\n.styles-module__connectionIndicatorDisconnected___kmpaZ {\n  background-color: var(--agentation-color-red);\n  animation: none;\n}\n\n.styles-module__connectionIndicatorConnecting___QmSLH {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__connectionPulse___-Zycw 1s ease-in-out infinite;\n}\n\n.styles-module__buttonWrapper___rBcdv {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {\n  opacity: 1;\n  visibility: visible;\n  transform: translateX(-50%) scale(1);\n  transition-delay: 0.85s;\n}\n.styles-module__buttonWrapper___rBcdv:has(.styles-module__controlButton___8Q0jc:disabled):hover .styles-module__buttonTooltip___Burd9 {\n  opacity: 0;\n  visibility: hidden;\n}\n\n.styles-module__tooltipsInSession___-0lHH .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {\n  transition-delay: 0s;\n}\n\n.styles-module__sendButtonWrapper___UUxG6 {\n  width: 0;\n  opacity: 0;\n  overflow: hidden;\n  pointer-events: none;\n  margin-left: -6px;\n  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.2s cubic-bezier(0.19, 1, 0.22, 1), margin 0.36s cubic-bezier(0.19, 1, 0.22, 1);\n}\n.styles-module__sendButtonWrapper___UUxG6 .styles-module__controlButton___8Q0jc {\n  transform: scale(0.8);\n  transition: transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);\n}\n.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU {\n  width: 34px;\n  opacity: 1;\n  overflow: visible;\n  pointer-events: auto;\n  margin-left: 0;\n}\n.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU .styles-module__controlButton___8Q0jc {\n  transform: scale(1);\n}\n\n.styles-module__buttonTooltip___Burd9 {\n  position: absolute;\n  bottom: calc(100% + 14px);\n  left: 50%;\n  transform: translateX(-50%) scale(0.95);\n  padding: 6px 10px;\n  background: #1a1a1a;\n  color: rgba(255, 255, 255, 0.9);\n  font-size: 12px;\n  font-weight: 500;\n  border-radius: 8px;\n  white-space: nowrap;\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  z-index: 100001;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);\n  transition: opacity 0.135s ease, transform 0.135s ease, visibility 0.135s ease;\n}\n.styles-module__buttonTooltip___Burd9::after {\n  content: "";\n  position: absolute;\n  top: calc(100% - 4px);\n  left: 50%;\n  transform: translateX(-50%) rotate(45deg);\n  width: 8px;\n  height: 8px;\n  background: #1a1a1a;\n  border-radius: 0 0 2px 0;\n}\n\n.styles-module__shortcut___lEAQk {\n  margin-left: 4px;\n  opacity: 0.5;\n}\n\n.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9 {\n  bottom: auto;\n  top: calc(100% + 14px);\n  transform: translateX(-50%) scale(0.95);\n}\n.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9::after {\n  top: -4px;\n  bottom: auto;\n  border-radius: 2px 0 0 0;\n}\n\n.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(-50%) scale(1);\n}\n\n.styles-module__tooltipsHidden___VtLJG .styles-module__buttonTooltip___Burd9 {\n  opacity: 0 !important;\n  visibility: hidden !important;\n  transition: none !important;\n}\n\n.styles-module__tooltipVisible___0jcCv,\n.styles-module__tooltipsHidden___VtLJG .styles-module__tooltipVisible___0jcCv {\n  opacity: 1 !important;\n  visibility: visible !important;\n  transform: translateX(-50%) scale(1) !important;\n  transition-delay: 0s !important;\n}\n\n.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {\n  left: 50%;\n  transform: translateX(-12px) scale(0.95);\n}\n.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9::after {\n  left: 16px;\n}\n.styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(-12px) scale(1);\n}\n\n.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(-12px) scale(0.95);\n}\n.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(-12px) scale(1);\n}\n\n.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {\n  left: 50%;\n  transform: translateX(calc(-100% + 12px)) scale(0.95);\n}\n.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9::after {\n  left: auto;\n  right: 8px;\n}\n.styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(calc(-100% + 12px)) scale(1);\n}\n\n.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(calc(-100% + 12px)) scale(0.95);\n}\n.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {\n  transform: translateX(calc(-100% + 12px)) scale(1);\n}\n\n.styles-module__divider___c--s1 {\n  width: 1px;\n  height: 12px;\n  background: rgba(255, 255, 255, 0.15);\n  margin: 0 3px;\n}\n\n.styles-module__overlay___Q1O9y {\n  position: fixed;\n  inset: 0;\n  z-index: 99997;\n  pointer-events: none;\n}\n.styles-module__overlay___Q1O9y > * {\n  pointer-events: auto;\n}\n\n.styles-module__hoverHighlight___ogakW {\n  position: fixed;\n  border: 2px solid color-mix(in srgb, var(--agentation-color-accent) 50%, transparent);\n  border-radius: 4px;\n  background-color: color-mix(in srgb, var(--agentation-color-accent) 4%, transparent);\n  pointer-events: none !important;\n  box-sizing: border-box;\n  will-change: opacity;\n  contain: layout style;\n}\n.styles-module__hoverHighlight___ogakW.styles-module__enter___WFIki {\n  animation: styles-module__hoverHighlightIn___6WYHY 0.12s ease-out forwards;\n}\n\n.styles-module__multiSelectOutline___cSJ-m {\n  position: fixed;\n  border: 2px dashed color-mix(in srgb, var(--agentation-color-green) 60%, transparent);\n  border-radius: 4px;\n  pointer-events: none !important;\n  background-color: color-mix(in srgb, var(--agentation-color-green) 5%, transparent);\n  box-sizing: border-box;\n  will-change: opacity;\n}\n.styles-module__multiSelectOutline___cSJ-m.styles-module__enter___WFIki {\n  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;\n}\n.styles-module__multiSelectOutline___cSJ-m.styles-module__exit___fyOJ0 {\n  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;\n}\n\n.styles-module__singleSelectOutline___QhX-O {\n  position: fixed;\n  border: 2px solid color-mix(in srgb, var(--agentation-color-blue) 60%, transparent);\n  border-radius: 4px;\n  pointer-events: none !important;\n  background-color: color-mix(in srgb, var(--agentation-color-blue) 5%, transparent);\n  box-sizing: border-box;\n  will-change: opacity;\n}\n.styles-module__singleSelectOutline___QhX-O.styles-module__enter___WFIki {\n  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;\n}\n.styles-module__singleSelectOutline___QhX-O.styles-module__exit___fyOJ0 {\n  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;\n}\n\n.styles-module__hoverTooltip___bvLk7 {\n  position: fixed;\n  z-index: 99999;\n  font-size: 0.6875rem;\n  font-weight: 500;\n  color: #fff;\n  background: rgba(0, 0, 0, 0.85);\n  padding: 0.35rem 0.6rem;\n  border-radius: 0.375rem;\n  pointer-events: none !important;\n  white-space: nowrap;\n  max-width: min(280px, 100vw - 16px - 1.2rem);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.styles-module__hoverTooltip___bvLk7.styles-module__enter___WFIki {\n  animation: styles-module__hoverTooltipIn___FYGQx 0.1s ease-out forwards;\n}\n\n.styles-module__hoverReactPath___gx1IJ {\n  font-size: 0.625rem;\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 0.15rem;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.styles-module__hoverElementName___QMLMl {\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.styles-module__markersLayer___-25j1 {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 0;\n  z-index: 99998;\n  pointer-events: none;\n}\n.styles-module__markersLayer___-25j1 > * {\n  pointer-events: auto;\n}\n\n.styles-module__fixedMarkersLayer___ffyX6 {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 99998;\n  pointer-events: none;\n}\n.styles-module__fixedMarkersLayer___ffyX6 > * {\n  pointer-events: auto;\n}\n\n.styles-module__marker___6sQrs {\n  position: absolute;\n  width: 22px;\n  height: 22px;\n  background: var(--agentation-color-blue);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  transform: translate(-50%, -50%) scale(1);\n  opacity: 1;\n  cursor: pointer;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);\n  -webkit-user-select: none;\n  user-select: none;\n  will-change: transform, opacity;\n  contain: layout style;\n  z-index: 1;\n}\n.styles-module__marker___6sQrs:hover {\n  z-index: 2;\n}\n.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7) {\n  transition: background-color 0.15s ease, transform 0.1s ease;\n}\n.styles-module__marker___6sQrs.styles-module__enter___WFIki {\n  animation: styles-module__markerIn___5FaAP 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.styles-module__marker___6sQrs.styles-module__exit___fyOJ0 {\n  animation: styles-module__markerOut___GU5jX 0.2s ease-out both;\n  pointer-events: none;\n}\n.styles-module__marker___6sQrs.styles-module__clearing___FQ--7 {\n  animation: styles-module__markerOut___GU5jX 0.15s ease-out both;\n  pointer-events: none;\n}\n.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7):hover {\n  transform: translate(-50%, -50%) scale(1.1);\n}\n.styles-module__marker___6sQrs.styles-module__pending___2IHLC {\n  position: fixed;\n  background-color: var(--agentation-color-blue);\n  cursor: default;\n}\n.styles-module__marker___6sQrs.styles-module__fixed___dBMHC {\n  position: fixed;\n}\n.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz {\n  background-color: var(--agentation-color-green);\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  font-size: 0.75rem;\n}\n.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz.styles-module__pending___2IHLC {\n  background-color: var(--agentation-color-green);\n}\n.styles-module__marker___6sQrs.styles-module__hovered___ZgXIy {\n  background-color: var(--agentation-color-red);\n}\n\n.styles-module__renumber___nCTxD {\n  display: block;\n  animation: styles-module__renumberRoll___Wgbq3 0.2s ease-out;\n}\n\n@keyframes styles-module__renumberRoll___Wgbq3 {\n  0% {\n    transform: translateX(-40%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.styles-module__markerTooltip___aLJID {\n  position: absolute;\n  top: calc(100% + 10px);\n  left: 50%;\n  transform: translateX(-50%) scale(0.909);\n  z-index: 100002;\n  background: #1a1a1a;\n  padding: 8px 0.75rem;\n  border-radius: 0.75rem;\n  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  font-weight: 400;\n  color: #fff;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n  min-width: 120px;\n  max-width: 200px;\n  pointer-events: none;\n  cursor: default;\n}\n.styles-module__markerTooltip___aLJID.styles-module__enter___WFIki {\n  animation: styles-module__tooltipIn___0N31w 0.1s ease-out forwards;\n}\n\n.styles-module__markerQuote___FHmrz {\n  display: block;\n  font-size: 12px;\n  font-style: italic;\n  color: rgba(255, 255, 255, 0.6);\n  margin-bottom: 0.3125rem;\n  line-height: 1.4;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.styles-module__markerNote___QkrrS {\n  display: block;\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 1.4;\n  color: #fff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  padding-bottom: 2px;\n}\n\n.styles-module__markerHint___2iF-6 {\n  display: block;\n  font-size: 0.625rem;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.6);\n  margin-top: 0.375rem;\n  white-space: nowrap;\n}\n\n.styles-module__settingsPanel___OxX3Y {\n  position: absolute;\n  right: 5px;\n  bottom: calc(100% + 0.5rem);\n  z-index: 1;\n  overflow: hidden;\n  background: #1c1c1c;\n  border-radius: 1rem;\n  padding: 13px 0 16px;\n  min-width: 205px;\n  cursor: default;\n  opacity: 1;\n  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);\n  transition: background-color 0.25s ease, box-shadow 0.25s ease;\n}\n.styles-module__settingsPanel___OxX3Y::before, .styles-module__settingsPanel___OxX3Y::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 16px;\n  z-index: 2;\n  pointer-events: none;\n}\n.styles-module__settingsPanel___OxX3Y::before {\n  left: 0;\n  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);\n}\n.styles-module__settingsPanel___OxX3Y::after {\n  right: 0;\n  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);\n}\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsHeader___pwDY9,\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrand___0gJeM,\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrandSlash___uTG18,\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsVersion___TUcFq,\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsSection___m-YM2,\n.styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX,\n.styles-module__settingsPanel___OxX3Y .styles-module__cycleButton___FMKfw,\n.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY,\n.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz,\n.styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa,\n.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax,\n.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr,\n.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp,\n.styles-module__settingsPanel___OxX3Y .styles-module__themeToggle___2rUjA {\n  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;\n}\n.styles-module__settingsPanel___OxX3Y.styles-module__enter___WFIki {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  filter: blur(0px);\n  transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;\n}\n.styles-module__settingsPanel___OxX3Y.styles-module__exit___fyOJ0 {\n  opacity: 0;\n  transform: translateY(8px) scale(0.95);\n  filter: blur(5px);\n  pointer-events: none;\n  transition: opacity 0.1s ease, transform 0.1s ease, filter 0.1s ease;\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y {\n  background: #1a1a1a;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX {\n  color: rgba(255, 255, 255, 0.6);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12 {\n  color: rgba(255, 255, 255, 0.85);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa {\n  color: rgba(255, 255, 255, 0.85);\n}\n\n.styles-module__settingsPanelContainer___Xksv8 {\n  overflow: visible;\n  position: relative;\n  display: flex;\n  padding: 0 1rem;\n}\n\n.styles-module__settingsPage___6YfHH {\n  min-width: 100%;\n  flex-shrink: 0;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  transition-delay: 0s;\n  opacity: 1;\n}\n\n.styles-module__settingsPage___6YfHH.styles-module__slideLeft___Ps01J {\n  transform: translateX(-24px);\n  opacity: 0;\n  pointer-events: none;\n}\n\n.styles-module__automationsPage___uvCq6 {\n  position: absolute;\n  top: 0;\n  left: 24px;\n  width: 100%;\n  height: 100%;\n  padding: 3px 1rem 0;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  opacity: 0;\n  pointer-events: none;\n}\n\n.styles-module__automationsPage___uvCq6.styles-module__slideIn___4-qXe {\n  transform: translateX(-24px);\n  opacity: 1;\n  pointer-events: auto;\n}\n\n.styles-module__settingsNavLink___wCzJt {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  padding: 0;\n  border: none;\n  background: transparent;\n  font-family: inherit;\n  font-size: 0.8125rem;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.5);\n  cursor: pointer;\n  transition: color 0.15s ease;\n}\n.styles-module__settingsNavLink___wCzJt:hover {\n  color: rgba(255, 255, 255, 0.9);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt {\n  color: rgba(0, 0, 0, 0.5);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover {\n  color: rgba(0, 0, 0, 0.8);\n}\n.styles-module__settingsNavLink___wCzJt svg {\n  color: rgba(255, 255, 255, 0.4);\n  transition: color 0.15s ease;\n}\n.styles-module__settingsNavLink___wCzJt:hover svg {\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt svg {\n  color: rgba(0, 0, 0, 0.25);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover svg {\n  color: rgba(0, 0, 0, 0.8);\n}\n\n.styles-module__settingsNavLinkRight___ZWwhj {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.styles-module__mcpNavIndicator___cl9pO {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.styles-module__mcpNavIndicator___cl9pO.styles-module__connected___7c28g {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;\n}\n.styles-module__mcpNavIndicator___cl9pO.styles-module__connecting___uo-CW {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__mcpPulse___uNggr 1.5s ease-in-out infinite;\n}\n\n.styles-module__settingsBackButton___bIe2j {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  padding: 6px 0 12px 0;\n  margin: -6px 0 0.5rem 0;\n  border: none;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07);\n  border-radius: 0;\n  background: transparent;\n  font-family: inherit;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  letter-spacing: -0.15px;\n  color: #fff;\n  cursor: pointer;\n  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);\n}\n.styles-module__settingsBackButton___bIe2j svg {\n  opacity: 0.4;\n  flex-shrink: 0;\n  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);\n}\n.styles-module__settingsBackButton___bIe2j:hover {\n  border-bottom-color: rgba(255, 255, 255, 0.07);\n}\n.styles-module__settingsBackButton___bIe2j:hover svg {\n  opacity: 1;\n}\n[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j {\n  color: rgba(0, 0, 0, 0.85);\n  border-bottom-color: rgba(0, 0, 0, 0.08);\n}\n[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j:hover {\n  border-bottom-color: rgba(0, 0, 0, 0.08);\n}\n\n.styles-module__automationHeader___InP0r {\n  display: flex;\n  align-items: center;\n  gap: 0.125rem;\n  font-size: 0.8125rem;\n  font-weight: 400;\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__automationHeader___InP0r {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__automationDescription___NKlmo {\n  font-size: 0.6875rem;\n  font-weight: 300;\n  color: rgba(255, 255, 255, 0.5);\n  margin-top: 2px;\n  line-height: 14px;\n}\n[data-agentation-theme=light] .styles-module__automationDescription___NKlmo {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__learnMoreLink___8xv-x {\n  color: rgba(255, 255, 255, 0.8);\n  text-decoration: underline dotted;\n  text-decoration-color: rgba(255, 255, 255, 0.2);\n  text-underline-offset: 2px;\n  transition: color 0.15s ease;\n}\n.styles-module__learnMoreLink___8xv-x:hover {\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x {\n  color: rgba(0, 0, 0, 0.6);\n  text-decoration-color: rgba(0, 0, 0, 0.2);\n}\n[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x:hover {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__autoSendRow___UblX5 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.styles-module__autoSendLabel___icDc2 {\n  font-size: 0.6875rem;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.4);\n  transition: color 0.15s ease;\n}\n.styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {\n  color: #66b8ff;\n  color: color(display-p3 0.4 0.72 1);\n}\n[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2 {\n  color: rgba(0, 0, 0, 0.4);\n}\n[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {\n  color: var(--agentation-color-blue);\n}\n\n.styles-module__webhookUrlInput___2375C {\n  display: block;\n  width: 100%;\n  flex: 1;\n  min-height: 60px;\n  box-sizing: border-box;\n  margin-top: 11px;\n  padding: 8px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.03);\n  font-family: inherit;\n  font-size: 0.75rem;\n  font-weight: 400;\n  color: #fff;\n  outline: none;\n  resize: none;\n  user-select: text;\n  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;\n}\n.styles-module__webhookUrlInput___2375C::placeholder {\n  color: rgba(255, 255, 255, 0.3);\n}\n.styles-module__webhookUrlInput___2375C:focus {\n  border-color: rgba(255, 255, 255, 0.3);\n  background: rgba(255, 255, 255, 0.08);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C {\n  border-color: rgba(0, 0, 0, 0.1);\n  background: rgba(0, 0, 0, 0.03);\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C::placeholder {\n  color: rgba(0, 0, 0, 0.3);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C:focus {\n  border-color: rgba(0, 0, 0, 0.25);\n  background: rgba(0, 0, 0, 0.05);\n}\n\n.styles-module__settingsHeader___pwDY9 {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 24px;\n  margin-bottom: 0.5rem;\n  padding-bottom: 9px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.07);\n}\n\n.styles-module__settingsBrand___0gJeM {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  letter-spacing: -0.0094em;\n  color: #fff;\n  text-decoration: none;\n}\n\n.styles-module__settingsBrandSlash___uTG18 {\n  color: var(--agentation-color-accent);\n  transition: color 0.2s ease;\n}\n\n.styles-module__settingsVersion___TUcFq {\n  font-size: 11px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.4);\n  margin-left: auto;\n  letter-spacing: -0.0094em;\n}\n\n.styles-module__settingsSection___m-YM2 + .styles-module__settingsSection___m-YM2 {\n  margin-top: 0.5rem;\n  padding-top: 0.5rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n}\n.styles-module__settingsSection___m-YM2.styles-module__settingsSectionExtraPadding___jdhFV {\n  padding-top: calc(0.5rem + 4px);\n}\n\n.styles-module__settingsSectionGrow___h-5HZ {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n\n.styles-module__settingsRow___3sdhc {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 24px;\n}\n.styles-module__settingsRow___3sdhc.styles-module__settingsRowMarginTop___zA0Sp {\n  margin-top: 8px;\n}\n\n.styles-module__dropdownContainer___BVnxe {\n  position: relative;\n}\n\n.styles-module__dropdownButton___16NPz {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.25rem 0.5rem;\n  border: none;\n  border-radius: 0.375rem;\n  background: transparent;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: #fff;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n  letter-spacing: -0.0094em;\n}\n.styles-module__dropdownButton___16NPz:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.styles-module__dropdownButton___16NPz svg {\n  opacity: 0.6;\n}\n\n.styles-module__cycleButton___FMKfw {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0;\n  border: none;\n  background: transparent;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n  letter-spacing: -0.0094em;\n}\n[data-agentation-theme=light] .styles-module__cycleButton___FMKfw {\n  color: rgba(0, 0, 0, 0.85);\n}\n.styles-module__cycleButton___FMKfw:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n\n.styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {\n  color: rgba(255, 255, 255, 0.2);\n}\n[data-agentation-theme=light] .styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {\n  color: rgba(0, 0, 0, 0.2);\n}\n.styles-module__settingsRowDisabled___EgS0V .styles-module__toggleSwitch___l4Ygm {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n@keyframes styles-module__cycleTextIn___Q6zJf {\n  0% {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.styles-module__cycleButtonText___fD1LR {\n  display: inline-block;\n  animation: styles-module__cycleTextIn___Q6zJf 0.2s ease-out;\n}\n\n.styles-module__cycleDots___LWuoQ {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.styles-module__cycleDot___nPgLY {\n  width: 3px;\n  height: 3px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: scale(0.667);\n  transition: background-color 0.25s ease-out, transform 0.25s ease-out;\n}\n.styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {\n  background: #fff;\n  transform: scale(1);\n}\n[data-agentation-theme=light] .styles-module__cycleDot___nPgLY {\n  background: rgba(0, 0, 0, 0.2);\n}\n[data-agentation-theme=light] .styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {\n  background: rgba(0, 0, 0, 0.7);\n}\n\n.styles-module__dropdownMenu___k73ER {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 0.25rem);\n  background: #1a1a1a;\n  border-radius: 0.5rem;\n  padding: 0.25rem;\n  min-width: 120px;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);\n  z-index: 10;\n  animation: styles-module__scaleIn___c-r1K 0.15s ease-out;\n}\n\n.styles-module__dropdownItem___ylsLj {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  padding: 0.5rem 0.625rem;\n  border: none;\n  border-radius: 0.375rem;\n  background: transparent;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.85);\n  cursor: pointer;\n  text-align: left;\n  transition: background-color 0.15s ease, color 0.15s ease;\n  letter-spacing: -0.0094em;\n}\n.styles-module__dropdownItem___ylsLj:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n.styles-module__dropdownItem___ylsLj.styles-module__selected___OwRqP {\n  background: rgba(255, 255, 255, 0.12);\n  color: #fff;\n  font-weight: 600;\n}\n\n.styles-module__settingsLabel___8UjfX {\n  font-size: 0.8125rem;\n  font-weight: 400;\n  letter-spacing: -0.0094em;\n  color: rgba(255, 255, 255, 0.5);\n  display: flex;\n  align-items: center;\n  gap: 0.125rem;\n}\n[data-agentation-theme=light] .styles-module__settingsLabel___8UjfX {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__settingsLabelMarker___ewdtV {\n  padding-top: 3px;\n  margin-bottom: 10px;\n}\n\n.styles-module__settingsOptions___LyrBA {\n  display: flex;\n  gap: 0.25rem;\n}\n\n.styles-module__settingsOption___UNa12 {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.25rem;\n  padding: 0.375rem 0.5rem;\n  border: none;\n  border-radius: 0.375rem;\n  background: transparent;\n  font-size: 0.6875rem;\n  font-weight: 500;\n  color: rgba(0, 0, 0, 0.7);\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.styles-module__settingsOption___UNa12:hover {\n  background: rgba(0, 0, 0, 0.05);\n}\n.styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {\n  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);\n  color: var(--agentation-color-blue);\n}\n\n.styles-module__sliderContainer___ducXj {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.styles-module__slider___GLdxp {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 100%;\n  height: 4px;\n  background: rgba(255, 255, 255, 0.15);\n  border-radius: 2px;\n  outline: none;\n  cursor: pointer;\n}\n.styles-module__slider___GLdxp::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 14px;\n  height: 14px;\n  background: white;\n  border-radius: 50%;\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);\n}\n.styles-module__slider___GLdxp::-moz-range-thumb {\n  width: 14px;\n  height: 14px;\n  background: white;\n  border: none;\n  border-radius: 50%;\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);\n}\n.styles-module__slider___GLdxp:hover::-webkit-slider-thumb {\n  transform: scale(1.15);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);\n}\n.styles-module__slider___GLdxp:hover::-moz-range-thumb {\n  transform: scale(1.15);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);\n}\n\n.styles-module__sliderLabels___FhLDB {\n  display: flex;\n  justify-content: space-between;\n}\n\n.styles-module__sliderLabel___U8sPr {\n  font-size: 0.625rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.4);\n  cursor: pointer;\n  transition: color 0.15s ease;\n}\n.styles-module__sliderLabel___U8sPr:hover {\n  color: rgba(255, 255, 255, 0.7);\n}\n.styles-module__sliderLabel___U8sPr.styles-module__active___-zoN6 {\n  color: rgba(255, 255, 255, 0.9);\n}\n\n.styles-module__colorOptions___iHCNX {\n  display: flex;\n  gap: 0.5rem;\n  margin-top: 0.375rem;\n  margin-bottom: 1px;\n}\n\n.styles-module__colorOption___IodiY {\n  display: block;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  border: 2px solid transparent;\n  background-color: var(--swatch);\n  cursor: pointer;\n  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);\n}\n@supports (color: color(display-p3 0 0 0)) {\n  .styles-module__colorOption___IodiY {\n    background-color: var(--swatch-p3);\n  }\n}\n.styles-module__colorOption___IodiY:hover {\n  transform: scale(1.15);\n}\n.styles-module__colorOption___IodiY.styles-module__selected___OwRqP {\n  transform: scale(0.83);\n}\n\n.styles-module__colorOptionRing___U2xpo {\n  display: flex;\n  width: 24px;\n  height: 24px;\n  border: 2px solid transparent;\n  border-radius: 50%;\n  transition: border-color 0.3s ease;\n}\n.styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {\n  border-color: var(--swatch);\n}\n@supports (color: color(display-p3 0 0 0)) {\n  .styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {\n    border-color: var(--swatch-p3);\n  }\n}\n\n.styles-module__settingsToggle___fBrFn {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  cursor: pointer;\n}\n.styles-module__settingsToggle___fBrFn + .styles-module__settingsToggle___fBrFn {\n  margin-top: calc(0.5rem + 6px);\n}\n.styles-module__settingsToggle___fBrFn input[type=checkbox] {\n  position: absolute;\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.styles-module__settingsToggle___fBrFn.styles-module__settingsToggleMarginBottom___MZUyF {\n  margin-bottom: calc(0.5rem + 6px);\n}\n\n@keyframes styles-module__mcpPulse___uNggr {\n  0% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);\n  }\n  70% {\n    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);\n  }\n  100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);\n  }\n}\n@keyframes styles-module__mcpPulseError___fov9B {\n  0% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);\n  }\n  70% {\n    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);\n  }\n  100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);\n  }\n}\n.styles-module__mcpStatusDot___ibgkc {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.styles-module__mcpStatusDot___ibgkc.styles-module__connecting___uo-CW {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__mcpPulse___uNggr 1.5s infinite;\n}\n.styles-module__mcpStatusDot___ibgkc.styles-module__connected___7c28g {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;\n}\n.styles-module__mcpStatusDot___ibgkc.styles-module__disconnected___cHPxR {\n  background-color: var(--agentation-color-red);\n  animation: styles-module__mcpPulseError___fov9B 2s infinite;\n}\n\n.styles-module__drawCanvas___7cG9U {\n  position: fixed;\n  inset: 0;\n  z-index: 99996;\n  pointer-events: none !important;\n}\n.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6 {\n  pointer-events: auto !important;\n  cursor: crosshair !important;\n}\n.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6[data-stroke-hover] {\n  cursor: pointer !important;\n}\n\n.styles-module__dragSelection___kZLq2 {\n  position: fixed;\n  top: 0;\n  left: 0;\n  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 60%, transparent);\n  border-radius: 4px;\n  background-color: color-mix(in srgb, var(--agentation-color-green) 8%, transparent);\n  pointer-events: none;\n  z-index: 99997;\n  will-change: transform, width, height;\n  contain: layout style;\n}\n\n.styles-module__dragCount___KM90j {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background-color: var(--agentation-color-green);\n  color: white;\n  font-size: 0.875rem;\n  font-weight: 600;\n  padding: 0.25rem 0.5rem;\n  border-radius: 1rem;\n  min-width: 1.5rem;\n  text-align: center;\n}\n\n.styles-module__highlightsContainer___-0xzG {\n  position: fixed;\n  top: 0;\n  left: 0;\n  pointer-events: none;\n  z-index: 99996;\n}\n\n.styles-module__selectedElementHighlight___fyVlI {\n  position: fixed;\n  top: 0;\n  left: 0;\n  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 50%, transparent);\n  border-radius: 4px;\n  background: color-mix(in srgb, var(--agentation-color-green) 6%, transparent);\n  pointer-events: none;\n  will-change: transform, width, height;\n  contain: layout style;\n}\n\n[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma {\n  background: #fff;\n  color: rgba(0, 0, 0, 0.85);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);\n}\n[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {\n  background: #f5f5f5;\n}\n[data-agentation-theme=light] .styles-module__toggleContent___0yfyP {\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {\n  color: rgba(0, 0, 0, 0.5);\n}\n[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {\n  background: rgba(0, 0, 0, 0.06);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc {\n  color: rgba(0, 0, 0, 0.5);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {\n  background: rgba(0, 0, 0, 0.06);\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-active=true] {\n  color: var(--agentation-color-blue);\n  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-error=true] {\n  color: var(--agentation-color-red);\n  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {\n  color: var(--agentation-color-red);\n  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-auto-sync=true] {\n  color: var(--agentation-color-green);\n  background: transparent;\n}\n[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-failed=true] {\n  color: var(--agentation-color-red);\n  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);\n}\n[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9 {\n  background: #fff;\n  color: rgba(0, 0, 0, 0.85);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);\n}\n[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9::after {\n  background: #fff;\n}\n[data-agentation-theme=light] .styles-module__divider___c--s1 {\n  background: rgba(0, 0, 0, 0.1);\n}', et, ".styles-module__checkboxContainer___joqZk {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  position: relative;\n  border: 1px solid rgba(26, 26, 26, 0.2);\n  border-radius: 4px;\n  width: 14px;\n  height: 14px;\n  background-color: #fff;\n  transition: background-color 0.2s ease;\n}\n[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk {\n  border-color: rgba(255, 255, 255, 0.2);\n  background-color: #252525;\n}\n.styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {\n  background-color: #1a1a1a;\n}\n[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {\n  background-color: #fff;\n}\n\n.styles-module__checkboxInput___ECzzO {\n  position: absolute;\n  z-index: 1;\n  inset: -1px;\n  border-radius: inherit;\n  opacity: 0;\n  cursor: pointer;\n}\n\n.styles-module__checkboxCheck___fUXpr {\n  color: #fafafa;\n}\n[data-agentation-theme=dark] .styles-module__checkboxCheck___fUXpr {\n  color: #1a1a1a;\n}\n\n.styles-module__checkboxCheckPath___cDyh8 {\n  stroke-dasharray: 9.29px;\n  stroke-dashoffset: 9.29px;\n  color: #fafafa;\n  transition: stroke-dashoffset 0.1s ease;\n}\n[data-agentation-theme=dark] .styles-module__checkboxCheckPath___cDyh8 {\n  color: #1a1a1a;\n}\n.styles-module__checkboxContainer___joqZk[data-checked] .styles-module__checkboxCheckPath___cDyh8 {\n  transition-duration: 0.2s;\n  stroke-dashoffset: 0;\n}", '.styles-module__overlay___aWh-q svg[fill=none],\n.styles-module__rearrangeOverlay___-3R3t svg[fill=none] {\n  fill: none !important;\n}\n.styles-module__overlay___aWh-q svg[fill=none] :not([fill]),\n.styles-module__rearrangeOverlay___-3R3t svg[fill=none] :not([fill]) {\n  fill: none !important;\n}\n\n.styles-module__overlayExiting___iEmYr {\n  opacity: 0 !important;\n  transition: opacity 0.25s ease !important;\n  pointer-events: none !important;\n}\n\n.styles-module__overlay___aWh-q {\n  position: fixed;\n  inset: 0;\n  z-index: 99995;\n  pointer-events: auto;\n  cursor: default;\n  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;\n  --agd-stroke: rgba(59, 130, 246, 0.35);\n  --agd-fill: rgba(59, 130, 246, 0.06);\n  --agd-bar: rgba(59, 130, 246, 0.18);\n  --agd-bar-strong: rgba(59, 130, 246, 0.28);\n  --agd-text-3: rgba(255, 255, 255, 0.6);\n  --agd-surface: #fff;\n}\n.styles-module__overlay___aWh-q.styles-module__light___ORIft {\n  --agd-surface: #fff;\n}\n.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) {\n  --agd-surface: #141414;\n}\n.styles-module__overlay___aWh-q.styles-module__wireframe___itvQU {\n  --agd-stroke: rgba(249, 115, 22, 0.35);\n  --agd-fill: rgba(249, 115, 22, 0.06);\n  --agd-bar: rgba(249, 115, 22, 0.18);\n  --agd-bar-strong: rgba(249, 115, 22, 0.28);\n}\n.styles-module__overlay___aWh-q.styles-module__placing___45yD8 {\n  cursor: crosshair;\n}\n.styles-module__overlay___aWh-q.styles-module__passthrough___xaFeE {\n  pointer-events: none;\n}\n\n.styles-module__blankCanvas___t2Eue {\n  position: fixed;\n  inset: 0;\n  z-index: 99994;\n  background: #fff;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.25s ease;\n}\n.styles-module__blankCanvas___t2Eue.styles-module__visible___OKKqX {\n  opacity: var(--canvas-opacity, 1);\n  pointer-events: auto;\n}\n.styles-module__blankCanvas___t2Eue::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.08) 1px, transparent 1px);\n  background-size: 24px 24px;\n  background-position: 12px 12px;\n  pointer-events: none;\n  transition: opacity 0.2s ease;\n}\n.styles-module__blankCanvas___t2Eue.styles-module__gridActive___OZ-cf::after {\n  opacity: 1;\n  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.22) 1px, transparent 1px);\n}\n\n.styles-module__paletteHeader___-Q5gQ {\n  padding: 0 1rem 0.375rem;\n}\n\n.styles-module__paletteHeaderTitle___oHqZC {\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #fff;\n  letter-spacing: -0.0094em;\n}\n.styles-module__light___ORIft .styles-module__paletteHeaderTitle___oHqZC {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__paletteHeaderDesc___6i74T {\n  font-size: 0.6875rem;\n  font-weight: 300;\n  color: rgba(255, 255, 255, 0.45);\n  margin-top: 2px;\n  line-height: 14px;\n}\n.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T {\n  color: rgba(0, 0, 0, 0.45);\n}\n.styles-module__paletteHeaderDesc___6i74T a {\n  color: rgba(255, 255, 255, 0.8);\n  text-decoration: underline dotted;\n  text-decoration-color: rgba(255, 255, 255, 0.2);\n  text-underline-offset: 2px;\n  transition: color 0.15s ease;\n}\n.styles-module__paletteHeaderDesc___6i74T a:hover {\n  color: #fff;\n}\n.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a {\n  color: rgba(0, 0, 0, 0.6);\n  text-decoration-color: rgba(0, 0, 0, 0.2);\n}\n.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a:hover {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__wireframePurposeWrap___To-tS {\n  display: grid;\n  grid-template-rows: 1fr;\n  transition: grid-template-rows 0.2s ease, opacity 0.15s ease;\n  opacity: 1;\n}\n.styles-module__wireframePurposeWrap___To-tS.styles-module__collapsed___Ms9vS {\n  grid-template-rows: 0fr;\n  opacity: 0;\n}\n\n.styles-module__wireframePurposeInner___Lrahs {\n  overflow: hidden;\n}\n\n.styles-module__wireframePurposeInput___7EtBN {\n  display: block;\n  width: calc(100% - 2rem);\n  margin: 0.25rem 1rem 0.375rem;\n  padding: 0.375rem 0.5rem;\n  font-size: 0.8125rem;\n  font-family: inherit;\n  color: rgba(255, 255, 255, 0.85);\n  background: rgba(255, 255, 255, 0.03);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 0.375rem;\n  resize: none;\n  outline: none;\n  transition: border-color 0.15s ease;\n  letter-spacing: -0.0094em;\n}\n.styles-module__wireframePurposeInput___7EtBN::placeholder {\n  color: rgba(255, 255, 255, 0.3);\n}\n.styles-module__wireframePurposeInput___7EtBN:focus {\n  border-color: rgba(255, 255, 255, 0.3);\n  background: rgba(255, 255, 255, 0.05);\n}\n.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN {\n  color: rgba(0, 0, 0, 0.7);\n  background: rgba(0, 0, 0, 0.03);\n  border-color: rgba(0, 0, 0, 0.1);\n}\n.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN::placeholder {\n  color: rgba(0, 0, 0, 0.3);\n}\n.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN:focus {\n  border-color: rgba(0, 0, 0, 0.25);\n  background: rgba(0, 0, 0, 0.05);\n}\n\n.styles-module__canvasToggle___-QqSy {\n  width: calc(100% - 2rem);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.375rem;\n  margin: 0.25rem 1rem 0.25rem;\n  padding: 0.375rem 0.5rem;\n  border-radius: 0.5rem;\n  cursor: pointer;\n  border: 1px dashed rgba(255, 255, 255, 0.1);\n  background: transparent;\n  transition: background 0.15s ease, border-color 0.15s ease;\n}\n.styles-module__canvasToggle___-QqSy:hover {\n  background: rgba(255, 255, 255, 0.04);\n  border-color: rgba(255, 255, 255, 0.15);\n}\n.styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {\n  background: #f97316;\n  border-color: transparent;\n  border-style: solid;\n  box-shadow: none;\n}\n.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy {\n  border-color: rgba(0, 0, 0, 0.08);\n}\n.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy:hover {\n  background: rgba(0, 0, 0, 0.02);\n  border-color: rgba(0, 0, 0, 0.12);\n}\n.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {\n  background: #f97316;\n  border-color: transparent;\n  border-style: solid;\n  box-shadow: none;\n}\n\n.styles-module__canvasToggleIcon___7pJ82 {\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: rgba(255, 255, 255, 0.35);\n}\n.styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {\n  color: rgba(255, 255, 255, 0.85);\n}\n.styles-module__light___ORIft .styles-module__canvasToggleIcon___7pJ82 {\n  color: rgba(0, 0, 0, 0.25);\n}\n.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {\n  color: rgba(255, 255, 255, 0.85);\n}\n\n.styles-module__canvasToggleLabel___OanpY {\n  font-size: 0.8125rem;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.6);\n  letter-spacing: -0.0094em;\n}\n.styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {\n  color: #fff;\n}\n.styles-module__light___ORIft .styles-module__canvasToggleLabel___OanpY {\n  color: rgba(0, 0, 0, 0.5);\n}\n.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {\n  color: #fff;\n}\n\n.styles-module__placement___zcxv8 {\n  position: absolute;\n  border: 1.5px dashed rgba(59, 130, 246, 0.4);\n  border-radius: 6px;\n  background: rgba(59, 130, 246, 0.08);\n  cursor: grab;\n  transition: box-shadow 0.15s, border-color 0.15s, opacity 0.15s ease, transform 0.15s ease;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: auto;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);\n  animation: styles-module__placementEnter___TdRhf 0.25s cubic-bezier(0.34, 1.2, 0.64, 1);\n}\n.styles-module__placement___zcxv8:active {\n  cursor: grabbing;\n}\n.styles-module__placement___zcxv8:hover {\n  border-color: rgba(59, 130, 246, 0.5);\n  background: rgba(59, 130, 246, 0.1);\n  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.12);\n}\n.styles-module__placement___zcxv8.styles-module__selected___6yrp6 {\n  border-color: #3c82f7;\n  border-style: solid;\n  background: rgba(59, 130, 246, 0.1);\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);\n}\n.styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);\n}\n.styles-module__wireframe___itvQU .styles-module__placement___zcxv8 {\n  border-color: rgba(249, 115, 22, 0.4);\n  background: rgba(249, 115, 22, 0.08);\n}\n.styles-module__wireframe___itvQU .styles-module__placement___zcxv8:hover {\n  border-color: rgba(249, 115, 22, 0.5);\n  background: rgba(249, 115, 22, 0.1);\n  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.12);\n}\n.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6 {\n  border-color: #f97316;\n  background: rgba(249, 115, 22, 0.1);\n  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);\n}\n.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {\n  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);\n}\n.styles-module__placement___zcxv8.styles-module__dragging___le6KZ {\n  opacity: 0.85;\n  z-index: 50;\n}\n.styles-module__placement___zcxv8.styles-module__exiting___YrM8F {\n  opacity: 0;\n  transform: scale(0.97);\n  pointer-events: none;\n  animation: none;\n  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);\n}\n\n.styles-module__placementContent___f64A4 {\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n  pointer-events: none;\n}\n\n.styles-module__placementLabel___0KvWl {\n  position: absolute;\n  top: -18px;\n  left: 0;\n  font-size: 10px;\n  font-weight: 600;\n  color: rgba(59, 130, 246, 0.7);\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  text-shadow: 0 0 4px rgba(255, 255, 255, 0.8), 0 0 8px rgba(255, 255, 255, 0.5);\n}\n.styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {\n  color: #3c82f7;\n}\n.styles-module__wireframe___itvQU .styles-module__placementLabel___0KvWl {\n  color: rgba(249, 115, 22, 0.7);\n}\n.styles-module__wireframe___itvQU .styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {\n  color: #f97316;\n}\n\n.styles-module__placementAnnotation___78pTr {\n  position: absolute;\n  bottom: -18px;\n  left: 0;\n  right: 0;\n  font-weight: 450;\n  color: rgba(0, 0, 0, 0.5);\n  font-size: 10px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);\n  opacity: 0;\n  transform: translateY(-2px);\n  transition: opacity 0.2s ease, transform 0.2s ease;\n}\n.styles-module__placementAnnotation___78pTr.styles-module__annotationVisible___mrUyA {\n  opacity: 1;\n  transform: translateY(0);\n}\n\n.styles-module__sectionAnnotation___aUIs0 {\n  position: absolute;\n  bottom: -18px;\n  left: 0;\n  right: 0;\n  font-weight: 450;\n  color: rgba(59, 130, 246, 0.6);\n  font-size: 10px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);\n  opacity: 0;\n  transform: translateY(-2px);\n  transition: opacity 0.2s ease, transform 0.2s ease;\n}\n.styles-module__sectionAnnotation___aUIs0.styles-module__annotationVisible___mrUyA {\n  opacity: 1;\n  transform: translateY(0);\n}\n\n.styles-module__handle___Ikbxm {\n  position: absolute;\n  width: 8px;\n  height: 8px;\n  background: #fff;\n  border: 1.5px solid #3c82f7;\n  border-radius: 2px;\n  z-index: 12;\n  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.12);\n  opacity: 0;\n  transform: scale(0.3);\n  pointer-events: none;\n  will-change: opacity, transform;\n  transition: opacity 0.2s ease-out, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.styles-module__placement___zcxv8:hover .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:hover .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:hover .styles-module__handle___Ikbxm, .styles-module__placement___zcxv8:active .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:active .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:active .styles-module__handle___Ikbxm, .styles-module__selected___6yrp6 .styles-module__handle___Ikbxm {\n  opacity: 1;\n  transform: scale(1);\n  pointer-events: auto;\n}\n.styles-module__sectionOutline___s0hy- .styles-module__handle___Ikbxm {\n  border-color: inherit;\n}\n.styles-module__wireframe___itvQU .styles-module__handle___Ikbxm {\n  border-color: #f97316;\n}\n\n.styles-module__handleNw___4TMIj {\n  top: -4px;\n  left: -4px;\n  cursor: nw-resize;\n}\n\n.styles-module__handleNe___mnsTh {\n  top: -4px;\n  right: -4px;\n  cursor: ne-resize;\n}\n\n.styles-module__handleSe___oSFnk {\n  bottom: -4px;\n  right: -4px;\n  cursor: se-resize;\n}\n\n.styles-module__handleSw___pi--Z {\n  bottom: -4px;\n  left: -4px;\n  cursor: sw-resize;\n}\n\n.styles-module__handleN___aBA-Q,\n.styles-module__handleE___0hM5u,\n.styles-module__handleS___JjDRv,\n.styles-module__handleW___ERWGQ {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n.styles-module__edgeHandle___XxXdT {\n  position: absolute;\n  z-index: 11;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.styles-module__edgeHandle___XxXdT::after {\n  content: "";\n  position: absolute;\n  border-radius: 4px;\n  background: #3c82f7;\n}\n.styles-module__wireframe___itvQU .styles-module__edgeHandle___XxXdT::after {\n  background: #f97316;\n}\n.styles-module__edgeHandle___XxXdT::after {\n  opacity: 0;\n  transition: opacity 0.1s ease, transform 0.1s ease;\n  transform: scale(0.8);\n}\n.styles-module__edgeHandle___XxXdT:hover::after {\n  opacity: 0.85;\n  transform: scale(1);\n}\n.styles-module__edgeHandle___XxXdT svg {\n  position: relative;\n  z-index: 1;\n  opacity: 0;\n  transition: opacity 0.1s ease;\n  filter: drop-shadow(0 0 2px var(--agd-surface));\n}\n.styles-module__edgeHandle___XxXdT:hover svg {\n  opacity: 1;\n}\n\n.styles-module__edgeN___-JJDj,\n.styles-module__edgeS___66lMX {\n  left: 12px;\n  right: 12px;\n  height: 12px;\n  cursor: n-resize;\n}\n.styles-module__edgeN___-JJDj::after,\n.styles-module__edgeS___66lMX::after {\n  width: 24px;\n  height: 4px;\n}\n\n.styles-module__edgeN___-JJDj {\n  top: -6px;\n}\n\n.styles-module__edgeS___66lMX {\n  bottom: -6px;\n  cursor: s-resize;\n}\n\n.styles-module__edgeE___1bGDa,\n.styles-module__edgeW___lHQNo {\n  top: 12px;\n  bottom: 12px;\n  width: 12px;\n  cursor: e-resize;\n}\n.styles-module__edgeE___1bGDa::after,\n.styles-module__edgeW___lHQNo::after {\n  width: 4px;\n  height: 24px;\n}\n\n.styles-module__edgeE___1bGDa {\n  right: -6px;\n}\n\n.styles-module__edgeW___lHQNo {\n  left: -6px;\n  cursor: w-resize;\n}\n\n.styles-module__deleteButton___LkGCb {\n  position: absolute;\n  top: -8px;\n  right: -8px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.9);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(0, 0, 0, 0.08);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  color: rgba(0, 0, 0, 0.35);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 10px;\n  line-height: 1;\n  z-index: 15;\n  pointer-events: none;\n  opacity: 0;\n  transform: scale(0.8);\n  will-change: opacity, transform;\n  transition: opacity 0.2s ease-out, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.12s ease, color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;\n}\n.styles-module__placement___zcxv8:hover .styles-module__deleteButton___LkGCb, .styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-:hover .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO:hover .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb {\n  opacity: 1;\n  transform: scale(1);\n  pointer-events: auto;\n}\n.styles-module__deleteButton___LkGCb:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n  box-shadow: 0 1px 4px rgba(239, 68, 68, 0.3);\n  transform: scale(1.1);\n}\n.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb {\n  background: rgba(40, 40, 40, 0.9);\n  border-color: rgba(255, 255, 255, 0.1);\n  color: rgba(255, 255, 255, 0.5);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);\n}\n.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n\n.styles-module__drawBox___BrVAa {\n  position: fixed;\n  pointer-events: none;\n  z-index: 99996;\n  border: 2px solid #3c82f7;\n  border-radius: 6px;\n  background: rgba(59, 130, 246, 0.15);\n}\n\n.styles-module__selectBox___Iu8kB {\n  position: fixed;\n  pointer-events: none;\n  z-index: 99996;\n  border: 1px dashed #3c82f7;\n  background: rgba(59, 130, 246, 0.08);\n  border-radius: 2px;\n}\n\n.styles-module__sizeIndicator___7zJ4y {\n  position: fixed;\n  pointer-events: none;\n  z-index: 100001;\n  font-size: 10px;\n  color: #fff;\n  background: #3c82f7;\n  padding: 2px 6px;\n  border-radius: 4px;\n  white-space: nowrap;\n  font-weight: 500;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);\n}\n\n.styles-module__guideLine___DUQY2 {\n  pointer-events: none;\n  z-index: 100001;\n  background: #f0f;\n  opacity: 0.5;\n}\n\n.styles-module__dragPreview___onPbU {\n  position: fixed;\n  z-index: 100002;\n  pointer-events: none;\n  border: 1.5px dashed #3c82f7;\n  border-radius: 6px;\n  background: rgba(59, 130, 246, 0.1);\n  backdrop-filter: blur(8px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 9px;\n  font-weight: 600;\n  color: #3c82f7;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  box-shadow: 0 4px 16px rgba(59, 130, 246, 0.15);\n  transition: width 0.08s ease, height 0.08s ease, opacity 0.08s ease;\n}\n\n.styles-module__dragPreviewWireframe___jsg0G {\n  border-color: #f97316;\n  background: rgba(249, 115, 22, 0.1);\n  color: #f97316;\n  box-shadow: 0 4px 16px rgba(249, 115, 22, 0.15);\n}\n\n.styles-module__palette___C7iSH {\n  position: absolute;\n  right: 5px;\n  bottom: calc(100% + 0.5rem);\n  width: 256px;\n  overflow: hidden;\n  background: #1c1c1c;\n  border: none;\n  border-radius: 1rem;\n  padding: 13px 0 16px;\n  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);\n  z-index: 100001;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  cursor: default;\n  opacity: 0;\n  filter: blur(5px);\n}\n.styles-module__palette___C7iSH .styles-module__paletteItem___6TlnA,\n.styles-module__palette___C7iSH .styles-module__paletteItemLabel___6ncO4,\n.styles-module__palette___C7iSH .styles-module__paletteSectionTitle___PqnjX,\n.styles-module__palette___C7iSH .styles-module__paletteFooter___QYnAG {\n  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;\n}\n.styles-module__palette___C7iSH {\n  opacity: 0;\n  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);\n  transform-origin: var(--panel-origin, bottom right);\n  filter: blur(2px);\n  pointer-events: none;\n  visibility: hidden;\n  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);\n}\n.styles-module__palette___C7iSH[data-panel-present=true] {\n  visibility: visible;\n}\n.styles-module__palette___C7iSH[data-panel-open=true] {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  filter: blur(0);\n  pointer-events: auto;\n  transition-duration: 160ms;\n}\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__palette___C7iSH {\n    transition: none;\n    transform: none;\n    filter: none;\n  }\n}\n.styles-module__palette___C7iSH.styles-module__light___ORIft {\n  background: #fff;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);\n}\n\n.styles-module__paletteSection___V8DEA {\n  padding: 0 1rem;\n}\n.styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {\n  margin-top: 0.5rem;\n  padding-top: 0.5rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n}\n.styles-module__light___ORIft .styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {\n  border-top-color: rgba(0, 0, 0, 0.07);\n}\n\n.styles-module__paletteSectionTitle___PqnjX {\n  font-size: 0.6875rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.5);\n  letter-spacing: -0.0094em;\n  padding: 0 0 3px 3px;\n}\n.styles-module__light___ORIft .styles-module__paletteSectionTitle___PqnjX {\n  color: rgba(0, 0, 0, 0.4);\n}\n\n.styles-module__paletteItem___6TlnA {\n  width: 100%;\n  text-align: left;\n  background: transparent;\n  display: flex;\n  align-items: center;\n  gap: 0.375rem;\n  padding: 0.25rem 0.25rem;\n  margin-bottom: 1px;\n  border-radius: 0.375rem;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n  border: 1px solid transparent;\n  -webkit-user-select: none;\n  user-select: none;\n  min-height: 24px;\n}\n.styles-module__paletteItem___6TlnA:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {\n  background: #3c82f7;\n  border-color: transparent;\n}\n.styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {\n  background: #f97316;\n}\n.styles-module__light___ORIft .styles-module__paletteItem___6TlnA:hover {\n  background: rgba(0, 0, 0, 0.05);\n}\n.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {\n  background: #3c82f7;\n  border-color: transparent;\n}\n.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {\n  background: #f97316;\n}\n\n.styles-module__paletteItemIcon___0NPQK {\n  width: 20px;\n  height: 16px;\n  border-radius: 2px;\n  border: 1px dashed rgba(255, 255, 255, 0.15);\n  background: rgba(255, 255, 255, 0.04);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  overflow: hidden;\n  color: rgba(255, 255, 255, 0.45);\n}\n.styles-module__paletteItemIcon___0NPQK svg {\n  display: block;\n  width: 20px;\n  height: 16px;\n}\n.styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {\n  border-color: rgba(255, 255, 255, 0.3);\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n.styles-module__light___ORIft .styles-module__paletteItemIcon___0NPQK {\n  border-color: rgba(0, 0, 0, 0.12);\n  background: rgba(0, 0, 0, 0.02);\n  color: rgba(0, 0, 0, 0.4);\n}\n.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {\n  border-color: rgba(255, 255, 255, 0.3);\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n\n.styles-module__paletteItemLabel___6ncO4 {\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.85);\n  letter-spacing: -0.0094em;\n  line-height: 1;\n  min-width: 0;\n}\n.styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {\n  color: #fff;\n  font-weight: 600;\n}\n.styles-module__light___ORIft .styles-module__paletteItemLabel___6ncO4 {\n  color: rgba(0, 0, 0, 0.7);\n}\n.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {\n  color: #fff;\n  font-weight: 600;\n}\n\n.styles-module__placeScroll___7sClM {\n  max-height: 240px;\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding-top: 0.25rem;\n}\n.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF {\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px);\n  mask-image: linear-gradient(to bottom, transparent 0, black 32px);\n}\n.styles-module__placeScroll___7sClM.styles-module__fadeBottom___x3ShT {\n  -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);\n  mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);\n}\n.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF.styles-module__fadeBottom___x3ShT {\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);\n}\n.styles-module__placeScroll___7sClM::-webkit-scrollbar {\n  width: 3px;\n}\n.styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {\n  background: rgba(255, 255, 255, 0.12);\n  border-radius: 2px;\n}\n.styles-module__light___ORIft .styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {\n  background: rgba(0, 0, 0, 0.1);\n}\n\n.styles-module__paletteFooterWrap___71-fI {\n  display: grid;\n  grid-template-rows: 1fr;\n  transition: grid-template-rows 0.25s cubic-bezier(0.32, 0.72, 0, 1);\n}\n.styles-module__paletteFooterWrap___71-fI.styles-module__footerHidden___fJUik {\n  grid-template-rows: 0fr;\n}\n\n.styles-module__paletteFooterInnerContent___VC26h {\n  opacity: 1;\n  transform: translateY(0);\n  transition: opacity 0.15s ease, transform 0.15s ease;\n}\n.styles-module__footerHidden___fJUik .styles-module__paletteFooterInnerContent___VC26h {\n  opacity: 0;\n  transform: translateY(4px);\n}\n\n.styles-module__paletteFooterInner___dfylY {\n  overflow: hidden;\n}\n\n.styles-module__paletteFooter___QYnAG {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 24px;\n  padding: 0 1rem;\n  margin-top: 0.5rem;\n  padding-top: 0.5rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.07);\n}\n.styles-module__light___ORIft .styles-module__paletteFooter___QYnAG {\n  border-top-color: rgba(0, 0, 0, 0.07);\n}\n\n.styles-module__paletteFooterCount___D3Fia {\n  font-size: 0.8125rem;\n  font-weight: 400;\n  letter-spacing: -0.0094em;\n  color: rgba(255, 255, 255, 0.5);\n}\n.styles-module__light___ORIft .styles-module__paletteFooterCount___D3Fia {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__paletteFooterClear___ybBoa {\n  font-size: 0.8125rem;\n  font-weight: 400;\n  letter-spacing: -0.0094em;\n  color: rgba(255, 255, 255, 0.5);\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n  font-family: inherit;\n  transition: color 0.15s ease;\n}\n.styles-module__paletteFooterClear___ybBoa:hover {\n  color: rgba(255, 255, 255, 0.7);\n}\n.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa {\n  color: rgba(0, 0, 0, 0.5);\n}\n.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa:hover {\n  color: rgba(0, 0, 0, 0.6);\n}\n\n.styles-module__paletteFooterActions___fLzv8 {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n\n.styles-module__rollingWrap___S75jM {\n  display: inline-block;\n  overflow: hidden;\n  height: 1.15em;\n  position: relative;\n  vertical-align: bottom;\n}\n\n.styles-module__rollingNum___1RKDx {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\n\n.styles-module__exitUp___AFDRW {\n  animation: styles-module__numExitUp___FRQqx 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;\n}\n\n.styles-module__enterUp___CPlXb {\n  animation: styles-module__numEnterUp___2Yd-w 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;\n}\n\n.styles-module__exitDown___-1yAy {\n  animation: styles-module__numExitDown___xm5by 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;\n}\n\n.styles-module__enterDown___DDuFR {\n  animation: styles-module__numEnterDown___hpxBk 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;\n}\n\n@keyframes styles-module__numExitUp___FRQqx {\n  from {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  to {\n    transform: translateY(-110%);\n    opacity: 0;\n  }\n}\n@keyframes styles-module__numEnterUp___2Yd-w {\n  from {\n    transform: translateY(110%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes styles-module__numExitDown___xm5by {\n  from {\n    transform: translateY(0);\n    opacity: 1;\n  }\n  to {\n    transform: translateY(110%);\n    opacity: 0;\n  }\n}\n@keyframes styles-module__numEnterDown___hpxBk {\n  from {\n    transform: translateY(-110%);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.styles-module__rearrangeOverlay___-3R3t {\n  position: fixed;\n  inset: 0;\n  z-index: 99995;\n  pointer-events: none;\n  cursor: default;\n  -webkit-user-select: none;\n  user-select: none;\n  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;\n}\n\n.styles-module__hoverHighlight___8eT-v {\n  position: fixed;\n  pointer-events: none;\n  z-index: 99994;\n  border: 2px dashed rgba(59, 130, 246, 0.5);\n  border-radius: 4px;\n  background: rgba(59, 130, 246, 0.06);\n  animation: styles-module__highlightFadeIn___Lg7KY 0.12s ease;\n}\n\n.styles-module__sectionOutline___s0hy- {\n  position: fixed;\n  border: 2px solid;\n  border-radius: 4px;\n  cursor: grab;\n}\n.styles-module__sectionOutline___s0hy-:active {\n  cursor: grabbing;\n}\n.styles-module__sectionOutline___s0hy- {\n  transition: box-shadow 0.15s, border-color 0.3s, background-color 0.3s, border-style 0s;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: auto;\n  animation: styles-module__sectionEnter___-8BXT 0.2s ease;\n}\n.styles-module__sectionOutline___s0hy-:hover {\n  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 {\n  border-style: solid;\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);\n}\n.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6:hover {\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) {\n  border: 1.5px dashed rgba(150, 150, 150, 0.35);\n  background-color: transparent !important;\n  box-shadow: none;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover {\n  border-color: rgba(150, 150, 150, 0.6);\n  box-shadow: none;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionLabel___F80HQ {\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionLabel___F80HQ {\n  opacity: 1;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__movedBadge___s8z-q,\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionDimensions___RcJSL {\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionDimensions___RcJSL {\n  opacity: 1;\n}\n.styles-module__sectionOutline___s0hy-.styles-module__exiting___YrM8F {\n  opacity: 0;\n  transform: scale(0.97);\n  pointer-events: none;\n  animation: none;\n  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);\n}\n\n.styles-module__sectionLabel___F80HQ {\n  position: absolute;\n  top: 4px;\n  left: 4px;\n  font-size: 10px;\n  font-weight: 600;\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 4px;\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);\n  max-width: calc(100% - 8px);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.styles-module__movedBadge___s8z-q {\n  position: absolute;\n  bottom: 22px;\n  right: 4px;\n  font-size: 9px;\n  font-weight: 700;\n  color: #fff;\n  background: #22c55e;\n  padding: 2px 6px;\n  border-radius: 4px;\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);\n  opacity: 0;\n  transform: scale(0.8);\n  transition: opacity 0.15s ease, transform 0.15s ease;\n}\n.styles-module__movedBadge___s8z-q.styles-module__badgeVisible___npbdS {\n  opacity: 1;\n  transform: scale(1);\n  transition: opacity 0.2s cubic-bezier(0.34, 1.2, 0.64, 1), transform 0.2s cubic-bezier(0.34, 1.2, 0.64, 1);\n}\n\n.styles-module__resizedBadge___u51V8 {\n  background: #3c82f7;\n  bottom: 40px;\n}\n\n.styles-module__sectionDimensions___RcJSL {\n  position: absolute;\n  bottom: 4px;\n  right: 4px;\n  font-size: 9px;\n  font-weight: 500;\n  color: rgba(255, 255, 255, 0.7);\n  background: rgba(0, 0, 0, 0.5);\n  padding: 1px 5px;\n  border-radius: 3px;\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n}\n.styles-module__light___ORIft .styles-module__sectionDimensions___RcJSL {\n  color: rgba(0, 0, 0, 0.5);\n  background: rgba(255, 255, 255, 0.7);\n}\n\n.styles-module__wireframeNotice___4GJyB {\n  position: fixed;\n  bottom: 16px;\n  left: 24px;\n  z-index: 99995;\n  font-size: 9.5px;\n  font-weight: 400;\n  color: rgba(0, 0, 0, 0.4);\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  pointer-events: auto;\n  animation: styles-module__overlayFadeIn___aECVy 0.3s ease;\n  line-height: 1.5;\n  max-width: 280px;\n}\n\n.styles-module__wireframeOpacityRow___CJXzi {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n\n.styles-module__wireframeOpacityLabel___afkfT {\n  font-size: 9px;\n  font-weight: 500;\n  color: rgba(0, 0, 0, 0.32);\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n  -webkit-user-select: none;\n  user-select: none;\n}\n\n.styles-module__wireframeOpacitySlider___YcoEs {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 56px;\n  height: 4px;\n  background: rgba(0, 0, 0, 0.08);\n  border-radius: 2px;\n  outline: none;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background 0.15s ease;\n}\n.styles-module__wireframeOpacitySlider___YcoEs:hover {\n  background: rgba(0, 0, 0, 0.13);\n}\n.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #f97316;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb:hover {\n  background: rgb(88.0082041185%, 37.39404381%, 2.2663056855%);\n}\n.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-thumb {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #f97316;\n  border: none;\n  cursor: pointer;\n}\n.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-track {\n  background: rgba(0, 0, 0, 0.08);\n  height: 4px;\n  border-radius: 2px;\n}\n\n.styles-module__wireframeNoticeTitleRow___PJqyG {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  margin-bottom: 2px;\n}\n\n.styles-module__wireframeNoticeTitle___okr08 {\n  font-weight: 600;\n  color: rgba(0, 0, 0, 0.55);\n}\n\n.styles-module__wireframeNoticeDivider___PNKQ6 {\n  width: 1px;\n  height: 8px;\n  background: rgba(0, 0, 0, 0.12);\n  margin: 0 8px;\n  flex-shrink: 0;\n}\n\n.styles-module__wireframeStartOver___YFk-I {\n  font-size: 9.5px;\n  font-weight: 500;\n  color: rgba(0, 0, 0, 0.35);\n  cursor: pointer;\n  background: none;\n  border: none;\n  padding: 0;\n  font-family: inherit;\n  text-decoration: none;\n  transition: color 0.12s ease;\n  white-space: nowrap;\n}\n.styles-module__wireframeStartOver___YFk-I:hover {\n  color: rgba(0, 0, 0, 0.6);\n}\n\n.styles-module__ghostOutline___po-kO {\n  position: fixed;\n  border: 1.5px dashed rgba(59, 130, 246, 0.4);\n  border-radius: 4px;\n  background: rgba(59, 130, 246, 0.04);\n  cursor: grab;\n  opacity: 0.5;\n  -webkit-user-select: none;\n  user-select: none;\n  pointer-events: auto;\n  animation: styles-module__ghostEnter___EC3Mb 0.25s ease;\n  transition: box-shadow 0.15s, border-color 0.3s, opacity 0.25s;\n}\n.styles-module__ghostOutline___po-kO:active {\n  cursor: grabbing;\n}\n.styles-module__ghostOutline___po-kO:hover {\n  opacity: 0.7;\n  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.1), 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n.styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 {\n  opacity: 1;\n  border-style: solid;\n  border-width: 2px;\n  border-color: #3c82f7;\n  background: rgba(59, 130, 246, 0.08);\n  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);\n}\n.styles-module__ghostOutline___po-kO.styles-module__exiting___YrM8F {\n  opacity: 0;\n  transform: scale(0.97);\n  pointer-events: none;\n  animation: none;\n  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);\n}\n\n.styles-module__ghostBadge___tsQUK {\n  position: absolute;\n  bottom: calc(100% + 4px);\n  left: -1px;\n  font-size: 9px;\n  font-weight: 600;\n  color: rgba(59, 130, 246, 0.9);\n  background: rgba(59, 130, 246, 0.08);\n  border: 1px solid rgba(59, 130, 246, 0.2);\n  padding: 1px 5px;\n  border-radius: 3px;\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  letter-spacing: 0.02em;\n  line-height: 1.2;\n  animation: styles-module__badgeSlideIn___typJ7 0.2s ease both;\n}\n\n@keyframes styles-module__badgeSlideIn___typJ7 {\n  from {\n    opacity: 0;\n    transform: translateY(4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.styles-module__ghostBadgeExtra___6CVoD {\n  display: inline;\n  animation: styles-module__badgeExtraIn___i4W8F 0.2s ease both;\n}\n\n@keyframes styles-module__badgeExtraIn___i4W8F {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.styles-module__originalOutline___Y6DD1 {\n  position: fixed;\n  border: 1.5px dashed rgba(150, 150, 150, 0.3);\n  border-radius: 4px;\n  background: transparent;\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n  animation: styles-module__sectionEnter___-8BXT 0.2s ease;\n}\n\n.styles-module__originalLabel___HqI9g {\n  position: absolute;\n  top: 4px;\n  left: 4px;\n  font-size: 9px;\n  font-weight: 500;\n  color: rgba(150, 150, 150, 0.5);\n  padding: 1px 6px;\n  border-radius: 3px;\n  white-space: nowrap;\n  pointer-events: none;\n  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n  background: rgba(150, 150, 150, 0.08);\n}\n\n.styles-module__connectorSvg___Lovld {\n  position: fixed;\n  inset: 0;\n  width: 100vw;\n  height: 100vh;\n  pointer-events: none;\n  z-index: 99996;\n}\n\n.styles-module__connectorLine___XeWh- {\n  transition: opacity 0.2s ease;\n  animation: styles-module__connectorDraw___8sK5I 0.3s ease both;\n}\n\n.styles-module__connectorDot___yvf7C {\n  transform-box: fill-box;\n  transform-origin: center;\n  animation: styles-module__connectorDotIn___NwTUq 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both;\n}\n\n@keyframes styles-module__connectorDraw___8sK5I {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes styles-module__connectorDotIn___NwTUq {\n  from {\n    transform: scale(0);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.styles-module__connectorExiting___2lLOs {\n  animation: styles-module__connectorOut___5QoPl 0.2s ease forwards;\n}\n.styles-module__connectorExiting___2lLOs .styles-module__connectorDot___yvf7C {\n  animation: styles-module__connectorDotOut___FEq7e 0.2s ease forwards;\n}\n\n@keyframes styles-module__connectorOut___5QoPl {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n@keyframes styles-module__connectorDotOut___FEq7e {\n  from {\n    transform: scale(1);\n    opacity: 1;\n  }\n  to {\n    transform: scale(0);\n    opacity: 0;\n  }\n}\n@keyframes styles-module__placementEnter___TdRhf {\n  from {\n    opacity: 0;\n    transform: scale(0.85);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__sectionEnter___-8BXT {\n  from {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__highlightFadeIn___Lg7KY {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes styles-module__overlayFadeIn___aECVy {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes styles-module__ghostEnter___EC3Mb {\n  from {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n  to {\n    opacity: 0.6;\n    transform: scale(1);\n  }\n}\n.styles-module__canvasToggle___-QqSy:focus-visible,\n.styles-module__paletteItem___6TlnA:focus-visible {\n  outline: 2px solid var(--agentation-color-accent);\n  outline-offset: -2px;\n}', ".styles-module__tooltip___mcXL2 {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  cursor: help;\n}\n\n.styles-module__tooltipIcon___Nq2nD {\n  transform: translateY(0.5px);\n  color: #fff;\n  opacity: 0.2;\n  transition: opacity 0.15s ease;\n  will-change: transform;\n}\n.styles-module__tooltip___mcXL2:hover .styles-module__tooltipIcon___Nq2nD {\n  opacity: 0.5;\n}\n[data-agentation-theme=light] .styles-module__tooltipIcon___Nq2nD {\n  color: #000;\n}", ec, "@keyframes styles-module__markerIn___x4G8D {\n  0% {\n    opacity: 0;\n    transform: translate(-50%, -50%) scale(0.3);\n  }\n  100% {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n@keyframes styles-module__markerOut___6VhQN {\n  0% {\n    opacity: 1;\n    transform: translate(-50%, -50%) scale(1);\n  }\n  100% {\n    opacity: 0;\n    transform: translate(-50%, -50%) scale(0.3);\n  }\n}\n@keyframes styles-module__renumberRoll___akV9B {\n  0% {\n    transform: translateX(-40%);\n    opacity: 0;\n  }\n  100% {\n    transform: translateX(0);\n    opacity: 1;\n  }\n}\n.styles-module__marker___9CKF7 {\n  padding: 0;\n  border: 0;\n  box-sizing: border-box;\n  font-family: inherit;\n  line-height: 1;\n  text-align: center;\n  appearance: none;\n  position: absolute;\n  width: 22px;\n  height: 22px;\n  background: var(--agentation-color-blue);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 0.6875rem;\n  font-weight: 600;\n  transform: translate(-50%, -50%) scale(1);\n  opacity: 1;\n  cursor: pointer;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);\n  -webkit-user-select: none;\n  user-select: none;\n  will-change: transform, opacity;\n  contain: layout style;\n  z-index: 1;\n}\n.styles-module__marker___9CKF7 > * {\n  pointer-events: none;\n}\n.styles-module__marker___9CKF7:focus-visible {\n  outline: 2px solid var(--agentation-color-accent);\n  outline-offset: 3px;\n}\n.styles-module__marker___9CKF7:hover, .styles-module__marker___9CKF7:focus-visible, .styles-module__marker___9CKF7.styles-module__previewVisible___imMag {\n  z-index: 2;\n}\n.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq) {\n  transition: background-color 0.15s ease, transform 0.1s ease, z-index 0s 0.1s;\n}\n.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):focus-visible, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq).styles-module__previewVisible___imMag {\n  transition-delay: 0s;\n}\n.styles-module__marker___9CKF7.styles-module__enter___8kI3q {\n  animation: styles-module__markerIn___x4G8D 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n.styles-module__marker___9CKF7.styles-module__confirm___BtMvq {\n  animation: styles-module__markerConfirm___RT4Sk 220ms ease-out both;\n}\n.styles-module__marker___9CKF7.styles-module__exit___KBdR3 {\n  animation: styles-module__markerOut___6VhQN 0.2s ease-out both;\n  pointer-events: none;\n}\n.styles-module__marker___9CKF7.styles-module__clearing___8rM7K {\n  animation: styles-module__markerOut___6VhQN 0.15s ease-out both;\n  pointer-events: none;\n}\n.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover {\n  transform: translate(-50%, -50%) scale(1.1);\n}\n.styles-module__marker___9CKF7.styles-module__pending___BiY-U {\n  background-color: var(--agentation-color-blue);\n  cursor: default;\n}\n.styles-module__marker___9CKF7.styles-module__pending___BiY-U.styles-module__exit___KBdR3 {\n  animation-duration: 150ms;\n}\n.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC {\n  background-color: var(--agentation-color-green);\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  font-size: 0.75rem;\n}\n.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC.styles-module__pending___BiY-U {\n  background-color: var(--agentation-color-green);\n}\n.styles-module__marker___9CKF7.styles-module__hovered___-mg2N {\n  background-color: var(--agentation-color-red);\n}\n\n.styles-module__renumber___16lvD {\n  display: block;\n  animation: styles-module__renumberRoll___akV9B 0.2s ease-out;\n}\n\n@keyframes styles-module__markerConfirm___RT4Sk {\n  0% {\n    transform: translate(-50%, -50%) scale(1);\n  }\n  25% {\n    transform: translate(-50%, -50%) scale(0.94);\n  }\n  65% {\n    transform: translate(-50%, -50%) scale(1.06);\n  }\n  100% {\n    transform: translate(-50%, -50%) scale(1);\n  }\n}\n.styles-module__number___1JFu9 {\n  display: block;\n}\n\n.styles-module__numberGlyph___qchdk {\n  display: block;\n  opacity: 1;\n  transform: translateY(0);\n  filter: blur(0);\n  transition: opacity 140ms ease-out, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), filter 140ms ease-out;\n}\n\n.styles-module__actionGlyph___AFRt0 {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  opacity: 0;\n  transform: translateY(2px) scale(0.8) rotate(-12deg);\n  filter: blur(1px);\n  transition: opacity 120ms ease-out, transform 160ms cubic-bezier(0.22, 1, 0.36, 1), filter 120ms ease-out;\n}\n\n.styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk {\n  opacity: 0;\n  transform: translateY(-2px) scale(0.8);\n  filter: blur(1px);\n}\n.styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {\n  opacity: 1;\n  transform: translateY(0) scale(1) rotate(0);\n  filter: blur(0);\n}\n\n.styles-module__plus___xslMP {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  opacity: 0;\n  transform: rotate(-90deg) scale(0.6);\n  filter: blur(1px);\n  transition: opacity 100ms ease-out, transform 140ms ease-out, filter 100ms ease-out;\n  pointer-events: none;\n}\n\n.styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk {\n  opacity: 0;\n  transform: translateY(5px);\n  filter: blur(2px);\n}\n.styles-module__pending___BiY-U .styles-module__plus___xslMP {\n  opacity: 1;\n  transform: rotate(0) scale(1);\n  filter: blur(0);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__marker___9CKF7.styles-module__enter___8kI3q, .styles-module__marker___9CKF7.styles-module__exit___KBdR3, .styles-module__marker___9CKF7.styles-module__clearing___8rM7K, .styles-module__marker___9CKF7.styles-module__confirm___BtMvq {\n    animation-duration: 1ms;\n    animation-delay: 0ms !important;\n  }\n  .styles-module__numberGlyph___qchdk, .styles-module__actionGlyph___AFRt0, .styles-module__plus___xslMP {\n    transition: opacity 100ms ease-out;\n    transform: none;\n    filter: none;\n  }\n  .styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk, .styles-module__pending___BiY-U .styles-module__plus___xslMP,\n  .styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk, .styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {\n    transform: none;\n    filter: none;\n  }\n}", ".styles-module__surface___7qnpJ {\n  padding: 0;\n  width: var(--preview-width, 200px);\n  max-width: calc(100vw - 24px);\n  overflow: auto;\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  border-radius: 12px;\n  z-index: inherit;\n  will-change: auto;\n  transform: translateX(-50%);\n  transition: left 200ms cubic-bezier(0.2, 0.8, 0.2, 1), top 200ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), width 200ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 100ms ease-out, visibility 0s 200ms;\n}\n.styles-module__surface___7qnpJ[data-positioning] {\n  transition: none;\n}\n.styles-module__surface___7qnpJ[data-direct-entry] *, .styles-module__surface___7qnpJ[data-direct-entry] *::before, .styles-module__surface___7qnpJ[data-direct-entry] *::after {\n  transition: none !important;\n}\n.styles-module__surface___7qnpJ[data-state=preview], .styles-module__surface___7qnpJ[data-state=edit] {\n  opacity: 1;\n  visibility: visible;\n  transition-delay: 0s;\n}\n.styles-module__surface___7qnpJ[data-state=edit], .styles-module__surface___7qnpJ[data-annotation-popup][data-state=hidden] {\n  width: 280px;\n  border-radius: 16px;\n}\n.styles-module__surface___7qnpJ[data-state=edit] {\n  pointer-events: auto;\n}\n.styles-module__surface___7qnpJ[data-state=preview] {\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n}\n[data-agentation-theme=light] .styles-module__surface___7qnpJ[data-state=preview] {\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__surface___7qnpJ {\n    transition: opacity 100ms ease-out, visibility 0s 100ms;\n  }\n}", ".styles-module__container___w8eAF {\n  display: flex;\n  align-items: center;\n  height: 24px;\n}\n\n.styles-module__label___J5mxE {\n  padding-inline: 8px 2px;\n  line-height: 20px;\n  font-size: 13px;\n  letter-spacing: -0.15px;\n  color: rgba(26, 26, 26, 0.5);\n  -webkit-user-select: none;\n  user-select: none;\n  cursor: pointer;\n}\n[data-agentation-theme=dark] .styles-module__label___J5mxE {\n  color: rgba(255, 255, 255, 0.5);\n}", '@keyframes styles-module__cycleTextIn___VBNTi {\n  0% {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes styles-module__scaleIn___QpQ8E {\n  from {\n    opacity: 0;\n    transform: scale(0.85);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes styles-module__mcpPulse___5Q3Jj {\n  0% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);\n  }\n  70% {\n    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);\n  }\n  100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);\n  }\n}\n@keyframes styles-module__mcpPulseError___VHxhx {\n  0% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);\n  }\n  70% {\n    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);\n  }\n  100% {\n    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);\n  }\n}\n@keyframes styles-module__themeIconIn___qUWMV {\n  0% {\n    opacity: 0;\n    transform: scale(0.8) rotate(-30deg);\n  }\n  100% {\n    opacity: 1;\n    transform: scale(1) rotate(0deg);\n  }\n}\n.styles-module__settingsPanel___qNkn- :where(button, a, input, select, textarea):focus-visible {\n  outline: 2px solid var(--agentation-color-accent);\n  outline-offset: 2px;\n}\n.styles-module__settingsPanel___qNkn- {\n  position: absolute;\n  right: 5px;\n  bottom: calc(100% + 0.5rem);\n  z-index: 1;\n  overflow: hidden;\n  background: #1c1c1c;\n  border-radius: 16px;\n  padding: 12px 0;\n  width: 253px;\n  max-width: calc(100vw - 20px);\n  cursor: default;\n  opacity: 1;\n  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);\n  transition: background-color 0.25s ease, box-shadow 0.25s ease;\n}\n.styles-module__settingsPanel___qNkn-::before, .styles-module__settingsPanel___qNkn-::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  width: 16px;\n  z-index: 2;\n  pointer-events: none;\n}\n.styles-module__settingsPanel___qNkn-::before {\n  left: 0;\n  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);\n}\n.styles-module__settingsPanel___qNkn-::after {\n  right: 0;\n  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);\n}\n.styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP,\n.styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM,\n.styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9,\n.styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4,\n.styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ,\n.styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3,\n.styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY,\n.styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8,\n.styles-module__settingsPanel___qNkn- .styles-module__sliderLabel___6K5v1,\n.styles-module__settingsPanel___qNkn- .styles-module__slider___v5z-c,\n.styles-module__settingsPanel___qNkn- .styles-module__themeToggle___3imlT {\n  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;\n}\n.styles-module__settingsPanel___qNkn- {\n  opacity: 0;\n  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);\n  transform-origin: var(--panel-origin, bottom right);\n  filter: blur(2px);\n  pointer-events: none;\n  visibility: hidden;\n  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);\n}\n.styles-module__settingsPanel___qNkn-[data-panel-present=true] {\n  visibility: visible;\n}\n.styles-module__settingsPanel___qNkn-[data-panel-open=true] {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n  filter: blur(0);\n  pointer-events: auto;\n  transition-duration: 160ms;\n}\n@media (prefers-reduced-motion: reduce) {\n  .styles-module__settingsPanel___qNkn- {\n    transition: none;\n    transform: none;\n    filter: none;\n  }\n}\n.styles-module__settingsPanel___qNkn-.styles-module__below___Vpv-k {\n  --panel-offset-y: -4px;\n  --panel-origin: top right;\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- {\n  background: #1a1a1a;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {\n  color: rgba(255, 255, 255, 0.6);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH- {\n  color: rgba(255, 255, 255, 0.85);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-.styles-module__selected___k1-Vq {\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n}\n\n.styles-module__settingsPanelContainer___5it-H {\n  overflow: visible;\n  position: relative;\n  display: flex;\n  padding: 0 16px;\n}\n\n.styles-module__settingsPage___BMn-3 {\n  min-width: 100%;\n  flex-basis: 0;\n  flex-shrink: 0;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  transition-delay: 0s;\n  opacity: 1;\n}\n\n.styles-module__settingsPage___BMn-3.styles-module__slideLeft___qUvW4 {\n  transform: translateX(-24px);\n  opacity: 0;\n  pointer-events: none;\n}\n\n.styles-module__automationsPage___N7By0 {\n  position: absolute;\n  top: 0;\n  left: 24px;\n  width: 100%;\n  height: 100%;\n  padding: 0 16px 4px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  opacity: 0;\n  pointer-events: none;\n}\n\n.styles-module__automationsPage___N7By0.styles-module__slideIn___uXDSu {\n  transform: translateX(-24px);\n  opacity: 1;\n  pointer-events: auto;\n}\n\n.styles-module__settingsHeader___Fn1DP {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  height: 24px;\n}\n\n.styles-module__settingsBrand___OoKlM {\n  display: flex;\n  align-items: center;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  letter-spacing: -0.0094em;\n  color: #bbb;\n  text-decoration: none;\n}\n\n.styles-module__settingsVersion___rXmL9 {\n  font-size: 11px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.4);\n  margin-left: 6px;\n  letter-spacing: -0.0094em;\n}\n\n.styles-module__themeToggle___3imlT {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  margin-left: auto;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.4);\n  transition: background-color 0.15s ease, color 0.15s ease;\n  cursor: pointer;\n}\n.styles-module__themeToggle___3imlT:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: rgba(255, 255, 255, 0.8);\n}\n[data-agentation-theme=light] .styles-module__themeToggle___3imlT {\n  color: rgba(0, 0, 0, 0.4);\n}\n[data-agentation-theme=light] .styles-module__themeToggle___3imlT:hover {\n  background: rgba(0, 0, 0, 0.06);\n  color: rgba(0, 0, 0, 0.7);\n}\n\n.styles-module__themeIconWrapper___pyaYa {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  width: 20px;\n  height: 20px;\n}\n\n.styles-module__themeIcon___w7lAm {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  animation: styles-module__themeIconIn___qUWMV 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;\n}\n\n.styles-module__settingsSectionGrow___eZTRw {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n\n.styles-module__settingsRow___y-tDE {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 24px;\n}\n.styles-module__settingsRow___y-tDE.styles-module__settingsRowMarginTop___uLpGb {\n  margin-top: 8px;\n}\n\n.styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {\n  color: rgba(255, 255, 255, 0.2);\n}\n[data-agentation-theme=light] .styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {\n  color: rgba(0, 0, 0, 0.2);\n}\n\n.styles-module__settingsLabel___VCVOQ {\n  display: flex;\n  align-items: center;\n  column-gap: 2px;\n  line-height: 20px;\n  font-size: 13px;\n  font-weight: 400;\n  letter-spacing: -0.15px;\n  color: rgba(255, 255, 255, 0.5);\n}\n[data-agentation-theme=light] .styles-module__settingsLabel___VCVOQ {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__cycleButton___XMBx3 {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0;\n  border: none;\n  background: transparent;\n  font-size: 0.8125rem;\n  font-weight: 500;\n  color: #fff;\n  cursor: pointer;\n  letter-spacing: -0.0094em;\n}\n[data-agentation-theme=light] .styles-module__cycleButton___XMBx3 {\n  color: rgba(0, 0, 0, 0.85);\n}\n.styles-module__cycleButton___XMBx3:disabled {\n  opacity: 0.35;\n  cursor: not-allowed;\n}\n\n.styles-module__cycleButtonText___mbbnD {\n  display: inline-block;\n  animation: styles-module__cycleTextIn___VBNTi 0.2s ease-out;\n}\n\n.styles-module__cycleDots___ehp6i {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.styles-module__cycleDot___zgSXY {\n  width: 3px;\n  height: 3px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.3);\n  transform: scale(0.667);\n  transition: background-color 0.25s ease-out, transform 0.25s ease-out;\n}\n.styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {\n  background: #fff;\n  transform: scale(1);\n}\n[data-agentation-theme=light] .styles-module__cycleDot___zgSXY {\n  background: rgba(0, 0, 0, 0.2);\n}\n[data-agentation-theme=light] .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {\n  background: rgba(0, 0, 0, 0.7);\n}\n\n.styles-module__colorOptions___pbxZx {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 6px;\n  height: 26px;\n}\n\n.styles-module__colorOption___Co955 {\n  padding: 0;\n  position: relative;\n  border-radius: 50%;\n  width: 20px;\n  height: 20px;\n  background-color: #fff;\n  cursor: pointer;\n}\n[data-agentation-theme=dark] .styles-module__colorOption___Co955 {\n  background-color: #1a1a1a;\n}\n.styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  background-color: var(--swatch);\n  transition: opacity 0.2s, transform 0.2s;\n}\n@supports (color: color(display-p3 0 0 0)) {\n  .styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {\n    --color: var(--swatch-p3);\n  }\n}\n.styles-module__colorOption___Co955::after {\n  z-index: -1;\n  transform: scale(1.2);\n  opacity: 0;\n}\n.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::before {\n  transform: scale(0.8);\n}\n.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::after {\n  opacity: 1;\n}\n\n.styles-module__settingsNavLink___uYIwM {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  height: 24px;\n  padding: 0;\n  border: none;\n  background: transparent;\n  font-family: inherit;\n  line-height: 20px;\n  font-size: 13px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.5);\n  transition: color 0.15s ease;\n  cursor: pointer;\n}\n.styles-module__settingsNavLink___uYIwM:hover {\n  color: rgba(255, 255, 255, 0.9);\n}\n.styles-module__settingsNavLink___uYIwM svg {\n  color: rgba(255, 255, 255, 0.4);\n  transition: color 0.15s ease;\n}\n.styles-module__settingsNavLink___uYIwM:hover svg {\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM {\n  color: rgba(0, 0, 0, 0.5);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover {\n  color: rgba(0, 0, 0, 0.8);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM svg {\n  color: rgba(0, 0, 0, 0.25);\n}\n[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover svg {\n  color: rgba(0, 0, 0, 0.8);\n}\n\n.styles-module__settingsNavLinkRight___XBUzC {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.styles-module__settingsBackButton___fflll {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  height: 24px;\n  border: none;\n  background: transparent;\n  font-family: inherit;\n  line-height: 20px;\n  font-size: 13px;\n  font-weight: 500;\n  letter-spacing: -0.15px;\n  color: #fff;\n  cursor: pointer;\n  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);\n}\n.styles-module__settingsBackButton___fflll svg {\n  opacity: 0.4;\n  flex-shrink: 0;\n  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);\n}\n.styles-module__settingsBackButton___fflll:hover svg {\n  opacity: 1;\n}\n[data-agentation-theme=light] .styles-module__settingsBackButton___fflll {\n  color: rgba(0, 0, 0, 0.85);\n  border-bottom-color: rgba(0, 0, 0, 0.08);\n}\n\n.styles-module__automationHeader___Avra9 {\n  display: flex;\n  align-items: center;\n  gap: 0.125rem;\n  font-size: 0.8125rem;\n  font-weight: 400;\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__automationHeader___Avra9 {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__automationDescription___vFTmJ {\n  font-size: 0.6875rem;\n  font-weight: 300;\n  color: rgba(255, 255, 255, 0.5);\n  margin-top: 2px;\n  line-height: 14px;\n}\n[data-agentation-theme=light] .styles-module__automationDescription___vFTmJ {\n  color: rgba(0, 0, 0, 0.5);\n}\n\n.styles-module__learnMoreLink___cG7OI {\n  color: rgba(255, 255, 255, 0.8);\n  text-decoration-line: underline;\n  text-decoration-style: dotted;\n  text-decoration-color: rgba(255, 255, 255, 0.2);\n  text-underline-offset: 2px;\n  transition: color 0.15s ease;\n}\n.styles-module__learnMoreLink___cG7OI:hover {\n  color: #fff;\n}\n[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI {\n  color: rgba(0, 0, 0, 0.6);\n  text-decoration-color: rgba(0, 0, 0, 0.2);\n}\n[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI:hover {\n  color: rgba(0, 0, 0, 0.85);\n}\n\n.styles-module__autoSendContainer___VpkXk {\n  display: flex;\n  align-items: center;\n}\n\n.styles-module__autoSendLabel___ngNdC {\n  padding-inline-end: 8px;\n  font-size: 11px;\n  font-weight: 400;\n  color: rgba(255, 255, 255, 0.4);\n  transition: color 0.15s, opacity 0.15s;\n  cursor: pointer;\n}\n.styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {\n  color: #66b8ff;\n  color: color(display-p3 0.4 0.72 1);\n}\n[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC {\n  color: rgba(0, 0, 0, 0.4);\n}\n[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {\n  color: var(--agentation-color-blue);\n}\n.styles-module__autoSendLabel___ngNdC.styles-module__disabled___9AZYS {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n\n.styles-module__mcpStatusDot___8AMxP {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.styles-module__mcpStatusDot___8AMxP.styles-module__connecting___QEO1r {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__mcpPulse___5Q3Jj 1.5s infinite;\n}\n.styles-module__mcpStatusDot___8AMxP.styles-module__connected___WyFkx {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;\n}\n.styles-module__mcpStatusDot___8AMxP.styles-module__disconnected___mvmvQ {\n  background-color: var(--agentation-color-red);\n  animation: styles-module__mcpPulseError___VHxhx 2s infinite;\n}\n\n.styles-module__mcpNavIndicator___auBHI {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  flex-shrink: 0;\n}\n.styles-module__mcpNavIndicator___auBHI.styles-module__connected___WyFkx {\n  background-color: var(--agentation-color-green);\n  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;\n}\n.styles-module__mcpNavIndicator___auBHI.styles-module__connecting___QEO1r {\n  background-color: var(--agentation-color-yellow);\n  animation: styles-module__mcpPulse___5Q3Jj 1.5s ease-in-out infinite;\n}\n\n.styles-module__webhookUrlInput___WDDDC {\n  display: block;\n  width: 100%;\n  flex: 1;\n  min-height: 60px;\n  box-sizing: border-box;\n  margin-top: 11px;\n  padding: 8px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.03);\n  font-family: inherit;\n  font-size: 0.75rem;\n  font-weight: 400;\n  color: #fff;\n  outline: none;\n  resize: none;\n  user-select: text;\n  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;\n}\n.styles-module__webhookUrlInput___WDDDC::placeholder {\n  color: rgba(255, 255, 255, 0.3);\n}\n.styles-module__webhookUrlInput___WDDDC:focus {\n  border-color: rgba(255, 255, 255, 0.3);\n  background: rgba(255, 255, 255, 0.08);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC {\n  border-color: rgba(0, 0, 0, 0.1);\n  background: rgba(0, 0, 0, 0.03);\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC::placeholder {\n  color: rgba(0, 0, 0, 0.3);\n}\n[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC:focus {\n  border-color: rgba(0, 0, 0, 0.25);\n  background: rgba(0, 0, 0, 0.05);\n}\n\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- {\n  background: #fff;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::before {\n  background: linear-gradient(to right, #fff 0%, transparent 100%);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::after {\n  background: linear-gradient(to left, #fff 0%, transparent 100%);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP {\n  border-bottom-color: rgba(0, 0, 0, 0.08);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM {\n  color: #333;\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9 {\n  color: rgba(0, 0, 0, 0.4);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4 {\n  border-top-color: rgba(0, 0, 0, 0.08);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {\n  color: rgba(0, 0, 0, 0.5);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3 {\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY {\n  background: rgba(0, 0, 0, 0.2);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {\n  background: rgba(0, 0, 0, 0.7);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8 {\n  color: rgba(0, 0, 0, 0.85);\n}\n[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8:hover {\n  background: rgba(0, 0, 0, 0.05);\n}\n\n.styles-module__checkboxField___ZrSqv:not(:first-child) {\n  margin-top: 8px;\n}\n\n.styles-module__divider___h6Yux {\n  margin-block: 8px;\n  width: 100%;\n  height: 1px;\n  background-color: rgba(26, 26, 26, 0.07);\n}\n[data-agentation-theme=dark] .styles-module__divider___h6Yux {\n  background-color: rgba(255, 255, 255, 0.07);\n}', ".styles-module__switchContainer___Ka-AB {\n  display: flex;\n  align-items: center;\n  position: relative;\n  padding: 2px;\n  width: 24px;\n  height: 16px;\n  border-radius: 8px;\n  background-color: #cdcdcd;\n  transition: background-color 0.15s, opacity 0.15s;\n}\n[data-agentation-theme=dark] .styles-module__switchContainer___Ka-AB {\n  background-color: #484848;\n}\n.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:checked) {\n  background-color: var(--agentation-color-blue);\n}\n.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:disabled) {\n  opacity: 0.3;\n}\n\n.styles-module__switchInput___kYDSD {\n  position: absolute;\n  z-index: 1;\n  inset: 0;\n  border-radius: inherit;\n  opacity: 0;\n  cursor: pointer;\n}\n.styles-module__switchInput___kYDSD:disabled {\n  cursor: not-allowed;\n}\n\n.styles-module__switchThumb___4sCPH {\n  border-radius: 50%;\n  width: 12px;\n  height: 12px;\n  background-color: #fff;\n  transition: transform 0.15s;\n}\n.styles-module__switchContainer___Ka-AB[data-checked] .styles-module__switchThumb___4sCPH {\n  transform: translateX(8px);\n}"].join("\n");

            function t2(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "filtered",
                    n = arguments.length > 2 ? arguments[2] : void 0,
                    {
                        name: o,
                        path: r
                    } = E(e, n);
                if ("off" === t) return {
                    name: o,
                    elementName: o,
                    path: r,
                    reactComponents: null
                };
                let l = function(e, t) {
                    let n = function(e) {
                            var t, n, o, r;
                            let l = null !== (t = null == e ? void 0 : e.mode) && void 0 !== t ? t : "filtered",
                                a = tN;
                            if (null == e ? void 0 : e.skipExact) {
                                let t = e.skipExact instanceof Set ? e.skipExact : new Set(e.skipExact);
                                a = new Set([...tN, ...t])
                            }
                            return {
                                maxComponents: null !== (n = null == e ? void 0 : e.maxComponents) && void 0 !== n ? n : 6,
                                maxDepth: null !== (o = null == e ? void 0 : e.maxDepth) && void 0 !== o ? o : 30,
                                mode: l,
                                skipExact: a,
                                skipPatterns: (null == e ? void 0 : e.skipPatterns) ? [...tL, ...e.skipPatterns] : tL,
                                userPatterns: null !== (r = null == e ? void 0 : e.userPatterns) && void 0 !== r ? r : tR,
                                filter: null == e ? void 0 : e.filter
                            }
                        }(t),
                        o = "all" === n.mode;
                    if (o) {
                        let t = tB.map.get(e);
                        if (void 0 !== t) return t
                    }
                    if (! function() {
                            if (null !== tE) return tE;
                            if ("undefined" == typeof document) return !1;
                            if (document.body && tI(document.body)) return tE = !0, !0;
                            for (let e of ["#root", "#app", "#__next", "[data-reactroot]"]) {
                                let t = document.querySelector(e);
                                if (t && tI(t)) return tE = !0, !0
                            }
                            if (document.body) {
                                for (let e of document.body.children)
                                    if (tI(e)) return tE = !0, !0
                            }
                            return tE = !1, !1
                        }()) {
                        let t = {
                            path: null,
                            components: []
                        };
                        return o && tB.map.set(e, t), t
                    }
                    let r = "smart" === n.mode ? function(e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
                                n = new Set,
                                o = e,
                                r = 0;
                            for (; o && r < t;) o.className && "string" == typeof o.className && o.className.split(/\s+/).forEach(e => {
                                if (e.length > 1) {
                                    let t = e.replace(/[_][a-zA-Z0-9]{5,}.*$/, "").toLowerCase();
                                    t.length > 1 && n.add(t)
                                }
                            }), o = o.parentElement, r++;
                            return n
                        }(e) : void 0,
                        l = [];
                    try {
                        let t = function(e) {
                                let t = Object.keys(e).find(e => e.startsWith("__reactFiber$") || e.startsWith("__reactInternalInstance$")) || null;
                                return t ? e[t] : null
                            }(e),
                            o = 0;
                        for (; t && o < n.maxDepth && l.length < n.maxComponents;) {
                            let e = function(e) {
                                let {
                                    tag: t,
                                    type: n,
                                    elementType: o
                                } = e;
                                if (t === tM.HostComponent || t === tM.HostText || t === tM.HostHoistable || t === tM.HostSingleton || t === tM.Fragment || t === tM.Mode || t === tM.Profiler || t === tM.DehydratedFragment || t === tM.HostRoot || t === tM.HostPortal || t === tM.ScopeComponent || t === tM.OffscreenComponent || t === tM.LegacyHiddenComponent || t === tM.CacheComponent || t === tM.TracingMarkerComponent || t === tM.Throw || t === tM.ViewTransitionComponent || t === tM.ActivityComponent) return null;
                                if (t === tM.ForwardRef) {
                                    if (null == o ? void 0 : o.render) {
                                        let e = tD(o.render);
                                        if (e) return e
                                    }
                                    return (null == o ? void 0 : o.displayName) ? o.displayName : tD(n)
                                }
                                if (t === tM.MemoComponent || t === tM.SimpleMemoComponent) {
                                    if (null == o ? void 0 : o.type) {
                                        let e = tD(o.type);
                                        if (e) return e
                                    }
                                    return (null == o ? void 0 : o.displayName) ? o.displayName : tD(n)
                                }
                                if (t === tM.ContextProvider) {
                                    var r;
                                    return (null == n ? void 0 : null === (r = n._context) || void 0 === r ? void 0 : r.displayName) ? "".concat(n._context.displayName, ".Provider") : null
                                }
                                return t === tM.ContextConsumer ? (null == n ? void 0 : n.displayName) ? "".concat(n.displayName, ".Consumer") : null : t === tM.LazyComponent ? (null == o ? void 0 : o._status) === 1 && o._result ? tD(o._result) : null : t === tM.SuspenseComponent || t === tM.SuspenseListComponent ? null : t === tM.IncompleteClassComponent || t === tM.IncompleteFunctionComponent || t === tM.FunctionComponent || t === tM.ClassComponent || t === tM.IndeterminateComponent ? tD(n) : null
                            }(t);
                            e && !(e.length <= 2 || e.length <= 3 && e === e.toLowerCase()) && function(e, t, n, o) {
                                if (n.filter) return n.filter(e, t);
                                switch (n.mode) {
                                    case "all":
                                    default:
                                        return !0;
                                    case "filtered":
                                        if (n.skipExact.has(e) || n.skipPatterns.some(t => t.test(e))) return !1;
                                        return !0;
                                    case "smart":
                                        if (n.skipExact.has(e) || n.skipPatterns.some(t => t.test(e))) return !1;
                                        if (o && function(e, t) {
                                                let n = e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
                                                for (let e of t) {
                                                    if (e === n) return !0;
                                                    let t = n.split("-").filter(e => e.length > 2),
                                                        o = e.split("-").filter(e => e.length > 2);
                                                    for (let e of t)
                                                        for (let t of o)
                                                            if (e === t || e.includes(t) || t.includes(e)) return !0
                                                }
                                                return !1
                                            }(e, o) || n.userPatterns.some(t => t.test(e))) return !0;
                                        return !1
                                }
                            }(e, o, n, r) && l.push(e), t = t.return, o++
                        }
                    } catch (n) {
                        let t = {
                            path: null,
                            components: []
                        };
                        return o && tB.map.set(e, t), t
                    }
                    if (0 === l.length) {
                        let t = {
                            path: null,
                            components: []
                        };
                        return o && tB.map.set(e, t), t
                    }
                    let a = {
                        path: l.slice().reverse().map(e => "<".concat(e, ">")).join(" "),
                        components: l
                    };
                    return o && tB.map.set(e, a), a
                }(e, {
                    mode: t
                });
                return {
                    name: l.path ? "".concat(l.path, " ").concat(o) : o,
                    elementName: o,
                    path: r,
                    reactComponents: l.path
                }
            }
            var t6 = !1,
                t4 = {
                    outputDetail: "standard",
                    autoClearAfterCopy: !1,
                    annotationColorId: "blue",
                    blockInteractions: !0,
                    reactEnabled: !0,
                    markerClickBehavior: "edit",
                    webhookUrl: "",
                    webhooksEnabled: !0
                },
                t3 = e => {
                    if (!e || !e.trim()) return !1;
                    try {
                        let t = new URL(e.trim());
                        return "http:" === t.protocol || "https:" === t.protocol
                    } catch (e) {
                        return !1
                    }
                },
                t8 = e => e.metaKey || e.ctrlKey,
                t7 = [{
                    id: "indigo",
                    label: "Indigo",
                    srgb: "#6155F5",
                    p3: "color(display-p3 0.38 0.33 0.96)"
                }, {
                    id: "blue",
                    label: "Blue",
                    srgb: "#0088FF",
                    p3: "color(display-p3 0.00 0.53 1.00)"
                }, {
                    id: "cyan",
                    label: "Cyan",
                    srgb: "#00C3D0",
                    p3: "color(display-p3 0.00 0.76 0.82)"
                }, {
                    id: "green",
                    label: "Green",
                    srgb: "#34C759",
                    p3: "color(display-p3 0.20 0.78 0.35)"
                }, {
                    id: "yellow",
                    label: "Yellow",
                    srgb: "#FFCC00",
                    p3: "color(display-p3 1.00 0.80 0.00)"
                }, {
                    id: "orange",
                    label: "Orange",
                    srgb: "#FF8D28",
                    p3: "color(display-p3 1.00 0.55 0.16)"
                }, {
                    id: "red",
                    label: "Red",
                    srgb: "#FF383C",
                    p3: "color(display-p3 1.00 0.22 0.24)"
                }],
                t9 = [...t7.map(e => '\n    [data-agentation-accent="'.concat(e.id, '"] {\n      --agentation-color-accent: ').concat(e.srgb, ';\n    }\n    @supports (color: color(display-p3 0 0 0)) {\n      [data-agentation-accent="').concat(e.id, '"] {\n        --agentation-color-accent: ').concat(e.p3, ";\n      }\n    }\n  ")), ":host {\n    ".concat(t7.map(e => "--agentation-color-".concat(e.id, ": ").concat(e.srgb, ";")).join("\n"), "\n  }"), "@supports (color: color(display-p3 0 0 0)) {\n    :host {\n      ".concat(t7.map(e => "--agentation-color-".concat(e.id, ": ").concat(e.p3, ";")).join("\n"), "\n    }\n  }")].join("");

            function ne(e) {
                let t = e;
                for (let e = b(t.ownerDocument); e; e = b(t.ownerDocument)) t = e;
                let n = t;
                for (; n && n !== document.body;) {
                    let e = window.getComputedStyle(n).position;
                    if ("fixed" === e || "sticky" === e) return !0;
                    n = n.parentElement
                }
                return !1
            }

            function nt(e) {
                return "placement" !== e.kind && "rearrange" !== e.kind && "resolved" !== e.status && "dismissed" !== e.status
            }

            function nn(e) {
                let t = tW(e),
                    n = t.found ? t : function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
                            n = e,
                            o = 0;
                        for (; n && o < t;) {
                            let e = tW(n);
                            if (e.found) return e;
                            n = n.parentElement, o++
                        }
                        return tW(e)
                    }(e);
                if (n.found && n.source) return function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "path",
                        {
                            fileName: n,
                            lineNumber: o,
                            columnNumber: r
                        } = e,
                        l = "".concat(n, ":").concat(o);
                    return (void 0 !== r && (l += ":".concat(r)), "vscode" === t) ? "vscode://file".concat(n.startsWith("/") ? "" : "/").concat(l) : l
                }(n.source, "path")
            }

            function no() {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    n = function(e) {
                        let t = (0, l.useCallback)(t => e ? (window.addEventListener("hashchange", t), window.addEventListener("popstate", t), () => {
                            window.removeEventListener("hashchange", t), window.removeEventListener("popstate", t)
                        }) : () => {}, [e]);
                        return (0, l.useSyncExternalStore)(t, () => window.location.pathname + (e ? window.location.hash : ""), () => "/")
                    }(null !== (e = t.useHashLocation) && void 0 !== e && e),
                    o = (0, l.useState)(!1),
                    r = function(e) {
                        let [t, n] = (0, l.useState)(null);
                        return Z(() => {
                            let e = document.createElement("div");
                            return e.setAttribute("data-agentation-portal", ""), e.style.display = "contents", n(e), () => e.remove()
                        }, []), Z(() => {
                            var n;
                            if (!t) return;
                            let o = null != e ? e : document.body;
                            if (o.ownerDocument !== document) {
                                console.warn("[Agentation] portalContainer belongs to another document; the toolbar will not render.");
                                return
                            }
                            let r = document.activeElement;
                            for (; null == r ? void 0 : null === (n = r.shadowRoot) || void 0 === n ? void 0 : n.activeElement;) r = r.shadowRoot.activeElement;
                            let l = r && t.contains(document.activeElement) ? r : null;
                            "function" == typeof t.hidePopover && t.matches(":popover-open") && t.hidePopover(), o.appendChild(t), e && "function" == typeof t.showPopover ? (t.setAttribute("popover", "manual"), t.style.cssText = "position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:transparent;width:0;height:0;overflow:visible;pointer-events:none", t.showPopover()) : (t.removeAttribute("popover"), t.style.cssText = "display:contents"), null == l || l.focus({
                                preventScroll: !0
                            })
                        }, [t, e]), t
                    }(t.portalContainer);
                return r ? (0, a.createPortal)((0, l.createElement)(nr, { ...t,
                    key: t.useHashLocation ? n : void 0,
                    pathname: n,
                    activeState: o,
                    portalHost: r
                }), r) : null
            }

            function nr(e) {
                var t, n, o, r, a, _, v, L, T;
                let {
                    pathname: z,
                    activeState: P,
                    portalHost: W,
                    useHashLocation: O = !1,
                    appName: F,
                    enableKeyboardShortcuts: X = !0,
                    identifyingAttributes: U = M,
                    copyFormat: V = "markdown",
                    onOpenSource: Z,
                    portalContainer: ee,
                    demoAnnotations: et,
                    demoDelay: en = 1e3,
                    enableDemoMode: eo = !1,
                    onAnnotationAdd: er,
                    onAnnotationDelete: el,
                    onAnnotationUpdate: ea,
                    onAnnotationsClear: es,
                    onCopy: ec,
                    onSubmit: ed,
                    copyToClipboard: e_ = !0,
                    endpoint: eu,
                    sessionId: ex,
                    onSessionCreated: eb,
                    webhookUrl: ev,
                    className: ew
                } = e, [ek, eC] = P, [, eR] = (0, l.useState)(0), [eE] = (0, l.useState)(() => (function(e, t) {
                    let n;
                    let o = new Set([e]),
                        r = new Set,
                        l = [],
                        a = new Set,
                        s = !1,
                        i = !1,
                        c = (t, n) => {
                            let o = o => t.listener(function(e, t, n) {
                                if (!("clientX" in e) || t === n) return e;
                                let o = function(e, t, n) {
                                    let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : document,
                                        r = b(e, o);
                                    for (; r;) {
                                        let e = w(r);
                                        t = e.x + t * e.sx, n = e.y + n * e.sy, r = b(r.ownerDocument, o)
                                    }
                                    return {
                                        x: t,
                                        y: n
                                    }
                                }(t, e.clientX, e.clientY, n);
                                return new Proxy(e, {
                                    get(e, t) {
                                        if ("clientX" === t) return o.x;
                                        if ("clientY" === t) return o.y;
                                        let n = Reflect.get(e, t, e);
                                        return "function" == typeof n ? n.bind(e) : n
                                    }
                                })
                            }(o, n, e));
                            t.handlers.set(n, o), n.addEventListener(t.type, o, t.options)
                        },
                        d = () => {
                            if (s = !1, !i) return;
                            let _ = new Set,
                                u = new Set,
                                h = [],
                                m = e => {
                                    for (let t of (h.push(e), e.querySelectorAll("*")))
                                        if (!t.matches("agentation-toolbar, [data-agentation-portal]") && (t.shadowRoot && m(t.shadowRoot), "IFRAME" === t.tagName)) {
                                            u.add(t);
                                            let e = x(t);
                                            e && !_.has(e) && (_.add(e), m(e))
                                        }
                                };
                            for (let t of (_.add(e), m(e), o))
                                if (!_.has(t)) {
                                    for (let e of r) {
                                        let n = e.handlers.get(t);
                                        n && t.removeEventListener(e.type, n, e.options), e.handlers.delete(t)
                                    }
                                    o.delete(t)
                                }
                            for (let e of _)
                                if (!o.has(e))
                                    for (let t of (o.add(e), r)) c(t, e);
                            for (let e of a) u.has(e) || e.removeEventListener("load", d);
                            for (let e of u) a.has(e) || e.addEventListener("load", d);
                            a = u, null == n || n.disconnect(), a.forEach(e => null == n ? void 0 : n.observe(e)), l.forEach(e => e.disconnect()), l = h.map(e => {
                                let t = new MutationObserver(e => {
                                    e.some(e => [...e.addedNodes, ...e.removedNodes].some(e => 1 === e.nodeType && !e.closest("agentation-toolbar, [data-agentation-portal]") && ("IFRAME" === e.tagName || !!e.shadowRoot || !!e.querySelector("iframe")))) && !s && (s = !0, queueMicrotask(d))
                                });
                                return t.observe(e, {
                                    childList: !0,
                                    subtree: !0
                                }), t
                            }), null == t || t()
                        };
                    return {
                        start() {
                            i || (i = !0, "function" == typeof ResizeObserver && (n = new ResizeObserver(() => null == t ? void 0 : t())), d())
                        },
                        stop() {
                            for (let e of (i = !1, null == n || n.disconnect(), n = void 0, l.forEach(e => e.disconnect()), l = [], a)) e.removeEventListener("load", d);
                            for (let e of (a.clear(), r))
                                for (let [t, n] of e.handlers) t.removeEventListener(e.type, n, e.options);
                            r.clear(), o.clear(), o.add(e)
                        },
                        addEventListener(e, t, n) {
                            let l = {
                                type: e,
                                listener: t,
                                options: n,
                                handlers: new Map
                            };
                            for (let e of (r.add(l), o)) c(l, e)
                        },
                        removeEventListener(e, t, n) {
                            for (let n of r)
                                if (n.type === e && n.listener === t) {
                                    for (let [t, o] of n.handlers) t.removeEventListener(e, o, n.options);
                                    r.delete(n)
                                }
                        },
                        querySelectorAll: e => [...o].flatMap(t => [...t.querySelectorAll(e)])
                    }
                })(document, () => eR(e => e + 1)));
                (0, l.useEffect)(() => (eE.start(), () => eE.stop()), [eE]);
                let eI = "object" == typeof V ? V.attribute : void 0,
                    eB = (0, l.useMemo)(() => eI ? [...U, eI] : U, [U, eI]),
                    eD = (0, l.useRef)(!0);
                (0, l.useLayoutEffect)(() => (eD.current = !0, () => {
                    eD.current = !1
                }), []);
                let eT = (0, l.useCallback)(e => O ? function(e, t) {
                        var n;
                        let o = (null !== (n = J.get(e)) && void 0 !== n ? n : Promise.resolve()).then(t),
                            r = o.then(() => {}, () => {});
                        return J.set(e, r), r.then(() => {
                            J.get(e) === r && J.delete(e)
                        }), o
                    }(JSON.stringify([eu, z]), e) : e(), [eu, z, O]),
                    ez = (0, l.useRef)(new Map),
                    eW = (0, l.useRef)(new Set),
                    eO = e => nt(e) && !eW.current.has(e.id),
                    eF = async function() {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        let o = await tj(...t),
                            r = t[2],
                            l = r.id;
                        if (l && (ez.current.set(l, o.id), eW.current.has(l) && eW.current.add(o.id)), !O) {
                            let e = td(new URL(r.url || window.location.href).pathname).find(e => e.id === l);
                            try {
                                if (eW.current.has(l)) await tS(t[0], o.id);
                                else if (e && e.comment !== r.comment) return await tC(t[0], o.id, {
                                    comment: e.comment
                                }), { ...o,
                                    comment: e.comment
                                }
                            } catch (e) {
                                console.warn("[Agentation] Failed to apply changes made during sync:", e)
                            }
                        }
                        return o
                    },
                    eH = e => O ? { ...e,
                        annotations: e.annotations.filter(t => !eW.current.has(t.id) && function(e, t, n) {
                            try {
                                let o = new URL(e, n);
                                return o.origin === n && o.pathname + o.hash === t
                            } catch (e) {
                                return !1
                            }
                        }(t.url || e.url, z, window.location.origin))
                    } : e,
                    eY = (0, l.useRef)(z);
                eY.current = z;
                let eQ = function(e, t, n) {
                        let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : z,
                            r = (function(e, t, n, o) {
                                let r = e => {
                                        var t;
                                        return null !== (t = o.get(e.id)) && void 0 !== t ? t : e.id
                                    },
                                    l = new Map(e.map(e => [r(e), e])),
                                    a = new Map(t.map(e => [r(e), e])),
                                    s = new Set(n.map(e => e.id)),
                                    i = [];
                                for (let e of n) {
                                    let t = l.get(e.id),
                                        n = a.get(e.id);
                                    if (t && !n) continue;
                                    let o = n && t && n.comment !== t.comment;
                                    i.push(o ? { ...e,
                                        comment: n.comment
                                    } : e)
                                }
                                for (let [e, t] of a) l.has(e) || s.has(e) || i.push(t);
                                return i
                            })(e, td(o), t, ez.current).filter(eO);
                        o === eY.current && eD.current && eG(r), tu(o, r, n)
                    },
                    [eX, eG] = (0, l.useState)([]),
                    [e5, e2] = (0, l.useState)(!0),
                    [e6, e4] = (0, l.useState)(() => (function() {
                        try {
                            return "1" === sessionStorage.getItem(tv)
                        } catch (e) {
                            return !1
                        }
                    })()),
                    [e3, e7] = (0, l.useState)(!1);
                (0, l.useLayoutEffect)(() => {
                    h()
                }, []);
                let e9 = (0, l.useRef)(null),
                    te = (0, l.useRef)(null),
                    tt = (0, l.useRef)(null),
                    tn = (0, l.useRef)(null),
                    to = (0, l.useRef)(!1),
                    tr = (0, l.useRef)(!1),
                    tl = (0, l.useRef)(!1);
                (0, l.useLayoutEffect)(() => {
                    var e, t, n;
                    ek && to.current ? (to.current = !1, null === (t = tt.current) || void 0 === t || null === (e = t.querySelector("button:not(:disabled)")) || void 0 === e || e.focus()) : !ek && tr.current && (tr.current = !1, null === (n = te.current) || void 0 === n || n.focus())
                }, [ek]), (0, l.useEffect)(() => {
                    let e = e => {
                            let t = e9.current;
                            t && e.composedPath().includes(t) && e.stopPropagation()
                        },
                        t = ["mousedown", "click", "pointerdown"];
                    return t.forEach(t => W.addEventListener(t, e)), () => {
                        t.forEach(t => W.removeEventListener(t, e))
                    }
                }, [W]);
                let [tf, tM] = (0, l.useState)(!1), [tN, tL] = (0, l.useState)(!1), [tR, tE] = (0, l.useState)(null), [tI, tB] = (0, l.useState)({
                    x: 0,
                    y: 0
                }), [tD, tT] = (0, l.useState)(null), [tz, tP] = (0, l.useState)(!1), tW = f(), tO = f(), [tQ, tU] = (0, l.useState)("idle"), [tV, tK] = (0, l.useState)(!1), tJ = (0, l.useRef)(new Set), tZ = (0, l.useRef)(new Set), t$ = (0, l.useRef)(), no = (0, l.useCallback)(() => {
                    tJ.current.size || t$.current || tK(!1)
                }, []);
                (0, l.useEffect)(() => () => clearTimeout(t$.current), []);
                let [nr, nl] = (0, l.useState)(null), [na, ns] = (0, l.useState)(null), [ni, nc] = (0, l.useState)([]), [nd, n_] = (0, l.useState)(null), nu = (0, l.useRef)(null);
                (0, l.useEffect)(() => () => {
                    nu.current && clearTimeout(nu.current)
                }, []);
                let [nh, nm] = (0, l.useState)(null), ng = (0, l.useRef)(null), np = (0, l.useRef)(!1), [ny, nf] = (0, l.useState)(!1);
                (0, l.useLayoutEffect)(() => {
                    if (nh || !ng.current) return;
                    let e = ng.current;
                    if (ng.current = null, tD) return;
                    let t = ek && e.isConnected && !e.disabled ? e : te.current;
                    null == t || t.focus({
                        preventScroll: !0
                    })
                }, [nh, ek, tD]);
                let [nx, nb] = (0, l.useState)(null), [nv, nw] = (0, l.useState)([]), [nk, nj] = (0, l.useState)(0), [nC, nS] = (0, l.useState)(!1), [nM, nN] = (0, l.useState)(!1), [nL, nR] = (0, l.useState)(!1), [nE, nI] = (0, l.useState)(!1), [nB, nD] = (0, l.useState)("main"), [nT, nz] = (0, l.useState)(!1), [nP, nW] = (0, l.useState)(!1), [nO, nA] = (0, l.useState)(!1), [nF, nH] = (0, l.useState)([]), [nY, nQ] = (0, l.useState)(null), nX = (0, l.useRef)(!1), [nU, nq] = (0, l.useState)(!1), [nV, nG] = (0, l.useState)(!1), [nK, nJ] = (0, l.useState)(1), [nZ, n$] = (0, l.useState)("new-page"), [n0, n1] = (0, l.useState)(""), [n5, n2] = (0, l.useState)(!1), [n6, n4] = (0, l.useState)(null), n3 = (0, l.useRef)(!1), n8 = (0, l.useRef)({
                    rearrange: null,
                    placements: []
                }), n7 = (0, l.useRef)({
                    rearrange: null,
                    placements: []
                }), [n9, oe] = (0, l.useState)(0), [ot, on] = (0, l.useState)(0), [oo, or] = (0, l.useState)([]), [ol, oa] = (0, l.useState)(null), os = (0, l.useRef)({
                    designPlacements: nF,
                    rearrangeState: n6,
                    blankCanvas: nU,
                    wireframePurpose: n0
                });
                os.current = {
                    designPlacements: nF,
                    rearrangeState: n6,
                    blankCanvas: nU,
                    wireframePurpose: n0
                };
                let oi = (0, l.useRef)({
                        placements: oo,
                        rearrange: ol
                    }),
                    oc = (0, l.useRef)(new Set),
                    od = (0, l.useRef)(new Set),
                    o_ = (0, l.useRef)(null),
                    ou = (0, l.useRef)(),
                    oh = nP && ek && !nO && nU;
                (0, l.useEffect)(() => {
                    if (oh) {
                        nG(!1);
                        let e = p(() => {
                            nG(!0)
                        });
                        return () => cancelAnimationFrame(e)
                    }
                    nG(!1)
                }, [oh]);
                let om = (0, l.useRef)(new Map),
                    og = (0, l.useRef)([]),
                    op = (0, l.useRef)(new Map),
                    oy = (0, l.useRef)(null),
                    [ of , ox] = (0, l.useState)(!1),
                    [ob, ov] = (0, l.useState)([]),
                    ow = (0, l.useRef)(ob);
                ow.current = ob;
                let [ok, oj] = (0, l.useState)(null), oC = (0, l.useRef)(null);
                (0, l.useRef)(!1), (0, l.useRef)([]), (0, l.useRef)(0), (0, l.useRef)(null), (0, l.useRef)(null), (0, l.useRef)(1);
                let [oS, oM] = (0, l.useState)(!1), oN = (0, l.useRef)(null), [oL, oR] = (0, l.useState)([]), oE = (0, l.useRef)(!1), oI = () => {
                    nz(!0)
                }, oB = () => {
                    nz(!1)
                }, oD = () => {
                    oS || (oN.current = m(() => oM(!0), 850))
                }, oT = () => {
                    oN.current && (clearTimeout(oN.current), oN.current = null), oM(!1), oB()
                };
                (0, l.useEffect)(() => () => {
                    oN.current && clearTimeout(oN.current)
                }, []);
                let [oz, oP] = (0, l.useState)(() => {
                    try {
                        var e;
                        let t = JSON.parse(null !== (e = localStorage.getItem("feedback-toolbar-settings")) && void 0 !== e ? e : "");
                        return { ...t4,
                            ...t,
                            annotationColorId: t7.find(e => e.id === t.annotationColorId) ? t.annotationColorId : t4.annotationColorId
                        }
                    } catch (e) {
                        return t4
                    }
                }), [oW, oO] = (0, l.useState)(!0), [oA, oF] = (0, l.useState)(!1), oH = (0, l.useCallback)(e => {
                    oP(t => ({ ...t,
                        ...e
                    }))
                }, []), oY = (0, l.useCallback)(() => {
                    var e;
                    null === (e = e9.current) || void 0 === e || e.classList.add(eM.disableTransitions), oO(e => !e), p(() => {
                        var e;
                        null === (e = e9.current) || void 0 === e || e.classList.remove(eM.disableTransitions)
                    })
                }, []), [oQ, oX] = (0, l.useState)(O ? null : null != ex ? ex : null), oU = (0, l.useRef)(!1), [oq, oV] = (0, l.useState)(eu ? "connecting" : "disconnected"), [oG, oK] = (0, l.useState)(null), [oJ, oZ] = (0, l.useState)(!1), o$ = (0, l.useRef)(null), o0 = (0, l.useRef)(!1), o1 = (0, l.useRef)(new Set), o5 = (0, l.useRef)(new Map), o2 = (0, l.useCallback)(e => {
                    o1.current.add(e), ri.current === e && (ri.current = null)
                }, []), [o6, o4] = (0, l.useState)(new Set), [o3, o8] = (0, l.useState)(!1), [o7, o9] = (0, l.useState)(!1), [re, rt] = (0, l.useState)(!1), rn = (0, l.useRef)(null), ro = (0, l.useRef)(null), rr = (0, l.useRef)(null), rl = (0, l.useRef)(null), ra = (0, l.useRef)(!1), rs = (0, l.useRef)(0), ri = (0, l.useRef)(null), rc = (0, l.useRef)(null), rd = (0, l.useRef)(null), r_ = (0, l.useRef)(null), ru = (0, l.useRef)(null), rh = (0, l.useCallback)(() => nD("main"), []);
                (0, l.useEffect)(() => {
                    nE || nz(!1)
                }, [nE]), (0, l.useLayoutEffect)(() => {
                    if (nE && tl.current) {
                        var e, t;
                        tl.current = !1, null === (t = e9.current) || void 0 === t || null === (e = t.querySelector("[data-agentation-settings-panel] button")) || void 0 === e || e.focus()
                    }
                }, [nE]);
                let rm = ek && e5 && !nP;
                (0, l.useEffect)(() => {
                    if (rm) tL(!1), tM(!0), o1.current.clear();
                    else if (tf) {
                        tL(!0);
                        let e = m(() => {
                            tM(!1), tL(!1)
                        }, 250);
                        return () => clearTimeout(e)
                    }
                }, [rm]), (0, l.useEffect)(() => {
                    nN(!0), nj(window.scrollY), eG(td(z).filter(nt)), t6 || (oF(!0), t6 = !0, m(() => oF(!1), 750));
                    try {
                        let e = localStorage.getItem("feedback-toolbar-theme");
                        null !== e && oO("dark" === e)
                    } catch (e) {}
                    try {
                        let e = localStorage.getItem("feedback-toolbar-position");
                        if (e) {
                            let t = JSON.parse(e);
                            "number" == typeof t.x && "number" == typeof t.y && oK(t)
                        }
                    } catch (e) {}
                }, [z]), (0, l.useEffect)(() => {
                    nM && localStorage.setItem("feedback-toolbar-settings", JSON.stringify(oz))
                }, [oz, nM]), (0, l.useEffect)(() => {
                    nM && localStorage.setItem("feedback-toolbar-theme", oW ? "dark" : "light")
                }, [oW, nM]);
                let rg = (0, l.useRef)(!1);
                (0, l.useEffect)(() => {
                    let e = rg.current;
                    rg.current = oJ, e && !oJ && oG && nM && localStorage.setItem("feedback-toolbar-position", JSON.stringify(oG))
                }, [oJ, oG, nM]), (0, l.useEffect)(() => {
                    if (!eu || !nM || oU.current) return;
                    oU.current = !0, oV("connecting");
                    let e = window.location.href;
                    eT(async () => {
                        try {
                            let t = function(e) {
                                    try {
                                        return localStorage.getItem(tx(e))
                                    } catch (e) {
                                        return null
                                    }
                                }(z),
                                n = ex || t,
                                o = !1;
                            if (n) try {
                                let e = td(z),
                                    t = eH(await tk(eu, n));
                                og.current = t.annotations.filter(e => "placement" === e.kind || "rearrange" === e.kind), eD.current && (oX(t.id), oV("connected")), tb(z, t.id), o = !0;
                                let r = td(z).filter(nt),
                                    l = new Set(t.annotations.map(e => e.id)),
                                    a = r.filter(e => !l.has(e.id));
                                if (a.length > 0) {
                                    let n = window.location.origin,
                                        o = "".concat(n).concat(z),
                                        r = (await Promise.allSettled(a.map(e => eF(eu, t.id, { ...e,
                                            sessionId: t.id,
                                            url: o
                                        })))).map((e, t) => "fulfilled" === e.status ? e.value : (console.warn("[Agentation] Failed to sync annotation:", e.reason), a[t])),
                                        l = [...t.annotations, ...r];
                                    eQ(e, l, t.id)
                                } else eQ(e, t.annotations, t.id)
                            } catch (e) {
                                console.warn("[Agentation] Could not join session, creating new:", e),
                                    function(e) {
                                        try {
                                            localStorage.removeItem(tx(e))
                                        } catch (e) {}
                                    }(z)
                            }
                            if (!o) {
                                let t = await tw(eu, e);
                                tb(z, t.id), eD.current && (oX(t.id), oV("connected"), null == eb || eb(t.id));
                                let n = O ? new Map([
                                        [z, td(z)]
                                    ]) : function() {
                                        let e = new Map;
                                        try {
                                            let t = Date.now() - 6048e5;
                                            for (let n = 0; n < localStorage.length; n++) {
                                                let o = localStorage.key(n);
                                                if (null == o ? void 0 : o.startsWith(ti)) {
                                                    let n = o.slice(ti.length),
                                                        r = localStorage.getItem(o);
                                                    if (r) {
                                                        let o = JSON.parse(r).filter(e => !e.timestamp || e.timestamp > t);
                                                        o.length > 0 && e.set(n, o)
                                                    }
                                                }
                                            }
                                        } catch (e) {}
                                        return e
                                    }(),
                                    o = window.location.origin,
                                    r = [];
                                for (let [e, l] of n) {
                                    let n = l.filter(e => nt(e) && !e._syncedTo);
                                    if (0 === n.length) continue;
                                    let a = "".concat(o).concat(e),
                                        s = e === z;
                                    r.push((async () => {
                                        try {
                                            let o = s ? t : await tw(eu, a),
                                                r = (await Promise.allSettled(n.map(e => eF(eu, o.id, { ...e,
                                                    sessionId: o.id,
                                                    url: a
                                                })))).map((e, t) => "fulfilled" === e.status ? e.value : (console.warn("[Agentation] Failed to sync annotation:", e.reason), n[t]));
                                            eQ(n, r, o.id, e)
                                        } catch (t) {
                                            console.warn("[Agentation] Failed to sync annotations for ".concat(e, ":"), t)
                                        }
                                    })())
                                }
                                await Promise.allSettled(r)
                            }
                        } catch (e) {
                            eD.current && oV("disconnected"), console.warn("[Agentation] Failed to initialize session, using local storage:", e)
                        }
                    })
                }, [eu, ex, nM, eb, z, eT]), (0, l.useEffect)(() => {
                    if (!eu || !nM) return;
                    let e = async () => {
                        try {
                            (await fetch("".concat(eu, "/health"))).ok ? oV("connected") : oV("disconnected")
                        } catch (e) {
                            oV("disconnected")
                        }
                    };
                    e();
                    let t = g(e, 1e4);
                    return () => clearInterval(t)
                }, [eu, nM]);
                let rp = (0, l.useRef)(eX),
                    ry = (0, l.useRef)(!1);
                (0, l.useLayoutEffect)(() => {
                    var e;
                    rp.current = eX, ry.current = eX.length > 0 || nF.length > 0 || (null !== (e = null == n6 ? void 0 : n6.sections.length) && void 0 !== e ? e : 0) > 0
                }, [eX, nF.length, null == n6 ? void 0 : n6.sections.length]);
                let rf = (0, l.useCallback)(e => {
                    let t = tJ.current.has(e);
                    if (t && (tZ.current.delete(e), tZ.current.size)) return;
                    let n = new Set(t ? tJ.current : [e]);
                    for (let e of (t && (tJ.current.clear(), no()), n)) o5.current.delete(e), o1.current.delete(e);
                    eG(e => e.filter(e => !n.has(e.id))), o4(e => new Set([...e].filter(e => !n.has(e))));
                    let o = t ? [] : rp.current.filter(e => "placement" !== e.kind && "rearrange" !== e.kind),
                        r = o.findIndex(t => t.id === e);
                    r >= 0 && r < o.length - 1 && (n_(e => null === e ? r : Math.min(e, r)), nu.current && clearTimeout(nu.current), nu.current = m(() => n_(null), 200))
                }, [no]);
                (0, l.useEffect)(() => {
                    if (eu && nM && oQ) return function(e, t, n, o) {
                        let r, l, a, s = !1,
                            i = 1e3,
                            c = e => {
                                s || (null == e ? void 0 : e.status) !== "resolved" && (null == e ? void 0 : e.status) !== "dismissed" || o(e)
                            },
                            d = async () => {
                                if (s || a || !n()) return;
                                let o = new AbortController;
                                a = o;
                                let r = m(() => o.abort(), 5e3);
                                try {
                                    let n = await fetch("".concat(e, "/sessions/").concat(t), {
                                        signal: o.signal
                                    });
                                    if (!n.ok) return;
                                    let r = await n.json();
                                    !s && !o.signal.aborted && Array.isArray(r.annotations) && r.annotations.forEach(c)
                                } catch (e) {} finally {
                                    clearTimeout(r), a === o && (a = void 0)
                                }
                            },
                            _ = () => {
                                if (s) return;
                                let n = new EventSource("".concat(e, "/sessions/").concat(t, "/events")),
                                    o = () => {
                                        i = 1e3, d()
                                    },
                                    a = e => {
                                        try {
                                            c(JSON.parse(e.data).payload)
                                        } catch (e) {}
                                    },
                                    u = () => {
                                        n.readyState !== EventSource.CLOSED || s || void 0 !== l || (null == r || r(), l = m(() => {
                                            l = void 0, _()
                                        }, i), i = Math.min(2 * i, 1e4))
                                    };
                                n.addEventListener("open", o), n.addEventListener("annotation.updated", a), n.addEventListener("error", u), r = () => {
                                    n.removeEventListener("open", o), n.removeEventListener("annotation.updated", a), n.removeEventListener("error", u), n.close()
                                }
                            };
                        _();
                        let u = g(() => {
                            d()
                        }, 1e4);
                        return () => {
                            s = !0, null == r || r(), void 0 !== l && clearTimeout(l), clearInterval(u), null == a || a.abort()
                        }
                    }(eu, oQ, () => ry.current, e => {
                        var t, n;
                        let {
                            id: o,
                            kind: r
                        } = e;
                        if ("placement" === r) {
                            for (let [e, n] of om.current)
                                if (n === o) {
                                    null === (t = oy.current) || void 0 === t || t.placements.forget(e), nH(t => t.filter(t => t.id !== e));
                                    break
                                }
                        } else if ("rearrange" === r) {
                            for (let [e, t] of op.current)
                                if (t === o) {
                                    null === (n = oy.current) || void 0 === n || n.rearrange.forget(e), n4(t => {
                                        if (!t) return null;
                                        let n = t.sections.filter(t => t.id !== e);
                                        return 0 === n.length ? null : { ...t,
                                            sections: n
                                        }
                                    });
                                    break
                                }
                        } else {
                            if (!rp.current.some(e => e.id === o)) return;
                            o4(e => new Set(e).add(o))
                        }
                    })
                }, [eu, nM, oQ]), (0, l.useEffect)(() => {
                    if (!eu || !nM) return;
                    let e = "disconnected" === rc.current,
                        t = "connected" === oq;
                    rc.current = oq, e && t && eT(async () => {
                        try {
                            let e = td(z).filter(nt);
                            if (0 === e.length) return;
                            let t = window.location.origin,
                                n = "".concat(t).concat(z),
                                o = oQ,
                                r = [];
                            if (o) try {
                                r = eH(await tk(eu, o)).annotations
                            } catch (e) {
                                o = null
                            }
                            o || (o = (await tw(eu, n)).id, eD.current && oX(o), tb(z, o));
                            let l = new Set(r.map(e => e.id)),
                                a = e.filter(e => !l.has(e.id));
                            if (a.length > 0) {
                                let t = (await Promise.allSettled(a.map(e => eF(eu, o, { ...e,
                                        sessionId: o,
                                        url: n
                                    })))).map((e, t) => "fulfilled" === e.status ? e.value : (console.warn("[Agentation] Failed to sync annotation on reconnect:", e.reason), a[t])),
                                    l = [...r, ...t];
                                eQ(e, l, o)
                            }
                        } catch (e) {
                            console.warn("[Agentation] Failed to sync on reconnect:", e)
                        }
                    })
                }, [oq, eu, nM, oQ, z, eT]);
                let rx = (0, l.useCallback)(() => {
                    e3 || (e7(!0), nI(!1), eC(!1), m(() => {
                        (function(e) {
                            try {
                                e ? sessionStorage.setItem(tv, "1") : sessionStorage.removeItem(tv)
                            } catch (e) {}
                        })(!0), e4(!0), e7(!1)
                    }, 400))
                }, [e3]);
                (0, l.useEffect)(() => {
                    if (!eo || !nM || !et || 0 === et.length || eX.length > 0) return;
                    let e = [];
                    return e.push(m(() => {
                        eC(!0)
                    }, en - 200)), et.forEach((t, n) => {
                        e.push(m(() => {
                            let e = document.querySelector(t.selector);
                            if (!e) return;
                            let o = j(e),
                                {
                                    name: r,
                                    path: l
                                } = E(e),
                                a = {
                                    id: "demo-".concat(Date.now(), "-").concat(n),
                                    x: (o.left + o.width / 2) / window.innerWidth * 100,
                                    y: o.top + o.height / 2 + window.scrollY,
                                    comment: t.comment,
                                    element: r,
                                    elementPath: l,
                                    timestamp: Date.now(),
                                    selectedText: t.selectedText,
                                    boundingBox: {
                                        x: o.left,
                                        y: o.top + window.scrollY,
                                        width: o.width,
                                        height: o.height
                                    },
                                    nearbyText: I(e),
                                    cssClasses: D(e)
                                };
                            eG(e => [...e, a])
                        }, en + 300 * n))
                    }), () => {
                        e.forEach(clearTimeout)
                    }
                }, [eo, nM, et, en]), (0, l.useEffect)(() => {
                    let e = () => {
                        nj(window.scrollY), eR(e => e + 1), nS(!0), ru.current && clearTimeout(ru.current), ru.current = m(() => {
                            nS(!1)
                        }, 150)
                    };
                    return eE.addEventListener("scroll", e, {
                        passive: !0,
                        capture: !0
                    }), () => {
                        eE.removeEventListener("scroll", e, !0), ru.current && clearTimeout(ru.current)
                    }
                }, [eE]), (0, l.useEffect)(() => {
                    if (!nM) return;
                    let e = eX.filter(e => !o6.has(e.id));
                    e.length > 0 ? oQ ? tu(z, e, oQ) : t_(z, e) : localStorage.removeItem(tc(z))
                }, [eX, z, nM, oQ, tV, o6]), (0, l.useEffect)(() => {
                    if (nM && !nX.current) {
                        nX.current = !0;
                        let e = function(e) {
                            try {
                                let t = localStorage.getItem("".concat(th).concat(e));
                                if (!t) return [];
                                return JSON.parse(t)
                            } catch (e) {
                                return []
                            }
                        }(z);
                        e.length > 0 && nH(e)
                    }
                }, [nM, z]), (0, l.useEffect)(() => {
                    if (nM && nX.current && !nU) {
                        let e = nF.filter(e => !oo.includes(e));
                        e.length > 0 ? function(e, t) {
                            try {
                                localStorage.setItem("".concat(th).concat(e), JSON.stringify(t))
                            } catch (e) {}
                        }(z, e) : function(e) {
                            try {
                                localStorage.removeItem("".concat(th).concat(e))
                            } catch (e) {}
                        }(z)
                    }
                }, [nF, z, nM, nU, oo]), (0, l.useEffect)(() => {
                    if (nM && !n3.current) {
                        n3.current = !0;
                        let e = function(e) {
                            try {
                                let t = localStorage.getItem("".concat(tm).concat(e));
                                if (!t) return null;
                                return JSON.parse(t)
                            } catch (e) {
                                return null
                            }
                        }(z);
                        e && n4({ ...e,
                            sections: e.sections.map(e => {
                                var t;
                                return { ...e,
                                    currentRect: null !== (t = e.currentRect) && void 0 !== t ? t : { ...e.originalRect
                                    }
                                }
                            })
                        })
                    }
                }, [nM, z]), (0, l.useEffect)(() => {
                    nM && n3.current && !nU && (n6 && n6 !== ol ? function(e, t) {
                        try {
                            localStorage.setItem("".concat(tm).concat(e), JSON.stringify(t))
                        } catch (e) {}
                    }(z, n6) : function(e) {
                        try {
                            localStorage.removeItem("".concat(tm).concat(e))
                        } catch (e) {}
                    }(z))
                }, [n6, z, nM, nU, ol]);
                let rb = (0, l.useRef)(!1);
                (0, l.useEffect)(() => {
                    if (nM && !rb.current) {
                        rb.current = !0;
                        let e = function(e) {
                            try {
                                let t = localStorage.getItem("".concat(tg).concat(e));
                                if (!t) return null;
                                return JSON.parse(t)
                            } catch (e) {
                                return null
                            }
                        }(z);
                        e && (n7.current = {
                            rearrange: e.rearrange,
                            placements: e.placements || []
                        }, e.purpose && n1(e.purpose))
                    }
                }, [nM, z]), (0, l.useEffect)(() => {
                    var e, t, n, o, r;
                    if (!nM || !rb.current || tV) return;
                    let l = n7.current;
                    nU ? (null !== (t = null == n6 ? void 0 : null === (e = n6.sections) || void 0 === e ? void 0 : e.length) && void 0 !== t ? t : 0) > 0 || nF.length > 0 || n0 ? tp(z, {
                        rearrange: n6,
                        placements: nF,
                        purpose: n0
                    }) : ty(z) : (null !== (r = null === (o = l.rearrange) || void 0 === o ? void 0 : null === (n = o.sections) || void 0 === n ? void 0 : n.length) && void 0 !== r ? r : 0) > 0 || l.placements.length > 0 || n0 ? tp(z, {
                        rearrange: l.rearrange,
                        placements: l.placements,
                        purpose: n0
                    }) : ty(z)
                }, [n6, nF, n0, nU, z, nM, tV]), (0, l.useEffect)(() => {
                    nP && !n6 && n4({
                        sections: [],
                        originalOrder: [],
                        detectedAt: Date.now()
                    })
                }, [nP, n6]), (0, l.useEffect)(() => {
                    if (!eu || !oQ) return;
                    let e = {
                        create: e => eT(() => tj(eu, oQ, e)),
                        update: (e, t) => eT(() => tC(eu, e, t)),
                        remove: e => eT(() => tS(eu, e))
                    };
                    om.current = new Map, op.current = new Map;
                    let t = {
                        placements: tX(e, om.current, og.current.filter(e => "placement" === e.kind)),
                        rearrange: tX(e, op.current, og.current.filter(e => "rearrange" === e.kind))
                    };
                    return oy.current = t, () => {
                        t.placements.dispose(), t.rearrange.dispose(), oy.current === t && (oy.current = null)
                    }
                }, [eu, oQ, z, eT]), (0, l.useEffect)(() => {
                    var e;
                    let t = window.location.pathname + window.location.search + window.location.hash;
                    null === (e = oy.current) || void 0 === e || e.placements.replace(nF.filter(e => !oo.includes(e)).map(e => ({
                        id: e.id,
                        x: e.x / window.innerWidth * 100,
                        y: e.y,
                        comment: "Place ".concat(e.type, " at (").concat(Math.round(e.x), ", ").concat(Math.round(e.y), "), ").concat(e.width, "\xd7").concat(e.height, "px").concat(e.text ? ' — "'.concat(e.text, '"') : ""),
                        element: "[design:".concat(e.type, "]"),
                        elementPath: "[placement]",
                        timestamp: e.timestamp,
                        url: t,
                        intent: "change",
                        severity: "important",
                        kind: "placement",
                        placement: {
                            componentType: e.type,
                            width: e.width,
                            height: e.height,
                            scrollY: e.scrollY,
                            text: e.text
                        }
                    })))
                }, [nF, eu, oQ, z, oo]), (0, l.useEffect)(() => {
                    let e = oy.current;
                    if (!e) return;
                    if (n6 === ol) {
                        e.rearrange.replace([]);
                        return
                    }
                    let t = m(() => {
                        var t;
                        let n = window.location.pathname + window.location.search + window.location.hash,
                            o = [];
                        for (let e of null !== (t = null == n6 ? void 0 : n6.sections) && void 0 !== t ? t : []) {
                            let t = e.originalRect,
                                r = e.currentRect,
                                l = Math.abs(t.x - r.x) > 1 || Math.abs(t.y - r.y) > 1 || Math.abs(t.width - r.width) > 1 || Math.abs(t.height - r.height) > 1;
                            if (!l && !e.note) continue;
                            let a = e.note ? ' — "'.concat(e.note, '"') : "";
                            o.push({
                                id: e.id,
                                x: r.x / window.innerWidth * 100,
                                y: r.y,
                                comment: l ? "Move ".concat(e.label, " section (").concat(e.tagName, ") — from (").concat(Math.round(t.x), ",").concat(Math.round(t.y), ") ").concat(Math.round(t.width), "\xd7").concat(Math.round(t.height), " to (").concat(Math.round(r.x), ",").concat(Math.round(r.y), ") ").concat(Math.round(r.width), "\xd7").concat(Math.round(r.height)).concat(a) : "Note on ".concat(e.label, " section (").concat(e.tagName, ")").concat(a),
                                element: e.selector,
                                elementPath: "[rearrange]",
                                timestamp: n6.detectedAt,
                                url: n,
                                intent: "change",
                                severity: "important",
                                kind: "rearrange",
                                rearrange: {
                                    selector: e.selector,
                                    label: e.label,
                                    tagName: e.tagName,
                                    originalRect: t,
                                    currentRect: r
                                }
                            })
                        }
                        e.rearrange.replace(o)
                    }, 300);
                    return () => clearTimeout(t)
                }, [n6, eu, oQ, z, ol]);
                let rv = (0, l.useCallback)(() => {
                    clearTimeout(ou.current), nA(!1), nW(!0)
                }, []);
                (0, l.useEffect)(() => () => clearTimeout(ou.current), []);
                let rw = (0, l.useCallback)(() => {
                        nA(!0), nW(!1), nQ(null), clearTimeout(ou.current), ou.current = m(() => {
                            nA(!1)
                        }, 300)
                    }, []),
                    rk = (0, l.useCallback)(() => {
                        var e, t, n;
                        let o = null === (e = te.current) || void 0 === e ? void 0 : e.getRootNode();
                        tr.current = !!(null == o ? void 0 : o.activeElement) && !!(null === (t = e9.current) || void 0 === t ? void 0 : t.contains(o.activeElement)), tr.current && (null == o || null === (n = o.activeElement) || void 0 === n || n.blur()), nI(!1), nP && (nA(!0), nW(!1), nQ(null), clearTimeout(ou.current), ou.current = m(() => {
                            nA(!1)
                        }, 300)), eC(!1)
                    }, [nP]),
                    rj = (0, l.useCallback)(() => {
                        nL || (! function() {
                            if ("undefined" == typeof document || (h(), u.frozen)) return;
                            u.frozen = !0, u.frozenTimeoutQueue = [], u.frozenRAFQueue = [];
                            let e = document.getElementById(d);
                            e || ((e = document.createElement("style")).id = d), e.textContent = "\n    *".concat(c, ",\n    *").concat(c, "::before,\n    *").concat(c, "::after {\n      animation-play-state: paused !important;\n      transition: none !important;\n    }\n  "), document.head.appendChild(e), u.pausedAnimations = [];
                            try {
                                document.getAnimations().forEach(e => {
                                    var t, n;
                                    "running" !== e.playState || (n = null === (t = e.effect) || void 0 === t ? void 0 : t.target) && i.some(e => {
                                        var t;
                                        return !!(null === (t = n.closest) || void 0 === t ? void 0 : t.call(n, "[".concat(e, "]")))
                                    }) || (e.pause(), u.pausedAnimations.push(e))
                                })
                            } catch (e) {}
                            document.querySelectorAll("video").forEach(e => {
                                e.paused || (e.dataset.wasPaused = "false", e.pause())
                            })
                        }(), nR(!0))
                    }, [nL]),
                    rC = (0, l.useCallback)(() => {
                        nL && (y(), nR(!1))
                    }, [nL]),
                    rS = (0, l.useCallback)(() => {
                        nL ? rC() : rj()
                    }, [nL, rj, rC]),
                    rM = (0, l.useCallback)(function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oL,
                            t = e.filter(e => e.element.isConnected);
                        if (0 === t.length) {
                            oR([]);
                            return
                        }
                        let n = t[0],
                            o = n.element,
                            r = t.length > 1,
                            l = t.map(e => j(e.element));
                        if (r) {
                            let e = {
                                    left: Math.min(...l.map(e => e.left)),
                                    top: Math.min(...l.map(e => e.top)),
                                    right: Math.max(...l.map(e => e.right)),
                                    bottom: Math.max(...l.map(e => e.bottom))
                                },
                                n = t.slice(0, 5).map(e => e.name).join(", "),
                                r = t.length > 5 ? " +".concat(t.length - 5, " more") : "",
                                a = l.map(e => ({
                                    x: e.left,
                                    y: e.top + window.scrollY,
                                    width: e.width,
                                    height: e.height
                                })),
                                s = t[t.length - 1].element,
                                i = l[l.length - 1],
                                c = i.left + i.width / 2,
                                d = i.top + i.height / 2,
                                _ = ne(s);
                            tT({
                                id: Date.now().toString(),
                                x: c / window.innerWidth * 100,
                                y: _ ? d : d + window.scrollY,
                                clientY: d,
                                element: "".concat(t.length, " elements: ").concat(n).concat(r),
                                elementPath: "multi-select",
                                boundingBox: {
                                    x: e.left,
                                    y: e.top + window.scrollY,
                                    width: e.right - e.left,
                                    height: e.bottom - e.top
                                },
                                isMultiSelect: !0,
                                isFixed: _,
                                elementBoundingBoxes: a,
                                multiSelectElements: t.map(e => e.element),
                                targetElement: s,
                                fullPath: Q(o),
                                accessibility: Y(o),
                                computedStyles: H(o),
                                computedStylesObj: A(o),
                                nearbyElements: B(o),
                                cssClasses: D(o),
                                nearbyText: I(o),
                                sourceFile: nn(o),
                                attributes: N(o, eB)
                            })
                        } else {
                            let e = l[0],
                                t = ne(o);
                            tT({
                                id: Date.now().toString(),
                                x: e.left / window.innerWidth * 100,
                                y: t ? e.top : e.top + window.scrollY,
                                clientY: e.top,
                                element: n.name,
                                elementPath: n.path,
                                boundingBox: {
                                    x: e.left,
                                    y: t ? e.top : e.top + window.scrollY,
                                    width: e.width,
                                    height: e.height
                                },
                                isFixed: t,
                                fullPath: Q(o),
                                accessibility: Y(o),
                                computedStyles: H(o),
                                computedStylesObj: A(o),
                                nearbyElements: B(o),
                                cssClasses: D(o),
                                nearbyText: I(o),
                                reactComponents: n.reactComponents,
                                targetElement: o,
                                sourceFile: nn(o),
                                attributes: N(o, eB)
                            })
                        }
                        oR([]), tE(null)
                    }, [oL, eB]);
                (0, l.useEffect)(() => {
                    !ek && (tT(null), nm(null), nb(null), nw([]), tE(null), nI(!1), oR([]), oE.current = !1, nL && rC())
                }, [ek, nL, rC]), (0, l.useEffect)(() => () => {
                    y()
                }, []), (0, l.useEffect)(() => {
                    if (!ek) return;
                    let e = document.createElement("style");
                    return e.id = "agentation-cursor", e.textContent = "\n      body { cursor: crosshair !important; }\n      body :is(".concat("p, span, h1, h2, h3, h4, h5, h6, li, td, th, label, blockquote, figcaption, caption, legend, dt, dd, pre, code, em, strong, b, i, u, s, a, time, address, cite, q, abbr, dfn, mark, small, sub, sup, [contenteditable]", ") { cursor: text !important; }\n    "), document.head.appendChild(e), () => {
                        let e = document.getElementById("agentation-cursor");
                        e && e.remove()
                    }
                }, [ek]), (0, l.useEffect)(() => {
                    if (null !== ok && ek) return document.documentElement.setAttribute("data-drawing-hover", ""), () => document.documentElement.removeAttribute("data-drawing-hover")
                }, [ok, ek]), (0, l.useEffect)(() => {
                    if (!ek || tD || nh || of || nP) return;
                    let e = null,
                        t = (e, t, n) => {
                            let o = q(e, t),
                                r = n ? K(e, t) : o;
                            if (!r || R(r, "[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")) {
                                tE(null);
                                return
                            }
                            let {
                                name: l,
                                elementName: a,
                                path: s,
                                reactComponents: i
                            } = t2(r, "off", eB);
                            tE({
                                element: l,
                                elementName: a,
                                elementPath: s,
                                rect: j(r),
                                reactComponents: i,
                                isPiercing: n && r !== o
                            }), tB({
                                x: e,
                                y: t
                            })
                        },
                        n = n => {
                            if (R(n.composedPath()[0] || n.target, "[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")) {
                                e = null, tE(null);
                                return
                            }
                            e = {
                                x: n.clientX,
                                y: n.clientY
                            }, t(n.clientX, n.clientY, t8(n))
                        },
                        o = n => {
                            ("Meta" === n.key || "Control" === n.key) && e && t(e.x, e.y, t8(n))
                        },
                        r = () => {
                            e = null, tE(null)
                        };
                    return eE.addEventListener("mousemove", n), eE.addEventListener("keydown", o), eE.addEventListener("keyup", o), eE.addEventListener("mouseleave", r), window.addEventListener("blur", r), () => {
                        eE.removeEventListener("mousemove", n), eE.removeEventListener("keydown", o), eE.removeEventListener("keyup", o), eE.removeEventListener("mouseleave", r), window.removeEventListener("blur", r)
                    }
                }, [ek, tD, nh, of , nP, "off", eB]);
                let rN = (0, l.useCallback)((e, t) => {
                    var n, o, r, l, a;
                    if (nh && !o7) {
                        null === (o = r_.current) || void 0 === o || o.shake();
                        return
                    }
                    if (tD && !o3) {
                        let e = null === (r = e9.current) || void 0 === r ? void 0 : r.querySelector("[data-annotation-popup]:not([data-annotation-card]) textarea");
                        if (null == e ? void 0 : e.value.trim()) {
                            null === (l = rd.current) || void 0 === l || l.shake();
                            return
                        }
                        o8(!0)
                    }
                    if (ng.current = null != t ? t : null, np.current = null !== (a = null == t ? void 0 : t.matches(":focus-visible")) && void 0 !== a && a, nf(!1), o9(!1), nm(e), nl(null), ns(null), nc([]), null === (n = e.elementBoundingBoxes) || void 0 === n ? void 0 : n.length) {
                        let t = [];
                        for (let n of e.elementBoundingBoxes) {
                            let e = G(n.x + n.width / 2, n.y + n.height / 2 - window.scrollY, n);
                            e && t.push(e)
                        }
                        nw(t), nb(null)
                    } else if (e.boundingBox) {
                        let t = e.boundingBox,
                            n = G(t.x + t.width / 2, e.isFixed ? t.y + t.height / 2 : t.y + t.height / 2 - window.scrollY, t);
                        if (n) {
                            let e = j(n),
                                o = e.width / t.width,
                                r = e.height / t.height;
                            o < .5 || r < .5 ? nb(null) : nb(n)
                        } else nb(null);
                        nw([])
                    } else nb(null), nw([])
                }, [tD, o3, nh, o7]);
                (0, l.useEffect)(() => {
                    if (!ek || of || nP) return;
                    let e = e => {
                        var t, n, o;
                        let r;
                        if (ra.current) {
                            ra.current = !1, e.preventDefault(), e.stopPropagation();
                            return
                        }
                        let l = e.composedPath()[0] || e.target;
                        if (R(l, "[data-feedback-toolbar]") || R(l, "[data-annotation-popup]") || R(l, "[data-annotation-marker]")) return;
                        if (t8(e) && !tD && !nh) {
                            e.preventDefault(), e.stopPropagation(), oE.current = e.shiftKey;
                            let t = K(e.clientX, e.clientY);
                            if (!t) return;
                            let n = j(t),
                                {
                                    name: o,
                                    path: r,
                                    reactComponents: l
                                } = t2(t, "off", eB),
                                a = oL.findIndex(e => e.element === t);
                            a >= 0 ? oR(e => e.filter((e, t) => t !== a)) : oR(e => [...e, {
                                element: t,
                                rect: n,
                                name: o,
                                path: r,
                                reactComponents: null != l ? l : void 0
                            }]);
                            return
                        }
                        let a = R(l, "button, a, input, select, textarea, [role='button'], [onclick]");
                        if (oz.blockInteractions && (e.preventDefault(), e.stopPropagation()), tD && !o3) {
                            if (a && !oz.blockInteractions) return;
                            e.preventDefault(), null === (n = rd.current) || void 0 === n || n.shake();
                            return
                        }
                        if (nh && !o7) {
                            if (a && !oz.blockInteractions) return;
                            e.preventDefault(), null === (o = r_.current) || void 0 === o || o.shake();
                            return
                        }
                        e.preventDefault();
                        let s = q(e.clientX, e.clientY);
                        if (!s) return;
                        let {
                            name: i,
                            path: c,
                            reactComponents: d
                        } = t2(s, "off", eB), _ = j(s), u = e.clientX / window.innerWidth * 100, h = ne(s), m = h ? e.clientY : e.clientY + window.scrollY, g = null === (t = s.ownerDocument.defaultView) || void 0 === t ? void 0 : t.getSelection();
                        g && g.toString().trim().length > 0 && (r = g.toString().trim().slice(0, 500));
                        let p = A(s),
                            y = H(s);
                        o8(!1), tT({
                            id: Date.now().toString(),
                            x: u,
                            y: m,
                            clientY: e.clientY,
                            element: i,
                            elementPath: c,
                            selectedText: r,
                            boundingBox: {
                                x: _.left,
                                y: h ? _.top : _.top + window.scrollY,
                                width: _.width,
                                height: _.height
                            },
                            nearbyText: I(s),
                            cssClasses: D(s),
                            isFixed: h,
                            fullPath: Q(s),
                            accessibility: Y(s),
                            computedStyles: y,
                            computedStylesObj: p,
                            nearbyElements: B(s),
                            reactComponents: null != d ? d : void 0,
                            sourceFile: nn(s),
                            attributes: N(s, eB),
                            frame: function(e, t, n) {
                                let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : document,
                                    r = [];
                                for (let t = b(e.ownerDocument, o); t; t = b(t.ownerDocument, o)) r.unshift(t);
                                if (!r.length) return;
                                let l = r.map(e => {
                                        var o, r;
                                        let l = w(e);
                                        return t = (t - l.x) / l.sx, n = (n - l.y) / l.sy, {
                                            index: S(e.ownerDocument).indexOf(e),
                                            id: e.id || void 0,
                                            url: null !== (r = null === (o = x(e)) || void 0 === o ? void 0 : o.URL) && void 0 !== r ? r : ""
                                        }
                                    }),
                                    a = e.ownerDocument.defaultView,
                                    s = !1;
                                for (let t = e; t; t = t.parentElement)
                                    if (["fixed", "sticky"].includes(a.getComputedStyle(t).position)) {
                                        s = !0;
                                        break
                                    }
                                let i = s ? 0 : a.scrollX,
                                    c = s ? 0 : a.scrollY,
                                    d = e.getBoundingClientRect();
                                return {
                                    path: l,
                                    x: t + i,
                                    y: n + c,
                                    fixed: s,
                                    boundingBox: {
                                        x: d.left + i,
                                        y: d.top + c,
                                        width: d.width,
                                        height: d.height
                                    }
                                }
                            }(s, e.clientX, e.clientY),
                            targetElement: s
                        }), tE(null)
                    };
                    return eE.addEventListener("click", e, !0), () => eE.removeEventListener("click", e, !0)
                }, [ek, of , nP, tD, o3, nh, o7, oz.blockInteractions, "off", eB, oL]), (0, l.useEffect)(() => {
                    if (!ek) return;
                    let e = e => {
                            let t = ("Meta" === e.key || "Control" === e.key) && !t8(e),
                                n = "Shift" === e.key && oE.current;
                            (t || n) && !ro.current && oL.length > 0 && rM()
                        },
                        t = () => {
                            var e;
                            oE.current = !1, oR([]), tE(null), rn.current = null, ro.current = null, rt(!1), null === (e = rl.current) || void 0 === e || e.replaceChildren()
                        };
                    return eE.addEventListener("keyup", e), window.addEventListener("blur", t), () => {
                        eE.removeEventListener("keyup", e), window.removeEventListener("blur", t)
                    }
                }, [ek, oL, rM]), (0, l.useEffect)(() => {
                    if (!ek || tD || of || nP) return;
                    let e = e => {
                        if (0 !== e.button) return;
                        ra.current = !1;
                        let t = e.composedPath()[0] || e.target;
                        if (R(t, "[data-feedback-toolbar]") || R(t, "[data-annotation-marker]") || R(t, "[data-annotation-popup]")) return;
                        let n = new Set(["P", "SPAN", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "TD", "TH", "LABEL", "BLOCKQUOTE", "FIGCAPTION", "CAPTION", "LEGEND", "DT", "DD", "PRE", "CODE", "EM", "STRONG", "B", "I", "U", "S", "A", "TIME", "ADDRESS", "CITE", "Q", "ABBR", "DFN", "MARK", "SMALL", "SUB", "SUP"]);
                        !t8(e) && (n.has(t.tagName) || t.isContentEditable) || (e.preventDefault(), rn.current = {
                            x: e.clientX,
                            y: e.clientY
                        })
                    };
                    return eE.addEventListener("mousedown", e), () => eE.removeEventListener("mousedown", e)
                }, [ek, tD, of , nP]), (0, l.useEffect)(() => {
                    if (!ek || tD) return;
                    let e = e => {
                        if (!rn.current) return;
                        let t = e.clientX - rn.current.x,
                            n = e.clientY - rn.current.y,
                            o = t * t + n * n;
                        if (!re && o >= 64 && (ro.current = rn.current, rt(!0), e.preventDefault()), (re || o >= 64) && ro.current) {
                            if (rr.current) {
                                let t = Math.min(ro.current.x, e.clientX),
                                    n = Math.min(ro.current.y, e.clientY),
                                    o = Math.abs(e.clientX - ro.current.x),
                                    r = Math.abs(e.clientY - ro.current.y);
                                rr.current.style.transform = "translate(".concat(t, "px, ").concat(n, "px)"), rr.current.style.width = "".concat(o, "px"), rr.current.style.height = "".concat(r, "px")
                            }
                            let t = Date.now();
                            if (t - rs.current < 50) return;
                            rs.current = t;
                            let n = ro.current.x,
                                o = ro.current.y,
                                r = Math.min(n, e.clientX),
                                l = Math.min(o, e.clientY),
                                a = Math.max(n, e.clientX),
                                s = Math.max(o, e.clientY),
                                i = (r + a) / 2,
                                c = (l + s) / 2,
                                d = new Set;
                            for (let [e, t] of [
                                    [r, l],
                                    [a, l],
                                    [r, s],
                                    [a, s],
                                    [i, c],
                                    [i, l],
                                    [i, s],
                                    [r, c],
                                    [a, c]
                                ])
                                for (let n of document.elementsFromPoint(e, t)) n instanceof HTMLElement && d.add(n);
                            for (let e of eE.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th, div, span, section, article, aside, nav"))
                                if (e instanceof HTMLElement) {
                                    let t = j(e),
                                        n = t.left + t.width / 2,
                                        o = t.top + t.height / 2,
                                        i = n >= r && n <= a && o >= l && o <= s,
                                        c = Math.min(t.right, a) - Math.max(t.left, r),
                                        _ = Math.min(t.bottom, s) - Math.max(t.top, l),
                                        u = c > 0 && _ > 0 ? c * _ : 0,
                                        h = t.width * t.height,
                                        m = h > 0 ? u / h : 0;
                                    (i || m > .5) && d.add(e)
                                }
                            let _ = [],
                                u = new Set(["BUTTON", "A", "INPUT", "IMG", "P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "LABEL", "TD", "TH", "SECTION", "ARTICLE", "ASIDE", "NAV"]);
                            for (let e of d) {
                                if (R(e, "[data-feedback-toolbar]") || R(e, "[data-annotation-marker]")) continue;
                                let t = j(e);
                                if ((!(t.width > .8 * window.innerWidth) || !(t.height > .5 * window.innerHeight)) && !(t.width < 10) && !(t.height < 10) && t.left < a && t.right > r && t.top < s && t.bottom > l) {
                                    let n = e.tagName,
                                        o = u.has(n);
                                    if (!o && ("DIV" === n || "SPAN" === n)) {
                                        let t = e.textContent && e.textContent.trim().length > 0,
                                            n = null !== e.onclick || "button" === e.getAttribute("role") || "link" === e.getAttribute("role") || e.classList.contains("clickable") || e.hasAttribute("data-clickable");
                                        (t || n) && !e.querySelector("p, h1, h2, h3, h4, h5, h6, button, a") && (o = !0)
                                    }
                                    if (o) {
                                        let e = !1;
                                        for (let n of _)
                                            if (n.left <= t.left && n.right >= t.right && n.top <= t.top && n.bottom >= t.bottom) {
                                                e = !0;
                                                break
                                            }
                                        e || _.push(t)
                                    }
                                }
                            }
                            if (rl.current) {
                                let e = rl.current;
                                for (; e.children.length > _.length;) e.removeChild(e.lastChild);
                                _.forEach((t, n) => {
                                    let o = e.children[n];
                                    o || ((o = document.createElement("div")).className = eM.selectedElementHighlight, e.appendChild(o)), o.style.transform = "translate(".concat(t.left, "px, ").concat(t.top, "px)"), o.style.width = "".concat(t.width, "px"), o.style.height = "".concat(t.height, "px")
                                })
                            }
                        }
                    };
                    return eE.addEventListener("mousemove", e, {
                        passive: !0
                    }), () => eE.removeEventListener("mousemove", e)
                }, [ek, tD, re, 8]), (0, l.useEffect)(() => {
                    if (!ek) return;
                    let e = e => {
                        let t = ro.current;
                        if (re && t) {
                            ra.current = !0;
                            let n = Math.min(t.x, e.clientX),
                                o = Math.min(t.y, e.clientY),
                                r = Math.max(t.x, e.clientX),
                                l = Math.max(t.y, e.clientY),
                                a = [];
                            eE.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th").forEach(e => {
                                if (!(e instanceof HTMLElement) || R(e, "[data-feedback-toolbar]") || R(e, "[data-annotation-marker]")) return;
                                let t = j(e);
                                (!(t.width > .8 * window.innerWidth) || !(t.height > .5 * window.innerHeight)) && !(t.width < 10) && !(t.height < 10) && t.left < r && t.right > n && t.top < l && t.bottom > o && a.push({
                                    element: e,
                                    rect: t
                                })
                            });
                            let s = a.filter(e => {
                                    let {
                                        element: t
                                    } = e;
                                    return !a.some(e => {
                                        let {
                                            element: n
                                        } = e;
                                        return n !== t && t.contains(n)
                                    })
                                }),
                                i = e.clientX / window.innerWidth * 100,
                                c = e.clientY + window.scrollY,
                                d = (t8(e) || oL.length > 0) && !tD && !nh;
                            if (s.length > 0) {
                                if (d) {
                                    let t = [...oL];
                                    for (let {
                                            element: e,
                                            rect: n
                                        } of s) {
                                        if (t.some(t => t.element === e)) continue;
                                        let {
                                            name: o,
                                            path: r,
                                            reactComponents: l
                                        } = t2(e, "off", eB);
                                        t.push({
                                            element: e,
                                            rect: n,
                                            name: o,
                                            path: r,
                                            reactComponents: null != l ? l : void 0
                                        })
                                    }
                                    oE.current = e.shiftKey, t8(e) ? oR(t) : rM(t)
                                } else {
                                    let t = s.reduce((e, t) => {
                                            let {
                                                rect: n
                                            } = t;
                                            return {
                                                left: Math.min(e.left, n.left),
                                                top: Math.min(e.top, n.top),
                                                right: Math.max(e.right, n.right),
                                                bottom: Math.max(e.bottom, n.bottom)
                                            }
                                        }, {
                                            left: 1 / 0,
                                            top: 1 / 0,
                                            right: -1 / 0,
                                            bottom: -1 / 0
                                        }),
                                        n = s.slice(0, 5).map(e => {
                                            let {
                                                element: t
                                            } = e;
                                            return E(t).name
                                        }).join(", "),
                                        o = s.length > 5 ? " +".concat(s.length - 5, " more") : "",
                                        r = s[0].element,
                                        l = A(r),
                                        a = H(r);
                                    tT({
                                        id: Date.now().toString(),
                                        x: i,
                                        y: c,
                                        clientY: e.clientY,
                                        element: "".concat(s.length, " elements: ").concat(n).concat(o),
                                        elementPath: "multi-select",
                                        boundingBox: {
                                            x: t.left,
                                            y: t.top + window.scrollY,
                                            width: t.right - t.left,
                                            height: t.bottom - t.top
                                        },
                                        isMultiSelect: !0,
                                        fullPath: Q(r),
                                        accessibility: Y(r),
                                        computedStyles: a,
                                        computedStylesObj: l,
                                        nearbyElements: B(r),
                                        cssClasses: D(r),
                                        nearbyText: I(r),
                                        sourceFile: nn(r),
                                        attributes: N(r, eB)
                                    })
                                }
                            } else if (d && !t8(e)) rM();
                            else if (!d) {
                                let t = Math.abs(r - n),
                                    a = Math.abs(l - o);
                                t > 20 && a > 20 && tT({
                                    id: Date.now().toString(),
                                    x: i,
                                    y: c,
                                    clientY: e.clientY,
                                    element: "Area selection",
                                    elementPath: "region at (".concat(Math.round(n), ", ").concat(Math.round(o), ")"),
                                    boundingBox: {
                                        x: n,
                                        y: o + window.scrollY,
                                        width: t,
                                        height: a
                                    },
                                    isMultiSelect: !0
                                })
                            }
                            tE(null)
                        } else re && (ra.current = !0);
                        rn.current = null, ro.current = null, rt(!1), rl.current && (rl.current.innerHTML = "")
                    };
                    return eE.addEventListener("mouseup", e), () => eE.removeEventListener("mouseup", e)
                }, [ek, re, tD, nh, "off", eB, oL, rM]);
                let rL = (0, l.useCallback)(async (e, t, n) => {
                        let o = oz.webhookUrl || ev;
                        if (!o || !oz.webhooksEnabled && !n) return !1;
                        try {
                            return (await fetch(o, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    event: e,
                                    timestamp: Date.now(),
                                    url: window.location.href,
                                    ...t
                                })
                            })).ok
                        } catch (e) {
                            return console.warn("[Agentation] Webhook failed:", e), !1
                        }
                    }, [ev, oz.webhookUrl, oz.webhooksEnabled]),
                    rR = (0, l.useCallback)(e => {
                        var t;
                        if (!tD || tD.isSubmitted) return;
                        let n = {
                            id: tD.id,
                            x: tD.x,
                            y: tD.y,
                            comment: e,
                            element: tD.element,
                            elementPath: tD.elementPath,
                            timestamp: Date.now(),
                            selectedText: tD.selectedText,
                            boundingBox: tD.boundingBox,
                            nearbyText: tD.nearbyText,
                            cssClasses: tD.cssClasses,
                            isMultiSelect: tD.isMultiSelect,
                            isFixed: tD.isFixed,
                            fullPath: tD.fullPath,
                            accessibility: tD.accessibility,
                            computedStyles: tD.computedStyles,
                            nearbyElements: tD.nearbyElements,
                            reactComponents: tD.reactComponents,
                            sourceFile: tD.sourceFile,
                            attributes: tD.attributes,
                            frame: tD.frame,
                            elementBoundingBoxes: tD.elementBoundingBoxes,
                            ...eu && oQ ? {
                                sessionId: oQ,
                                url: window.location.href,
                                status: "pending"
                            } : {}
                        };
                        eG(e => [...e, n]), tT({ ...tD,
                            isSubmitted: !0
                        }), ri.current = n.id, null == er || er(n), rL("annotation.add", {
                            annotation: n
                        }), o8(!0), null === (t = window.getSelection()) || void 0 === t || t.removeAllRanges(), eu && oQ && eT(async () => {
                            let e = await eF(eu, oQ, n);
                            if (O) {
                                let t = td(z);
                                tu(z, t.map(t => t.id === n.id ? { ...t,
                                    id: e.id
                                } : t), oQ)
                            }!(!eD.current || eW.current.has(n.id)) && e.id !== n.id && (o5.current.set(e.id, n.id), ri.current === n.id && (ri.current = e.id), eG(t => t.map(t => t.id === n.id ? { ...t,
                                id: e.id
                            } : t)), o1.current.delete(n.id) && o1.current.add(e.id))
                        }).catch(e => {
                            console.warn("[Agentation] Failed to sync annotation:", e)
                        })
                    }, [tD, er, rL, eu, oQ, eT, z, O]),
                    rE = (0, l.useCallback)(() => {
                        o8(!0)
                    }, []),
                    rI = (0, l.useCallback)(() => {
                        tT(null), o8(!1)
                    }, []),
                    rB = (0, l.useCallback)(e => {
                        if (eW.current.has(e)) return;
                        eW.current.add(e);
                        let t = eX.find(t => t.id === e);
                        (null == nh ? void 0 : nh.id) === e && (nf(!1), o9(!0)), o4(t => new Set(t).add(e)), t && (null == el || el(t), rL("annotation.delete", {
                            annotation: t
                        })), eu && eT(() => {
                            var t;
                            return tS(eu, null !== (t = ez.current.get(e)) && void 0 !== t ? t : e)
                        }).catch(e => {
                            console.warn("[Agentation] Failed to delete annotation from server:", e)
                        })
                    }, [eX, nh, el, rL, eu, eT]),
                    rD = (0, l.useCallback)(e => {
                        var t;
                        if (!e) {
                            nl(null), ns(null), nc([]);
                            return
                        }
                        if (nl(e.id), null === (t = e.elementBoundingBoxes) || void 0 === t ? void 0 : t.length) {
                            let t = [];
                            for (let n of e.elementBoundingBoxes) {
                                let e = G(n.x + n.width / 2, n.y + n.height / 2 - window.scrollY, n);
                                e && t.push(e)
                            }
                            nc(t), ns(null)
                        } else if (e.boundingBox) {
                            let t = e.boundingBox,
                                n = G(t.x + t.width / 2, e.isFixed ? t.y + t.height / 2 : t.y + t.height / 2 - window.scrollY, t);
                            if (n) {
                                let e = j(n),
                                    o = e.width / t.width,
                                    r = e.height / t.height;
                                o < .5 || r < .5 ? ns(null) : ns(n)
                            } else ns(null);
                            nc([])
                        } else ns(null), nc([])
                    }, []),
                    rT = (0, l.useCallback)(e => {
                        var t;
                        if (!nh) return;
                        let n = { ...nh,
                            comment: e
                        };
                        nm(n), eG(e => e.map(e => e.id === nh.id ? n : e)), null == ea || ea(n), rL("annotation.update", {
                            annotation: n
                        }), eu && eT(() => {
                            var t;
                            return tC(eu, null !== (t = ez.current.get(nh.id)) && void 0 !== t ? t : nh.id, {
                                comment: e
                            })
                        }).catch(e => {
                            console.warn("[Agentation] Failed to update annotation on server:", e)
                        }), nf(np.current || !!(null === (t = ng.current) || void 0 === t ? void 0 : t.matches(":hover"))), o9(!0)
                    }, [nh, ea, rL, eu, eT]),
                    rz = (0, l.useCallback)(() => {
                        var e;
                        nf(np.current || !!(null === (e = ng.current) || void 0 === e ? void 0 : e.matches(":hover"))), o9(!0)
                    }, []),
                    rP = (0, l.useCallback)(() => {
                        ny && nh && !tD && nl(nh.id), nm(null), nb(null), nw([]), o9(!1)
                    }, [ny, nh, tD]),
                    rW = (0, l.useCallback)((e, t) => {
                        if (!e.length && !t) return;
                        tK(!0);
                        let n = {
                            placements: [...oi.current.placements, ...e],
                            rearrange: null != t ? t : oi.current.rearrange
                        };
                        oi.current = n, or(n.placements), oa(n.rearrange), clearTimeout(t$.current), t$.current = m(() => {
                            nH(e => e.filter(e => !n.placements.includes(e))), n4(e => e === n.rearrange ? null : e), oi.current = {
                                placements: [],
                                rearrange: null
                            }, or([]), oa(null), t$.current = void 0, no()
                        }, 200)
                    }, [no]),
                    rO = (0, l.useCallback)(() => {
                        var e, t, n;
                        if (!eD.current) return;
                        let o = new Map(rp.current.map(e => [e.id, e])),
                            r = [];
                        for (let n of eX) {
                            let l = null !== (t = o.get(null !== (e = ez.current.get(n.id)) && void 0 !== e ? e : n.id)) && void 0 !== t ? t : o.get(n.id);
                            !l || l.comment !== n.comment || eW.current.has(l.id) || r.includes(l) || r.push(l)
                        }
                        let l = r.length,
                            a = os.current,
                            s = nF.filter(e => a.designPlacements.includes(e) && !oi.current.placements.includes(e)),
                            i = n6 === a.rearrangeState && n6 !== oi.current.rearrange ? n6 : null,
                            c = ob.filter(e => ow.current.includes(e));
                        if (0 !== l || 0 !== c.length || 0 !== s.length || i) {
                            for (let e of r) eW.current.add(e.id), tJ.current.add(e.id), tZ.current.add(e.id);
                            if (o4(e => new Set([...e, ...r.map(e => e.id)])), null == es || es(r), rL("annotations.clear", {
                                    annotations: r
                                }), eu && Promise.all(r.map(e => eT(() => {
                                    var t;
                                    return tS(eu, null !== (t = ez.current.get(e.id)) && void 0 !== t ? t : e.id)
                                }).catch(e => {
                                    console.warn("[Agentation] Failed to delete annotation from server:", e)
                                }))), tK(!0), ov(e => e.filter(e => !c.includes(e))), c.length > 0 && c.length === ow.current.length) {
                                let e = oC.current;
                                null == e || null === (n = e.getContext("2d")) || void 0 === n || n.clearRect(0, 0, e.width, e.height)
                            }
                            rW(s, i), nU === a.blankCanvas && n0 === a.wireframePurpose && nF === a.designPlacements && n6 === a.rearrangeState && (nU && nq(!1), n0 && n1(""), n7.current = {
                                rearrange: null,
                                placements: []
                            }, ty(z)), no()
                        }
                    }, [z, eX, ob, nF, n6, nU, n0, es, rL, eu, eT, no, rW]),
                    rA = (0, l.useCallback)(async () => {
                        let e;
                        let t = tW.start(),
                            n = window.location.pathname + window.location.search + window.location.hash,
                            o = nP && nU;
                        if (o) {
                            if (0 === nF.length && !n6 && !n0) return;
                            e = F ? tA(n, F) : ""
                        } else {
                            if (!(e = tF(eX, n, oz.outputDetail, {
                                    appName: F
                                })) && 0 === ob.length && 0 === nF.length && !n6) return;
                            e || (e = tA(n, F))
                        }
                        if (!o && ob.length > 0) {
                            let t = new Set;
                            for (let e of eX) null != e.drawingIndex && t.add(e.drawingIndex);
                            let n = oC.current;
                            n && (n.style.visibility = "hidden");
                            let o = [],
                                r = window.scrollY;
                            for (let e = 0; e < ob.length; e++) {
                                let n, l;
                                if (t.has(e)) continue;
                                let a = ob[e];
                                if (a.points.length < 2) continue;
                                let s = a.fixed ? a.points : a.points.map(e => ({
                                        x: e.x,
                                        y: e.y - r
                                    })),
                                    i = 1 / 0,
                                    c = 1 / 0,
                                    d = -1 / 0,
                                    _ = -1 / 0;
                                for (let e of s) i = Math.min(i, e.x), c = Math.min(c, e.y), d = Math.max(d, e.x), _ = Math.max(_, e.y);
                                let u = d - i,
                                    h = _ - c,
                                    m = Math.hypot(u, h),
                                    g = s[0],
                                    p = s[s.length - 1],
                                    y = Math.hypot(p.x - g.x, p.y - g.y),
                                    f = u / Math.max(h, 1);
                                if (y < .35 * m && m > 20) {
                                    let e = .15 * Math.max(u, h),
                                        t = 0;
                                    for (let n of s) {
                                        let o = n.x - i < e,
                                            r = d - n.x < e,
                                            l = n.y - c < e,
                                            a = _ - n.y < e;
                                        (o || r) && (l || a) && t++
                                    }
                                    n = t > .15 * s.length ? "box" : "circle"
                                } else n = f > 3 && h < 40 ? "underline" : y > .5 * m ? "arrow" : "drawing";
                                let x = Math.min(10, s.length),
                                    b = Math.max(1, Math.floor(s.length / x)),
                                    v = new Set,
                                    w = [],
                                    k = [g];
                                for (let e = b; e < s.length - 1; e += b) k.push(s[e]);
                                for (let e of (k.push(p), k)) {
                                    let t = q(e.x, e.y);
                                    if (!t || v.has(t) || R(t, "[data-feedback-toolbar]")) continue;
                                    v.add(t);
                                    let {
                                        name: n
                                    } = E(t);
                                    w.includes(n) || w.push(n)
                                }
                                let j = "".concat(Math.round(i), ",").concat(Math.round(c), " → ").concat(Math.round(d), ",").concat(Math.round(_));
                                if (("circle" === n || "box" === n) && w.length > 0) {
                                    let e = "box" === n ? "Boxed" : "Circled";
                                    l = "".concat(e, " **").concat(w[0], "**").concat(w.length > 1 ? " (and ".concat(w.slice(1).join(", "), ")") : "", " (region: ").concat(j, ")")
                                } else l = "underline" === n && w.length > 0 ? "Underlined **".concat(w[0], "** (").concat(j, ")") : "arrow" === n && w.length >= 2 ? "Arrow from **".concat(w[0], "** to **").concat(w[w.length - 1], "** (").concat(Math.round(g.x), ",").concat(Math.round(g.y), " → ").concat(Math.round(p.x), ",").concat(Math.round(p.y), ")") : w.length > 0 ? "".concat("arrow" === n ? "Arrow" : "Drawing", " near **").concat(w.join("**, **"), "** (region: ").concat(j, ")") : "Drawing at ".concat(j);
                                o.push(l)
                            }
                            n && (n.style.visibility = ""), o.length > 0 && (e += "\n**Drawings:**\n", o.forEach((t, n) => {
                                e += "".concat(n + 1, ". ").concat(t, "\n")
                            }))
                        }
                        if ((nF.length > 0 || o && n0) && (e += "\n" + ta(nF, {
                                width: window.innerWidth,
                                height: window.innerHeight
                            }, {
                                blankCanvas: nU,
                                wireframePurpose: n0 || void 0
                            }, oz.outputDetail)), n6) {
                            let t = ts(n6, oz.outputDetail, {
                                width: window.innerWidth,
                                height: window.innerHeight
                            });
                            t && (e += "\n" + t)
                        }
                        if (!(e = tH(eX, e, V))) {
                            tP(!1);
                            return
                        }
                        let r = !e_ || await tY(e);
                        null == ec || ec(e), tW.isCurrent(t) && (tP(r), r && (tW.schedule(t, () => tP(!1), 2e3), oz.autoClearAfterCopy && tW.schedule(t, rO, 500)))
                    }, [eX, ob, nF, n6, nU, nP, nZ, n0, z, oz.outputDetail, "off", eB, oz.autoClearAfterCopy, rO, tW, e_, V, F, ec]),
                    rF = t3(oz.webhookUrl) || t3(ev || ""),
                    rH = null != ed || rF && !oz.webhooksEnabled,
                    rY = ek ? rH ? 337 : 297 : 44,
                    rQ = (0, l.useCallback)(async () => {
                        let e = tO.start(),
                            t = window.location.href,
                            n = window.location.pathname + window.location.search + window.location.hash,
                            o = tF(eX, n, oz.outputDetail, {
                                appName: F
                            });
                        if (!o && 0 === nF.length && !n6) return;
                        if (o || (o = tA(n, F)), nF.length > 0 && (o += "\n" + ta(nF, {
                                width: window.innerWidth,
                                height: window.innerHeight
                            }, {
                                blankCanvas: nU,
                                wireframePurpose: n0 || void 0
                            }, oz.outputDetail)), n6) {
                            let e = ts(n6, oz.outputDetail, {
                                width: window.innerWidth,
                                height: window.innerHeight
                            });
                            e && (o += "\n" + e)
                        }
                        tU("sending");
                        let r = !0;
                        try {
                            await (null == ed ? void 0 : ed(o, eX))
                        } catch (e) {
                            console.warn("[Agentation] Submit callback failed:", e), r = !1
                        }
                        if (!tO.isCurrent(e)) return;
                        let l = !rF || await rL("submit", {
                                output: o,
                                annotations: eX,
                                url: t
                            }, !0),
                            a = r && l && rH;
                        tO.isCurrent(e) && (tU(a ? "sent" : "failed"), tO.schedule(e, () => tU("idle"), 2500), a && oz.autoClearAfterCopy && tO.schedule(e, rO, 500))
                    }, [ed, F, rL, eX, nF, n6, nU, nZ, z, oz.outputDetail, "off", eB, oz.autoClearAfterCopy, rO, rF, rH, tO]);
                (0, l.useEffect)(() => {
                    let e = function() {
                            var e;
                            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                            (null === (e = o$.current) || void 0 === e ? void 0 : e.dragging) && (o0.current = t, oZ(!1)), o$.current = null
                        },
                        t = t => {
                            let n = o$.current;
                            if (!n) return;
                            if ((1 & t.buttons) == 0) {
                                e();
                                return
                            }
                            let o = t.clientX - n.x,
                                r = t.clientY - n.y;
                            if (!n.dragging && Math.sqrt(o * o + r * r) > 10 && (n.dragging = !0, oZ(!0)), n.dragging) {
                                let e = n.toolbarX + o,
                                    t = n.toolbarY + r;
                                oK({
                                    x: e = Math.max(20 - (337 - rY), Math.min(window.innerWidth - 20 - 337, e)),
                                    y: t = Math.max(20, Math.min(window.innerHeight - 44 - 20, t))
                                })
                            }
                        },
                        n = () => e(!0),
                        o = () => e();
                    return eE.addEventListener("mousemove", t), eE.addEventListener("mouseup", n, !0), window.addEventListener("blur", o), () => {
                        eE.removeEventListener("mousemove", t), eE.removeEventListener("mouseup", n, !0), window.removeEventListener("blur", o)
                    }
                }, [rY]);
                let rX = (0, l.useCallback)(e => {
                    if (o0.current = !1, o$.current = null, 0 !== e.button || e.target.closest("button") && (e.target.closest("button") !== te.current || ek) || e.target.closest("[data-agentation-settings-panel]")) return;
                    let t = e.currentTarget.parentElement;
                    if (!t) return;
                    let n = j(t);
                    o$.current = {
                        x: e.clientX,
                        y: e.clientY,
                        toolbarX: n.left,
                        toolbarY: n.top,
                        dragging: !1
                    }
                }, [ek]);
                (0, l.useLayoutEffect)(() => {
                    if (!oG) return;
                    let e = () => {
                        let e = oG.x,
                            t = oG.y;
                        e = Math.max(20 - (337 - rY), Math.min(window.innerWidth - 20 - 337, e)), t = Math.max(20, Math.min(window.innerHeight - 44 - 20, t)), (e !== oG.x || t !== oG.y) && oK({
                            x: e,
                            y: t
                        })
                    };
                    return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                }, [oG, rY]), (0, l.useEffect)(() => {
                    if (!X) return;
                    let e = e => {
                            var t, n;
                            if (e.defaultPrevented || e.isComposing || e.altKey) return;
                            let o = e.composedPath()[0] || e.target,
                                r = "INPUT" === o.tagName || "TEXTAREA" === o.tagName || "SELECT" === o.tagName || o.isContentEditable;
                            if ("Escape" === e.key) {
                                if (ee && !tD && !nh && (ek || nE || nP || of || oL.length) && (e.preventDefault(), e.stopPropagation()), nE) {
                                    e.preventDefault(), nI(!1), null === (t = tn.current) || void 0 === t || t.focus();
                                    return
                                }
                                if (nP) {
                                    nY ? nQ(null) : rw();
                                    return
                                }
                                if ( of ) {
                                    ox(!1);
                                    return
                                }
                                if (oL.length > 0) {
                                    oR([]);
                                    return
                                }
                                tD || nh || ek && (oI(), rk())
                            }
                            if ((e.metaKey || e.ctrlKey) && e.shiftKey && ("f" === e.key || "F" === e.key)) {
                                e.preventDefault(), oI(), ek ? rk() : (null === (n = te.current) || void 0 === n || n.blur(), to.current = !0, eC(!0));
                                return
                            }!ek || r || e.metaKey || e.ctrlKey || e.repeat || (("p" === e.key || "P" === e.key) && (e.preventDefault(), oI(), rS()), ("l" === e.key || "L" === e.key) && (e.preventDefault(), oI(), of && ox(!1), nE && nI(!1), tD && rE(), nP ? rw() : rv()), ("h" === e.key || "H" === e.key) && eX.length > 0 && (e.preventDefault(), oI(), e2(e => !e)), ("c" === e.key || "C" === e.key) && (eX.length > 0 || nF.length > 0 || n6) && (e.preventDefault(), oI(), rA()), ("x" === e.key || "X" === e.key) && (eX.length > 0 || nF.length > 0 || n6) && (e.preventDefault(), oI(), rO(), nF.length > 0 && nH([]), n6 && n4(null)), ("s" === e.key || "S" === e.key) && eX.length > 0 && rH && "idle" === tQ && (e.preventDefault(), oI(), rQ()))
                        },
                        t = !!ee;
                    return eE.addEventListener("keydown", e, t), () => eE.removeEventListener("keydown", e, t)
                }, [X, ee, nh, ek, of , nP, nY, nF, n6, tD, eX.length, rH, tQ, rQ, rS, rA, rO, oL, nE, rk, rv, rw]);
                let rU = eX.length > 0,
                    rq = function() {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
                            t = new Map,
                            n = e => {
                                let n = t.get(e);
                                return n || (n = S(e), t.set(e, n)), n
                            };
                        return t => (function(e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document,
                                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : S,
                                o = e.frame;
                            if (!o) return e;
                            let r = t;
                            for (let e of o.path) {
                                let t = n(r),
                                    o = e.id ? t.find(t => t.id === e.id) : t[e.index],
                                    l = o && x(o);
                                if (!l || k(l.URL) !== k(e.url)) return null;
                                r = l
                            }
                            let l = r.defaultView,
                                a = o.fixed ? 0 : l.scrollX,
                                s = o.fixed ? 0 : l.scrollY,
                                i = o.x - a,
                                c = o.y - s;
                            for (let e = r, n = b(r, t); n; n = b(e, t)) {
                                let t = e.defaultView;
                                if (i < 0 || c < 0 || i > t.innerWidth || c > t.innerHeight) return null;
                                let o = w(n);
                                if (o.width <= 0 || o.height <= 0) return null;
                                i = o.x + i * o.sx, c = o.y + c * o.sy, e = n.ownerDocument
                            }
                            let d = o.boundingBox,
                                _ = C(r, new DOMRect(d.x - a, d.y - s, d.width, d.height), t),
                                u = t.defaultView;
                            return { ...e,
                                x: i / u.innerWidth * 100,
                                y: c + (e.isFixed ? 0 : u.scrollY),
                                boundingBox: {
                                    x: _.x,
                                    y: _.y + (e.isFixed ? 0 : u.scrollY),
                                    width: _.width,
                                    height: _.height
                                }
                            }
                        })(t, e, n)
                    }(),
                    rV = eX.filter(e => "placement" !== e.kind && "rearrange" !== e.kind),
                    rG = rV.flatMap((e, t) => {
                        let n = rq(e);
                        return n ? [{
                            annotation: n,
                            index: t
                        }] : []
                    }),
                    rK = tD && !tD.isSubmitted ? rq({ ...tD,
                        comment: "",
                        timestamp: 0
                    }) : null,
                    rJ = [...tf ? rG.map(e => ({ ...e,
                        pending: !1
                    })) : [], ...rK ? [{
                        annotation: rK,
                        index: rV.length,
                        pending: !0
                    }] : []];
                (0, l.useEffect)(() => {
                    let e = new Set(tf && !e6 ? rG.map(e => {
                        let {
                            annotation: t
                        } = e;
                        return t.id
                    }) : []);
                    for (let t of (ri.current && !e.has(ri.current) && (ri.current = null), o6)) e.has(t) || rf(t)
                }), (0, l.useEffect)(() => {
                    nh && o6.has(nh.id) && (nf(!1), o9(!0))
                }, [nh, o6]);
                let rZ = (0, l.useCallback)(e => {
                        tN || e.id === ri.current || rD(e)
                    }, [tN, rD]),
                    r$ = (0, l.useCallback)(e => {
                        nr === e && rD(null)
                    }, [nr, rD]),
                    r0 = (0, l.useCallback)((e, t) => {
                        if (nh && !o7) {
                            var n;
                            null === (n = r_.current) || void 0 === n || n.shake();
                            return
                        }
                        o3 && rI(), "delete" === oz.markerClickBehavior ? rB(e.id) : rN(e, t)
                    }, [oz.markerClickBehavior, rB, rN, o3, rI, nh, o7]),
                    r1 = null != nh ? nh : !rm || tD || tV ? null : eX.find(e => e.id === nr && !o6.has(e.id)),
                    r5 = nL ? "Resume animations" : "Pause animations",
                    r2 = nP ? "Exit layout mode" : "Layout mode",
                    r6 = e5 ? "Hide markers" : "Show markers",
                    r4 = "markdown" !== V && !tH(eX, "", V),
                    r3 = "object" == typeof V ? "Copy ".concat(V.attribute) : "source" === V ? "Copy source paths" : "classes" === V ? "Copy classes" : nP && nU ? "Copy layout" : "Copy feedback",
                    r8 = ek ? 0 : -1;
                return !nM || e6 ? null : (0, s.jsxs)($, {
                    host: "agentation-toolbar",
                    className: ew,
                    children: [(0, s.jsxs)("style", {
                        "data-agentation-styles": "toolbar",
                        children: [t5, t9]
                    }), (0, s.jsxs)("div", {
                        ref: e9,
                        className: eM.positionContext,
                        style: {
                            display: "contents"
                        },
                        "data-agentation-theme": oW ? "dark" : "light",
                        "data-agentation-accent": oz.annotationColorId,
                        "data-agentation-root": "",
                        children: [(0, s.jsx)("div", {
                            className: eM.toolbar,
                            "data-feedback-toolbar": !0,
                            "data-agentation-toolbar": !0,
                            "data-dragging": oJ || void 0,
                            style: oG ? {
                                left: oG.x,
                                top: oG.y,
                                right: "auto",
                                bottom: "auto"
                            } : void 0,
                            children: (0, s.jsxs)("div", {
                                className: "".concat(eM.toolbarContainer, " ").concat(ek ? eM.expanded : eM.collapsed, " ").concat(oA ? eM.entrance : "", " ").concat(e3 ? eM.hiding : "", " ").concat(rH ? eM.serverConnected : ""),
                                onMouseDown: rX,
                                children: [(0, s.jsxs)("div", {
                                    className: "".concat(eM.controlsContent, " ").concat(ek ? eM.visible : eM.hidden, " ").concat(oG && oG.y < 100 ? eM.tooltipBelow : "", " ").concat(nT || nE ? eM.tooltipsHidden : "", " ").concat(oS ? eM.tooltipsInSession : ""),
                                    ref: e => {
                                        tt.current = e, null == e || e.toggleAttribute("inert", !ek)
                                    },
                                    role: "group",
                                    "aria-label": "Feedback controls",
                                    "aria-hidden": !ek,
                                    onMouseEnter: oD,
                                    onMouseLeave: oT,
                                    children: [(0, s.jsxs)("div", {
                                        className: "".concat(eM.buttonWrapper, " ").concat(oG && oG.x < 120 ? eM.buttonWrapperAlignLeft : ""),
                                        children: [(0, s.jsx)("button", {
                                            className: eM.controlButton,
                                            onClick: e => {
                                                e.stopPropagation(), oI(), rS()
                                            },
                                            "data-active": nL,
                                            "aria-label": r5,
                                            "aria-pressed": nL,
                                            tabIndex: r8,
                                            children: (0, s.jsx)(ep, {
                                                size: 24,
                                                isPaused: nL
                                            })
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: [r5, X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "P"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: eM.buttonWrapper,
                                        children: [(0, s.jsx)("button", {
                                            className: "".concat(eM.controlButton, " ").concat(oW ? "" : eM.light),
                                            onClick: e => {
                                                e.stopPropagation(), oI(), of && ox(!1), nE && nI(!1), tD && rE(), nP ? rw() : rv()
                                            },
                                            "data-active": nP,
                                            "aria-label": r2,
                                            "aria-pressed": nP,
                                            tabIndex: r8,
                                            style: nP && nU ? {
                                                color: "#f97316",
                                                background: "rgba(249, 115, 22, 0.25)"
                                            } : void 0,
                                            children: (0, s.jsx)(ej, {
                                                size: 21
                                            })
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: [r2, X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "L"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: eM.buttonWrapper,
                                        children: [(0, s.jsx)("button", {
                                            className: eM.controlButton,
                                            onClick: e => {
                                                e.stopPropagation(), oI(), e2(!e5)
                                            },
                                            disabled: !rU || nP,
                                            "aria-label": r6,
                                            tabIndex: r8,
                                            children: (0, s.jsx)(eg, {
                                                size: 24,
                                                isOpen: e5
                                            })
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: [r6, X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "H"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: eM.buttonWrapper,
                                        children: [(0, s.jsx)("button", {
                                            className: "".concat(eM.controlButton, " ").concat(tz ? eM.statusShowing : ""),
                                            onClick: e => {
                                                e.stopPropagation(), oI(), rA()
                                            },
                                            disabled: r4 || (nP && nU ? 0 === nF.length && !(null == n6 ? void 0 : null === (t = n6.sections) || void 0 === t ? void 0 : t.length) : !rU && 0 === ob.length && 0 === nF.length && !(null == n6 ? void 0 : null === (n = n6.sections) || void 0 === n ? void 0 : n.length)),
                                            "data-active": tz,
                                            "aria-label": r3,
                                            tabIndex: r8,
                                            children: (0, s.jsx)(eh, {
                                                size: 24,
                                                copied: tz,
                                                tint: nP && nU && (nF.length > 0 || (null == n6 ? void 0 : null === (o = n6.sections) || void 0 === o ? void 0 : o.length)) ? "#f97316" : void 0
                                            })
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: [r4 ? "No matching metadata" : r3, X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "C"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "".concat(eM.buttonWrapper, " ").concat(eM.sendButtonWrapper, " ").concat(ek && rH ? eM.sendButtonVisible : ""),
                                        children: [(0, s.jsxs)("button", {
                                            className: "".concat(eM.controlButton, " ").concat("sent" === tQ || "failed" === tQ ? eM.statusShowing : ""),
                                            onClick: e => {
                                                e.stopPropagation(), oI(), rQ()
                                            },
                                            disabled: !rU || !rH || "sending" === tQ,
                                            "data-no-hover": "sent" === tQ || "failed" === tQ,
                                            tabIndex: ek && rH ? 0 : -1,
                                            "aria-label": "Send Annotations",
                                            "aria-hidden": !rH,
                                            children: [(0, s.jsx)(em, {
                                                size: 24,
                                                state: tQ
                                            }), rU && "idle" === tQ && (0, s.jsx)("span", {
                                                className: eM.buttonBadge,
                                                children: eX.length
                                            })]
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: ["Send Annotations", X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "S"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: eM.buttonWrapper,
                                        children: [(0, s.jsx)("button", {
                                            className: eM.controlButton,
                                            onClick: e => {
                                                e.stopPropagation(), oI(), rO()
                                            },
                                            disabled: !rU && 0 === ob.length && 0 === nF.length && !(null == n6 ? void 0 : null === (r = n6.sections) || void 0 === r ? void 0 : r.length),
                                            "data-danger": !0,
                                            "aria-label": "Clear all",
                                            tabIndex: r8,
                                            children: (0, s.jsx)(ef, {
                                                size: 24
                                            })
                                        }), (0, s.jsxs)("span", {
                                            className: eM.buttonTooltip,
                                            children: ["Clear all", X && (0, s.jsx)("span", {
                                                className: eM.shortcut,
                                                children: "X"
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: eM.buttonWrapper,
                                        children: [(0, s.jsx)("button", {
                                            ref: tn,
                                            "aria-label": "Settings",
                                            "aria-expanded": nE,
                                            tabIndex: r8,
                                            className: eM.controlButton,
                                            onClick: e => {
                                                e.stopPropagation(), oI(), nP && rw(), tl.current = !nE && 0 === e.detail, nI(!nE)
                                            },
                                            children: (0, s.jsx)(ey, {
                                                size: 24
                                            })
                                        }), eu && "disconnected" !== oq && (0, s.jsx)("span", {
                                            className: "".concat(eM.mcpIndicator, " ").concat(eM[oq], " ").concat(nE ? eM.hidden : ""),
                                            title: "connected" === oq ? "MCP Connected" : "MCP Connecting..."
                                        }), (0, s.jsx)("span", {
                                            className: eM.buttonTooltip,
                                            children: "Settings"
                                        })]
                                    }), (0, s.jsx)("div", {
                                        className: eM.divider
                                    }), (0, s.jsx)("div", {
                                        className: eM.togglePlaceholder,
                                        "aria-hidden": "true"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "".concat(eM.buttonWrapper, " ").concat(eM.toggleWrapper, " ").concat(oG && oG.y < 100 ? eM.tooltipBelow : "", " ").concat(!ek || nT || nE ? eM.tooltipsHidden : "", " ").concat(oS ? eM.tooltipsInSession : "", " ").concat(oG && oG.x > window.innerWidth - 120 ? eM.buttonWrapperAlignRight : ""),
                                    onMouseEnter: oD,
                                    onMouseLeave: oT,
                                    children: [(0, s.jsx)("button", {
                                        ref: te,
                                        type: "button",
                                        className: "".concat(eM.toggleContent, " ").concat(ek ? eM.expandedToggle : ""),
                                        "aria-label": ek ? "Exit" : "Start feedback mode",
                                        "aria-expanded": ek,
                                        "aria-keyshortcuts": X ? "Meta+Shift+F Control+Shift+F" : void 0,
                                        title: ek ? void 0 : X ? "Start feedback mode (⌘⇧F / Ctrl+Shift+F)" : "Start feedback mode",
                                        onClick: e => {
                                            if (o0.current) {
                                                o0.current = !1, e.preventDefault();
                                                return
                                            }
                                            e.stopPropagation(), ek ? (oI(), rk()) : (e.currentTarget.blur(), to.current = 0 === e.detail, eC(!0))
                                        },
                                        children: (0, s.jsxs)("span", {
                                            className: eM.toggleIcon,
                                            children: [(0, s.jsx)(eN, {
                                                active: ek
                                            }), rV.length > 0 && (0, s.jsx)("span", {
                                                className: "".concat(eM.badge, " ").concat(ek ? eM.fadeOut : "", " ").concat(oA ? eM.entrance : ""),
                                                children: rV.length
                                            })]
                                        })
                                    }), (0, s.jsxs)("span", {
                                        className: eM.buttonTooltip,
                                        "aria-hidden": !ek,
                                        children: ["Exit", X && (0, s.jsx)("span", {
                                            className: eM.shortcut,
                                            children: "Esc"
                                        })]
                                    })]
                                }), (0, s.jsx)(eU, {
                                    visible: nP && ek,
                                    activeType: nY,
                                    onSelect: e => {
                                        nQ(nY === e ? null : e)
                                    },
                                    isDarkMode: oW,
                                    sectionCount: null !== (L = null == n6 ? void 0 : n6.sections.length) && void 0 !== L ? L : 0,
                                    onDetectSections: () => {
                                        var e, t;
                                        let n = function() {
                                                let e = document.querySelector("main") || document.body,
                                                    t = Array.from(e.children),
                                                    n = t;
                                                e !== document.body && t.length < 3 && (n = Array.from(document.body.children));
                                                let o = [];
                                                return n.forEach((e, t) => {
                                                    if (!(e instanceof HTMLElement)) return;
                                                    let n = e.tagName.toLowerCase();
                                                    if (eK.has(n) || e.hasAttribute("data-feedback-toolbar") || e.closest("[data-feedback-toolbar]")) return;
                                                    let r = window.getComputedStyle(e);
                                                    if ("none" === r.display || "hidden" === r.visibility) return;
                                                    let l = e.getBoundingClientRect();
                                                    if (l.height < 40) return;
                                                    let a = eq.has(n),
                                                        s = e.getAttribute("role") && eV[e.getAttribute("role")],
                                                        i = "div" === n && l.height >= 60;
                                                    if (!a && !s && !i) return;
                                                    let c = window.scrollY,
                                                        d = eJ(e),
                                                        _ = {
                                                            x: l.x,
                                                            y: d ? l.y : l.y + c,
                                                            width: l.width,
                                                            height: l.height
                                                        };
                                                    o.push({
                                                        id: "rs-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 7)),
                                                        label: e$(e),
                                                        tagName: n,
                                                        selector: eZ(e),
                                                        role: e.getAttribute("role"),
                                                        className: e0(e),
                                                        textSnippet: e1(e),
                                                        originalRect: _,
                                                        currentRect: { ..._
                                                        },
                                                        originalIndex: t,
                                                        isFixed: d
                                                    })
                                                }), o
                                            }(),
                                            o = null !== (e = null == n6 ? void 0 : n6.sections) && void 0 !== e ? e : [],
                                            r = new Set(o.map(e => e.selector)),
                                            l = n.filter(e => !r.has(e.selector));
                                        n4({
                                            sections: [...o, ...l],
                                            originalOrder: [...null !== (t = null == n6 ? void 0 : n6.originalOrder) && void 0 !== t ? t : [], ...l.map(e => e.id)],
                                            detectedAt: Date.now()
                                        })
                                    },
                                    placementCount: nF.length,
                                    onClearPlacements: () => {
                                        rW(nF, n6)
                                    },
                                    blankCanvas: nU,
                                    onBlankCanvasChange: e => {
                                        let t = {
                                            sections: [],
                                            originalOrder: [],
                                            detectedAt: Date.now()
                                        };
                                        e ? (n8.current = {
                                            rearrange: n6,
                                            placements: nF
                                        }, n4(n7.current.rearrange || t), nH(n7.current.placements), nQ(null)) : (n7.current = {
                                            rearrange: n6,
                                            placements: nF
                                        }, n4(n8.current.rearrange || t), nH(n8.current.placements)), nq(e)
                                    },
                                    wireframePurpose: n0,
                                    onWireframePurposeChange: n1,
                                    Tooltip: eS,
                                    onDragStart: (e, t) => {
                                        var n;
                                        t.preventDefault();
                                        let o = eL[e],
                                            r = null,
                                            l = !1,
                                            a = t.clientX,
                                            s = t.clientY,
                                            i = t.target.closest("[data-feedback-toolbar]"),
                                            c = null !== (n = null == i ? void 0 : i.getBoundingClientRect().top) && void 0 !== n ? n : window.innerHeight,
                                            d = t => {
                                                let n = t.clientX - a,
                                                    i = t.clientY - s;
                                                if (!l && (Math.abs(n) > 4 || Math.abs(i) > 4)) {
                                                    var d;
                                                    l = !0, (r = document.createElement("div")).className = "".concat(eP.dragPreview).concat(nU ? " ".concat(eP.dragPreviewWireframe) : ""), null === (d = e9.current) || void 0 === d || d.appendChild(r)
                                                }
                                                if (!r) return;
                                                let _ = 1 - Math.pow(1 - Math.min(1, Math.max(0, c - t.clientY) / 180), 2),
                                                    u = Math.min(140, .18 * o.width),
                                                    h = Math.min(90, .18 * o.height),
                                                    m = 28 + (u - 28) * _,
                                                    g = 20 + (h - 20) * _;
                                                r.style.width = "".concat(m, "px"), r.style.height = "".concat(g, "px"), r.style.left = "".concat(t.clientX - m / 2, "px"), r.style.top = "".concat(t.clientY - g / 2, "px"), r.style.opacity = "".concat(.5 + .5 * _), r.textContent = _ > .25 ? e : ""
                                            },
                                            _ = t => {
                                                if (window.removeEventListener("mousemove", d), window.removeEventListener("mouseup", _), r && r.remove(), l) {
                                                    let n = o.width,
                                                        r = o.height,
                                                        l = window.scrollY,
                                                        a = Math.max(0, t.clientX - n / 2),
                                                        s = Math.max(0, t.clientY + l - r / 2),
                                                        i = {
                                                            id: "dp-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 7)),
                                                            type: e,
                                                            x: a,
                                                            y: s,
                                                            width: n,
                                                            height: r,
                                                            scrollY: l,
                                                            timestamp: Date.now()
                                                        };
                                                    nH(e => [...e, i]), nQ(null), oc.current = new Set, oe(e => e + 1)
                                                }
                                            };
                                        window.addEventListener("mousemove", d), window.addEventListener("mouseup", _)
                                    }
                                }), (0, s.jsx)(t0, {
                                    settings: oz,
                                    onSettingsChange: oH,
                                    isDarkMode: oW,
                                    onToggleTheme: oY,
                                    isDevMode: !1,
                                    connectionStatus: oq,
                                    endpoint: eu,
                                    onExited: rh,
                                    isOpen: ek && nE,
                                    toolbarNearBottom: !!oG && oG.y < 230,
                                    settingsPage: nB,
                                    onSettingsPageChange: nD,
                                    onHideToolbar: rx
                                })]
                            })
                        }), (nP || nO) && (0, s.jsx)("div", {
                            className: "".concat(eP.blankCanvas, " ").concat(nV ? eP.visible : "", " ").concat(n5 ? eP.gridActive : ""),
                            style: {
                                "--canvas-opacity": nK
                            },
                            "data-feedback-toolbar": !0
                        }), nP && nU && nV && (0, s.jsxs)("div", {
                            className: eP.wireframeNotice,
                            "data-feedback-toolbar": !0,
                            children: [(0, s.jsxs)("div", {
                                className: eP.wireframeOpacityRow,
                                children: [(0, s.jsx)("span", {
                                    className: eP.wireframeOpacityLabel,
                                    children: "Toggle Opacity"
                                }), (0, s.jsx)("input", {
                                    type: "range",
                                    className: eP.wireframeOpacitySlider,
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: nK,
                                    onChange: e => nJ(Number(e.target.value))
                                })]
                            }), (0, s.jsxs)("div", {
                                className: eP.wireframeNoticeTitleRow,
                                children: [(0, s.jsx)("span", {
                                    className: eP.wireframeNoticeTitle,
                                    children: "Wireframe Mode"
                                }), (0, s.jsx)("span", {
                                    className: eP.wireframeNoticeDivider
                                }), (0, s.jsx)("button", {
                                    className: eP.wireframeStartOver,
                                    onClick: () => {
                                        rW(nF, n6), n7.current = {
                                            rearrange: null,
                                            placements: []
                                        }, n1(""), ty(z)
                                    },
                                    children: "Start Over"
                                })]
                            }), "Drag components onto the canvas.", (0, s.jsx)("br", {}), "Copied output will only include the wireframed layout."]
                        }), (nP || nO) && (0, s.jsx)(eA, {
                            placements: nF,
                            onChange: nH,
                            activeComponent: nO ? null : nY,
                            onActiveComponentChange: nQ,
                            isDarkMode: oW,
                            exiting: nO,
                            onInteractionChange: n2,
                            passthrough: !nY,
                            extraSnapRects: null == n6 ? void 0 : n6.sections.map(e => e.currentRect),
                            deselectSignal: n9,
                            clearingPlacements: oo,
                            wireframe: nU,
                            onSelectionChange: (e, t) => {
                                oc.current = e, t || (od.current = new Set, on(e => e + 1))
                            },
                            onDragMove: (e, t) => {
                                let n = od.current;
                                if (n.size && n6) {
                                    if (!o_.current)
                                        for (let e of (o_.current = new Map, n6.sections)) n.has(e.id) && o_.current.set(e.id, {
                                            x: e.currentRect.x,
                                            y: e.currentRect.y
                                        });
                                    for (let r of n6.sections) {
                                        var o;
                                        if (!n.has(r.id) || !o_.current.get(r.id)) continue;
                                        let l = null === (o = e9.current) || void 0 === o ? void 0 : o.querySelector('[data-rearrange-section="'.concat(r.id, '"]'));
                                        l && (l.style.transform = "translate(".concat(e, "px, ").concat(t, "px)"))
                                    }
                                }
                            },
                            onDragEnd: (e, t, n) => {
                                let o = od.current,
                                    r = o_.current;
                                if (o_.current = null, o.size && n6 && r) {
                                    for (let e of o) {
                                        var l;
                                        let t = null === (l = e9.current) || void 0 === l ? void 0 : l.querySelector('[data-rearrange-section="'.concat(e, '"]'));
                                        t && (t.style.transform = "")
                                    }
                                    n && n4(n => n ? { ...n,
                                        sections: n.sections.map(n => {
                                            let o = r.get(n.id);
                                            return o ? { ...n,
                                                currentRect: { ...n.currentRect,
                                                    x: Math.max(0, o.x + e),
                                                    y: Math.max(0, o.y + t)
                                                }
                                            } : n
                                        })
                                    } : n)
                                }
                            }
                        }), (nP || nO) && n6 && (0, s.jsx)(e8, {
                            rearrangeState: n6,
                            onChange: n4,
                            isDarkMode: oW,
                            exiting: nO,
                            blankCanvas: nU,
                            extraSnapRects: nF.map(e => ({
                                x: e.x,
                                y: e.y,
                                width: e.width,
                                height: e.height
                            })),
                            clearing: n6 === ol,
                            deselectSignal: ot,
                            onSelectionChange: (e, t) => {
                                od.current = e, t || (oc.current = new Set, oe(e => e + 1))
                            },
                            onDragMove: (e, t) => {
                                let n = oc.current;
                                if (n.size) {
                                    if (!o_.current)
                                        for (let e of (o_.current = new Map, nF)) n.has(e.id) && o_.current.set(e.id, {
                                            x: e.x,
                                            y: e.y
                                        });
                                    for (let r of n) {
                                        var o;
                                        let n = null === (o = e9.current) || void 0 === o ? void 0 : o.querySelector('[data-design-placement="'.concat(r, '"]'));
                                        n && (n.style.transform = "translate(".concat(e, "px, ").concat(t, "px)"))
                                    }
                                }
                            },
                            onDragEnd: (e, t, n) => {
                                let o = oc.current,
                                    r = o_.current;
                                if (o_.current = null, o.size && r) {
                                    for (let e of o) {
                                        var l;
                                        let t = null === (l = e9.current) || void 0 === l ? void 0 : l.querySelector('[data-design-placement="'.concat(e, '"]'));
                                        t && (t.style.transform = "")
                                    }
                                    n && nH(n => n.map(n => {
                                        let o = r.get(n.id);
                                        return o ? { ...n,
                                            x: Math.max(0, o.x + e),
                                            y: Math.max(0, o.y + t)
                                        } : n
                                    }))
                                }
                            }
                        }), (0, s.jsx)("canvas", {
                            ref: oC,
                            className: "".concat(eM.drawCanvas, " ").concat( of ? eM.active : ""),
                            "aria-hidden": "true",
                            style: {
                                opacity: rm ? 1 : 0,
                                transition: "opacity 0.15s ease"
                            },
                            "data-feedback-toolbar": !0
                        }), (0, s.jsx)("div", {
                            className: eM.markersLayer,
                            "data-feedback-toolbar": !0,
                            children: rJ.filter(e => {
                                let {
                                    annotation: t
                                } = e;
                                return !t.isFixed
                            }).map((e, t, n) => {
                                var o;
                                let {
                                    annotation: r,
                                    index: l,
                                    pending: a
                                } = e;
                                return (0, s.jsx)(tG, {
                                    annotation: r,
                                    pending: a,
                                    globalIndex: l,
                                    layerIndex: t,
                                    layerSize: n.length,
                                    isExiting: a ? o3 : tN,
                                    isClearing: tJ.current.has(r.id),
                                    isAnimated: o1.current.has(r.id),
                                    isNew: ri.current === r.id,
                                    onEnterComplete: o2,
                                    isHovered: !tN && nr === r.id,
                                    isRemoving: o6.has(r.id),
                                    onRemoveComplete: rf,
                                    isEditingAny: !!nh,
                                    renumberFrom: nd,
                                    markerClickBehavior: oz.markerClickBehavior,
                                    onHoverEnter: rZ,
                                    onHoverLeave: r$,
                                    onClick: r0,
                                    onContextMenu: rN
                                }, null !== (o = o5.current.get(r.id)) && void 0 !== o ? o : r.id)
                            })
                        }), (0, s.jsx)("div", {
                            className: eM.fixedMarkersLayer,
                            "data-feedback-toolbar": !0,
                            children: rJ.filter(e => {
                                let {
                                    annotation: t
                                } = e;
                                return t.isFixed
                            }).map((e, t, n) => {
                                var o;
                                let {
                                    annotation: r,
                                    index: l,
                                    pending: a
                                } = e;
                                return (0, s.jsx)(tG, {
                                    annotation: r,
                                    pending: a,
                                    globalIndex: l,
                                    layerIndex: t,
                                    layerSize: n.length,
                                    isExiting: a ? o3 : tN,
                                    isClearing: tJ.current.has(r.id),
                                    isAnimated: o1.current.has(r.id),
                                    isNew: ri.current === r.id,
                                    onEnterComplete: o2,
                                    isHovered: !tN && nr === r.id,
                                    isRemoving: o6.has(r.id),
                                    onRemoveComplete: rf,
                                    isEditingAny: !!nh,
                                    renumberFrom: nd,
                                    markerClickBehavior: oz.markerClickBehavior,
                                    onHoverEnter: rZ,
                                    onHoverLeave: r$,
                                    onClick: r0,
                                    onContextMenu: rN
                                }, null !== (o = o5.current.get(r.id)) && void 0 !== o ? o : r.id)
                            })
                        }), ek && tR && !tD && !nh && !nC && !re && (0, s.jsx)(t1, {
                            x: tI.x,
                            y: tI.y,
                            elementName: tR.elementName,
                            reactComponents: tR.reactComponents
                        }), ek && (0, s.jsxs)("div", {
                            className: eM.overlay,
                            "data-feedback-toolbar": !0,
                            style: tD || nh ? {
                                zIndex: "inherit"
                            } : void 0,
                            children: [(null == tR ? void 0 : tR.rect) && !tD && !nC && !re && (0, s.jsx)("div", {
                                className: "".concat(eM.hoverHighlight, " ").concat(eM.enter),
                                style: {
                                    left: tR.rect.left,
                                    top: tR.rect.top,
                                    width: tR.rect.width,
                                    height: tR.rect.height,
                                    borderColor: "color-mix(in srgb, var(--agentation-color-accent) 50%, transparent)",
                                    backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 4%, transparent)",
                                    ...tR.isPiercing ? {
                                        borderStyle: "dashed"
                                    } : {}
                                }
                            }), oL.filter(e => e.element.isConnected).map((e, t) => {
                                let n = j(e.element),
                                    o = oL.length > 1;
                                return (0, s.jsx)("div", {
                                    className: o ? eM.multiSelectOutline : eM.singleSelectOutline,
                                    style: {
                                        position: "fixed",
                                        left: n.left,
                                        top: n.top,
                                        width: n.width,
                                        height: n.height,
                                        ...o ? {} : {
                                            borderColor: "color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",
                                            backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"
                                        }
                                    }
                                }, t)
                            }), nr && !tD && (() => {
                                var e;
                                let t = eX.find(e => e.id === nr);
                                if (!(null == t ? void 0 : t.boundingBox)) return null;
                                if (null === (e = t.elementBoundingBoxes) || void 0 === e ? void 0 : e.length) return ni.length > 0 ? ni.filter(e => e.isConnected).map((e, t) => {
                                    let n = j(e);
                                    return (0, s.jsx)("div", {
                                        className: "".concat(eM.multiSelectOutline, " ").concat(eM.enter),
                                        style: {
                                            left: n.left,
                                            top: n.top,
                                            width: n.width,
                                            height: n.height
                                        }
                                    }, "hover-outline-live-".concat(t))
                                }) : t.elementBoundingBoxes.map((e, t) => (0, s.jsx)("div", {
                                    className: "".concat(eM.multiSelectOutline, " ").concat(eM.enter),
                                    style: {
                                        left: e.x,
                                        top: e.y - nk,
                                        width: e.width,
                                        height: e.height
                                    }
                                }, "hover-outline-".concat(t)));
                                let n = na && na.isConnected ? j(na) : null,
                                    o = n ? {
                                        x: n.left,
                                        y: n.top,
                                        width: n.width,
                                        height: n.height
                                    } : {
                                        x: t.boundingBox.x,
                                        y: t.isFixed ? t.boundingBox.y : t.boundingBox.y - nk,
                                        width: t.boundingBox.width,
                                        height: t.boundingBox.height
                                    },
                                    r = t.isMultiSelect;
                                return (0, s.jsx)("div", {
                                    className: "".concat(r ? eM.multiSelectOutline : eM.singleSelectOutline, " ").concat(eM.enter),
                                    style: {
                                        left: o.x,
                                        top: o.y,
                                        width: o.width,
                                        height: o.height,
                                        ...r ? {} : {
                                            borderColor: "color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",
                                            backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"
                                        }
                                    }
                                })
                            })(), tD && (0, s.jsxs)(s.Fragment, {
                                children: [(null === (a = tD.multiSelectElements) || void 0 === a ? void 0 : a.length) ? tD.multiSelectElements.filter(e => e.isConnected).map((e, t) => {
                                    let n = j(e);
                                    return (0, s.jsx)("div", {
                                        className: "".concat(eM.multiSelectOutline, " ").concat(o3 ? eM.exit : eM.enter),
                                        style: {
                                            left: n.left,
                                            top: n.top,
                                            width: n.width,
                                            height: n.height
                                        }
                                    }, "pending-multi-".concat(t))
                                }) : tD.targetElement && tD.targetElement.isConnected ? (() => {
                                    let e = j(tD.targetElement);
                                    return (0, s.jsx)("div", {
                                        className: "".concat(eM.singleSelectOutline, " ").concat(o3 ? eM.exit : eM.enter),
                                        style: {
                                            left: e.left,
                                            top: e.top,
                                            width: e.width,
                                            height: e.height,
                                            borderColor: "color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",
                                            backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"
                                        }
                                    })
                                })() : tD.boundingBox && (0, s.jsx)("div", {
                                    className: "".concat(tD.isMultiSelect ? eM.multiSelectOutline : eM.singleSelectOutline, " ").concat(o3 ? eM.exit : eM.enter),
                                    style: {
                                        left: tD.boundingBox.x,
                                        top: tD.boundingBox.y - nk,
                                        width: tD.boundingBox.width,
                                        height: tD.boundingBox.height,
                                        ...tD.isMultiSelect ? {} : {
                                            borderColor: "color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",
                                            backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"
                                        }
                                    }
                                }), (() => {
                                    var e, t, n;
                                    let o = null !== (n = rq(tD)) && void 0 !== n ? n : tD,
                                        r = o.x,
                                        l = o.isFixed ? o.y : o.y - nk;
                                    return (0, s.jsx)(s.Fragment, {
                                        children: (0, s.jsx)(ei, {
                                            ref: rd,
                                            element: tD.element,
                                            selectedText: tD.selectedText,
                                            allowEmpty: "object" == typeof V && !!(null === (e = tD.attributes) || void 0 === e ? void 0 : e[V.attribute]),
                                            onOpenSource: Z && tD.sourceFile ? () => Z(tD.sourceFile) : void 0,
                                            computedStyles: tD.computedStylesObj,
                                            placeholder: "object" == typeof V && (null === (t = tD.attributes) || void 0 === t ? void 0 : t[V.attribute]) ? "Add a note (optional)" : "Area selection" === tD.element ? "What should change in this area?" : tD.isMultiSelect ? "Feedback for this group of elements..." : "What should change?",
                                            onSubmit: rR,
                                            onExitComplete: rI,
                                            onCancel: rE,
                                            isExiting: o3,
                                            lightMode: !oW,
                                            accentColor: tD.isMultiSelect ? "var(--agentation-color-green)" : "var(--agentation-color-accent)",
                                            style: {
                                                left: Math.max(160, Math.min(window.innerWidth - 160, r / 100 * window.innerWidth)),
                                                ...l > window.innerHeight - 290 ? {
                                                    bottom: window.innerHeight - l + 20
                                                } : {
                                                    top: l + 20
                                                }
                                            }
                                        }, tD.id)
                                    })
                                })()]
                            }), nh && (0, s.jsx)(s.Fragment, {
                                children: (null === (_ = nh.elementBoundingBoxes) || void 0 === _ ? void 0 : _.length) ? nv.length > 0 ? nv.filter(e => e.isConnected).map((e, t) => {
                                    let n = j(e);
                                    return (0, s.jsx)("div", {
                                        className: "".concat(eM.multiSelectOutline, " ").concat(eM.enter),
                                        style: {
                                            left: n.left,
                                            top: n.top,
                                            width: n.width,
                                            height: n.height
                                        }
                                    }, "edit-multi-live-".concat(t))
                                }) : nh.elementBoundingBoxes.map((e, t) => (0, s.jsx)("div", {
                                    className: "".concat(eM.multiSelectOutline, " ").concat(eM.enter),
                                    style: {
                                        left: e.x,
                                        top: e.y - nk,
                                        width: e.width,
                                        height: e.height
                                    }
                                }, "edit-multi-".concat(t))) : (() => {
                                    let e = nx && nx.isConnected ? j(nx) : null,
                                        t = e ? {
                                            x: e.left,
                                            y: e.top,
                                            width: e.width,
                                            height: e.height
                                        } : nh.boundingBox ? {
                                            x: nh.boundingBox.x,
                                            y: nh.isFixed ? nh.boundingBox.y : nh.boundingBox.y - nk,
                                            width: nh.boundingBox.width,
                                            height: nh.boundingBox.height
                                        } : null;
                                    return t ? (0, s.jsx)("div", {
                                        className: "".concat(nh.isMultiSelect ? eM.multiSelectOutline : eM.singleSelectOutline, " ").concat(eM.enter),
                                        style: {
                                            left: t.x,
                                            top: t.y,
                                            width: t.width,
                                            height: t.height,
                                            ...nh.isMultiSelect ? {} : {
                                                borderColor: "color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",
                                                backgroundColor: "color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"
                                            }
                                        }
                                    }) : null
                                })()
                            }), re && (0, s.jsxs)(s.Fragment, {
                                children: [(0, s.jsx)("div", {
                                    ref: rr,
                                    className: eM.dragSelection
                                }), (0, s.jsx)("div", {
                                    ref: rl,
                                    className: eM.highlightsContainer
                                })]
                            })]
                        }), (0, s.jsx)(tq, {
                            ref: r_,
                            annotation: r1 ? null !== (T = rq(r1)) && void 0 !== T ? T : nh : null,
                            editing: !!nh,
                            exiting: o7,
                            restorePreview: ny,
                            scrollY: nk,
                            lightMode: !oW,
                            onExited: rP,
                            editorProps: r1 ? {
                                element: r1.element,
                                selectedText: r1.selectedText,
                                allowEmpty: "object" == typeof V && !!(null === (v = r1.attributes) || void 0 === v ? void 0 : v[V.attribute]),
                                onOpenSource: Z && r1.sourceFile ? () => Z(r1.sourceFile) : void 0,
                                computedStyles: function(e) {
                                    if (!e) return;
                                    let t = {};
                                    for (let n of e.split(";").map(e => e.trim()).filter(Boolean)) {
                                        let e = n.indexOf(":");
                                        if (e > 0) {
                                            let o = n.slice(0, e).trim(),
                                                r = n.slice(e + 1).trim();
                                            o && r && (t[o] = r)
                                        }
                                    }
                                    return Object.keys(t).length > 0 ? t : void 0
                                }(r1.computedStyles),
                                placeholder: "Edit your feedback...",
                                initialValue: r1.comment,
                                submitLabel: "Save",
                                onSubmit: rT,
                                onCancel: rz,
                                onDelete: () => rB(r1.id),
                                accentColor: r1.isMultiSelect ? "var(--agentation-color-green)" : "var(--agentation-color-accent)"
                            } : void 0
                        })]
                    })]
                })
            }
        }
    }
]);