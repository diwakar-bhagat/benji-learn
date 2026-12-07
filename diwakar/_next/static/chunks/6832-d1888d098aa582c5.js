"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6832], {
        66397: function(t, e, n) {
            n.d(e, {
                y: function() {
                    return F
                }
            });
            var i = n(80178);
            let r = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t;

            function o(t, e, n, o) {
                if (t === e && n === o) return i.Z;
                let s = e => (function(t, e, n, i, o) {
                    let s, a;
                    let l = 0;
                    do(s = r(a = e + (n - e) / 2, i, o) - t) > 0 ? n = a : e = a; while (Math.abs(s) > 1e-7 && ++l < 12);
                    return a
                })(e, 0, 1, t, n);
                return t => 0 === t || 1 === t ? t : r(s(t), e, o)
            }
            let s = o(.42, 0, 1, 1),
                a = o(0, 0, .58, 1),
                l = o(.42, 0, .58, 1);
            var u = n(68824),
                h = n(56718),
                c = n(86800),
                d = n(79632),
                f = n(51767);
            let p = o(.33, 1.53, .69, .99),
                m = (0, f.M)(p),
                v = (0, d.o)(m),
                g = {
                    linear: i.Z,
                    easeIn: s,
                    easeInOut: l,
                    easeOut: a,
                    circIn: c.Z7,
                    circInOut: c.X7,
                    circOut: c.Bn,
                    backIn: m,
                    backInOut: v,
                    backOut: p,
                    anticipate: t => (t *= 2) < 1 ? .5 * m(t) : .5 * (2 - Math.pow(2, -10 * (t - 1)))
                },
                y = t => {
                    if (Array.isArray(t)) {
                        (0, h.k)(4 === t.length, "Cubic bezier arrays must contain four numerical values.");
                        let [e, n, i, r] = t;
                        return o(e, n, i, r)
                    }
                    return "string" == typeof t ? ((0, h.k)(void 0 !== g[t], "Invalid easing type '".concat(t, "'")), g[t]) : t
                };
            var x = n(39364),
                P = n(97044);

            function w(t) {
                let {
                    duration: e = 300,
                    keyframes: n,
                    times: i,
                    ease: r = "easeInOut"
                } = t, o = (0, u.N)(r) ? r.map(y) : y(r), s = {
                    done: !1,
                    value: n[0]
                }, a = (i && i.length === n.length ? i : (0, P.Y)(n)).map(t => t * e), h = (0, x.s)(a, n, {
                    ease: Array.isArray(o) ? o : n.map(() => o || l).splice(0, n.length - 1)
                });
                return {
                    calculatedDuration: e,
                    next: t => (s.value = h(t), s.done = t >= e, s)
                }
            }
            var b = n(86615),
                A = n(81558);

            function T(t) {
                let e, n, {
                        keyframes: i,
                        velocity: r = 0,
                        power: o = .8,
                        timeConstant: s = 325,
                        bounceDamping: a = 10,
                        bounceStiffness: l = 500,
                        modifyTarget: u,
                        min: h,
                        max: c,
                        restDelta: d = .5,
                        restSpeed: f
                    } = t,
                    p = i[0],
                    m = {
                        done: !1,
                        value: p
                    },
                    v = t => void 0 !== h && t < h || void 0 !== c && t > c,
                    g = t => void 0 === h ? c : void 0 === c ? h : Math.abs(h - t) < Math.abs(c - t) ? h : c,
                    y = o * r,
                    x = p + y,
                    P = void 0 === u ? x : u(x);
                P !== x && (y = P - p);
                let w = t => -y * Math.exp(-t / s),
                    T = t => P + w(t),
                    S = t => {
                        let e = w(t),
                            n = T(t);
                        m.done = Math.abs(e) <= d, m.value = m.done ? P : n
                    },
                    V = t => {
                        v(m.value) && (e = t, n = (0, b.S)({
                            keyframes: [m.value, g(m.value)],
                            velocity: (0, A.P)(T, t, m.value),
                            damping: a,
                            stiffness: l,
                            restDelta: d,
                            restSpeed: f
                        }))
                    };
                return V(0), {
                    calculatedDuration: null,
                    next: t => {
                        let i = !1;
                        return (n || void 0 !== e || (i = !0, S(t), V(t)), void 0 !== e && t > e) ? n.next(t - e) : (i || S(t), m)
                    }
                }
            }
            var S = n(96400),
                V = n(31678);
            let E = t => {
                let e = e => {
                    let {
                        timestamp: n
                    } = e;
                    return t(n)
                };
                return {
                    start: () => V.Wi.update(e, !0),
                    stop: () => (0, V.Pn)(e),
                    now: () => V.frameData.isProcessing ? V.frameData.timestamp : S.X.now()
                }
            };
            var C = n(83381),
                M = n(8900),
                D = n(90747),
                R = n(55580),
                L = n(33216);
            let k = {
                    decay: T,
                    inertia: T,
                    tween: w,
                    keyframes: w,
                    spring: b.S
                },
                j = t => t / 100;

            function F(t) {
                let e, n, i, r, o, {
                        autoplay: s = !0,
                        delay: a = 0,
                        driver: l = E,
                        keyframes: u,
                        type: h = "keyframes",
                        repeat: c = 0,
                        repeatDelay: d = 0,
                        repeatType: f = "loop",
                        onPlay: p,
                        onStop: m,
                        onComplete: v,
                        onUpdate: g,
                        ...y
                    } = t,
                    x = 1,
                    P = !1,
                    b = () => {
                        n = new Promise(t => {
                            e = t
                        })
                    };
                b();
                let A = k[h] || w;
                A !== w && "number" != typeof u[0] && (r = (0, L.z)(j, (0, R.C)(u[0], u[1])), u = [0, 100]);
                let T = A({ ...y,
                    keyframes: u
                });
                "mirror" === f && (o = A({ ...y,
                    keyframes: [...u].reverse(),
                    velocity: -(y.velocity || 0)
                }));
                let S = "idle",
                    V = null,
                    F = null,
                    B = null;
                null === T.calculatedDuration && c && (T.calculatedDuration = (0, D.i)(T));
                let {
                    calculatedDuration: O
                } = T, W = 1 / 0, I = 1 / 0;
                null !== O && (I = (W = O + d) * (c + 1) - d);
                let U = 0,
                    N = t => {
                        if (null === F) return;
                        x > 0 && (F = Math.min(F, t)), x < 0 && (F = Math.min(t - I / x, F));
                        let e = (U = null !== V ? V : Math.round(t - F) * x) - a * (x >= 0 ? 1 : -1),
                            n = x >= 0 ? e < 0 : e > I;
                        U = Math.max(e, 0), "finished" === S && null === V && (U = I);
                        let i = U,
                            s = T;
                        if (c) {
                            let t = Math.min(U, I) / W,
                                e = Math.floor(t),
                                n = t % 1;
                            !n && t >= 1 && (n = 1), 1 === n && e--, (e = Math.min(e, c + 1)) % 2 && ("reverse" === f ? (n = 1 - n, d && (n -= d / W)) : "mirror" === f && (s = o)), i = (0, C.u)(0, 1, n) * W
                        }
                        let l = n ? {
                            done: !1,
                            value: u[0]
                        } : s.next(i);
                        r && (l.value = r(l.value));
                        let {
                            done: h
                        } = l;
                        n || null === O || (h = x >= 0 ? U >= I : U <= 0);
                        let p = null === V && ("finished" === S || "running" === S && h);
                        return g && g(l.value), p && X(), l
                    },
                    z = () => {
                        i && i.stop(), i = void 0
                    },
                    H = () => {
                        S = "idle", z(), e(), b(), F = B = null
                    },
                    X = () => {
                        S = "finished", v && v(), z(), e()
                    },
                    $ = () => {
                        if (P) return;
                        i || (i = l(N));
                        let t = i.now();
                        p && p(), null !== V ? F = t - V : F && "finished" !== S || (F = t), "finished" === S && b(), B = F, V = null, S = "running", i.start()
                    };
                s && $();
                let Z = {
                    then: (t, e) => n.then(t, e),
                    get time() {
                        return (0, M.X)(U)
                    },
                    set time(newTime) {
                        U = newTime = (0, M.w)(newTime), null === V && i && 0 !== x ? F = i.now() - newTime / x : V = newTime
                    },
                    get duration() {
                        let t = null === T.calculatedDuration ? (0, D.i)(T) : T.calculatedDuration;
                        return (0, M.X)(t)
                    },
                    get speed() {
                        return x
                    },
                    set speed(newSpeed) {
                        if (newSpeed === x || !i) return;
                        x = newSpeed, Z.time = (0, M.X)(U)
                    },
                    get state() {
                        return S
                    },
                    play: $,
                    pause: () => {
                        S = "paused", V = U
                    },
                    stop: () => {
                        P = !0, "idle" !== S && (S = "idle", m && m(), H())
                    },
                    cancel: () => {
                        null !== B && N(B), H()
                    },
                    complete: () => {
                        S = "finished"
                    },
                    sample: t => (F = 0, N(t))
                };
                return Z
            }
        },
        86615: function(t, e, n) {
            n.d(e, {
                S: function() {
                    return c
                }
            });
            var i = n(8900),
                r = n(81558),
                o = n(56718),
                s = n(83381);

            function a(t, e) {
                return t * Math.sqrt(1 - e * e)
            }
            let l = ["duration", "bounce"],
                u = ["stiffness", "damping", "mass"];

            function h(t, e) {
                return e.some(e => void 0 !== t[e])
            }

            function c(t) {
                let e, {
                        keyframes: n,
                        restDelta: c,
                        restSpeed: d,
                        ...f
                    } = t,
                    p = n[0],
                    m = n[n.length - 1],
                    v = {
                        done: !1,
                        value: p
                    },
                    {
                        stiffness: g,
                        damping: y,
                        mass: x,
                        duration: P,
                        velocity: w,
                        isResolvedFromDuration: b
                    } = function(t) {
                        let e = {
                            velocity: 0,
                            stiffness: 100,
                            damping: 10,
                            mass: 1,
                            isResolvedFromDuration: !1,
                            ...t
                        };
                        if (!h(t, u) && h(t, l)) {
                            let n = function(t) {
                                let e, n, {
                                    duration: r = 800,
                                    bounce: l = .25,
                                    velocity: u = 0,
                                    mass: h = 1
                                } = t;
                                (0, o.K)(r <= (0, i.w)(10), "Spring duration must be 10 seconds or less");
                                let c = 1 - l;
                                c = (0, s.u)(.05, 1, c), r = (0, s.u)(.01, 10, (0, i.X)(r)), c < 1 ? (e = t => {
                                    let e = t * c,
                                        n = e * r;
                                    return .001 - (e - u) / a(t, c) * Math.exp(-n)
                                }, n = t => {
                                    let n = t * c * r,
                                        i = Math.pow(c, 2) * Math.pow(t, 2) * r,
                                        o = a(Math.pow(t, 2), c);
                                    return (n * u + u - i) * Math.exp(-n) * (-e(t) + .001 > 0 ? -1 : 1) / o
                                }) : (e = t => -.001 + Math.exp(-t * r) * ((t - u) * r + 1), n = t => r * r * (u - t) * Math.exp(-t * r));
                                let d = function(t, e, n) {
                                    let i = n;
                                    for (let n = 1; n < 12; n++) i -= t(i) / e(i);
                                    return i
                                }(e, n, 5 / r);
                                if (r = (0, i.w)(r), isNaN(d)) return {
                                    stiffness: 100,
                                    damping: 10,
                                    duration: r
                                }; {
                                    let t = Math.pow(d, 2) * h;
                                    return {
                                        stiffness: t,
                                        damping: 2 * c * Math.sqrt(h * t),
                                        duration: r
                                    }
                                }
                            }(t);
                            (e = { ...e,
                                ...n,
                                mass: 1
                            }).isResolvedFromDuration = !0
                        }
                        return e
                    }({ ...f,
                        velocity: -(0, i.X)(f.velocity || 0)
                    }),
                    A = w || 0,
                    T = y / (2 * Math.sqrt(g * x)),
                    S = m - p,
                    V = (0, i.X)(Math.sqrt(g / x)),
                    E = 5 > Math.abs(S);
                if (d || (d = E ? .01 : 2), c || (c = E ? .005 : .5), T < 1) {
                    let t = a(V, T);
                    e = e => m - Math.exp(-T * V * e) * ((A + T * V * S) / t * Math.sin(t * e) + S * Math.cos(t * e))
                } else if (1 === T) e = t => m - Math.exp(-V * t) * (S + (A + V * S) * t);
                else {
                    let t = V * Math.sqrt(T * T - 1);
                    e = e => {
                        let n = Math.exp(-T * V * e),
                            i = Math.min(t * e, 300);
                        return m - n * ((A + T * V * S) * Math.sinh(i) + t * S * Math.cosh(i)) / t
                    }
                }
                return {
                    calculatedDuration: b && P || null,
                    next: t => {
                        let n = e(t);
                        if (b) v.done = t >= P;
                        else {
                            let i = A;
                            0 !== t && (i = T < 1 ? (0, r.P)(e, t, n) : 0);
                            let o = Math.abs(i) <= d,
                                s = Math.abs(m - n) <= c;
                            v.done = o && s
                        }
                        return v.value = v.done ? m : n, v
                    }
                }
            }
        },
        90747: function(t, e, n) {
            n.d(e, {
                E: function() {
                    return i
                },
                i: function() {
                    return r
                }
            });
            let i = 2e4;

            function r(t) {
                let e = 0,
                    n = t.next(e);
                for (; !n.done && e < i;) e += 50, n = t.next(e);
                return e >= i ? 1 / 0 : e
            }
        },
        81558: function(t, e, n) {
            n.d(e, {
                P: function() {
                    return r
                }
            });
            var i = n(62514);

            function r(t, e, n) {
                let r = Math.max(e - 5, 0);
                return (0, i.R)(n - t(r), e - r)
            }
        },
        69779: function(t, e, n) {
            n.d(e, {
                v: function() {
                    return C
                }
            });
            var i = n(56718),
                r = n(8900);
            let o = {
                    current: !1
                },
                s = t => Array.isArray(t) && "number" == typeof t[0],
                a = t => {
                    let [e, n, i, r] = t;
                    return "cubic-bezier(".concat(e, ", ").concat(n, ", ").concat(i, ", ").concat(r, ")")
                },
                l = {
                    linear: "linear",
                    ease: "ease",
                    easeIn: "ease-in",
                    easeOut: "ease-out",
                    easeInOut: "ease-in-out",
                    circIn: a([0, .65, .55, 1]),
                    circOut: a([.55, 0, 1, .45]),
                    backIn: a([.31, .01, .66, -.59]),
                    backOut: a([.33, 1.53, .69, .99])
                };
            var u = n(66397),
                h = n(5377),
                c = n(80178),
                d = n(31678);
            let f = (0, h.X)(() => Object.hasOwnProperty.call(Element.prototype, "animate")),
                p = new Set(["opacity", "clipPath", "filter", "transform"]),
                m = (t, e) => "spring" === e.type || "backgroundColor" === t || ! function t(e) {
                    return !!(!e || "string" == typeof e && l[e] || s(e) || Array.isArray(e) && e.every(t))
                }(e.ease);
            var v = n(94725);
            let g = {
                    type: "spring",
                    stiffness: 500,
                    damping: 25,
                    restSpeed: 10
                },
                y = t => ({
                    type: "spring",
                    stiffness: 550,
                    damping: 0 === t ? 2 * Math.sqrt(550) : 30,
                    restSpeed: 10
                }),
                x = {
                    type: "keyframes",
                    duration: .8
                },
                P = {
                    type: "keyframes",
                    ease: [.25, .1, .35, 1],
                    duration: .3
                },
                w = (t, e) => {
                    let {
                        keyframes: n
                    } = e;
                    return n.length > 2 ? x : v.G.has(t) ? t.startsWith("scale") ? y(n[1]) : g : P
                };
            var b = n(75007);
            let A = (t, e) => "zIndex" !== t && !!("number" == typeof e || Array.isArray(e) || "string" == typeof e && (b.P.test(e) || "0" === e) && !e.startsWith("url("));
            var T = n(13517),
                S = n(38994),
                V = n(19966),
                E = n(40693);
            let C = function(t, e, n) {
                let h = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                return v => {
                    let g = (0, V.e)(h, t) || {},
                        y = g.delay || h.delay || 0,
                        {
                            elapsed: x = 0
                        } = h;
                    x -= (0, r.w)(y);
                    let P = function(t, e, n, i) {
                            let r, o;
                            let s = A(e, n);
                            r = Array.isArray(n) ? [...n] : [null, n];
                            let a = void 0 !== i.from ? i.from : t.get(),
                                l = [];
                            for (let t = 0; t < r.length; t++) {
                                var u;
                                null === r[t] && (r[t] = 0 === t ? a : r[t - 1]), ("number" == typeof(u = r[t]) ? 0 === u : null !== u ? "none" === u || "0" === u || (0, S.W)(u) : void 0) && l.push(t), "string" == typeof r[t] && "none" !== r[t] && "0" !== r[t] && (o = r[t])
                            }
                            if (s && l.length && o)
                                for (let t = 0; t < l.length; t++) r[l[t]] = (0, T.T)(e, o);
                            return r
                        }(e, t, n, g),
                        b = P[0],
                        C = P[P.length - 1],
                        M = A(t, b),
                        D = A(t, C);
                    (0, i.K)(M === D, "You are trying to animate ".concat(t, ' from "').concat(b, '" to "').concat(C, '". ').concat(b, " is not an animatable value - to enable this animation set ").concat(b, " to a value animatable to ").concat(C, " via the `style` property."));
                    let R = {
                        keyframes: P,
                        velocity: e.getVelocity(),
                        ease: "easeOut",
                        ...g,
                        delay: -x,
                        onUpdate: t => {
                            e.set(t), g.onUpdate && g.onUpdate(t)
                        },
                        onComplete: () => {
                            v(), g.onComplete && g.onComplete()
                        }
                    };
                    if ((0, V.r)(g) || (R = { ...R,
                            ...w(t, R)
                        }), R.duration && (R.duration = (0, r.w)(R.duration)), R.repeatDelay && (R.repeatDelay = (0, r.w)(R.repeatDelay)), !M || !D || o.current || !1 === g.type || E.c.skipAnimations) return function(t) {
                        let {
                            keyframes: e,
                            delay: n,
                            onUpdate: i,
                            onComplete: r
                        } = t, o = () => (i && i(e[e.length - 1]), r && r(), {
                            time: 0,
                            speed: 1,
                            duration: 0,
                            play: c.Z,
                            pause: c.Z,
                            stop: c.Z,
                            then: t => (t(), Promise.resolve()),
                            cancel: c.Z,
                            complete: c.Z
                        });
                        return n ? (0, u.y)({
                            keyframes: [0, 1],
                            duration: 0,
                            delay: n,
                            onComplete: o
                        }) : o()
                    }(o.current ? { ...R,
                        delay: 0
                    } : R);
                    if (!h.isHandoff && e.owner && e.owner.current instanceof HTMLElement && !e.owner.getProps().onUpdate) {
                        let n = function(t, e, n) {
                            let i, o, {
                                onUpdate: h,
                                onComplete: v,
                                ...g
                            } = n;
                            if (!(f() && p.has(e) && !g.repeatDelay && "mirror" !== g.repeatType && 0 !== g.damping && "inertia" !== g.type)) return !1;
                            let y = !1,
                                x = !1,
                                P = () => {
                                    o = new Promise(t => {
                                        i = t
                                    })
                                };
                            P();
                            let {
                                keyframes: w,
                                duration: b = 300,
                                ease: A,
                                times: T
                            } = g;
                            if (m(e, g)) {
                                let t = (0, u.y)({ ...g,
                                        repeat: 0,
                                        delay: 0
                                    }),
                                    e = {
                                        done: !1,
                                        value: w[0]
                                    },
                                    n = [],
                                    i = 0;
                                for (; !e.done && i < 2e4;) e = t.sample(i), n.push(e.value), i += 10;
                                T = void 0, w = n, b = i - 10, A = "linear"
                            }
                            let S = function(t, e, n) {
                                    let {
                                        delay: i = 0,
                                        duration: r,
                                        repeat: o = 0,
                                        repeatType: u = "loop",
                                        ease: h,
                                        times: c
                                    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, d = {
                                        [e]: n
                                    };
                                    c && (d.offset = c);
                                    let f = function t(e) {
                                        if (e) return s(e) ? a(e) : Array.isArray(e) ? e.map(t) : l[e]
                                    }(h);
                                    return Array.isArray(f) && (d.easing = f), t.animate(d, {
                                        delay: i,
                                        duration: r,
                                        easing: Array.isArray(f) ? "linear" : f,
                                        fill: "both",
                                        iterations: o + 1,
                                        direction: "reverse" === u ? "alternate" : "normal"
                                    })
                                }(t.owner.current, e, w, { ...g,
                                    duration: b,
                                    ease: A,
                                    times: T
                                }),
                                V = () => {
                                    x = !1, S.cancel()
                                },
                                E = () => {
                                    x = !0, d.Wi.update(V), i(), P()
                                };
                            return S.onfinish = () => {
                                x || (t.set(function(t, e) {
                                    let {
                                        repeat: n,
                                        repeatType: i = "loop"
                                    } = e, r = n && "loop" !== i && n % 2 == 1 ? 0 : t.length - 1;
                                    return t[r]
                                }(w, g)), v && v(), E())
                            }, {
                                then: (t, e) => o.then(t, e),
                                attachTimeline: t => (S.timeline = t, S.onfinish = null, c.Z),
                                get time() {
                                    return (0, r.X)(S.currentTime || 0)
                                },
                                set time(newTime) {
                                    S.currentTime = (0, r.w)(newTime)
                                },
                                get speed() {
                                    return S.playbackRate
                                },
                                set speed(newSpeed) {
                                    S.playbackRate = newSpeed
                                },
                                get duration() {
                                    return (0, r.X)(b)
                                },
                                play: () => {
                                    y || (S.play(), (0, d.Pn)(V))
                                },
                                pause: () => S.pause(),
                                stop: () => {
                                    if (y = !0, "idle" === S.playState) return;
                                    let {
                                        currentTime: e
                                    } = S;
                                    if (e) {
                                        let n = (0, u.y)({ ...g,
                                            autoplay: !1
                                        });
                                        t.setWithVelocity(n.sample(e - 10).value, n.sample(e).value, 10)
                                    }
                                    E()
                                },
                                complete: () => {
                                    x || S.finish()
                                },
                                cancel: E
                            }
                        }(e, t, R);
                        if (n) return n
                    }
                    return (0, u.y)(R)
                }
            }
        },
        98744: function(t, e, n) {
            n.d(e, {
                D: function() {
                    return s
                }
            });
            var i = n(69779),
                r = n(50172),
                o = n(63229);

            function s(t, e, n) {
                let s = (0, o.i)(t) ? t : (0, r.BX)(t);
                return s.start((0, i.v)("", s, e, n)), s.animation
            }
        },
        21222: function(t, e, n) {
            n.d(e, {
                w: function() {
                    return h
                }
            });
            var i = n(94725),
                r = n(33744),
                o = n(69779),
                s = n(25703),
                a = n(12489),
                l = n(19966),
                u = n(31678);

            function h(t, e) {
                let {
                    delay: n = 0,
                    transitionOverride: h,
                    type: c
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, {
                    transition: d = t.getDefaultTransition(),
                    transitionEnd: f,
                    ...p
                } = t.makeTargetAnimatable(e), m = t.getValue("willChange");
                h && (d = h);
                let v = [],
                    g = c && t.animationState && t.animationState.getState()[c];
                for (let e in p) {
                    let a = t.getValue(e),
                        h = p[e];
                    if (!a || void 0 === h || g && function(t, e) {
                            let {
                                protectedKeys: n,
                                needsAnimating: i
                            } = t, r = n.hasOwnProperty(e) && !0 !== i[e];
                            return i[e] = !1, r
                        }(g, e)) continue;
                    let c = {
                        delay: n,
                        elapsed: 0,
                        ...(0, l.e)(d || {}, e)
                    };
                    if (window.HandoffAppearAnimations) {
                        let n = t.getProps()[r.M];
                        if (n) {
                            let t = window.HandoffAppearAnimations(n, e, a, u.Wi);
                            null !== t && (c.elapsed = t, c.isHandoff = !0)
                        }
                    }
                    let f = !c.isHandoff && ! function(t, e) {
                        let n = t.get();
                        if (!Array.isArray(e)) return n !== e;
                        for (let t = 0; t < e.length; t++)
                            if (e[t] !== n) return !0
                    }(a, h);
                    if ("spring" === c.type && (a.getVelocity() || c.velocity) && (f = !1), a.animation && (f = !1), f) continue;
                    a.start((0, o.v)(e, a, h, t.shouldReduceMotion && i.G.has(e) ? {
                        type: !1
                    } : c));
                    let y = a.animation;
                    (0, s.L)(m) && (m.add(e), y.then(() => m.remove(e))), v.push(y)
                }
                return f && Promise.all(v).then(() => {
                    f && (0, a.CD)(t, f)
                }), v
            }
        },
        35465: function(t, e, n) {
            n.d(e, {
                d: function() {
                    return a
                }
            });
            var i = n(19574),
                r = n(21222);

            function o(t, e) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    a = (0, i.x)(t, e, n.custom),
                    {
                        transition: l = t.getDefaultTransition() || {}
                    } = a || {};
                n.transitionOverride && (l = n.transitionOverride);
                let u = a ? () => Promise.all((0, r.w)(t, a, n)) : () => Promise.resolve(),
                    h = t.variantChildren && t.variantChildren.size ? function() {
                        let i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                            {
                                delayChildren: r = 0,
                                staggerChildren: a,
                                staggerDirection: u
                            } = l;
                        return function(t, e) {
                            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                                i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                                r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
                                a = arguments.length > 5 ? arguments[5] : void 0,
                                l = [],
                                u = (t.variantChildren.size - 1) * i,
                                h = 1 === r ? function() {
                                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                                    return t * i
                                } : function() {
                                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                                    return u - t * i
                                };
                            return Array.from(t.variantChildren).sort(s).forEach((t, i) => {
                                t.notify("AnimationStart", e), l.push(o(t, e, { ...a,
                                    delay: n + h(i)
                                }).then(() => t.notify("AnimationComplete", e)))
                            }), Promise.all(l)
                        }(t, e, r + i, a, u, n)
                    } : () => Promise.resolve(),
                    {
                        when: c
                    } = l;
                if (!c) return Promise.all([u(), h(n.delay)]); {
                    let [t, e] = "beforeChildren" === c ? [u, h] : [h, u];
                    return t().then(() => e())
                }
            }

            function s(t, e) {
                return t.sortNodePosition(e)
            }

            function a(t, e) {
                let n, s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                if (t.notify("AnimationStart", e), Array.isArray(e)) n = Promise.all(e.map(e => o(t, e, s)));
                else if ("string" == typeof e) n = o(t, e, s);
                else {
                    let o = "function" == typeof e ? (0, i.x)(t, e, s.custom) : e;
                    n = Promise.all((0, r.w)(t, o, s))
                }
                return n.then(() => t.notify("AnimationComplete", e))
            }
        },
        33744: function(t, e, n) {
            n.d(e, {
                M: function() {
                    return i
                }
            });
            let i = "data-" + (0, n(37558).D)("framerAppearId")
        },
        49961: function(t, e, n) {
            n.d(e, {
                H: function() {
                    return i
                }
            });

            function i(t) {
                return null !== t && "object" == typeof t && "function" == typeof t.start
            }
        },
        86332: function(t, e, n) {
            n.d(e, {
                C: function() {
                    return i
                }
            });
            let i = t => Array.isArray(t)
        },
        19966: function(t, e, n) {
            function i(t) {
                let {
                    when: e,
                    delay: n,
                    delayChildren: i,
                    staggerChildren: r,
                    staggerDirection: o,
                    repeat: s,
                    repeatType: a,
                    repeatDelay: l,
                    from: u,
                    elapsed: h,
                    ...c
                } = t;
                return !!Object.keys(c).length
            }

            function r(t, e) {
                return t[e] || t.default || t
            }
            n.d(e, {
                e: function() {
                    return r
                },
                r: function() {
                    return i
                }
            })
        },
        77918: function(t, e, n) {
            n.d(e, {
                M: function() {
                    return v
                }
            });
            var i = n(81770),
                r = n(94822);

            function o() {
                let t = (0, i.useRef)(!1);
                return (0, r.L)(() => (t.current = !0, () => {
                    t.current = !1
                }), []), t
            }
            var s = n(31678),
                a = n(47424),
                l = n(60058);
            class u extends i.Component {
                getSnapshotBeforeUpdate(t) {
                    let e = this.props.childRef.current;
                    if (e && t.isPresent && !this.props.isPresent) {
                        let t = this.props.sizeRef.current;
                        t.height = e.offsetHeight || 0, t.width = e.offsetWidth || 0, t.top = e.offsetTop, t.left = e.offsetLeft
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function h(t) {
                let {
                    children: e,
                    isPresent: n
                } = t, r = (0, i.useId)(), o = (0, i.useRef)(null), s = (0, i.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0
                });
                return (0, i.useInsertionEffect)(() => {
                    let {
                        width: t,
                        height: e,
                        top: i,
                        left: a
                    } = s.current;
                    if (n || !o.current || !t || !e) return;
                    o.current.dataset.motionPopId = r;
                    let l = document.createElement("style");
                    return document.head.appendChild(l), l.sheet && l.sheet.insertRule('\n          [data-motion-pop-id="'.concat(r, '"] {\n            position: absolute !important;\n            width: ').concat(t, "px !important;\n            height: ").concat(e, "px !important;\n            top: ").concat(i, "px !important;\n            left: ").concat(a, "px !important;\n          }\n        ")), () => {
                        document.head.removeChild(l)
                    }
                }, [n]), i.createElement(u, {
                    isPresent: n,
                    childRef: o,
                    sizeRef: s
                }, i.cloneElement(e, {
                    ref: o
                }))
            }
            let c = t => {
                let {
                    children: e,
                    initial: n,
                    isPresent: r,
                    onExitComplete: o,
                    custom: s,
                    presenceAffectsLayout: u,
                    mode: c
                } = t, f = (0, l.h)(d), p = (0, i.useId)(), m = (0, i.useMemo)(() => ({
                    id: p,
                    initial: n,
                    isPresent: r,
                    custom: s,
                    onExitComplete: t => {
                        for (let e of (f.set(t, !0), f.values()))
                            if (!e) return;
                        o && o()
                    },
                    register: t => (f.set(t, !1), () => f.delete(t))
                }), u ? void 0 : [r]);
                return (0, i.useMemo)(() => {
                    f.forEach((t, e) => f.set(e, !1))
                }, [r]), i.useEffect(() => {
                    r || f.size || !o || o()
                }, [r]), "popLayout" === c && (e = i.createElement(h, {
                    isPresent: r
                }, e)), i.createElement(a.O.Provider, {
                    value: m
                }, e)
            };

            function d() {
                return new Map
            }
            var f = n(4267),
                p = n(56718);
            let m = t => t.key || "",
                v = t => {
                    var e;
                    let {
                        children: n,
                        custom: a,
                        initial: l = !0,
                        onExitComplete: u,
                        exitBeforeEnter: h,
                        presenceAffectsLayout: d = !0,
                        mode: v = "sync"
                    } = t;
                    (0, p.k)(!h, "Replace exitBeforeEnter with mode='wait'");
                    let g = (0, i.useContext)(f.p).forceRender || function() {
                            let t = o(),
                                [e, n] = (0, i.useState)(0),
                                r = (0, i.useCallback)(() => {
                                    t.current && n(e + 1)
                                }, [e]);
                            return [(0, i.useCallback)(() => s.Wi.postRender(r), [r]), e]
                        }()[0],
                        y = o(),
                        x = function(t) {
                            let e = [];
                            return i.Children.forEach(t, t => {
                                (0, i.isValidElement)(t) && e.push(t)
                            }), e
                        }(n),
                        P = x,
                        w = (0, i.useRef)(new Map).current,
                        b = (0, i.useRef)(P),
                        A = (0, i.useRef)(new Map).current,
                        T = (0, i.useRef)(!0);
                    if ((0, r.L)(() => {
                            T.current = !1,
                                function(t, e) {
                                    t.forEach(t => {
                                        let n = m(t);
                                        e.set(n, t)
                                    })
                                }(x, A), b.current = P
                        }), e = () => {
                            T.current = !0, A.clear(), w.clear()
                        }, (0, i.useEffect)(() => () => e(), []), T.current) return i.createElement(i.Fragment, null, P.map(t => i.createElement(c, {
                        key: m(t),
                        isPresent: !0,
                        initial: !!l && void 0,
                        presenceAffectsLayout: d,
                        mode: v
                    }, t)));
                    P = [...P];
                    let S = b.current.map(m),
                        V = x.map(m),
                        E = S.length;
                    for (let t = 0; t < E; t++) {
                        let e = S[t]; - 1 !== V.indexOf(e) || w.has(e) || w.set(e, void 0)
                    }
                    return "wait" === v && w.size && (P = []), w.forEach((t, e) => {
                        if (-1 !== V.indexOf(e)) return;
                        let n = A.get(e);
                        if (!n) return;
                        let r = S.indexOf(e),
                            o = t;
                        o || (o = i.createElement(c, {
                            key: m(n),
                            isPresent: !1,
                            onExitComplete: () => {
                                w.delete(e);
                                let t = Array.from(A.keys()).filter(t => !V.includes(t));
                                if (t.forEach(t => A.delete(t)), b.current = x.filter(n => {
                                        let i = m(n);
                                        return i === e || t.includes(i)
                                    }), !w.size) {
                                    if (!1 === y.current) return;
                                    g(), u && u()
                                }
                            },
                            custom: a,
                            presenceAffectsLayout: d,
                            mode: v
                        }, n), w.set(e, o)), P.splice(r, 0, o)
                    }), P = P.map(t => {
                        let e = t.key;
                        return w.has(e) ? t : i.createElement(c, {
                            key: m(t),
                            isPresent: !0,
                            presenceAffectsLayout: d,
                            mode: v
                        }, t)
                    }), i.createElement(i.Fragment, null, w.size ? P : P.map(t => (0, i.cloneElement)(t)))
                }
        },
        4267: function(t, e, n) {
            n.d(e, {
                p: function() {
                    return i
                }
            });
            let i = (0, n(81770).createContext)({})
        },
        62549: function(t, e, n) {
            n.d(e, {
                _: function() {
                    return i
                }
            });
            let i = (0, n(81770).createContext)({
                transformPagePoint: t => t,
                isStatic: !1,
                reducedMotion: "never"
            })
        },
        47424: function(t, e, n) {
            n.d(e, {
                O: function() {
                    return i
                }
            });
            let i = (0, n(81770).createContext)(null)
        },
        86800: function(t, e, n) {
            n.d(e, {
                Bn: function() {
                    return s
                },
                X7: function() {
                    return a
                },
                Z7: function() {
                    return o
                }
            });
            var i = n(79632),
                r = n(51767);
            let o = t => 1 - Math.sin(Math.acos(t)),
                s = (0, r.M)(o),
                a = (0, i.o)(o)
        },
        79632: function(t, e, n) {
            n.d(e, {
                o: function() {
                    return i
                }
            });
            let i = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2
        },
        51767: function(t, e, n) {
            n.d(e, {
                M: function() {
                    return i
                }
            });
            let i = t => e => 1 - t(1 - e)
        },
        68824: function(t, e, n) {
            n.d(e, {
                N: function() {
                    return i
                }
            });
            let i = t => Array.isArray(t) && "number" != typeof t[0]
        },
        10197: function(t, e, n) {
            n.d(e, {
                Z: function() {
                    return s
                }
            });
            var i = n(40693);
            class r {
                add(t) {
                    if (!this.scheduled.has(t)) return this.scheduled.add(t), this.order.push(t), !0
                }
                remove(t) {
                    let e = this.order.indexOf(t); - 1 !== e && (this.order.splice(e, 1), this.scheduled.delete(t))
                }
                clear() {
                    this.order.length = 0, this.scheduled.clear()
                }
                constructor() {
                    this.order = [], this.scheduled = new Set
                }
            }
            let o = ["prepare", "read", "update", "preRender", "render", "postRender"];

            function s(t, e) {
                let n = !1,
                    s = !0,
                    a = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = o.reduce((t, e) => (t[e] = function(t) {
                        let e = new r,
                            n = new r,
                            i = 0,
                            o = !1,
                            s = !1,
                            a = new WeakSet,
                            l = {
                                schedule: function(t) {
                                    let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                        s = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                        l = s && o,
                                        u = l ? e : n;
                                    return r && a.add(t), u.add(t) && l && o && (i = e.order.length), t
                                },
                                cancel: t => {
                                    n.remove(t), a.delete(t)
                                },
                                process: r => {
                                    if (o) {
                                        s = !0;
                                        return
                                    }
                                    if (o = !0, [e, n] = [n, e], n.clear(), i = e.order.length)
                                        for (let n = 0; n < i; n++) {
                                            let i = e.order[n];
                                            a.has(i) && (l.schedule(i), t()), i(r)
                                        }
                                    o = !1, s && (s = !1, l.process(r))
                                }
                            };
                        return l
                    }(() => n = !0), t), {}),
                    u = t => {
                        l[t].process(a)
                    },
                    h = () => {
                        let r = i.c.useManualTiming ? a.timestamp : performance.now();
                        n = !1, a.delta = s ? 1e3 / 60 : Math.max(Math.min(r - a.timestamp, 40), 1), a.timestamp = r, a.isProcessing = !0, o.forEach(u), a.isProcessing = !1, n && e && (s = !1, t(h))
                    },
                    c = () => {
                        n = !0, s = !0, a.isProcessing || t(h)
                    };
                return {
                    schedule: o.reduce((t, e) => {
                        let i = l[e];
                        return t[e] = function(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            return n || c(), i.schedule(t, e, r)
                        }, t
                    }, {}),
                    cancel: t => o.forEach(e => l[e].cancel(t)),
                    state: a,
                    steps: l
                }
            }
        },
        31678: function(t, e, n) {
            n.d(e, {
                Pn: function() {
                    return o
                },
                S6: function() {
                    return a
                },
                Wi: function() {
                    return r
                },
                frameData: function() {
                    return s
                }
            });
            var i = n(80178);
            let {
                schedule: r,
                cancel: o,
                state: s,
                steps: a
            } = (0, n(10197).Z)("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : i.Z, !0)
        },
        96400: function(t, e, n) {
            let i;
            n.d(e, {
                X: function() {
                    return a
                }
            });
            var r = n(40693),
                o = n(31678);

            function s() {
                i = void 0
            }
            let a = {
                now: () => (void 0 === i && a.set(o.frameData.isProcessing || r.c.useManualTiming ? o.frameData.timestamp : performance.now()), i),
                set: t => {
                    i = t, queueMicrotask(s)
                }
            }
        },
        12215: function(t, e, n) {
            n.d(e, {
                A: function() {
                    return r
                }
            });
            let i = {
                    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
                    exit: ["exit"],
                    drag: ["drag", "dragControls"],
                    focus: ["whileFocus"],
                    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
                    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
                    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
                    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
                    layout: ["layout", "layoutId"]
                },
                r = {};
            for (let t in i) r[t] = {
                isEnabled: e => i[t].some(t => !!e[t])
            }
        },
        54738: function(t, e, n) {
            n.d(e, {
                j: function() {
                    return o
                }
            });
            var i = n(93312),
                r = n(94725);

            function o(t, e) {
                let {
                    layout: n,
                    layoutId: o
                } = e;
                return r.G.has(t) || t.startsWith("origin") || (n || void 0 !== o) && (!!i.P[t] || "opacity" === t)
            }
        },
        47589: function(t, e, n) {
            function i(t) {
                let {
                    top: e,
                    left: n,
                    right: i,
                    bottom: r
                } = t;
                return {
                    x: {
                        min: n,
                        max: i
                    },
                    y: {
                        min: e,
                        max: r
                    }
                }
            }

            function r(t) {
                let {
                    x: e,
                    y: n
                } = t;
                return {
                    top: n.min,
                    right: e.max,
                    bottom: n.max,
                    left: e.min
                }
            }

            function o(t, e) {
                if (!e) return t;
                let n = e({
                        x: t.left,
                        y: t.top
                    }),
                    i = e({
                        x: t.right,
                        y: t.bottom
                    });
                return {
                    top: n.y,
                    left: n.x,
                    bottom: i.y,
                    right: i.x
                }
            }
            n.d(e, {
                d7: function() {
                    return o
                },
                i8: function() {
                    return i
                },
                z2: function() {
                    return r
                }
            })
        },
        22206: function(t, e, n) {
            n.d(e, {
                D2: function() {
                    return m
                },
                YY: function() {
                    return u
                },
                am: function() {
                    return c
                },
                o2: function() {
                    return l
                },
                q2: function() {
                    return o
                }
            });
            var i = n(17140),
                r = n(95947);

            function o(t, e, n) {
                return n + e * (t - n)
            }

            function s(t, e, n, i, r) {
                return void 0 !== r && (t = i + r * (t - i)), i + n * (t - i) + e
            }

            function a(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                    i = arguments.length > 3 ? arguments[3] : void 0,
                    r = arguments.length > 4 ? arguments[4] : void 0;
                t.min = s(t.min, e, n, i, r), t.max = s(t.max, e, n, i, r)
            }

            function l(t, e) {
                let {
                    x: n,
                    y: i
                } = e;
                a(t.x, n.translate, n.scale, n.originPoint), a(t.y, i.translate, i.scale, i.originPoint)
            }

            function u(t, e, n) {
                let i, o, s = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    a = n.length;
                if (a) {
                    e.x = e.y = 1;
                    for (let u = 0; u < a; u++) {
                        o = (i = n[u]).projectionDelta;
                        let a = i.instance;
                        (!a || !a.style || "contents" !== a.style.display) && (s && i.options.layoutScroll && i.scroll && i !== i.root && m(t, {
                            x: -i.scroll.offset.x,
                            y: -i.scroll.offset.y
                        }), o && (e.x *= o.x.scale, e.y *= o.y.scale, l(t, o)), s && (0, r.ud)(i.latestValues) && m(t, i.latestValues))
                    }
                    e.x = h(e.x), e.y = h(e.y)
                }
            }

            function h(t) {
                return Number.isInteger(t) ? t : t > 1.0000000000001 || t < .999999999999 ? t : 1
            }

            function c(t, e) {
                t.min = t.min + e, t.max = t.max + e
            }

            function d(t, e, n) {
                let [r, o, s] = n, l = void 0 !== e[s] ? e[s] : .5, u = (0, i.t)(t.min, t.max, l);
                a(t, e[r], e[o], u, e.scale)
            }
            let f = ["x", "scaleX", "originX"],
                p = ["y", "scaleY", "originY"];

            function m(t, e) {
                d(t.x, e, f), d(t.y, e, p)
            }
        },
        73596: function(t, e, n) {
            n.d(e, {
                dO: function() {
                    return s
                },
                wc: function() {
                    return r
                }
            });
            let i = () => ({
                    translate: 0,
                    scale: 1,
                    origin: 0,
                    originPoint: 0
                }),
                r = () => ({
                    x: i(),
                    y: i()
                }),
                o = () => ({
                    min: 0,
                    max: 0
                }),
                s = () => ({
                    x: o(),
                    y: o()
                })
        },
        93312: function(t, e, n) {
            n.d(e, {
                B: function() {
                    return r
                },
                P: function() {
                    return i
                }
            });
            let i = {};

            function r(t) {
                Object.assign(i, t)
            }
        },
        95947: function(t, e, n) {
            function i(t) {
                return void 0 === t || 1 === t
            }

            function r(t) {
                let {
                    scale: e,
                    scaleX: n,
                    scaleY: r
                } = t;
                return !i(e) || !i(n) || !i(r)
            }

            function o(t) {
                return r(t) || s(t) || t.z || t.rotate || t.rotateX || t.rotateY
            }

            function s(t) {
                var e, n;
                return (e = t.x) && "0%" !== e || (n = t.y) && "0%" !== n
            }
            n.d(e, {
                D_: function() {
                    return s
                },
                Lj: function() {
                    return r
                },
                ud: function() {
                    return o
                }
            })
        },
        92025: function(t, e, n) {
            n.d(e, {
                J: function() {
                    return o
                },
                z: function() {
                    return s
                }
            });
            var i = n(47589),
                r = n(22206);

            function o(t, e) {
                return (0, i.i8)((0, i.d7)(t.getBoundingClientRect(), e))
            }

            function s(t, e, n) {
                let i = o(t, n),
                    {
                        scroll: s
                    } = e;
                return s && ((0, r.am)(i.x, s.offset.x), (0, r.am)(i.y, s.offset.y)), i
            }
        },
        96235: function(t, e, n) {
            n.d(e, {
                J: function() {
                    return Y
                }
            });
            var i = n(12489),
                r = n(56718),
                o = n(46349),
                s = n(49068);
            let a = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;

            function l(t, e) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
                (0, r.k)(n <= 4, 'Max CSS variable fallback depth detected in property "'.concat(t, '". This may indicate a circular fallback dependency.'));
                let [i, u] = function(t) {
                    let e = a.exec(t);
                    if (!e) return [, ];
                    let [, n, i] = e;
                    return [n, i]
                }(t);
                if (!i) return;
                let h = window.getComputedStyle(e).getPropertyValue(i);
                if (h) {
                    let t = h.trim();
                    return (0, o.P)(t) ? parseFloat(t) : t
                }
                return (0, s.t)(u) ? l(u, e, n + 1) : u
            }
            var u = n(86332),
                h = n(94725),
                c = n(81156),
                d = n(17307),
                f = n(12739),
                p = n(44086);
            let m = new Set(["width", "height", "top", "left", "right", "bottom", "x", "y", "translateX", "translateY"]),
                v = t => m.has(t),
                g = t => Object.keys(t).some(v),
                y = t => t === f.Rx || t === p.px,
                x = (t, e) => parseFloat(t.split(", ")[e]),
                P = (t, e) => (n, i) => {
                    let {
                        transform: r
                    } = i;
                    if ("none" === r || !r) return 0;
                    let o = r.match(/^matrix3d\((.+)\)$/);
                    if (o) return x(o[1], e); {
                        let e = r.match(/^matrix\((.+)\)$/);
                        return e ? x(e[1], t) : 0
                    }
                },
                w = new Set(["x", "y", "z"]),
                b = h._.filter(t => !w.has(t)),
                A = {
                    width: (t, e) => {
                        let {
                            x: n
                        } = t, {
                            paddingLeft: i = "0",
                            paddingRight: r = "0"
                        } = e;
                        return n.max - n.min - parseFloat(i) - parseFloat(r)
                    },
                    height: (t, e) => {
                        let {
                            y: n
                        } = t, {
                            paddingTop: i = "0",
                            paddingBottom: r = "0"
                        } = e;
                        return n.max - n.min - parseFloat(i) - parseFloat(r)
                    },
                    top: (t, e) => {
                        let {
                            top: n
                        } = e;
                        return parseFloat(n)
                    },
                    left: (t, e) => {
                        let {
                            left: n
                        } = e;
                        return parseFloat(n)
                    },
                    bottom: (t, e) => {
                        let {
                            y: n
                        } = t, {
                            top: i
                        } = e;
                        return parseFloat(i) + (n.max - n.min)
                    },
                    right: (t, e) => {
                        let {
                            x: n
                        } = t, {
                            left: i
                        } = e;
                        return parseFloat(i) + (n.max - n.min)
                    },
                    x: P(4, 13),
                    y: P(5, 14)
                };
            A.translateX = A.x, A.translateY = A.y;
            let T = (t, e, n) => {
                    let i = e.measureViewportBox(),
                        r = e.current,
                        o = getComputedStyle(r),
                        {
                            display: s
                        } = o,
                        a = {};
                    "none" === s && e.setStaticValue("display", t.display || "block"), n.forEach(t => {
                        a[t] = A[t](i, o)
                    }), e.render();
                    let l = e.measureViewportBox();
                    return n.forEach(n => {
                        let i = e.getValue(n);
                        i && i.jump(a[n]), t[n] = A[n](l, o)
                    }), t
                },
                S = function(t, e) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                    e = { ...e
                    }, i = { ...i
                    };
                    let o = Object.keys(e).filter(v),
                        s = [],
                        a = !1,
                        l = [];
                    if (o.forEach(o => {
                            let h;
                            let d = t.getValue(o);
                            if (!t.hasValue(o)) return;
                            let f = n[o],
                                m = (0, c.C)(f),
                                v = e[o];
                            if ((0, u.C)(v)) {
                                let t = v.length,
                                    e = null === v[0] ? 1 : 0;
                                f = v[e], m = (0, c.C)(f);
                                for (let n = e; n < t && null !== v[n]; n++) h ? (0, r.k)((0, c.C)(v[n]) === h, "All keyframes must be of the same type") : (h = (0, c.C)(v[n]), (0, r.k)(h === m || y(m) && y(h), "Keyframes must be of the same dimension as the current value"))
                            } else h = (0, c.C)(v);
                            if (m !== h) {
                                if (y(m) && y(h)) {
                                    let t = d.get();
                                    "string" == typeof t && d.set(parseFloat(t)), "string" == typeof v ? e[o] = parseFloat(v) : Array.isArray(v) && h === p.px && (e[o] = v.map(parseFloat))
                                } else(null == m ? void 0 : m.transform) && (null == h ? void 0 : h.transform) && (0 === f || 0 === v) ? 0 === f ? d.set(h.transform(f)) : e[o] = m.transform(v) : (a || (s = function(t) {
                                    let e = [];
                                    return b.forEach(n => {
                                        let i = t.getValue(n);
                                        void 0 !== i && (e.push([n, i.get()]), i.set(n.startsWith("scale") ? 1 : 0))
                                    }), e.length && t.render(), e
                                }(t), a = !0), l.push(o), i[o] = void 0 !== i[o] ? i[o] : e[o], d.jump(v))
                            }
                        }), !l.length) return {
                        target: e,
                        transitionEnd: i
                    }; {
                        let n = l.indexOf("height") >= 0 ? window.pageYOffset : null,
                            r = T(e, t, l);
                        return s.length && s.forEach(e => {
                            let [n, i] = e;
                            t.getValue(n).set(i)
                        }), t.render(), d.j && null !== n && window.scrollTo({
                            top: n
                        }), {
                            target: r,
                            transitionEnd: i
                        }
                    }
                },
                V = (t, e, n, i) => {
                    var r, o;
                    let a = function(t, e, n) {
                        let { ...i
                        } = e, r = t.current;
                        if (!(r instanceof Element)) return {
                            target: i,
                            transitionEnd: n
                        };
                        for (let e in n && (n = { ...n
                            }), t.values.forEach(t => {
                                let e = t.get();
                                if (!(0, s.t)(e)) return;
                                let n = l(e, r);
                                n && t.set(n)
                            }), i) {
                            let t = i[e];
                            if (!(0, s.t)(t)) continue;
                            let o = l(t, r);
                            o && (i[e] = o, n || (n = {}), void 0 === n[e] && (n[e] = t))
                        }
                        return {
                            target: i,
                            transitionEnd: n
                        }
                    }(t, e, i);
                    return e = a.target, i = a.transitionEnd, r = e, o = i, g(r) ? S(t, r, n, o) : {
                        target: r,
                        transitionEnd: o
                    }
                };
            var E = n(73596),
                C = n(79101);
            let M = {
                    current: null
                },
                D = {
                    current: !1
                };
            var R = n(41839),
                L = n(50172),
                k = n(25703),
                j = n(63229),
                F = n(72729),
                B = n(34171),
                O = n(72423),
                W = n(12215),
                I = n(59306),
                U = n(35596),
                N = n(31678);
            let z = Object.keys(W.A),
                H = z.length,
                X = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
                $ = I.V.length;
            class Z {
                scrapeMotionValuesFromProps(t, e) {
                    return {}
                }
                mount(t) {
                    this.current = t, U.R.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), D.current || function() {
                        if (D.current = !0, d.j) {
                            if (window.matchMedia) {
                                let t = window.matchMedia("(prefers-reduced-motion)"),
                                    e = () => M.current = t.matches;
                                t.addListener(e), e()
                            } else M.current = !1
                        }
                    }(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || M.current), this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
                }
                unmount() {
                    for (let t in U.R.delete(this.current), this.projection && this.projection.unmount(), (0, N.Pn)(this.notifyUpdate), (0, N.Pn)(this.render), this.valueSubscriptions.forEach(t => t()), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this), this.events) this.events[t].clear();
                    for (let t in this.features) this.features[t].unmount();
                    this.current = null
                }
                bindToMotionValue(t, e) {
                    let n = h.G.has(t),
                        i = e.on("change", e => {
                            this.latestValues[t] = e, this.props.onUpdate && N.Wi.update(this.notifyUpdate, !1, !0), n && this.projection && (this.projection.isTransformDirty = !0)
                        }),
                        r = e.on("renderRequest", this.scheduleRender);
                    this.valueSubscriptions.set(t, () => {
                        i(), r()
                    })
                }
                sortNodePosition(t) {
                    return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
                }
                loadFeatures(t, e, n, i) {
                    let r, o, {
                        children: s,
                        ...a
                    } = t;
                    for (let t = 0; t < H; t++) {
                        let e = z[t],
                            {
                                isEnabled: n,
                                Feature: i,
                                ProjectionNode: s,
                                MeasureLayout: l
                            } = W.A[e];
                        s && (r = s), n(a) && (!this.features[e] && i && (this.features[e] = new i(this)), l && (o = l))
                    }
                    if (("html" === this.type || "svg" === this.type) && !this.projection && r) {
                        this.projection = new r(this.latestValues, this.parent && this.parent.projection);
                        let {
                            layoutId: t,
                            layout: e,
                            drag: n,
                            dragConstraints: o,
                            layoutScroll: s,
                            layoutRoot: l
                        } = a;
                        this.projection.setOptions({
                            layoutId: t,
                            layout: e,
                            alwaysMeasureLayout: !!n || o && (0, C.I)(o),
                            visualElement: this,
                            scheduleRender: () => this.scheduleRender(),
                            animationType: "string" == typeof e ? e : "both",
                            initialPromotionConfig: i,
                            layoutScroll: s,
                            layoutRoot: l
                        })
                    }
                    return o
                }
                updateFeatures() {
                    for (let t in this.features) {
                        let e = this.features[t];
                        e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                    }
                }
                triggerBuild() {
                    this.build(this.renderState, this.latestValues, this.options, this.props)
                }
                measureViewportBox() {
                    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, E.dO)()
                }
                getStaticValue(t) {
                    return this.latestValues[t]
                }
                setStaticValue(t, e) {
                    this.latestValues[t] = e
                }
                makeTargetAnimatable(t) {
                    let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    return this.makeTargetAnimatableFromInstance(t, e)
                }
                update(t, e) {
                    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
                    for (let e = 0; e < X.length; e++) {
                        let n = X[e];
                        this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
                        let i = t["on" + n];
                        i && (this.propEventSubscriptions[n] = this.on(n, i))
                    }
                    this.prevMotionValues = function(t, e, n) {
                        let {
                            willChange: i
                        } = e;
                        for (let r in e) {
                            let o = e[r],
                                s = n[r];
                            if ((0, j.i)(o)) t.addValue(r, o), (0, k.L)(i) && i.add(r);
                            else if ((0, j.i)(s)) t.addValue(r, (0, L.BX)(o, {
                                owner: t
                            })), (0, k.L)(i) && i.remove(r);
                            else if (s !== o) {
                                if (t.hasValue(r)) {
                                    let e = t.getValue(r);
                                    e.hasAnimated || e.set(o)
                                } else {
                                    let e = t.getStaticValue(r);
                                    t.addValue(r, (0, L.BX)(void 0 !== e ? e : o, {
                                        owner: t
                                    }))
                                }
                            }
                        }
                        for (let i in n) void 0 === e[i] && t.removeValue(i);
                        return e
                    }(this, this.scrapeMotionValuesFromProps(t, this.prevProps), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
                }
                getProps() {
                    return this.props
                }
                getVariant(t) {
                    return this.props.variants ? this.props.variants[t] : void 0
                }
                getDefaultTransition() {
                    return this.props.transition
                }
                getTransformPagePoint() {
                    return this.props.transformPagePoint
                }
                getClosestVariantNode() {
                    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
                }
                getVariantContext() {
                    let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    if (t) return this.parent ? this.parent.getVariantContext() : void 0;
                    if (!this.isControllingVariants) {
                        let t = this.parent && this.parent.getVariantContext() || {};
                        return void 0 !== this.props.initial && (t.initial = this.props.initial), t
                    }
                    let e = {};
                    for (let t = 0; t < $; t++) {
                        let n = I.V[t],
                            i = this.props[n];
                        ((0, B.$)(i) || !1 === i) && (e[n] = i)
                    }
                    return e
                }
                addVariantChild(t) {
                    let e = this.getClosestVariantNode();
                    if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
                }
                addValue(t, e) {
                    e !== this.values.get(t) && (this.removeValue(t), this.bindToMotionValue(t, e)), this.values.set(t, e), this.latestValues[t] = e.get()
                }
                removeValue(t) {
                    this.values.delete(t);
                    let e = this.valueSubscriptions.get(t);
                    e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
                }
                hasValue(t) {
                    return this.values.has(t)
                }
                getValue(t, e) {
                    if (this.props.values && this.props.values[t]) return this.props.values[t];
                    let n = this.values.get(t);
                    return void 0 === n && void 0 !== e && (n = (0, L.BX)(e, {
                        owner: this
                    }), this.addValue(t, n)), n
                }
                readValue(t) {
                    var e;
                    return void 0 === this.latestValues[t] && this.current ? null !== (e = this.getBaseTargetFromProps(this.props, t)) && void 0 !== e ? e : this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t]
                }
                setBaseTarget(t, e) {
                    this.baseTarget[t] = e
                }
                getBaseTarget(t) {
                    var e;
                    let {
                        initial: n
                    } = this.props, i = "string" == typeof n || "object" == typeof n ? null === (e = (0, O.o)(this.props, n)) || void 0 === e ? void 0 : e[t] : void 0;
                    if (n && void 0 !== i) return i;
                    let r = this.getBaseTargetFromProps(this.props, t);
                    return void 0 === r || (0, j.i)(r) ? void 0 !== this.initialValues[t] && void 0 === i ? void 0 : this.baseTarget[t] : r
                }
                on(t, e) {
                    return this.events[t] || (this.events[t] = new R.L), this.events[t].add(e)
                }
                notify(t) {
                    for (var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) n[i - 1] = arguments[i];
                    this.events[t] && this.events[t].notify(...n)
                }
                constructor({
                    parent: t,
                    props: e,
                    presenceContext: n,
                    reducedMotionConfig: i,
                    visualState: r
                }, o = {}) {
                    this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
                    }, this.scheduleRender = () => N.Wi.render(this.render, !1, !0);
                    let {
                        latestValues: s,
                        renderState: a
                    } = r;
                    this.latestValues = s, this.baseTarget = { ...s
                    }, this.initialValues = e.initial ? { ...s
                    } : {}, this.renderState = a, this.parent = t, this.props = e, this.presenceContext = n, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = o, this.isControllingVariants = (0, F.G)(e), this.isVariantNode = (0, F.M)(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
                    let {
                        willChange: l,
                        ...u
                    } = this.scrapeMotionValuesFromProps(e, {});
                    for (let t in u) {
                        let e = u[t];
                        void 0 !== s[t] && (0, j.i)(e) && (e.set(s[t], !1), (0, k.L)(l) && l.add(t))
                    }
                }
            }
            class Y extends Z {
                sortInstanceNodePosition(t, e) {
                    return 2 & t.compareDocumentPosition(e) ? 1 : -1
                }
                getBaseTargetFromProps(t, e) {
                    return t.style ? t.style[e] : void 0
                }
                removeValueFromRenderState(t, e) {
                    let {
                        vars: n,
                        style: i
                    } = e;
                    delete n[t], delete i[t]
                }
                makeTargetAnimatableFromInstance(t, e) {
                    let {
                        transition: n,
                        transitionEnd: r,
                        ...o
                    } = t, s = (0, i.P$)(o, n || {}, this);
                    if (e) {
                        (0, i.GJ)(this, o, s);
                        let t = V(this, o, s, r);
                        r = t.transitionEnd, o = t.target
                    }
                    return {
                        transition: n,
                        transitionEnd: r,
                        ...o
                    }
                }
            }
        },
        45750: function(t, e, n) {
            n.d(e, {
                E: function() {
                    return nl
                }
            });
            var i, r = n(81770),
                o = n(62549);
            let s = (0, r.createContext)({});
            var a = n(47424),
                l = n(94822);
            let u = (0, r.createContext)({
                strict: !1
            });
            var h = n(33744);
            let {
                schedule: c,
                cancel: d
            } = (0, n(10197).Z)(queueMicrotask, !1);
            var f = n(79101),
                p = n(34171),
                m = n(72729);

            function v(t) {
                return Array.isArray(t) ? t.join(" ") : t
            }
            var g = n(12215),
                y = n(17307),
                x = n(4267);
            let P = (0, r.createContext)({}),
                w = Symbol.for("motionComponentSymbol"),
                b = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

            function A(t) {
                if ("string" != typeof t || t.includes("-"));
                else if (b.indexOf(t) > -1 || /[A-Z]/.test(t)) return !0;
                return !1
            }
            var T = n(54738),
                S = n(63229),
                V = n(36985);
            let E = () => ({
                style: {},
                transform: {},
                transformOrigin: {},
                vars: {}
            });

            function C(t, e, n) {
                for (let i in e)(0, S.i)(e[i]) || (0, T.j)(i, n) || (t[i] = e[i])
            }
            let M = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

            function D(t) {
                return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || M.has(t)
            }
            let R = t => !D(t);
            try {
                (i = require("@emotion/is-prop-valid").default) && (R = t => t.startsWith("on") ? !D(t) : i(t))
            } catch (t) {}
            var L = n(23917);
            let k = () => ({ ...E(),
                attrs: {}
            });
            var j = n(92663),
                F = n(12814),
                B = n(59665),
                O = n(49961),
                W = n(72423),
                I = n(60058),
                U = n(52551);

            function N(t) {
                let e = (0, S.i)(t) ? t.get() : t;
                return (0, U.p)(e) ? e.toValue() : e
            }
            let z = t => (e, n) => {
                let i = (0, r.useContext)(s),
                    o = (0, r.useContext)(a.O),
                    l = () => (function(t, e, n, i) {
                        let {
                            scrapeMotionValuesFromProps: r,
                            createRenderState: o,
                            onMount: s
                        } = t, a = {
                            latestValues: function(t, e, n, i) {
                                let r = {},
                                    o = i(t, {});
                                for (let t in o) r[t] = N(o[t]);
                                let {
                                    initial: s,
                                    animate: a
                                } = t, l = (0, m.G)(t), u = (0, m.M)(t);
                                e && u && !l && !1 !== t.inherit && (void 0 === s && (s = e.initial), void 0 === a && (a = e.animate));
                                let h = !!n && !1 === n.initial,
                                    c = (h = h || !1 === s) ? a : s;
                                return c && "boolean" != typeof c && !(0, O.H)(c) && (Array.isArray(c) ? c : [c]).forEach(e => {
                                    let n = (0, W.o)(t, e);
                                    if (!n) return;
                                    let {
                                        transitionEnd: i,
                                        transition: o,
                                        ...s
                                    } = n;
                                    for (let t in s) {
                                        let e = s[t];
                                        if (Array.isArray(e)) {
                                            let t = h ? e.length - 1 : 0;
                                            e = e[t]
                                        }
                                        null !== e && (r[t] = e)
                                    }
                                    for (let t in i) r[t] = i[t]
                                }), r
                            }(e, n, i, r),
                            renderState: o()
                        };
                        return s && (a.mount = t => s(e, t, a)), a
                    })(t, e, i, o);
                return n ? l() : (0, I.h)(l)
            };
            var H = n(31678);
            let X = {
                    useVisualState: z({
                        scrapeMotionValuesFromProps: B.U,
                        createRenderState: k,
                        onMount: (t, e, n) => {
                            let {
                                renderState: i,
                                latestValues: r
                            } = n;
                            H.Wi.read(() => {
                                try {
                                    i.dimensions = "function" == typeof e.getBBox ? e.getBBox() : e.getBoundingClientRect()
                                } catch (t) {
                                    i.dimensions = {
                                        x: 0,
                                        y: 0,
                                        width: 0,
                                        height: 0
                                    }
                                }
                            }), H.Wi.render(() => {
                                (0, L.i)(i, r, {
                                    enableHardwareAcceleration: !1
                                }, (0, j.a)(e.tagName), t.transformTemplate), (0, F.K)(e, i)
                            })
                        }
                    })
                },
                $ = {
                    useVisualState: z({
                        scrapeMotionValuesFromProps: n(58400).U,
                        createRenderState: E
                    })
                };

            function Z(t, e, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                    passive: !0
                };
                return t.addEventListener(e, n, i), () => t.removeEventListener(e, n)
            }
            let Y = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

            function G(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "page";
                return {
                    point: {
                        x: t[e + "X"],
                        y: t[e + "Y"]
                    }
                }
            }
            let q = t => e => Y(e) && t(e, G(e));

            function _(t, e, n, i) {
                return Z(t, e, q(n), i)
            }
            var J = n(33216);

            function K(t) {
                let e = null;
                return () => null === e && (e = t, () => {
                    e = null
                })
            }
            let Q = K("dragHorizontal"),
                tt = K("dragVertical");

            function te(t) {
                let e = !1;
                if ("y" === t) e = tt();
                else if ("x" === t) e = Q();
                else {
                    let t = Q(),
                        n = tt();
                    t && n ? e = () => {
                        t(), n()
                    } : (t && t(), n && n())
                }
                return e
            }

            function tn() {
                let t = te(!0);
                return !t || (t(), !1)
            }
            class ti {
                update() {}
                constructor(t) {
                    this.isMounted = !1, this.node = t
                }
            }

            function tr(t, e) {
                let n = "onHover" + (e ? "Start" : "End");
                return _(t.current, "pointer" + (e ? "enter" : "leave"), (i, r) => {
                    if ("touch" === i.pointerType || tn()) return;
                    let o = t.getProps();
                    t.animationState && o.whileHover && t.animationState.setActive("whileHover", e), o[n] && H.Wi.update(() => o[n](i, r))
                }, {
                    passive: !t.getProps()[n]
                })
            }
            class to extends ti {
                mount() {
                    this.unmount = (0, J.z)(tr(this.node, !0), tr(this.node, !1))
                }
                unmount() {}
            }
            class ts extends ti {
                onFocus() {
                    let t = !1;
                    try {
                        t = this.node.current.matches(":focus-visible")
                    } catch (e) {
                        t = !0
                    }
                    t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                }
                onBlur() {
                    this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                }
                mount() {
                    this.unmount = (0, J.z)(Z(this.node.current, "focus", () => this.onFocus()), Z(this.node.current, "blur", () => this.onBlur()))
                }
                unmount() {}
                constructor() {
                    super(...arguments), this.isActive = !1
                }
            }
            let ta = (t, e) => !!e && (t === e || ta(t, e.parentElement));
            var tl = n(80178);

            function tu(t, e) {
                if (!e) return;
                let n = new PointerEvent("pointer" + t);
                e(n, G(n))
            }
            class th extends ti {
                startPress(t, e) {
                    this.isPressing = !0;
                    let {
                        onTapStart: n,
                        whileTap: i
                    } = this.node.getProps();
                    i && this.node.animationState && this.node.animationState.setActive("whileTap", !0), n && H.Wi.update(() => n(t, e))
                }
                checkPressEnd() {
                    return this.removeEndListeners(), this.isPressing = !1, this.node.getProps().whileTap && this.node.animationState && this.node.animationState.setActive("whileTap", !1), !tn()
                }
                cancelPress(t, e) {
                    if (!this.checkPressEnd()) return;
                    let {
                        onTapCancel: n
                    } = this.node.getProps();
                    n && H.Wi.update(() => n(t, e))
                }
                mount() {
                    let t = this.node.getProps(),
                        e = _(t.globalTapTarget ? window : this.node.current, "pointerdown", this.startPointerPress, {
                            passive: !(t.onTapStart || t.onPointerStart)
                        }),
                        n = Z(this.node.current, "focus", this.startAccessiblePress);
                    this.removeStartListeners = (0, J.z)(e, n)
                }
                unmount() {
                    this.removeStartListeners(), this.removeEndListeners(), this.removeAccessibleListeners()
                }
                constructor() {
                    super(...arguments), this.removeStartListeners = tl.Z, this.removeEndListeners = tl.Z, this.removeAccessibleListeners = tl.Z, this.startPointerPress = (t, e) => {
                        if (this.isPressing) return;
                        this.removeEndListeners();
                        let n = this.node.getProps(),
                            i = _(window, "pointerup", (t, e) => {
                                if (!this.checkPressEnd()) return;
                                let {
                                    onTap: n,
                                    onTapCancel: i,
                                    globalTapTarget: r
                                } = this.node.getProps();
                                H.Wi.update(() => {
                                    r || ta(this.node.current, t.target) ? n && n(t, e) : i && i(t, e)
                                })
                            }, {
                                passive: !(n.onTap || n.onPointerUp)
                            }),
                            r = _(window, "pointercancel", (t, e) => this.cancelPress(t, e), {
                                passive: !(n.onTapCancel || n.onPointerCancel)
                            });
                        this.removeEndListeners = (0, J.z)(i, r), this.startPress(t, e)
                    }, this.startAccessiblePress = () => {
                        let t = Z(this.node.current, "keydown", t => {
                                "Enter" !== t.key || this.isPressing || (this.removeEndListeners(), this.removeEndListeners = Z(this.node.current, "keyup", t => {
                                    "Enter" === t.key && this.checkPressEnd() && tu("up", (t, e) => {
                                        let {
                                            onTap: n
                                        } = this.node.getProps();
                                        n && H.Wi.update(() => n(t, e))
                                    })
                                }), tu("down", (t, e) => {
                                    this.startPress(t, e)
                                }))
                            }),
                            e = Z(this.node.current, "blur", () => {
                                this.isPressing && tu("cancel", (t, e) => this.cancelPress(t, e))
                            });
                        this.removeAccessibleListeners = (0, J.z)(t, e)
                    }
                }
            }
            let tc = new WeakMap,
                td = new WeakMap,
                tf = t => {
                    let e = tc.get(t.target);
                    e && e(t)
                },
                tp = t => {
                    t.forEach(tf)
                },
                tm = {
                    some: 0,
                    all: 1
                };
            class tv extends ti {
                startObserver() {
                    this.unmount();
                    let {
                        viewport: t = {}
                    } = this.node.getProps(), {
                        root: e,
                        margin: n,
                        amount: i = "some",
                        once: r
                    } = t, o = {
                        root: e ? e.current : void 0,
                        rootMargin: n,
                        threshold: "number" == typeof i ? i : tm[i]
                    };
                    return function(t, e, n) {
                        let i = function(t) {
                            let {
                                root: e,
                                ...n
                            } = t, i = e || document;
                            td.has(i) || td.set(i, {});
                            let r = td.get(i),
                                o = JSON.stringify(n);
                            return r[o] || (r[o] = new IntersectionObserver(tp, {
                                root: e,
                                ...n
                            })), r[o]
                        }(e);
                        return tc.set(t, n), i.observe(t), () => {
                            tc.delete(t), i.unobserve(t)
                        }
                    }(this.node.current, o, t => {
                        let {
                            isIntersecting: e
                        } = t;
                        if (this.isInView === e || (this.isInView = e, r && !e && this.hasEnteredView)) return;
                        e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                        let {
                            onViewportEnter: n,
                            onViewportLeave: i
                        } = this.node.getProps(), o = e ? n : i;
                        o && o(t)
                    })
                }
                mount() {
                    this.startObserver()
                }
                update() {
                    if ("undefined" == typeof IntersectionObserver) return;
                    let {
                        props: t,
                        prevProps: e
                    } = this.node;
                    ["amount", "margin", "root"].some(function(t) {
                        let {
                            viewport: e = {}
                        } = t, {
                            viewport: n = {}
                        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        return t => e[t] !== n[t]
                    }(t, e)) && this.startObserver()
                }
                unmount() {}
                constructor() {
                    super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                }
            }
            var tg = n(86332);

            function ty(t, e) {
                if (!Array.isArray(e)) return !1;
                let n = e.length;
                if (n !== t.length) return !1;
                for (let i = 0; i < n; i++)
                    if (e[i] !== t[i]) return !1;
                return !0
            }
            var tx = n(19574),
                tP = n(59306),
                tw = n(35465);
            let tb = [...tP.e].reverse(),
                tA = tP.e.length;

            function tT() {
                let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                return {
                    isActive: t,
                    protectedKeys: {},
                    needsAnimating: {},
                    prevResolvedValues: {}
                }
            }
            class tS extends ti {
                updateAnimationControlsSubscription() {
                    let {
                        animate: t
                    } = this.node.getProps();
                    this.unmount(), (0, O.H)(t) && (this.unmount = t.subscribe(this.node))
                }
                mount() {
                    this.updateAnimationControlsSubscription()
                }
                update() {
                    let {
                        animate: t
                    } = this.node.getProps(), {
                        animate: e
                    } = this.node.prevProps || {};
                    t !== e && this.updateAnimationControlsSubscription()
                }
                unmount() {}
                constructor(t) {
                    super(t), t.animationState || (t.animationState = function(t) {
                        let e = e => Promise.all(e.map(e => {
                                let {
                                    animation: n,
                                    options: i
                                } = e;
                                return (0, tw.d)(t, n, i)
                            })),
                            n = {
                                animate: tT(!0),
                                whileInView: tT(),
                                whileHover: tT(),
                                whileTap: tT(),
                                whileDrag: tT(),
                                whileFocus: tT(),
                                exit: tT()
                            },
                            i = !0,
                            r = (e, n) => {
                                let i = (0, tx.x)(t, n);
                                if (i) {
                                    let {
                                        transition: t,
                                        transitionEnd: n,
                                        ...r
                                    } = i;
                                    e = { ...e,
                                        ...r,
                                        ...n
                                    }
                                }
                                return e
                            };

                        function o(o, s) {
                            let a = t.getProps(),
                                l = t.getVariantContext(!0) || {},
                                u = [],
                                h = new Set,
                                c = {},
                                d = 1 / 0;
                            for (let e = 0; e < tA; e++) {
                                var f;
                                let m = tb[e],
                                    v = n[m],
                                    g = void 0 !== a[m] ? a[m] : l[m],
                                    y = (0, p.$)(g),
                                    x = m === s ? v.isActive : null;
                                !1 === x && (d = e);
                                let P = g === l[m] && g !== a[m] && y;
                                if (P && i && t.manuallyAnimateOnMount && (P = !1), v.protectedKeys = { ...c
                                    }, !v.isActive && null === x || !g && !v.prevProp || (0, O.H)(g) || "boolean" == typeof g) continue;
                                let w = (f = v.prevProp, ("string" == typeof g ? g !== f : !!Array.isArray(g) && !ty(g, f)) || m === s && v.isActive && !P && y || e > d && y),
                                    b = !1,
                                    A = Array.isArray(g) ? g : [g],
                                    T = A.reduce(r, {});
                                !1 === x && (T = {});
                                let {
                                    prevResolvedValues: S = {}
                                } = v, V = { ...S,
                                    ...T
                                }, E = t => {
                                    w = !0, h.has(t) && (b = !0, h.delete(t)), v.needsAnimating[t] = !0
                                };
                                for (let t in V) {
                                    let e = T[t],
                                        n = S[t];
                                    if (!c.hasOwnProperty(t))((0, tg.C)(e) && (0, tg.C)(n) ? ty(e, n) : e === n) ? void 0 !== e && h.has(t) ? E(t) : v.protectedKeys[t] = !0 : void 0 !== e ? E(t) : h.add(t)
                                }
                                v.prevProp = g, v.prevResolvedValues = T, v.isActive && (c = { ...c,
                                    ...T
                                }), i && t.blockInitialAnimation && (w = !1), w && (!P || b) && u.push(...A.map(t => ({
                                    animation: t,
                                    options: {
                                        type: m,
                                        ...o
                                    }
                                })))
                            }
                            if (h.size) {
                                let e = {};
                                h.forEach(n => {
                                    let i = t.getBaseTarget(n);
                                    void 0 !== i && (e[n] = i)
                                }), u.push({
                                    animation: e
                                })
                            }
                            let m = !!u.length;
                            return i && (!1 === a.initial || a.initial === a.animate) && !t.manuallyAnimateOnMount && (m = !1), i = !1, m ? e(u) : Promise.resolve()
                        }
                        return {
                            animateChanges: o,
                            setActive: function(e, i, r) {
                                var s;
                                if (n[e].isActive === i) return Promise.resolve();
                                null === (s = t.variantChildren) || void 0 === s || s.forEach(t => {
                                    var n;
                                    return null === (n = t.animationState) || void 0 === n ? void 0 : n.setActive(e, i)
                                }), n[e].isActive = i;
                                let a = o(r, e);
                                for (let t in n) n[t].protectedKeys = {};
                                return a
                            },
                            setAnimateFunction: function(n) {
                                e = n(t)
                            },
                            getState: () => n
                        }
                    }(t))
                }
            }
            let tV = 0;
            class tE extends ti {
                update() {
                    if (!this.node.presenceContext) return;
                    let {
                        isPresent: t,
                        onExitComplete: e,
                        custom: n
                    } = this.node.presenceContext, {
                        isPresent: i
                    } = this.node.prevPresenceContext || {};
                    if (!this.node.animationState || t === i) return;
                    let r = this.node.animationState.setActive("exit", !t, {
                        custom: null != n ? n : this.node.getProps().custom
                    });
                    e && !t && r.then(() => e(this.id))
                }
                mount() {
                    let {
                        register: t
                    } = this.node.presenceContext || {};
                    t && (this.unmount = t(this.id))
                }
                unmount() {}
                constructor() {
                    super(...arguments), this.id = tV++
                }
            }
            var tC = n(56718),
                tM = n(8900);
            let tD = (t, e) => Math.abs(t - e);
            class tR {
                updateHandlers(t) {
                    this.handlers = t
                }
                end() {
                    this.removeListeners && this.removeListeners(), (0, H.Pn)(this.updatePoint)
                }
                constructor(t, e, {
                    transformPagePoint: n,
                    contextWindow: i,
                    dragSnapToOrigin: r = !1
                } = {}) {
                    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                            var t, e;
                            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let n = tj(this.lastMoveEventInfo, this.history),
                                i = null !== this.startEvent,
                                r = (t = n.offset, e = {
                                    x: 0,
                                    y: 0
                                }, Math.sqrt(tD(t.x, e.x) ** 2 + tD(t.y, e.y) ** 2) >= 3);
                            if (!i && !r) return;
                            let {
                                point: o
                            } = n, {
                                timestamp: s
                            } = H.frameData;
                            this.history.push({ ...o,
                                timestamp: s
                            });
                            let {
                                onStart: a,
                                onMove: l
                            } = this.handlers;
                            i || (a && a(this.lastMoveEvent, n), this.startEvent = this.lastMoveEvent), l && l(this.lastMoveEvent, n)
                        }, this.handlePointerMove = (t, e) => {
                            this.lastMoveEvent = t, this.lastMoveEventInfo = tL(e, this.transformPagePoint), H.Wi.update(this.updatePoint, !0)
                        }, this.handlePointerUp = (t, e) => {
                            this.end();
                            let {
                                onEnd: n,
                                onSessionEnd: i,
                                resumeAnimation: r
                            } = this.handlers;
                            if (this.dragSnapToOrigin && r && r(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                            let o = tj("pointercancel" === t.type ? this.lastMoveEventInfo : tL(e, this.transformPagePoint), this.history);
                            this.startEvent && n && n(t, o), i && i(t, o)
                        }, !Y(t)) return;
                    this.dragSnapToOrigin = r, this.handlers = e, this.transformPagePoint = n, this.contextWindow = i || window;
                    let o = tL(G(t), this.transformPagePoint),
                        {
                            point: s
                        } = o,
                        {
                            timestamp: a
                        } = H.frameData;
                    this.history = [{ ...s,
                        timestamp: a
                    }];
                    let {
                        onSessionStart: l
                    } = e;
                    l && l(t, tj(o, this.history)), this.removeListeners = (0, J.z)(_(this.contextWindow, "pointermove", this.handlePointerMove), _(this.contextWindow, "pointerup", this.handlePointerUp), _(this.contextWindow, "pointercancel", this.handlePointerUp))
                }
            }

            function tL(t, e) {
                return e ? {
                    point: e(t.point)
                } : t
            }

            function tk(t, e) {
                return {
                    x: t.x - e.x,
                    y: t.y - e.y
                }
            }

            function tj(t, e) {
                let {
                    point: n
                } = t;
                return {
                    point: n,
                    delta: tk(n, tF(e)),
                    offset: tk(n, e[0]),
                    velocity: function(t, e) {
                        if (t.length < 2) return {
                            x: 0,
                            y: 0
                        };
                        let n = t.length - 1,
                            i = null,
                            r = tF(t);
                        for (; n >= 0 && (i = t[n], !(r.timestamp - i.timestamp > (0, tM.w)(.1)));) n--;
                        if (!i) return {
                            x: 0,
                            y: 0
                        };
                        let o = (0, tM.X)(r.timestamp - i.timestamp);
                        if (0 === o) return {
                            x: 0,
                            y: 0
                        };
                        let s = {
                            x: (r.x - i.x) / o,
                            y: (r.y - i.y) / o
                        };
                        return s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s
                    }(e, 0)
                }
            }

            function tF(t) {
                return t[t.length - 1]
            }
            var tB = n(20741),
                tO = n(17140);

            function tW(t) {
                return t.max - t.min
            }

            function tI(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .01;
                return Math.abs(t - e) <= n
            }

            function tU(t, e, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .5;
                t.origin = i, t.originPoint = (0, tO.t)(e.min, e.max, t.origin), t.scale = tW(n) / tW(e), (tI(t.scale, 1, 1e-4) || isNaN(t.scale)) && (t.scale = 1), t.translate = (0, tO.t)(n.min, n.max, t.origin) - t.originPoint, (tI(t.translate) || isNaN(t.translate)) && (t.translate = 0)
            }

            function tN(t, e, n, i) {
                tU(t.x, e.x, n.x, i ? i.originX : void 0), tU(t.y, e.y, n.y, i ? i.originY : void 0)
            }

            function tz(t, e, n) {
                t.min = n.min + e.min, t.max = t.min + tW(e)
            }

            function tH(t, e, n) {
                t.min = e.min - n.min, t.max = t.min + tW(e)
            }

            function tX(t, e, n) {
                tH(t.x, e.x, n.x), tH(t.y, e.y, n.y)
            }
            var t$ = n(83381);

            function tZ(t, e, n) {
                return {
                    min: void 0 !== e ? t.min + e : void 0,
                    max: void 0 !== n ? t.max + n - (t.max - t.min) : void 0
                }
            }

            function tY(t, e) {
                let n = e.min - t.min,
                    i = e.max - t.max;
                return e.max - e.min < t.max - t.min && ([n, i] = [i, n]), {
                    min: n,
                    max: i
                }
            }

            function tG(t, e, n) {
                return {
                    min: tq(t, e),
                    max: tq(t, n)
                }
            }

            function tq(t, e) {
                return "number" == typeof t ? t : t[e] || 0
            }
            var t_ = n(73596);

            function tJ(t) {
                return [t("x"), t("y")]
            }
            var tK = n(92025),
                tQ = n(47589),
                t0 = n(44086),
                t1 = n(69779);
            let t2 = t => {
                    let {
                        current: e
                    } = t;
                    return e ? e.ownerDocument.defaultView : null
                },
                t3 = new WeakMap;
            class t5 {
                start(t) {
                    let {
                        snapToCursor: e = !1
                    } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, {
                        presenceContext: n
                    } = this.visualElement;
                    if (n && !1 === n.isPresent) return;
                    let {
                        dragSnapToOrigin: i
                    } = this.getProps();
                    this.panSession = new tR(t, {
                        onSessionStart: t => {
                            let {
                                dragSnapToOrigin: n
                            } = this.getProps();
                            n ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(G(t, "page").point)
                        },
                        onStart: (t, e) => {
                            let {
                                drag: n,
                                dragPropagation: i,
                                onDragStart: r
                            } = this.getProps();
                            if (n && !i && (this.openGlobalLock && this.openGlobalLock(), this.openGlobalLock = te(n), !this.openGlobalLock)) return;
                            this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), tJ(t => {
                                let e = this.getAxisMotionValue(t).get() || 0;
                                if (t0.aQ.test(e)) {
                                    let {
                                        projection: n
                                    } = this.visualElement;
                                    if (n && n.layout) {
                                        let i = n.layout.layoutBox[t];
                                        if (i) {
                                            let t = tW(i);
                                            e = parseFloat(e) / 100 * t
                                        }
                                    }
                                }
                                this.originPoint[t] = e
                            }), r && H.Wi.update(() => r(t, e), !1, !0);
                            let {
                                animationState: o
                            } = this.visualElement;
                            o && o.setActive("whileDrag", !0)
                        },
                        onMove: (t, e) => {
                            let {
                                dragPropagation: n,
                                dragDirectionLock: i,
                                onDirectionLock: r,
                                onDrag: o
                            } = this.getProps();
                            if (!n && !this.openGlobalLock) return;
                            let {
                                offset: s
                            } = e;
                            if (i && null === this.currentDirection) {
                                this.currentDirection = function(t) {
                                    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
                                        n = null;
                                    return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n
                                }(s), null !== this.currentDirection && r && r(this.currentDirection);
                                return
                            }
                            this.updateAxis("x", e.point, s), this.updateAxis("y", e.point, s), this.visualElement.render(), o && o(t, e)
                        },
                        onSessionEnd: (t, e) => this.stop(t, e),
                        resumeAnimation: () => tJ(t => {
                            var e;
                            return "paused" === this.getAnimationState(t) && (null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.play())
                        })
                    }, {
                        transformPagePoint: this.visualElement.getTransformPagePoint(),
                        dragSnapToOrigin: i,
                        contextWindow: t2(this.visualElement)
                    })
                }
                stop(t, e) {
                    let n = this.isDragging;
                    if (this.cancel(), !n) return;
                    let {
                        velocity: i
                    } = e;
                    this.startAnimation(i);
                    let {
                        onDragEnd: r
                    } = this.getProps();
                    r && H.Wi.update(() => r(t, e))
                }
                cancel() {
                    this.isDragging = !1;
                    let {
                        projection: t,
                        animationState: e
                    } = this.visualElement;
                    t && (t.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
                    let {
                        dragPropagation: n
                    } = this.getProps();
                    !n && this.openGlobalLock && (this.openGlobalLock(), this.openGlobalLock = null), e && e.setActive("whileDrag", !1)
                }
                updateAxis(t, e, n) {
                    let {
                        drag: i
                    } = this.getProps();
                    if (!n || !t7(t, i, this.currentDirection)) return;
                    let r = this.getAxisMotionValue(t),
                        o = this.originPoint[t] + n[t];
                    this.constraints && this.constraints[t] && (o = function(t, e, n) {
                        let {
                            min: i,
                            max: r
                        } = e;
                        return void 0 !== i && t < i ? t = n ? (0, tO.t)(i, t, n.min) : Math.max(t, i) : void 0 !== r && t > r && (t = n ? (0, tO.t)(r, t, n.max) : Math.min(t, r)), t
                    }(o, this.constraints[t], this.elastic[t])), r.set(o)
                }
                resolveConstraints() {
                    var t;
                    let {
                        dragConstraints: e,
                        dragElastic: n
                    } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : null === (t = this.visualElement.projection) || void 0 === t ? void 0 : t.layout, r = this.constraints;
                    e && (0, f.I)(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && i ? this.constraints = function(t, e) {
                        let {
                            top: n,
                            left: i,
                            bottom: r,
                            right: o
                        } = e;
                        return {
                            x: tZ(t.x, i, o),
                            y: tZ(t.y, n, r)
                        }
                    }(i.layoutBox, e) : this.constraints = !1, this.elastic = function() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : .35;
                        return !1 === t ? t = 0 : !0 === t && (t = .35), {
                            x: tG(t, "left", "right"),
                            y: tG(t, "top", "bottom")
                        }
                    }(n), r !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && tJ(t => {
                        this.getAxisMotionValue(t) && (this.constraints[t] = function(t, e) {
                            let n = {};
                            return void 0 !== e.min && (n.min = e.min - t.min), void 0 !== e.max && (n.max = e.max - t.min), n
                        }(i.layoutBox[t], this.constraints[t]))
                    })
                }
                resolveRefConstraints() {
                    var t;
                    let {
                        dragConstraints: e,
                        onMeasureDragConstraints: n
                    } = this.getProps();
                    if (!e || !(0, f.I)(e)) return !1;
                    let i = e.current;
                    (0, tC.k)(null !== i, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.");
                    let {
                        projection: r
                    } = this.visualElement;
                    if (!r || !r.layout) return !1;
                    let o = (0, tK.z)(i, r.root, this.visualElement.getTransformPagePoint()),
                        s = {
                            x: tY((t = r.layout.layoutBox).x, o.x),
                            y: tY(t.y, o.y)
                        };
                    if (n) {
                        let t = n((0, tQ.z2)(s));
                        this.hasMutatedConstraints = !!t, t && (s = (0, tQ.i8)(t))
                    }
                    return s
                }
                startAnimation(t) {
                    let {
                        drag: e,
                        dragMomentum: n,
                        dragElastic: i,
                        dragTransition: r,
                        dragSnapToOrigin: o,
                        onDragTransitionEnd: s
                    } = this.getProps(), a = this.constraints || {};
                    return Promise.all(tJ(s => {
                        if (!t7(s, e, this.currentDirection)) return;
                        let l = a && a[s] || {};
                        o && (l = {
                            min: 0,
                            max: 0
                        });
                        let u = {
                            type: "inertia",
                            velocity: n ? t[s] : 0,
                            bounceStiffness: i ? 200 : 1e6,
                            bounceDamping: i ? 40 : 1e7,
                            timeConstant: 750,
                            restDelta: 1,
                            restSpeed: 10,
                            ...r,
                            ...l
                        };
                        return this.startAxisValueAnimation(s, u)
                    })).then(s)
                }
                startAxisValueAnimation(t, e) {
                    let n = this.getAxisMotionValue(t);
                    return n.start((0, t1.v)(t, n, 0, e))
                }
                stopAnimation() {
                    tJ(t => this.getAxisMotionValue(t).stop())
                }
                pauseAnimation() {
                    tJ(t => {
                        var e;
                        return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.pause()
                    })
                }
                getAnimationState(t) {
                    var e;
                    return null === (e = this.getAxisMotionValue(t).animation) || void 0 === e ? void 0 : e.state
                }
                getAxisMotionValue(t) {
                    let e = "_drag" + t.toUpperCase(),
                        n = this.visualElement.getProps();
                    return n[e] || this.visualElement.getValue(t, (n.initial ? n.initial[t] : void 0) || 0)
                }
                snapToCursor(t) {
                    tJ(e => {
                        let {
                            drag: n
                        } = this.getProps();
                        if (!t7(e, n, this.currentDirection)) return;
                        let {
                            projection: i
                        } = this.visualElement, r = this.getAxisMotionValue(e);
                        if (i && i.layout) {
                            let {
                                min: n,
                                max: o
                            } = i.layout.layoutBox[e];
                            r.set(t[e] - (0, tO.t)(n, o, .5))
                        }
                    })
                }
                scalePositionWithinConstraints() {
                    if (!this.visualElement.current) return;
                    let {
                        drag: t,
                        dragConstraints: e
                    } = this.getProps(), {
                        projection: n
                    } = this.visualElement;
                    if (!(0, f.I)(e) || !n || !this.constraints) return;
                    this.stopAnimation();
                    let i = {
                        x: 0,
                        y: 0
                    };
                    tJ(t => {
                        let e = this.getAxisMotionValue(t);
                        if (e) {
                            let n = e.get();
                            i[t] = function(t, e) {
                                let n = .5,
                                    i = tW(t),
                                    r = tW(e);
                                return r > i ? n = (0, tB.Y)(e.min, e.max - i, t.min) : i > r && (n = (0, tB.Y)(t.min, t.max - r, e.min)), (0, t$.u)(0, 1, n)
                            }({
                                min: n,
                                max: n
                            }, this.constraints[t])
                        }
                    });
                    let {
                        transformTemplate: r
                    } = this.visualElement.getProps();
                    this.visualElement.current.style.transform = r ? r({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.resolveConstraints(), tJ(e => {
                        if (!t7(e, t, null)) return;
                        let n = this.getAxisMotionValue(e),
                            {
                                min: r,
                                max: o
                            } = this.constraints[e];
                        n.set((0, tO.t)(r, o, i[e]))
                    })
                }
                addListeners() {
                    if (!this.visualElement.current) return;
                    t3.set(this.visualElement, this);
                    let t = _(this.visualElement.current, "pointerdown", t => {
                            let {
                                drag: e,
                                dragListener: n = !0
                            } = this.getProps();
                            e && n && this.start(t)
                        }),
                        e = () => {
                            let {
                                dragConstraints: t
                            } = this.getProps();
                            (0, f.I)(t) && (this.constraints = this.resolveRefConstraints())
                        },
                        {
                            projection: n
                        } = this.visualElement,
                        i = n.addEventListener("measure", e);
                    n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()), e();
                    let r = Z(window, "resize", () => this.scalePositionWithinConstraints()),
                        o = n.addEventListener("didUpdate", t => {
                            let {
                                delta: e,
                                hasLayoutChanged: n
                            } = t;
                            this.isDragging && n && (tJ(t => {
                                let n = this.getAxisMotionValue(t);
                                n && (this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate))
                            }), this.visualElement.render())
                        });
                    return () => {
                        r(), t(), i(), o && o()
                    }
                }
                getProps() {
                    let t = this.visualElement.getProps(),
                        {
                            drag: e = !1,
                            dragDirectionLock: n = !1,
                            dragPropagation: i = !1,
                            dragConstraints: r = !1,
                            dragElastic: o = .35,
                            dragMomentum: s = !0
                        } = t;
                    return { ...t,
                        drag: e,
                        dragDirectionLock: n,
                        dragPropagation: i,
                        dragConstraints: r,
                        dragElastic: o,
                        dragMomentum: s
                    }
                }
                constructor(t) {
                    this.openGlobalLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                        x: 0,
                        y: 0
                    }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = (0, t_.dO)(), this.visualElement = t
                }
            }

            function t7(t, e, n) {
                return (!0 === e || e === t) && (null === n || n === t)
            }
            class t9 extends ti {
                mount() {
                    let {
                        dragControls: t
                    } = this.node.getProps();
                    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || tl.Z
                }
                unmount() {
                    this.removeGroupControls(), this.removeListeners()
                }
                constructor(t) {
                    super(t), this.removeGroupControls = tl.Z, this.removeListeners = tl.Z, this.controls = new t5(t)
                }
            }
            let t8 = t => (e, n) => {
                t && H.Wi.update(() => t(e, n))
            };
            class t4 extends ti {
                onPointerDown(t) {
                    this.session = new tR(t, this.createPanHandlers(), {
                        transformPagePoint: this.node.getTransformPagePoint(),
                        contextWindow: t2(this.node)
                    })
                }
                createPanHandlers() {
                    let {
                        onPanSessionStart: t,
                        onPanStart: e,
                        onPan: n,
                        onPanEnd: i
                    } = this.node.getProps();
                    return {
                        onSessionStart: t8(t),
                        onStart: t8(e),
                        onMove: n,
                        onEnd: (t, e) => {
                            delete this.session, i && H.Wi.update(() => i(t, e))
                        }
                    }
                }
                mount() {
                    this.removePointerDownListener = _(this.node.current, "pointerdown", t => this.onPointerDown(t))
                }
                update() {
                    this.session && this.session.updateHandlers(this.createPanHandlers())
                }
                unmount() {
                    this.removePointerDownListener(), this.session && this.session.end()
                }
                constructor() {
                    super(...arguments), this.removePointerDownListener = tl.Z
                }
            }
            let t6 = {
                hasAnimatedSinceResize: !0,
                hasEverUpdated: !1
            };

            function et(t, e) {
                return e.max === e.min ? 0 : t / (e.max - e.min) * 100
            }
            let ee = {
                correct: (t, e) => {
                    if (!e.target) return t;
                    if ("string" == typeof t) {
                        if (!t0.px.test(t)) return t;
                        t = parseFloat(t)
                    }
                    let n = et(t, e.target.x),
                        i = et(t, e.target.y);
                    return "".concat(n, "% ").concat(i, "%")
                }
            };
            var en = n(75007),
                ei = n(93312);
            class er extends r.Component {
                componentDidMount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: n,
                        layoutId: i
                    } = this.props, {
                        projection: r
                    } = t;
                    (0, ei.B)(es), r && (e.group && e.group.add(r), n && n.register && i && n.register(r), r.root.didUpdate(), r.addEventListener("animationComplete", () => {
                        this.safeToRemove()
                    }), r.setOptions({ ...r.options,
                        onExitComplete: () => this.safeToRemove()
                    })), t6.hasEverUpdated = !0
                }
                getSnapshotBeforeUpdate(t) {
                    let {
                        layoutDependency: e,
                        visualElement: n,
                        drag: i,
                        isPresent: r
                    } = this.props, o = n.projection;
                    return o && (o.isPresent = r, i || t.layoutDependency !== e || void 0 === e ? o.willUpdate() : this.safeToRemove(), t.isPresent === r || (r ? o.promote() : o.relegate() || H.Wi.postRender(() => {
                        let t = o.getStack();
                        t && t.members.length || this.safeToRemove()
                    }))), null
                }
                componentDidUpdate() {
                    let {
                        projection: t
                    } = this.props.visualElement;
                    t && (t.root.didUpdate(), c.postRender(() => {
                        !t.currentAnimation && t.isLead() && this.safeToRemove()
                    }))
                }
                componentWillUnmount() {
                    let {
                        visualElement: t,
                        layoutGroup: e,
                        switchLayoutGroup: n
                    } = this.props, {
                        projection: i
                    } = t;
                    i && (i.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(i), n && n.deregister && n.deregister(i))
                }
                safeToRemove() {
                    let {
                        safeToRemove: t
                    } = this.props;
                    t && t()
                }
                render() {
                    return null
                }
            }

            function eo(t) {
                let [e, n] = function() {
                    let t = (0, r.useContext)(a.O);
                    if (null === t) return [!0, null];
                    let {
                        isPresent: e,
                        onExitComplete: n,
                        register: i
                    } = t, o = (0, r.useId)();
                    return (0, r.useEffect)(() => i(o), []), !e && n ? [!1, () => n && n(o)] : [!0]
                }(), i = (0, r.useContext)(x.p);
                return r.createElement(er, { ...t,
                    layoutGroup: i,
                    switchLayoutGroup: (0, r.useContext)(P),
                    isPresent: e,
                    safeToRemove: n
                })
            }
            let es = {
                borderRadius: { ...ee,
                    applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
                },
                borderTopLeftRadius: ee,
                borderTopRightRadius: ee,
                borderBottomLeftRadius: ee,
                borderBottomRightRadius: ee,
                boxShadow: {
                    correct: (t, e) => {
                        let {
                            treeScale: n,
                            projectionDelta: i
                        } = e, r = en.P.parse(t);
                        if (r.length > 5) return t;
                        let o = en.P.createTransformer(t),
                            s = "number" != typeof r[0] ? 1 : 0,
                            a = i.x.scale * n.x,
                            l = i.y.scale * n.y;
                        r[0 + s] /= a, r[1 + s] /= l;
                        let u = (0, tO.t)(a, l, .5);
                        return "number" == typeof r[2 + s] && (r[2 + s] /= u), "number" == typeof r[3 + s] && (r[3 + s] /= u), o(r)
                    }
                }
            };
            var ea = n(41839),
                el = n(86800);
            let eu = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
                eh = eu.length,
                ec = t => "string" == typeof t ? parseFloat(t) : t,
                ed = t => "number" == typeof t || t0.px.test(t);

            function ef(t, e) {
                return void 0 !== t[e] ? t[e] : t.borderRadius
            }
            let ep = ev(0, .5, el.Bn),
                em = ev(.5, .95, tl.Z);

            function ev(t, e, n) {
                return i => i < t ? 0 : i > e ? 1 : n((0, tB.Y)(t, e, i))
            }

            function eg(t, e) {
                t.min = e.min, t.max = e.max
            }

            function ey(t, e) {
                eg(t.x, e.x), eg(t.y, e.y)
            }
            var ex = n(22206);

            function eP(t, e, n, i, r) {
                return t -= e, t = (0, ex.q2)(t, 1 / n, i), void 0 !== r && (t = (0, ex.q2)(t, 1 / r, i)), t
            }

            function ew(t, e, n, i, r) {
                let [o, s, a] = n;
                ! function(t) {
                    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .5,
                        r = arguments.length > 4 ? arguments[4] : void 0,
                        o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : t,
                        s = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : t;
                    if (t0.aQ.test(e) && (e = parseFloat(e), e = (0, tO.t)(s.min, s.max, e / 100) - s.min), "number" != typeof e) return;
                    let a = (0, tO.t)(o.min, o.max, i);
                    t === o && (a -= e), t.min = eP(t.min, e, n, a, r), t.max = eP(t.max, e, n, a, r)
                }(t, e[o], e[s], e[a], e.scale, i, r)
            }
            let eb = ["x", "scaleX", "originX"],
                eA = ["y", "scaleY", "originY"];

            function eT(t, e, n, i) {
                ew(t.x, e, eb, n ? n.x : void 0, i ? i.x : void 0), ew(t.y, e, eA, n ? n.y : void 0, i ? i.y : void 0)
            }
            var eS = n(19966);

            function eV(t) {
                return 0 === t.translate && 1 === t.scale
            }

            function eE(t) {
                return eV(t.x) && eV(t.y)
            }

            function eC(t, e) {
                return Math.round(t.x.min) === Math.round(e.x.min) && Math.round(t.x.max) === Math.round(e.x.max) && Math.round(t.y.min) === Math.round(e.y.min) && Math.round(t.y.max) === Math.round(e.y.max)
            }

            function eM(t) {
                return tW(t.x) / tW(t.y)
            }
            var eD = n(79716);
            class eR {
                add(t) {
                    (0, eD.y4)(this.members, t), t.scheduleRender()
                }
                remove(t) {
                    if ((0, eD.cl)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                        let t = this.members[this.members.length - 1];
                        t && this.promote(t)
                    }
                }
                relegate(t) {
                    let e;
                    let n = this.members.findIndex(e => t === e);
                    if (0 === n) return !1;
                    for (let t = n; t >= 0; t--) {
                        let n = this.members[t];
                        if (!1 !== n.isPresent) {
                            e = n;
                            break
                        }
                    }
                    return !!e && (this.promote(e), !0)
                }
                promote(t, e) {
                    let n = this.lead;
                    if (t !== n && (this.prevLead = n, this.lead = t, t.show(), n)) {
                        n.instance && n.scheduleRender(), t.scheduleRender(), t.resumeFrom = n, e && (t.resumeFrom.preserveOpacity = !0), n.snapshot && (t.snapshot = n.snapshot, t.snapshot.latestValues = n.animationValues || n.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
                        let {
                            crossfade: i
                        } = t.options;
                        !1 === i && n.hide()
                    }
                }
                exitAnimationComplete() {
                    this.members.forEach(t => {
                        let {
                            options: e,
                            resumingFrom: n
                        } = t;
                        e.onExitComplete && e.onExitComplete(), n && n.options.onExitComplete && n.options.onExitComplete()
                    })
                }
                scheduleRender() {
                    this.members.forEach(t => {
                        t.instance && t.scheduleRender(!1)
                    })
                }
                removeLeadSnapshot() {
                    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
                }
                constructor() {
                    this.members = []
                }
            }

            function eL(t, e, n) {
                let i = "",
                    r = t.x.translate / e.x,
                    o = t.y.translate / e.y;
                if ((r || o) && (i = "translate3d(".concat(r, "px, ").concat(o, "px, 0) ")), (1 !== e.x || 1 !== e.y) && (i += "scale(".concat(1 / e.x, ", ").concat(1 / e.y, ") ")), n) {
                    let {
                        rotate: t,
                        rotateX: e,
                        rotateY: r
                    } = n;
                    t && (i += "rotate(".concat(t, "deg) ")), e && (i += "rotateX(".concat(e, "deg) ")), r && (i += "rotateY(".concat(r, "deg) "))
                }
                let s = t.x.scale * e.x,
                    a = t.y.scale * e.y;
                return (1 !== s || 1 !== a) && (i += "scale(".concat(s, ", ").concat(a, ")")), i || "none"
            }
            var ek = n(95947);
            let ej = (t, e) => t.depth - e.depth;
            class eF {
                add(t) {
                    (0, eD.y4)(this.children, t), this.isDirty = !0
                }
                remove(t) {
                    (0, eD.cl)(this.children, t), this.isDirty = !0
                }
                forEach(t) {
                    this.isDirty && this.children.sort(ej), this.isDirty = !1, this.children.forEach(t)
                }
                constructor() {
                    this.children = [], this.isDirty = !1
                }
            }
            var eB = n(96400),
                eO = n(82251),
                eW = n(98744);
            let eI = ["", "X", "Y", "Z"],
                eU = {
                    visibility: "hidden"
                },
                eN = 0,
                ez = {
                    type: "projectionFrame",
                    totalNodes: 0,
                    resolvedTargetDeltas: 0,
                    recalculatedProjection: 0
                };

            function eH(t) {
                let {
                    attachResizeListener: e,
                    defaultParent: n,
                    measureScroll: i,
                    checkIsScrollRoot: r,
                    resetTransform: o
                } = t;
                return class {
                    addEventListener(t, e) {
                        return this.eventHandlers.has(t) || this.eventHandlers.set(t, new ea.L), this.eventHandlers.get(t).add(e)
                    }
                    notifyListeners(t) {
                        for (var e = arguments.length, n = Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) n[i - 1] = arguments[i];
                        let r = this.eventHandlers.get(t);
                        r && r.notify(...n)
                    }
                    hasListeners(t) {
                        return this.eventHandlers.has(t)
                    }
                    mount(t) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.root.hasTreeAnimated;
                        if (this.instance) return;
                        this.isSVG = (0, eO.v)(t), this.instance = t;
                        let {
                            layoutId: i,
                            layout: r,
                            visualElement: o
                        } = this.options;
                        if (o && !o.current && o.mount(t), this.root.nodes.add(this), this.parent && this.parent.children.add(this), n && (r || i) && (this.isLayoutDirty = !0), e) {
                            let n;
                            let i = () => this.root.updateBlockedByResize = !1;
                            e(t, () => {
                                this.root.updateBlockedByResize = !0, n && n(), n = function(t, e) {
                                    let n = eB.X.now(),
                                        i = r => {
                                            let {
                                                timestamp: o
                                            } = r, s = o - n;
                                            s >= e && ((0, H.Pn)(i), t(s - e))
                                        };
                                    return H.Wi.read(i, !0), () => (0, H.Pn)(i)
                                }(i, 250), t6.hasAnimatedSinceResize && (t6.hasAnimatedSinceResize = !1, this.nodes.forEach(eK))
                            })
                        }
                        i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && o && (i || r) && this.addEventListener("didUpdate", t => {
                            let {
                                delta: e,
                                hasLayoutChanged: n,
                                hasRelativeTargetChanged: i,
                                layout: r
                            } = t;
                            if (this.isTreeAnimationBlocked()) {
                                this.target = void 0, this.relativeTarget = void 0;
                                return
                            }
                            let s = this.options.transition || o.getDefaultTransition() || e9,
                                {
                                    onLayoutAnimationStart: a,
                                    onLayoutAnimationComplete: l
                                } = o.getProps(),
                                u = !this.targetLayout || !eC(this.targetLayout, r) || i,
                                h = !n && i;
                            if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || h || n && (u || !this.currentAnimation)) {
                                this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(e, h);
                                let t = { ...(0, eS.e)(s, "layout"),
                                    onPlay: a,
                                    onComplete: l
                                };
                                (o.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t)
                            } else n || eK(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                            this.targetLayout = r
                        })
                    }
                    unmount() {
                        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                        let t = this.getStack();
                        t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, (0, H.Pn)(this.updateProjection)
                    }
                    blockUpdate() {
                        this.updateManuallyBlocked = !0
                    }
                    unblockUpdate() {
                        this.updateManuallyBlocked = !1
                    }
                    isUpdateBlocked() {
                        return this.updateManuallyBlocked || this.updateBlockedByResize
                    }
                    isTreeAnimationBlocked() {
                        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
                    }
                    startUpdate() {
                        !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(e1), this.animationId++)
                    }
                    getTransformTemplate() {
                        let {
                            visualElement: t
                        } = this.options;
                        return t && t.getProps().transformTemplate
                    }
                    willUpdate() {
                        let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                        if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                            this.options.onExitComplete && this.options.onExitComplete();
                            return
                        }
                        if (this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                        this.isLayoutDirty = !0;
                        for (let t = 0; t < this.path.length; t++) {
                            let e = this.path[t];
                            e.shouldResetTransform = !0, e.updateScroll("snapshot"), e.options.layoutRoot && e.willUpdate(!1)
                        }
                        let {
                            layoutId: e,
                            layout: n
                        } = this.options;
                        if (void 0 === e && !n) return;
                        let i = this.getTransformTemplate();
                        this.prevTransformTemplateValue = i ? i(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
                    }
                    update() {
                        if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                            this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(eq);
                            return
                        }
                        this.isUpdating || this.nodes.forEach(e_), this.isUpdating = !1, window.HandoffCancelAllAnimations && window.HandoffCancelAllAnimations(), this.nodes.forEach(eJ), this.nodes.forEach(eX), this.nodes.forEach(e$), this.clearAllSnapshots();
                        let t = eB.X.now();
                        H.frameData.delta = (0, t$.u)(0, 1e3 / 60, t - H.frameData.timestamp), H.frameData.timestamp = t, H.frameData.isProcessing = !0, H.S6.update.process(H.frameData), H.S6.preRender.process(H.frameData), H.S6.render.process(H.frameData), H.frameData.isProcessing = !1
                    }
                    didUpdate() {
                        this.updateScheduled || (this.updateScheduled = !0, c.read(() => this.update()))
                    }
                    clearAllSnapshots() {
                        this.nodes.forEach(eG), this.sharedNodes.forEach(e2)
                    }
                    scheduleUpdateProjection() {
                        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, H.Wi.preRender(this.updateProjection, !1, !0))
                    }
                    scheduleCheckAfterUnmount() {
                        H.Wi.postRender(() => {
                            this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                        })
                    }
                    updateSnapshot() {
                        !this.snapshot && this.instance && (this.snapshot = this.measure())
                    }
                    updateLayout() {
                        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                        if (this.resumeFrom && !this.resumeFrom.instance)
                            for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                        let t = this.layout;
                        this.layout = this.measure(!1), this.layoutCorrected = (0, t_.dO)(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                        let {
                            visualElement: e
                        } = this.options;
                        e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
                    }
                    updateScroll() {
                        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "measure",
                            e = !!(this.options.layoutScroll && this.instance);
                        this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && (this.scroll = {
                            animationId: this.root.animationId,
                            phase: t,
                            isRoot: r(this.instance),
                            offset: i(this.instance)
                        })
                    }
                    resetTransform() {
                        if (!o) return;
                        let t = this.isLayoutDirty || this.shouldResetTransform,
                            e = this.projectionDelta && !eE(this.projectionDelta),
                            n = this.getTransformTemplate(),
                            i = n ? n(this.latestValues, "") : void 0,
                            r = i !== this.prevTransformTemplateValue;
                        t && (e || (0, ek.ud)(this.latestValues) || r) && (o(this.instance, i), this.shouldResetTransform = !1, this.scheduleRender())
                    }
                    measure() {
                        var t;
                        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                            n = this.measurePageBox(),
                            i = this.removeElementScroll(n);
                        return e && (i = this.removeTransform(i)), e6((t = i).x), e6(t.y), {
                            animationId: this.root.animationId,
                            measuredBox: n,
                            layoutBox: i,
                            latestValues: {},
                            source: this.id
                        }
                    }
                    measurePageBox() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return (0, t_.dO)();
                        let e = t.measureViewportBox(),
                            {
                                scroll: n
                            } = this.root;
                        return n && ((0, ex.am)(e.x, n.offset.x), (0, ex.am)(e.y, n.offset.y)), e
                    }
                    removeElementScroll(t) {
                        let e = (0, t_.dO)();
                        ey(e, t);
                        for (let n = 0; n < this.path.length; n++) {
                            let i = this.path[n],
                                {
                                    scroll: r,
                                    options: o
                                } = i;
                            if (i !== this.root && r && o.layoutScroll) {
                                if (r.isRoot) {
                                    ey(e, t);
                                    let {
                                        scroll: n
                                    } = this.root;
                                    n && ((0, ex.am)(e.x, -n.offset.x), (0, ex.am)(e.y, -n.offset.y))
                                }(0, ex.am)(e.x, r.offset.x), (0, ex.am)(e.y, r.offset.y)
                            }
                        }
                        return e
                    }
                    applyTransform(t) {
                        let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                            n = (0, t_.dO)();
                        ey(n, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let i = this.path[t];
                            !e && i.options.layoutScroll && i.scroll && i !== i.root && (0, ex.D2)(n, {
                                x: -i.scroll.offset.x,
                                y: -i.scroll.offset.y
                            }), (0, ek.ud)(i.latestValues) && (0, ex.D2)(n, i.latestValues)
                        }
                        return (0, ek.ud)(this.latestValues) && (0, ex.D2)(n, this.latestValues), n
                    }
                    removeTransform(t) {
                        let e = (0, t_.dO)();
                        ey(e, t);
                        for (let t = 0; t < this.path.length; t++) {
                            let n = this.path[t];
                            if (!n.instance || !(0, ek.ud)(n.latestValues)) continue;
                            (0, ek.Lj)(n.latestValues) && n.updateSnapshot();
                            let i = (0, t_.dO)();
                            ey(i, n.measurePageBox()), eT(e, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, i)
                        }
                        return (0, ek.ud)(this.latestValues) && eT(e, this.latestValues), e
                    }
                    setTargetDelta(t) {
                        this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
                    }
                    setOptions(t) {
                        this.options = { ...this.options,
                            ...t,
                            crossfade: void 0 === t.crossfade || t.crossfade
                        }
                    }
                    clearMeasurements() {
                        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
                    }
                    forceRelativeParentToResolveTarget() {
                        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== H.frameData.timestamp && this.relativeParent.resolveTargetDelta(!0)
                    }
                    resolveTargetDelta() {
                        var t, e, n, i;
                        let r = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                            o = this.getLead();
                        this.isProjectionDirty || (this.isProjectionDirty = o.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = o.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = o.isSharedProjectionDirty);
                        let s = !!this.resumingFrom || this !== o;
                        if (!(r || s && this.isSharedProjectionDirty || this.isProjectionDirty || (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty) || this.attemptToResolveRelativeTarget)) return;
                        let {
                            layout: a,
                            layoutId: l
                        } = this.options;
                        if (this.layout && (a || l)) {
                            if (this.resolvedRelativeTargetAt = H.frameData.timestamp, !this.targetDelta && !this.relativeTarget) {
                                let t = this.getClosestProjectingParent();
                                t && t.layout && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, t_.dO)(), this.relativeTargetOrigin = (0, t_.dO)(), tX(this.relativeTargetOrigin, this.layout.layoutBox, t.layout.layoutBox), ey(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                            }
                            if (this.relativeTarget || this.targetDelta) {
                                if ((this.target || (this.target = (0, t_.dO)(), this.targetWithTransforms = (0, t_.dO)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) ? (this.forceRelativeParentToResolveTarget(), e = this.target, n = this.relativeTarget, i = this.relativeParent.target, tz(e.x, n.x, i.x), tz(e.y, n.y, i.y)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : ey(this.target, this.layout.layoutBox), (0, ex.o2)(this.target, this.targetDelta)) : ey(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
                                    this.attemptToResolveRelativeTarget = !1;
                                    let t = this.getClosestProjectingParent();
                                    t && !!t.resumingFrom == !!this.resumingFrom && !t.options.layoutScroll && t.target && 1 !== this.animationProgress ? (this.relativeParent = t, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, t_.dO)(), this.relativeTargetOrigin = (0, t_.dO)(), tX(this.relativeTargetOrigin, this.target, t.target), ey(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                                }
                                ez.resolvedTargetDeltas++
                            }
                        }
                    }
                    getClosestProjectingParent() {
                        return !this.parent || (0, ek.Lj)(this.parent.latestValues) || (0, ek.D_)(this.parent.latestValues) ? void 0 : this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
                    }
                    isProjecting() {
                        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
                    }
                    calcProjection() {
                        var t;
                        let e = this.getLead(),
                            n = !!this.resumingFrom || this !== e,
                            i = !0;
                        if ((this.isProjectionDirty || (null === (t = this.parent) || void 0 === t ? void 0 : t.isProjectionDirty)) && (i = !1), n && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === H.frameData.timestamp && (i = !1), i) return;
                        let {
                            layout: r,
                            layoutId: o
                        } = this.options;
                        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || o)) return;
                        ey(this.layoutCorrected, this.layout.layoutBox);
                        let s = this.treeScale.x,
                            a = this.treeScale.y;
                        (0, ex.YY)(this.layoutCorrected, this.treeScale, this.path, n), e.layout && !e.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (e.target = e.layout.layoutBox, e.targetWithTransforms = (0, t_.dO)());
                        let {
                            target: l
                        } = e;
                        if (!l) {
                            this.projectionTransform && (this.projectionDelta = (0, t_.wc)(), this.projectionTransform = "none", this.scheduleRender());
                            return
                        }
                        this.projectionDelta || (this.projectionDelta = (0, t_.wc)(), this.projectionDeltaWithTransform = (0, t_.wc)());
                        let u = this.projectionTransform;
                        tN(this.projectionDelta, this.layoutCorrected, l, this.latestValues), this.projectionTransform = eL(this.projectionDelta, this.treeScale), (this.projectionTransform !== u || this.treeScale.x !== s || this.treeScale.y !== a) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l)), ez.recalculatedProjection++
                    }
                    hide() {
                        this.isVisible = !1
                    }
                    show() {
                        this.isVisible = !0
                    }
                    scheduleRender() {
                        let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
                        if (this.options.scheduleRender && this.options.scheduleRender(), t) {
                            let t = this.getStack();
                            t && t.scheduleRender()
                        }
                        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
                    }
                    setAnimationOrigin(t) {
                        let e, n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                            i = this.snapshot,
                            r = i ? i.latestValues : {},
                            o = { ...this.latestValues
                            },
                            s = (0, t_.wc)();
                        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !n;
                        let a = (0, t_.dO)(),
                            l = (i ? i.source : void 0) !== (this.layout ? this.layout.source : void 0),
                            u = this.getStack(),
                            h = !u || u.members.length <= 1,
                            c = !!(l && !h && !0 === this.options.crossfade && !this.path.some(e7));
                        this.animationProgress = 0, this.mixTargetDelta = n => {
                            let i = n / 1e3;
                            if (e3(s.x, t.x, i), e3(s.y, t.y, i), this.setTargetDelta(s), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                                var u, d, f, p;
                                tX(a, this.layout.layoutBox, this.relativeParent.layout.layoutBox), f = this.relativeTarget, p = this.relativeTargetOrigin, e5(f.x, p.x, a.x, i), e5(f.y, p.y, a.y, i), e && (u = this.relativeTarget, d = e, u.x.min === d.x.min && u.x.max === d.x.max && u.y.min === d.y.min && u.y.max === d.y.max) && (this.isProjectionDirty = !1), e || (e = (0, t_.dO)()), ey(e, this.relativeTarget)
                            }
                            l && (this.animationValues = o, function(t, e, n, i, r, o) {
                                r ? (t.opacity = (0, tO.t)(0, void 0 !== n.opacity ? n.opacity : 1, ep(i)), t.opacityExit = (0, tO.t)(void 0 !== e.opacity ? e.opacity : 1, 0, em(i))) : o && (t.opacity = (0, tO.t)(void 0 !== e.opacity ? e.opacity : 1, void 0 !== n.opacity ? n.opacity : 1, i));
                                for (let r = 0; r < eh; r++) {
                                    let o = "border".concat(eu[r], "Radius"),
                                        s = ef(e, o),
                                        a = ef(n, o);
                                    (void 0 !== s || void 0 !== a) && (s || (s = 0), a || (a = 0), 0 === s || 0 === a || ed(s) === ed(a) ? (t[o] = Math.max((0, tO.t)(ec(s), ec(a), i), 0), (t0.aQ.test(a) || t0.aQ.test(s)) && (t[o] += "%")) : t[o] = a)
                                }(e.rotate || n.rotate) && (t.rotate = (0, tO.t)(e.rotate || 0, n.rotate || 0, i))
                            }(o, r, this.latestValues, i, c, h)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = i
                        }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
                    }
                    startAnimation(t) {
                        this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && ((0, H.Pn)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = H.Wi.update(() => {
                            t6.hasAnimatedSinceResize = !0, this.currentAnimation = (0, eW.D)(0, 1e3, { ...t,
                                onUpdate: e => {
                                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                                },
                                onComplete: () => {
                                    t.onComplete && t.onComplete(), this.completeAnimation()
                                }
                            }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                        })
                    }
                    completeAnimation() {
                        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                        let t = this.getStack();
                        t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
                    }
                    finishAnimation() {
                        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
                    }
                    applyTransformsToTarget() {
                        let t = this.getLead(),
                            {
                                targetWithTransforms: e,
                                target: n,
                                layout: i,
                                latestValues: r
                            } = t;
                        if (e && n && i) {
                            if (this !== t && this.layout && i && nt(this.options.animationType, this.layout.layoutBox, i.layoutBox)) {
                                n = this.target || (0, t_.dO)();
                                let e = tW(this.layout.layoutBox.x);
                                n.x.min = t.target.x.min, n.x.max = n.x.min + e;
                                let i = tW(this.layout.layoutBox.y);
                                n.y.min = t.target.y.min, n.y.max = n.y.min + i
                            }
                            ey(e, n), (0, ex.D2)(e, r), tN(this.projectionDeltaWithTransform, this.layoutCorrected, e, r)
                        }
                    }
                    registerSharedNode(t, e) {
                        this.sharedNodes.has(t) || this.sharedNodes.set(t, new eR), this.sharedNodes.get(t).add(e);
                        let n = e.options.initialPromotionConfig;
                        e.promote({
                            transition: n ? n.transition : void 0,
                            preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(e) : void 0
                        })
                    }
                    isLead() {
                        let t = this.getStack();
                        return !t || t.lead === this
                    }
                    getLead() {
                        var t;
                        let {
                            layoutId: e
                        } = this.options;
                        return e && (null === (t = this.getStack()) || void 0 === t ? void 0 : t.lead) || this
                    }
                    getPrevLead() {
                        var t;
                        let {
                            layoutId: e
                        } = this.options;
                        return e ? null === (t = this.getStack()) || void 0 === t ? void 0 : t.prevLead : void 0
                    }
                    getStack() {
                        let {
                            layoutId: t
                        } = this.options;
                        if (t) return this.root.sharedNodes.get(t)
                    }
                    promote() {
                        let {
                            needsReset: t,
                            transition: e,
                            preserveFollowOpacity: n
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, i = this.getStack();
                        i && i.promote(this, n), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                            transition: e
                        })
                    }
                    relegate() {
                        let t = this.getStack();
                        return !!t && t.relegate(this)
                    }
                    resetRotation() {
                        let {
                            visualElement: t
                        } = this.options;
                        if (!t) return;
                        let e = !1,
                            {
                                latestValues: n
                            } = t;
                        if ((n.rotate || n.rotateX || n.rotateY || n.rotateZ) && (e = !0), !e) return;
                        let i = {};
                        for (let e = 0; e < eI.length; e++) {
                            let r = "rotate" + eI[e];
                            n[r] && (i[r] = n[r], t.setStaticValue(r, 0))
                        }
                        for (let e in t.render(), i) t.setStaticValue(e, i[e]);
                        t.scheduleRender()
                    }
                    getProjectionStyles(t) {
                        var e, n;
                        if (!this.instance || this.isSVG) return;
                        if (!this.isVisible) return eU;
                        let i = {
                                visibility: ""
                            },
                            r = this.getTransformTemplate();
                        if (this.needsReset) return this.needsReset = !1, i.opacity = "", i.pointerEvents = N(null == t ? void 0 : t.pointerEvents) || "", i.transform = r ? r(this.latestValues, "") : "none", i;
                        let o = this.getLead();
                        if (!this.projectionDelta || !this.layout || !o.target) {
                            let e = {};
                            return this.options.layoutId && (e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e.pointerEvents = N(null == t ? void 0 : t.pointerEvents) || ""), this.hasProjected && !(0, ek.ud)(this.latestValues) && (e.transform = r ? r({}, "") : "none", this.hasProjected = !1), e
                        }
                        let s = o.animationValues || o.latestValues;
                        this.applyTransformsToTarget(), i.transform = eL(this.projectionDeltaWithTransform, this.treeScale, s), r && (i.transform = r(s, i.transform));
                        let {
                            x: a,
                            y: l
                        } = this.projectionDelta;
                        for (let t in i.transformOrigin = "".concat(100 * a.origin, "% ").concat(100 * l.origin, "% 0"), o.animationValues ? i.opacity = o === this ? null !== (n = null !== (e = s.opacity) && void 0 !== e ? e : this.latestValues.opacity) && void 0 !== n ? n : 1 : this.preserveOpacity ? this.latestValues.opacity : s.opacityExit : i.opacity = o === this ? void 0 !== s.opacity ? s.opacity : "" : void 0 !== s.opacityExit ? s.opacityExit : 0, ei.P) {
                            if (void 0 === s[t]) continue;
                            let {
                                correct: e,
                                applyTo: n
                            } = ei.P[t], r = "none" === i.transform ? s[t] : e(s[t], o);
                            if (n) {
                                let t = n.length;
                                for (let e = 0; e < t; e++) i[n[e]] = r
                            } else i[t] = r
                        }
                        return this.options.layoutId && (i.pointerEvents = o === this ? N(null == t ? void 0 : t.pointerEvents) || "" : "none"), i
                    }
                    clearSnapshot() {
                        this.resumeFrom = this.snapshot = void 0
                    }
                    resetTree() {
                        this.root.nodes.forEach(t => {
                            var e;
                            return null === (e = t.currentAnimation) || void 0 === e ? void 0 : e.stop()
                        }), this.root.nodes.forEach(eq), this.root.sharedNodes.clear()
                    }
                    constructor(t = {}, e = null == n ? void 0 : n()) {
                        this.id = eN++, this.animationId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.treeScale = {
                            x: 1,
                            y: 1
                        }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                            this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                        }, this.updateProjection = () => {
                            this.projectionUpdateScheduled = !1, ez.totalNodes = ez.resolvedTargetDeltas = ez.recalculatedProjection = 0, this.nodes.forEach(eZ), this.nodes.forEach(eQ), this.nodes.forEach(e0), this.nodes.forEach(eY), window.MotionDebug && window.MotionDebug.record(ez)
                        }, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = e ? e.root || e : this, this.path = e ? [...e.path, e] : [], this.parent = e, this.depth = e ? e.depth + 1 : 0;
                        for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                        this.root === this && (this.nodes = new eF)
                    }
                }
            }

            function eX(t) {
                t.updateLayout()
            }

            function e$(t) {
                var e;
                let n = (null === (e = t.resumeFrom) || void 0 === e ? void 0 : e.snapshot) || t.snapshot;
                if (t.isLead() && t.layout && n && t.hasListeners("didUpdate")) {
                    let {
                        layoutBox: e,
                        measuredBox: i
                    } = t.layout, {
                        animationType: r
                    } = t.options, o = n.source !== t.layout.source;
                    "size" === r ? tJ(t => {
                        let i = o ? n.measuredBox[t] : n.layoutBox[t],
                            r = tW(i);
                        i.min = e[t].min, i.max = i.min + r
                    }) : nt(r, n.layoutBox, e) && tJ(i => {
                        let r = o ? n.measuredBox[i] : n.layoutBox[i],
                            s = tW(e[i]);
                        r.max = r.min + s, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[i].max = t.relativeTarget[i].min + s)
                    });
                    let s = (0, t_.wc)();
                    tN(s, e, n.layoutBox);
                    let a = (0, t_.wc)();
                    o ? tN(a, t.applyTransform(i, !0), n.measuredBox) : tN(a, e, n.layoutBox);
                    let l = !eE(s),
                        u = !1;
                    if (!t.resumeFrom) {
                        let i = t.getClosestProjectingParent();
                        if (i && !i.resumeFrom) {
                            let {
                                snapshot: r,
                                layout: o
                            } = i;
                            if (r && o) {
                                let s = (0, t_.dO)();
                                tX(s, n.layoutBox, r.layoutBox);
                                let a = (0, t_.dO)();
                                tX(a, e, o.layoutBox), eC(s, a) || (u = !0), i.options.layoutRoot && (t.relativeTarget = a, t.relativeTargetOrigin = s, t.relativeParent = i)
                            }
                        }
                    }
                    t.notifyListeners("didUpdate", {
                        layout: e,
                        snapshot: n,
                        delta: a,
                        layoutDelta: s,
                        hasLayoutChanged: l,
                        hasRelativeTargetChanged: u
                    })
                } else if (t.isLead()) {
                    let {
                        onExitComplete: e
                    } = t.options;
                    e && e()
                }
                t.options.transition = void 0
            }

            function eZ(t) {
                ez.totalNodes++, t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
            }

            function eY(t) {
                t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
            }

            function eG(t) {
                t.clearSnapshot()
            }

            function eq(t) {
                t.clearMeasurements()
            }

            function e_(t) {
                t.isLayoutDirty = !1
            }

            function eJ(t) {
                let {
                    visualElement: e
                } = t.options;
                e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
            }

            function eK(t) {
                t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
            }

            function eQ(t) {
                t.resolveTargetDelta()
            }

            function e0(t) {
                t.calcProjection()
            }

            function e1(t) {
                t.resetRotation()
            }

            function e2(t) {
                t.removeLeadSnapshot()
            }

            function e3(t, e, n) {
                t.translate = (0, tO.t)(e.translate, 0, n), t.scale = (0, tO.t)(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint
            }

            function e5(t, e, n, i) {
                t.min = (0, tO.t)(e.min, n.min, i), t.max = (0, tO.t)(e.max, n.max, i)
            }

            function e7(t) {
                return t.animationValues && void 0 !== t.animationValues.opacityExit
            }
            let e9 = {
                    duration: .45,
                    ease: [.4, 0, .1, 1]
                },
                e8 = t => "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
                e4 = e8("applewebkit/") && !e8("chrome/") ? Math.round : tl.Z;

            function e6(t) {
                t.min = e4(t.min), t.max = e4(t.max)
            }

            function nt(t, e, n) {
                return "position" === t || "preserve-aspect" === t && !tI(eM(e), eM(n), .2)
            }
            let ne = eH({
                    attachResizeListener: (t, e) => Z(t, "resize", e),
                    measureScroll: () => ({
                        x: document.documentElement.scrollLeft || document.body.scrollLeft,
                        y: document.documentElement.scrollTop || document.body.scrollTop
                    }),
                    checkIsScrollRoot: () => !0
                }),
                nn = {
                    current: void 0
                },
                ni = eH({
                    measureScroll: t => ({
                        x: t.scrollLeft,
                        y: t.scrollTop
                    }),
                    defaultParent: () => {
                        if (!nn.current) {
                            let t = new ne({});
                            t.mount(window), t.setOptions({
                                layoutScroll: !0
                            }), nn.current = t
                        }
                        return nn.current
                    },
                    resetTransform: (t, e) => {
                        t.style.transform = void 0 !== e ? e : "none"
                    },
                    checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
                });
            var nr = n(18288),
                no = n(19930);
            let ns = (t, e) => A(t) ? new no.e(e, {
                    enableHardwareAcceleration: !1
                }) : new nr.W(e, {
                    enableHardwareAcceleration: !0
                }),
                na = {
                    animation: {
                        Feature: tS
                    },
                    exit: {
                        Feature: tE
                    },
                    inView: {
                        Feature: tv
                    },
                    tap: {
                        Feature: th
                    },
                    focus: {
                        Feature: ts
                    },
                    hover: {
                        Feature: to
                    },
                    pan: {
                        Feature: t4
                    },
                    drag: {
                        Feature: t9,
                        ProjectionNode: ni,
                        MeasureLayout: eo
                    },
                    layout: {
                        ProjectionNode: ni,
                        MeasureLayout: eo
                    }
                },
                nl = function(t) {
                    function e(e) {
                        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        return function(t) {
                            let {
                                preloadedFeatures: e,
                                createVisualElement: n,
                                useRender: i,
                                useVisualState: d,
                                Component: b
                            } = t;
                            e && function(t) {
                                for (let e in t) g.A[e] = { ...g.A[e],
                                    ...t[e]
                                }
                            }(e);
                            let A = (0, r.forwardRef)(function(t, g) {
                                var w;
                                let A;
                                let T = { ...(0, r.useContext)(o._),
                                        ...t,
                                        layoutId: function(t) {
                                            let {
                                                layoutId: e
                                            } = t, n = (0, r.useContext)(x.p).id;
                                            return n && void 0 !== e ? n + "-" + e : e
                                        }(t)
                                    },
                                    {
                                        isStatic: S
                                    } = T,
                                    V = function(t) {
                                        let {
                                            initial: e,
                                            animate: n
                                        } = function(t, e) {
                                            if ((0, m.G)(t)) {
                                                let {
                                                    initial: e,
                                                    animate: n
                                                } = t;
                                                return {
                                                    initial: !1 === e || (0, p.$)(e) ? e : void 0,
                                                    animate: (0, p.$)(n) ? n : void 0
                                                }
                                            }
                                            return !1 !== t.inherit ? e : {}
                                        }(t, (0, r.useContext)(s));
                                        return (0, r.useMemo)(() => ({
                                            initial: e,
                                            animate: n
                                        }), [v(e), v(n)])
                                    }(t),
                                    E = d(t, S);
                                if (!S && y.j) {
                                    V.visualElement = function(t, e, n, i) {
                                        let {
                                            visualElement: d
                                        } = (0, r.useContext)(s), f = (0, r.useContext)(u), p = (0, r.useContext)(a.O), m = (0, r.useContext)(o._).reducedMotion, v = (0, r.useRef)();
                                        i = i || f.renderer, !v.current && i && (v.current = i(t, {
                                            visualState: e,
                                            parent: d,
                                            props: n,
                                            presenceContext: p,
                                            blockInitialAnimation: !!p && !1 === p.initial,
                                            reducedMotionConfig: m
                                        }));
                                        let g = v.current;
                                        (0, r.useInsertionEffect)(() => {
                                            g && g.update(n, p)
                                        });
                                        let y = (0, r.useRef)(!!(n[h.M] && !window.HandoffComplete));
                                        return (0, l.L)(() => {
                                            g && (c.postRender(g.render), y.current && g.animationState && g.animationState.animateChanges())
                                        }), (0, r.useEffect)(() => {
                                            g && (g.updateFeatures(), !y.current && g.animationState && g.animationState.animateChanges(), y.current && (y.current = !1, window.HandoffComplete = !0))
                                        }), g
                                    }(b, E, T, n);
                                    let t = (0, r.useContext)(P),
                                        i = (0, r.useContext)(u).strict;
                                    V.visualElement && (A = V.visualElement.loadFeatures(T, i, e, t))
                                }
                                return r.createElement(s.Provider, {
                                    value: V
                                }, A && V.visualElement ? r.createElement(A, {
                                    visualElement: V.visualElement,
                                    ...T
                                }) : null, i(b, t, (w = V.visualElement, (0, r.useCallback)(t => {
                                    t && E.mount && E.mount(t), w && (t ? w.mount(t) : w.unmount()), g && ("function" == typeof g ? g(t) : (0, f.I)(g) && (g.current = t))
                                }, [w])), E, S, V.visualElement))
                            });
                            return A[w] = b, A
                        }(t(e, n))
                    }
                    if ("undefined" == typeof Proxy) return e;
                    let n = new Map;
                    return new Proxy(e, {
                        get: (t, i) => (n.has(i) || n.set(i, e(i)), n.get(i))
                    })
                }((t, e) => (function(t, e, n, i) {
                    let {
                        forwardMotionProps: o = !1
                    } = e;
                    return { ...A(t) ? X : $,
                        preloadedFeatures: n,
                        useRender: function() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                            return (e, n, i, o, s) => {
                                let {
                                    latestValues: a
                                } = o, l = (A(e) ? function(t, e, n, i) {
                                    let o = (0, r.useMemo)(() => {
                                        let n = k();
                                        return (0, L.i)(n, e, {
                                            enableHardwareAcceleration: !1
                                        }, (0, j.a)(i), t.transformTemplate), { ...n.attrs,
                                            style: { ...n.style
                                            }
                                        }
                                    }, [e]);
                                    if (t.style) {
                                        let e = {};
                                        C(e, t.style, t), o.style = { ...e,
                                            ...o.style
                                        }
                                    }
                                    return o
                                } : function(t, e, n) {
                                    let i = {},
                                        o = function(t, e, n) {
                                            let i = t.style || {},
                                                o = {};
                                            return C(o, i, t), Object.assign(o, function(t, e, n) {
                                                let {
                                                    transformTemplate: i
                                                } = t;
                                                return (0, r.useMemo)(() => {
                                                    let t = E();
                                                    return (0, V.r)(t, e, {
                                                        enableHardwareAcceleration: !n
                                                    }, i), Object.assign({}, t.vars, t.style)
                                                }, [e])
                                            }(t, e, n)), o
                                        }(t, e, n);
                                    return t.drag && !1 !== t.dragListener && (i.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = !0 === t.drag ? "none" : "pan-".concat("x" === t.drag ? "y" : "x")), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (i.tabIndex = 0), i.style = o, i
                                })(n, a, s, e), u = function(t, e, n) {
                                    let i = {};
                                    for (let r in t)("values" !== r || "object" != typeof t.values) && (R(r) || !0 === n && D(r) || !e && !D(r) || t.draggable && r.startsWith("onDrag")) && (i[r] = t[r]);
                                    return i
                                }(n, "string" == typeof e, t), h = e !== r.Fragment ? { ...u,
                                    ...l,
                                    ref: i
                                } : {}, {
                                    children: c
                                } = n, d = (0, r.useMemo)(() => (0, S.i)(c) ? c.get() : c, [c]);
                                return (0, r.createElement)(e, { ...h,
                                    children: d
                                })
                            }
                        }(o),
                        createVisualElement: i,
                        Component: t
                    }
                })(t, e, na, ns))
        },
        37558: function(t, e, n) {
            n.d(e, {
                D: function() {
                    return i
                }
            });
            let i = t => t.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()
        },
        49068: function(t, e, n) {
            n.d(e, {
                f: function() {
                    return r
                },
                t: function() {
                    return s
                }
            });
            let i = t => e => "string" == typeof e && e.startsWith(t),
                r = i("--"),
                o = i("var(--"),
                s = t => !!o(t) && a.test(t.split("/*")[0].trim()),
                a = /var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)$/i
        },
        82251: function(t, e, n) {
            n.d(e, {
                v: function() {
                    return i
                }
            });

            function i(t) {
                return t instanceof SVGElement && "svg" !== t.tagName
            }
        },
        13517: function(t, e, n) {
            n.d(e, {
                T: function() {
                    return s
                }
            });
            var i = n(75007),
                r = n(58468),
                o = n(6808);

            function s(t, e) {
                let n = (0, o.A)(t);
                return n !== r.h && (n = i.P), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0
            }
        },
        6808: function(t, e, n) {
            n.d(e, {
                A: function() {
                    return s
                }
            });
            var i = n(37399),
                r = n(58468);
            let o = { ...n(79809).j,
                    color: i.$,
                    backgroundColor: i.$,
                    outlineColor: i.$,
                    fill: i.$,
                    stroke: i.$,
                    borderColor: i.$,
                    borderTopColor: i.$,
                    borderRightColor: i.$,
                    borderBottomColor: i.$,
                    borderLeftColor: i.$,
                    filter: r.h,
                    WebkitFilter: r.h
                },
                s = t => o[t]
        },
        81156: function(t, e, n) {
            n.d(e, {
                $: function() {
                    return s
                },
                C: function() {
                    return a
                }
            });
            var i = n(12739),
                r = n(44086),
                o = n(57338);
            let s = [i.Rx, r.px, r.aQ, r.RW, r.vw, r.vh, {
                    test: t => "auto" === t,
                    parse: t => t
                }],
                a = t => s.find((0, o.l)(t))
        },
        79809: function(t, e, n) {
            n.d(e, {
                j: function() {
                    return s
                }
            });
            var i = n(12739),
                r = n(44086);
            let o = { ...i.Rx,
                    transform: Math.round
                },
                s = {
                    borderWidth: r.px,
                    borderTopWidth: r.px,
                    borderRightWidth: r.px,
                    borderBottomWidth: r.px,
                    borderLeftWidth: r.px,
                    borderRadius: r.px,
                    radius: r.px,
                    borderTopLeftRadius: r.px,
                    borderTopRightRadius: r.px,
                    borderBottomRightRadius: r.px,
                    borderBottomLeftRadius: r.px,
                    width: r.px,
                    maxWidth: r.px,
                    height: r.px,
                    maxHeight: r.px,
                    size: r.px,
                    top: r.px,
                    right: r.px,
                    bottom: r.px,
                    left: r.px,
                    padding: r.px,
                    paddingTop: r.px,
                    paddingRight: r.px,
                    paddingBottom: r.px,
                    paddingLeft: r.px,
                    margin: r.px,
                    marginTop: r.px,
                    marginRight: r.px,
                    marginBottom: r.px,
                    marginLeft: r.px,
                    rotate: r.RW,
                    rotateX: r.RW,
                    rotateY: r.RW,
                    rotateZ: r.RW,
                    scale: i.bA,
                    scaleX: i.bA,
                    scaleY: i.bA,
                    scaleZ: i.bA,
                    skew: r.RW,
                    skewX: r.RW,
                    skewY: r.RW,
                    distance: r.px,
                    translateX: r.px,
                    translateY: r.px,
                    translateZ: r.px,
                    x: r.px,
                    y: r.px,
                    z: r.px,
                    perspective: r.px,
                    transformPerspective: r.px,
                    opacity: i.Fq,
                    originX: r.$C,
                    originY: r.$C,
                    originZ: r.px,
                    zIndex: o,
                    fillOpacity: i.Fq,
                    strokeOpacity: i.Fq,
                    numOctaves: o
                }
        },
        57338: function(t, e, n) {
            n.d(e, {
                l: function() {
                    return i
                }
            });
            let i = t => e => e.test(t)
        },
        18288: function(t, e, n) {
            n.d(e, {
                W: function() {
                    return d
                }
            });
            var i = n(36985),
                r = n(49068),
                o = n(94725),
                s = n(58400),
                a = n(69021),
                l = n(6808),
                u = n(92025),
                h = n(96235),
                c = n(63229);
            class d extends h.J {
                readValueFromInstance(t, e) {
                    if (o.G.has(e)) {
                        let t = (0, l.A)(e);
                        return t && t.default || 0
                    } {
                        let n = window.getComputedStyle(t),
                            i = ((0, r.f)(e) ? n.getPropertyValue(e) : n[e]) || 0;
                        return "string" == typeof i ? i.trim() : i
                    }
                }
                measureInstanceViewportBox(t, e) {
                    let {
                        transformPagePoint: n
                    } = e;
                    return (0, u.J)(t, n)
                }
                build(t, e, n, r) {
                    (0, i.r)(t, e, n, r.transformTemplate)
                }
                scrapeMotionValuesFromProps(t, e) {
                    return (0, s.U)(t, e)
                }
                handleChildMotionValue() {
                    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
                    let {
                        children: t
                    } = this.props;
                    (0, c.i)(t) && (this.childSubscription = t.on("change", t => {
                        this.current && (this.current.textContent = "".concat(t))
                    }))
                }
                renderInstance(t, e, n, i) {
                    (0, a.N)(t, e, n, i)
                }
                constructor() {
                    super(...arguments), this.type = "html"
                }
            }
        },
        36985: function(t, e, n) {
            n.d(e, {
                r: function() {
                    return u
                }
            });
            var i = n(94725);
            let r = {
                    x: "translateX",
                    y: "translateY",
                    z: "translateZ",
                    transformPerspective: "perspective"
                },
                o = i._.length;
            var s = n(49068);
            let a = (t, e) => e && "number" == typeof t ? e.transform(t) : t;
            var l = n(79809);

            function u(t, e, n, u) {
                let {
                    style: h,
                    vars: c,
                    transform: d,
                    transformOrigin: f
                } = t, p = !1, m = !1, v = !0;
                for (let t in e) {
                    let n = e[t];
                    if ((0, s.f)(t)) {
                        c[t] = n;
                        continue
                    }
                    let r = l.j[t],
                        o = a(n, r);
                    if (i.G.has(t)) {
                        if (p = !0, d[t] = o, !v) continue;
                        n !== (r.default || 0) && (v = !1)
                    } else t.startsWith("origin") ? (m = !0, f[t] = o) : h[t] = o
                }
                if (!e.transform && (p || u ? h.transform = function(t, e, n, s) {
                        let {
                            enableHardwareAcceleration: a = !0,
                            allowTransformNone: l = !0
                        } = e, u = "";
                        for (let e = 0; e < o; e++) {
                            let n = i._[e];
                            if (void 0 !== t[n]) {
                                let e = r[n] || n;
                                u += "".concat(e, "(").concat(t[n], ") ")
                            }
                        }
                        return a && !t.z && (u += "translateZ(0)"), u = u.trim(), s ? u = s(t, n ? "" : u) : l && n && (u = "none"), u
                    }(t.transform, n, v, u) : h.transform && (h.transform = "none")), m) {
                    let {
                        originX: t = "50%",
                        originY: e = "50%",
                        originZ: n = 0
                    } = f;
                    h.transformOrigin = "".concat(t, " ").concat(e, " ").concat(n)
                }
            }
        },
        69021: function(t, e, n) {
            n.d(e, {
                N: function() {
                    return i
                }
            });

            function i(t, e, n, i) {
                let {
                    style: r,
                    vars: o
                } = e;
                for (let e in Object.assign(t.style, r, i && i.getProjectionStyles(n)), o) t.style.setProperty(e, o[e])
            }
        },
        58400: function(t, e, n) {
            n.d(e, {
                U: function() {
                    return o
                }
            });
            var i = n(54738),
                r = n(63229);

            function o(t, e) {
                let {
                    style: n
                } = t, o = {};
                for (let s in n)((0, r.i)(n[s]) || e.style && (0, r.i)(e.style[s]) || (0, i.j)(s, t)) && (o[s] = n[s]);
                return o
            }
        },
        94725: function(t, e, n) {
            n.d(e, {
                G: function() {
                    return r
                },
                _: function() {
                    return i
                }
            });
            let i = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
                r = new Set(i)
        },
        35596: function(t, e, n) {
            n.d(e, {
                R: function() {
                    return i
                }
            });
            let i = new WeakMap
        },
        19930: function(t, e, n) {
            n.d(e, {
                e: function() {
                    return f
                }
            });
            var i = n(59665),
                r = n(96235),
                o = n(23917),
                s = n(37558),
                a = n(4489),
                l = n(94725),
                u = n(12814),
                h = n(6808),
                c = n(73596),
                d = n(92663);
            class f extends r.J {
                getBaseTargetFromProps(t, e) {
                    return t[e]
                }
                readValueFromInstance(t, e) {
                    if (l.G.has(e)) {
                        let t = (0, h.A)(e);
                        return t && t.default || 0
                    }
                    return e = a.s.has(e) ? e : (0, s.D)(e), t.getAttribute(e)
                }
                measureInstanceViewportBox() {
                    return (0, c.dO)()
                }
                scrapeMotionValuesFromProps(t, e) {
                    return (0, i.U)(t, e)
                }
                build(t, e, n, i) {
                    (0, o.i)(t, e, n, this.isSVGTag, i.transformTemplate)
                }
                renderInstance(t, e, n, i) {
                    (0, u.K)(t, e, n, i)
                }
                mount(t) {
                    this.isSVGTag = (0, d.a)(t.tagName), super.mount(t)
                }
                constructor() {
                    super(...arguments), this.type = "svg", this.isSVGTag = !1
                }
            }
        },
        23917: function(t, e, n) {
            n.d(e, {
                i: function() {
                    return l
                }
            });
            var i = n(36985),
                r = n(44086);

            function o(t, e, n) {
                return "string" == typeof t ? t : r.px.transform(e + n * t)
            }
            let s = {
                    offset: "stroke-dashoffset",
                    array: "stroke-dasharray"
                },
                a = {
                    offset: "strokeDashoffset",
                    array: "strokeDasharray"
                };

            function l(t, e, n, l, u) {
                let {
                    attrX: h,
                    attrY: c,
                    attrScale: d,
                    originX: f,
                    originY: p,
                    pathLength: m,
                    pathSpacing: v = 1,
                    pathOffset: g = 0,
                    ...y
                } = e;
                if ((0, i.r)(t, y, n, u), l) {
                    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
                    return
                }
                t.attrs = t.style, t.style = {};
                let {
                    attrs: x,
                    style: P,
                    dimensions: w
                } = t;
                x.transform && (w && (P.transform = x.transform), delete x.transform), w && (void 0 !== f || void 0 !== p || P.transform) && (P.transformOrigin = function(t, e, n) {
                    let i = o(e, t.x, t.width),
                        r = o(n, t.y, t.height);
                    return "".concat(i, " ").concat(r)
                }(w, void 0 !== f ? f : .5, void 0 !== p ? p : .5)), void 0 !== h && (x.x = h), void 0 !== c && (x.y = c), void 0 !== d && (x.scale = d), void 0 !== m && function(t, e) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                        o = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
                    t.pathLength = 1;
                    let l = o ? s : a;
                    t[l.offset] = r.px.transform(-i);
                    let u = r.px.transform(e),
                        h = r.px.transform(n);
                    t[l.array] = "".concat(u, " ").concat(h)
                }(x, m, v, g, !1)
            }
        },
        4489: function(t, e, n) {
            n.d(e, {
                s: function() {
                    return i
                }
            });
            let i = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
        },
        92663: function(t, e, n) {
            n.d(e, {
                a: function() {
                    return i
                }
            });
            let i = t => "string" == typeof t && "svg" === t.toLowerCase()
        },
        12814: function(t, e, n) {
            n.d(e, {
                K: function() {
                    return s
                }
            });
            var i = n(37558),
                r = n(69021),
                o = n(4489);

            function s(t, e, n, s) {
                for (let n in (0, r.N)(t, e, void 0, s), e.attrs) t.setAttribute(o.s.has(n) ? n : (0, i.D)(n), e.attrs[n])
            }
        },
        59665: function(t, e, n) {
            n.d(e, {
                U: function() {
                    return s
                }
            });
            var i = n(63229),
                r = n(58400),
                o = n(94725);

            function s(t, e) {
                let n = (0, r.U)(t, e);
                for (let r in t)((0, i.i)(t[r]) || (0, i.i)(e[r])) && (n[-1 !== o._.indexOf(r) ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r] = t[r]);
                return n
            }
        },
        72729: function(t, e, n) {
            n.d(e, {
                G: function() {
                    return s
                },
                M: function() {
                    return a
                }
            });
            var i = n(49961),
                r = n(34171),
                o = n(59306);

            function s(t) {
                return (0, i.H)(t.animate) || o.V.some(e => (0, r.$)(t[e]))
            }

            function a(t) {
                return !!(s(t) || t.variants)
            }
        },
        34171: function(t, e, n) {
            n.d(e, {
                $: function() {
                    return i
                }
            });

            function i(t) {
                return "string" == typeof t || Array.isArray(t)
            }
        },
        19574: function(t, e, n) {
            n.d(e, {
                x: function() {
                    return r
                }
            });
            var i = n(72423);

            function r(t, e, n) {
                let r = t.getProps();
                return (0, i.o)(r, e, void 0 !== n ? n : r.custom, function(t) {
                    let e = {};
                    return t.values.forEach((t, n) => e[n] = t.get()), e
                }(t), function(t) {
                    let e = {};
                    return t.values.forEach((t, n) => e[n] = t.getVelocity()), e
                }(t))
            }
        },
        72423: function(t, e, n) {
            n.d(e, {
                o: function() {
                    return i
                }
            });

            function i(t, e, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
                return "function" == typeof e && (e = e(void 0 !== n ? n : t.custom, i, r)), "string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e && (e = e(void 0 !== n ? n : t.custom, i, r)), e
            }
        },
        12489: function(t, e, n) {
            n.d(e, {
                GJ: function() {
                    return y
                },
                P$: function() {
                    return x
                },
                CD: function() {
                    return m
                },
                gg: function() {
                    return g
                }
            });
            var i = n(46349),
                r = n(38994),
                o = n(52551),
                s = n(50172),
                a = n(75007),
                l = n(13517),
                u = n(37399),
                h = n(81156),
                c = n(57338);
            let d = [...h.$, u.$, a.P],
                f = t => d.find((0, c.l)(t));
            var p = n(19574);

            function m(t, e) {
                let n = (0, p.x)(t, e),
                    {
                        transitionEnd: i = {},
                        transition: r = {},
                        ...a
                    } = n ? t.makeTargetAnimatable(n, !1) : {};
                for (let e in a = { ...a,
                        ...i
                    }) {
                    let n = (0, o.Y)(a[e]);
                    t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, (0, s.BX)(n))
                }
            }

            function v(t, e) {
                [...e].reverse().forEach(n => {
                    let i = t.getVariant(n);
                    i && m(t, i), t.variantChildren && t.variantChildren.forEach(t => {
                        v(t, e)
                    })
                })
            }

            function g(t, e) {
                return Array.isArray(e) ? v(t, e) : "string" == typeof e ? v(t, [e]) : void m(t, e)
            }

            function y(t, e, n) {
                var o, u;
                let h = Object.keys(e).filter(e => !t.hasValue(e)),
                    c = h.length;
                if (c)
                    for (let d = 0; d < c; d++) {
                        let c = h[d],
                            p = e[c],
                            m = null;
                        Array.isArray(p) && (m = p[0]), null === m && (m = null !== (u = null !== (o = n[c]) && void 0 !== o ? o : t.readValue(c)) && void 0 !== u ? u : e[c]), null != m && ("string" == typeof m && ((0, i.P)(m) || (0, r.W)(m)) ? m = parseFloat(m) : !f(m) && a.P.test(p) && (m = (0, l.T)(c, p)), t.addValue(c, (0, s.BX)(m, {
                            owner: t
                        })), void 0 === n[c] && (n[c] = m), null !== m && t.setBaseTarget(c, m))
                    }
            }

            function x(t, e, n) {
                let i = {};
                for (let r in t) {
                    let t = function(t, e) {
                        if (e) return (e[t] || e.default || e).from
                    }(r, e);
                    if (void 0 !== t) i[r] = t;
                    else {
                        let t = n.getValue(r);
                        t && (i[r] = t.get())
                    }
                }
                return i
            }
        },
        59306: function(t, e, n) {
            n.d(e, {
                V: function() {
                    return r
                },
                e: function() {
                    return i
                }
            });
            let i = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
                r = ["initial", ...i]
        },
        40693: function(t, e, n) {
            n.d(e, {
                c: function() {
                    return i
                }
            });
            let i = {
                skipAnimations: !1,
                useManualTiming: !1
            }
        },
        79716: function(t, e, n) {
            function i(t, e) {
                -1 === t.indexOf(e) && t.push(e)
            }

            function r(t, e) {
                let n = t.indexOf(e);
                n > -1 && t.splice(n, 1)
            }
            n.d(e, {
                cl: function() {
                    return r
                },
                y4: function() {
                    return i
                }
            })
        },
        83381: function(t, e, n) {
            n.d(e, {
                u: function() {
                    return i
                }
            });
            let i = (t, e, n) => n > e ? e : n < t ? t : n
        },
        56718: function(t, e, n) {
            n.d(e, {
                K: function() {
                    return r
                },
                k: function() {
                    return o
                }
            });
            var i = n(80178);
            let r = i.Z,
                o = i.Z
        },
        39364: function(t, e, n) {
            n.d(e, {
                s: function() {
                    return u
                }
            });
            var i = n(56718),
                r = n(83381),
                o = n(33216),
                s = n(20741),
                a = n(80178),
                l = n(55580);

            function u(t, e) {
                let {
                    clamp: n = !0,
                    ease: u,
                    mixer: h
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, c = t.length;
                if ((0, i.k)(c === e.length, "Both input and output ranges must be the same length"), 1 === c) return () => e[0];
                t[0] > t[c - 1] && (t = [...t].reverse(), e = [...e].reverse());
                let d = function(t, e, n) {
                        let i = [],
                            r = n || l.C,
                            s = t.length - 1;
                        for (let n = 0; n < s; n++) {
                            let s = r(t[n], t[n + 1]);
                            if (e) {
                                let t = Array.isArray(e) ? e[n] || a.Z : e;
                                s = (0, o.z)(t, s)
                            }
                            i.push(s)
                        }
                        return i
                    }(e, u, h),
                    f = d.length,
                    p = e => {
                        let n = 0;
                        if (f > 1)
                            for (; n < t.length - 2 && !(e < t[n + 1]); n++);
                        let i = (0, s.Y)(t[n], t[n + 1], e);
                        return d[n](i)
                    };
                return n ? e => p((0, r.u)(t[0], t[c - 1], e)) : p
            }
        },
        17307: function(t, e, n) {
            n.d(e, {
                j: function() {
                    return i
                }
            });
            let i = "undefined" != typeof document
        },
        46349: function(t, e, n) {
            n.d(e, {
                P: function() {
                    return i
                }
            });
            let i = t => /^\-?\d*\.?\d+$/.test(t)
        },
        79101: function(t, e, n) {
            n.d(e, {
                I: function() {
                    return i
                }
            });

            function i(t) {
                return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
            }
        },
        38994: function(t, e, n) {
            n.d(e, {
                W: function() {
                    return i
                }
            });
            let i = t => /^0[^.\s]+$/.test(t)
        },
        5377: function(t, e, n) {
            n.d(e, {
                X: function() {
                    return i
                }
            });

            function i(t) {
                let e;
                return () => (void 0 === e && (e = t()), e)
            }
        },
        55580: function(t, e, n) {
            n.d(e, {
                C: function() {
                    return T
                }
            });
            var i = n(17140),
                r = n(56718);

            function o(t, e, n) {
                return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6) ? t + (e - t) * 6 * n : n < .5 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t
            }
            var s = n(46050),
                a = n(47732),
                l = n(93821);
            let u = (t, e, n) => {
                    let i = t * t,
                        r = n * (e * e - i) + i;
                    return r < 0 ? 0 : Math.sqrt(r)
                },
                h = [s.$, a.m, l.J],
                c = t => h.find(e => e.test(t));

            function d(t) {
                let e = c(t);
                (0, r.k)(!!e, "'".concat(t, "' is not an animatable color. Use the equivalent color code instead."));
                let n = e.parse(t);
                return e === l.J && (n = function(t) {
                    let {
                        hue: e,
                        saturation: n,
                        lightness: i,
                        alpha: r
                    } = t;
                    e /= 360, i /= 100;
                    let s = 0,
                        a = 0,
                        l = 0;
                    if (n /= 100) {
                        let t = i < .5 ? i * (1 + n) : i + n - i * n,
                            r = 2 * i - t;
                        s = o(r, t, e + 1 / 3), a = o(r, t, e), l = o(r, t, e - 1 / 3)
                    } else s = a = l = i;
                    return {
                        red: Math.round(255 * s),
                        green: Math.round(255 * a),
                        blue: Math.round(255 * l),
                        alpha: r
                    }
                }(n)), n
            }
            let f = (t, e) => {
                let n = d(t),
                    r = d(e),
                    o = { ...n
                    };
                return t => (o.red = u(n.red, r.red, t), o.green = u(n.green, r.green, t), o.blue = u(n.blue, r.blue, t), o.alpha = (0, i.t)(n.alpha, r.alpha, t), a.m.transform(o))
            };
            var p = n(33216),
                m = n(37399),
                v = n(75007),
                g = n(49068);

            function y(t, e) {
                return n => n > 0 ? e : t
            }

            function x(t, e) {
                return n => (0, i.t)(t, e, n)
            }

            function P(t) {
                return "number" == typeof t ? x : "string" == typeof t ? (0, g.t)(t) ? y : m.$.test(t) ? f : A : Array.isArray(t) ? w : "object" == typeof t ? m.$.test(t) ? f : b : y
            }

            function w(t, e) {
                let n = [...t],
                    i = n.length,
                    r = t.map((t, n) => P(t)(t, e[n]));
                return t => {
                    for (let e = 0; e < i; e++) n[e] = r[e](t);
                    return n
                }
            }

            function b(t, e) {
                let n = { ...t,
                        ...e
                    },
                    i = {};
                for (let r in n) void 0 !== t[r] && void 0 !== e[r] && (i[r] = P(t[r])(t[r], e[r]));
                return t => {
                    for (let e in i) n[e] = i[e](t);
                    return n
                }
            }
            let A = (t, e) => {
                let n = v.P.createTransformer(e),
                    i = (0, v.V)(t),
                    o = (0, v.V)(e);
                return i.indexes.var.length === o.indexes.var.length && i.indexes.color.length === o.indexes.color.length && i.indexes.number.length >= o.indexes.number.length ? (0, p.z)(w(function(t, e) {
                    var n;
                    let i = [],
                        r = {
                            color: 0,
                            var: 0,
                            number: 0
                        };
                    for (let o = 0; o < e.values.length; o++) {
                        let s = e.types[o],
                            a = t.indexes[s][r[s]],
                            l = null !== (n = t.values[a]) && void 0 !== n ? n : 0;
                        i[o] = l, r[s]++
                    }
                    return i
                }(i, o), o.values), n) : ((0, r.K)(!0, "Complex values '".concat(t, "' and '").concat(e, "' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.")), y(t, e))
            };

            function T(t, e, n) {
                return "number" == typeof t && "number" == typeof e && "number" == typeof n ? (0, i.t)(t, e, n) : P(t)(t, e)
            }
        },
        17140: function(t, e, n) {
            n.d(e, {
                t: function() {
                    return i
                }
            });
            let i = (t, e, n) => t + (e - t) * n
        },
        80178: function(t, e, n) {
            n.d(e, {
                Z: function() {
                    return i
                }
            });
            let i = t => t
        },
        97044: function(t, e, n) {
            n.d(e, {
                Y: function() {
                    return r
                }
            });
            var i = n(41055);

            function r(t) {
                let e = [0];
                return (0, i.c)(e, t.length - 1), e
            }
        },
        41055: function(t, e, n) {
            n.d(e, {
                c: function() {
                    return o
                }
            });
            var i = n(17140),
                r = n(20741);

            function o(t, e) {
                let n = t[t.length - 1];
                for (let o = 1; o <= e; o++) {
                    let s = (0, r.Y)(0, e, o);
                    t.push((0, i.t)(n, 1, s))
                }
            }
        },
        33216: function(t, e, n) {
            n.d(e, {
                z: function() {
                    return r
                }
            });
            let i = (t, e) => n => e(t(n)),
                r = function() {
                    for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                    return e.reduce(i)
                }
        },
        20741: function(t, e, n) {
            n.d(e, {
                Y: function() {
                    return i
                }
            });
            let i = (t, e, n) => {
                let i = e - t;
                return 0 === i ? 1 : (n - t) / i
            }
        },
        52551: function(t, e, n) {
            n.d(e, {
                Y: function() {
                    return o
                },
                p: function() {
                    return r
                }
            });
            var i = n(86332);
            let r = t => !!(t && "object" == typeof t && t.mix && t.toValue),
                o = t => (0, i.C)(t) ? t[t.length - 1] || 0 : t
        },
        41839: function(t, e, n) {
            n.d(e, {
                L: function() {
                    return r
                }
            });
            var i = n(79716);
            class r {
                add(t) {
                    return (0, i.y4)(this.subscriptions, t), () => (0, i.cl)(this.subscriptions, t)
                }
                notify(t, e, n) {
                    let i = this.subscriptions.length;
                    if (i) {
                        if (1 === i) this.subscriptions[0](t, e, n);
                        else
                            for (let r = 0; r < i; r++) {
                                let i = this.subscriptions[r];
                                i && i(t, e, n)
                            }
                    }
                }
                getSize() {
                    return this.subscriptions.length
                }
                clear() {
                    this.subscriptions.length = 0
                }
                constructor() {
                    this.subscriptions = []
                }
            }
        },
        8900: function(t, e, n) {
            n.d(e, {
                X: function() {
                    return r
                },
                w: function() {
                    return i
                }
            });
            let i = t => 1e3 * t,
                r = t => t / 1e3
        },
        60058: function(t, e, n) {
            n.d(e, {
                h: function() {
                    return r
                }
            });
            var i = n(81770);

            function r(t) {
                let e = (0, i.useRef)(null);
                return null === e.current && (e.current = t()), e.current
            }
        },
        94822: function(t, e, n) {
            n.d(e, {
                L: function() {
                    return r
                }
            });
            var i = n(81770);
            let r = n(17307).j ? i.useLayoutEffect : i.useEffect
        },
        62514: function(t, e, n) {
            n.d(e, {
                R: function() {
                    return i
                }
            });

            function i(t, e) {
                return e ? 1e3 / e * t : 0
            }
        },
        50172: function(t, e, n) {
            n.d(e, {
                BX: function() {
                    return h
                },
                S1: function() {
                    return l
                }
            });
            var i = n(41839),
                r = n(62514),
                o = n(96400),
                s = n(31678);
            let a = t => !isNaN(parseFloat(t)),
                l = {
                    current: void 0
                };
            class u {
                setCurrent(t) {
                    this.current = t, this.updatedAt = o.X.now()
                }
                setPrevFrameValue() {
                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.current;
                    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
                }
                onChange(t) {
                    return this.on("change", t)
                }
                on(t, e) {
                    this.events[t] || (this.events[t] = new i.L);
                    let n = this.events[t].add(e);
                    return "change" === t ? () => {
                        n(), s.Wi.read(() => {
                            this.events.change.getSize() || this.stop()
                        })
                    } : n
                }
                clearListeners() {
                    for (let t in this.events) this.events[t].clear()
                }
                attach(t, e) {
                    this.passiveEffect = t, this.stopPassiveEffect = e
                }
                set(t) {
                    let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    e && this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t, e)
                }
                setWithVelocity(t, e, n) {
                    this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - n
                }
                jump(t) {
                    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
                get() {
                    return l.current && l.current.push(this), this.current
                }
                getPrevious() {
                    return this.prev
                }
                getVelocity() {
                    let t = o.X.now();
                    if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30) return 0;
                    let e = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
                    return (0, r.R)(parseFloat(this.current) - parseFloat(this.prevFrameValue), e)
                }
                start(t) {
                    return this.stop(), new Promise(e => {
                        this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify()
                    }).then(() => {
                        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
                    })
                }
                stop() {
                    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
                }
                isAnimating() {
                    return !!this.animation
                }
                clearAnimation() {
                    delete this.animation
                }
                destroy() {
                    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
                }
                constructor(t, e = {}) {
                    var n = this;
                    this.version = "11.0.8", this.canTrackVelocity = !1, this.events = {}, this.updateAndNotify = function(t) {
                        let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            i = o.X.now();
                        n.updatedAt !== i && n.setPrevFrameValue(), n.prev = n.current, n.setCurrent(t), n.current !== n.prev && n.events.change && n.events.change.notify(n.current), e && n.events.renderRequest && n.events.renderRequest.notify(n.current)
                    }, this.hasAnimated = !1, this.setCurrent(t), this.canTrackVelocity = a(this.current), this.owner = e.owner
                }
            }

            function h(t, e) {
                return new u(t, e)
            }
        },
        46050: function(t, e, n) {
            n.d(e, {
                $: function() {
                    return r
                }
            });
            var i = n(47732);
            let r = {
                test: (0, n(326).i)("#"),
                parse: function(t) {
                    let e = "",
                        n = "",
                        i = "",
                        r = "";
                    return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), i = t.substring(5, 7), r = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), i = t.substring(3, 4), r = t.substring(4, 5), e += e, n += n, i += i, r += r), {
                        red: parseInt(e, 16),
                        green: parseInt(n, 16),
                        blue: parseInt(i, 16),
                        alpha: r ? parseInt(r, 16) / 255 : 1
                    }
                },
                transform: i.m.transform
            }
        },
        93821: function(t, e, n) {
            n.d(e, {
                J: function() {
                    return a
                }
            });
            var i = n(12739),
                r = n(44086),
                o = n(97504),
                s = n(326);
            let a = {
                test: (0, s.i)("hsl", "hue"),
                parse: (0, s.d)("hue", "saturation", "lightness"),
                transform: t => {
                    let {
                        hue: e,
                        saturation: n,
                        lightness: s,
                        alpha: a = 1
                    } = t;
                    return "hsla(" + Math.round(e) + ", " + r.aQ.transform((0, o.Nw)(n)) + ", " + r.aQ.transform((0, o.Nw)(s)) + ", " + (0, o.Nw)(i.Fq.transform(a)) + ")"
                }
            }
        },
        37399: function(t, e, n) {
            n.d(e, {
                $: function() {
                    return a
                }
            });
            var i = n(97504),
                r = n(46050),
                o = n(93821),
                s = n(47732);
            let a = {
                test: t => s.m.test(t) || r.$.test(t) || o.J.test(t),
                parse: t => s.m.test(t) ? s.m.parse(t) : o.J.test(t) ? o.J.parse(t) : r.$.parse(t),
                transform: t => (0, i.HD)(t) ? t : t.hasOwnProperty("red") ? s.m.transform(t) : o.J.transform(t)
            }
        },
        47732: function(t, e, n) {
            n.d(e, {
                m: function() {
                    return u
                }
            });
            var i = n(83381),
                r = n(12739),
                o = n(97504),
                s = n(326);
            let a = t => (0, i.u)(0, 255, t),
                l = { ...r.Rx,
                    transform: t => Math.round(a(t))
                },
                u = {
                    test: (0, s.i)("rgb", "red"),
                    parse: (0, s.d)("red", "green", "blue"),
                    transform: t => {
                        let {
                            red: e,
                            green: n,
                            blue: i,
                            alpha: s = 1
                        } = t;
                        return "rgba(" + l.transform(e) + ", " + l.transform(n) + ", " + l.transform(i) + ", " + (0, o.Nw)(r.Fq.transform(s)) + ")"
                    }
                }
        },
        326: function(t, e, n) {
            n.d(e, {
                d: function() {
                    return o
                },
                i: function() {
                    return r
                }
            });
            var i = n(97504);
            let r = (t, e) => n => !!((0, i.HD)(n) && i.mj.test(n) && n.startsWith(t) || e && Object.prototype.hasOwnProperty.call(n, e)),
                o = (t, e, n) => r => {
                    if (!(0, i.HD)(r)) return r;
                    let [o, s, a, l] = r.match(i.KP);
                    return {
                        [t]: parseFloat(o),
                        [e]: parseFloat(s),
                        [n]: parseFloat(a),
                        alpha: void 0 !== l ? parseFloat(l) : 1
                    }
                }
        },
        58468: function(t, e, n) {
            n.d(e, {
                h: function() {
                    return l
                }
            });
            var i = n(75007),
                r = n(97504);
            let o = new Set(["brightness", "contrast", "saturate", "opacity"]);

            function s(t) {
                let [e, n] = t.slice(0, -1).split("(");
                if ("drop-shadow" === e) return t;
                let [i] = n.match(r.KP) || [];
                if (!i) return t;
                let s = n.replace(i, ""),
                    a = o.has(e) ? 1 : 0;
                return i !== n && (a *= 100), e + "(" + a + s + ")"
            }
            let a = /([a-z-]*)\(.*?\)/g,
                l = { ...i.P,
                    getAnimatableNone: t => {
                        let e = t.match(a);
                        return e ? e.map(s).join(" ") : t
                    }
                }
        },
        75007: function(t, e, n) {
            n.d(e, {
                P: function() {
                    return d
                },
                V: function() {
                    return l
                }
            });
            var i = n(37399),
                r = n(97504);
            let o = "number",
                s = "color",
                a = /(var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\))|(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))|((-)?([\d]*\.?[\d])+)/gi;

            function l(t) {
                let e = t.toString(),
                    n = e.match(a) || [],
                    r = [],
                    l = {
                        color: [],
                        number: [],
                        var: []
                    },
                    u = [];
                for (let t = 0; t < n.length; t++) {
                    let e = n[t];
                    i.$.test(e) ? (l.color.push(t), u.push(s), r.push(i.$.parse(e))) : e.startsWith("var(") ? (l.var.push(t), u.push("var"), r.push(e)) : (l.number.push(t), u.push(o), r.push(parseFloat(e)))
                }
                return {
                    values: r,
                    split: e.replace(a, "${}").split("${}"),
                    indexes: l,
                    types: u
                }
            }

            function u(t) {
                return l(t).values
            }

            function h(t) {
                let {
                    split: e,
                    types: n
                } = l(t), a = e.length;
                return t => {
                    let l = "";
                    for (let u = 0; u < a; u++)
                        if (l += e[u], void 0 !== t[u]) {
                            let e = n[u];
                            e === o ? l += (0, r.Nw)(t[u]) : e === s ? l += i.$.transform(t[u]) : l += t[u]
                        }
                    return l
                }
            }
            let c = t => "number" == typeof t ? 0 : t,
                d = {
                    test: function(t) {
                        var e, n;
                        return isNaN(t) && (0, r.HD)(t) && ((null === (e = t.match(r.KP)) || void 0 === e ? void 0 : e.length) || 0) + ((null === (n = t.match(r.dA)) || void 0 === n ? void 0 : n.length) || 0) > 0
                    },
                    parse: u,
                    createTransformer: h,
                    getAnimatableNone: function(t) {
                        let e = u(t);
                        return h(t)(e.map(c))
                    }
                }
        },
        12739: function(t, e, n) {
            n.d(e, {
                Fq: function() {
                    return o
                },
                Rx: function() {
                    return r
                },
                bA: function() {
                    return s
                }
            });
            var i = n(83381);
            let r = {
                    test: t => "number" == typeof t,
                    parse: parseFloat,
                    transform: t => t
                },
                o = { ...r,
                    transform: t => (0, i.u)(0, 1, t)
                },
                s = { ...r,
                    default: 1
                }
        },
        44086: function(t, e, n) {
            n.d(e, {
                $C: function() {
                    return h
                },
                RW: function() {
                    return o
                },
                aQ: function() {
                    return s
                },
                px: function() {
                    return a
                },
                vh: function() {
                    return l
                },
                vw: function() {
                    return u
                }
            });
            var i = n(97504);
            let r = t => ({
                    test: e => (0, i.HD)(e) && e.endsWith(t) && 1 === e.split(" ").length,
                    parse: parseFloat,
                    transform: e => "".concat(e).concat(t)
                }),
                o = r("deg"),
                s = r("%"),
                a = r("px"),
                l = r("vh"),
                u = r("vw"),
                h = { ...s,
                    parse: t => s.parse(t) / 100,
                    transform: t => s.transform(100 * t)
                }
        },
        97504: function(t, e, n) {
            n.d(e, {
                HD: function() {
                    return a
                },
                KP: function() {
                    return r
                },
                Nw: function() {
                    return i
                },
                dA: function() {
                    return o
                },
                mj: function() {
                    return s
                }
            });
            let i = t => Math.round(1e5 * t) / 1e5,
                r = /(-)?([\d]*\.?[\d])+/g,
                o = /(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,
                s = /^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;

            function a(t) {
                return "string" == typeof t
            }
        },
        88870: function(t, e, n) {
            n.d(e, {
                c: function() {
                    return a
                }
            });
            var i = n(81770),
                r = n(50172),
                o = n(62549),
                s = n(60058);

            function a(t) {
                let e = (0, s.h)(() => (0, r.BX)(t)),
                    {
                        isStatic: n
                    } = (0, i.useContext)(o._);
                if (n) {
                    let [, n] = (0, i.useState)(t);
                    (0, i.useEffect)(() => e.on("change", n), [])
                }
                return e
            }
        },
        93739: function(t, e, n) {
            n.d(e, {
                q: function() {
                    return h
                }
            });
            var i = n(81770),
                r = n(63229),
                o = n(88870),
                s = n(62549),
                a = n(94822),
                l = n(66397),
                u = n(31678);

            function h(t) {
                let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    {
                        isStatic: n
                    } = (0, i.useContext)(s._),
                    h = (0, i.useRef)(null),
                    c = (0, o.c)((0, r.i)(t) ? t.get() : t),
                    d = () => {
                        h.current && h.current.stop()
                    };
                return (0, i.useInsertionEffect)(() => c.attach((t, i) => {
                    if (n) return i(t);
                    let r = h.current;
                    return r && 0 === r.time && r.sample(u.frameData.delta), d(), h.current = (0, l.y)({
                        keyframes: [c.get(), t],
                        velocity: c.getVelocity(),
                        type: "spring",
                        restDelta: .001,
                        restSpeed: .01,
                        ...e,
                        onUpdate: i
                    }), c.get()
                }, d), [JSON.stringify(e)]), (0, a.L)(() => {
                    if ((0, r.i)(t)) return t.on("change", t => c.set(parseFloat(t)))
                }, [c]), c
            }
        },
        59245: function(t, e, n) {
            n.d(e, {
                H: function() {
                    return d
                }
            });
            var i = n(39364);
            let r = t => t && "object" == typeof t && t.mix,
                o = t => r(t) ? t.mix : void 0;
            var s = n(88870),
                a = n(94822),
                l = n(31678);

            function u(t, e) {
                let n = (0, s.c)(e()),
                    i = () => n.set(e());
                return i(), (0, a.L)(() => {
                    let e = () => l.Wi.update(i, !1, !0),
                        n = t.map(t => t.on("change", e));
                    return () => {
                        n.forEach(t => t()), (0, l.Pn)(i)
                    }
                }), n
            }
            var h = n(60058),
                c = n(50172);

            function d(t, e, n, r) {
                if ("function" == typeof t) return function(t) {
                    c.S1.current = [], t();
                    let e = u(c.S1.current, t);
                    return c.S1.current = void 0, e
                }(t);
                let s = "function" == typeof e ? e : function() {
                    for (var t = arguments.length, e = Array(t), n = 0; n < t; n++) e[n] = arguments[n];
                    let r = !Array.isArray(e[0]),
                        s = r ? 0 : -1,
                        a = e[0 + s],
                        l = e[1 + s],
                        u = e[2 + s],
                        h = e[3 + s],
                        c = (0, i.s)(l, u, {
                            mixer: o(u[0]),
                            ...h
                        });
                    return r ? c(a) : c
                }(e, n, r);
                return Array.isArray(t) ? f(t, s) : f([t], t => {
                    let [e] = t;
                    return s(e)
                })
            }

            function f(t, e) {
                let n = (0, h.h)(() => []);
                return u(t, () => {
                    n.length = 0;
                    let i = t.length;
                    for (let e = 0; e < i; e++) n[e] = t[e].get();
                    return e(n)
                })
            }
        },
        25703: function(t, e, n) {
            n.d(e, {
                L: function() {
                    return r
                }
            });
            var i = n(63229);

            function r(t) {
                return !!((0, i.i)(t) && t.add)
            }
        },
        63229: function(t, e, n) {
            n.d(e, {
                i: function() {
                    return i
                }
            });
            let i = t => !!(t && t.getVelocity)
        }
    }
]);