"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6684], {
        47706: function(e, t, l) {
            l.d(t, {
                S: function() {
                    return Y
                }
            });
            var r = l(81770),
                n = l(27618);

            function o(e) {
                let t = e.match(/^#([0-9a-f]{3,8})$/i);
                if (t) {
                    let e = t[1];
                    return 3 === e.length && (e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]), [parseInt(e.slice(0, 2), 16), parseInt(e.slice(2, 4), 16), parseInt(e.slice(4, 6), 16)]
                }
                let l = e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
                return l ? [+l[1], +l[2], +l[3]] : [128, 128, 128]
            }

            function a(e, t, l, r) {
                return "rgba(".concat(e, ", ").concat(t, ", ").concat(l, ", ").concat(r, ")")
            }

            function i(e, t) {
                let [l, r, n] = o(e), i = "dark" === t;
                return {
                    line: e,
                    lineWidth: 2,
                    fillTop: a(l, r, n, i ? .12 : .08),
                    fillBottom: a(l, r, n, 0),
                    gridLine: i ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)",
                    gridLabel: i ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.35)",
                    dotUp: "#22c55e",
                    dotDown: "#ef4444",
                    dotFlat: e,
                    glowUp: "rgba(34, 197, 94, 0.18)",
                    glowDown: "rgba(239, 68, 68, 0.18)",
                    glowFlat: a(l, r, n, .12),
                    badgeOuterBg: i ? "rgba(40, 40, 40, 0.95)" : "rgba(255, 255, 255, 0.95)",
                    badgeOuterShadow: i ? "rgba(0, 0, 0, 0.4)" : "rgba(0, 0, 0, 0.15)",
                    badgeBg: e,
                    badgeText: "#ffffff",
                    dashLine: a(l, r, n, .4),
                    refLine: i ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.12)",
                    refLabel: i ? "rgba(255, 255, 255, 0.45)" : "rgba(0, 0, 0, 0.4)",
                    timeLabel: i ? "rgba(255, 255, 255, 0.35)" : "rgba(0, 0, 0, 0.3)",
                    crosshairLine: i ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.12)",
                    tooltipBg: i ? "rgba(30, 30, 30, 0.95)" : "rgba(255, 255, 255, 0.95)",
                    tooltipText: i ? "#e5e5e5" : "#1a1a1a",
                    tooltipBorder: i ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.08)",
                    bgRgb: i ? [10, 10, 10] : [255, 255, 255],
                    labelFont: '11px "SF Mono", Menlo, Monaco, "Cascadia Code", monospace',
                    valueFont: '600 11px "SF Mono", Menlo, monospace',
                    badgeFont: '500 11px "SF Mono", Menlo, monospace'
                }
            }
            var u = ["#3b82f6", "#ef4444", "#22c55e", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#f97316"];

            function s(e, t, l) {
                let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16.67;
                return e + (t - e) * (1 - Math.pow(1 - l, r / 16.67))
            }

            function c(e, t, l, r) {
                let n = 1 / 0,
                    o = -1 / 0;
                for (let t of e) t.value < n && (n = t.value), t.value > o && (o = t.value);
                t < n && (n = t), t > o && (o = t), void 0 !== l && (l < n && (n = l), l > o && (o = l));
                let a = o - n,
                    i = a * (r ? .02 : .1) || (r ? .04 : .4);
                if (a < i) {
                    let e = (n + o) / 2;
                    n = e - i / 2, o = e + i / 2
                } else {
                    let e = a * (r ? .01 : .12);
                    n -= e, o += e
                }
                return {
                    min: n,
                    max: o
                }
            }

            function d(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 20;
                if (e.length < 5) return "flat";
                let l = Math.max(0, e.length - t),
                    r = 1 / 0,
                    n = -1 / 0;
                for (let t = l; t < e.length; t++) {
                    let l = e[t].value;
                    l < r && (r = l), l > n && (n = l)
                }
                let o = n - r;
                if (0 === o) return "flat";
                let a = Math.max(l, e.length - 5),
                    i = e[a].value,
                    u = e[e.length - 1].value - i,
                    s = .12 * o;
                return u > s ? "up" : u < -s ? "down" : "flat"
            }

            function h(e, t) {
                if (0 === e.length) return null;
                if (t <= e[0].time) return e[0].value;
                if (t >= e[e.length - 1].time) return e[e.length - 1].value;
                let l = 0,
                    r = e.length - 1;
                for (; r - l > 1;) {
                    let n = l + r >> 1;
                    e[n].time <= t ? l = n : r = n
                }
                let n = e[l],
                    o = e[r],
                    a = o.time - n.time;
                if (0 === a) return n.value;
                let i = (t - n.time) / a;
                return n.value + (o.value - n.value) * i
            }

            function f(e, t, l, r, n, o) {
                let {
                    w: a,
                    h: i,
                    pad: u,
                    valRange: c,
                    minVal: d,
                    maxVal: h,
                    toY: f
                } = t, g = i - u.top - u.bottom;
                if (g <= 0 || c <= 0) return;
                let p = g / c,
                    m = function(e, t, l, r) {
                        if (r > 0) {
                            let e = r * t;
                            if (e >= .5 * l && e <= 4 * l) return r
                        }
                        let n = 1 / 0;
                        for (let r of [
                                [2, 2.5, 2],
                                [2, 2, 2.5],
                                [2.5, 2, 2]
                            ]) {
                            let o = Math.pow(10, Math.ceil(Math.log10(e))),
                                a = 0;
                            for (; o / r[a % 3] * t >= l;) o /= r[a % 3], a++;
                            o < n && (n = o)
                        }
                        return n === 1 / 0 ? e / 5 : n
                    }(c, p, 36, n.interval);
                n.interval = m;
                let v = m / 2,
                    b = v * p,
                    x = b < 40 ? 0 : b >= 60 ? 1 : (b - 40) / 20,
                    M = e => {
                        let t = Math.min(e - u.top, i - u.bottom - e);
                        return t >= 32 ? 1 : t <= 0 ? 0 : t / 32
                    },
                    w = new Map,
                    y = Math.ceil(d / v) * v;
                for (let e = y; e <= h; e += v) {
                    let t = f(e);
                    if (t < u.top - 2 || t > i - u.bottom + 2) continue;
                    let l = (! function(e, t) {
                            let l = e / t;
                            return .01 > Math.abs(l - Math.round(l))
                        }(e, m) ? x : 1) * M(t),
                        r = Math.round(1e3 * e);
                    w.set(r, l)
                }
                for (let [e, t] of n.labels) {
                    var S;
                    let l = null !== (S = w.get(e)) && void 0 !== S ? S : 0,
                        r = l >= t ? .18 : .12,
                        a = s(t, l, r, o);
                    .02 > Math.abs(a - l) && (a = l), a < .01 && 0 === l ? n.labels.delete(e) : n.labels.set(e, a)
                }
                for (let [e, t] of w) n.labels.has(e) || n.labels.set(e, .18 * t);
                let T = e.globalAlpha;
                for (let [t, o] of (e.setLineDash([1, 3]), e.lineWidth = 1, e.font = l.labelFont, e.textAlign = "left", n.labels)) {
                    if (o < .02) continue;
                    let n = t / 1e3,
                        s = f(n);
                    s < u.top - 10 || s > i - u.bottom + 10 || (e.save(), e.globalAlpha = T * o, e.strokeStyle = l.gridLine, e.beginPath(), e.moveTo(u.left, s), e.lineTo(a - u.right, s), e.stroke(), e.fillStyle = l.gridLabel, e.fillText(r(n), a - u.right + 8, s + 4), e.restore())
                }
                e.setLineDash([])
            }

            function g(e, t) {
                if (t.length < 2) return;
                if (2 === t.length) {
                    e.lineTo(t[1][0], t[1][1]);
                    return
                }
                let l = t.length,
                    r = Array(l - 1),
                    n = Array(l - 1);
                for (let e = 0; e < l - 1; e++) n[e] = t[e + 1][0] - t[e][0], r[e] = 0 === n[e] ? 0 : (t[e + 1][1] - t[e][1]) / n[e];
                let o = Array(l);
                o[0] = r[0], o[l - 1] = r[l - 2];
                for (let e = 1; e < l - 1; e++) r[e - 1] * r[e] <= 0 ? o[e] = 0 : o[e] = (r[e - 1] + r[e]) / 2;
                for (let e = 0; e < l - 1; e++)
                    if (0 === r[e]) o[e] = 0, o[e + 1] = 0;
                    else {
                        let t = o[e] / r[e],
                            l = o[e + 1] / r[e],
                            n = t * t + l * l;
                        if (n > 9) {
                            let a = 3 / Math.sqrt(n);
                            o[e] = a * t * r[e], o[e + 1] = a * l * r[e]
                        }
                    }
                for (let r = 0; r < l - 1; r++) {
                    let l = n[r];
                    e.bezierCurveTo(t[r][0] + l / 3, t[r][1] + o[r] * l / 3, t[r + 1][0] - l / 3, t[r + 1][1] - o[r + 1] * l / 3, t[r + 1][0], t[r + 1][1])
                }
            }

            function p(e, t, l, r) {
                return t + l * (.55 * Math.sin(9.4 * e + r) + .3 * Math.sin(15.7 * e + 1.3 * r) + .15 * Math.sin(4.2 * e + .7 * r))
            }

            function m(e) {
                return .22 + .08 * Math.sin(e / 1200 * Math.PI)
            }

            function v(e) {
                let t = e.match(/^#([0-9a-f]{3,8})$/i);
                if (t) {
                    let e = t[1];
                    return 3 === e.length && (e = e[0] + e[0] + e[1] + e[1] + e[2] + e[2]), [parseInt(e.slice(0, 2), 16), parseInt(e.slice(2, 4), 16), parseInt(e.slice(4, 6), 16), 1]
                }
                let l = e.match(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)/);
                if (l) return [+l[1], +l[2], +l[3], +l[4]];
                let r = e.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
                return r ? [+r[1], +r[2], +r[3], 1] : [128, 128, 128, 1]
            }

            function b(e, t, l, r, n) {
                let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
                    a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
                    i = arguments.length > 7 ? arguments[7] : void 0,
                    {
                        h: u,
                        pad: s
                    } = t,
                    c = e.globalAlpha;
                if (n && a > .01) {
                    e.globalAlpha = c * a;
                    let t = e.createLinearGradient(0, s.top, 0, u - s.bottom);
                    t.addColorStop(0, l.fillTop), t.addColorStop(1, l.fillBottom), e.beginPath(), e.moveTo(r[0][0], u - s.bottom), e.lineTo(r[0][0], r[0][1]), g(e, r), e.lineTo(r[r.length - 1][0], u - s.bottom), e.closePath(), e.fillStyle = t, e.fill()
                }
                e.globalAlpha = c * o, e.beginPath(), e.moveTo(r[0][0], r[0][1]), g(e, r), e.strokeStyle = null != i ? i : l.line, e.lineWidth = l.lineWidth, e.lineJoin = "round", e.lineCap = "round", e.stroke(), e.globalAlpha = c
            }

            function x(e, t, l, r, n, o, a, i) {
                let u = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
                    s = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 1,
                    c = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                    d = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 1,
                    h = arguments.length > 12 && void 0 !== arguments[12] && arguments[12],
                    f = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : 1,
                    {
                        h: g,
                        pad: x,
                        toX: M,
                        toY: w,
                        chartW: y,
                        chartH: S
                    } = t,
                    T = e.globalAlpha,
                    A = x.top,
                    R = g - x.bottom,
                    k = e => Math.max(A, Math.min(R, e)),
                    L = x.top + S / 2,
                    C = .07 * S,
                    W = .001 * c,
                    P = s < 1 ? (e, t) => {
                        let l = Math.max(0, Math.min(1, (t - x.left) / y)),
                            r = 2 * Math.abs(l - .5),
                            n = p(l, L, C, W);
                        return n + (e - n) * Math.max(0, Math.min(1, (s - .4 * r) / .6))
                    } : (e, t) => e,
                    F = r.map((e, t) => {
                        let l = M(e.time),
                            o = t === r.length - 1 ? P(k(w(n)), l) : P(k(w(e.value)), l);
                        return [l, o]
                    }),
                    B = M(o),
                    I = x.left + y,
                    E = s < 1 ? B + (I - B) * (1 - s) : B;
                if (F.push([E, P(k(w(n)), E)]), F.length < 2) return;
                let V = 1,
                    D = f;
                if (s < 1) {
                    let e = m(c);
                    V = e + (1 - e) * s, D = s * f
                }
                let O = s < 1 || d < 1 ? function(e, t, l) {
                        if (l <= 0) return e;
                        if (l >= 1) return t;
                        let [r, n, o, a] = v(e), [i, u, s, c] = v(t), d = Math.round(r + (i - r) * l), h = Math.round(n + (u - n) * l), f = Math.round(o + (s - o) * l), g = a + (c - a) * l;
                        return g >= .995 ? "rgb(".concat(d, ",").concat(h, ",").concat(f, ")") : "rgba(".concat(d, ",").concat(h, ",").concat(f, ",").concat(g.toFixed(3), ")")
                    }(l.gridLabel, l.line, Math.min(1, 3 * s) * d) : void 0,
                    X = null !== i;
                if (e.save(), e.beginPath(), e.rect(x.left - 1, x.top, y + 2, S), e.clip(), X ? (e.save(), e.beginPath(), e.rect(0, 0, i, g), e.clip(), b(e, t, l, F, a, V, D, O), e.restore(), e.save(), e.beginPath(), e.rect(i, 0, t.w - i, g), e.clip(), e.globalAlpha = T * (1 - .6 * u), b(e, t, l, F, a, V, D, O), e.restore()) : b(e, t, l, F, a, V, D, O), e.restore(), !h) {
                    let r = Math.max(x.top, Math.min(g - x.bottom, w(n))),
                        o = s < 1 ? L + (r - L) * s : r;
                    e.setLineDash([4, 4]), e.strokeStyle = l.dashLine, e.lineWidth = 1;
                    let a = X ? 1 - .2 * u : 1;
                    e.globalAlpha = T * (s < 1 ? a * s : a), e.beginPath(), e.moveTo(x.left, o), e.lineTo(t.w - x.right, o), e.stroke(), e.setLineDash([])
                }
                e.globalAlpha = T;
                let j = F[F.length - 1];
                return j[1] = Math.max(10, Math.min(g - 10, j[1])), F
            }

            function M(e, t, l, r) {
                let n = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4],
                    a = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
                    i = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : performance.now(),
                    u = e.globalAlpha,
                    s = .7 * a;
                if (n && s < .3) {
                    let n = i % 1500 / 900;
                    if (n < 1) {
                        let o = .35 * (1 - n) * (1 - 3 * s);
                        e.beginPath(), e.arc(t, l, 9 + 12 * n, 0, 2 * Math.PI), e.strokeStyle = r.line, e.lineWidth = 1.5, e.globalAlpha = u * o, e.stroke()
                    }
                }
                let c = o(r.badgeOuterBg);
                if (e.save(), e.globalAlpha = u, e.shadowColor = r.badgeOuterShadow, e.shadowBlur = 6 * (1 - s), e.shadowOffsetY = 1, e.beginPath(), e.arc(t, l, 6.5, 0, 2 * Math.PI), e.fillStyle = r.badgeOuterBg, e.fill(), e.restore(), e.globalAlpha = u, e.beginPath(), e.arc(t, l, 3.5, 0, 2 * Math.PI), s > .01) {
                    let t = o(r.line);
                    e.fillStyle = function(e, t, l) {
                        let r = Math.round(e[0] + (t[0] - e[0]) * l),
                            n = Math.round(e[1] + (t[1] - e[1]) * l),
                            o = Math.round(e[2] + (t[2] - e[2]) * l);
                        return "rgb(".concat(r, ",").concat(n, ",").concat(o, ")")
                    }(t, c, s)
                } else e.fillStyle = r.line;
                e.fill()
            }

            function w(e, t, l, r) {
                var n;
                let {
                    w: o,
                    h: a,
                    pad: i,
                    toY: u,
                    chartW: s
                } = t, c = u(r.value);
                if (c < i.top - 10 || c > a - i.bottom + 10) return;
                let d = null !== (n = r.label) && void 0 !== n ? n : "";
                if (d) {
                    e.font = "500 11px system-ui, sans-serif";
                    let t = e.measureText(d).width,
                        r = i.left + s / 2;
                    e.strokeStyle = l.refLine, e.lineWidth = 1, e.beginPath(), e.moveTo(i.left, c), e.lineTo(r - t / 2 - 8, c), e.stroke(), e.beginPath(), e.moveTo(r + t / 2 + 8, c), e.lineTo(o - i.right, c), e.stroke(), e.fillStyle = l.refLabel, e.textAlign = "center", e.fillText(d, r, c + 4)
                } else e.strokeStyle = l.refLine, e.lineWidth = 1, e.setLineDash([4, 4]), e.beginPath(), e.moveTo(i.left, c), e.lineTo(o - i.right, c), e.stroke(), e.setLineDash([])
            }

            function y(e, t, l, r, n, o, a, i) {
                let u;
                let {
                    h: c,
                    pad: d,
                    leftEdge: h,
                    rightEdge: f,
                    toX: g
                } = t, p = d.left, m = t.w - d.right, v = m - p, b = e => {
                    let t = Math.min(e - p, m - e);
                    return t >= 50 ? 1 : t <= 0 ? 0 : t / 50
                };
                e.font = l.labelFont;
                let x = v / n,
                    M = n <= 15 ? 2 : n <= 30 ? 5 : n <= 60 ? 10 : n <= 120 ? 15 : n <= 300 ? 30 : n <= 600 ? 60 : n <= 1800 ? 300 : n <= 3600 ? 600 : n <= 14400 ? 1800 : n <= 43200 ? 3600 : n <= 86400 ? 7200 : n <= 604800 ? 86400 : 604800;
                for (; M * x < 60 && M < n;) M *= 2;
                if (M >= 86400) {
                    let e = new Date((h - M) * 1e3);
                    e.setHours(0, 0, 0, 0), u = e.getTime() / 1e3
                } else u = Math.ceil((h - M) / M) * M;
                let w = new Set;
                for (let e = u; e <= f + M && w.size < 30; e += M) w.add(Math.round(100 * e));
                for (let e of w) {
                    let t = o(e / 100),
                        l = a.labels.get(e);
                    l ? l.text = t : a.labels.set(e, {
                        alpha: 0,
                        text: t
                    })
                }
                for (let [e, t] of a.labels) {
                    let l = g(e / 100),
                        r = w.has(e) ? b(l) : 0,
                        n = s(t.alpha, r, .08, i);
                    .02 > Math.abs(n - r) && (n = r), n < .01 && 0 === r ? a.labels.delete(e) : t.alpha = n
                }
                let y = e.globalAlpha,
                    S = c - d.bottom;
                e.strokeStyle = l.gridLine, e.lineWidth = 1, e.beginPath(), e.moveTo(p, S), e.lineTo(m, S), e.stroke(), e.textAlign = "center";
                let T = [];
                for (let [t, l] of a.labels) {
                    if (l.alpha < .02) continue;
                    let r = g(t / 100);
                    if (r < p - 20 || r > m) continue;
                    let n = e.measureText(l.text).width;
                    T.push({
                        x: r,
                        alpha: l.alpha,
                        text: l.text,
                        w: n
                    })
                }
                T.sort((e, t) => e.x - t.x);
                let A = [];
                for (let e of T) {
                    let t = e.x - e.w / 2;
                    if (A.length > 0) {
                        let l = A[A.length - 1];
                        if (t < l.x + l.w / 2 + 8) {
                            e.alpha > l.alpha && (A[A.length - 1] = e);
                            continue
                        }
                    }
                    A.push(e)
                }
                for (let t of A) e.save(), e.globalAlpha = y * t.alpha, e.strokeStyle = l.gridLine, e.lineWidth = 1, e.beginPath(), e.moveTo(t.x, S), e.lineTo(t.x, S + 5), e.stroke(), e.fillStyle = l.timeLabel, e.fillText(t.text, t.x, S + 5 + 14), e.restore()
            }
            var S = [34, 197, 94],
                T = [239, 68, 68],
                A = "#22c55e",
                R = "#ef4444";

            function k(e) {
                return "rgb(".concat(Math.round(239 + -205 * e), ",").concat(Math.round(68 + 129 * e), ",").concat(Math.round(68 + 26 * e), ")")
            }

            function L(e) {
                let t = e.match(/^#([0-9a-f]{6})$/i);
                if (t) {
                    let e = t[1];
                    return [parseInt(e.slice(0, 2), 16), parseInt(e.slice(2, 4), 16), parseInt(e.slice(4, 6), 16)]
                }
                let l = e.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
                return l ? [+l[1], +l[2], +l[3]] : [128, 128, 128]
            }

            function C(e, t, l, r, n, o) {
                if (o <= 0 || n < 2 * o) {
                    e.rect(t, l, r, n);
                    return
                }
                e.moveTo(t + o, l), e.lineTo(t + r - o, l), e.arcTo(t + r, l, t + r, l + o, o), e.lineTo(t + r, l + n - o), e.arcTo(t + r, l + n, t + r - o, l + n, o), e.lineTo(t + o, l + n), e.arcTo(t, l + n, t, l + n - o, o), e.lineTo(t, l + o), e.arcTo(t, l, t + o, l, o), e.closePath()
            }

            function W(e, t, l, r, n, o, a, i) {
                let u = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 1,
                    s = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : -1,
                    c = arguments.length > 10 ? arguments[10] : void 0,
                    d = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
                if (0 === l.length) return;
                let {
                    toX: h,
                    toY: f
                } = t, {
                    bodyW: g,
                    wickW: p,
                    radius: m
                } = function(e, t) {
                    let l = Math.max(1, e.chartW / (e.rightEdge - e.leftEdge) * t * .7);
                    return {
                        bodyW: l,
                        wickW: Math.max(.8, Math.min(2, .15 * l)),
                        radius: l > 6 ? 1.5 : 0
                    }
                }(t, r), v = g / 2, b = t.pad.left, x = t.pad.left + t.chartW, M = .12 + .08 * Math.sin(.004 * o);
                for (let t of l) {
                    let l = h(t.time + r / 2);
                    if (l + v < b || l - v > x) continue;
                    let o = t.close >= t.open,
                        w = t.time === n,
                        y = w && s >= 0 ? k(s) : o ? A : R;
                    c && d > .01 && (y = function(e, t, l) {
                        if (l <= 0) return e;
                        if (l >= 1) return t;
                        let [r, n, o] = L(e), [a, i, u] = L(t);
                        return "rgb(".concat(Math.round(r + (a - r) * l), ",").concat(Math.round(n + (i - n) * l), ",").concat(Math.round(o + (u - o) * l), ")")
                    }(y, c, d));
                    let S = w ? u : 1;
                    if (i > .01 && a > 0) {
                        let e = l - a;
                        e > 0 && (S *= 1 - .5 * i * Math.min(e / (1.5 * g), 1))
                    }
                    let T = e.globalAlpha;
                    e.globalAlpha = T * S;
                    let W = f(Math.max(t.open, t.close)),
                        P = f(Math.min(t.open, t.close)),
                        F = Math.max(1, P - W),
                        B = f(t.high),
                        I = f(t.low);
                    e.lineCap = "round", e.strokeStyle = y, W - B > .5 && (e.beginPath(), e.moveTo(l, W), e.lineTo(l, B), e.lineWidth = p, e.stroke()), I - P > .5 && (e.beginPath(), e.moveTo(l, P), e.lineTo(l, I), e.lineWidth = p, e.stroke()), e.fillStyle = y, e.beginPath(), C(e, l - v, W, g, F, m), e.fill(), w && (e.save(), e.globalAlpha = T * S * M, e.shadowColor = y, e.shadowBlur = 8, e.fillStyle = y, e.beginPath(), C(e, l - v, W, g, F, m), e.fill(), e.restore()), e.globalAlpha = T
                }
            }

            function P(e, t, l, r, n) {
                let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
                    a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
                    i = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
                    u = arguments.length > 8 ? arguments[8] : void 0,
                    s = t - r.left - r.right,
                    c = l - r.top - r.bottom,
                    d = r.top + c / 2,
                    h = r.left + s / 2,
                    f = null != u ? u : "No data to display",
                    v = .07 * c;
                e.save(), e.font = "400 12px system-ui, -apple-system, sans-serif";
                let b = e.measureText(f).width / 2 + 20;
                if (!i) {
                    let t = .001 * a,
                        l = m(a),
                        i = [];
                    for (let e = 0; e <= 32; e++) {
                        let l = e / 32,
                            n = r.left + l * s,
                            o = p(l, d, v, t);
                        i.push([n, o])
                    }
                    e.beginPath(), e.moveTo(i[0][0], i[0][1]), g(e, i), e.strokeStyle = n.gridLabel, e.lineWidth = n.lineWidth, e.globalAlpha = l * o, e.lineCap = "round", e.lineJoin = "round", e.stroke()
                }
                e.save(), e.globalCompositeOperation = "destination-out";
                let x = h - b - 30,
                    M = h + b + 30,
                    w = e.createLinearGradient(x, 0, M, 0);
                w.addColorStop(0, "rgba(0,0,0,0)"), w.addColorStop(30 / (M - x), "rgba(0,0,0,1)"), w.addColorStop(1 - 30 / (M - x), "rgba(0,0,0,1)"), w.addColorStop(1, "rgba(0,0,0,0)"), e.fillStyle = w, e.globalAlpha = o;
                let y = 2 * v + n.lineWidth + 6;
                e.fillRect(x, d - y / 2, M - x, y), e.restore(), e.textAlign = "center", e.textBaseline = "middle", e.globalAlpha = .35 * o, e.fillStyle = n.gridLabel, e.fillText(f, h, d), e.restore()
            }

            function F(e, t, l, r, n, o) {
                let a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 1,
                    i = arguments.length > 7 ? arguments[7] : void 0,
                    u = t - r.left - r.right,
                    s = l - r.top - r.bottom,
                    c = r.top + s / 2,
                    d = r.left,
                    h = .07 * s,
                    f = .001 * o,
                    v = m(o),
                    b = [];
                for (let e = 0; e <= 32; e++) {
                    let t = e / 32,
                        l = d + t * u,
                        r = p(t, c, h, f);
                    b.push([l, r])
                }
                e.save(), e.beginPath(), e.moveTo(b[0][0], b[0][1]), g(e, b), e.strokeStyle = null != i ? i : n.line, e.lineWidth = n.lineWidth, e.globalAlpha = v * a, e.lineCap = "round", e.lineJoin = "round", e.stroke(), e.restore()
            }
            var B = "http://www.w3.org/2000/svg";

            function I(e, t, l, r, n, o) {
                return o ? 1 : n + (1 - Math.min(Math.abs(e - t) / (r - l || 1), 1)) * .2
            }

            function E(e, t, l, r, n, o, a, i, u, s, d) {
                let h;
                if (t.to !== e.windowSecs) {
                    t.from = l, t.to = e.windowSecs, t.startMs = a, t.rangeFromMin = r, t.rangeFromMax = n;
                    let o = i + e.windowSecs * d,
                        h = o - e.windowSecs,
                        g = [];
                    for (let e of u) e.time >= h - 2 && e.time <= o && g.push(e);
                    if (g.length > 0) {
                        var f;
                        let l = c(g, s, null === (f = e.referenceLine) || void 0 === f ? void 0 : f.value, e.exaggerate);
                        t.rangeToMin = l.min, t.rangeToMax = l.max
                    }
                }
                let g = 0;
                if (o || 0 === t.startMs) h = e.windowSecs;
                else {
                    let l = Math.min((a - t.startMs) / 750, 1),
                        r = (1 - Math.cos(l * Math.PI)) / 2;
                    g = r;
                    let n = Math.log(t.from);
                    h = Math.exp(n + (Math.log(t.to) - n) * r), l >= 1 && (h = e.windowSecs, t.startMs = 0, g = 0)
                }
                return {
                    windowSecs: h,
                    windowTransProgress: g
                }
            }

            function V(e, t, l, r, n, o, a, i, u, c, d, h) {
                if (!t) return {
                    minVal: e.min,
                    maxVal: e.max,
                    valRange: e.max - e.min || .001,
                    targetMin: e.min,
                    targetMax: e.max,
                    displayMin: e.min,
                    displayMax: e.max,
                    rangeInited: !0
                };
                if (a) n = u.rangeFromMin + (u.rangeToMin - u.rangeFromMin) * i, o = u.rangeFromMax + (u.rangeToMax - u.rangeFromMax) * i, l = e.min, r = e.max;
                else {
                    let t = o - n;
                    l = e.min, r = e.max, n = s(n, l, c, h), o = s(o, r, c, h);
                    let a = .5 * t / d || .001;
                    Math.abs(n - l) < a && (n = l), Math.abs(o - r) < a && (o = r)
                }
                return {
                    minVal: n,
                    maxVal: o,
                    valRange: o - n || .001,
                    targetMin: l,
                    targetMax: r,
                    displayMin: n,
                    displayMax: o,
                    rangeInited: !0
                }
            }

            function D(e, t, l, r, n, o, a, i, u, c, d) {
                let h = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 1;
                if (!t.showBadge || h < .25) return e.container.style.display = "none", o;
                e.container.style.display = "";
                let f = h < .5 ? (h - .25) / .25 : 1;
                e.container.style.opacity = f < 1 ? String(f) : "";
                let {
                    w: g,
                    h: p,
                    pad: m
                } = r, v = t.formatValue(l);
                e.text.textContent = v, e.text.style.font = t.palette.labelFont, e.text.style.lineHeight = "".concat(16, "px");
                let b = t.badgeTail ? 5 : 0;
                e.text.style.padding = "".concat(3, "px ").concat(10, "px ").concat(3, "px ").concat(b + 10, "px"), c.font = t.palette.labelFont;
                let x = v.replace(/[0-9]/g, "8"),
                    M = c.measureText(x).width;
                e.targetW = M, 0 === e.displayW && (e.displayW = M), e.displayW = s(e.displayW, e.targetW, .15, d), .3 > Math.abs(e.displayW - e.targetW) && (e.displayW = e.targetW);
                let w = e.displayW + 20,
                    y = b + w;
                e.svg.setAttribute("width", String(Math.ceil(y))), e.svg.setAttribute("height", String(22)), e.svg.setAttribute("viewBox", "0 0 ".concat(y, " ").concat(22)), e.path.setAttribute("d", t.badgeTail ? function(e, t, l, r) {
                    let n = t / 2,
                        o = l + e - n,
                        a = l + n;
                    return ["M".concat(a, ",0"), "L".concat(o, ",0"), "A".concat(n, ",").concat(n, ",0,0,1,").concat(o, ",").concat(t), "L".concat(a, ",").concat(t), "C".concat(l + 2, ",").concat(t, ",", 3, ",").concat(n + r, ",0,").concat(n), "C".concat(3, ",").concat(n - r, ",").concat(l + 2, ",0,").concat(a, ",0"), "Z"].join(" ")
                }(w, 22, 5, 2.5) : function(e, t) {
                    let l = t / 2;
                    return ["M".concat(l, ",0"), "L".concat(e - l, ",0"), "A".concat(l, ",").concat(l, ",0,0,1,").concat(e - l, ",").concat(t), "L".concat(l, ",").concat(t), "A".concat(l, ",").concat(l, ",0,0,1,").concat(l, ",0"), "Z"].join(" ")
                }(w, 22));
                let S = m.top + r.chartH / 2,
                    T = Math.max(m.top, Math.min(p - m.bottom, r.toY(l))),
                    A = h < 1 ? S + (T - S) * h : T;
                o = null === o || u ? A : s(o, A, i ? .5 : .35, d);
                let R = g - m.right + 8 - 10 - b,
                    k = o - 11;
                if (e.container.style.transform = "translate3d(".concat(R, "px, ").concat(k, "px, 0)"), "minimal" === t.badgeVariant) e.path.setAttribute("fill", t.palette.badgeOuterBg), e.text.style.color = t.palette.tooltipText, e.container.style.filter = "drop-shadow(0 1px 4px ".concat(t.palette.badgeOuterShadow, ")");
                else {
                    let l;
                    if (e.container.style.filter = "", e.text.style.color = "#fff", t.showMomentum) {
                        let e = "up" === n ? 1 : "down" === n ? 0 : a.green;
                        a.green = u ? e : s(a.green, e, .12, d), a.green > .99 && (a.green = 1), a.green < .01 && (a.green = 0);
                        let t = a.green;
                        l = "rgb(".concat(Math.round(239 + -205 * t), ",").concat(Math.round(68 + 129 * t), ",").concat(Math.round(68 + 26 * t), ")")
                    } else l = t.palette.line;
                    e.path.setAttribute("fill", l)
                }
                return o
            }

            function O(e) {
                let t = 1 / 0,
                    l = -1 / 0;
                for (let r of e) r.low < t && (t = r.low), r.high > l && (l = r.high);
                if (!isFinite(t) || !isFinite(l)) return {
                    min: 99,
                    max: 101
                };
                let r = l - t,
                    n = .12 * r,
                    o = .1 * r || .4;
                if (r < o) {
                    let e = (t + l) / 2;
                    return {
                        min: e - o / 2,
                        max: e + o / 2
                    }
                }
                return {
                    min: t - n,
                    max: l + n
                }
            }

            function X(e, t, l, r) {
                let n = r.leftEdge + (t - r.pad.left) / r.chartW * (r.rightEdge - r.leftEdge),
                    o = 0,
                    a = e.length - 1;
                for (; o <= a;) {
                    let t = o + a >> 1,
                        r = e[t];
                    if (n < r.time) a = t - 1;
                    else {
                        if (!(n >= r.time + l)) return r;
                        o = t + 1
                    }
                }
                return null
            }
            var j = e => e.toFixed(2),
                z = e => {
                    let t = new Date(1e3 * e),
                        l = t.getHours().toString().padStart(2, "0"),
                        r = t.getMinutes().toString().padStart(2, "0"),
                        n = t.getSeconds().toString().padStart(2, "0");
                    return "".concat(l, ":").concat(r, ":").concat(n)
                };

            function Y(e) {
                var t, l, o, a, g, p, m;
                let {
                    data: v,
                    value: b,
                    series: L,
                    theme: C = "dark",
                    color: Y = "#3b82f6",
                    window: G = 30,
                    grid: _ = !0,
                    badge: H = !0,
                    momentum: q = !0,
                    fill: J = !0,
                    scrub: $ = !0,
                    loading: N = !1,
                    paused: U = !1,
                    emptyText: Z,
                    exaggerate: K = !1,
                    degen: Q,
                    badgeTail: ee = !0,
                    badgeVariant: et = "default",
                    showValue: el = !1,
                    valueMomentumColor: er = !1,
                    windows: en,
                    onWindowChange: eo,
                    windowStyle: ea,
                    tooltipY: ei = 14,
                    tooltipOutline: eu = !0,
                    orderbook: es,
                    referenceLine: ec,
                    formatValue: ed = j,
                    formatTime: eh = z,
                    lerpSpeed: ef = .08,
                    padding: eg,
                    onHover: ep,
                    cursor: em = "crosshair",
                    pulse: ev = !0,
                    mode: eb = "line",
                    candles: ex,
                    candleWidth: eM,
                    liveCandle: ew,
                    lineMode: ey,
                    lineData: eS,
                    lineValue: eT,
                    onModeChange: eA,
                    onSeriesToggle: eR,
                    seriesToggleCompact: ek = !1,
                    lineWidth: eL,
                    className: eC,
                    style: eW
                } = e, eP = (0, r.useRef)(null), eF = (0, r.useRef)(null), eB = (0, r.useRef)(null), eI = (0, r.useRef)(null), eE = (0, r.useRef)(new Map), [eV, eD] = (0, r.useState)(null), eO = (0, r.useRef)(null), eX = (0, r.useRef)(new Map), [ej, ez] = (0, r.useState)(null), [eY, eG] = (0, r.useState)(new Set), e_ = (0, r.useRef)(L);
                L && L.length > 0 && (e_.current = L);
                let eH = (0, r.useMemo)(() => {
                        let e = i(Y, C);
                        return null != eL && (e.lineWidth = eL), e
                    }, [Y, C, eL]),
                    eq = "dark" === C,
                    eJ = null != L && L.length > 0,
                    e$ = (null !== (l = null === (t = e_.current) || void 0 === t ? void 0 : t.length) && void 0 !== l ? l : 0) > 1,
                    eN = (0, r.useMemo)(() => L && 0 !== L.length ? function(e, t) {
                        let l = new Map;
                        for (let r = 0; r < e.length; r++) {
                            let n = e[r],
                                o = n.color || u[r % u.length];
                            l.set(n.id, i(o, t))
                        }
                        return l
                    }(L, C) : null, [L, C]),
                    eU = (0, r.useMemo)(() => {
                        if (L && eN) return L.map((e, t) => {
                            var l;
                            return {
                                id: e.id,
                                data: e.data,
                                value: e.value,
                                palette: null !== (l = eN.get(e.id)) && void 0 !== l ? l : i(e.color || u[t % u.length], C),
                                label: e.label
                            }
                        })
                    }, [L, eN, C]),
                    eZ = {
                        top: null !== (o = null == eg ? void 0 : eg.top) && void 0 !== o ? o : 12,
                        right: null !== (a = null == eg ? void 0 : eg.right) && void 0 !== a ? a : H ? 80 : _ ? 54 : 12,
                        bottom: null !== (g = null == eg ? void 0 : eg.bottom) && void 0 !== g ? g : 28,
                        left: null !== (p = null == eg ? void 0 : eg.left) && void 0 !== p ? p : 12
                    },
                    eK = null != Q && !1 !== Q,
                    [eQ, e0] = (0, r.useState)(en && en.length > 0 ? en[0].secs : G),
                    e1 = en ? eQ : G;
                (0, r.useLayoutEffect)(() => {
                    if (!en || 0 === en.length) return;
                    let e = eE.current.get(eQ),
                        t = eI.current;
                    if (e && t) {
                        let l = t.getBoundingClientRect(),
                            r = e.getBoundingClientRect();
                        eD({
                            left: r.left - l.left,
                            width: r.width
                        })
                    }
                }, [eQ, en]);
                let e2 = ey ? "line" : "candle";
                (0, r.useLayoutEffect)(() => {
                    if (!eA) return;
                    let e = eX.current.get(e2),
                        t = eO.current;
                    if (e && t) {
                        let l = t.getBoundingClientRect(),
                            r = e.getBoundingClientRect();
                        ez({
                            left: r.left - l.left,
                            width: r.width
                        })
                    }
                }, [e2, eA]);
                let e5 = (0, r.useCallback)(e => {
                        eG(t => {
                            let l = new Set(t);
                            if (l.has(e)) l.delete(e), null == eR || eR(e, !0);
                            else {
                                var r;
                                if ((null !== (r = null == L ? void 0 : L.length) && void 0 !== r ? r : 0) - l.size <= 1) return t;
                                l.add(e), null == eR || eR(e, !1)
                            }
                            return l
                        })
                    }, [null == L ? void 0 : L.length, eR]),
                    e3 = null != ea ? ea : "default";
                ! function(e, t, l) {
                    var n, o, a, i;
                    let u = (0, r.useRef)(l);
                    u.current = l;
                    let g = (0, r.useRef)(l.value),
                        p = (0, r.useRef)(new Map),
                        m = (0, r.useRef)(new Map),
                        v = (0, r.useRef)(0),
                        b = (0, r.useRef)(0),
                        L = (0, r.useRef)(0),
                        C = (0, r.useRef)(0),
                        j = (0, r.useRef)(!1),
                        z = (0, r.useRef)(l.windowSecs),
                        Y = (0, r.useRef)({
                            from: l.windowSecs,
                            to: l.windowSecs,
                            startMs: 0,
                            rangeFromMin: 0,
                            rangeFromMax: 0,
                            rangeToMin: 0,
                            rangeToMax: 0
                        }),
                        G = (0, r.useRef)({
                            up: 0,
                            down: 0
                        }),
                        _ = (0, r.useRef)({
                            interval: 0,
                            labels: new Map
                        }),
                        H = (0, r.useRef)({
                            labels: new Map
                        }),
                        q = (0, r.useRef)({
                            labels: [],
                            spawnTimer: 0,
                            smoothSpeed: 60,
                            prevBidTotal: 0,
                            prevAskTotal: 0,
                            churnRate: 0
                        }),
                        J = (0, r.useRef)({
                            particles: [],
                            cooldown: 0,
                            burstCount: 0
                        }),
                        $ = (0, r.useRef)({
                            amplitude: 0
                        }),
                        N = (0, r.useRef)({
                            green: 1
                        }),
                        U = (0, r.useRef)(null),
                        Z = (0, r.useRef)(!1),
                        K = (0, r.useRef)({
                            w: 0,
                            h: 0
                        }),
                        Q = (0, r.useRef)(null),
                        ee = (0, r.useRef)(0),
                        et = (0, r.useRef)(0),
                        el = (0, r.useRef)(null),
                        er = (0, r.useRef)(null),
                        en = (0, r.useRef)(0),
                        eo = (0, r.useRef)(null),
                        ea = (0, r.useRef)([]),
                        ei = (0, r.useRef)(0),
                        eu = (0, r.useRef)(0),
                        es = (0, r.useRef)(0),
                        ec = (0, r.useRef)([]),
                        ed = (0, r.useRef)([]),
                        eh = (0, r.useRef)(0),
                        ef = (0, r.useRef)(null),
                        eg = (0, r.useRef)(null),
                        ep = (0, r.useRef)(l.loading ? 1 : 0),
                        em = (0, r.useRef)(null),
                        ev = (0, r.useRef)(1),
                        eb = (0, r.useRef)(.5),
                        ex = (0, r.useRef)(0),
                        eM = (0, r.useRef)(!1),
                        ew = (0, r.useRef)(0),
                        ey = (0, r.useRef)(!1),
                        eS = (0, r.useRef)(0),
                        eT = (0, r.useRef)({
                            startMs: 0,
                            from: 0,
                            to: 0
                        }),
                        eA = (0, r.useRef)(0),
                        eR = (0, r.useRef)({
                            startMs: 0,
                            from: 0,
                            to: 0
                        }),
                        ek = (0, r.useRef)(0),
                        eL = (0, r.useRef)(!1),
                        eC = (0, r.useRef)({
                            fromWidth: null !== (n = l.candleWidth) && void 0 !== n ? n : 1,
                            toWidth: null !== (o = l.candleWidth) && void 0 !== o ? o : 1,
                            startMs: 0,
                            rangeFromMin: 0,
                            rangeFromMax: 0,
                            rangeToMin: 0,
                            rangeToMax: 0,
                            oldCandles: [],
                            oldWidth: null !== (a = l.candleWidth) && void 0 !== a ? a : 1
                        }),
                        eW = (0, r.useRef)({
                            candles: [],
                            width: null !== (i = l.candleWidth) && void 0 !== i ? i : 1
                        }),
                        eP = (0, r.useRef)(null),
                        eF = (0, r.useRef)(null),
                        eB = (0, r.useRef)(null),
                        eI = (0, r.useRef)(null),
                        eE = (0, r.useRef)([]),
                        eV = (0, r.useRef)(null),
                        eD = (0, r.useRef)([]),
                        eO = (0, r.useRef)(void 0);
                    (0, r.useEffect)(() => {
                        let e = t.current;
                        if (!e) return;
                        let l = document.createElement("div");
                        l.style.cssText = "position:absolute;top:0;left:0;pointer-events:none;will-change:transform;display:none;z-index:1;";
                        let r = document.createElementNS(B, "svg");
                        r.style.cssText = "position:absolute;top:0;left:0;";
                        let n = document.createElementNS(B, "path");
                        r.appendChild(n);
                        let o = document.createElement("span");
                        return o.style.cssText = "position:relative;display:block;color:#fff;white-space:nowrap;", l.appendChild(r), l.appendChild(o), e.appendChild(l), el.current = {
                            container: l,
                            svg: r,
                            path: n,
                            text: o,
                            displayW: 0,
                            targetW: 0
                        }, () => {
                            e.removeChild(l), el.current = null
                        }
                    }, [t]), (0, r.useEffect)(() => {
                        let e = t.current;
                        if (!e) return;
                        let l = new ResizeObserver(e => {
                            let t = e[0];
                            if (!t) return;
                            let {
                                width: l,
                                height: r
                            } = t.contentRect;
                            K.current = {
                                w: l,
                                h: r
                            }
                        });
                        l.observe(e);
                        let r = e.getBoundingClientRect();
                        return K.current = {
                            w: r.width,
                            h: r.height
                        }, () => l.disconnect()
                    }, [t]), (0, r.useEffect)(() => {
                        let e = t.current;
                        if (!e) return;
                        let l = t => {
                                if (!u.current.scrub) return;
                                let l = e.getBoundingClientRect();
                                er.current = t.clientX - l.left
                            },
                            r = () => {
                                var e, t;
                                er.current = null, null === (e = (t = u.current).onHover) || void 0 === e || e.call(t, null)
                            },
                            n = t => {
                                if (!u.current.scrub || 1 !== t.touches.length) return;
                                let l = e.getBoundingClientRect();
                                er.current = t.touches[0].clientX - l.left
                            },
                            o = t => {
                                if (!u.current.scrub || 1 !== t.touches.length) return;
                                t.preventDefault();
                                let l = e.getBoundingClientRect();
                                er.current = t.touches[0].clientX - l.left
                            },
                            a = () => {
                                var e, t;
                                er.current = null, null === (e = (t = u.current).onHover) || void 0 === e || e.call(t, null)
                            };
                        return e.addEventListener("mousemove", l), e.addEventListener("mouseleave", r), e.addEventListener("touchstart", n, {
                            passive: !0
                        }), e.addEventListener("touchmove", o, {
                            passive: !1
                        }), e.addEventListener("touchend", a), e.addEventListener("touchcancel", a), () => {
                            e.removeEventListener("mousemove", l), e.removeEventListener("mouseleave", r), e.removeEventListener("touchstart", n), e.removeEventListener("touchmove", o), e.removeEventListener("touchend", a), e.removeEventListener("touchcancel", a)
                        }
                    }, [t]), (0, r.useEffect)(() => {
                        let e = window.matchMedia("(prefers-reduced-motion: reduce)");
                        Z.current = e.matches;
                        let t = e => {
                            Z.current = e.matches
                        };
                        return e.addEventListener("change", t), () => e.removeEventListener("change", t)
                    }, []), (0, r.useEffect)(() => {
                        let e = () => {
                            document.hidden || ee.current || (ee.current = requestAnimationFrame(eX))
                        };
                        return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e)
                    }, []);
                    let eX = (0, r.useCallback)(() => {
                        var t, l, r, n, o, a, i, B, ej, ez, eY, eG, e_, eH, eq, eJ, e$, eN, eU, eZ, eK, eQ, e0, e1, e2, e5, e3, e4, e6, e9, e8, e7, te, tt, tl, tr, tn, to, ta, ti, tu, ts, tc, td, th, tf, tg, tp, tm, tv;
                        let tb;
                        if (document.hidden) {
                            ee.current = 0;
                            return
                        }
                        let tx = e.current,
                            {
                                w: tM,
                                h: tw
                            } = K.current;
                        if (!tx || 0 === tM || 0 === tw) {
                            ee.current = requestAnimationFrame(eX);
                            return
                        }
                        let ty = u.current,
                            tS = Math.min(window.devicePixelRatio || 1, 3),
                            tT = performance.now(),
                            tA = et.current ? Math.min(tT - et.current, 50) : 16.67;
                        et.current = tT;
                        let tR = Math.round(tM * tS),
                            tk = Math.round(tw * tS);
                        (tx.width !== tR || tx.height !== tk) && (tx.width = tR, tx.height = tk, tx.style.width = "".concat(tM, "px"), tx.style.height = "".concat(tw, "px"));
                        let tL = Q.current;
                        if (tL && tL.canvas === tx || (tL = tx.getContext("2d"), Q.current = tL), !tL) {
                            ee.current = requestAnimationFrame(eX);
                            return
                        }(tv = tL).setTransform(tS, 0, 0, tS, 0, 0), tv.clearRect(0, 0, tM, tw);
                        let tC = Z.current,
                            tW = "candle" === ty.mode;
                        if (tW) ty.paused && null === eP.current && (null !== (l = null === (t = ty.candles) || void 0 === t ? void 0 : t.length) && void 0 !== l ? l : 0) > 0 && (eP.current = ty.candles.slice(), eF.current = null !== (n = ty.liveCandle) && void 0 !== n ? n : null, eB.current = null !== (o = null === (r = ty.lineData) || void 0 === r ? void 0 : r.slice()) && void 0 !== o ? o : null, eI.current = null !== (a = ty.lineValue) && void 0 !== a ? a : null), ty.paused || (eP.current = null, eF.current = null, eB.current = null, eI.current = null);
                        else if (ty.isMultiSeries && ty.multiSeries) {
                            if (ty.paused && null === eg.current) {
                                let e = new Map;
                                for (let t of ty.multiSeries) t.data.length >= 2 && e.set(t.id, {
                                    data: t.data.slice(),
                                    value: t.value
                                });
                                e.size > 0 && (eg.current = e)
                            }
                            ty.paused || (eg.current = null)
                        } else ty.paused && null === ef.current && ty.data.length >= 2 && (ef.current = ty.data.slice()), ty.paused || (ef.current = null);
                        let tP = tW ? [] : null !== (i = ef.current) && void 0 !== i ? i : ty.data,
                            tF = tW ? null !== (ej = eP.current) && void 0 !== ej ? ej : null !== (B = ty.candles) && void 0 !== B ? B : [] : [],
                            tB = !!ty.isMultiSeries && !!ty.multiSeries && ty.multiSeries.some(e => e.data.length >= 2),
                            tI = tW ? tF.length >= 2 : tB || tP.length >= 2,
                            tE = ty.padding,
                            tV = tw - tE.top - tE.bottom,
                            tD = ty.paused ? 1 : 0;
                        eu.current = tC ? tD : s(eu.current, tD, .12, tA), eu.current < .005 && (eu.current = 0), eu.current > .995 && (eu.current = 1);
                        let tO = eu.current,
                            tX = tA * (1 - tO),
                            tj = tA / 1e3;
                        if (es.current += tj * tO, !ty.paused && es.current > .001) {
                            let e = es.current > 10 ? .22 : .08;
                            es.current = s(es.current, 0, e, tA), es.current < .01 && (es.current = 0)
                        }
                        let tz = ty.loading ? 1 : 0;
                        ep.current = tC ? tz : s(ep.current, tz, .14, tA), ep.current < .01 && (ep.current = 0), ep.current > .99 && (ep.current = 1);
                        let tY = ep.current,
                            tG = !ty.loading && tI ? 1 : 0;
                        ei.current = tC ? tG : s(ei.current, tG, 1 === tG ? .09 : .14, tA), .005 > Math.abs(ei.current - tG) && (ei.current = tG);
                        let t_ = ei.current;
                        t_ < .01 && (j.current = !1);
                        let tH = !1;
                        if (tW ? tb = !tI && t_ > .005 && eE.current.length > 0 : (tH = !tI && t_ > .005 && ed.current.length > 0, tB && ty.multiSeries && (ed.current = ty.multiSeries.map(e => ({
                                id: e.id,
                                data: e.data.slice(),
                                value: e.value,
                                palette: e.palette,
                                label: e.label
                            }))), tI && !ty.isMultiSeries && (ed.current = []), tb = !tH && !tI && t_ > .005 && ec.current.length >= 2, tI && !ty.isMultiSeries && (ec.current = tP)), tW) {
                            let e = eT.current,
                                t = ty.lineMode ? 1 : 0;
                            if (e.to !== t && (e.from = eS.current, e.to = t, e.startMs = tT), e.startMs > 0) {
                                let t = Math.min((tT - e.startMs) / 500, 1);
                                eS.current = e.from + (e.to - e.from) * ((1 - Math.cos(t * Math.PI)) / 2), t >= 1 && (eS.current = e.to, e.startMs = 0)
                            } else eS.current = e.to
                        }
                        if (!tI && !tb && !tH) {
                            let e = tW || ty.isMultiSeries || ed.current.length > 0 ? ty.palette.gridLabel : void 0;
                            tY > .01 && F(tL, tM, tw, tE, ty.palette, tT, tY, e), 1 - tY > .01 && P(tL, tM, tw, tE, ty.palette, 1 - tY, tT, !1, ty.emptyText), tL.save(), tL.globalCompositeOperation = "destination-out";
                            let t = tL.createLinearGradient(tE.left, 0, tE.left + 40, 0);
                            t.addColorStop(0, "rgba(0, 0, 0, 1)"), t.addColorStop(1, "rgba(0, 0, 0, 0)"), tL.fillStyle = t, tL.fillRect(0, 0, tE.left + 40, tw), tL.restore(), el.current && (el.current.container.style.display = "none"), ee.current = requestAnimationFrame(eX);
                            return
                        }
                        if (tW) {
                            let e, t, l, r, n;
                            tI && (eh.current = Date.now() / 1e3 - es.current);
                            let o = tI || t_ < .005 ? Date.now() / 1e3 - es.current : eh.current,
                                a = eP.current ? null !== (ez = eF.current) && void 0 !== ez ? ez : void 0 : ty.liveCandle,
                                i = null !== (eY = eB.current) && void 0 !== eY ? eY : ty.lineData,
                                u = null !== (eG = eI.current) && void 0 !== eG ? eG : ty.lineValue;
                            tI && i && i.length > 0 && (eD.current = i, eO.current = u), tb && eD.current.length > 0 && (i = eD.current, u = eO.current);
                            let c = null !== (e_ = ty.candleWidth) && void 0 !== e_ ? e_ : 1,
                                h = eC.current,
                                g = -1;
                            if (h.startMs > 0) {
                                let t = Math.min((tT - h.startMs) / 300, 1);
                                g = (1 - Math.cos(t * Math.PI)) / 2, e = Math.exp(Math.log(h.fromWidth) + (Math.log(h.toWidth) - Math.log(h.fromWidth)) * g), t >= 1 && (e = h.toWidth, h.startMs = 0, g = -1)
                            } else e = h.toWidth;
                            if (c !== h.toWidth) {
                                h.oldCandles = eW.current.candles, h.oldWidth = eW.current.width, h.fromWidth = e, h.toWidth = c, h.startMs = tT, g = 0, h.rangeFromMin = v.current, h.rangeFromMax = b.current;
                                let t = z.current,
                                    l = o + .015 * t,
                                    r = l - t,
                                    n = [];
                                for (let e of tF) e.time + c >= r && e.time <= l && n.push(e);
                                if (a && n.push(a), n.length > 0) {
                                    let e = O(n);
                                    h.rangeToMin = e.min, h.rangeToMax = e.max
                                } else h.rangeToMin = v.current, h.rangeToMax = b.current
                            }
                            eW.current = {
                                candles: null !== (eH = ty.candles) && void 0 !== eH ? eH : [],
                                width: c
                            };
                            let p = eS.current,
                                m = eR.current,
                                w = i && i.length > 0,
                                S = ty.lineMode && p >= .3 && w ? 1 : 0;
                            if (m.to !== S && (m.from = eA.current, m.to = S, m.startMs = tT), m.startMs > 0) {
                                let e = Math.min((tT - m.startMs) / 350, 1);
                                t = m.from + (m.to - m.from) * (1 - (1 - e) * (1 - e)), e >= 1 && (t = m.to, m.startMs = 0)
                            } else t = m.to;
                            eA.current = t;
                            let T = Y.current,
                                L = function(e, t, l, r, n, o, a, i, u, s, c) {
                                    let d;
                                    if (t.to !== e) {
                                        t.from = l, t.to = e, t.startMs = o, t.rangeFromMin = r, t.rangeFromMax = n;
                                        let c = a + .015 * e,
                                            d = c - e,
                                            h = [];
                                        for (let e of i) e.time + s >= d && e.time <= c && h.push(e);
                                        if (u && u.time + s >= d && u.time <= c && h.push(u), h.length > 0) {
                                            let e = O(h);
                                            t.rangeToMin = e.min, t.rangeToMax = e.max
                                        }
                                    }
                                    let h = 0;
                                    if (0 === t.startMs) d = e;
                                    else {
                                        let l = Math.min((o - t.startMs) / 750, 1),
                                            r = (1 - Math.cos(l * Math.PI)) / 2;
                                        h = r;
                                        let n = Math.log(t.from);
                                        d = Math.exp(n + (Math.log(t.to) - n) * r), l >= 1 && (d = e, t.startMs = 0, h = 0)
                                    }
                                    return {
                                        windowSecs: d,
                                        windowTransProgress: h
                                    }
                                }(ty.windowSecs, T, z.current, v.current, b.current, tT, o, tF, a, c, 0);
                            z.current = L.windowSecs;
                            let C = L.windowSecs,
                                F = L.windowTransProgress,
                                B = T.startMs > 0,
                                I = o + .015 * C,
                                E = I - C;
                            if (a) {
                                let e = em.current;
                                if (e && e.time === a.time) {
                                    let e = em.current;
                                    e.open = s(e.open, a.open, .25, tX), e.high = s(e.high, a.high, .25, tX), e.low = s(e.low, a.low, .25, tX), e.close = s(e.close, a.close, .25, tX)
                                } else em.current = {
                                    time: a.time,
                                    open: a.open,
                                    high: a.open,
                                    low: a.open,
                                    close: a.open
                                }, ev.current = 0;
                                ev.current = s(ev.current, 1, .2, tX), ev.current > .99 && (ev.current = 1);
                                let t = em.current,
                                    r = t.close >= t.open ? 1 : 0;
                                eb.current = s(eb.current, r, .12, tX), eb.current > .99 && (eb.current = 1), eb.current < .01 && (eb.current = 0), l = t
                            } else em.current = null, ev.current = 1, eb.current = .5;
                            if (a ? ey.current ? (ew.current = s(ew.current, a.close, .25, tX), Math.abs(ew.current - a.close) < 5e-4 * (b.current - v.current || 1) && (ew.current = a.close)) : (ew.current = a.close, ey.current = !0) : tb || (ey.current = !1), a) {
                                if (eM.current) {
                                    let e = Math.abs(a.close - ex.current),
                                        t = b.current - v.current || 1;
                                    ex.current = s(ex.current, a.close, .08 + (1 - Math.min(e / t, 1)) * .2, tX), e < .001 * t && (ex.current = a.close)
                                } else ex.current = a.close, eM.current = !0
                            } else tb || (eM.current = !1);
                            if (void 0 !== u && w) {
                                if (eL.current) {
                                    let e = Math.abs(u - ek.current),
                                        t = b.current - v.current || 1;
                                    ek.current = s(ek.current, u, .08 + (1 - Math.min(e / t, 1)) * .2, tX), e < .001 * t && (ek.current = u)
                                } else ek.current = u, eL.current = !0
                            } else tb || (eL.current = !1);
                            let V = [];
                            for (let e of tF) e.time + c >= E && e.time <= I && V.push(e);
                            l && l.time + e >= E && l.time <= I && V.push(l);
                            let G = [];
                            if (g >= 0 && h.oldCandles.length > 0)
                                for (let e of h.oldCandles) e.time + h.oldWidth >= E && e.time <= I && G.push(e);
                            tI && (eE.current = V, eV.current = null != l ? l : null);
                            let q = tb ? eE.current : V,
                                J = tb ? null !== (eq = eV.current) && void 0 !== eq ? eq : void 0 : l,
                                $ = tM - tE.left - tE.right,
                                Z = function(e, t, l, r, n, o, a, i, u) {
                                    if (!t) return {
                                        minVal: e.min,
                                        maxVal: e.max,
                                        valRange: e.max - e.min || .001,
                                        displayMin: e.min,
                                        displayMax: e.max,
                                        rangeInited: !0
                                    };
                                    if (n) l = a.rangeFromMin + (a.rangeToMin - a.rangeFromMin) * o, r = a.rangeFromMax + (a.rangeToMax - a.rangeFromMax) * o;
                                    else {
                                        let t = r - l || 1,
                                            n = .15 + (1 - Math.min((Math.abs(l - e.min) + Math.abs(r - e.max)) / t, 1)) * .2;
                                        l = s(l, e.min, n, u), r = s(r, e.max, n, u);
                                        let o = .5 * t / i || .001;
                                        Math.abs(l - e.min) < o && (l = e.min), Math.abs(r - e.max) < o && (r = e.max)
                                    }
                                    return {
                                        minVal: l,
                                        maxVal: r,
                                        valRange: r - l || .001,
                                        displayMin: l,
                                        displayMax: r,
                                        rangeInited: !0
                                    }
                                }(q.length > 0 ? O(q) : {
                                    min: v.current,
                                    max: b.current
                                }, j.current, v.current, b.current, B, F, T, tV, tX);
                            g >= 0 && (Z.displayMin = h.rangeFromMin + (h.rangeToMin - h.rangeFromMin) * g, Z.displayMax = h.rangeFromMax + (h.rangeToMax - h.rangeFromMax) * g, Z.minVal = Z.displayMin, Z.maxVal = Z.displayMax, Z.valRange = Z.displayMax - Z.displayMin || .001), j.current = Z.rangeInited, v.current = Z.displayMin, b.current = Z.displayMax;
                            let {
                                minVal: K,
                                maxVal: Q,
                                valRange: ee
                            } = Z, et = {
                                w: tM,
                                h: tw,
                                pad: tE,
                                chartW: $,
                                chartH: tV,
                                leftEdge: E,
                                rightEdge: I,
                                minVal: K,
                                maxVal: Q,
                                valRange: ee,
                                toX: e => tE.left + (e - E) / (I - E) * $,
                                toY: e => tE.top + (1 - (e - K) / ee) * tV
                            }, ea = er.current, ei = null, eu = !1;
                            null !== ea && ea >= tE.left && ea <= tM - tE.right && (ei = X(q, ea, e, et)) && (eu = !0);
                            let ec = eu ? 1 : 0;
                            en.current = s(en.current, ec, .12, tA), en.current < .01 && (en.current = 0), en.current > .99 && (en.current = 1);
                            let ed = en.current,
                                ef = ea,
                                eg = 0,
                                ep = ei;
                            !eu && ed > 0 && eo.current ? (ef = eo.current.x, eg = eo.current.time, ep = X(q, eo.current.x, e, et)) : eu && null !== ea && (eg = et.leftEdge + (ea - tE.left) / $ * (et.rightEdge - et.leftEdge), eo.current = {
                                x: ea,
                                value: null !== (eJ = null == ei ? void 0 : ei.close) && void 0 !== eJ ? eJ : 0,
                                time: eg
                            });
                            let eT = q,
                                eX = G,
                                ej = J;
                            if (p > .01 && ej && eM.current) {
                                let e = ej.close + (ex.current - ej.close) * p;
                                ej = { ...ej,
                                    close: e
                                };
                                let t = eT.length - 1;
                                t >= 0 && eT[t].time === ej.time && ((eT = eT.slice())[t] = { ...eT[t],
                                    close: e
                                })
                            }
                            if (p > .01 && p < .99) {
                                let e = e => {
                                    let t = 1 - p;
                                    return {
                                        time: e.time,
                                        open: e.close + (e.open - e.close) * t,
                                        high: e.close + (e.high - e.close) * t,
                                        low: e.close + (e.low - e.close) * t,
                                        close: e.close
                                    }
                                };
                                eT = eT.map(e), eX.length > 0 && (eX = eX.map(e)), ej && (ej = e(ej))
                            }
                            if (i && i.length > 0 && (t > .01 || p > .05)) {
                                let l = [];
                                for (let t of eT) l.push({
                                    t: t.time + e / 2,
                                    v: t.close
                                });
                                ej && l.push({
                                    t: o,
                                    v: ej.close
                                }), r = [];
                                let a = 0;
                                for (let e of i) {
                                    let n;
                                    if (e.time < E || e.time > I) continue;
                                    for (; a < l.length - 2 && l[a + 1].t < e.time;) a++;
                                    if (0 === l.length) n = e.value;
                                    else if (1 === l.length || e.time <= l[0].t) n = l[0].v;
                                    else if (a >= l.length - 1) n = l[l.length - 1].v;
                                    else {
                                        let t = l[a],
                                            r = l[a + 1],
                                            o = r.t - t.t,
                                            i = o > 0 ? Math.max(0, Math.min(1, (e.time - t.t) / o)) : 0;
                                        n = t.v + (r.v - t.v) * i
                                    }
                                    let o = n + (e.value - n) * t;
                                    r.push({
                                        time: e.time,
                                        value: o
                                    })
                                }
                                let s = eL.current ? ek.current : null != u ? u : i[i.length - 1].value;
                                n = ex.current + (s - ex.current) * t
                            } else r = eT.map(t => ({
                                time: t.time + e / 2,
                                value: t.close
                            })), n = eM.current ? ex.current : null !== (eU = null !== (eN = null == ej ? void 0 : ej.close) && void 0 !== eN ? eN : null === (e$ = eT[eT.length - 1]) || void 0 === e$ ? void 0 : e$.close) && void 0 !== eU ? eU : 0;
                            if (t_ < 1 && r.length >= 2) {
                                let e = r[0].time,
                                    t = I - E;
                                if (e - E > .05 * t) {
                                    let l = r[0].value,
                                        n = t / 32,
                                        o = [];
                                    for (let t = E; t < e - .5 * n; t += n) o.push({
                                        time: t,
                                        value: l
                                    });
                                    r = [...o, ...r]
                                }
                            }
                            if (! function(e, t, l, r) {
                                    var n, o, a, i, u, s, c, d, h, g;
                                    let p;
                                    let {
                                        w: m,
                                        h: v,
                                        pad: b,
                                        chartW: w,
                                        chartH: S
                                    } = t, T = r.chartReveal, L = r.lineModeProg >= .99, C = Math.max(r.lineModeProg, L ? 1 - T : (1 - T) * (1 - T) * (1 - T)), F = C > .001 ? r.lineModeProg / C : 1, B = (e, t) => {
                                        let l = Math.max(0, Math.min(1, (T - e) / (t - e)));
                                        return l * l * (3 - 2 * l)
                                    }, I = B(.25, .6);
                                    if (r.showGrid && I > .01 && (e.save(), I < 1 && (e.globalAlpha = I), f(e, t, l, r.formatValue, r.gridState, r.dt), e.restore()), C > .01 && r.lineVisible.length >= 2) {
                                        let n = r.scrubAmount > .05 ? r.hoverX : null;
                                        e.save(), e.globalAlpha = C, p = x(e, t, l, r.lineVisible, r.lineSmoothValue, r.now, r.lineModeProg > .01, n, r.scrubAmount, r.chartReveal, r.now_ms, F, !L, r.lineModeProg), e.restore()
                                    }
                                    let E = B(.4, .8),
                                        V = null !== (n = r.closePriceCandle) && void 0 !== n ? n : r.liveCandle;
                                    if (V && E > .01 && (C < .99 && (e.save(), e.globalAlpha = E * (1 - C), function(e, t, l, r, n) {
                                            let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1,
                                                a = t.toY(r.close);
                                            if (a < t.pad.top || a > t.h - t.pad.bottom) return;
                                            let i = r.close >= r.open,
                                                u = o >= 0 ? k(o) : i ? A : R,
                                                s = e.globalAlpha;
                                            e.save(), e.setLineDash([4, 4]), e.strokeStyle = u, e.lineWidth = 1, e.globalAlpha = s * (1 - .3 * n) * .4, e.beginPath(), e.moveTo(t.pad.left, a), e.lineTo(t.w - t.pad.right, a), e.stroke(), e.setLineDash([]), e.restore()
                                        }(e, t, l, V, r.scrubAmount, r.liveBullBlend), e.restore()), C > .01 && !L)) {
                                        let n = t.toY(V.close);
                                        n >= b.top && n <= v - b.bottom && (e.save(), e.setLineDash([4, 4]), e.strokeStyle = l.dashLine, e.lineWidth = 1, e.globalAlpha = E * C * (1 - .2 * r.scrubAmount), e.beginPath(), e.moveTo(b.left, n), e.lineTo(m - b.right, n), e.stroke(), e.setLineDash([]), e.restore())
                                    }
                                    let D = r.chartReveal * (1 - C);
                                    if (D > .01) {
                                        let n = T * T * (3 - 2 * T),
                                            h = e => n >= .99 ? e : {
                                                time: e.time,
                                                open: e.close + (e.open - e.close) * n,
                                                high: e.close + (e.high - e.close) * n,
                                                low: e.close + (e.low - e.close) * n,
                                                close: e.close
                                            },
                                            f = n < .99 ? r.candles.map(h) : r.candles,
                                            g = n < .99 && r.oldCandles.length > 0 ? r.oldCandles.map(h) : r.oldCandles;
                                        e.save(), e.beginPath(), e.rect(b.left - 1, b.top, w + 2, S), e.clip();
                                        let p = C > .01 ? l.line : void 0;
                                        r.morphT >= 0 && g.length > 0 ? (e.globalAlpha = (1 - r.morphT) * D, W(e, t, g, r.oldWidth, -1, r.now_ms, null !== (a = r.hoverX) && void 0 !== a ? a : 0, r.scrubAmount, 1, -1, p, C), e.globalAlpha = r.morphT * D, W(e, t, f, r.displayCandleWidth, null !== (i = null === (o = r.liveCandle) || void 0 === o ? void 0 : o.time) && void 0 !== i ? i : -1, r.now_ms, null !== (u = r.hoverX) && void 0 !== u ? u : 0, r.scrubAmount, r.liveBirthAlpha, r.liveBullBlend, p, C), e.globalAlpha = 1) : (D < 1 && (e.globalAlpha = D), W(e, t, f, r.displayCandleWidth, null !== (c = null === (s = r.liveCandle) || void 0 === s ? void 0 : s.time) && void 0 !== c ? c : -1, r.now_ms, null !== (d = r.hoverX) && void 0 !== d ? d : 0, r.scrubAmount, r.liveBirthAlpha, r.liveBullBlend, p, C)), e.restore()
                                    }
                                    if (C > .5 && p && p.length > 0 && T > .3) {
                                        let t = p[p.length - 1],
                                            n = (C - .5) * 2 * ((T - .3) / .7),
                                            o = C > .8 && T > .6;
                                        n > .01 && (e.save(), e.globalAlpha = n, M(e, t[0], t[1], l, o, r.scrubAmount, r.now_ms), e.restore())
                                    }
                                    let O = B(.25, .6);
                                    O > .01 && (e.save(), O < 1 && (e.globalAlpha = O), y(e, t, l, r.targetWindowSecs, r.targetWindowSecs, r.formatTime, r.timeAxisState, r.dt), e.restore()), e.save(), e.globalCompositeOperation = "destination-out";
                                    let X = e.createLinearGradient(b.left, 0, b.left + 40, 0);
                                    if (X.addColorStop(0, "rgba(0, 0, 0, 1)"), X.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = X, e.fillRect(0, 0, b.left + 40, v), e.restore(), r.showEmptyOverlay) {
                                        let t = 1 - r.chartReveal;
                                        if (t > .01) {
                                            let n = (1 - r.loadingAlpha) * t;
                                            n > .01 && P(e, m, v, b, l, n, r.now_ms, !0, r.emptyText)
                                        }
                                    }
                                    r.chartReveal > .7 && r.hoveredCandle && null !== r.hoverX && r.scrubAmount > .01 && (r.lineModeProg > .5 ? function(e, t, l, r, n, o, a, i, u) {
                                        if (u < .01) return;
                                        let {
                                            h: s,
                                            pad: c
                                        } = t, d = t.toY(n);
                                        if (e.save(), e.globalAlpha = .5 * u, e.strokeStyle = l.crosshairLine, e.lineWidth = 1, e.beginPath(), e.moveTo(r, c.top), e.lineTo(r, s - c.bottom), e.stroke(), e.globalAlpha = .3 * u, e.beginPath(), e.moveTo(c.left, d), e.lineTo(t.w - c.right, d), e.stroke(), e.restore(), u < .1 || t.w < 200) return;
                                        let h = a(n),
                                            f = i(o);
                                        e.save(), e.globalAlpha = u, e.font = '400 13px "SF Mono", Menlo, monospace', e.textAlign = "left";
                                        let g = [{
                                                text: h,
                                                color: l.line
                                            }, {
                                                text: "  \xb7  ",
                                                color: l.gridLabel
                                            }, {
                                                text: f,
                                                color: l.gridLabel
                                            }],
                                            p = 0,
                                            m = [];
                                        for (let t of g) {
                                            let l = e.measureText(t.text).width;
                                            m.push(l), p += l
                                        }
                                        let v = r - p / 2,
                                            b = c.left + 4,
                                            x = t.w - c.right - p;
                                        v < b && (v = b), v > x && (v = x);
                                        let M = c.top + 24;
                                        e.strokeStyle = l.tooltipBg, e.lineWidth = 3, e.lineJoin = "round";
                                        let w = v;
                                        for (let t = 0; t < g.length; t++) e.strokeText(g[t].text, w, M), w += m[t];
                                        w = v;
                                        for (let t = 0; t < g.length; t++) e.fillStyle = g[t].color, e.fillText(g[t].text, w, M), w += m[t];
                                        e.restore()
                                    }(e, t, l, r.hoverX, r.hoveredCandle.close, null !== (h = r.hoverTime) && void 0 !== h ? h : 0, r.formatValue, r.formatTime, r.scrubAmount) : function(e, t, l, r, n, o, a, i, u) {
                                        let s;
                                        if (u < .01) return;
                                        let {
                                            h: c,
                                            pad: d
                                        } = t;
                                        if (e.save(), e.globalAlpha = .5 * u, e.strokeStyle = l.crosshairLine, e.lineWidth = 1, e.beginPath(), e.moveTo(r, d.top), e.lineTo(r, c - d.bottom), e.stroke(), e.restore(), u < .1 || t.w < 200) return;
                                        let h = n.close >= n.open ? A : R,
                                            f = a(n.close),
                                            g = i(o);
                                        if (e.save(), e.globalAlpha = u, e.font = '400 13px "SF Mono", Menlo, monospace', e.textAlign = "left", t.w >= 400) {
                                            let e = a(n.open),
                                                t = a(n.high),
                                                r = a(n.low);
                                            s = [{
                                                text: "O ",
                                                color: l.gridLabel
                                            }, {
                                                text: e,
                                                color: h
                                            }, {
                                                text: "   H ",
                                                color: l.gridLabel
                                            }, {
                                                text: t,
                                                color: h
                                            }, {
                                                text: "   L ",
                                                color: l.gridLabel
                                            }, {
                                                text: r,
                                                color: h
                                            }, {
                                                text: "   C ",
                                                color: l.gridLabel
                                            }, {
                                                text: f,
                                                color: h
                                            }, {
                                                text: "  \xb7  ",
                                                color: l.gridLabel
                                            }, {
                                                text: g,
                                                color: l.gridLabel
                                            }]
                                        } else s = [{
                                            text: "C ",
                                            color: l.gridLabel
                                        }, {
                                            text: f,
                                            color: h
                                        }, {
                                            text: "  \xb7  ",
                                            color: l.gridLabel
                                        }, {
                                            text: g,
                                            color: l.gridLabel
                                        }];
                                        let p = 0,
                                            m = [];
                                        for (let t of s) {
                                            let l = e.measureText(t.text).width;
                                            m.push(l), p += l
                                        }
                                        let v = r - p / 2,
                                            b = d.left + 4,
                                            x = t.w - d.right - p;
                                        v < b && (v = b), v > x && (v = x);
                                        let M = d.top + 24;
                                        e.strokeStyle = l.tooltipBg, e.lineWidth = 3, e.lineJoin = "round";
                                        let w = v;
                                        for (let t = 0; t < s.length; t++) e.strokeText(s[t].text, w, M), w += m[t];
                                        w = v;
                                        for (let t = 0; t < s.length; t++) e.fillStyle = s[t].color, e.fillText(s[t].text, w, M), w += m[t];
                                        e.restore()
                                    }(e, t, l, r.hoverX, r.hoveredCandle, null !== (g = r.hoverTime) && void 0 !== g ? g : 0, r.formatValue, r.formatTime, r.scrubAmount))
                                }(tL, et, ty.palette, {
                                    candles: eT,
                                    displayCandleWidth: e,
                                    oldCandles: eX,
                                    oldWidth: h.oldWidth,
                                    morphT: g,
                                    liveCandle: ej,
                                    closePriceCandle: ey.current && a ? { ...a,
                                        close: ew.current
                                    } : a,
                                    liveTime: null !== (eZ = null == J ? void 0 : J.time) && void 0 !== eZ ? eZ : -1,
                                    liveBirthAlpha: ev.current,
                                    liveBullBlend: eb.current,
                                    lineModeProg: p,
                                    chartReveal: t_,
                                    now_ms: tT,
                                    now: o,
                                    pauseProgress: tO,
                                    showGrid: ty.showGrid,
                                    scrubAmount: ed,
                                    hoverX: ef,
                                    hoverValue: null !== (eK = null == ep ? void 0 : ep.close) && void 0 !== eK ? eK : null,
                                    hoverTime: eg,
                                    hoveredCandle: ep,
                                    formatValue: ty.formatValue,
                                    formatTime: ty.formatTime,
                                    gridState: _.current,
                                    timeAxisState: H.current,
                                    dt: tX,
                                    targetWindowSecs: ty.windowSecs,
                                    tooltipY: ty.tooltipY,
                                    tooltipOutline: ty.tooltipOutline,
                                    lineVisible: r,
                                    lineSmoothValue: n,
                                    emptyText: ty.emptyText,
                                    loadingAlpha: tY,
                                    showEmptyOverlay: !(null !== (eQ = ty.loading) && void 0 !== eQ && eQ) && tY < .01
                                }), el.current) {
                                if (p > .5 && ty.showBadge) {
                                    let e = d(r);
                                    U.current = D(el.current, ty, n, et, e, U.current, N.current, B, tC, tL, tX, t_);
                                    let t = (p - .5) * 2;
                                    if ("none" !== el.current.container.style.display) {
                                        let e = el.current.container.style.opacity ? parseFloat(el.current.container.style.opacity) : 1;
                                        el.current.container.style.opacity = String(e * t * (1 - tO))
                                    }
                                } else el.current.container.style.display = "none"
                            }
                        } else if (ty.isMultiSeries && ty.multiSeries && ty.multiSeries.length > 0 || tH) {
                            let e = tH ? ed.current : ty.multiSeries,
                                t = 0;
                            if (e.some(e => e.label)) {
                                tL.font = '600 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
                                let l = 0;
                                for (let t of e)
                                    if (t.label) {
                                        let e = tL.measureText(t.label).width;
                                        e > l && (l = e)
                                    }
                                t = Math.max(0, l - 2) * t_
                            }
                            let l = tM - tE.left - tE.right - t,
                                r = ty.showBadge ? .05 : .015;
                            if (!tH) {
                                let t = new Set(e.map(e => e.id));
                                for (let e of p.current.keys()) t.has(e) || p.current.delete(e)
                            }
                            let n = e[0],
                                o = Y.current;
                            tI && (eh.current = Date.now() / 1e3 - es.current);
                            let a = tH ? eh.current : Date.now() / 1e3 - es.current,
                                i = new Map;
                            for (let t of e) {
                                let e = p.current.get(t.id);
                                if (void 0 === e && (e = t.value), !tH) {
                                    let l = I(t.value, e, v.current, b.current, ty.lerpSpeed, tC);
                                    e = s(e, t.value, l, tX);
                                    let r = b.current - v.current || 1;
                                    Math.abs(e - t.value) < .001 * r && (e = t.value), p.current.set(t.id, e)
                                }
                                i.set(t.id, e)
                            }
                            let u = ty.hiddenSeriesIds,
                                d = m.current;
                            for (let t of e) {
                                let e = null !== (e2 = d.get(t.id)) && void 0 !== e2 ? e2 : 1,
                                    l = (null == u ? void 0 : u.has(t.id)) ? 0 : 1;
                                (e = tC ? l : s(e, l, .1, tX)) < .01 && (e = 0), e > .99 && (e = 1), d.set(t.id, e)
                            }
                            let g = null !== (e5 = null === (e1 = eg.current) || void 0 === e1 ? void 0 : null === (e0 = e1.get(n.id)) || void 0 === e0 ? void 0 : e0.data) && void 0 !== e5 ? e5 : n.data,
                                M = E(ty, o, z.current, v.current, b.current, tC, tT, a, g, null !== (e3 = i.get(n.id)) && void 0 !== e3 ? e3 : n.value, r);
                            if (o.startMs > 0 && e.length > 1) {
                                let t = a + ty.windowSecs * r,
                                    l = t - ty.windowSecs,
                                    n = 1 / 0,
                                    u = -1 / 0;
                                for (let r of e) {
                                    let e = null !== (e9 = null === (e6 = eg.current) || void 0 === e6 ? void 0 : null === (e4 = e6.get(r.id)) || void 0 === e4 ? void 0 : e4.data) && void 0 !== e9 ? e9 : r.data,
                                        o = null !== (e8 = i.get(r.id)) && void 0 !== e8 ? e8 : r.value,
                                        a = [];
                                    for (let r of e) r.time >= l - 2 && r.time <= t && a.push(r);
                                    if (a.length > 0) {
                                        let e = c(a, o, null === (e7 = ty.referenceLine) || void 0 === e7 ? void 0 : e7.value, ty.exaggerate);
                                        e.min < n && (n = e.min), e.max > u && (u = e.max)
                                    }
                                }
                                isFinite(n) && isFinite(u) && (o.rangeToMin = n, o.rangeToMax = u)
                            }
                            z.current = M.windowSecs;
                            let S = M.windowSecs,
                                T = M.windowTransProgress,
                                A = o.startMs > 0,
                                R = a + S * r,
                                k = R - S,
                                W = R - (R - a) * tO,
                                B = [],
                                D = 1 / 0,
                                O = -1 / 0;
                            for (let t of e) {
                                let e = null === (te = eg.current) || void 0 === te ? void 0 : te.get(t.id),
                                    l = null !== (tt = null == e ? void 0 : e.data) && void 0 !== tt ? tt : t.data,
                                    r = [];
                                for (let e of l) e.time >= k - 2 && e.time <= W && r.push(e);
                                let n = null !== (tl = i.get(t.id)) && void 0 !== tl ? tl : t.value,
                                    o = null !== (tr = d.get(t.id)) && void 0 !== tr ? tr : 1;
                                if (r.length >= 2) {
                                    if (o > .01) {
                                        let e = c(r, n, null === (tn = ty.referenceLine) || void 0 === tn ? void 0 : tn.value, ty.exaggerate);
                                        e.min < D && (D = e.min), e.max > O && (O = e.max)
                                    }
                                    B.push({
                                        visible: r,
                                        smoothValue: n,
                                        palette: t.palette,
                                        label: t.label,
                                        alpha: o
                                    })
                                }
                            }
                            if (0 === B.length) {
                                tY > .01 && F(tL, tM, tw, tE, ty.palette, tT, tY, ty.palette.gridLabel), 1 - tY > .01 && P(tL, tM, tw, tE, ty.palette, 1 - tY, tT, !1, ty.emptyText), tL.save(), tL.globalCompositeOperation = "destination-out";
                                let e = tL.createLinearGradient(tE.left, 0, tE.left + 40, 0);
                                e.addColorStop(0, "rgba(0, 0, 0, 1)"), e.addColorStop(1, "rgba(0, 0, 0, 0)"), tL.fillStyle = e, tL.fillRect(0, 0, tE.left + 40, tw), tL.restore(), el.current && (el.current.container.style.display = "none"), ee.current = requestAnimationFrame(eX);
                                return
                            }
                            let X = {
                                    min: isFinite(D) ? D : 0,
                                    max: isFinite(O) ? O : 1
                                },
                                G = ty.lerpSpeed + .1,
                                q = V(X, j.current, L.current, C.current, v.current, b.current, A, T, o, G, tV, tX);
                            j.current = q.rangeInited, L.current = q.targetMin, C.current = q.targetMax, v.current = q.displayMin, b.current = q.displayMax;
                            let {
                                minVal: J,
                                maxVal: $,
                                valRange: N
                            } = q, U = {
                                w: tM,
                                h: tw,
                                pad: tE,
                                chartW: l,
                                chartH: tV,
                                leftEdge: k,
                                rightEdge: R,
                                minVal: J,
                                maxVal: $,
                                valRange: N,
                                toX: e => tE.left + (e - k) / (R - k) * l,
                                toY: e => tE.top + (1 - (e - J) / N) * tV
                            }, Z = er.current, K = null, Q = null, et = !1, ei = [];
                            if (null !== Z && Z >= tE.left && Z <= tM - tE.right) {
                                let e = Math.min(Z, U.toX(a)),
                                    t = k + (e - tE.left) / l * (R - k);
                                for (let l of (K = e, Q = t, et = !0, B)) {
                                    if ((null !== (ts = l.alpha) && void 0 !== ts ? ts : 1) < .5) continue;
                                    let e = h(l.visible, t);
                                    null !== e && ei.push({
                                        color: l.palette.line,
                                        label: null !== (tc = l.label) && void 0 !== tc ? tc : "",
                                        value: e
                                    })
                                }
                                eo.current = {
                                    x: e,
                                    value: null !== (td = null === (to = ei[0]) || void 0 === to ? void 0 : to.value) && void 0 !== td ? td : 0,
                                    time: t
                                }, ea.current = ei, null === (tu = ty.onHover) || void 0 === tu || tu.call(ty, {
                                    time: t,
                                    value: null !== (th = null === (ta = ei[0]) || void 0 === ta ? void 0 : ta.value) && void 0 !== th ? th : 0,
                                    x: e,
                                    y: U.toY(null !== (tf = null === (ti = ei[0]) || void 0 === ti ? void 0 : ti.value) && void 0 !== tf ? tf : 0)
                                })
                            }
                            let eu = et ? 1 : 0;
                            tC ? en.current = eu : (en.current += (eu - en.current) * .12, en.current < .01 && (en.current = 0), en.current > .99 && (en.current = 1)), !et && en.current > 0 && eo.current && (K = eo.current.x, Q = eo.current.time, ei = ea.current),
                                function(e, t, l) {
                                    let r = l.primaryPalette,
                                        n = l.chartReveal,
                                        o = (e, t) => {
                                            let l = Math.max(0, Math.min(1, (n - e) / (t - e)));
                                            return l * l * (3 - 2 * l)
                                        };
                                    if (l.referenceLine && n > .01 && (e.save(), n < 1 && (e.globalAlpha = n), w(e, t, r, l.referenceLine), e.restore()), l.showGrid) {
                                        let a = n < 1 ? o(.15, .7) : 1;
                                        a > .01 && (e.save(), a < 1 && (e.globalAlpha = a), f(e, t, r, l.formatValue, l.gridState, l.dt), e.restore())
                                    }
                                    let a = l.scrubAmount > .05 ? l.hoverX : null,
                                        i = [];
                                    for (let r = 0; r < l.series.length; r++) {
                                        var u;
                                        let o = l.series[r],
                                            s = null !== (u = o.alpha) && void 0 !== u ? u : 1,
                                            c = (r > 0 && n < 1 ? Math.min(1, 2 * n) : 1) * s;
                                        if (c < .01) continue;
                                        e.save(), c < 1 && (e.globalAlpha = c);
                                        let d = x(e, t, o.palette, o.visible, o.smoothValue, l.now, !1, a, l.scrubAmount, n, l.now_ms);
                                        e.restore(), d && d.length > 0 && i.push({
                                            pts: d,
                                            palette: o.palette,
                                            label: o.label,
                                            alpha: s
                                        })
                                    } {
                                        let a = n < 1 ? o(.15, .7) : 1;
                                        a > .01 && (e.save(), a < 1 && (e.globalAlpha = a), y(e, t, r, l.windowSecs, l.targetWindowSecs, l.formatTime, l.timeAxisState, l.dt), e.restore())
                                    }
                                    if (n > .3 && i.length > 0) {
                                        let t = (n - .3) / .7,
                                            r = l.showPulse && n > .6 && l.pauseProgress < .5;
                                        for (let n of i) {
                                            if (n.alpha < .01) continue;
                                            let o = n.pts[n.pts.length - 1];
                                            e.save(), e.globalAlpha = t * n.alpha, r && n.alpha > .5 ? function(e, t, l, r) {
                                                let n = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4],
                                                    o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now(),
                                                    a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3,
                                                    i = e.globalAlpha;
                                                if (n) {
                                                    let n = o % 1500 / 900;
                                                    n < 1 && (e.beginPath(), e.arc(t, l, 9 + 10 * n, 0, 2 * Math.PI), e.strokeStyle = r, e.lineWidth = 1.5, e.globalAlpha = .3 * (1 - n) * i, e.stroke())
                                                }
                                                e.globalAlpha = i, e.beginPath(), e.arc(t, l, a, 0, 2 * Math.PI), e.fillStyle = r, e.fill()
                                            }(e, o[0], o[1], n.palette.line, !0, l.now_ms, 3) : function(e, t, l, r) {
                                                let n = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3;
                                                e.beginPath(), e.arc(t, l, n, 0, 2 * Math.PI), e.fillStyle = r, e.fill()
                                            }(e, o[0], o[1], n.palette.line, 3), n.label && (e.font = '600 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif', e.textAlign = "left", e.fillStyle = n.palette.line, e.fillText(n.label, o[0] + 6, o[1] + 3.5)), e.restore()
                                        }
                                    }
                                    e.save(), e.globalCompositeOperation = "destination-out";
                                    let s = e.createLinearGradient(t.pad.left, 0, t.pad.left + 40, 0);
                                    if (s.addColorStop(0, "rgba(0, 0, 0, 1)"), s.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = s, e.fillRect(0, 0, t.pad.left + 40, t.h), e.restore(), null !== l.hoverX && null !== l.hoverTime && l.hoverEntries.length > 0 && i.length > 0 && l.scrubAmount > .01) {
                                        let n = 0;
                                        for (let e of i) {
                                            if (e.alpha < .01) continue;
                                            let t = e.pts[e.pts.length - 1][0];
                                            t > n && (n = t)
                                        }
                                        let o = n - l.hoverX,
                                            a = Math.min(80, .3 * t.chartW),
                                            u = o < 5 ? 0 : o >= a ? l.scrubAmount : (o - 5) / (a - 5) * l.scrubAmount;
                                        u > .01 && function(e, t, l, r, n, o, a, i, u, s, c, d) {
                                            if (u < .01 || 0 === o.length) return;
                                            let {
                                                h,
                                                pad: f,
                                                toY: g
                                            } = t;
                                            e.save(), e.globalAlpha = .5 * u, e.strokeStyle = l.crosshairLine, e.lineWidth = 1, e.beginPath(), e.moveTo(r, f.top), e.lineTo(r, h - f.bottom), e.stroke(), e.restore();
                                            let p = 4 * Math.min(3 * u, 1);
                                            if (p > .5)
                                                for (let t of (e.globalAlpha = 1, o)) {
                                                    let l = g(t.value);
                                                    e.beginPath(), e.arc(r, l, p, 0, 2 * Math.PI), e.fillStyle = t.color, e.fill()
                                                }
                                            if (u < .1 || t.w < 300) return;
                                            e.save(), e.globalAlpha = u, e.font = '400 13px "SF Mono", Menlo, monospace', e.textAlign = "left";
                                            let m = [{
                                                text: i(n),
                                                color: l.gridLabel
                                            }];
                                            for (let e of o) {
                                                m.push({
                                                    text: "  \xb7  ",
                                                    color: l.gridLabel
                                                }), m.push({
                                                    text: " ",
                                                    color: e.color,
                                                    isDot: !0
                                                });
                                                let t = e.label ? "".concat(e.label, " ") : "";
                                                t && m.push({
                                                    text: t,
                                                    color: l.gridLabel
                                                }), m.push({
                                                    text: a(e.value),
                                                    color: l.tooltipText
                                                })
                                            }
                                            let v = 0,
                                                b = [];
                                            for (let t of m) {
                                                let l = t.isDot ? 12 : e.measureText(t.text).width;
                                                b.push(l), v += l
                                            }
                                            let x = r - v / 2,
                                                M = f.left + 4,
                                                w = (null != d ? d + 7 : t.w - f.right) - v;
                                            x < M && (x = M), x > w && (x = w);
                                            let y = f.top + (null != s ? s : 14) + 10;
                                            if (!1 !== c) {
                                                e.strokeStyle = l.tooltipBg, e.lineWidth = 3, e.lineJoin = "round";
                                                let t = x;
                                                for (let l = 0; l < m.length; l++) {
                                                    let r = m[l];
                                                    r.isDot || e.strokeText(r.text, t, y), t += b[l]
                                                }
                                            }
                                            let S = x;
                                            for (let t = 0; t < m.length; t++) {
                                                let l = m[t];
                                                l.isDot ? (e.beginPath(), e.arc(S + 4, y - 4, 3.5, 0, 2 * Math.PI), e.fillStyle = l.color, e.fill()) : (e.fillStyle = l.color, e.fillText(l.text, S, y)), S += b[t]
                                            }
                                            e.restore()
                                        }(e, t, r, l.hoverX, l.hoverTime, l.hoverEntries, l.formatValue, l.formatTime, u, l.tooltipY, l.tooltipOutline, n)
                                    }
                                }(tL, U, {
                                    series: B,
                                    now: a,
                                    showGrid: ty.showGrid,
                                    showPulse: ty.showPulse,
                                    referenceLine: ty.referenceLine,
                                    hoverX: K,
                                    hoverTime: Q,
                                    hoverEntries: ei,
                                    scrubAmount: en.current,
                                    windowSecs: S,
                                    formatValue: ty.formatValue,
                                    formatTime: ty.formatTime,
                                    gridState: _.current,
                                    timeAxisState: H.current,
                                    dt: tA,
                                    targetWindowSecs: ty.windowSecs,
                                    tooltipY: ty.tooltipY,
                                    tooltipOutline: ty.tooltipOutline,
                                    chartReveal: t_,
                                    pauseProgress: tO,
                                    now_ms: tT,
                                    primaryPalette: ty.palette
                                });
                            let ec = 1 - t_;
                            if (ec > .01 && 0 === tG && !ty.loading) {
                                let e = (1 - tY) * ec;
                                e > .01 && P(tL, tM, tw, tE, ty.palette, e, tT, !0, ty.emptyText)
                            }
                            el.current && (el.current.container.style.display = "none")
                        } else {
                            let e = tb ? ec.current : tP,
                                t = I(ty.value, g.current, v.current, b.current, ty.lerpSpeed, tC);
                            if (!tb && (g.current = s(g.current, ty.value, t, tX), tO < .5)) {
                                let e = b.current - v.current || 1;
                                Math.abs(g.current - ty.value) < .001 * e && (g.current = ty.value)
                            }
                            let l = g.current,
                                r = tM - tE.left - tE.right,
                                n = ty.showBadge ? .05 : .015,
                                o = ty.showMomentum && ty.showBadge ? Math.max(n, 37 / Math.max(r, 1)) : n,
                                a = Y.current;
                            tI && (eh.current = Date.now() / 1e3 - es.current);
                            let i = tb ? eh.current : Date.now() / 1e3 - es.current,
                                u = E(ty, a, z.current, v.current, b.current, tC, tT, i, e, l, o);
                            z.current = u.windowSecs;
                            let p = u.windowSecs,
                                m = u.windowTransProgress,
                                A = i + p * o,
                                R = A - p,
                                k = A - (A - i) * tO,
                                W = [];
                            for (let t of e) t.time >= R - 2 && t.time <= k && W.push(t);
                            if (W.length < 2) {
                                el.current && (el.current.container.style.display = "none"), ee.current = requestAnimationFrame(eX);
                                return
                            }
                            let F = c(W, l, null === (tg = ty.referenceLine) || void 0 === tg ? void 0 : tg.value, ty.exaggerate),
                                B = a.startMs > 0,
                                O = V(F, j.current, L.current, C.current, v.current, b.current, B, m, a, t, tV, tX);
                            j.current = O.rangeInited, L.current = O.targetMin, C.current = O.targetMax, v.current = O.displayMin, b.current = O.displayMax;
                            let {
                                minVal: X,
                                maxVal: Z,
                                valRange: K
                            } = O, Q = {
                                w: tM,
                                h: tw,
                                pad: tE,
                                chartW: r,
                                chartH: tV,
                                leftEdge: R,
                                rightEdge: A,
                                minVal: X,
                                maxVal: Z,
                                valRange: K,
                                toX: e => tE.left + (e - R) / (A - R) * r,
                                toY: e => tE.top + (1 - (e - X) / K) * tV
                            }, et = null !== (tm = ty.momentumOverride) && void 0 !== tm ? tm : d(W), ea = function(e, t, l, r, n, o, a, i, u, s, c, d, f, g) {
                                let p = null,
                                    m = null,
                                    v = null,
                                    b = !1;
                                if (null !== e && e >= t.left && e <= l - t.right) {
                                    let l = Math.min(e, r.toX(n)),
                                        a = c + (l - t.left) / f * (d - c),
                                        s = h(o, a);
                                    if (null !== s) {
                                        var x;
                                        p = s, m = a, v = l, b = !0, i = {
                                            x: l,
                                            value: s,
                                            time: a
                                        }, null === (x = u.onHover) || void 0 === x || x.call(u, {
                                            time: a,
                                            value: s,
                                            x: l,
                                            y: r.toY(s)
                                        })
                                    }
                                }
                                let M = b ? 1 : 0;
                                s ? a = M : ((a += (M - a) * .12) < .01 && (a = 0), a > .99 && (a = 1));
                                let w = v,
                                    y = p,
                                    S = m;
                                return !b && a > 0 && i && (w = i.x, y = i.value, S = i.time), {
                                    hoverX: w,
                                    hoverValue: y,
                                    hoverTime: S,
                                    scrubAmount: a,
                                    isActiveHover: b,
                                    lastHover: i
                                }
                            }(er.current, tE, tM, Q, i, W, en.current, eo.current, ty, tC, R, A, r, 0);
                            en.current = ea.scrubAmount, eo.current = ea.lastHover;
                            let {
                                hoverX: ei,
                                hoverValue: eu,
                                hoverTime: ed
                            } = ea, ef = Math.min(5, W.length - 1), eg = ef > 0 ? Math.abs(W[W.length - 1].value - W[W.length - 1 - ef].value) : 0, ep = K > 0 ? Math.min(eg / K, 1) : 0;
                            ! function(e, t, l, r) {
                                let n = r.shakeState,
                                    o = 0,
                                    a = 0;
                                if (n && n.amplitude > .2 && (o = (Math.random() - .5) * 2 * n.amplitude, a = (Math.random() - .5) * 2 * n.amplitude, e.save(), e.translate(o, a)), n) {
                                    let e = Math.pow(.002, r.dt / 1e3);
                                    n.amplitude *= e, n.amplitude < .2 && (n.amplitude = 0)
                                }
                                let i = r.chartReveal,
                                    u = r.pauseProgress,
                                    c = (e, t) => {
                                        let l = Math.max(0, Math.min(1, (i - e) / (t - e)));
                                        return l * l * (3 - 2 * l)
                                    };
                                if (r.referenceLine && i > .01 && (e.save(), i < 1 && (e.globalAlpha = i), w(e, t, l, r.referenceLine), e.restore()), r.showGrid) {
                                    let n = i < 1 ? c(.15, .7) : 1;
                                    n > .01 && (e.save(), n < 1 && (e.globalAlpha = n), f(e, t, l, r.formatValue, r.gridState, r.dt), e.restore())
                                }
                                r.orderbookData && r.orderbookState && i > .01 && (e.save(), i < 1 && (e.globalAlpha = i), function(e, t, l, r, n, o, a) {
                                    let {
                                        pad: i,
                                        h: u,
                                        chartH: s
                                    } = t, c = n / 1e3;
                                    if (0 === r.bids.length && 0 === r.asks.length) return;
                                    let d = 0,
                                        h = 0,
                                        f = 0;
                                    for (let [, e] of r.bids) h += e, e > d && (d = e);
                                    for (let [, e] of r.asks) f += e, e > d && (d = e);
                                    if (0 === d) return;
                                    let g = o.prevBidTotal + o.prevAskTotal,
                                        p = 0;
                                    g > 0 && (p = Math.min((Math.abs(h - o.prevBidTotal) + Math.abs(f - o.prevAskTotal)) / g, 1)), o.prevBidTotal = h, o.prevAskTotal = f;
                                    let m = p > o.churnRate ? .3 : .05;
                                    o.churnRate += (p - o.churnRate) * m;
                                    let v = Math.max(Math.min(5 * a, 1), o.churnRate);
                                    o.smoothSpeed += (60 + 100 * v - o.smoothSpeed) * (1 - Math.pow(.95, n / 16.67));
                                    let b = o.smoothSpeed,
                                        x = i.left + 8,
                                        M = u - i.bottom - 6,
                                        w = i.top,
                                        y = l.bgRgb;
                                    for (o.spawnTimer += n; o.spawnTimer >= 40 && o.labels.length < 50;) {
                                        var A;
                                        o.spawnTimer -= 40;
                                        let e = !1;
                                        for (let t = 0; t < o.labels.length; t++)
                                            if (22 > Math.abs(o.labels[t].y - M)) {
                                                e = !0;
                                                break
                                            }
                                        if (e) break;
                                        let t = [];
                                        for (let [, e] of r.bids) t.push({
                                            size: e,
                                            green: !0
                                        });
                                        for (let [, e] of r.asks) t.push({
                                            size: e,
                                            green: !1
                                        });
                                        let l = 0;
                                        for (let e of t) l += e.size;
                                        let n = Math.random() * l,
                                            a = t[0];
                                        for (let e of t)
                                            if ((n -= e.size) <= 0) {
                                                a = e;
                                                break
                                            }
                                        let i = a.size / d;
                                        o.labels.push({
                                            y: M,
                                            text: "+ ".concat((A = a.size) >= 10 ? "$".concat(Math.round(A)) : A >= 1 ? "$".concat(A.toFixed(1)) : "$".concat(A.toFixed(2))),
                                            green: a.green,
                                            life: 6,
                                            maxLife: 6,
                                            intensity: .5 + .5 * i
                                        })
                                    }
                                    let R = M - w,
                                        k = 0;
                                    for (let e = 0; e < o.labels.length; e++) {
                                        let t = o.labels[e];
                                        if (t.life -= c, t.life <= 0) continue;
                                        let l = R > 0 ? (t.y - w) / R : 1;
                                        t.y -= b * (.7 + .3 * l) * c, t.y < w - 14 || (o.labels[k++] = t)
                                    }
                                    o.labels.length = k;
                                    let L = e.globalAlpha;
                                    e.save(), e.font = '600 13px "SF Mono", Menlo, monospace', e.textAlign = "left", e.textBaseline = "middle", e.globalAlpha = L;
                                    let C = "rgb(".concat(y[0], ",").concat(y[1], ",").concat(y[2], ")");
                                    for (let t = 0; t < o.labels.length; t++) {
                                        let l = o.labels[t],
                                            r = Math.min((1 - l.life / l.maxLife) * 10, 1),
                                            n = (l.y - w) / s,
                                            a = n < .45 ? n / .45 : 1,
                                            i = l.intensity * r * a,
                                            u = function(e, t, l) {
                                                let r = Math.round(e[0] + (t[0] - e[0]) * l),
                                                    n = Math.round(e[1] + (t[1] - e[1]) * l),
                                                    o = Math.round(e[2] + (t[2] - e[2]) * l);
                                                return "rgb(".concat(r, ",").concat(n, ",").concat(o, ")")
                                            }(l.green ? S : T, y, 1 - i);
                                        e.strokeStyle = C, e.lineWidth = 4, e.lineJoin = "round", e.strokeText(l.text, x, l.y), e.fillStyle = u, e.fillText(l.text, x, l.y)
                                    }
                                    e.restore()
                                }(e, t, l, r.orderbookData, r.dt, r.orderbookState, r.swingMagnitude), e.restore());
                                let d = r.scrubAmount > .05 ? r.hoverX : null,
                                    h = x(e, t, l, r.visible, r.smoothValue, r.now, r.showFill, d, r.scrubAmount, i, r.now_ms); {
                                    let n = i < 1 ? c(.15, .7) : 1;
                                    n > .01 && (e.save(), n < 1 && (e.globalAlpha = n), y(e, t, l, r.windowSecs, r.targetWindowSecs, r.formatTime, r.timeAxisState, r.dt), e.restore())
                                }
                                if (h && h.length > 0) {
                                    let o = h[h.length - 1],
                                        a = r.scrubAmount;
                                    if (null !== r.hoverX && a > 0) {
                                        let e = o[0] - r.hoverX,
                                            l = Math.min(80, .3 * t.chartW);
                                        a = e < 5 ? 0 : e >= l ? r.scrubAmount : (e - 5) / (l - 5) * r.scrubAmount
                                    }
                                    let d = i < .3 ? 0 : (i - .3) / .7,
                                        f = r.showPulse && i > .6 && u < .5;
                                    if (d > .01 && (e.save(), d < 1 && (e.globalAlpha = d), M(e, o[0], o[1], l, f, a, r.now_ms), e.restore()), r.showMomentum) {
                                        let t = (i < 1 ? c(.6, 1) : 1) * (1 - u);
                                        t > .01 && (e.save(), t < 1 && (e.globalAlpha = t), function(e, t, l, r, n, o, a) {
                                            let i = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : performance.now(),
                                                u = e.globalAlpha,
                                                c = "up" === r ? 1 : 0,
                                                d = "down" === r ? 1 : 0,
                                                h = o.down < .02,
                                                f = o.up < .02;
                                            o.up = s(o.up, h ? c : 0, c > o.up ? .08 : .04, a), o.down = s(o.down, f ? d : 0, d > o.down ? .08 : .04, a), o.up < .01 && (o.up = 0), o.down < .01 && (o.down = 0), o.up > .99 && (o.up = 1), o.down > .99 && (o.down = 1);
                                            let g = i % 1400 / 1400,
                                                p = (r, o) => {
                                                    if (o < .01) return;
                                                    let a = t + 19;
                                                    e.save(), e.strokeStyle = n.gridLabel, e.lineWidth = 2.5, e.lineCap = "round", e.lineJoin = "round";
                                                    for (let t = 0; t < 2; t++) {
                                                        let n = g - .2 * t,
                                                            i = .3 + .7 * (n >= 0 && n < .35 ? Math.sin(n / .35 * Math.PI) : 0);
                                                        e.globalAlpha = u * o * i;
                                                        let s = -1 === r ? -3 : 3,
                                                            c = l + r * (8 * t - 4) + s;
                                                        e.beginPath(), e.moveTo(a - 5, c - 3.5 * r), e.lineTo(a, c), e.lineTo(a + 5, c - 3.5 * r), e.stroke()
                                                    }
                                                    e.restore()
                                                };
                                            p(-1, o.up), p(1, o.down), e.globalAlpha = u
                                        }(e, o[0], o[1], r.momentum, l, r.arrowState, r.dt, r.now_ms), e.restore())
                                    }
                                    if (r.particleState && i > .9) {
                                        let t = function(e, t, l, r, n, o, a, i) {
                                            var u, s;
                                            if (e.cooldown = Math.max(0, e.cooldown - a), "flat" === t || e.cooldown > 0) return 0;
                                            if (n < .08) return e.burstCount = 0, 0;
                                            if ("down" === t && (null == i ? void 0 : i.downMomentum) !== !0 || e.burstCount >= 3) return 0;
                                            e.cooldown = 400;
                                            let c = null !== (u = null == i ? void 0 : i.scale) && void 0 !== u ? u : 1,
                                                d = "up" === t,
                                                h = Math.min(5 * n, 1),
                                                f = h > .6 ? 1 : null !== (s = [1, .6, .35][e.burstCount]) && void 0 !== s ? s : .35;
                                            e.burstCount++;
                                            let g = Math.round((12 + 20 * h) * c * f),
                                                p = 1 + .8 * h;
                                            for (let t = 0; t < g && e.particles.length < 80; t++) {
                                                let t = (d ? -Math.PI / 2 : Math.PI / 2) + 1.2 * Math.PI * (Math.random() - .5),
                                                    n = (60 + 100 * Math.random()) * p;
                                                e.particles.push({
                                                    x: l + (Math.random() - .5) * 24,
                                                    y: r + (Math.random() - .5) * 8,
                                                    vx: Math.cos(t) * n,
                                                    vy: Math.sin(t) * n,
                                                    life: 1,
                                                    size: (1 + 1.2 * Math.random()) * c * f,
                                                    color: o
                                                })
                                            }
                                            return f
                                        }(r.particleState, r.momentum, o[0], o[1], r.swingMagnitude, l.line, r.dt, r.particleOptions);
                                        t > 0 && n && (n.amplitude = (3 + 4 * r.swingMagnitude) * t),
                                            function(e, t, l) {
                                                if (0 === t.particles.length) return;
                                                let r = l / 1e3;
                                                e.save();
                                                let n = 0;
                                                for (let l = 0; l < t.particles.length; l++) {
                                                    let o = t.particles[l];
                                                    o.life -= r / 1, o.life <= 0 || (o.x += o.vx * r, o.y += o.vy * r, o.vx *= .95, o.vy *= .95, e.globalAlpha = .55 * o.life, e.fillStyle = o.color, e.beginPath(), e.arc(o.x, o.y, o.size * (.5 + .5 * o.life), 0, 2 * Math.PI), e.fill(), t.particles[n++] = o)
                                                }
                                                t.particles.length = n, e.restore()
                                            }(e, r.particleState, r.dt)
                                    }
                                }
                                e.save(), e.globalCompositeOperation = "destination-out";
                                let g = e.createLinearGradient(t.pad.left, 0, t.pad.left + 40, 0);
                                if (g.addColorStop(0, "rgba(0, 0, 0, 1)"), g.addColorStop(1, "rgba(0, 0, 0, 0)"), e.fillStyle = g, e.fillRect(0, 0, t.pad.left + 40, t.h), e.restore(), null !== r.hoverX && null !== r.hoverValue && null !== r.hoverTime && h && h.length > 0) {
                                    let n = h[h.length - 1],
                                        o = n[0] - r.hoverX,
                                        a = Math.min(80, .3 * t.chartW),
                                        i = o < 5 ? 0 : o >= a ? r.scrubAmount : (o - 5) / (a - 5) * r.scrubAmount;
                                    i > .01 && function(e, t, l, r, n, o, a, i, u, s, c, d) {
                                        if (u < .01) return;
                                        let {
                                            h,
                                            pad: f,
                                            toY: g
                                        } = t, p = g(n);
                                        e.save(), e.globalAlpha = .5 * u, e.strokeStyle = l.crosshairLine, e.lineWidth = 1, e.beginPath(), e.moveTo(r, f.top), e.lineTo(r, h - f.bottom), e.stroke(), e.restore();
                                        let m = 4 * Math.min(3 * u, 1);
                                        if (m > .5 && (e.globalAlpha = 1, e.beginPath(), e.arc(r, p, m, 0, 2 * Math.PI), e.fillStyle = l.line, e.fill()), u < .1 || t.w < 300) return;
                                        let v = a(n),
                                            b = i(o),
                                            x = "  \xb7  ";
                                        e.save(), e.globalAlpha = u, e.font = '400 13px "SF Mono", Menlo, monospace';
                                        let M = e.measureText(v).width,
                                            w = M + e.measureText(x).width + e.measureText(b).width,
                                            y = r - w / 2,
                                            S = f.left + 4,
                                            T = (null != c ? c + 7 : t.w - f.right) - w;
                                        y < S && (y = S), y > T && (y = T);
                                        let A = f.top + (null != s ? s : 14) + 10;
                                        e.textAlign = "left", d && (e.strokeStyle = l.tooltipBg, e.lineWidth = 3, e.lineJoin = "round", e.strokeText(v, y, A), e.strokeText(x + b, y + M, A)), e.fillStyle = l.tooltipText, e.fillText(v, y, A), e.fillStyle = l.gridLabel, e.fillText(x + b, y + M, A), e.restore()
                                    }(e, t, l, r.hoverX, r.hoverValue, r.hoverTime, r.formatValue, r.formatTime, i, r.tooltipY, n[0], r.tooltipOutline)
                                }
                                n && (0 !== o || 0 !== a) && e.restore()
                            }(tL, Q, ty.palette, {
                                visible: W,
                                smoothValue: l,
                                now: i,
                                momentum: et,
                                arrowState: G.current,
                                showGrid: ty.showGrid,
                                showMomentum: ty.showMomentum,
                                showPulse: ty.showPulse,
                                showFill: ty.showFill,
                                referenceLine: ty.referenceLine,
                                hoverX: ei,
                                hoverValue: eu,
                                hoverTime: ed,
                                scrubAmount: en.current,
                                windowSecs: p,
                                formatValue: ty.formatValue,
                                formatTime: ty.formatTime,
                                gridState: _.current,
                                timeAxisState: H.current,
                                dt: tA,
                                targetWindowSecs: ty.windowSecs,
                                tooltipY: ty.tooltipY,
                                tooltipOutline: ty.tooltipOutline,
                                orderbookData: ty.orderbookData,
                                orderbookState: ty.orderbookData ? q.current : void 0,
                                particleState: ty.degenOptions ? J.current : void 0,
                                particleOptions: ty.degenOptions,
                                swingMagnitude: ep,
                                shakeState: ty.degenOptions ? $.current : void 0,
                                chartReveal: t_,
                                pauseProgress: tO,
                                now_ms: tT
                            });
                            let em = 1 - t_;
                            if (em > .01 && 0 === tG && !ty.loading) {
                                let e = (1 - tY) * em;
                                e > .01 && P(tL, tM, tw, tE, ty.palette, e, tT, !0, ty.emptyText)
                            }
                            let ev = el.current;
                            if (ev && (U.current = D(ev, ty, l, Q, et, U.current, N.current, B, tC, tL, tX, t_), tO > .01 && "none" !== ev.container.style.display)) {
                                let e = ev.container.style.opacity ? parseFloat(ev.container.style.opacity) : 1;
                                ev.container.style.opacity = String(e * (1 - tO))
                            }
                            let eb = null === (tp = ty.valueDisplayRef) || void 0 === tp ? void 0 : tp.current;
                            if (eb) {
                                let e = ty.valueMomentumColor ? Math.abs(l) : l;
                                if (eb.textContent = ty.formatValue(e), ty.valueMomentumColor) {
                                    let e = "up" === et ? "#22c55e" : "down" === et ? "#ef4444" : "";
                                    e ? eb.style.color = e : eb.style.removeProperty("color")
                                }
                            }
                        }
                        ee.current = requestAnimationFrame(eX)
                    }, [e]);
                    (0, r.useEffect)(() => (ee.current = requestAnimationFrame(eX), () => cancelAnimationFrame(ee.current)), [eX])
                }(eP, eF, {
                    data: v,
                    value: b,
                    palette: eH,
                    windowSecs: e1,
                    lerpSpeed: ef,
                    showGrid: _,
                    showBadge: !eJ && H,
                    showMomentum: !eJ && !1 !== q,
                    momentumOverride: "string" == typeof q ? q : void 0,
                    showFill: !eJ && J,
                    referenceLine: ec,
                    formatValue: ed,
                    formatTime: eh,
                    padding: eZ,
                    onHover: ep,
                    showPulse: ev,
                    scrub: $,
                    exaggerate: K,
                    degenOptions: eJ ? void 0 : eK ? "object" == typeof Q ? Q : {} : void 0,
                    badgeTail: ee,
                    badgeVariant: et,
                    tooltipY: ei,
                    tooltipOutline: eu,
                    valueMomentumColor: er,
                    valueDisplayRef: el ? eB : void 0,
                    orderbookData: es,
                    loading: N,
                    paused: U,
                    emptyText: Z,
                    mode: eb,
                    candles: ex,
                    candleWidth: eM,
                    liveCandle: ew,
                    lineMode: ey,
                    lineData: eS,
                    lineValue: eT,
                    multiSeries: eU,
                    isMultiSeries: eJ,
                    hiddenSeriesIds: eY
                });
                let e4 = eq ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.55)",
                    e6 = eq ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.22)";
                return (0, n.jsxs)(n.Fragment, {
                    children: [el && (0, n.jsx)("span", {
                        ref: eB,
                        style: {
                            display: "block",
                            fontSize: 20,
                            fontWeight: 500,
                            fontFamily: '"SF Mono", Menlo, monospace',
                            color: eq ? "rgba(255,255,255,0.85)" : "#111",
                            transition: "color 0.3s",
                            letterSpacing: "-0.01em",
                            marginBottom: 8,
                            paddingTop: 4,
                            paddingLeft: eZ.left
                        }
                    }), (en && en.length > 0 || eA || e$) && (0, n.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            marginBottom: 6,
                            marginLeft: eZ.left
                        },
                        children: [en && en.length > 0 && (0, n.jsxs)("div", {
                            ref: eI,
                            style: {
                                position: "relative",
                                display: "inline-flex",
                                gap: "text" === e3 ? 4 : 2,
                                background: "text" === e3 ? "transparent" : eq ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                                borderRadius: "rounded" === e3 ? 999 : 6,
                                padding: "text" === e3 ? 0 : "rounded" === e3 ? 3 : 2
                            },
                            children: ["text" !== e3 && eV && (0, n.jsx)("div", {
                                style: {
                                    position: "absolute",
                                    top: "rounded" === e3 ? 3 : 2,
                                    left: eV.left,
                                    width: eV.width,
                                    height: "rounded" === e3 ? "calc(100% - 6px)" : "calc(100% - 4px)",
                                    background: eq ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.035)",
                                    borderRadius: "rounded" === e3 ? 999 : 4,
                                    transition: "left 0.25s cubic-bezier(0.4, 0, 0.2, 1), width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                                    pointerEvents: "none"
                                }
                            }), en.map(e => {
                                let t = e.secs === eQ;
                                return (0, n.jsx)("button", {
                                    ref: t => {
                                        t ? eE.current.set(e.secs, t) : eE.current.delete(e.secs)
                                    },
                                    onClick: () => {
                                        e0(e.secs), null == eo || eo(e.secs)
                                    },
                                    style: {
                                        position: "relative",
                                        zIndex: 1,
                                        fontSize: 11,
                                        padding: "text" === e3 ? "2px 6px" : "3px 10px",
                                        borderRadius: "rounded" === e3 ? 999 : 4,
                                        border: "none",
                                        cursor: "pointer",
                                        fontFamily: "system-ui, -apple-system, sans-serif",
                                        fontWeight: t ? 600 : 400,
                                        background: "transparent",
                                        color: t ? e4 : e6,
                                        transition: "color 0.2s, background 0.15s",
                                        lineHeight: "16px"
                                    },
                                    children: e.label
                                }, e.secs)
                            })]
                        }), eA && (0, n.jsxs)("div", {
                            ref: eO,
                            style: {
                                position: "relative",
                                display: "inline-flex",
                                gap: "text" === e3 ? 4 : 2,
                                background: "text" === e3 ? "transparent" : eq ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                                borderRadius: "rounded" === e3 ? 999 : 6,
                                padding: "text" === e3 ? 0 : "rounded" === e3 ? 3 : 2
                            },
                            children: ["text" !== e3 && ej && (0, n.jsx)("div", {
                                style: {
                                    position: "absolute",
                                    top: "rounded" === e3 ? 3 : 2,
                                    left: ej.left,
                                    width: ej.width,
                                    height: "rounded" === e3 ? "calc(100% - 6px)" : "calc(100% - 4px)",
                                    background: eq ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.035)",
                                    borderRadius: "rounded" === e3 ? 999 : 4,
                                    transition: "left 0.25s cubic-bezier(0.4, 0, 0.2, 1), width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                                    pointerEvents: "none"
                                }
                            }), (0, n.jsx)("button", {
                                ref: e => {
                                    e ? eX.current.set("line", e) : eX.current.delete("line")
                                },
                                onClick: () => eA("line"),
                                style: {
                                    position: "relative",
                                    zIndex: 1,
                                    padding: "5px 7px",
                                    borderRadius: "rounded" === e3 ? 999 : 4,
                                    border: "none",
                                    cursor: "pointer",
                                    background: "transparent",
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: (0, n.jsx)("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 12 12",
                                    fill: "none",
                                    children: (0, n.jsx)("path", {
                                        d: "M1 8.5C2.5 8.5 3 4 5.5 4S7.5 7 8.5 7C9.5 7 10 3.5 11 3.5",
                                        stroke: "line" === e2 ? e4 : e6,
                                        strokeWidth: "line" === e2 ? 1.5 : 1.2,
                                        strokeLinecap: "round",
                                        fill: "none"
                                    })
                                })
                            }), (0, n.jsx)("button", {
                                ref: e => {
                                    e ? eX.current.set("candle", e) : eX.current.delete("candle")
                                },
                                onClick: () => eA("candle"),
                                style: {
                                    position: "relative",
                                    zIndex: 1,
                                    padding: "5px 7px",
                                    borderRadius: "rounded" === e3 ? 999 : 4,
                                    border: "none",
                                    cursor: "pointer",
                                    background: "transparent",
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: (0, n.jsxs)("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 12 12",
                                    fill: "none",
                                    children: [(0, n.jsx)("line", {
                                        x1: "3.5",
                                        y1: "1",
                                        x2: "3.5",
                                        y2: "11",
                                        stroke: "candle" === e2 ? e4 : e6,
                                        strokeWidth: "1"
                                    }), (0, n.jsx)("rect", {
                                        x: "2",
                                        y: "3",
                                        width: "3",
                                        height: "5",
                                        rx: "0.5",
                                        fill: "candle" === e2 ? e4 : e6
                                    }), (0, n.jsx)("line", {
                                        x1: "8.5",
                                        y1: "2",
                                        x2: "8.5",
                                        y2: "10",
                                        stroke: "candle" === e2 ? e4 : e6,
                                        strokeWidth: "1"
                                    }), (0, n.jsx)("rect", {
                                        x: "7",
                                        y: "4",
                                        width: "3",
                                        height: "4",
                                        rx: "0.5",
                                        fill: "candle" === e2 ? e4 : e6
                                    })]
                                })
                            })]
                        }), e$ && (0, n.jsx)("div", {
                            style: {
                                display: "inline-flex",
                                gap: "text" === e3 ? 4 : 2,
                                background: "text" === e3 ? "transparent" : eq ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                                borderRadius: "rounded" === e3 ? 999 : 6,
                                padding: "text" === e3 ? 0 : "rounded" === e3 ? 3 : 2,
                                opacity: eJ ? 1 : 0,
                                transition: "opacity 0.4s",
                                pointerEvents: eJ ? "auto" : "none"
                            },
                            children: (null !== (m = e_.current) && void 0 !== m ? m : []).map((e, t) => {
                                var l;
                                let r = eY.has(e.id),
                                    o = e.color || u[t % u.length];
                                return (0, n.jsxs)("button", {
                                    onClick: () => e5(e.id),
                                    style: {
                                        position: "relative",
                                        zIndex: 1,
                                        fontSize: 11,
                                        padding: ek ? "text" === e3 ? "2px 4px" : "5px 7px" : "text" === e3 ? "2px 6px" : "3px 8px",
                                        borderRadius: "rounded" === e3 ? 999 : 4,
                                        border: "none",
                                        cursor: "pointer",
                                        fontFamily: "system-ui, -apple-system, sans-serif",
                                        fontWeight: 500,
                                        background: r ? "transparent" : "text" === e3 ? "transparent" : eq ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.035)",
                                        color: r ? e6 : e4,
                                        opacity: r ? .4 : 1,
                                        transition: "opacity 0.2s, background 0.15s, color 0.2s",
                                        lineHeight: "16px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: ek ? 0 : 4
                                    },
                                    children: [(0, n.jsx)("span", {
                                        style: {
                                            width: ek ? 8 : 6,
                                            height: ek ? 8 : 6,
                                            borderRadius: "50%",
                                            background: o,
                                            flexShrink: 0,
                                            opacity: r ? .4 : 1,
                                            transition: "opacity 0.2s"
                                        }
                                    }), !ek && (null !== (l = e.label) && void 0 !== l ? l : e.id)]
                                }, e.id)
                            })
                        })]
                    }), (0, n.jsx)("div", {
                        ref: eF,
                        className: eC,
                        style: {
                            width: "100%",
                            height: "100%",
                            position: "relative",
                            ...eW
                        },
                        children: (0, n.jsx)("canvas", {
                            ref: eP,
                            style: {
                                display: "block",
                                cursor: $ ? em : "default"
                            }
                        })
                    })]
                })
            }
        }
    }
]);