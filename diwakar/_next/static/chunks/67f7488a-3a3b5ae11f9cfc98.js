"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1864], {
        25560: function(t, e, i) {
            t.exports = function(t) {
                var e = {};

                function i(s) {
                    if (e[s]) return e[s].exports;
                    var r = e[s] = {
                        i: s,
                        l: !1,
                        exports: {}
                    };
                    return t[s].call(r.exports, r, r.exports, i), r.l = !0, r.exports
                }
                return i.m = t, i.c = e, i.d = function(t, e, s) {
                    i.o(t, e) || Object.defineProperty(t, e, {
                        enumerable: !0,
                        get: s
                    })
                }, i.r = function(t) {
                    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
                        value: "Module"
                    }), Object.defineProperty(t, "__esModule", {
                        value: !0
                    })
                }, i.t = function(t, e) {
                    if (1 & e && (t = i(t)), 8 & e || 4 & e && "object" == typeof t && t && t.__esModule) return t;
                    var s = Object.create(null);
                    if (i.r(s), Object.defineProperty(s, "default", {
                            enumerable: !0,
                            value: t
                        }), 2 & e && "string" != typeof t)
                        for (var r in t) i.d(s, r, (function(e) {
                            return t[e]
                        }).bind(null, r));
                    return s
                }, i.n = function(t) {
                    var e = t && t.__esModule ? function() {
                        return t.default
                    } : function() {
                        return t
                    };
                    return i.d(e, "a", e), e
                }, i.o = function(t, e) {
                    return Object.prototype.hasOwnProperty.call(t, e)
                }, i.p = "", i(i.s = 5)
            }([function(t, e, i) {
                t.exports = i(3)()
            }, function(t, e, i) {
                ! function(t) {
                    var e, i, s, r, o, n, a, l, m, h, _, u, c;

                    function d(t, e) {
                        return void 0 !== t ? t : e
                    }
                    let p = 1e-5 * 1e-5,
                        f = 2 / 180 * 3.14159265359,
                        y = 8 / 180 * 3.14159265359,
                        x = 1.570796326795 * 1.570796326795,
                        B = 2 / 180 * 3.14159265359;
                    class S {
                        toString() {
                            return this.major + "." + this.minor + "." + this.revision
                        }
                        constructor(t = 0, e = 0, i = 0) {
                            this.major = 0, this.minor = 0, this.revision = 0, this.major = t, this.minor = e, this.revision = i
                        }
                    }
                    let b = new S(2, 3, 2);

                    function A(t, e) {
                        let i = [];
                        for (let s = 0; s < t; ++s) i.push(e(s));
                        return i
                    }

                    function C(t) {
                        let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                            i = [];
                        for (let s = 0; s < t; ++s) i.push(e);
                        return i
                    }
                    let g = 3.14159265359 / 180,
                        v = Math.abs,
                        V = Math.min,
                        w = Math.max;

                    function M(t, e, i) {
                        return t < e ? e : t > i ? i : t
                    }
                    let P = isFinite;

                    function I(t) {
                        return 1 / Math.sqrt(t)
                    }
                    let G = Math.sqrt,
                        D = Math.pow,
                        F = Math.asin,
                        T = Math.atan2;
                    class L {
                        Clone() {
                            return new L(this.x, this.y)
                        }
                        SetZero() {
                            return this.x = 0, this.y = 0, this
                        }
                        Set(t, e) {
                            return this.x = t, this.y = e, this
                        }
                        Copy(t) {
                            return this.x = t.x, this.y = t.y, this
                        }
                        SelfAdd(t) {
                            return this.x += t.x, this.y += t.y, this
                        }
                        SelfAddXY(t, e) {
                            return this.x += t, this.y += e, this
                        }
                        SelfSub(t) {
                            return this.x -= t.x, this.y -= t.y, this
                        }
                        SelfSubXY(t, e) {
                            return this.x -= t, this.y -= e, this
                        }
                        SelfMul(t) {
                            return this.x *= t, this.y *= t, this
                        }
                        SelfMulAdd(t, e) {
                            return this.x += t * e.x, this.y += t * e.y, this
                        }
                        SelfMulSub(t, e) {
                            return this.x -= t * e.x, this.y -= t * e.y, this
                        }
                        Dot(t) {
                            return this.x * t.x + this.y * t.y
                        }
                        Cross(t) {
                            return this.x * t.y - this.y * t.x
                        }
                        Length() {
                            let t = this.x,
                                e = this.y;
                            return Math.sqrt(t * t + e * e)
                        }
                        LengthSquared() {
                            let t = this.x,
                                e = this.y;
                            return t * t + e * e
                        }
                        Normalize() {
                            let t = this.Length();
                            if (t >= 1e-5) {
                                let e = 1 / t;
                                this.x *= e, this.y *= e
                            }
                            return t
                        }
                        SelfNormalize() {
                            let t = this.Length();
                            if (t >= 1e-5) {
                                let e = 1 / t;
                                this.x *= e, this.y *= e
                            }
                            return this
                        }
                        SelfRotate(t) {
                            let e = Math.cos(t),
                                i = Math.sin(t),
                                s = this.x;
                            return this.x = e * s - i * this.y, this.y = i * s + e * this.y, this
                        }
                        SelfRotateCosSin(t, e) {
                            let i = this.x;
                            return this.x = t * i - e * this.y, this.y = e * i + t * this.y, this
                        }
                        IsValid() {
                            return isFinite(this.x) && isFinite(this.y)
                        }
                        SelfCrossVS(t) {
                            let e = this.x;
                            return this.x = t * this.y, this.y = -t * e, this
                        }
                        SelfCrossSV(t) {
                            let e = this.x;
                            return this.x = -t * this.y, this.y = t * e, this
                        }
                        SelfMinV(t) {
                            return this.x = V(this.x, t.x), this.y = V(this.y, t.y), this
                        }
                        SelfMaxV(t) {
                            return this.x = w(this.x, t.x), this.y = w(this.y, t.y), this
                        }
                        SelfAbs() {
                            return this.x = v(this.x), this.y = v(this.y), this
                        }
                        SelfNeg() {
                            return this.x = -this.x, this.y = -this.y, this
                        }
                        SelfSkew() {
                            let t = this.x;
                            return this.x = -this.y, this.y = t, this
                        }
                        static MakeArray(t) {
                            return A(t, t => new L)
                        }
                        static AbsV(t, e) {
                            return e.x = v(t.x), e.y = v(t.y), e
                        }
                        static MinV(t, e, i) {
                            return i.x = V(t.x, e.x), i.y = V(t.y, e.y), i
                        }
                        static MaxV(t, e, i) {
                            return i.x = w(t.x, e.x), i.y = w(t.y, e.y), i
                        }
                        static ClampV(t, e, i, s) {
                            return s.x = M(t.x, e.x, i.x), s.y = M(t.y, e.y, i.y), s
                        }
                        static RotateV(t, e, i) {
                            let s = t.x,
                                r = t.y,
                                o = Math.cos(e),
                                n = Math.sin(e);
                            return i.x = o * s - n * r, i.y = n * s + o * r, i
                        }
                        static DotVV(t, e) {
                            return t.x * e.x + t.y * e.y
                        }
                        static CrossVV(t, e) {
                            return t.x * e.y - t.y * e.x
                        }
                        static CrossVS(t, e, i) {
                            let s = t.x;
                            return i.x = e * t.y, i.y = -e * s, i
                        }
                        static CrossVOne(t, e) {
                            let i = t.x;
                            return e.x = t.y, e.y = -i, e
                        }
                        static CrossSV(t, e, i) {
                            let s = e.x;
                            return i.x = -t * e.y, i.y = t * s, i
                        }
                        static CrossOneV(t, e) {
                            let i = t.x;
                            return e.x = -t.y, e.y = i, e
                        }
                        static AddVV(t, e, i) {
                            return i.x = t.x + e.x, i.y = t.y + e.y, i
                        }
                        static SubVV(t, e, i) {
                            return i.x = t.x - e.x, i.y = t.y - e.y, i
                        }
                        static MulSV(t, e, i) {
                            return i.x = e.x * t, i.y = e.y * t, i
                        }
                        static MulVS(t, e, i) {
                            return i.x = t.x * e, i.y = t.y * e, i
                        }
                        static AddVMulSV(t, e, i, s) {
                            return s.x = t.x + e * i.x, s.y = t.y + e * i.y, s
                        }
                        static SubVMulSV(t, e, i, s) {
                            return s.x = t.x - e * i.x, s.y = t.y - e * i.y, s
                        }
                        static AddVCrossSV(t, e, i, s) {
                            let r = i.x;
                            return s.x = t.x - e * i.y, s.y = t.y + e * r, s
                        }
                        static MidVV(t, e, i) {
                            return i.x = .5 * (t.x + e.x), i.y = .5 * (t.y + e.y), i
                        }
                        static ExtVV(t, e, i) {
                            return i.x = .5 * (e.x - t.x), i.y = .5 * (e.y - t.y), i
                        }
                        static IsEqualToV(t, e) {
                            return t.x === e.x && t.y === e.y
                        }
                        static DistanceVV(t, e) {
                            let i = t.x - e.x,
                                s = t.y - e.y;
                            return Math.sqrt(i * i + s * s)
                        }
                        static DistanceSquaredVV(t, e) {
                            let i = t.x - e.x,
                                s = t.y - e.y;
                            return i * i + s * s
                        }
                        static NegV(t, e) {
                            return e.x = -t.x, e.y = -t.y, e
                        }
                        constructor(t = 0, e = 0) {
                            this.x = t, this.y = e
                        }
                    }
                    L.ZERO = new L(0, 0), L.UNITX = new L(1, 0), L.UNITY = new L(0, 1), L.s_t0 = new L, L.s_t1 = new L, L.s_t2 = new L, L.s_t3 = new L;
                    let R = new L(0, 0);
                    class k {
                        Clone() {
                            return new k(this.x, this.y, this.z)
                        }
                        SetZero() {
                            return this.x = 0, this.y = 0, this.z = 0, this
                        }
                        SetXYZ(t, e, i) {
                            return this.x = t, this.y = e, this.z = i, this
                        }
                        Copy(t) {
                            return this.x = t.x, this.y = t.y, this.z = t.z, this
                        }
                        SelfNeg() {
                            return this.x = -this.x, this.y = -this.y, this.z = -this.z, this
                        }
                        SelfAdd(t) {
                            return this.x += t.x, this.y += t.y, this.z += t.z, this
                        }
                        SelfAddXYZ(t, e, i) {
                            return this.x += t, this.y += e, this.z += i, this
                        }
                        SelfSub(t) {
                            return this.x -= t.x, this.y -= t.y, this.z -= t.z, this
                        }
                        SelfSubXYZ(t, e, i) {
                            return this.x -= t, this.y -= e, this.z -= i, this
                        }
                        SelfMul(t) {
                            return this.x *= t, this.y *= t, this.z *= t, this
                        }
                        static DotV3V3(t, e) {
                            return t.x * e.x + t.y * e.y + t.z * e.z
                        }
                        static CrossV3V3(t, e, i) {
                            let s = t.x,
                                r = t.y,
                                o = t.z,
                                n = e.x,
                                a = e.y,
                                l = e.z;
                            return i.x = r * l - o * a, i.y = o * n - s * l, i.z = s * a - r * n, i
                        }
                        constructor(t = 0, e = 0, i = 0) {
                            this.x = t, this.y = e, this.z = i
                        }
                    }
                    k.ZERO = new k(0, 0, 0), k.s_t0 = new k;
                    class q {
                        Clone() {
                            return (new q).Copy(this)
                        }
                        static FromVV(t, e) {
                            return (new q).SetVV(t, e)
                        }
                        static FromSSSS(t, e, i, s) {
                            return (new q).SetSSSS(t, e, i, s)
                        }
                        static FromAngle(t) {
                            return (new q).SetAngle(t)
                        }
                        SetSSSS(t, e, i, s) {
                            return this.ex.Set(t, i), this.ey.Set(e, s), this
                        }
                        SetVV(t, e) {
                            return this.ex.Copy(t), this.ey.Copy(e), this
                        }
                        SetAngle(t) {
                            let e = Math.cos(t),
                                i = Math.sin(t);
                            return this.ex.Set(e, i), this.ey.Set(-i, e), this
                        }
                        Copy(t) {
                            return this.ex.Copy(t.ex), this.ey.Copy(t.ey), this
                        }
                        SetIdentity() {
                            return this.ex.Set(1, 0), this.ey.Set(0, 1), this
                        }
                        SetZero() {
                            return this.ex.SetZero(), this.ey.SetZero(), this
                        }
                        GetAngle() {
                            return Math.atan2(this.ex.y, this.ex.x)
                        }
                        GetInverse(t) {
                            let e = this.ex.x,
                                i = this.ey.x,
                                s = this.ex.y,
                                r = this.ey.y,
                                o = e * r - i * s;
                            return 0 !== o && (o = 1 / o), t.ex.x = o * r, t.ey.x = -o * i, t.ex.y = -o * s, t.ey.y = o * e, t
                        }
                        Solve(t, e, i) {
                            let s = this.ex.x,
                                r = this.ey.x,
                                o = this.ex.y,
                                n = this.ey.y,
                                a = s * n - r * o;
                            return 0 !== a && (a = 1 / a), i.x = a * (n * t - r * e), i.y = a * (s * e - o * t), i
                        }
                        SelfAbs() {
                            return this.ex.SelfAbs(), this.ey.SelfAbs(), this
                        }
                        SelfInv() {
                            return this.GetInverse(this), this
                        }
                        SelfAddM(t) {
                            return this.ex.SelfAdd(t.ex), this.ey.SelfAdd(t.ey), this
                        }
                        SelfSubM(t) {
                            return this.ex.SelfSub(t.ex), this.ey.SelfSub(t.ey), this
                        }
                        static AbsM(t, e) {
                            let i = t.ex,
                                s = t.ey;
                            return e.ex.x = v(i.x), e.ex.y = v(i.y), e.ey.x = v(s.x), e.ey.y = v(s.y), e
                        }
                        static MulMV(t, e, i) {
                            let s = t.ex,
                                r = t.ey,
                                o = e.x,
                                n = e.y;
                            return i.x = s.x * o + r.x * n, i.y = s.y * o + r.y * n, i
                        }
                        static MulTMV(t, e, i) {
                            let s = t.ex,
                                r = t.ey,
                                o = e.x,
                                n = e.y;
                            return i.x = s.x * o + s.y * n, i.y = r.x * o + r.y * n, i
                        }
                        static AddMM(t, e, i) {
                            let s = t.ex,
                                r = t.ey,
                                o = e.ex,
                                n = e.ey;
                            return i.ex.x = s.x + o.x, i.ex.y = s.y + o.y, i.ey.x = r.x + n.x, i.ey.y = r.y + n.y, i
                        }
                        static MulMM(t, e, i) {
                            let s = t.ex.x,
                                r = t.ex.y,
                                o = t.ey.x,
                                n = t.ey.y,
                                a = e.ex.x,
                                l = e.ex.y,
                                m = e.ey.x,
                                h = e.ey.y;
                            return i.ex.x = s * a + o * l, i.ex.y = r * a + n * l, i.ey.x = s * m + o * h, i.ey.y = r * m + n * h, i
                        }
                        static MulTMM(t, e, i) {
                            let s = t.ex.x,
                                r = t.ex.y,
                                o = t.ey.x,
                                n = t.ey.y,
                                a = e.ex.x,
                                l = e.ex.y,
                                m = e.ey.x,
                                h = e.ey.y;
                            return i.ex.x = s * a + r * l, i.ex.y = o * a + n * l, i.ey.x = s * m + r * h, i.ey.y = o * m + n * h, i
                        }
                        constructor() {
                            this.ex = new L(1, 0), this.ey = new L(0, 1)
                        }
                    }
                    q.IDENTITY = new q;
                    class z {
                        Clone() {
                            return (new z).Copy(this)
                        }
                        SetVVV(t, e, i) {
                            return this.ex.Copy(t), this.ey.Copy(e), this.ez.Copy(i), this
                        }
                        Copy(t) {
                            return this.ex.Copy(t.ex), this.ey.Copy(t.ey), this.ez.Copy(t.ez), this
                        }
                        SetIdentity() {
                            return this.ex.SetXYZ(1, 0, 0), this.ey.SetXYZ(0, 1, 0), this.ez.SetXYZ(0, 0, 1), this
                        }
                        SetZero() {
                            return this.ex.SetZero(), this.ey.SetZero(), this.ez.SetZero(), this
                        }
                        SelfAddM(t) {
                            return this.ex.SelfAdd(t.ex), this.ey.SelfAdd(t.ey), this.ez.SelfAdd(t.ez), this
                        }
                        Solve33(t, e, i, s) {
                            let r = this.ex.x,
                                o = this.ex.y,
                                n = this.ex.z,
                                a = this.ey.x,
                                l = this.ey.y,
                                m = this.ey.z,
                                h = this.ez.x,
                                _ = this.ez.y,
                                u = this.ez.z,
                                c = r * (l * u - m * _) + o * (m * h - a * u) + n * (a * _ - l * h);
                            return 0 !== c && (c = 1 / c), s.x = c * (t * (l * u - m * _) + e * (m * h - a * u) + i * (a * _ - l * h)), s.y = c * (r * (e * u - i * _) + o * (i * h - t * u) + n * (t * _ - e * h)), s.z = c * (r * (l * i - m * e) + o * (m * t - a * i) + n * (a * e - l * t)), s
                        }
                        Solve22(t, e, i) {
                            let s = this.ex.x,
                                r = this.ey.x,
                                o = this.ex.y,
                                n = this.ey.y,
                                a = s * n - r * o;
                            return 0 !== a && (a = 1 / a), i.x = a * (n * t - r * e), i.y = a * (s * e - o * t), i
                        }
                        GetInverse22(t) {
                            let e = this.ex.x,
                                i = this.ey.x,
                                s = this.ex.y,
                                r = this.ey.y,
                                o = e * r - i * s;
                            0 !== o && (o = 1 / o), t.ex.x = o * r, t.ey.x = -o * i, t.ex.z = 0, t.ex.y = -o * s, t.ey.y = o * e, t.ey.z = 0, t.ez.x = 0, t.ez.y = 0, t.ez.z = 0
                        }
                        GetSymInverse33(t) {
                            let e = k.DotV3V3(this.ex, k.CrossV3V3(this.ey, this.ez, k.s_t0));
                            0 !== e && (e = 1 / e);
                            let i = this.ex.x,
                                s = this.ey.x,
                                r = this.ez.x,
                                o = this.ey.y,
                                n = this.ez.y,
                                a = this.ez.z;
                            t.ex.x = e * (o * a - n * n), t.ex.y = e * (r * n - s * a), t.ex.z = e * (s * n - r * o), t.ey.x = t.ex.y, t.ey.y = e * (i * a - r * r), t.ey.z = e * (r * s - i * n), t.ez.x = t.ex.z, t.ez.y = t.ey.z, t.ez.z = e * (i * o - s * s)
                        }
                        static MulM33V3(t, e, i) {
                            let s = e.x,
                                r = e.y,
                                o = e.z;
                            return i.x = t.ex.x * s + t.ey.x * r + t.ez.x * o, i.y = t.ex.y * s + t.ey.y * r + t.ez.y * o, i.z = t.ex.z * s + t.ey.z * r + t.ez.z * o, i
                        }
                        static MulM33XYZ(t, e, i, s, r) {
                            return r.x = t.ex.x * e + t.ey.x * i + t.ez.x * s, r.y = t.ex.y * e + t.ey.y * i + t.ez.y * s, r.z = t.ex.z * e + t.ey.z * i + t.ez.z * s, r
                        }
                        static MulM33V2(t, e, i) {
                            let s = e.x,
                                r = e.y;
                            return i.x = t.ex.x * s + t.ey.x * r, i.y = t.ex.y * s + t.ey.y * r, i
                        }
                        static MulM33XY(t, e, i, s) {
                            return s.x = t.ex.x * e + t.ey.x * i, s.y = t.ex.y * e + t.ey.y * i, s
                        }
                        constructor() {
                            this.ex = new k(1, 0, 0), this.ey = new k(0, 1, 0), this.ez = new k(0, 0, 1)
                        }
                    }
                    z.IDENTITY = new z;
                    class E {
                        Clone() {
                            return (new E).Copy(this)
                        }
                        Copy(t) {
                            return this.s = t.s, this.c = t.c, this
                        }
                        SetAngle(t) {
                            return this.s = Math.sin(t), this.c = Math.cos(t), this
                        }
                        SetIdentity() {
                            return this.s = 0, this.c = 1, this
                        }
                        GetAngle() {
                            return Math.atan2(this.s, this.c)
                        }
                        GetXAxis(t) {
                            return t.x = this.c, t.y = this.s, t
                        }
                        GetYAxis(t) {
                            return t.x = -this.s, t.y = this.c, t
                        }
                        static MulRR(t, e, i) {
                            let s = t.c,
                                r = t.s,
                                o = e.c,
                                n = e.s;
                            return i.s = r * o + s * n, i.c = s * o - r * n, i
                        }
                        static MulTRR(t, e, i) {
                            let s = t.c,
                                r = t.s,
                                o = e.c,
                                n = e.s;
                            return i.s = s * n - r * o, i.c = s * o + r * n, i
                        }
                        static MulRV(t, e, i) {
                            let s = t.c,
                                r = t.s,
                                o = e.x,
                                n = e.y;
                            return i.x = s * o - r * n, i.y = r * o + s * n, i
                        }
                        static MulTRV(t, e, i) {
                            let s = t.c,
                                r = t.s,
                                o = e.x,
                                n = e.y;
                            return i.x = s * o + r * n, i.y = -r * o + s * n, i
                        }
                        constructor(t = 0) {
                            this.s = 0, this.c = 1, t && (this.s = Math.sin(t), this.c = Math.cos(t))
                        }
                    }
                    E.IDENTITY = new E;
                    class J {
                        Clone() {
                            return (new J).Copy(this)
                        }
                        Copy(t) {
                            return this.p.Copy(t.p), this.q.Copy(t.q), this
                        }
                        SetIdentity() {
                            return this.p.SetZero(), this.q.SetIdentity(), this
                        }
                        SetPositionRotation(t, e) {
                            return this.p.Copy(t), this.q.Copy(e), this
                        }
                        SetPositionAngle(t, e) {
                            return this.p.Copy(t), this.q.SetAngle(e), this
                        }
                        SetPosition(t) {
                            return this.p.Copy(t), this
                        }
                        SetPositionXY(t, e) {
                            return this.p.Set(t, e), this
                        }
                        SetRotation(t) {
                            return this.q.Copy(t), this
                        }
                        SetRotationAngle(t) {
                            return this.q.SetAngle(t), this
                        }
                        GetPosition() {
                            return this.p
                        }
                        GetRotation() {
                            return this.q
                        }
                        GetRotationAngle() {
                            return this.q.GetAngle()
                        }
                        GetAngle() {
                            return this.q.GetAngle()
                        }
                        static MulXV(t, e, i) {
                            let s = t.q.c,
                                r = t.q.s,
                                o = e.x,
                                n = e.y;
                            return i.x = s * o - r * n + t.p.x, i.y = r * o + s * n + t.p.y, i
                        }
                        static MulTXV(t, e, i) {
                            let s = t.q.c,
                                r = t.q.s,
                                o = e.x - t.p.x,
                                n = e.y - t.p.y;
                            return i.x = s * o + r * n, i.y = -r * o + s * n, i
                        }
                        static MulXX(t, e, i) {
                            return E.MulRR(t.q, e.q, i.q), L.AddVV(E.MulRV(t.q, e.p, i.p), t.p, i.p), i
                        }
                        static MulTXX(t, e, i) {
                            return E.MulTRR(t.q, e.q, i.q), E.MulTRV(t.q, L.SubVV(e.p, t.p, i.p), i.p), i
                        }
                        constructor() {
                            this.p = new L, this.q = new E
                        }
                    }
                    J.IDENTITY = new J;
                    class j {
                        Clone() {
                            return (new j).Copy(this)
                        }
                        Copy(t) {
                            return this.localCenter.Copy(t.localCenter), this.c0.Copy(t.c0), this.c.Copy(t.c), this.a0 = t.a0, this.a = t.a, this.alpha0 = t.alpha0, this
                        }
                        GetTransform(t, e) {
                            let i = 1 - e;
                            t.p.x = i * this.c0.x + e * this.c.x, t.p.y = i * this.c0.y + e * this.c.y;
                            let s = i * this.a0 + e * this.a;
                            return t.q.SetAngle(s), t.p.SelfSub(E.MulRV(t.q, this.localCenter, L.s_t0)), t
                        }
                        Advance(t) {
                            let e = (t - this.alpha0) / (1 - this.alpha0),
                                i = 1 - e;
                            this.c0.x = i * this.c0.x + e * this.c.x, this.c0.y = i * this.c0.y + e * this.c.y, this.a0 = i * this.a0 + e * this.a, this.alpha0 = t
                        }
                        Normalize() {
                            let t = 6.28318530718 * Math.floor(this.a0 / 6.28318530718);
                            this.a0 -= t, this.a -= t
                        }
                        constructor() {
                            this.localCenter = new L, this.c0 = new L, this.c = new L, this.a0 = 0, this.a = 0, this.alpha0 = 0
                        }
                    }
                    class O {
                        Clone() {
                            return (new O).Copy(this)
                        }
                        Copy(t) {
                            return this.r = t.r, this.g = t.g, this.b = t.b, this.a = t.a, this
                        }
                        IsEqual(t) {
                            return this.r === t.r && this.g === t.g && this.b === t.b && this.a === t.a
                        }
                        IsZero() {
                            return 0 === this.r && 0 === this.g && 0 === this.b && 0 === this.a
                        }
                        Set(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.a;
                            this.SetRGBA(t, e, i, s)
                        }
                        SetByteRGB(t, e, i) {
                            return this.r = t / 255, this.g = e / 255, this.b = i / 255, this
                        }
                        SetByteRGBA(t, e, i, s) {
                            return this.r = t / 255, this.g = e / 255, this.b = i / 255, this.a = s / 255, this
                        }
                        SetRGB(t, e, i) {
                            return this.r = t, this.g = e, this.b = i, this
                        }
                        SetRGBA(t, e, i, s) {
                            return this.r = t, this.g = e, this.b = i, this.a = s, this
                        }
                        SelfAdd(t) {
                            return this.r += t.r, this.g += t.g, this.b += t.b, this.a += t.a, this
                        }
                        Add(t, e) {
                            return e.r = this.r + t.r, e.g = this.g + t.g, e.b = this.b + t.b, e.a = this.a + t.a, e
                        }
                        SelfSub(t) {
                            return this.r -= t.r, this.g -= t.g, this.b -= t.b, this.a -= t.a, this
                        }
                        Sub(t, e) {
                            return e.r = this.r - t.r, e.g = this.g - t.g, e.b = this.b - t.b, e.a = this.a - t.a, e
                        }
                        SelfMul(t) {
                            return this.r *= t, this.g *= t, this.b *= t, this.a *= t, this
                        }
                        Mul(t, e) {
                            return e.r = this.r * t, e.g = this.g * t, e.b = this.b * t, e.a = this.a * t, e
                        }
                        Mix(t, e) {
                            O.MixColors(this, t, e)
                        }
                        static MixColors(t, e, i) {
                            let s = i * (e.r - t.r),
                                r = i * (e.g - t.g),
                                o = i * (e.b - t.b),
                                n = i * (e.a - t.a);
                            t.r += s, t.g += r, t.b += o, t.a += n, e.r -= s, e.g -= r, e.b -= o, e.a -= n
                        }
                        MakeStyleString() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.a;
                            return O.MakeStyleString(this.r, this.g, this.b, t)
                        }
                        static MakeStyleString(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                            return t *= 255, e *= 255, i *= 255, s < 1 ? "rgba(".concat(t, ",").concat(e, ",").concat(i, ",").concat(s, ")") : "rgb(".concat(t, ",").concat(e, ",").concat(i, ")")
                        }
                        constructor(t = .5, e = .5, i = .5, s = 1) {
                            this.r = t, this.g = e, this.b = i, this.a = s
                        }
                    }
                    O.ZERO = new O(0, 0, 0, 0), O.RED = new O(1, 0, 0), O.GREEN = new O(0, 1, 0), O.BLUE = new O(0, 0, 1), (e = t.b2DrawFlags || (t.b2DrawFlags = {}))[e.e_none = 0] = "e_none", e[e.e_shapeBit = 1] = "e_shapeBit", e[e.e_jointBit = 2] = "e_jointBit", e[e.e_aabbBit = 4] = "e_aabbBit", e[e.e_pairBit = 8] = "e_pairBit", e[e.e_centerOfMassBit = 16] = "e_centerOfMassBit", e[e.e_particleBit = 32] = "e_particleBit", e[e.e_controllerBit = 64] = "e_controllerBit", e[e.e_all = 63] = "e_all";
                    class N {
                        Reset() {
                            return this.m_start = Date.now(), this
                        }
                        GetMilliseconds() {
                            return Date.now() - this.m_start
                        }
                        constructor() {
                            this.m_start = Date.now()
                        }
                    }
                    class X {
                        Reset() {
                            return this.m_count = 0, this
                        }
                        Push(t) {
                            this.m_stack[this.m_count] = t, this.m_count++
                        }
                        Pop() {
                            this.m_count--;
                            let t = this.m_stack[this.m_count];
                            if (this.m_stack[this.m_count] = null, null === t) throw Error();
                            return t
                        }
                        GetCount() {
                            return this.m_count
                        }
                        constructor(t) {
                            this.m_stack = [], this.m_count = 0, this.m_stack = A(t, t => null), this.m_count = 0
                        }
                    }
                    class U {
                        Copy(t) {
                            return t.m_vertices === t.m_buffer ? (this.m_vertices = this.m_buffer, this.m_buffer[0].Copy(t.m_buffer[0]), this.m_buffer[1].Copy(t.m_buffer[1])) : this.m_vertices = t.m_vertices, this.m_count = t.m_count, this.m_radius = t.m_radius, this
                        }
                        Reset() {
                            return this.m_vertices = this.m_buffer, this.m_count = 0, this.m_radius = 0, this
                        }
                        SetShape(t, e) {
                            t.SetupDistanceProxy(this, e)
                        }
                        SetVerticesRadius(t, e, i) {
                            this.m_vertices = t, this.m_count = e, this.m_radius = i
                        }
                        GetSupport(t) {
                            let e = 0,
                                i = L.DotVV(this.m_vertices[0], t);
                            for (let s = 1; s < this.m_count; ++s) {
                                let r = L.DotVV(this.m_vertices[s], t);
                                r > i && (e = s, i = r)
                            }
                            return e
                        }
                        GetSupportVertex(t) {
                            let e = 0,
                                i = L.DotVV(this.m_vertices[0], t);
                            for (let s = 1; s < this.m_count; ++s) {
                                let r = L.DotVV(this.m_vertices[s], t);
                                r > i && (e = s, i = r)
                            }
                            return this.m_vertices[e]
                        }
                        GetVertexCount() {
                            return this.m_count
                        }
                        GetVertex(t) {
                            return this.m_vertices[t]
                        }
                        constructor() {
                            this.m_buffer = L.MakeArray(2), this.m_vertices = this.m_buffer, this.m_count = 0, this.m_radius = 0
                        }
                    }
                    class W {
                        Reset() {
                            return this.metric = 0, this.count = 0, this
                        }
                        constructor() {
                            this.metric = 0, this.count = 0, this.indexA = [0, 0, 0], this.indexB = [0, 0, 0]
                        }
                    }
                    class Z {
                        Reset() {
                            return this.proxyA.Reset(), this.proxyB.Reset(), this.transformA.SetIdentity(), this.transformB.SetIdentity(), this.useRadii = !1, this
                        }
                        constructor() {
                            this.proxyA = new U, this.proxyB = new U, this.transformA = new J, this.transformB = new J, this.useRadii = !1
                        }
                    }
                    class H {
                        Reset() {
                            return this.pointA.SetZero(), this.pointB.SetZero(), this.distance = 0, this.iterations = 0, this
                        }
                        constructor() {
                            this.pointA = new L, this.pointB = new L, this.distance = 0, this.iterations = 0
                        }
                    }
                    t.b2_gjkCalls = 0, t.b2_gjkIters = 0, t.b2_gjkMaxIters = 0;
                    class Q {
                        Copy(t) {
                            return this.wA.Copy(t.wA), this.wB.Copy(t.wB), this.w.Copy(t.w), this.a = t.a, this.indexA = t.indexA, this.indexB = t.indexB, this
                        }
                        constructor() {
                            this.wA = new L, this.wB = new L, this.w = new L, this.a = 0, this.indexA = 0, this.indexB = 0
                        }
                    }
                    class Y {
                        ReadCache(t, e, i, s, r) {
                            this.m_count = t.count;
                            let o = this.m_vertices;
                            for (let n = 0; n < this.m_count; ++n) {
                                let a = o[n];
                                a.indexA = t.indexA[n], a.indexB = t.indexB[n];
                                let l = e.GetVertex(a.indexA),
                                    m = s.GetVertex(a.indexB);
                                J.MulXV(i, l, a.wA), J.MulXV(r, m, a.wB), L.SubVV(a.wB, a.wA, a.w), a.a = 0
                            }
                            if (this.m_count > 1) {
                                let e = t.metric,
                                    i = this.GetMetric();
                                (i < .5 * e || 2 * e < i || i < 1e-5) && (this.m_count = 0)
                            }
                            if (0 === this.m_count) {
                                let t = o[0];
                                t.indexA = 0, t.indexB = 0;
                                let n = e.GetVertex(0),
                                    a = s.GetVertex(0);
                                J.MulXV(i, n, t.wA), J.MulXV(r, a, t.wB), L.SubVV(t.wB, t.wA, t.w), t.a = 1, this.m_count = 1
                            }
                        }
                        WriteCache(t) {
                            t.metric = this.GetMetric(), t.count = this.m_count;
                            let e = this.m_vertices;
                            for (let i = 0; i < this.m_count; ++i) t.indexA[i] = e[i].indexA, t.indexB[i] = e[i].indexB
                        }
                        GetSearchDirection(t) {
                            switch (this.m_count) {
                                case 1:
                                    return L.NegV(this.m_v1.w, t);
                                case 2:
                                    {
                                        let e = L.SubVV(this.m_v2.w, this.m_v1.w, t);
                                        return L.CrossVV(e, L.NegV(this.m_v1.w, L.s_t0)) > 0 ? L.CrossOneV(e, t) : L.CrossVOne(e, t)
                                    }
                                default:
                                    return t.SetZero()
                            }
                        }
                        GetClosestPoint(t) {
                            switch (this.m_count) {
                                case 0:
                                case 3:
                                default:
                                    return t.SetZero();
                                case 1:
                                    return t.Copy(this.m_v1.w);
                                case 2:
                                    return t.Set(this.m_v1.a * this.m_v1.w.x + this.m_v2.a * this.m_v2.w.x, this.m_v1.a * this.m_v1.w.y + this.m_v2.a * this.m_v2.w.y)
                            }
                        }
                        GetWitnessPoints(t, e) {
                            switch (this.m_count) {
                                case 0:
                                    break;
                                case 1:
                                    t.Copy(this.m_v1.wA), e.Copy(this.m_v1.wB);
                                    break;
                                case 2:
                                    t.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x, t.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y, e.x = this.m_v1.a * this.m_v1.wB.x + this.m_v2.a * this.m_v2.wB.x, e.y = this.m_v1.a * this.m_v1.wB.y + this.m_v2.a * this.m_v2.wB.y;
                                    break;
                                case 3:
                                    e.x = t.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x + this.m_v3.a * this.m_v3.wA.x, e.y = t.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y + this.m_v3.a * this.m_v3.wA.y
                            }
                        }
                        GetMetric() {
                            switch (this.m_count) {
                                case 0:
                                case 1:
                                default:
                                    return 0;
                                case 2:
                                    return L.DistanceVV(this.m_v1.w, this.m_v2.w);
                                case 3:
                                    return L.CrossVV(L.SubVV(this.m_v2.w, this.m_v1.w, L.s_t0), L.SubVV(this.m_v3.w, this.m_v1.w, L.s_t1))
                            }
                        }
                        Solve2() {
                            let t = this.m_v1.w,
                                e = this.m_v2.w,
                                i = L.SubVV(e, t, Y.s_e12),
                                s = -L.DotVV(t, i);
                            if (s <= 0) return this.m_v1.a = 1, void(this.m_count = 1);
                            let r = L.DotVV(e, i);
                            if (r <= 0) return this.m_v2.a = 1, this.m_count = 1, void this.m_v1.Copy(this.m_v2);
                            let o = 1 / (r + s);
                            this.m_v1.a = r * o, this.m_v2.a = s * o, this.m_count = 2
                        }
                        Solve3() {
                            let t = this.m_v1.w,
                                e = this.m_v2.w,
                                i = this.m_v3.w,
                                s = L.SubVV(e, t, Y.s_e12),
                                r = L.DotVV(t, s),
                                o = L.DotVV(e, s),
                                n = -r,
                                a = L.SubVV(i, t, Y.s_e13),
                                l = L.DotVV(t, a),
                                m = L.DotVV(i, a),
                                h = -l,
                                _ = L.SubVV(i, e, Y.s_e23),
                                u = L.DotVV(e, _),
                                c = L.DotVV(i, _),
                                d = -u,
                                p = L.CrossVV(s, a),
                                f = p * L.CrossVV(e, i),
                                y = p * L.CrossVV(i, t),
                                x = p * L.CrossVV(t, e);
                            if (n <= 0 && h <= 0) return this.m_v1.a = 1, void(this.m_count = 1);
                            if (o > 0 && n > 0 && x <= 0) {
                                let t = 1 / (o + n);
                                return this.m_v1.a = o * t, this.m_v2.a = n * t, void(this.m_count = 2)
                            }
                            if (m > 0 && h > 0 && y <= 0) {
                                let t = 1 / (m + h);
                                return this.m_v1.a = m * t, this.m_v3.a = h * t, this.m_count = 2, void this.m_v2.Copy(this.m_v3)
                            }
                            if (o <= 0 && d <= 0) return this.m_v2.a = 1, this.m_count = 1, void this.m_v1.Copy(this.m_v2);
                            if (m <= 0 && c <= 0) return this.m_v3.a = 1, this.m_count = 1, void this.m_v1.Copy(this.m_v3);
                            if (c > 0 && d > 0 && f <= 0) {
                                let t = 1 / (c + d);
                                return this.m_v2.a = c * t, this.m_v3.a = d * t, this.m_count = 2, void this.m_v1.Copy(this.m_v3)
                            }
                            let B = 1 / (f + y + x);
                            this.m_v1.a = f * B, this.m_v2.a = y * B, this.m_v3.a = x * B, this.m_count = 3
                        }
                        constructor() {
                            this.m_v1 = new Q, this.m_v2 = new Q, this.m_v3 = new Q, this.m_vertices = [], this.m_count = 0, this.m_vertices[0] = this.m_v1, this.m_vertices[1] = this.m_v2, this.m_vertices[2] = this.m_v3
                        }
                    }
                    Y.s_e12 = new L, Y.s_e13 = new L, Y.s_e23 = new L;
                    let K = new Y,
                        $ = [0, 0, 0],
                        tt = [0, 0, 0],
                        te = new L,
                        ti = new L,
                        ts = new L,
                        tr = new L,
                        to = new L;

                    function tn(e, i, s) {
                        ++t.b2_gjkCalls;
                        let r = s.proxyA,
                            o = s.proxyB,
                            n = s.transformA,
                            a = s.transformB;
                        K.ReadCache(i, r, n, o, a);
                        let l = K.m_vertices,
                            m = 0,
                            h = 0;
                        for (; h < 20;) {
                            m = K.m_count;
                            for (let t = 0; t < m; ++t) $[t] = l[t].indexA, tt[t] = l[t].indexB;
                            switch (K.m_count) {
                                case 1:
                                    break;
                                case 2:
                                    K.Solve2();
                                    break;
                                case 3:
                                    K.Solve3()
                            }
                            if (3 === K.m_count) break;
                            let e = K.GetSearchDirection(ti);
                            if (e.LengthSquared() < p) break;
                            let i = l[K.m_count];
                            i.indexA = r.GetSupport(E.MulTRV(n.q, L.NegV(e, L.s_t0), tr)), J.MulXV(n, r.GetVertex(i.indexA), i.wA), i.indexB = o.GetSupport(E.MulTRV(a.q, e, to)), J.MulXV(a, o.GetVertex(i.indexB), i.wB), L.SubVV(i.wB, i.wA, i.w), ++h, ++t.b2_gjkIters;
                            let s = !1;
                            for (let t = 0; t < m; ++t)
                                if (i.indexA === $[t] && i.indexB === tt[t]) {
                                    s = !0;
                                    break
                                }
                            if (s) break;
                            ++K.m_count
                        }
                        if (t.b2_gjkMaxIters = w(t.b2_gjkMaxIters, h), K.GetWitnessPoints(e.pointA, e.pointB), e.distance = L.DistanceVV(e.pointA, e.pointB), e.iterations = h, K.WriteCache(i), s.useRadii) {
                            let t = r.m_radius,
                                i = o.m_radius;
                            if (e.distance > t + i && e.distance > 1e-5) {
                                e.distance -= t + i;
                                let s = L.SubVV(e.pointB, e.pointA, ts);
                                s.Normalize(), e.pointA.SelfMulAdd(t, s), e.pointB.SelfMulSub(i, s)
                            } else {
                                let t = L.MidVV(e.pointA, e.pointB, te);
                                e.pointA.Copy(t), e.pointB.Copy(t), e.distance = 0
                            }
                        }
                    }
                    let ta = new L,
                        tl = new Y,
                        tm = new L,
                        th = new L,
                        t_ = new L,
                        tu = new L,
                        tc = new L,
                        td = new L;
                    (i = t.b2ContactFeatureType || (t.b2ContactFeatureType = {}))[i.e_vertex = 0] = "e_vertex", i[i.e_face = 1] = "e_face";
                    class tp {
                        get key() {
                            return this._key_invalid && (this._key_invalid = !1, this._key = this._indexA | this._indexB << 8 | this._typeA << 16 | this._typeB << 24), this._key
                        }
                        set key(t) {
                            this._key = t, this._key_invalid = !1, this._indexA = 255 & this._key, this._indexB = this._key >> 8 & 255, this._typeA = this._key >> 16 & 255, this._typeB = this._key >> 24 & 255
                        }
                        get indexA() {
                            return this._indexA
                        }
                        set indexA(t) {
                            this._indexA = t, this._key_invalid = !0
                        }
                        get indexB() {
                            return this._indexB
                        }
                        set indexB(t) {
                            this._indexB = t, this._key_invalid = !0
                        }
                        get typeA() {
                            return this._typeA
                        }
                        set typeA(t) {
                            this._typeA = t, this._key_invalid = !0
                        }
                        get typeB() {
                            return this._typeB
                        }
                        set typeB(t) {
                            this._typeB = t, this._key_invalid = !0
                        }
                        constructor() {
                            this._key = 0, this._key_invalid = !1, this._indexA = 0, this._indexB = 0, this._typeA = 0, this._typeB = 0
                        }
                    }
                    class tf {
                        Copy(t) {
                            return this.key = t.key, this
                        }
                        Clone() {
                            return (new tf).Copy(this)
                        }
                        get key() {
                            return this.cf.key
                        }
                        set key(t) {
                            this.cf.key = t
                        }
                        constructor() {
                            this.cf = new tp
                        }
                    }
                    class ty {
                        static MakeArray(t) {
                            return A(t, t => new ty)
                        }
                        Reset() {
                            this.localPoint.SetZero(), this.normalImpulse = 0, this.tangentImpulse = 0, this.id.key = 0
                        }
                        Copy(t) {
                            return this.localPoint.Copy(t.localPoint), this.normalImpulse = t.normalImpulse, this.tangentImpulse = t.tangentImpulse, this.id.Copy(t.id), this
                        }
                        constructor() {
                            this.localPoint = new L, this.normalImpulse = 0, this.tangentImpulse = 0, this.id = new tf
                        }
                    }(s = t.b2ManifoldType || (t.b2ManifoldType = {}))[s.e_unknown = -1] = "e_unknown", s[s.e_circles = 0] = "e_circles", s[s.e_faceA = 1] = "e_faceA", s[s.e_faceB = 2] = "e_faceB";
                    class tx {
                        Reset() {
                            for (let t = 0; t < 2; ++t) this.points[t].Reset();
                            this.localNormal.SetZero(), this.localPoint.SetZero(), this.type = t.b2ManifoldType.e_unknown, this.pointCount = 0
                        }
                        Copy(t) {
                            this.pointCount = t.pointCount;
                            for (let e = 0; e < 2; ++e) this.points[e].Copy(t.points[e]);
                            return this.localNormal.Copy(t.localNormal), this.localPoint.Copy(t.localPoint), this.type = t.type, this
                        }
                        Clone() {
                            return (new tx).Copy(this)
                        }
                        constructor() {
                            this.points = ty.MakeArray(2), this.localNormal = new L, this.localPoint = new L, this.type = t.b2ManifoldType.e_unknown, this.pointCount = 0
                        }
                    }
                    class tB {
                        Initialize(e, i, s, r, o) {
                            if (0 !== e.pointCount) switch (e.type) {
                                case t.b2ManifoldType.e_circles:
                                    {
                                        this.normal.Set(1, 0);
                                        let t = J.MulXV(i, e.localPoint, tB.Initialize_s_pointA),
                                            n = J.MulXV(r, e.points[0].localPoint, tB.Initialize_s_pointB);L.DistanceSquaredVV(t, n) > p && L.SubVV(n, t, this.normal).SelfNormalize();
                                        let a = L.AddVMulSV(t, s, this.normal, tB.Initialize_s_cA),
                                            l = L.SubVMulSV(n, o, this.normal, tB.Initialize_s_cB);L.MidVV(a, l, this.points[0]),
                                        this.separations[0] = L.DotVV(L.SubVV(l, a, L.s_t0), this.normal);
                                        break
                                    }
                                case t.b2ManifoldType.e_faceA:
                                    {
                                        E.MulRV(i.q, e.localNormal, this.normal);
                                        let t = J.MulXV(i, e.localPoint, tB.Initialize_s_planePoint);
                                        for (let i = 0; i < e.pointCount; ++i) {
                                            let n = J.MulXV(r, e.points[i].localPoint, tB.Initialize_s_clipPoint),
                                                a = s - L.DotVV(L.SubVV(n, t, L.s_t0), this.normal),
                                                l = L.AddVMulSV(n, a, this.normal, tB.Initialize_s_cA),
                                                m = L.SubVMulSV(n, o, this.normal, tB.Initialize_s_cB);
                                            L.MidVV(l, m, this.points[i]), this.separations[i] = L.DotVV(L.SubVV(m, l, L.s_t0), this.normal)
                                        }
                                        break
                                    }
                                case t.b2ManifoldType.e_faceB:
                                    {
                                        E.MulRV(r.q, e.localNormal, this.normal);
                                        let t = J.MulXV(r, e.localPoint, tB.Initialize_s_planePoint);
                                        for (let r = 0; r < e.pointCount; ++r) {
                                            let n = J.MulXV(i, e.points[r].localPoint, tB.Initialize_s_clipPoint),
                                                a = o - L.DotVV(L.SubVV(n, t, L.s_t0), this.normal),
                                                l = L.AddVMulSV(n, a, this.normal, tB.Initialize_s_cB),
                                                m = L.SubVMulSV(n, s, this.normal, tB.Initialize_s_cA);
                                            L.MidVV(m, l, this.points[r]), this.separations[r] = L.DotVV(L.SubVV(m, l, L.s_t0), this.normal)
                                        }
                                        this.normal.SelfNeg()
                                    }
                            }
                        }
                        constructor() {
                            this.normal = new L, this.points = L.MakeArray(2), this.separations = C(2)
                        }
                    }
                    tB.Initialize_s_pointA = new L, tB.Initialize_s_pointB = new L, tB.Initialize_s_cA = new L, tB.Initialize_s_cB = new L, tB.Initialize_s_planePoint = new L, tB.Initialize_s_clipPoint = new L, (r = t.b2PointState || (t.b2PointState = {}))[r.b2_nullState = 0] = "b2_nullState", r[r.b2_addState = 1] = "b2_addState", r[r.b2_persistState = 2] = "b2_persistState", r[r.b2_removeState = 3] = "b2_removeState";
                    class tS {
                        static MakeArray(t) {
                            return A(t, t => new tS)
                        }
                        Copy(t) {
                            return this.v.Copy(t.v), this.id.Copy(t.id), this
                        }
                        constructor() {
                            this.v = new L, this.id = new tf
                        }
                    }
                    class tb {
                        Copy(t) {
                            return this.p1.Copy(t.p1), this.p2.Copy(t.p2), this.maxFraction = t.maxFraction, this
                        }
                        constructor() {
                            this.p1 = new L, this.p2 = new L, this.maxFraction = 1
                        }
                    }
                    class tA {
                        Copy(t) {
                            return this.normal.Copy(t.normal), this.fraction = t.fraction, this
                        }
                        constructor() {
                            this.normal = new L, this.fraction = 0
                        }
                    }
                    class tC {
                        Copy(t) {
                            return this.lowerBound.Copy(t.lowerBound), this.upperBound.Copy(t.upperBound), this
                        }
                        IsValid() {
                            let t = this.upperBound.x - this.lowerBound.x,
                                e = this.upperBound.y - this.lowerBound.y;
                            return t >= 0 && e >= 0 && this.lowerBound.IsValid() && this.upperBound.IsValid()
                        }
                        GetCenter() {
                            return L.MidVV(this.lowerBound, this.upperBound, this.m_cache_center)
                        }
                        GetExtents() {
                            return L.ExtVV(this.lowerBound, this.upperBound, this.m_cache_extent)
                        }
                        GetPerimeter() {
                            return 2 * (this.upperBound.x - this.lowerBound.x + (this.upperBound.y - this.lowerBound.y))
                        }
                        Combine1(t) {
                            return this.lowerBound.x = V(this.lowerBound.x, t.lowerBound.x), this.lowerBound.y = V(this.lowerBound.y, t.lowerBound.y), this.upperBound.x = w(this.upperBound.x, t.upperBound.x), this.upperBound.y = w(this.upperBound.y, t.upperBound.y), this
                        }
                        Combine2(t, e) {
                            return this.lowerBound.x = V(t.lowerBound.x, e.lowerBound.x), this.lowerBound.y = V(t.lowerBound.y, e.lowerBound.y), this.upperBound.x = w(t.upperBound.x, e.upperBound.x), this.upperBound.y = w(t.upperBound.y, e.upperBound.y), this
                        }
                        static Combine(t, e, i) {
                            return i.Combine2(t, e), i
                        }
                        Contains(t) {
                            return this.lowerBound.x <= t.lowerBound.x && this.lowerBound.y <= t.lowerBound.y && t.upperBound.x <= this.upperBound.x && t.upperBound.y <= this.upperBound.y
                        }
                        RayCast(t, e) {
                            let i = -1e37,
                                s = 1e37,
                                r = e.p1.x,
                                o = e.p1.y,
                                n = e.p2.x - e.p1.x,
                                a = e.p2.y - e.p1.y,
                                l = v(n),
                                m = v(a),
                                h = t.normal;
                            if (l < 1e-5) {
                                if (r < this.lowerBound.x || this.upperBound.x < r) return !1
                            } else {
                                let t = 1 / n,
                                    e = (this.lowerBound.x - r) * t,
                                    o = (this.upperBound.x - r) * t,
                                    a = -1;
                                if (e > o) {
                                    let t = e;
                                    e = o, o = t, a = 1
                                }
                                if (e > i && (h.x = a, h.y = 0, i = e), i > (s = V(s, o))) return !1
                            }
                            if (m < 1e-5) {
                                if (o < this.lowerBound.y || this.upperBound.y < o) return !1
                            } else {
                                let t = 1 / a,
                                    e = (this.lowerBound.y - o) * t,
                                    r = (this.upperBound.y - o) * t,
                                    n = -1;
                                if (e > r) {
                                    let t = e;
                                    e = r, r = t, n = 1
                                }
                                if (e > i && (h.x = 0, h.y = n, i = e), i > (s = V(s, r))) return !1
                            }
                            return !(i < 0 || e.maxFraction < i || (t.fraction = i, 0))
                        }
                        TestContain(t) {
                            return !(t.x < this.lowerBound.x || this.upperBound.x < t.x || t.y < this.lowerBound.y || this.upperBound.y < t.y)
                        }
                        TestOverlap(t) {
                            let e = t.lowerBound.x - this.upperBound.x,
                                i = t.lowerBound.y - this.upperBound.y,
                                s = this.lowerBound.x - t.upperBound.x,
                                r = this.lowerBound.y - t.upperBound.y;
                            return !(e > 0 || i > 0 || s > 0 || r > 0)
                        }
                        constructor() {
                            this.lowerBound = new L, this.upperBound = new L, this.m_cache_center = new L, this.m_cache_extent = new L
                        }
                    }

                    function tg(t, e) {
                        let i = e.lowerBound.x - t.upperBound.x,
                            s = e.lowerBound.y - t.upperBound.y,
                            r = t.lowerBound.x - e.upperBound.x,
                            o = t.lowerBound.y - e.upperBound.y;
                        return !(i > 0 || s > 0 || r > 0 || o > 0)
                    }

                    function tv(e, i, s, r, o) {
                        let n = 0,
                            a = i[0],
                            l = i[1],
                            m = L.DotVV(s, a.v) - r,
                            h = L.DotVV(s, l.v) - r;
                        if (m <= 0 && e[n++].Copy(a), h <= 0 && e[n++].Copy(l), m * h < 0) {
                            let i = m / (m - h),
                                s = e[n].v;
                            s.x = a.v.x + i * (l.v.x - a.v.x), s.y = a.v.y + i * (l.v.y - a.v.y);
                            let r = e[n].id;
                            r.cf.indexA = o, r.cf.indexB = a.id.cf.indexB, r.cf.typeA = t.b2ContactFeatureType.e_vertex, r.cf.typeB = t.b2ContactFeatureType.e_face, ++n
                        }
                        return n
                    }
                    let tV = new Z,
                        tw = new W,
                        tM = new H;

                    function tP(t, e, i, s, r, o) {
                        let n = tV.Reset();
                        n.proxyA.SetShape(t, e), n.proxyB.SetShape(i, s), n.transformA.Copy(r), n.transformB.Copy(o), n.useRadii = !0;
                        let a = tw.Reset();
                        a.count = 0;
                        let l = tM.Reset();
                        return tn(l, a, n), l.distance < 1e-4
                    }

                    function tI(t) {
                        if (null === t) throw Error();
                        return t
                    }
                    class tG {
                        IsLeaf() {
                            return null === this.child1
                        }
                        constructor(t = 0) {
                            this.m_id = 0, this.aabb = new tC, this.parent = null, this.child1 = null, this.child2 = null, this.height = 0, this.m_id = t
                        }
                    }
                    class tD {
                        Query(t, e) {
                            if (null === this.m_root) return;
                            let i = this.m_stack.Reset();
                            for (i.Push(this.m_root); i.GetCount() > 0;) {
                                let s = i.Pop();
                                if (s.aabb.TestOverlap(t)) {
                                    if (s.IsLeaf()) {
                                        if (!e(s)) return
                                    } else i.Push(tI(s.child1)), i.Push(tI(s.child2))
                                }
                            }
                        }
                        QueryPoint(t, e) {
                            if (null === this.m_root) return;
                            let i = this.m_stack.Reset();
                            for (i.Push(this.m_root); i.GetCount() > 0;) {
                                let s = i.Pop();
                                if (s.aabb.TestContain(t)) {
                                    if (s.IsLeaf()) {
                                        if (!e(s)) return
                                    } else i.Push(tI(s.child1)), i.Push(tI(s.child2))
                                }
                            }
                        }
                        RayCast(t, e) {
                            if (null === this.m_root) return;
                            let i = t.p1,
                                s = t.p2,
                                r = L.SubVV(s, i, tD.s_r);
                            r.Normalize();
                            let o = L.CrossOneV(r, tD.s_v),
                                n = L.AbsV(o, tD.s_abs_v),
                                a = t.maxFraction,
                                l = tD.s_segmentAABB,
                                m = i.x + a * (s.x - i.x),
                                h = i.y + a * (s.y - i.y);
                            l.lowerBound.x = V(i.x, m), l.lowerBound.y = V(i.y, h), l.upperBound.x = w(i.x, m), l.upperBound.y = w(i.y, h);
                            let _ = this.m_stack.Reset();
                            for (_.Push(this.m_root); _.GetCount() > 0;) {
                                let r = _.Pop();
                                if (!tg(r.aabb, l)) continue;
                                let u = r.aabb.GetCenter(),
                                    c = r.aabb.GetExtents();
                                if (!(v(L.DotVV(o, L.SubVV(i, u, L.s_t0))) - L.DotVV(n, c) > 0)) {
                                    if (r.IsLeaf()) {
                                        let o = tD.s_subInput;
                                        o.p1.Copy(t.p1), o.p2.Copy(t.p2), o.maxFraction = a;
                                        let n = e(o, r);
                                        if (0 === n) return;
                                        n > 0 && (a = n, m = i.x + a * (s.x - i.x), h = i.y + a * (s.y - i.y), l.lowerBound.x = V(i.x, m), l.lowerBound.y = V(i.y, h), l.upperBound.x = w(i.x, m), l.upperBound.y = w(i.y, h))
                                    } else _.Push(tI(r.child1)), _.Push(tI(r.child2))
                                }
                            }
                        }
                        AllocateNode() {
                            if (this.m_freeList) {
                                let t = this.m_freeList;
                                return this.m_freeList = t.parent, t.parent = null, t.child1 = null, t.child2 = null, t.height = 0, delete t.userData, t
                            }
                            return new tG(tD.s_node_id++)
                        }
                        FreeNode(t) {
                            t.parent = this.m_freeList, t.child1 = null, t.child2 = null, t.height = -1, delete t.userData, this.m_freeList = t
                        }
                        CreateProxy(t, e) {
                            let i = this.AllocateNode();
                            return i.aabb.lowerBound.x = t.lowerBound.x - .1, i.aabb.lowerBound.y = t.lowerBound.y - .1, i.aabb.upperBound.x = t.upperBound.x + .1, i.aabb.upperBound.y = t.upperBound.y + .1, i.userData = e, i.height = 0, this.InsertLeaf(i), i
                        }
                        DestroyProxy(t) {
                            this.RemoveLeaf(t), this.FreeNode(t)
                        }
                        MoveProxy(t, e, i) {
                            if (t.aabb.Contains(e)) return !1;
                            this.RemoveLeaf(t);
                            let s = .1 + 2 * (i.x > 0 ? i.x : -i.x),
                                r = .1 + 2 * (i.y > 0 ? i.y : -i.y);
                            return t.aabb.lowerBound.x = e.lowerBound.x - s, t.aabb.lowerBound.y = e.lowerBound.y - r, t.aabb.upperBound.x = e.upperBound.x + s, t.aabb.upperBound.y = e.upperBound.y + r, this.InsertLeaf(t), !0
                        }
                        InsertLeaf(t) {
                            if (++this.m_insertionCount, null === this.m_root) return this.m_root = t, void(this.m_root.parent = null);
                            let e = t.aabb,
                                i = this.m_root;
                            for (; !i.IsLeaf();) {
                                let t, s, r;
                                let o = tI(i.child1),
                                    n = tI(i.child2),
                                    a = i.aabb.GetPerimeter(),
                                    l = tD.s_combinedAABB;
                                l.Combine2(i.aabb, e);
                                let m = l.GetPerimeter(),
                                    h = 2 * m,
                                    _ = 2 * (m - a),
                                    u = tD.s_aabb;
                                if (o.IsLeaf() ? (u.Combine2(e, o.aabb), t = u.GetPerimeter() + _) : (u.Combine2(e, o.aabb), s = o.aabb.GetPerimeter(), t = u.GetPerimeter() - s + _), n.IsLeaf() ? (u.Combine2(e, n.aabb), r = u.GetPerimeter() + _) : (u.Combine2(e, n.aabb), s = n.aabb.GetPerimeter(), r = u.GetPerimeter() - s + _), h < t && h < r) break;
                                i = t < r ? o : n
                            }
                            let s = i,
                                r = s.parent,
                                o = this.AllocateNode();
                            o.parent = r, delete o.userData, o.aabb.Combine2(e, s.aabb), o.height = s.height + 1, r ? (r.child1 === s ? r.child1 = o : r.child2 = o, o.child1 = s, o.child2 = t, s.parent = o, t.parent = o) : (o.child1 = s, o.child2 = t, s.parent = o, t.parent = o, this.m_root = o);
                            let n = t.parent;
                            for (; null !== n;) {
                                let t = tI((n = this.Balance(n)).child1),
                                    e = tI(n.child2);
                                n.height = 1 + w(t.height, e.height), n.aabb.Combine2(t.aabb, e.aabb), n = n.parent
                            }
                        }
                        RemoveLeaf(t) {
                            let e;
                            if (t === this.m_root) return void(this.m_root = null);
                            let i = tI(t.parent),
                                s = i && i.parent;
                            if (e = i.child1 === t ? tI(i.child2) : tI(i.child1), s) {
                                s.child1 === i ? s.child1 = e : s.child2 = e, e.parent = s, this.FreeNode(i);
                                let t = s;
                                for (; t;) {
                                    let e = tI((t = this.Balance(t)).child1),
                                        i = tI(t.child2);
                                    t.aabb.Combine2(e.aabb, i.aabb), t.height = 1 + w(e.height, i.height), t = t.parent
                                }
                            } else this.m_root = e, e.parent = null, this.FreeNode(i)
                        }
                        Balance(t) {
                            if (t.IsLeaf() || t.height < 2) return t;
                            let e = tI(t.child1),
                                i = tI(t.child2),
                                s = i.height - e.height;
                            if (s > 1) {
                                let s = tI(i.child1),
                                    r = tI(i.child2);
                                return i.child1 = t, i.parent = t.parent, t.parent = i, null !== i.parent ? i.parent.child1 === t ? i.parent.child1 = i : i.parent.child2 = i : this.m_root = i, s.height > r.height ? (i.child2 = s, t.child2 = r, r.parent = t, t.aabb.Combine2(e.aabb, r.aabb), i.aabb.Combine2(t.aabb, s.aabb), t.height = 1 + w(e.height, r.height), i.height = 1 + w(t.height, s.height)) : (i.child2 = r, t.child2 = s, s.parent = t, t.aabb.Combine2(e.aabb, s.aabb), i.aabb.Combine2(t.aabb, r.aabb), t.height = 1 + w(e.height, s.height), i.height = 1 + w(t.height, r.height)), i
                            }
                            if (s < -1) {
                                let s = tI(e.child1),
                                    r = tI(e.child2);
                                return e.child1 = t, e.parent = t.parent, t.parent = e, null !== e.parent ? e.parent.child1 === t ? e.parent.child1 = e : e.parent.child2 = e : this.m_root = e, s.height > r.height ? (e.child2 = s, t.child1 = r, r.parent = t, t.aabb.Combine2(i.aabb, r.aabb), e.aabb.Combine2(t.aabb, s.aabb), t.height = 1 + w(i.height, r.height), e.height = 1 + w(t.height, s.height)) : (e.child2 = r, t.child1 = s, s.parent = t, t.aabb.Combine2(i.aabb, s.aabb), e.aabb.Combine2(t.aabb, r.aabb), t.height = 1 + w(i.height, s.height), e.height = 1 + w(t.height, r.height)), e
                            }
                            return t
                        }
                        GetHeight() {
                            return null === this.m_root ? 0 : this.m_root.height
                        }
                        static GetAreaNode(t) {
                            return null === t || t.IsLeaf() ? 0 : t.aabb.GetPerimeter() + (tD.GetAreaNode(t.child1) + tD.GetAreaNode(t.child2))
                        }
                        GetAreaRatio() {
                            if (null === this.m_root) return 0;
                            let t = this.m_root.aabb.GetPerimeter();
                            return tD.GetAreaNode(this.m_root) / t
                        }
                        ComputeHeightNode(t) {
                            return !t || t.IsLeaf() ? 0 : 1 + w(this.ComputeHeightNode(t.child1), this.ComputeHeightNode(t.child2))
                        }
                        ComputeHeight() {
                            return this.ComputeHeightNode(this.m_root)
                        }
                        ValidateStructure(t) {
                            if (null === t || (this.m_root, t.IsLeaf())) return;
                            let e = tI(t.child1),
                                i = tI(t.child2);
                            this.ValidateStructure(e), this.ValidateStructure(i)
                        }
                        ValidateMetrics(t) {
                            if (null === t || t.IsLeaf()) return;
                            let e = tI(t.child1),
                                i = tI(t.child2);
                            tD.s_aabb.Combine2(e.aabb, i.aabb), this.ValidateMetrics(e), this.ValidateMetrics(i)
                        }
                        Validate() {}
                        static GetMaxBalanceNode(t, e) {
                            if (null === t || t.height <= 1) return e;
                            let i = tI(t.child1);
                            return w(e, v(tI(t.child2).height - i.height))
                        }
                        GetMaxBalance() {
                            return tD.GetMaxBalanceNode(this.m_root, 0)
                        }
                        RebuildBottomUp() {
                            this.Validate()
                        }
                        static ShiftOriginNode(t, e) {
                            if (null === t || t.height <= 1) return;
                            let i = t.child1,
                                s = t.child2;
                            tD.ShiftOriginNode(i, e), tD.ShiftOriginNode(s, e), t.aabb.lowerBound.SelfSub(e), t.aabb.upperBound.SelfSub(e)
                        }
                        ShiftOrigin(t) {
                            tD.ShiftOriginNode(this.m_root, t)
                        }
                        constructor() {
                            this.m_root = null, this.m_freeList = null, this.m_path = 0, this.m_insertionCount = 0, this.m_stack = new X(256)
                        }
                    }
                    tD.s_r = new L, tD.s_v = new L, tD.s_abs_v = new L, tD.s_segmentAABB = new tC, tD.s_subInput = new tb, tD.s_combinedAABB = new tC, tD.s_aabb = new tC, tD.s_node_id = 0;
                    class tF {
                        constructor(t, e) {
                            this.proxyA = t, this.proxyB = e
                        }
                    }
                    class tT {
                        CreateProxy(t, e) {
                            let i = this.m_tree.CreateProxy(t, e);
                            return ++this.m_proxyCount, this.BufferMove(i), i
                        }
                        DestroyProxy(t) {
                            this.UnBufferMove(t), --this.m_proxyCount, this.m_tree.DestroyProxy(t)
                        }
                        MoveProxy(t, e, i) {
                            this.m_tree.MoveProxy(t, e, i) && this.BufferMove(t)
                        }
                        TouchProxy(t) {
                            this.BufferMove(t)
                        }
                        GetProxyCount() {
                            return this.m_proxyCount
                        }
                        UpdatePairs(t) {
                            this.m_pairCount = 0;
                            for (let t = 0; t < this.m_moveCount; ++t) {
                                let e = this.m_moveBuffer[t];
                                if (null === e) continue;
                                let i = e.aabb;
                                this.m_tree.Query(i, t => {
                                    let i, s;
                                    if (t.m_id === e.m_id) return !0;
                                    if (t.m_id < e.m_id ? (i = t, s = e) : (i = e, s = t), this.m_pairCount === this.m_pairBuffer.length) this.m_pairBuffer[this.m_pairCount] = new tF(i, s);
                                    else {
                                        let t = this.m_pairBuffer[this.m_pairCount];
                                        t.proxyA = i, t.proxyB = s
                                    }
                                    return ++this.m_pairCount, !0
                                })
                            }
                            this.m_moveCount = 0, this.m_pairBuffer.length = this.m_pairCount, this.m_pairBuffer.sort(tL);
                            let e = 0;
                            for (; e < this.m_pairCount;) {
                                let i = this.m_pairBuffer[e];
                                for (t(i.proxyA.userData, i.proxyB.userData), ++e; e < this.m_pairCount;) {
                                    let t = this.m_pairBuffer[e];
                                    if (t.proxyA.m_id !== i.proxyA.m_id || t.proxyB.m_id !== i.proxyB.m_id) break;
                                    ++e
                                }
                            }
                        }
                        Query(t, e) {
                            this.m_tree.Query(t, e)
                        }
                        QueryPoint(t, e) {
                            this.m_tree.QueryPoint(t, e)
                        }
                        RayCast(t, e) {
                            this.m_tree.RayCast(t, e)
                        }
                        GetTreeHeight() {
                            return this.m_tree.GetHeight()
                        }
                        GetTreeBalance() {
                            return this.m_tree.GetMaxBalance()
                        }
                        GetTreeQuality() {
                            return this.m_tree.GetAreaRatio()
                        }
                        ShiftOrigin(t) {
                            this.m_tree.ShiftOrigin(t)
                        }
                        BufferMove(t) {
                            this.m_moveBuffer[this.m_moveCount] = t, ++this.m_moveCount
                        }
                        UnBufferMove(t) {
                            let e = this.m_moveBuffer.indexOf(t);
                            this.m_moveBuffer[e] = null
                        }
                        constructor() {
                            this.m_tree = new tD, this.m_proxyCount = 0, this.m_moveCount = 0, this.m_moveBuffer = [], this.m_pairCount = 0, this.m_pairBuffer = []
                        }
                    }

                    function tL(t, e) {
                        return t.proxyA.m_id === e.proxyA.m_id ? t.proxyB.m_id - e.proxyB.m_id : t.proxyA.m_id - e.proxyA.m_id
                    }
                    t.b2_toiTime = 0, t.b2_toiMaxTime = 0, t.b2_toiCalls = 0, t.b2_toiIters = 0, t.b2_toiMaxIters = 0, t.b2_toiRootIters = 0, t.b2_toiMaxRootIters = 0;
                    let tR = new J,
                        tk = new J,
                        tq = new L,
                        tz = new L,
                        tE = new L,
                        tJ = new L,
                        tj = new L;
                    class tO {
                        constructor() {
                            this.proxyA = new U, this.proxyB = new U, this.sweepA = new j, this.sweepB = new j, this.tMax = 0
                        }
                    }(o = t.b2TOIOutputState || (t.b2TOIOutputState = {}))[o.e_unknown = 0] = "e_unknown", o[o.e_failed = 1] = "e_failed", o[o.e_overlapped = 2] = "e_overlapped", o[o.e_touching = 3] = "e_touching", o[o.e_separated = 4] = "e_separated";
                    class tN {
                        constructor() {
                            this.state = t.b2TOIOutputState.e_unknown, this.t = 0
                        }
                    }(n = t.b2SeparationFunctionType || (t.b2SeparationFunctionType = {}))[n.e_unknown = -1] = "e_unknown", n[n.e_points = 0] = "e_points", n[n.e_faceA = 1] = "e_faceA", n[n.e_faceB = 2] = "e_faceB";
                    class tX {
                        Initialize(e, i, s, r, o, n) {
                            this.m_proxyA = i, this.m_proxyB = r;
                            let a = e.count;
                            if (this.m_sweepA.Copy(s), this.m_sweepB.Copy(o), this.m_sweepA.GetTransform(tR, n), this.m_sweepB.GetTransform(tk, n), 1 === a) {
                                this.m_type = t.b2SeparationFunctionType.e_points;
                                let i = this.m_proxyA.GetVertex(e.indexA[0]),
                                    s = this.m_proxyB.GetVertex(e.indexB[0]),
                                    r = J.MulXV(tR, i, tq),
                                    o = J.MulXV(tk, s, tz);
                                L.SubVV(o, r, this.m_axis);
                                let n = this.m_axis.Normalize();
                                return this.m_localPoint.SetZero(), n
                            }
                            if (e.indexA[0] === e.indexA[1]) {
                                this.m_type = t.b2SeparationFunctionType.e_faceB;
                                let i = this.m_proxyB.GetVertex(e.indexB[0]),
                                    s = this.m_proxyB.GetVertex(e.indexB[1]);
                                L.CrossVOne(L.SubVV(s, i, L.s_t0), this.m_axis).SelfNormalize();
                                let r = E.MulRV(tk.q, this.m_axis, tE);
                                L.MidVV(i, s, this.m_localPoint);
                                let o = J.MulXV(tk, this.m_localPoint, tz),
                                    n = this.m_proxyA.GetVertex(e.indexA[0]),
                                    a = J.MulXV(tR, n, tq),
                                    l = L.DotVV(L.SubVV(a, o, L.s_t0), r);
                                return l < 0 && (this.m_axis.SelfNeg(), l = -l), l
                            } {
                                this.m_type = t.b2SeparationFunctionType.e_faceA;
                                let i = this.m_proxyA.GetVertex(e.indexA[0]),
                                    s = this.m_proxyA.GetVertex(e.indexA[1]);
                                L.CrossVOne(L.SubVV(s, i, L.s_t0), this.m_axis).SelfNormalize();
                                let r = E.MulRV(tR.q, this.m_axis, tE);
                                L.MidVV(i, s, this.m_localPoint);
                                let o = J.MulXV(tR, this.m_localPoint, tq),
                                    n = this.m_proxyB.GetVertex(e.indexB[0]),
                                    a = J.MulXV(tk, n, tz),
                                    l = L.DotVV(L.SubVV(a, o, L.s_t0), r);
                                return l < 0 && (this.m_axis.SelfNeg(), l = -l), l
                            }
                        }
                        FindMinSeparation(e, i, s) {
                            switch (this.m_sweepA.GetTransform(tR, s), this.m_sweepB.GetTransform(tk, s), this.m_type) {
                                case t.b2SeparationFunctionType.e_points:
                                    {
                                        let t = E.MulTRV(tR.q, this.m_axis, tJ),
                                            s = E.MulTRV(tk.q, L.NegV(this.m_axis, L.s_t0), tj);e[0] = this.m_proxyA.GetSupport(t),
                                        i[0] = this.m_proxyB.GetSupport(s);
                                        let r = this.m_proxyA.GetVertex(e[0]),
                                            o = this.m_proxyB.GetVertex(i[0]),
                                            n = J.MulXV(tR, r, tq),
                                            a = J.MulXV(tk, o, tz);
                                        return L.DotVV(L.SubVV(a, n, L.s_t0), this.m_axis)
                                    }
                                case t.b2SeparationFunctionType.e_faceA:
                                    {
                                        let t = E.MulRV(tR.q, this.m_axis, tE),
                                            s = J.MulXV(tR, this.m_localPoint, tq),
                                            r = E.MulTRV(tk.q, L.NegV(t, L.s_t0), tj);e[0] = -1,
                                        i[0] = this.m_proxyB.GetSupport(r);
                                        let o = this.m_proxyB.GetVertex(i[0]),
                                            n = J.MulXV(tk, o, tz);
                                        return L.DotVV(L.SubVV(n, s, L.s_t0), t)
                                    }
                                case t.b2SeparationFunctionType.e_faceB:
                                    {
                                        let t = E.MulRV(tk.q, this.m_axis, tE),
                                            s = J.MulXV(tk, this.m_localPoint, tz),
                                            r = E.MulTRV(tR.q, L.NegV(t, L.s_t0), tJ);i[0] = -1,
                                        e[0] = this.m_proxyA.GetSupport(r);
                                        let o = this.m_proxyA.GetVertex(e[0]),
                                            n = J.MulXV(tR, o, tq);
                                        return L.DotVV(L.SubVV(n, s, L.s_t0), t)
                                    }
                                default:
                                    return e[0] = -1, i[0] = -1, 0
                            }
                        }
                        Evaluate(e, i, s) {
                            switch (this.m_sweepA.GetTransform(tR, s), this.m_sweepB.GetTransform(tk, s), this.m_type) {
                                case t.b2SeparationFunctionType.e_points:
                                    {
                                        let t = this.m_proxyA.GetVertex(e),
                                            s = this.m_proxyB.GetVertex(i),
                                            r = J.MulXV(tR, t, tq),
                                            o = J.MulXV(tk, s, tz);
                                        return L.DotVV(L.SubVV(o, r, L.s_t0), this.m_axis)
                                    }
                                case t.b2SeparationFunctionType.e_faceA:
                                    {
                                        let t = E.MulRV(tR.q, this.m_axis, tE),
                                            e = J.MulXV(tR, this.m_localPoint, tq),
                                            s = this.m_proxyB.GetVertex(i),
                                            r = J.MulXV(tk, s, tz);
                                        return L.DotVV(L.SubVV(r, e, L.s_t0), t)
                                    }
                                case t.b2SeparationFunctionType.e_faceB:
                                    {
                                        let t = E.MulRV(tk.q, this.m_axis, tE),
                                            i = J.MulXV(tk, this.m_localPoint, tz),
                                            s = this.m_proxyA.GetVertex(e),
                                            r = J.MulXV(tR, s, tq);
                                        return L.DotVV(L.SubVV(r, i, L.s_t0), t)
                                    }
                                default:
                                    return 0
                            }
                        }
                        constructor() {
                            this.m_sweepA = new j, this.m_sweepB = new j, this.m_type = t.b2SeparationFunctionType.e_unknown, this.m_localPoint = new L, this.m_axis = new L
                        }
                    }
                    let tU = new N,
                        tW = new W,
                        tZ = new Z,
                        tH = new H,
                        tQ = new tX,
                        tY = [0],
                        tK = [0],
                        t$ = new j,
                        t0 = new j;

                    function t2(e, i) {
                        let s = tU.Reset();
                        ++t.b2_toiCalls, e.state = t.b2TOIOutputState.e_unknown, e.t = i.tMax;
                        let r = i.proxyA,
                            o = i.proxyB,
                            n = w(8, r.m_count, o.m_count),
                            a = t$.Copy(i.sweepA),
                            l = t0.Copy(i.sweepB);
                        a.Normalize(), l.Normalize();
                        let m = i.tMax,
                            h = w(.008, r.m_radius + o.m_radius - .024),
                            _ = 0,
                            u = 0;
                        for (tW.count = 0, tZ.proxyA.Copy(i.proxyA), tZ.proxyB.Copy(i.proxyB), tZ.useRadii = !1;;) {
                            if (a.GetTransform(tR, _), l.GetTransform(tk, _), tZ.transformA.Copy(tR), tZ.transformB.Copy(tk), tn(tH, tW, tZ), tH.distance <= 0) {
                                e.state = t.b2TOIOutputState.e_overlapped, e.t = 0;
                                break
                            }
                            if (tH.distance < h + .002) {
                                e.state = t.b2TOIOutputState.e_touching, e.t = _;
                                break
                            }
                            tQ.Initialize(tW, r, a, o, l, _);
                            let i = !1,
                                s = m,
                                c = 0;
                            for (;;) {
                                let r = tQ.FindMinSeparation(tY, tK, s);
                                if (r > h + .002) {
                                    e.state = t.b2TOIOutputState.e_separated, e.t = m, i = !0;
                                    break
                                }
                                if (r > h - .002) {
                                    _ = s;
                                    break
                                }
                                let o = tQ.Evaluate(tY[0], tK[0], _);
                                if (o < h - .002) {
                                    e.state = t.b2TOIOutputState.e_failed, e.t = _, i = !0;
                                    break
                                }
                                if (o <= h + .002) {
                                    e.state = t.b2TOIOutputState.e_touching, e.t = _, i = !0;
                                    break
                                }
                                let a = 0,
                                    l = _,
                                    u = s;
                                for (;;) {
                                    let e = 0;
                                    e = 1 & a ? l + (h - o) * (u - l) / (r - o) : .5 * (l + u), ++a, ++t.b2_toiRootIters;
                                    let i = tQ.Evaluate(tY[0], tK[0], e);
                                    if (.002 > v(i - h)) {
                                        s = e;
                                        break
                                    }
                                    if (i > h ? (l = e, o = i) : (u = e, r = i), 50 === a) break
                                }
                                if (t.b2_toiMaxRootIters = w(t.b2_toiMaxRootIters, a), ++c === n) break
                            }
                            if (++u, ++t.b2_toiIters, i) break;
                            if (20 === u) {
                                e.state = t.b2TOIOutputState.e_failed, e.t = _;
                                break
                            }
                        }
                        t.b2_toiMaxIters = w(t.b2_toiMaxIters, u);
                        let c = s.GetMilliseconds();
                        t.b2_toiMaxTime = w(t.b2_toiMaxTime, c), t.b2_toiTime += c
                    }
                    let t1 = new L,
                        t5 = new L;

                    function t3(e, i, s, r, o) {
                        e.pointCount = 0;
                        let n = J.MulXV(s, i.m_p, t1),
                            a = J.MulXV(o, r.m_p, t5),
                            l = L.DistanceSquaredVV(n, a),
                            m = i.m_radius + r.m_radius;
                        l > m * m || (e.type = t.b2ManifoldType.e_circles, e.localPoint.Copy(i.m_p), e.localNormal.SetZero(), e.pointCount = 1, e.points[0].localPoint.Copy(r.m_p), e.points[0].id.key = 0)
                    }
                    let t8 = new L,
                        t7 = new L,
                        t6 = new L;

                    function t4(e, i, s, r, o) {
                        e.pointCount = 0;
                        let n = J.MulXV(o, r.m_p, t8),
                            a = J.MulTXV(s, n, t7),
                            l = 0,
                            m = -1e37,
                            h = i.m_radius + r.m_radius,
                            _ = i.m_count,
                            u = i.m_vertices,
                            c = i.m_normals;
                        for (let t = 0; t < _; ++t) {
                            let e = L.DotVV(c[t], L.SubVV(a, u[t], L.s_t0));
                            if (e > h) return;
                            e > m && (m = e, l = t)
                        }
                        let d = l,
                            p = u[d],
                            f = u[(d + 1) % _];
                        if (m < 1e-5) return e.pointCount = 1, e.type = t.b2ManifoldType.e_faceA, e.localNormal.Copy(c[l]), L.MidVV(p, f, e.localPoint), e.points[0].localPoint.Copy(r.m_p), void(e.points[0].id.key = 0);
                        let y = L.DotVV(L.SubVV(a, p, L.s_t0), L.SubVV(f, p, L.s_t1)),
                            x = L.DotVV(L.SubVV(a, f, L.s_t0), L.SubVV(p, f, L.s_t1));
                        if (y <= 0) {
                            if (L.DistanceSquaredVV(a, p) > h * h) return;
                            e.pointCount = 1, e.type = t.b2ManifoldType.e_faceA, L.SubVV(a, p, e.localNormal).SelfNormalize(), e.localPoint.Copy(p), e.points[0].localPoint.Copy(r.m_p), e.points[0].id.key = 0
                        } else if (x <= 0) {
                            if (L.DistanceSquaredVV(a, f) > h * h) return;
                            e.pointCount = 1, e.type = t.b2ManifoldType.e_faceA, L.SubVV(a, f, e.localNormal).SelfNormalize(), e.localPoint.Copy(f), e.points[0].localPoint.Copy(r.m_p), e.points[0].id.key = 0
                        } else {
                            let i = L.MidVV(p, f, t6);
                            if (L.DotVV(L.SubVV(a, i, L.s_t1), c[d]) > h) return;
                            e.pointCount = 1, e.type = t.b2ManifoldType.e_faceA, e.localNormal.Copy(c[d]).SelfNormalize(), e.localPoint.Copy(i), e.points[0].localPoint.Copy(r.m_p), e.points[0].id.key = 0
                        }
                    }
                    let t9 = new L,
                        et = new L,
                        ee = new L,
                        ei = new L;

                    function es(t, e, i, s, r) {
                        let o = t.m_vertices,
                            n = t.m_normals,
                            a = s.m_count,
                            l = s.m_vertices,
                            m = E.MulRV(e.q, n[i], t9),
                            h = E.MulTRV(r.q, m, et),
                            _ = 0,
                            u = 1e37;
                        for (let t = 0; t < a; ++t) {
                            let e = L.DotVV(l[t], h);
                            e < u && (u = e, _ = t)
                        }
                        let c = J.MulXV(e, o[i], ee),
                            d = J.MulXV(r, l[_], ei);
                        return L.DotVV(L.SubVV(d, c, L.s_t0), m)
                    }
                    let er = new L,
                        eo = new L;

                    function en(t, e, i, s, r) {
                        let o = e.m_count,
                            n = e.m_normals,
                            a = L.SubVV(J.MulXV(r, s.m_centroid, L.s_t0), J.MulXV(i, e.m_centroid, L.s_t1), er),
                            l = E.MulTRV(i.q, a, eo),
                            m = 0,
                            h = -1e37;
                        for (let t = 0; t < o; ++t) {
                            let e = L.DotVV(n[t], l);
                            e > h && (h = e, m = t)
                        }
                        let _ = es(e, i, m, s, r),
                            u = (m + o - 1) % o,
                            c = es(e, i, u, s, r),
                            d = (m + 1) % o,
                            p = es(e, i, d, s, r),
                            f = 0,
                            y = 0,
                            x = 0;
                        if (c > _ && c > p) x = -1, f = u, y = c;
                        else {
                            if (!(p > _)) return t[0] = m, _;
                            x = 1, f = d, y = p
                        }
                        for (;
                            (_ = es(e, i, m = -1 === x ? (f + o - 1) % o : (f + 1) % o, s, r)) > y;) f = m, y = _;
                        return t[0] = f, y
                    }
                    let ea = new L,
                        el = tS.MakeArray(2),
                        em = tS.MakeArray(2),
                        eh = tS.MakeArray(2),
                        e_ = [0],
                        eu = [0],
                        ec = new L,
                        ed = new L,
                        ep = new L,
                        ef = new L,
                        ey = new L,
                        ex = new L,
                        eB = new L,
                        eS = new L;

                    function eb(e, i, s, r, o) {
                        e.pointCount = 0;
                        let n = i.m_radius + r.m_radius;
                        e_[0] = 0;
                        let a = en(e_, i, s, r, o);
                        if (a > n) return;
                        eu[0] = 0;
                        let l = en(eu, r, o, i, s);
                        if (l > n) return;
                        let m, h, _, u, c = 0,
                            d = 0;
                        l > .98 * a + .001 ? (m = r, h = i, _ = o, u = s, c = eu[0], e.type = t.b2ManifoldType.e_faceB, d = 1) : (m = i, h = r, _ = s, u = o, c = e_[0], e.type = t.b2ManifoldType.e_faceA, d = 0),
                            function(e, i, s, r, o, n) {
                                let a = i.m_normals,
                                    l = o.m_count,
                                    m = o.m_vertices,
                                    h = o.m_normals,
                                    _ = E.MulTRV(n.q, E.MulRV(s.q, a[r], L.s_t0), ea),
                                    u = 0,
                                    c = 1e37;
                                for (let t = 0; t < l; ++t) {
                                    let e = L.DotVV(_, h[t]);
                                    e < c && (c = e, u = t)
                                }
                                let d = u,
                                    p = (d + 1) % l,
                                    f = e[0];
                                J.MulXV(n, m[d], f.v);
                                let y = f.id.cf;
                                y.indexA = r, y.indexB = d, y.typeA = t.b2ContactFeatureType.e_face, y.typeB = t.b2ContactFeatureType.e_vertex;
                                let x = e[1];
                                J.MulXV(n, m[p], x.v);
                                let B = x.id.cf;
                                B.indexA = r, B.indexB = p, B.typeA = t.b2ContactFeatureType.e_face, B.typeB = t.b2ContactFeatureType.e_vertex
                            }(el, m, _, c, h, u);
                        let p = m.m_count,
                            f = m.m_vertices,
                            y = c,
                            x = (c + 1) % p,
                            B = f[y],
                            S = f[x],
                            b = L.SubVV(S, B, ec);
                        b.Normalize();
                        let A = L.CrossVOne(b, ed),
                            C = L.MidVV(B, S, ep),
                            g = E.MulRV(_.q, b, ey),
                            v = L.CrossVOne(g, ef),
                            V = J.MulXV(_, B, eB),
                            w = J.MulXV(_, S, eS),
                            M = L.DotVV(v, V),
                            P = -L.DotVV(g, V) + n,
                            I = L.DotVV(g, w) + n;
                        if (2 > tv(em, el, L.NegV(g, ex), P, y) || 2 > tv(eh, em, g, I, x)) return;
                        e.localNormal.Copy(A), e.localPoint.Copy(C);
                        let G = 0;
                        for (let t = 0; t < 2; ++t) {
                            let i = eh[t];
                            if (L.DotVV(v, i.v) - M <= n) {
                                let t = e.points[G];
                                if (J.MulTXV(u, i.v, t.localPoint), t.id.Copy(i.id), d) {
                                    let e = t.id.cf;
                                    t.id.cf.indexA = e.indexB, t.id.cf.indexB = e.indexA, t.id.cf.typeA = e.typeB, t.id.cf.typeB = e.typeA
                                }++G
                            }
                        }
                        e.pointCount = G
                    }
                    let eA = new L,
                        eC = new L,
                        eg = new L,
                        ev = new L,
                        eV = new L,
                        ew = new L,
                        eM = new L,
                        eP = new tf;

                    function eI(e, i, s, r, o) {
                        e.pointCount = 0;
                        let n = J.MulTXV(s, J.MulXV(o, r.m_p, L.s_t0), eA),
                            a = i.m_vertex1,
                            l = i.m_vertex2,
                            m = L.SubVV(l, a, eC),
                            h = L.DotVV(m, L.SubVV(l, n, L.s_t0)),
                            _ = L.DotVV(m, L.SubVV(n, a, L.s_t0)),
                            u = i.m_radius + r.m_radius;
                        if (eP.cf.indexB = 0, eP.cf.typeB = t.b2ContactFeatureType.e_vertex, _ <= 0) {
                            let s = L.SubVV(n, a, eg);
                            if (L.DotVV(s, s) > u * u) return;
                            if (i.m_hasVertex0) {
                                let t = i.m_vertex0,
                                    e = L.SubVV(a, t, ev);
                                if (L.DotVV(e, L.SubVV(a, n, L.s_t0)) > 0) return
                            }
                            return eP.cf.indexA = 0, eP.cf.typeA = t.b2ContactFeatureType.e_vertex, e.pointCount = 1, e.type = t.b2ManifoldType.e_circles, e.localNormal.SetZero(), e.localPoint.Copy(a), e.points[0].id.Copy(eP), void e.points[0].localPoint.Copy(r.m_p)
                        }
                        if (h <= 0) {
                            let s = L.SubVV(n, l, eg);
                            if (L.DotVV(s, s) > u * u) return;
                            if (i.m_hasVertex3) {
                                let t = i.m_vertex3,
                                    e = L.SubVV(t, l, eV);
                                if (L.DotVV(e, L.SubVV(n, l, L.s_t0)) > 0) return
                            }
                            return eP.cf.indexA = 1, eP.cf.typeA = t.b2ContactFeatureType.e_vertex, e.pointCount = 1, e.type = t.b2ManifoldType.e_circles, e.localNormal.SetZero(), e.localPoint.Copy(l), e.points[0].id.Copy(eP), void e.points[0].localPoint.Copy(r.m_p)
                        }
                        let c = L.DotVV(m, m);
                        ew.x = 1 / c * (h * a.x + _ * l.x), ew.y = 1 / c * (h * a.y + _ * l.y);
                        let d = L.SubVV(n, ew, eg);
                        if (L.DotVV(d, d) > u * u) return;
                        let p = eM.Set(-m.y, m.x);
                        0 > L.DotVV(p, L.SubVV(n, a, L.s_t0)) && p.Set(-p.x, -p.y), p.Normalize(), eP.cf.indexA = 0, eP.cf.typeA = t.b2ContactFeatureType.e_face, e.pointCount = 1, e.type = t.b2ManifoldType.e_faceA, e.localNormal.Copy(p), e.localPoint.Copy(a), e.points[0].id.Copy(eP), e.points[0].localPoint.Copy(r.m_p)
                    }
                    class eG {
                        constructor() {
                            this.type = 0, this.index = 0, this.separation = 0
                        }
                    }
                    class eD {
                        constructor() {
                            this.vertices = [], this.normals = [], this.count = 0
                        }
                    }
                    class eF {
                        Collide(e, i, s, r, o) {
                            let n;
                            J.MulTXX(s, o, this.m_xf), J.MulXV(this.m_xf, r.m_centroid, this.m_centroidB), this.m_v0.Copy(i.m_vertex0), this.m_v1.Copy(i.m_vertex1), this.m_v2.Copy(i.m_vertex2), this.m_v3.Copy(i.m_vertex3);
                            let a = i.m_hasVertex0,
                                l = i.m_hasVertex3,
                                m = L.SubVV(this.m_v2, this.m_v1, eF.s_edge1);
                            m.Normalize(), this.m_normal1.Set(m.y, -m.x);
                            let h = L.DotVV(this.m_normal1, L.SubVV(this.m_centroidB, this.m_v1, L.s_t0)),
                                _ = 0,
                                u = 0,
                                c = !1,
                                d = !1;
                            if (a) {
                                let t = L.SubVV(this.m_v1, this.m_v0, eF.s_edge0);
                                t.Normalize(), this.m_normal0.Set(t.y, -t.x), c = L.CrossVV(t, m) >= 0, _ = L.DotVV(this.m_normal0, L.SubVV(this.m_centroidB, this.m_v0, L.s_t0))
                            }
                            if (l) {
                                let t = L.SubVV(this.m_v3, this.m_v2, eF.s_edge2);
                                t.Normalize(), this.m_normal2.Set(t.y, -t.x), d = L.CrossVV(m, t) > 0, u = L.DotVV(this.m_normal2, L.SubVV(this.m_centroidB, this.m_v2, L.s_t0))
                            }
                            a && l ? c && d ? (this.m_front = _ >= 0 || h >= 0 || u >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal0), this.m_upperLimit.Copy(this.m_normal2)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg(), this.m_upperLimit.Copy(this.m_normal1).SelfNeg())) : c ? (this.m_front = _ >= 0 || h >= 0 && u >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal0), this.m_upperLimit.Copy(this.m_normal1)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal2).SelfNeg(), this.m_upperLimit.Copy(this.m_normal1).SelfNeg())) : d ? (this.m_front = u >= 0 || _ >= 0 && h >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1), this.m_upperLimit.Copy(this.m_normal2)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg(), this.m_upperLimit.Copy(this.m_normal0).SelfNeg())) : (this.m_front = _ >= 0 && h >= 0 && u >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1), this.m_upperLimit.Copy(this.m_normal1)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal2).SelfNeg(), this.m_upperLimit.Copy(this.m_normal0).SelfNeg())) : a ? c ? (this.m_front = _ >= 0 || h >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal0)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1)), this.m_upperLimit.Copy(this.m_normal1).SelfNeg()) : (this.m_front = _ >= 0 && h >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1), this.m_upperLimit.Copy(this.m_normal1).SelfNeg()) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1), this.m_upperLimit.Copy(this.m_normal0).SelfNeg())) : l ? d ? (this.m_front = h >= 0 || u >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg(), this.m_upperLimit.Copy(this.m_normal2)) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg(), this.m_upperLimit.Copy(this.m_normal1))) : (this.m_front = h >= 0 && u >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg()) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal2).SelfNeg()), this.m_upperLimit.Copy(this.m_normal1)) : (this.m_front = h >= 0, this.m_front ? (this.m_normal.Copy(this.m_normal1), this.m_lowerLimit.Copy(this.m_normal1).SelfNeg(), this.m_upperLimit.Copy(this.m_normal1).SelfNeg()) : (this.m_normal.Copy(this.m_normal1).SelfNeg(), this.m_lowerLimit.Copy(this.m_normal1), this.m_upperLimit.Copy(this.m_normal1))), this.m_polygonB.count = r.m_count;
                            for (let t = 0; t < r.m_count; ++t) this.m_polygonB.vertices.length <= t && this.m_polygonB.vertices.push(new L), this.m_polygonB.normals.length <= t && this.m_polygonB.normals.push(new L), J.MulXV(this.m_xf, r.m_vertices[t], this.m_polygonB.vertices[t]), E.MulRV(this.m_xf.q, r.m_normals[t], this.m_polygonB.normals[t]);
                            this.m_radius = r.m_radius + i.m_radius, e.pointCount = 0;
                            let p = this.ComputeEdgeSeparation(eF.s_edgeAxis);
                            if (0 === p.type || p.separation > this.m_radius) return;
                            let f = this.ComputePolygonSeparation(eF.s_polygonAxis);
                            if (0 !== f.type && f.separation > this.m_radius) return;
                            n = 0 === f.type ? p : f.separation > .98 * p.separation + .001 ? f : p;
                            let y = eF.s_ie,
                                x = eF.s_rf;
                            if (1 === n.type) {
                                e.type = t.b2ManifoldType.e_faceA;
                                let i = 0,
                                    s = L.DotVV(this.m_normal, this.m_polygonB.normals[0]);
                                for (let t = 1; t < this.m_polygonB.count; ++t) {
                                    let e = L.DotVV(this.m_normal, this.m_polygonB.normals[t]);
                                    e < s && (s = e, i = t)
                                }
                                let r = i,
                                    o = (r + 1) % this.m_polygonB.count,
                                    n = y[0];
                                n.v.Copy(this.m_polygonB.vertices[r]), n.id.cf.indexA = 0, n.id.cf.indexB = r, n.id.cf.typeA = t.b2ContactFeatureType.e_face, n.id.cf.typeB = t.b2ContactFeatureType.e_vertex;
                                let a = y[1];
                                a.v.Copy(this.m_polygonB.vertices[o]), a.id.cf.indexA = 0, a.id.cf.indexB = o, a.id.cf.typeA = t.b2ContactFeatureType.e_face, a.id.cf.typeB = t.b2ContactFeatureType.e_vertex, this.m_front ? (x.i1 = 0, x.i2 = 1, x.v1.Copy(this.m_v1), x.v2.Copy(this.m_v2), x.normal.Copy(this.m_normal1)) : (x.i1 = 1, x.i2 = 0, x.v1.Copy(this.m_v2), x.v2.Copy(this.m_v1), x.normal.Copy(this.m_normal1).SelfNeg())
                            } else {
                                e.type = t.b2ManifoldType.e_faceB;
                                let i = y[0];
                                i.v.Copy(this.m_v1), i.id.cf.indexA = 0, i.id.cf.indexB = n.index, i.id.cf.typeA = t.b2ContactFeatureType.e_vertex, i.id.cf.typeB = t.b2ContactFeatureType.e_face;
                                let s = y[1];
                                s.v.Copy(this.m_v2), s.id.cf.indexA = 0, s.id.cf.indexB = n.index, s.id.cf.typeA = t.b2ContactFeatureType.e_vertex, s.id.cf.typeB = t.b2ContactFeatureType.e_face, x.i1 = n.index, x.i2 = (x.i1 + 1) % this.m_polygonB.count, x.v1.Copy(this.m_polygonB.vertices[x.i1]), x.v2.Copy(this.m_polygonB.vertices[x.i2]), x.normal.Copy(this.m_polygonB.normals[x.i1])
                            }
                            x.sideNormal1.Set(x.normal.y, -x.normal.x), x.sideNormal2.Copy(x.sideNormal1).SelfNeg(), x.sideOffset1 = L.DotVV(x.sideNormal1, x.v1), x.sideOffset2 = L.DotVV(x.sideNormal2, x.v2);
                            let B = eF.s_clipPoints1,
                                S = eF.s_clipPoints2;
                            if (2 > tv(B, y, x.sideNormal1, x.sideOffset1, x.i1) || 2 > tv(S, B, x.sideNormal2, x.sideOffset2, x.i2)) return;
                            1 === n.type ? (e.localNormal.Copy(x.normal), e.localPoint.Copy(x.v1)) : (e.localNormal.Copy(r.m_normals[x.i1]), e.localPoint.Copy(r.m_vertices[x.i1]));
                            let b = 0;
                            for (let t = 0; t < 2; ++t)
                                if (L.DotVV(x.normal, L.SubVV(S[t].v, x.v1, L.s_t0)) <= this.m_radius) {
                                    let i = e.points[b];
                                    1 === n.type ? (J.MulTXV(this.m_xf, S[t].v, i.localPoint), i.id = S[t].id) : (i.localPoint.Copy(S[t].v), i.id.cf.typeA = S[t].id.cf.typeB, i.id.cf.typeB = S[t].id.cf.typeA, i.id.cf.indexA = S[t].id.cf.indexB, i.id.cf.indexB = S[t].id.cf.indexA), ++b
                                }
                            e.pointCount = b
                        }
                        ComputeEdgeSeparation(t) {
                            t.type = 1, t.index = this.m_front ? 0 : 1, t.separation = 1e37;
                            for (let e = 0; e < this.m_polygonB.count; ++e) {
                                let i = L.DotVV(this.m_normal, L.SubVV(this.m_polygonB.vertices[e], this.m_v1, L.s_t0));
                                i < t.separation && (t.separation = i)
                            }
                            return t
                        }
                        ComputePolygonSeparation(t) {
                            t.type = 0, t.index = -1, t.separation = -1e37;
                            let e = eF.s_perp.Set(-this.m_normal.y, this.m_normal.x);
                            for (let i = 0; i < this.m_polygonB.count; ++i) {
                                let s = L.NegV(this.m_polygonB.normals[i], eF.s_n),
                                    r = V(L.DotVV(s, L.SubVV(this.m_polygonB.vertices[i], this.m_v1, L.s_t0)), L.DotVV(s, L.SubVV(this.m_polygonB.vertices[i], this.m_v2, L.s_t0)));
                                if (r > this.m_radius) return t.type = 2, t.index = i, t.separation = r, t;
                                if (L.DotVV(s, e) >= 0) {
                                    if (L.DotVV(L.SubVV(s, this.m_upperLimit, L.s_t0), this.m_normal) < -f) continue
                                } else if (L.DotVV(L.SubVV(s, this.m_lowerLimit, L.s_t0), this.m_normal) < -f) continue;
                                r > t.separation && (t.type = 2, t.index = i, t.separation = r)
                            }
                            return t
                        }
                        constructor() {
                            this.m_polygonB = new eD, this.m_xf = new J, this.m_centroidB = new L, this.m_v0 = new L, this.m_v1 = new L, this.m_v2 = new L, this.m_v3 = new L, this.m_normal0 = new L, this.m_normal1 = new L, this.m_normal2 = new L, this.m_normal = new L, this.m_type1 = 0, this.m_type2 = 0, this.m_lowerLimit = new L, this.m_upperLimit = new L, this.m_radius = 0, this.m_front = !1
                        }
                    }
                    eF.s_edge1 = new L, eF.s_edge0 = new L, eF.s_edge2 = new L, eF.s_ie = tS.MakeArray(2), eF.s_rf = new class {
                        constructor() {
                            this.i1 = 0, this.i2 = 0, this.v1 = new L, this.v2 = new L, this.normal = new L, this.sideNormal1 = new L, this.sideOffset1 = 0, this.sideNormal2 = new L, this.sideOffset2 = 0
                        }
                    }, eF.s_clipPoints1 = tS.MakeArray(2), eF.s_clipPoints2 = tS.MakeArray(2), eF.s_edgeAxis = new eG, eF.s_polygonAxis = new eG, eF.s_n = new L, eF.s_perp = new L;
                    let eT = new eF;

                    function eL(t, e, i, s, r) {
                        eT.Collide(t, e, i, s, r)
                    }
                    class eR {
                        constructor() {
                            this.mass = 0, this.center = new L(0, 0), this.I = 0
                        }
                    }(a = t.b2ShapeType || (t.b2ShapeType = {}))[a.e_unknown = -1] = "e_unknown", a[a.e_circleShape = 0] = "e_circleShape", a[a.e_edgeShape = 1] = "e_edgeShape", a[a.e_polygonShape = 2] = "e_polygonShape", a[a.e_chainShape = 3] = "e_chainShape", a[a.e_shapeTypeCount = 4] = "e_shapeTypeCount";
                    class ek {
                        Copy(t) {
                            return this.m_radius = t.m_radius, this
                        }
                        GetType() {
                            return this.m_type
                        }
                        constructor(e, i) {
                            this.m_type = t.b2ShapeType.e_unknown, this.m_radius = 0, this.m_type = e, this.m_radius = i
                        }
                    }
                    class eq extends ek {
                        Set(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.m_radius;
                            return this.m_p.Copy(t), this.m_radius = e, this
                        }
                        Clone() {
                            return (new eq).Copy(this)
                        }
                        Copy(t) {
                            return super.Copy(t), this.m_p.Copy(t.m_p), this
                        }
                        GetChildCount() {
                            return 1
                        }
                        TestPoint(t, e) {
                            var i;
                            let s = J.MulXV(t, this.m_p, eq.TestPoint_s_center),
                                r = L.SubVV(e, s, eq.TestPoint_s_d);
                            return L.DotVV(r, r) <= (i = this.m_radius) * i
                        }
                        ComputeDistance(t, e, i, s) {
                            let r = J.MulXV(t, this.m_p, eq.ComputeDistance_s_center);
                            return L.SubVV(e, r, i), i.Normalize() - this.m_radius
                        }
                        RayCast(t, e, i, s) {
                            var r;
                            let o = J.MulXV(i, this.m_p, eq.RayCast_s_position),
                                n = L.SubVV(e.p1, o, eq.RayCast_s_s),
                                a = L.DotVV(n, n) - (r = this.m_radius) * r,
                                l = L.SubVV(e.p2, e.p1, eq.RayCast_s_r),
                                m = L.DotVV(n, l),
                                h = L.DotVV(l, l),
                                _ = m * m - h * a;
                            if (_ < 0 || h < 1e-5) return !1;
                            let u = -(m + G(_));
                            return 0 <= u && u <= e.maxFraction * h && (u /= h, t.fraction = u, L.AddVMulSV(n, u, l, t.normal).SelfNormalize(), !0)
                        }
                        ComputeAABB(t, e, i) {
                            let s = J.MulXV(e, this.m_p, eq.ComputeAABB_s_p);
                            t.lowerBound.Set(s.x - this.m_radius, s.y - this.m_radius), t.upperBound.Set(s.x + this.m_radius, s.y + this.m_radius)
                        }
                        ComputeMass(t, e) {
                            var i;
                            let s = (i = this.m_radius) * i;
                            t.mass = 3.14159265359 * e * s, t.center.Copy(this.m_p), t.I = t.mass * (.5 * s + L.DotVV(this.m_p, this.m_p))
                        }
                        SetupDistanceProxy(t, e) {
                            t.m_vertices = t.m_buffer, t.m_vertices[0].Copy(this.m_p), t.m_count = 1, t.m_radius = this.m_radius
                        }
                        ComputeSubmergedArea(t, e, i, s) {
                            let r = J.MulXV(i, this.m_p, new L),
                                o = -(L.DotVV(t, r) - e);
                            if (o < -this.m_radius + 1e-5) return 0;
                            if (o > this.m_radius) return s.Copy(r), 3.14159265359 * this.m_radius * this.m_radius;
                            let n = this.m_radius * this.m_radius,
                                a = o * o,
                                l = n * (F(o / this.m_radius) + 1.570796326795) + o * G(n - a),
                                m = -2 / 3 * D(n - a, 1.5) / l;
                            return s.x = r.x + t.x * m, s.y = r.y + t.y * m, l
                        }
                        Dump(t) {
                            t("    const shape: b2CircleShape = new b2CircleShape();\n"), t("    shape.m_radius = %.15f;\n", this.m_radius), t("    shape.m_p.Set(%.15f, %.15f);\n", this.m_p.x, this.m_p.y)
                        }
                        constructor(e = 0) {
                            super(t.b2ShapeType.e_circleShape, e), this.m_p = new L
                        }
                    }
                    eq.TestPoint_s_center = new L, eq.TestPoint_s_d = new L, eq.ComputeDistance_s_center = new L, eq.RayCast_s_position = new L, eq.RayCast_s_s = new L, eq.RayCast_s_r = new L, eq.ComputeAABB_s_p = new L;
                    class ez extends ek {
                        Clone() {
                            return (new ez).Copy(this)
                        }
                        Copy(t) {
                            super.Copy(t), this.m_centroid.Copy(t.m_centroid), this.m_count = t.m_count, this.m_vertices = L.MakeArray(this.m_count), this.m_normals = L.MakeArray(this.m_count);
                            for (let e = 0; e < this.m_count; ++e) this.m_vertices[e].Copy(t.m_vertices[e]), this.m_normals[e].Copy(t.m_normals[e]);
                            return this
                        }
                        GetChildCount() {
                            return 1
                        }
                        Set(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length,
                                i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            if (e < 3) return this.SetAsBox(1, 1);
                            let s = e,
                                r = [];
                            for (let e = 0; e < s; ++e) {
                                let s = t[i + e],
                                    o = !0;
                                for (let t = 0; t < r.length; ++t)
                                    if (16e-6 > L.DistanceSquaredVV(s, r[t])) {
                                        o = !1;
                                        break
                                    }
                                o && r.push(s)
                            }
                            if ((s = r.length) < 3) return this.SetAsBox(1, 1);
                            let o = 0,
                                n = r[0].x;
                            for (let t = 1; t < s; ++t) {
                                let e = r[t].x;
                                (e > n || e === n && r[t].y < r[o].y) && (o = t, n = e)
                            }
                            let a = [],
                                l = 0,
                                m = o;
                            for (;;) {
                                a[l] = m;
                                let t = 0;
                                for (let e = 1; e < s; ++e) {
                                    if (t === m) {
                                        t = e;
                                        continue
                                    }
                                    let i = L.SubVV(r[t], r[a[l]], ez.Set_s_r),
                                        s = L.SubVV(r[e], r[a[l]], ez.Set_s_v),
                                        o = L.CrossVV(i, s);
                                    o < 0 && (t = e), 0 === o && s.LengthSquared() > i.LengthSquared() && (t = e)
                                }
                                if (++l, m = t, t === o) break
                            }
                            this.m_count = l, this.m_vertices = L.MakeArray(this.m_count), this.m_normals = L.MakeArray(this.m_count);
                            for (let t = 0; t < l; ++t) this.m_vertices[t].Copy(r[a[t]]);
                            for (let t = 0; t < l; ++t) {
                                let e = this.m_vertices[t],
                                    i = this.m_vertices[(t + 1) % l],
                                    s = L.SubVV(i, e, L.s_t0);
                                L.CrossVOne(s, this.m_normals[t]).SelfNormalize()
                            }
                            return ez.ComputeCentroid(this.m_vertices, l, this.m_centroid), this
                        }
                        SetAsArray(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length;
                            return this.Set(t, e)
                        }
                        SetAsBox(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                            if (this.m_count = 4, this.m_vertices = L.MakeArray(this.m_count), this.m_normals = L.MakeArray(this.m_count), this.m_vertices[0].Set(-t, -e), this.m_vertices[1].Set(t, -e), this.m_vertices[2].Set(t, e), this.m_vertices[3].Set(-t, e), this.m_normals[0].Set(0, -1), this.m_normals[1].Set(1, 0), this.m_normals[2].Set(0, 1), this.m_normals[3].Set(-1, 0), this.m_centroid.SetZero(), i) {
                                this.m_centroid.Copy(i);
                                let t = new J;
                                t.SetPosition(i), t.SetRotationAngle(s);
                                for (let e = 0; e < this.m_count; ++e) J.MulXV(t, this.m_vertices[e], this.m_vertices[e]), E.MulRV(t.q, this.m_normals[e], this.m_normals[e])
                            }
                            return this
                        }
                        TestPoint(t, e) {
                            let i = J.MulTXV(t, e, ez.TestPoint_s_pLocal);
                            for (let t = 0; t < this.m_count; ++t)
                                if (L.DotVV(this.m_normals[t], L.SubVV(i, this.m_vertices[t], L.s_t0)) > 0) return !1;
                            return !0
                        }
                        ComputeDistance(t, e, i, s) {
                            let r = J.MulTXV(t, e, ez.ComputeDistance_s_pLocal),
                                o = -1e37,
                                n = ez.ComputeDistance_s_normalForMaxDistance.Copy(r);
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = L.DotVV(this.m_normals[t], L.SubVV(r, this.m_vertices[t], L.s_t0));
                                e > o && (o = e, n.Copy(this.m_normals[t]))
                            }
                            if (o > 0) {
                                let e = ez.ComputeDistance_s_minDistance.Copy(n),
                                    s = o * o;
                                for (let t = 0; t < this.m_count; ++t) {
                                    let i = L.SubVV(r, this.m_vertices[t], ez.ComputeDistance_s_distance),
                                        o = i.LengthSquared();
                                    s > o && (e.Copy(i), s = o)
                                }
                                return E.MulRV(t.q, e, i), i.Normalize(), Math.sqrt(s)
                            }
                            return E.MulRV(t.q, n, i), o
                        }
                        RayCast(t, e, i, s) {
                            let r = J.MulTXV(i, e.p1, ez.RayCast_s_p1),
                                o = J.MulTXV(i, e.p2, ez.RayCast_s_p2),
                                n = L.SubVV(o, r, ez.RayCast_s_d),
                                a = 0,
                                l = e.maxFraction,
                                m = -1;
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = L.DotVV(this.m_normals[t], L.SubVV(this.m_vertices[t], r, L.s_t0)),
                                    i = L.DotVV(this.m_normals[t], n);
                                if (0 === i) {
                                    if (e < 0) return !1
                                } else i < 0 && e < a * i ? (a = e / i, m = t) : i > 0 && e < l * i && (l = e / i);
                                if (l < a) return !1
                            }
                            return m >= 0 && (t.fraction = a, E.MulRV(i.q, this.m_normals[m], t.normal), !0)
                        }
                        ComputeAABB(t, e, i) {
                            let s = J.MulXV(e, this.m_vertices[0], t.lowerBound),
                                r = t.upperBound.Copy(s);
                            for (let t = 0; t < this.m_count; ++t) {
                                let i = J.MulXV(e, this.m_vertices[t], ez.ComputeAABB_s_v);
                                L.MinV(i, s, s), L.MaxV(i, r, r)
                            }
                            let o = this.m_radius;
                            s.SelfSubXY(o, o), r.SelfAddXY(o, o)
                        }
                        ComputeMass(t, e) {
                            let i = ez.ComputeMass_s_center.SetZero(),
                                s = 0,
                                r = 0,
                                o = ez.ComputeMass_s_s.SetZero();
                            for (let t = 0; t < this.m_count; ++t) o.SelfAdd(this.m_vertices[t]);
                            o.SelfMul(1 / this.m_count);
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = L.SubVV(this.m_vertices[t], o, ez.ComputeMass_s_e1),
                                    n = L.SubVV(this.m_vertices[(t + 1) % this.m_count], o, ez.ComputeMass_s_e2),
                                    a = L.CrossVV(e, n),
                                    l = .5 * a;
                                s += l, i.SelfAdd(L.MulSV(1 / 3 * l, L.AddVV(e, n, L.s_t0), L.s_t1));
                                let m = e.x,
                                    h = e.y,
                                    _ = n.x,
                                    u = n.y;
                                r += 1 / 3 * .25 * a * (m * m + _ * m + _ * _ + (h * h + u * h + u * u))
                            }
                            t.mass = e * s, i.SelfMul(1 / s), L.AddVV(i, o, t.center), t.I = e * r, t.I += t.mass * (L.DotVV(t.center, t.center) - L.DotVV(i, i))
                        }
                        Validate() {
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = t,
                                    i = (t + 1) % this.m_count,
                                    s = this.m_vertices[e],
                                    r = L.SubVV(this.m_vertices[i], s, ez.Validate_s_e);
                                for (let t = 0; t < this.m_count; ++t) {
                                    if (t === e || t === i) continue;
                                    let o = L.SubVV(this.m_vertices[t], s, ez.Validate_s_v);
                                    if (0 > L.CrossVV(r, o)) return !1
                                }
                            }
                            return !0
                        }
                        SetupDistanceProxy(t, e) {
                            t.m_vertices = this.m_vertices, t.m_count = this.m_count, t.m_radius = this.m_radius
                        }
                        ComputeSubmergedArea(t, e, i, s) {
                            let r = E.MulTRV(i.q, t, ez.ComputeSubmergedArea_s_normalL),
                                o = e - L.DotVV(t, i.p),
                                n = [],
                                a = 0,
                                l = -1,
                                m = -1,
                                h = !1;
                            for (let t = 0; t < this.m_count; ++t) {
                                n[t] = L.DotVV(r, this.m_vertices[t]) - o;
                                let e = n[t] < -.00001;
                                t > 0 && (e ? h || (l = t - 1, a++) : h && (m = t - 1, a++)), h = e
                            }
                            switch (a) {
                                case 0:
                                    if (h) {
                                        let t = ez.ComputeSubmergedArea_s_md;
                                        return this.ComputeMass(t, 1), J.MulXV(i, t.center, s), t.mass
                                    }
                                    return 0;
                                case 1:
                                    -1 === l ? l = this.m_count - 1 : m = this.m_count - 1
                            }
                            let _ = (l + 1) % this.m_count,
                                u = (m + 1) % this.m_count,
                                c = (0 - n[l]) / (n[_] - n[l]),
                                d = (0 - n[m]) / (n[u] - n[m]),
                                p = ez.ComputeSubmergedArea_s_intoVec.Set(this.m_vertices[l].x * (1 - c) + this.m_vertices[_].x * c, this.m_vertices[l].y * (1 - c) + this.m_vertices[_].y * c),
                                f = ez.ComputeSubmergedArea_s_outoVec.Set(this.m_vertices[m].x * (1 - d) + this.m_vertices[u].x * d, this.m_vertices[m].y * (1 - d) + this.m_vertices[u].y * d),
                                y = 0,
                                x = ez.ComputeSubmergedArea_s_center.SetZero(),
                                B, S = this.m_vertices[_],
                                b = _;
                            for (; b !== u;) {
                                B = (b = (b + 1) % this.m_count) === u ? f : this.m_vertices[b];
                                let t = .5 * ((S.x - p.x) * (B.y - p.y) - (S.y - p.y) * (B.x - p.x));
                                y += t, x.x += t * (p.x + S.x + B.x) / 3, x.y += t * (p.y + S.y + B.y) / 3, S = B
                            }
                            return x.SelfMul(1 / y), J.MulXV(i, x, s), y
                        }
                        Dump(t) {
                            t("    const shape: b2PolygonShape = new b2PolygonShape();\n"), t("    const vs: b2Vec2[] = [];\n");
                            for (let e = 0; e < this.m_count; ++e) t("    vs[%d] = new b2Vec2(%.15f, %.15f);\n", e, this.m_vertices[e].x, this.m_vertices[e].y);
                            t("    shape.Set(vs, %d);\n", this.m_count)
                        }
                        static ComputeCentroid(t, e, i) {
                            i.SetZero();
                            let s = 0,
                                r = ez.ComputeCentroid_s_pRef.SetZero();
                            for (let o = 0; o < e; ++o) {
                                let n = t[o],
                                    a = t[(o + 1) % e],
                                    l = L.SubVV(n, r, ez.ComputeCentroid_s_e1),
                                    m = L.SubVV(a, r, ez.ComputeCentroid_s_e2),
                                    h = .5 * L.CrossVV(l, m);
                                s += h, i.x += 1 / 3 * h * (r.x + n.x + a.x), i.y += 1 / 3 * h * (r.y + n.y + a.y)
                            }
                            return i.SelfMul(1 / s), i
                        }
                        constructor() {
                            super(t.b2ShapeType.e_polygonShape, .016), this.m_centroid = new L(0, 0), this.m_vertices = [], this.m_normals = [], this.m_count = 0
                        }
                    }
                    ez.Set_s_r = new L, ez.Set_s_v = new L, ez.TestPoint_s_pLocal = new L, ez.ComputeDistance_s_pLocal = new L, ez.ComputeDistance_s_normalForMaxDistance = new L, ez.ComputeDistance_s_minDistance = new L, ez.ComputeDistance_s_distance = new L, ez.RayCast_s_p1 = new L, ez.RayCast_s_p2 = new L, ez.RayCast_s_d = new L, ez.ComputeAABB_s_v = new L, ez.ComputeMass_s_center = new L, ez.ComputeMass_s_s = new L, ez.ComputeMass_s_e1 = new L, ez.ComputeMass_s_e2 = new L, ez.Validate_s_e = new L, ez.Validate_s_v = new L, ez.ComputeSubmergedArea_s_normalL = new L, ez.ComputeSubmergedArea_s_md = new eR, ez.ComputeSubmergedArea_s_intoVec = new L, ez.ComputeSubmergedArea_s_outoVec = new L, ez.ComputeSubmergedArea_s_center = new L, ez.ComputeCentroid_s_pRef = new L, ez.ComputeCentroid_s_e1 = new L, ez.ComputeCentroid_s_e2 = new L;
                    class eE extends ek {
                        Set(t, e) {
                            return this.m_vertex1.Copy(t), this.m_vertex2.Copy(e), this.m_hasVertex0 = !1, this.m_hasVertex3 = !1, this
                        }
                        Clone() {
                            return (new eE).Copy(this)
                        }
                        Copy(t) {
                            return super.Copy(t), this.m_vertex1.Copy(t.m_vertex1), this.m_vertex2.Copy(t.m_vertex2), this.m_vertex0.Copy(t.m_vertex0), this.m_vertex3.Copy(t.m_vertex3), this.m_hasVertex0 = t.m_hasVertex0, this.m_hasVertex3 = t.m_hasVertex3, this
                        }
                        GetChildCount() {
                            return 1
                        }
                        TestPoint(t, e) {
                            return !1
                        }
                        ComputeDistance(t, e, i, s) {
                            let r = J.MulXV(t, this.m_vertex1, eE.ComputeDistance_s_v1),
                                o = J.MulXV(t, this.m_vertex2, eE.ComputeDistance_s_v2),
                                n = L.SubVV(e, r, eE.ComputeDistance_s_d),
                                a = L.SubVV(o, r, eE.ComputeDistance_s_s),
                                l = L.DotVV(n, a);
                            if (l > 0) {
                                let t = L.DotVV(a, a);
                                l > t ? L.SubVV(e, o, n) : n.SelfMulSub(l / t, a)
                            }
                            return i.Copy(n), i.Normalize()
                        }
                        RayCast(t, e, i, s) {
                            let r = J.MulTXV(i, e.p1, eE.RayCast_s_p1),
                                o = J.MulTXV(i, e.p2, eE.RayCast_s_p2),
                                n = L.SubVV(o, r, eE.RayCast_s_d),
                                a = this.m_vertex1,
                                l = this.m_vertex2,
                                m = L.SubVV(l, a, eE.RayCast_s_e),
                                h = t.normal.Set(m.y, -m.x).SelfNormalize(),
                                _ = L.DotVV(h, L.SubVV(a, r, L.s_t0)),
                                u = L.DotVV(h, n);
                            if (0 === u) return !1;
                            let c = _ / u;
                            if (c < 0 || e.maxFraction < c) return !1;
                            let d = L.AddVMulSV(r, c, n, eE.RayCast_s_q),
                                p = L.SubVV(l, a, eE.RayCast_s_r),
                                f = L.DotVV(p, p);
                            if (0 === f) return !1;
                            let y = L.DotVV(L.SubVV(d, a, L.s_t0), p) / f;
                            return !(y < 0 || 1 < y || (t.fraction = c, E.MulRV(i.q, t.normal, t.normal), _ > 0 && t.normal.SelfNeg(), 0))
                        }
                        ComputeAABB(t, e, i) {
                            let s = J.MulXV(e, this.m_vertex1, eE.ComputeAABB_s_v1),
                                r = J.MulXV(e, this.m_vertex2, eE.ComputeAABB_s_v2);
                            L.MinV(s, r, t.lowerBound), L.MaxV(s, r, t.upperBound);
                            let o = this.m_radius;
                            t.lowerBound.SelfSubXY(o, o), t.upperBound.SelfAddXY(o, o)
                        }
                        ComputeMass(t, e) {
                            t.mass = 0, L.MidVV(this.m_vertex1, this.m_vertex2, t.center), t.I = 0
                        }
                        SetupDistanceProxy(t, e) {
                            t.m_vertices = t.m_buffer, t.m_vertices[0].Copy(this.m_vertex1), t.m_vertices[1].Copy(this.m_vertex2), t.m_count = 2, t.m_radius = this.m_radius
                        }
                        ComputeSubmergedArea(t, e, i, s) {
                            return s.SetZero(), 0
                        }
                        Dump(t) {
                            t("    const shape: b2EdgeShape = new b2EdgeShape();\n"), t("    shape.m_radius = %.15f;\n", this.m_radius), t("    shape.m_vertex0.Set(%.15f, %.15f);\n", this.m_vertex0.x, this.m_vertex0.y), t("    shape.m_vertex1.Set(%.15f, %.15f);\n", this.m_vertex1.x, this.m_vertex1.y), t("    shape.m_vertex2.Set(%.15f, %.15f);\n", this.m_vertex2.x, this.m_vertex2.y), t("    shape.m_vertex3.Set(%.15f, %.15f);\n", this.m_vertex3.x, this.m_vertex3.y), t("    shape.m_hasVertex0 = %s;\n", this.m_hasVertex0), t("    shape.m_hasVertex3 = %s;\n", this.m_hasVertex3)
                        }
                        constructor() {
                            super(t.b2ShapeType.e_edgeShape, .016), this.m_vertex1 = new L, this.m_vertex2 = new L, this.m_vertex0 = new L, this.m_vertex3 = new L, this.m_hasVertex0 = !1, this.m_hasVertex3 = !1
                        }
                    }
                    eE.ComputeDistance_s_v1 = new L, eE.ComputeDistance_s_v2 = new L, eE.ComputeDistance_s_d = new L, eE.ComputeDistance_s_s = new L, eE.RayCast_s_p1 = new L, eE.RayCast_s_p2 = new L, eE.RayCast_s_d = new L, eE.RayCast_s_e = new L, eE.RayCast_s_q = new L, eE.RayCast_s_r = new L, eE.ComputeAABB_s_v1 = new L, eE.ComputeAABB_s_v2 = new L;
                    class eJ extends ek {
                        CreateLoop(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length,
                                i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            if (e < 3) return this;
                            this.m_count = e + 1, this.m_vertices = L.MakeArray(this.m_count);
                            for (let s = 0; s < e; ++s) this.m_vertices[s].Copy(t[i + s]);
                            return this.m_vertices[e].Copy(this.m_vertices[0]), this.m_prevVertex.Copy(this.m_vertices[this.m_count - 2]), this.m_nextVertex.Copy(this.m_vertices[1]), this.m_hasPrevVertex = !0, this.m_hasNextVertex = !0, this
                        }
                        CreateChain(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.length,
                                i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            this.m_count = e, this.m_vertices = L.MakeArray(e);
                            for (let s = 0; s < e; ++s) this.m_vertices[s].Copy(t[i + s]);
                            return this.m_hasPrevVertex = !1, this.m_hasNextVertex = !1, this.m_prevVertex.SetZero(), this.m_nextVertex.SetZero(), this
                        }
                        SetPrevVertex(t) {
                            return this.m_prevVertex.Copy(t), this.m_hasPrevVertex = !0, this
                        }
                        SetNextVertex(t) {
                            return this.m_nextVertex.Copy(t), this.m_hasNextVertex = !0, this
                        }
                        Clone() {
                            return (new eJ).Copy(this)
                        }
                        Copy(t) {
                            return super.Copy(t), this.CreateChain(t.m_vertices, t.m_count), this.m_prevVertex.Copy(t.m_prevVertex), this.m_nextVertex.Copy(t.m_nextVertex), this.m_hasPrevVertex = t.m_hasPrevVertex, this.m_hasNextVertex = t.m_hasNextVertex, this
                        }
                        GetChildCount() {
                            return this.m_count - 1
                        }
                        GetChildEdge(e, i) {
                            e.m_type = t.b2ShapeType.e_edgeShape, e.m_radius = this.m_radius, e.m_vertex1.Copy(this.m_vertices[i]), e.m_vertex2.Copy(this.m_vertices[i + 1]), i > 0 ? (e.m_vertex0.Copy(this.m_vertices[i - 1]), e.m_hasVertex0 = !0) : (e.m_vertex0.Copy(this.m_prevVertex), e.m_hasVertex0 = this.m_hasPrevVertex), i < this.m_count - 2 ? (e.m_vertex3.Copy(this.m_vertices[i + 2]), e.m_hasVertex3 = !0) : (e.m_vertex3.Copy(this.m_nextVertex), e.m_hasVertex3 = this.m_hasNextVertex)
                        }
                        TestPoint(t, e) {
                            return !1
                        }
                        ComputeDistance(t, e, i, s) {
                            let r = eJ.ComputeDistance_s_edgeShape;
                            return this.GetChildEdge(r, s), r.ComputeDistance(t, e, i, 0)
                        }
                        RayCast(t, e, i, s) {
                            let r = eJ.RayCast_s_edgeShape;
                            return r.m_vertex1.Copy(this.m_vertices[s]), r.m_vertex2.Copy(this.m_vertices[(s + 1) % this.m_count]), r.RayCast(t, e, i, 0)
                        }
                        ComputeAABB(t, e, i) {
                            let s = this.m_vertices[i],
                                r = this.m_vertices[(i + 1) % this.m_count],
                                o = J.MulXV(e, s, eJ.ComputeAABB_s_v1),
                                n = J.MulXV(e, r, eJ.ComputeAABB_s_v2);
                            L.MinV(o, n, t.lowerBound), L.MaxV(o, n, t.upperBound)
                        }
                        ComputeMass(t, e) {
                            t.mass = 0, t.center.SetZero(), t.I = 0
                        }
                        SetupDistanceProxy(t, e) {
                            t.m_vertices = t.m_buffer, t.m_vertices[0].Copy(this.m_vertices[e]), e + 1 < this.m_count ? t.m_vertices[1].Copy(this.m_vertices[e + 1]) : t.m_vertices[1].Copy(this.m_vertices[0]), t.m_count = 2, t.m_radius = this.m_radius
                        }
                        ComputeSubmergedArea(t, e, i, s) {
                            return s.SetZero(), 0
                        }
                        Dump(t) {
                            t("    const shape: b2ChainShape = new b2ChainShape();\n"), t("    const vs: b2Vec2[] = [];\n");
                            for (let e = 0; e < this.m_count; ++e) t("    vs[%d] = new bVec2(%.15f, %.15f);\n", e, this.m_vertices[e].x, this.m_vertices[e].y);
                            t("    shape.CreateChain(vs, %d);\n", this.m_count), t("    shape.m_prevVertex.Set(%.15f, %.15f);\n", this.m_prevVertex.x, this.m_prevVertex.y), t("    shape.m_nextVertex.Set(%.15f, %.15f);\n", this.m_nextVertex.x, this.m_nextVertex.y), t("    shape.m_hasPrevVertex = %s;\n", this.m_hasPrevVertex ? "true" : "false"), t("    shape.m_hasNextVertex = %s;\n", this.m_hasNextVertex ? "true" : "false")
                        }
                        constructor() {
                            super(t.b2ShapeType.e_chainShape, .016), this.m_vertices = [], this.m_count = 0, this.m_prevVertex = new L, this.m_nextVertex = new L, this.m_hasPrevVertex = !1, this.m_hasNextVertex = !1
                        }
                    }
                    eJ.ComputeDistance_s_edgeShape = new eE, eJ.RayCast_s_edgeShape = new eE, eJ.ComputeAABB_s_v1 = new L, eJ.ComputeAABB_s_v2 = new L;
                    class ej {
                        Clone() {
                            return (new ej).Copy(this)
                        }
                        Copy(t) {
                            return this.categoryBits = t.categoryBits, this.maskBits = t.maskBits, this.groupIndex = t.groupIndex || 0, this
                        }
                        constructor() {
                            this.categoryBits = 1, this.maskBits = 65535, this.groupIndex = 0
                        }
                    }
                    ej.DEFAULT = new ej;
                    class eO {
                        constructor() {
                            this.userData = null, this.friction = .2, this.restitution = 0, this.density = 0, this.isSensor = !1, this.filter = new ej
                        }
                    }
                    class eN {
                        constructor(t) {
                            this.aabb = new tC, this.childIndex = 0, this.fixture = t
                        }
                    }
                    class eX {
                        GetType() {
                            return this.m_shape.GetType()
                        }
                        GetShape() {
                            return this.m_shape
                        }
                        SetSensor(t) {
                            t !== this.m_isSensor && (this.m_body.SetAwake(!0), this.m_isSensor = t)
                        }
                        IsSensor() {
                            return this.m_isSensor
                        }
                        SetFilterData(t) {
                            this.m_filter.Copy(t), this.Refilter()
                        }
                        GetFilterData() {
                            return this.m_filter
                        }
                        Refilter() {
                            let t = this.m_body.GetContactList();
                            for (; t;) {
                                let e = t.contact,
                                    i = e.GetFixtureA(),
                                    s = e.GetFixtureB();
                                i !== this && s !== this || e.FlagForFiltering(), t = t.next
                            }
                            let e = this.m_body.GetWorld();
                            if (null === e) return;
                            let i = e.m_contactManager.m_broadPhase;
                            for (let t = 0; t < this.m_proxyCount; ++t) i.TouchProxy(this.m_proxies[t].treeNode)
                        }
                        GetBody() {
                            return this.m_body
                        }
                        GetNext() {
                            return this.m_next
                        }
                        GetUserData() {
                            return this.m_userData
                        }
                        SetUserData(t) {
                            this.m_userData = t
                        }
                        TestPoint(t) {
                            return this.m_shape.TestPoint(this.m_body.GetTransform(), t)
                        }
                        ComputeDistance(t, e, i) {
                            return this.m_shape.ComputeDistance(this.m_body.GetTransform(), t, e, i)
                        }
                        RayCast(t, e, i) {
                            return this.m_shape.RayCast(t, e, this.m_body.GetTransform(), i)
                        }
                        GetMassData() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new eR;
                            return this.m_shape.ComputeMass(t, this.m_density), t
                        }
                        SetDensity(t) {
                            this.m_density = t
                        }
                        GetDensity() {
                            return this.m_density
                        }
                        GetFriction() {
                            return this.m_friction
                        }
                        SetFriction(t) {
                            this.m_friction = t
                        }
                        GetRestitution() {
                            return this.m_restitution
                        }
                        SetRestitution(t) {
                            this.m_restitution = t
                        }
                        GetAABB(t) {
                            return this.m_proxies[t].aabb
                        }
                        Dump(t, e) {
                            t("    const fd: b2FixtureDef = new b2FixtureDef();\n"), t("    fd.friction = %.15f;\n", this.m_friction), t("    fd.restitution = %.15f;\n", this.m_restitution), t("    fd.density = %.15f;\n", this.m_density), t("    fd.isSensor = %s;\n", this.m_isSensor ? "true" : "false"), t("    fd.filter.categoryBits = %d;\n", this.m_filter.categoryBits), t("    fd.filter.maskBits = %d;\n", this.m_filter.maskBits), t("    fd.filter.groupIndex = %d;\n", this.m_filter.groupIndex), this.m_shape.Dump(t), t("\n"), t("    fd.shape = shape;\n"), t("\n"), t("    bodies[%d].CreateFixture(fd);\n", e)
                        }
                        Create(t) {
                            this.m_userData = t.userData, this.m_friction = d(t.friction, .2), this.m_restitution = d(t.restitution, 0), this.m_next = null, this.m_filter.Copy(d(t.filter, ej.DEFAULT)), this.m_isSensor = d(t.isSensor, !1), this.m_proxies = A(this.m_shape.GetChildCount(), t => new eN(this)), this.m_proxyCount = 0, this.m_density = d(t.density, 0)
                        }
                        Destroy() {}
                        CreateProxies(t) {
                            let e = this.m_body.m_world.m_contactManager.m_broadPhase;
                            this.m_proxyCount = this.m_shape.GetChildCount();
                            for (let i = 0; i < this.m_proxyCount; ++i) {
                                let s = this.m_proxies[i] = new eN(this);
                                this.m_shape.ComputeAABB(s.aabb, t, i), s.treeNode = e.CreateProxy(s.aabb, s), s.childIndex = i
                            }
                        }
                        DestroyProxies() {
                            let t = this.m_body.m_world.m_contactManager.m_broadPhase;
                            for (let e = 0; e < this.m_proxyCount; ++e) {
                                let i = this.m_proxies[e];
                                delete i.treeNode.userData, t.DestroyProxy(i.treeNode), delete i.treeNode
                            }
                            this.m_proxyCount = 0
                        }
                        TouchProxies() {
                            let t = this.m_body.m_world.m_contactManager.m_broadPhase,
                                e = this.m_proxyCount;
                            for (let i = 0; i < e; ++i) t.TouchProxy(this.m_proxies[i].treeNode)
                        }
                        Synchronize(t, e) {
                            if (0 === this.m_proxyCount) return;
                            let i = this.m_body.m_world.m_contactManager.m_broadPhase;
                            for (let s = 0; s < this.m_proxyCount; ++s) {
                                let r = this.m_proxies[s],
                                    o = eX.Synchronize_s_aabb1,
                                    n = eX.Synchronize_s_aabb2;
                                this.m_shape.ComputeAABB(o, t, s), this.m_shape.ComputeAABB(n, e, s), r.aabb.Combine2(o, n);
                                let a = L.SubVV(e.p, t.p, eX.Synchronize_s_displacement);
                                i.MoveProxy(r.treeNode, r.aabb, a)
                            }
                        }
                        constructor(t, e) {
                            this.m_density = 0, this.m_next = null, this.m_friction = 0, this.m_restitution = 0, this.m_proxies = [], this.m_proxyCount = 0, this.m_filter = new ej, this.m_isSensor = !1, this.m_userData = null, this.m_body = e, this.m_shape = t.shape.Clone()
                        }
                    }
                    eX.Synchronize_s_aabb1 = new tC, eX.Synchronize_s_aabb2 = new tC, eX.Synchronize_s_displacement = new L, (l = t.b2BodyType || (t.b2BodyType = {}))[l.b2_unknown = -1] = "b2_unknown", l[l.b2_staticBody = 0] = "b2_staticBody", l[l.b2_kinematicBody = 1] = "b2_kinematicBody", l[l.b2_dynamicBody = 2] = "b2_dynamicBody";
                    class eU {
                        CreateFixture(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                            return t instanceof ek ? this.CreateFixtureShapeDensity(t, e) : this.CreateFixtureDef(t)
                        }
                        CreateFixtureDef(t) {
                            if (this.m_world.IsLocked()) throw Error();
                            let e = new eX(t, this);
                            return e.Create(t), this.m_activeFlag && e.CreateProxies(this.m_xf), e.m_next = this.m_fixtureList, this.m_fixtureList = e, ++this.m_fixtureCount, e.m_density > 0 && this.ResetMassData(), this.m_world.m_newFixture = !0, e
                        }
                        CreateFixtureShapeDensity(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                                i = eU.CreateFixtureShapeDensity_s_def;
                            return i.shape = t, i.density = e, this.CreateFixtureDef(i)
                        }
                        DestroyFixture(t) {
                            if (this.m_world.IsLocked()) throw Error();
                            let e = this.m_fixtureList,
                                i = null;
                            for (; null !== e;) {
                                if (e === t) {
                                    i ? i.m_next = t.m_next : this.m_fixtureList = t.m_next;
                                    break
                                }
                                i = e, e = e.m_next
                            }
                            let s = this.m_contactList;
                            for (; s;) {
                                let e = s.contact;
                                s = s.next;
                                let i = e.GetFixtureA(),
                                    r = e.GetFixtureB();
                                t !== i && t !== r || this.m_world.m_contactManager.Destroy(e)
                            }
                            this.m_activeFlag && t.DestroyProxies(), t.m_next = null, t.Destroy(), --this.m_fixtureCount, this.ResetMassData()
                        }
                        SetTransformVec(t, e) {
                            this.SetTransformXY(t.x, t.y, e)
                        }
                        SetTransformXY(t, e, i) {
                            if (this.m_world.IsLocked()) throw Error();
                            this.m_xf.q.SetAngle(i), this.m_xf.p.Set(t, e), this.m_xf0.Copy(this.m_xf), J.MulXV(this.m_xf, this.m_sweep.localCenter, this.m_sweep.c), this.m_sweep.a = i, this.m_sweep.c0.Copy(this.m_sweep.c), this.m_sweep.a0 = i;
                            for (let t = this.m_fixtureList; t; t = t.m_next) t.Synchronize(this.m_xf, this.m_xf);
                            this.m_world.m_contactManager.FindNewContacts()
                        }
                        SetTransform(t) {
                            this.SetTransformVec(t.p, t.GetAngle())
                        }
                        GetTransform() {
                            return this.m_xf
                        }
                        GetPosition() {
                            return this.m_xf.p
                        }
                        SetPosition(t) {
                            this.SetTransformVec(t, this.GetAngle())
                        }
                        SetPositionXY(t, e) {
                            this.SetTransformXY(t, e, this.GetAngle())
                        }
                        GetAngle() {
                            return this.m_sweep.a
                        }
                        SetAngle(t) {
                            this.SetTransformVec(this.GetPosition(), t)
                        }
                        GetWorldCenter() {
                            return this.m_sweep.c
                        }
                        GetLocalCenter() {
                            return this.m_sweep.localCenter
                        }
                        SetLinearVelocity(e) {
                            this.m_type !== t.b2BodyType.b2_staticBody && (L.DotVV(e, e) > 0 && this.SetAwake(!0), this.m_linearVelocity.Copy(e))
                        }
                        GetLinearVelocity() {
                            return this.m_linearVelocity
                        }
                        SetAngularVelocity(e) {
                            this.m_type !== t.b2BodyType.b2_staticBody && (e * e > 0 && this.SetAwake(!0), this.m_angularVelocity = e)
                        }
                        GetAngularVelocity() {
                            return this.m_angularVelocity
                        }
                        GetDefinition(t) {
                            return t.type = this.GetType(), t.allowSleep = this.m_autoSleepFlag, t.angle = this.GetAngle(), t.angularDamping = this.m_angularDamping, t.gravityScale = this.m_gravityScale, t.angularVelocity = this.m_angularVelocity, t.fixedRotation = this.m_fixedRotationFlag, t.bullet = this.m_bulletFlag, t.awake = this.m_awakeFlag, t.linearDamping = this.m_linearDamping, t.linearVelocity.Copy(this.GetLinearVelocity()), t.position.Copy(this.GetPosition()), t.userData = this.GetUserData(), t
                        }
                        ApplyForce(e, i) {
                            let s = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (s && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_force.x += e.x, this.m_force.y += e.y, this.m_torque += (i.x - this.m_sweep.c.x) * e.y - (i.y - this.m_sweep.c.y) * e.x))
                        }
                        ApplyForceToCenter(e) {
                            let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (i && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_force.x += e.x, this.m_force.y += e.y))
                        }
                        ApplyTorque(e) {
                            let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (i && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_torque += e))
                        }
                        ApplyLinearImpulse(e, i) {
                            let s = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (s && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_linearVelocity.x += this.m_invMass * e.x, this.m_linearVelocity.y += this.m_invMass * e.y, this.m_angularVelocity += this.m_invI * ((i.x - this.m_sweep.c.x) * e.y - (i.y - this.m_sweep.c.y) * e.x)))
                        }
                        ApplyLinearImpulseToCenter(e) {
                            let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (i && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_linearVelocity.x += this.m_invMass * e.x, this.m_linearVelocity.y += this.m_invMass * e.y))
                        }
                        ApplyAngularImpulse(e) {
                            let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            this.m_type === t.b2BodyType.b2_dynamicBody && (i && !this.m_awakeFlag && this.SetAwake(!0), this.m_awakeFlag && (this.m_angularVelocity += this.m_invI * e))
                        }
                        GetMass() {
                            return this.m_mass
                        }
                        GetInertia() {
                            return this.m_I + this.m_mass * L.DotVV(this.m_sweep.localCenter, this.m_sweep.localCenter)
                        }
                        GetMassData(t) {
                            return t.mass = this.m_mass, t.I = this.m_I + this.m_mass * L.DotVV(this.m_sweep.localCenter, this.m_sweep.localCenter), t.center.Copy(this.m_sweep.localCenter), t
                        }
                        SetMassData(e) {
                            if (this.m_world.IsLocked()) throw Error();
                            if (this.m_type !== t.b2BodyType.b2_dynamicBody) return;
                            this.m_invMass = 0, this.m_I = 0, this.m_invI = 0, this.m_mass = e.mass, this.m_mass <= 0 && (this.m_mass = 1), this.m_invMass = 1 / this.m_mass, e.I > 0 && !this.m_fixedRotationFlag && (this.m_I = e.I - this.m_mass * L.DotVV(e.center, e.center), this.m_invI = 1 / this.m_I);
                            let i = eU.SetMassData_s_oldCenter.Copy(this.m_sweep.c);
                            this.m_sweep.localCenter.Copy(e.center), J.MulXV(this.m_xf, this.m_sweep.localCenter, this.m_sweep.c), this.m_sweep.c0.Copy(this.m_sweep.c), L.AddVCrossSV(this.m_linearVelocity, this.m_angularVelocity, L.SubVV(this.m_sweep.c, i, L.s_t0), this.m_linearVelocity)
                        }
                        ResetMassData() {
                            if (this.m_mass = 0, this.m_invMass = 0, this.m_I = 0, this.m_invI = 0, this.m_sweep.localCenter.SetZero(), this.m_type === t.b2BodyType.b2_staticBody || this.m_type === t.b2BodyType.b2_kinematicBody) return this.m_sweep.c0.Copy(this.m_xf.p), this.m_sweep.c.Copy(this.m_xf.p), void(this.m_sweep.a0 = this.m_sweep.a);
                            let e = eU.ResetMassData_s_localCenter.SetZero();
                            for (let t = this.m_fixtureList; t; t = t.m_next) {
                                if (0 === t.m_density) continue;
                                let i = t.GetMassData(eU.ResetMassData_s_massData);
                                this.m_mass += i.mass, e.x += i.center.x * i.mass, e.y += i.center.y * i.mass, this.m_I += i.I
                            }
                            this.m_mass > 0 ? (this.m_invMass = 1 / this.m_mass, e.x *= this.m_invMass, e.y *= this.m_invMass) : (this.m_mass = 1, this.m_invMass = 1), this.m_I > 0 && !this.m_fixedRotationFlag ? (this.m_I -= this.m_mass * L.DotVV(e, e), this.m_invI = 1 / this.m_I) : (this.m_I = 0, this.m_invI = 0);
                            let i = eU.ResetMassData_s_oldCenter.Copy(this.m_sweep.c);
                            this.m_sweep.localCenter.Copy(e), J.MulXV(this.m_xf, this.m_sweep.localCenter, this.m_sweep.c), this.m_sweep.c0.Copy(this.m_sweep.c), L.AddVCrossSV(this.m_linearVelocity, this.m_angularVelocity, L.SubVV(this.m_sweep.c, i, L.s_t0), this.m_linearVelocity)
                        }
                        GetWorldPoint(t, e) {
                            return J.MulXV(this.m_xf, t, e)
                        }
                        GetWorldVector(t, e) {
                            return E.MulRV(this.m_xf.q, t, e)
                        }
                        GetLocalPoint(t, e) {
                            return J.MulTXV(this.m_xf, t, e)
                        }
                        GetLocalVector(t, e) {
                            return E.MulTRV(this.m_xf.q, t, e)
                        }
                        GetLinearVelocityFromWorldPoint(t, e) {
                            return L.AddVCrossSV(this.m_linearVelocity, this.m_angularVelocity, L.SubVV(t, this.m_sweep.c, L.s_t0), e)
                        }
                        GetLinearVelocityFromLocalPoint(t, e) {
                            return this.GetLinearVelocityFromWorldPoint(this.GetWorldPoint(t, e), e)
                        }
                        GetLinearDamping() {
                            return this.m_linearDamping
                        }
                        SetLinearDamping(t) {
                            this.m_linearDamping = t
                        }
                        GetAngularDamping() {
                            return this.m_angularDamping
                        }
                        SetAngularDamping(t) {
                            this.m_angularDamping = t
                        }
                        GetGravityScale() {
                            return this.m_gravityScale
                        }
                        SetGravityScale(t) {
                            this.m_gravityScale = t
                        }
                        SetType(e) {
                            if (this.m_world.IsLocked()) throw Error();
                            if (this.m_type === e) return;
                            this.m_type = e, this.ResetMassData(), this.m_type === t.b2BodyType.b2_staticBody && (this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0, this.m_sweep.a0 = this.m_sweep.a, this.m_sweep.c0.Copy(this.m_sweep.c), this.SynchronizeFixtures()), this.SetAwake(!0), this.m_force.SetZero(), this.m_torque = 0;
                            let i = this.m_contactList;
                            for (; i;) {
                                let t = i;
                                i = i.next, this.m_world.m_contactManager.Destroy(t.contact)
                            }
                            this.m_contactList = null;
                            for (let t = this.m_fixtureList; t; t = t.m_next) t.TouchProxies()
                        }
                        GetType() {
                            return this.m_type
                        }
                        SetBullet(t) {
                            this.m_bulletFlag = t
                        }
                        IsBullet() {
                            return this.m_bulletFlag
                        }
                        SetSleepingAllowed(t) {
                            this.m_autoSleepFlag = t, t || this.SetAwake(!0)
                        }
                        IsSleepingAllowed() {
                            return this.m_autoSleepFlag
                        }
                        SetAwake(t) {
                            t ? (this.m_awakeFlag = !0, this.m_sleepTime = 0) : (this.m_awakeFlag = !1, this.m_sleepTime = 0, this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0, this.m_force.SetZero(), this.m_torque = 0)
                        }
                        IsAwake() {
                            return this.m_awakeFlag
                        }
                        SetActive(t) {
                            if (this.m_world.IsLocked()) throw Error();
                            if (t !== this.IsActive()) {
                                if (this.m_activeFlag = t, t)
                                    for (let t = this.m_fixtureList; t; t = t.m_next) t.CreateProxies(this.m_xf);
                                else {
                                    for (let t = this.m_fixtureList; t; t = t.m_next) t.DestroyProxies();
                                    let t = this.m_contactList;
                                    for (; t;) {
                                        let e = t;
                                        t = t.next, this.m_world.m_contactManager.Destroy(e.contact)
                                    }
                                    this.m_contactList = null
                                }
                            }
                        }
                        IsActive() {
                            return this.m_activeFlag
                        }
                        SetFixedRotation(t) {
                            this.m_fixedRotationFlag !== t && (this.m_fixedRotationFlag = t, this.m_angularVelocity = 0, this.ResetMassData())
                        }
                        IsFixedRotation() {
                            return this.m_fixedRotationFlag
                        }
                        GetFixtureList() {
                            return this.m_fixtureList
                        }
                        GetJointList() {
                            return this.m_jointList
                        }
                        GetContactList() {
                            return this.m_contactList
                        }
                        GetNext() {
                            return this.m_next
                        }
                        GetUserData() {
                            return this.m_userData
                        }
                        SetUserData(t) {
                            this.m_userData = t
                        }
                        GetWorld() {
                            return this.m_world
                        }
                        Dump(e) {
                            let i = this.m_islandIndex;
                            e("{\n"), e("  const bd: b2BodyDef = new b2BodyDef();\n");
                            let s = "";
                            switch (this.m_type) {
                                case t.b2BodyType.b2_staticBody:
                                    s = "b2BodyType.b2_staticBody";
                                    break;
                                case t.b2BodyType.b2_kinematicBody:
                                    s = "b2BodyType.b2_kinematicBody";
                                    break;
                                case t.b2BodyType.b2_dynamicBody:
                                    s = "b2BodyType.b2_dynamicBody"
                            }
                            e("  bd.type = %s;\n", s), e("  bd.position.Set(%.15f, %.15f);\n", this.m_xf.p.x, this.m_xf.p.y), e("  bd.angle = %.15f;\n", this.m_sweep.a), e("  bd.linearVelocity.Set(%.15f, %.15f);\n", this.m_linearVelocity.x, this.m_linearVelocity.y), e("  bd.angularVelocity = %.15f;\n", this.m_angularVelocity), e("  bd.linearDamping = %.15f;\n", this.m_linearDamping), e("  bd.angularDamping = %.15f;\n", this.m_angularDamping), e("  bd.allowSleep = %s;\n", this.m_autoSleepFlag ? "true" : "false"), e("  bd.awake = %s;\n", this.m_awakeFlag ? "true" : "false"), e("  bd.fixedRotation = %s;\n", this.m_fixedRotationFlag ? "true" : "false"), e("  bd.bullet = %s;\n", this.m_bulletFlag ? "true" : "false"), e("  bd.active = %s;\n", this.m_activeFlag ? "true" : "false"), e("  bd.gravityScale = %.15f;\n", this.m_gravityScale), e("\n"), e("  bodies[%d] = this.m_world.CreateBody(bd);\n", this.m_islandIndex), e("\n");
                            for (let t = this.m_fixtureList; t; t = t.m_next) e("  {\n"), t.Dump(e, i), e("  }\n");
                            e("}\n")
                        }
                        SynchronizeFixtures() {
                            let t = eU.SynchronizeFixtures_s_xf1;
                            t.q.SetAngle(this.m_sweep.a0), E.MulRV(t.q, this.m_sweep.localCenter, t.p), L.SubVV(this.m_sweep.c0, t.p, t.p);
                            for (let e = this.m_fixtureList; e; e = e.m_next) e.Synchronize(t, this.m_xf)
                        }
                        SynchronizeTransform() {
                            this.m_xf.q.SetAngle(this.m_sweep.a), E.MulRV(this.m_xf.q, this.m_sweep.localCenter, this.m_xf.p), L.SubVV(this.m_sweep.c, this.m_xf.p, this.m_xf.p)
                        }
                        ShouldCollide(e) {
                            return (this.m_type !== t.b2BodyType.b2_staticBody || e.m_type !== t.b2BodyType.b2_staticBody) && this.ShouldCollideConnected(e)
                        }
                        ShouldCollideConnected(t) {
                            for (let e = this.m_jointList; e; e = e.next)
                                if (e.other === t && !e.joint.m_collideConnected) return !1;
                            return !0
                        }
                        Advance(t) {
                            this.m_sweep.Advance(t), this.m_sweep.c.Copy(this.m_sweep.c0), this.m_sweep.a = this.m_sweep.a0, this.m_xf.q.SetAngle(this.m_sweep.a), E.MulRV(this.m_xf.q, this.m_sweep.localCenter, this.m_xf.p), L.SubVV(this.m_sweep.c, this.m_xf.p, this.m_xf.p)
                        }
                        GetControllerList() {
                            return this.m_controllerList
                        }
                        GetControllerCount() {
                            return this.m_controllerCount
                        }
                        constructor(e, i) {
                            this.m_type = t.b2BodyType.b2_staticBody, this.m_islandFlag = !1, this.m_awakeFlag = !1, this.m_autoSleepFlag = !1, this.m_bulletFlag = !1, this.m_fixedRotationFlag = !1, this.m_activeFlag = !1, this.m_toiFlag = !1, this.m_islandIndex = 0, this.m_xf = new J, this.m_xf0 = new J, this.m_sweep = new j, this.m_linearVelocity = new L, this.m_angularVelocity = 0, this.m_force = new L, this.m_torque = 0, this.m_prev = null, this.m_next = null, this.m_fixtureList = null, this.m_fixtureCount = 0, this.m_jointList = null, this.m_contactList = null, this.m_mass = 1, this.m_invMass = 1, this.m_I = 0, this.m_invI = 0, this.m_linearDamping = 0, this.m_angularDamping = 0, this.m_gravityScale = 1, this.m_sleepTime = 0, this.m_userData = null, this.m_controllerList = null, this.m_controllerCount = 0, this.m_bulletFlag = d(e.bullet, !1), this.m_fixedRotationFlag = d(e.fixedRotation, !1), this.m_autoSleepFlag = d(e.allowSleep, !0), this.m_awakeFlag = d(e.awake, !0), this.m_activeFlag = d(e.active, !0), this.m_world = i, this.m_xf.p.Copy(d(e.position, L.ZERO)), this.m_xf.q.SetAngle(d(e.angle, 0)), this.m_xf0.Copy(this.m_xf), this.m_sweep.localCenter.SetZero(), this.m_sweep.c0.Copy(this.m_xf.p), this.m_sweep.c.Copy(this.m_xf.p), this.m_sweep.a0 = this.m_sweep.a = this.m_xf.q.GetAngle(), this.m_sweep.alpha0 = 0, this.m_linearVelocity.Copy(d(e.linearVelocity, L.ZERO)), this.m_angularVelocity = d(e.angularVelocity, 0), this.m_linearDamping = d(e.linearDamping, 0), this.m_angularDamping = d(e.angularDamping, 0), this.m_gravityScale = d(e.gravityScale, 1), this.m_force.SetZero(), this.m_torque = 0, this.m_sleepTime = 0, this.m_type = d(e.type, t.b2BodyType.b2_staticBody), e.type === t.b2BodyType.b2_dynamicBody ? (this.m_mass = 1, this.m_invMass = 1) : (this.m_mass = 0, this.m_invMass = 0), this.m_I = 0, this.m_invI = 0, this.m_userData = e.userData, this.m_fixtureList = null, this.m_fixtureCount = 0, this.m_controllerList = null, this.m_controllerCount = 0
                        }
                    }
                    eU.CreateFixtureShapeDensity_s_def = new eO, eU.SetMassData_s_oldCenter = new L, eU.ResetMassData_s_localCenter = new L, eU.ResetMassData_s_oldCenter = new L, eU.ResetMassData_s_massData = new eR, eU.SynchronizeFixtures_s_xf1 = new J, (h = t.b2JointType || (t.b2JointType = {}))[h.e_unknownJoint = 0] = "e_unknownJoint", h[h.e_revoluteJoint = 1] = "e_revoluteJoint", h[h.e_prismaticJoint = 2] = "e_prismaticJoint", h[h.e_distanceJoint = 3] = "e_distanceJoint", h[h.e_pulleyJoint = 4] = "e_pulleyJoint", h[h.e_mouseJoint = 5] = "e_mouseJoint", h[h.e_gearJoint = 6] = "e_gearJoint", h[h.e_wheelJoint = 7] = "e_wheelJoint", h[h.e_weldJoint = 8] = "e_weldJoint", h[h.e_frictionJoint = 9] = "e_frictionJoint", h[h.e_ropeJoint = 10] = "e_ropeJoint", h[h.e_motorJoint = 11] = "e_motorJoint", h[h.e_areaJoint = 12] = "e_areaJoint", (m = t.b2LimitState || (t.b2LimitState = {}))[m.e_inactiveLimit = 0] = "e_inactiveLimit", m[m.e_atLowerLimit = 1] = "e_atLowerLimit", m[m.e_atUpperLimit = 2] = "e_atUpperLimit", m[m.e_equalLimits = 3] = "e_equalLimits";
                    class eW {
                        constructor(t, e) {
                            this.prev = null, this.next = null, this.joint = t, this.other = e
                        }
                    }
                    class eZ {
                        constructor(e) {
                            this.type = t.b2JointType.e_unknownJoint, this.userData = null, this.collideConnected = !1, this.type = e
                        }
                    }
                    class eH {
                        GetType() {
                            return this.m_type
                        }
                        GetBodyA() {
                            return this.m_bodyA
                        }
                        GetBodyB() {
                            return this.m_bodyB
                        }
                        GetNext() {
                            return this.m_next
                        }
                        GetUserData() {
                            return this.m_userData
                        }
                        SetUserData(t) {
                            this.m_userData = t
                        }
                        IsActive() {
                            return this.m_bodyA.IsActive() && this.m_bodyB.IsActive()
                        }
                        GetCollideConnected() {
                            return this.m_collideConnected
                        }
                        Dump(t) {
                            t("// Dump is not supported for this joint type.\n")
                        }
                        ShiftOrigin(t) {}
                        constructor(e) {
                            this.m_type = t.b2JointType.e_unknownJoint, this.m_prev = null, this.m_next = null, this.m_index = 0, this.m_islandFlag = !1, this.m_collideConnected = !1, this.m_userData = null, this.m_type = e.type, this.m_edgeA = new eW(this, e.bodyB), this.m_edgeB = new eW(this, e.bodyA), this.m_bodyA = e.bodyA, this.m_bodyB = e.bodyB, this.m_collideConnected = d(e.collideConnected, !1), this.m_userData = e.userData
                        }
                    }
                    class eQ extends eZ {
                        Initialize(t, e, i, s) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(s, this.localAnchorB), this.length = L.DistanceVV(i, s), this.frequencyHz = 0, this.dampingRatio = 0
                        }
                        constructor() {
                            super(t.b2JointType.e_distanceJoint), this.localAnchorA = new L, this.localAnchorB = new L, this.length = 1, this.frequencyHz = 0, this.dampingRatio = 0
                        }
                    }
                    class eY extends eH {
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * this.m_impulse * this.m_u.x, e.y = t * this.m_impulse * this.m_u.y, e
                        }
                        GetReactionTorque(t) {
                            return 0
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        SetLength(t) {
                            this.m_length = t
                        }
                        Length() {
                            return this.m_length
                        }
                        SetFrequency(t) {
                            this.m_frequencyHz = t
                        }
                        GetFrequency() {
                            return this.m_frequencyHz
                        }
                        SetDampingRatio(t) {
                            this.m_dampingRatio = t
                        }
                        GetDampingRatio() {
                            return this.m_dampingRatio
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2DistanceJointDef = new b2DistanceJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.length = %.15f;\n", this.m_length), t("  jd.frequencyHz = %.15f;\n", this.m_frequencyHz), t("  jd.dampingRatio = %.15f;\n", this.m_dampingRatio), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.velocities[this.m_indexA].v,
                                r = t.velocities[this.m_indexA].w,
                                o = t.positions[this.m_indexB].c,
                                n = t.positions[this.m_indexB].a,
                                a = t.velocities[this.m_indexB].v,
                                l = t.velocities[this.m_indexB].w,
                                m = this.m_qA.SetAngle(i),
                                h = this.m_qB.SetAngle(n);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA), E.MulRV(m, this.m_lalcA, this.m_rA), L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(h, this.m_lalcB, this.m_rB), this.m_u.x = o.x + this.m_rB.x - e.x - this.m_rA.x, this.m_u.y = o.y + this.m_rB.y - e.y - this.m_rA.y;
                            let _ = this.m_u.Length();
                            _ > .008 ? this.m_u.SelfMul(1 / _) : this.m_u.SetZero();
                            let u = L.CrossVV(this.m_rA, this.m_u),
                                c = L.CrossVV(this.m_rB, this.m_u),
                                d = this.m_invMassA + this.m_invIA * u * u + this.m_invMassB + this.m_invIB * c * c;
                            if (this.m_mass = 0 !== d ? 1 / d : 0, this.m_frequencyHz > 0) {
                                let e = _ - this.m_length,
                                    i = 6.28318530718 * this.m_frequencyHz,
                                    s = 2 * this.m_mass * this.m_dampingRatio * i,
                                    r = this.m_mass * i * i,
                                    o = t.step.dt;
                                this.m_gamma = o * (s + o * r), this.m_gamma = 0 !== this.m_gamma ? 1 / this.m_gamma : 0, this.m_bias = e * o * r * this.m_gamma, d += this.m_gamma, this.m_mass = 0 !== d ? 1 / d : 0
                            } else this.m_gamma = 0, this.m_bias = 0;
                            if (t.step.warmStarting) {
                                this.m_impulse *= t.step.dtRatio;
                                let e = L.MulSV(this.m_impulse, this.m_u, eY.InitVelocityConstraints_s_P);
                                s.SelfMulSub(this.m_invMassA, e), r -= this.m_invIA * L.CrossVV(this.m_rA, e), a.SelfMulAdd(this.m_invMassB, e), l += this.m_invIB * L.CrossVV(this.m_rB, e)
                            } else this.m_impulse = 0;
                            t.velocities[this.m_indexA].w = r, t.velocities[this.m_indexB].w = l
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = L.AddVCrossSV(e, i, this.m_rA, eY.SolveVelocityConstraints_s_vpA),
                                n = L.AddVCrossSV(s, r, this.m_rB, eY.SolveVelocityConstraints_s_vpB),
                                a = L.DotVV(this.m_u, L.SubVV(n, o, L.s_t0)),
                                l = -this.m_mass * (a + this.m_bias + this.m_gamma * this.m_impulse);
                            this.m_impulse += l;
                            let m = L.MulSV(l, this.m_u, eY.SolveVelocityConstraints_s_P);
                            e.SelfMulSub(this.m_invMassA, m), i -= this.m_invIA * L.CrossVV(this.m_rA, m), s.SelfMulAdd(this.m_invMassB, m), r += this.m_invIB * L.CrossVV(this.m_rB, m), t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            if (this.m_frequencyHz > 0) return !0;
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.positions[this.m_indexB].c,
                                r = t.positions[this.m_indexB].a,
                                o = this.m_qA.SetAngle(i),
                                n = this.m_qB.SetAngle(r),
                                a = E.MulRV(o, this.m_lalcA, this.m_rA),
                                l = E.MulRV(n, this.m_lalcB, this.m_rB),
                                m = this.m_u;
                            m.x = s.x + l.x - e.x - a.x, m.y = s.y + l.y - e.y - a.y;
                            let h = this.m_u.Normalize() - this.m_length;
                            h = M(h, -.2, .2);
                            let _ = -this.m_mass * h,
                                u = L.MulSV(_, m, eY.SolvePositionConstraints_s_P);
                            return e.SelfMulSub(this.m_invMassA, u), i -= this.m_invIA * L.CrossVV(a, u), s.SelfMulAdd(this.m_invMassB, u), r += this.m_invIB * L.CrossVV(l, u), t.positions[this.m_indexA].a = i, t.positions[this.m_indexB].a = r, .008 > v(h)
                        }
                        constructor(t) {
                            super(t), this.m_frequencyHz = 0, this.m_dampingRatio = 0, this.m_bias = 0, this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_gamma = 0, this.m_impulse = 0, this.m_length = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_u = new L, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_mass = 0, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_frequencyHz = d(t.frequencyHz, 0), this.m_dampingRatio = d(t.dampingRatio, 0), this.m_localAnchorA.Copy(t.localAnchorA), this.m_localAnchorB.Copy(t.localAnchorB), this.m_length = t.length
                        }
                    }
                    eY.InitVelocityConstraints_s_P = new L, eY.SolveVelocityConstraints_s_vpA = new L, eY.SolveVelocityConstraints_s_vpB = new L, eY.SolveVelocityConstraints_s_P = new L, eY.SolvePositionConstraints_s_P = new L;
                    class eK extends eH {
                        GetAnchorA(t) {
                            return t
                        }
                        GetAnchorB(t) {
                            return t
                        }
                        GetReactionForce(t, e) {
                            return e
                        }
                        GetReactionTorque(t) {
                            return 0
                        }
                        SetFrequency(t) {
                            this.m_frequencyHz = t;
                            for (let e = 0; e < this.m_joints.length; ++e) this.m_joints[e].SetFrequency(t)
                        }
                        GetFrequency() {
                            return this.m_frequencyHz
                        }
                        SetDampingRatio(t) {
                            this.m_dampingRatio = t;
                            for (let e = 0; e < this.m_joints.length; ++e) this.m_joints[e].SetDampingRatio(t)
                        }
                        GetDampingRatio() {
                            return this.m_dampingRatio
                        }
                        Dump(t) {
                            t("Area joint dumping is not supported.\n")
                        }
                        InitVelocityConstraints(t) {
                            for (let e = 0; e < this.m_bodies.length; ++e) {
                                let i = this.m_bodies[(e + this.m_bodies.length - 1) % this.m_bodies.length],
                                    s = this.m_bodies[(e + 1) % this.m_bodies.length],
                                    r = t.positions[i.m_islandIndex].c,
                                    o = t.positions[s.m_islandIndex].c,
                                    n = this.m_deltas[e];
                                L.SubVV(o, r, n)
                            }
                            if (t.step.warmStarting) {
                                this.m_impulse *= t.step.dtRatio;
                                for (let e = 0; e < this.m_bodies.length; ++e) {
                                    let i = this.m_bodies[e],
                                        s = t.velocities[i.m_islandIndex].v,
                                        r = this.m_deltas[e];
                                    s.x += i.m_invMass * r.y * .5 * this.m_impulse, s.y += -(i.m_invMass * r.x * .5) * this.m_impulse
                                }
                            } else this.m_impulse = 0
                        }
                        SolveVelocityConstraints(t) {
                            let e = 0,
                                i = 0;
                            for (let s = 0; s < this.m_bodies.length; ++s) {
                                let r = this.m_bodies[s],
                                    o = t.velocities[r.m_islandIndex].v,
                                    n = this.m_deltas[s];
                                e += n.LengthSquared() / r.GetMass(), i += L.CrossVV(o, n)
                            }
                            let s = -2 * i / e;
                            this.m_impulse += s;
                            for (let e = 0; e < this.m_bodies.length; ++e) {
                                let i = this.m_bodies[e],
                                    r = t.velocities[i.m_islandIndex].v,
                                    o = this.m_deltas[e];
                                r.x += i.m_invMass * o.y * .5 * s, r.y += -(i.m_invMass * o.x * .5) * s
                            }
                        }
                        SolvePositionConstraints(t) {
                            let e = 0,
                                i = 0;
                            for (let s = 0; s < this.m_bodies.length; ++s) {
                                let r = this.m_bodies[s],
                                    o = this.m_bodies[(s + 1) % this.m_bodies.length],
                                    n = t.positions[r.m_islandIndex].c,
                                    a = t.positions[o.m_islandIndex].c,
                                    l = L.SubVV(a, n, this.m_delta),
                                    m = l.Length();
                                m < 1e-5 && (m = 1), this.m_normals[s].x = l.y / m, this.m_normals[s].y = -l.x / m, e += m, i += L.CrossVV(n, a)
                            }
                            i *= .5;
                            let s = .5 * (this.m_targetArea - i) / e,
                                r = !0;
                            for (let e = 0; e < this.m_bodies.length; ++e) {
                                let i = this.m_bodies[e],
                                    o = t.positions[i.m_islandIndex].c,
                                    n = (e + 1) % this.m_bodies.length,
                                    a = L.AddVV(this.m_normals[e], this.m_normals[n], this.m_delta);
                                a.SelfMul(s);
                                let l = a.LengthSquared();
                                l > .2 * .2 && a.SelfMul(.2 / G(l)), l > 64e-6 && (r = !1), o.x += a.x, o.y += a.y
                            }
                            return r
                        }
                        constructor(t) {
                            super(t), this.m_frequencyHz = 0, this.m_dampingRatio = 0, this.m_impulse = 0, this.m_targetArea = 0, this.m_bodies = t.bodies, this.m_frequencyHz = d(t.frequencyHz, 0), this.m_dampingRatio = d(t.dampingRatio, 0), this.m_targetLengths = C(t.bodies.length), this.m_normals = L.MakeArray(t.bodies.length), this.m_joints = [], this.m_deltas = L.MakeArray(t.bodies.length), this.m_delta = new L;
                            let e = new eQ;
                            e.frequencyHz = this.m_frequencyHz, e.dampingRatio = this.m_dampingRatio, this.m_targetArea = 0;
                            for (let t = 0; t < this.m_bodies.length; ++t) {
                                let i = this.m_bodies[t],
                                    s = this.m_bodies[(t + 1) % this.m_bodies.length],
                                    r = i.GetWorldCenter(),
                                    o = s.GetWorldCenter();
                                this.m_targetLengths[t] = L.DistanceVV(r, o), this.m_targetArea += L.CrossVV(r, o), e.Initialize(i, s, r, o), this.m_joints[t] = i.GetWorld().CreateJoint(e)
                            }
                            this.m_targetArea *= .5
                        }
                    }
                    class e$ extends eH {
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexA].a,
                                i = t.velocities[this.m_indexA].v,
                                s = t.velocities[this.m_indexA].w,
                                r = t.positions[this.m_indexB].a,
                                o = t.velocities[this.m_indexB].v,
                                n = t.velocities[this.m_indexB].w,
                                a = this.m_qA.SetAngle(e),
                                l = this.m_qB.SetAngle(r);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let m = E.MulRV(a, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let h = E.MulRV(l, this.m_lalcB, this.m_rB),
                                _ = this.m_invMassA,
                                u = this.m_invMassB,
                                c = this.m_invIA,
                                d = this.m_invIB,
                                p = this.m_K;
                            if (p.ex.x = _ + u + c * m.y * m.y + d * h.y * h.y, p.ex.y = -c * m.x * m.y - d * h.x * h.y, p.ey.x = p.ex.y, p.ey.y = _ + u + c * m.x * m.x + d * h.x * h.x, p.GetInverse(this.m_linearMass), this.m_angularMass = c + d, this.m_angularMass > 0 && (this.m_angularMass = 1 / this.m_angularMass), t.step.warmStarting) {
                                this.m_linearImpulse.SelfMul(t.step.dtRatio), this.m_angularImpulse *= t.step.dtRatio;
                                let e = this.m_linearImpulse;
                                i.SelfMulSub(_, e), s -= c * (L.CrossVV(this.m_rA, e) + this.m_angularImpulse), o.SelfMulAdd(u, e), n += d * (L.CrossVV(this.m_rB, e) + this.m_angularImpulse)
                            } else this.m_linearImpulse.SetZero(), this.m_angularImpulse = 0;
                            t.velocities[this.m_indexA].w = s, t.velocities[this.m_indexB].w = n
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = this.m_invMassA,
                                n = this.m_invMassB,
                                a = this.m_invIA,
                                l = this.m_invIB,
                                m = t.step.dt; {
                                let t = r - i,
                                    e = -this.m_angularMass * t,
                                    s = this.m_angularImpulse,
                                    o = m * this.m_maxTorque;
                                this.m_angularImpulse = M(this.m_angularImpulse + e, -o, o), i -= a * (e = this.m_angularImpulse - s), r += l * e
                            } {
                                let t = L.SubVV(L.AddVCrossSV(s, r, this.m_rB, L.s_t0), L.AddVCrossSV(e, i, this.m_rA, L.s_t1), e$.SolveVelocityConstraints_s_Cdot_v2),
                                    h = q.MulMV(this.m_linearMass, t, e$.SolveVelocityConstraints_s_impulseV).SelfNeg(),
                                    _ = e$.SolveVelocityConstraints_s_oldImpulseV.Copy(this.m_linearImpulse);
                                this.m_linearImpulse.SelfAdd(h);
                                let u = m * this.m_maxForce;
                                this.m_linearImpulse.LengthSquared() > u * u && (this.m_linearImpulse.Normalize(), this.m_linearImpulse.SelfMul(u)), L.SubVV(this.m_linearImpulse, _, h), e.SelfMulSub(o, h), i -= a * L.CrossVV(this.m_rA, h), s.SelfMulAdd(n, h), r += l * L.CrossVV(this.m_rB, h)
                            }
                            t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            return !0
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * this.m_linearImpulse.x, e.y = t * this.m_linearImpulse.y, e
                        }
                        GetReactionTorque(t) {
                            return t * this.m_angularImpulse
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        SetMaxForce(t) {
                            this.m_maxForce = t
                        }
                        GetMaxForce() {
                            return this.m_maxForce
                        }
                        SetMaxTorque(t) {
                            this.m_maxTorque = t
                        }
                        GetMaxTorque() {
                            return this.m_maxTorque
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2FrictionJointDef = new b2FrictionJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.maxForce = %.15f;\n", this.m_maxForce), t("  jd.maxTorque = %.15f;\n", this.m_maxTorque), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(t) {
                            super(t), this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_linearImpulse = new L, this.m_angularImpulse = 0, this.m_maxForce = 0, this.m_maxTorque = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_linearMass = new q, this.m_angularMass = 0, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_K = new q, this.m_localAnchorA.Copy(t.localAnchorA), this.m_localAnchorB.Copy(t.localAnchorB), this.m_linearImpulse.SetZero(), this.m_maxForce = d(t.maxForce, 0), this.m_maxTorque = d(t.maxTorque, 0), this.m_linearMass.SetZero()
                        }
                    }
                    e$.SolveVelocityConstraints_s_Cdot_v2 = new L, e$.SolveVelocityConstraints_s_impulseV = new L, e$.SolveVelocityConstraints_s_oldImpulseV = new L;
                    class e0 extends eH {
                        InitVelocityConstraints(e) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_indexC = this.m_bodyC.m_islandIndex, this.m_indexD = this.m_bodyD.m_islandIndex, this.m_lcA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_lcB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_lcC.Copy(this.m_bodyC.m_sweep.localCenter), this.m_lcD.Copy(this.m_bodyD.m_sweep.localCenter), this.m_mA = this.m_bodyA.m_invMass, this.m_mB = this.m_bodyB.m_invMass, this.m_mC = this.m_bodyC.m_invMass, this.m_mD = this.m_bodyD.m_invMass, this.m_iA = this.m_bodyA.m_invI, this.m_iB = this.m_bodyB.m_invI, this.m_iC = this.m_bodyC.m_invI, this.m_iD = this.m_bodyD.m_invI;
                            let i = e.positions[this.m_indexA].a,
                                s = e.velocities[this.m_indexA].v,
                                r = e.velocities[this.m_indexA].w,
                                o = e.positions[this.m_indexB].a,
                                n = e.velocities[this.m_indexB].v,
                                a = e.velocities[this.m_indexB].w,
                                l = e.positions[this.m_indexC].a,
                                m = e.velocities[this.m_indexC].v,
                                h = e.velocities[this.m_indexC].w,
                                _ = e.positions[this.m_indexD].a,
                                u = e.velocities[this.m_indexD].v,
                                c = e.velocities[this.m_indexD].w,
                                d = this.m_qA.SetAngle(i),
                                p = this.m_qB.SetAngle(o),
                                f = this.m_qC.SetAngle(l),
                                y = this.m_qD.SetAngle(_);
                            if (this.m_mass = 0, this.m_typeA === t.b2JointType.e_revoluteJoint) this.m_JvAC.SetZero(), this.m_JwA = 1, this.m_JwC = 1, this.m_mass += this.m_iA + this.m_iC;
                            else {
                                let t = E.MulRV(f, this.m_localAxisC, e0.InitVelocityConstraints_s_u);
                                L.SubVV(this.m_localAnchorC, this.m_lcC, this.m_lalcC);
                                let e = E.MulRV(f, this.m_lalcC, e0.InitVelocityConstraints_s_rC);
                                L.SubVV(this.m_localAnchorA, this.m_lcA, this.m_lalcA);
                                let i = E.MulRV(d, this.m_lalcA, e0.InitVelocityConstraints_s_rA);
                                this.m_JvAC.Copy(t), this.m_JwC = L.CrossVV(e, t), this.m_JwA = L.CrossVV(i, t), this.m_mass += this.m_mC + this.m_mA + this.m_iC * this.m_JwC * this.m_JwC + this.m_iA * this.m_JwA * this.m_JwA
                            }
                            if (this.m_typeB === t.b2JointType.e_revoluteJoint) this.m_JvBD.SetZero(), this.m_JwB = this.m_ratio, this.m_JwD = this.m_ratio, this.m_mass += this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD);
                            else {
                                let t = E.MulRV(y, this.m_localAxisD, e0.InitVelocityConstraints_s_u);
                                L.SubVV(this.m_localAnchorD, this.m_lcD, this.m_lalcD);
                                let e = E.MulRV(y, this.m_lalcD, e0.InitVelocityConstraints_s_rD);
                                L.SubVV(this.m_localAnchorB, this.m_lcB, this.m_lalcB);
                                let i = E.MulRV(p, this.m_lalcB, e0.InitVelocityConstraints_s_rB);
                                L.MulSV(this.m_ratio, t, this.m_JvBD), this.m_JwD = this.m_ratio * L.CrossVV(e, t), this.m_JwB = this.m_ratio * L.CrossVV(i, t), this.m_mass += this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) + this.m_iD * this.m_JwD * this.m_JwD + this.m_iB * this.m_JwB * this.m_JwB
                            }
                            this.m_mass = this.m_mass > 0 ? 1 / this.m_mass : 0, e.step.warmStarting ? (s.SelfMulAdd(this.m_mA * this.m_impulse, this.m_JvAC), r += this.m_iA * this.m_impulse * this.m_JwA, n.SelfMulAdd(this.m_mB * this.m_impulse, this.m_JvBD), a += this.m_iB * this.m_impulse * this.m_JwB, m.SelfMulSub(this.m_mC * this.m_impulse, this.m_JvAC), h -= this.m_iC * this.m_impulse * this.m_JwC, u.SelfMulSub(this.m_mD * this.m_impulse, this.m_JvBD), c -= this.m_iD * this.m_impulse * this.m_JwD) : this.m_impulse = 0, e.velocities[this.m_indexA].w = r, e.velocities[this.m_indexB].w = a, e.velocities[this.m_indexC].w = h, e.velocities[this.m_indexD].w = c
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = t.velocities[this.m_indexC].v,
                                n = t.velocities[this.m_indexC].w,
                                a = t.velocities[this.m_indexD].v,
                                l = t.velocities[this.m_indexD].w,
                                m = L.DotVV(this.m_JvAC, L.SubVV(e, o, L.s_t0)) + L.DotVV(this.m_JvBD, L.SubVV(s, a, L.s_t0));
                            m += this.m_JwA * i - this.m_JwC * n + (this.m_JwB * r - this.m_JwD * l);
                            let h = -this.m_mass * m;
                            this.m_impulse += h, e.SelfMulAdd(this.m_mA * h, this.m_JvAC), i += this.m_iA * h * this.m_JwA, s.SelfMulAdd(this.m_mB * h, this.m_JvBD), r += this.m_iB * h * this.m_JwB, o.SelfMulSub(this.m_mC * h, this.m_JvAC), n -= this.m_iC * h * this.m_JwC, a.SelfMulSub(this.m_mD * h, this.m_JvBD), l -= this.m_iD * h * this.m_JwD, t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r, t.velocities[this.m_indexC].w = n, t.velocities[this.m_indexD].w = l
                        }
                        SolvePositionConstraints(e) {
                            let i, s;
                            let r = e.positions[this.m_indexA].c,
                                o = e.positions[this.m_indexA].a,
                                n = e.positions[this.m_indexB].c,
                                a = e.positions[this.m_indexB].a,
                                l = e.positions[this.m_indexC].c,
                                m = e.positions[this.m_indexC].a,
                                h = e.positions[this.m_indexD].c,
                                _ = e.positions[this.m_indexD].a,
                                u = this.m_qA.SetAngle(o),
                                c = this.m_qB.SetAngle(a),
                                d = this.m_qC.SetAngle(m),
                                p = this.m_qD.SetAngle(_),
                                f = this.m_JvAC,
                                y = this.m_JvBD,
                                x, B, S, b, A = 0;
                            if (this.m_typeA === t.b2JointType.e_revoluteJoint) f.SetZero(), x = 1, S = 1, A += this.m_iA + this.m_iC, i = o - m - this.m_referenceAngleA;
                            else {
                                let t = E.MulRV(d, this.m_localAxisC, e0.SolvePositionConstraints_s_u),
                                    e = E.MulRV(d, this.m_lalcC, e0.SolvePositionConstraints_s_rC),
                                    s = E.MulRV(u, this.m_lalcA, e0.SolvePositionConstraints_s_rA);
                                f.Copy(t), S = L.CrossVV(e, t), x = L.CrossVV(s, t), A += this.m_mC + this.m_mA + this.m_iC * S * S + this.m_iA * x * x;
                                let o = this.m_lalcC,
                                    n = E.MulTRV(d, L.AddVV(s, L.SubVV(r, l, L.s_t0), L.s_t0), L.s_t0);
                                i = L.DotVV(L.SubVV(n, o, L.s_t0), this.m_localAxisC)
                            }
                            if (this.m_typeB === t.b2JointType.e_revoluteJoint) y.SetZero(), B = this.m_ratio, b = this.m_ratio, A += this.m_ratio * this.m_ratio * (this.m_iB + this.m_iD), s = a - _ - this.m_referenceAngleB;
                            else {
                                let t = E.MulRV(p, this.m_localAxisD, e0.SolvePositionConstraints_s_u),
                                    e = E.MulRV(p, this.m_lalcD, e0.SolvePositionConstraints_s_rD),
                                    i = E.MulRV(c, this.m_lalcB, e0.SolvePositionConstraints_s_rB);
                                L.MulSV(this.m_ratio, t, y), b = this.m_ratio * L.CrossVV(e, t), B = this.m_ratio * L.CrossVV(i, t), A += this.m_ratio * this.m_ratio * (this.m_mD + this.m_mB) + this.m_iD * b * b + this.m_iB * B * B;
                                let r = this.m_lalcD,
                                    o = E.MulTRV(p, L.AddVV(i, L.SubVV(n, h, L.s_t0), L.s_t0), L.s_t0);
                                s = L.DotVV(L.SubVV(o, r, L.s_t0), this.m_localAxisD)
                            }
                            let C = i + this.m_ratio * s - this.m_constant,
                                g = 0;
                            return A > 0 && (g = -C / A), r.SelfMulAdd(this.m_mA * g, f), o += this.m_iA * g * x, n.SelfMulAdd(this.m_mB * g, y), a += this.m_iB * g * B, l.SelfMulSub(this.m_mC * g, f), m -= this.m_iC * g * S, h.SelfMulSub(this.m_mD * g, y), _ -= this.m_iD * g * b, e.positions[this.m_indexA].a = o, e.positions[this.m_indexB].a = a, e.positions[this.m_indexC].a = m, e.positions[this.m_indexD].a = _, !0
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return L.MulSV(t * this.m_impulse, this.m_JvAC, e)
                        }
                        GetReactionTorque(t) {
                            return t * this.m_impulse * this.m_JwA
                        }
                        GetJoint1() {
                            return this.m_joint1
                        }
                        GetJoint2() {
                            return this.m_joint2
                        }
                        GetRatio() {
                            return this.m_ratio
                        }
                        SetRatio(t) {
                            this.m_ratio = t
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex,
                                s = this.m_joint1.m_index,
                                r = this.m_joint2.m_index;
                            t("  const jd: b2GearJointDef = new b2GearJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.joint1 = joints[%d];\n", s), t("  jd.joint2 = joints[%d];\n", r), t("  jd.ratio = %.15f;\n", this.m_ratio), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(e) {
                            let i, s;
                            super(e), this.m_typeA = t.b2JointType.e_unknownJoint, this.m_typeB = t.b2JointType.e_unknownJoint, this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_localAnchorC = new L, this.m_localAnchorD = new L, this.m_localAxisC = new L, this.m_localAxisD = new L, this.m_referenceAngleA = 0, this.m_referenceAngleB = 0, this.m_constant = 0, this.m_ratio = 0, this.m_impulse = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_indexC = 0, this.m_indexD = 0, this.m_lcA = new L, this.m_lcB = new L, this.m_lcC = new L, this.m_lcD = new L, this.m_mA = 0, this.m_mB = 0, this.m_mC = 0, this.m_mD = 0, this.m_iA = 0, this.m_iB = 0, this.m_iC = 0, this.m_iD = 0, this.m_JvAC = new L, this.m_JvBD = new L, this.m_JwA = 0, this.m_JwB = 0, this.m_JwC = 0, this.m_JwD = 0, this.m_mass = 0, this.m_qA = new E, this.m_qB = new E, this.m_qC = new E, this.m_qD = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_lalcC = new L, this.m_lalcD = new L, this.m_joint1 = e.joint1, this.m_joint2 = e.joint2, this.m_typeA = this.m_joint1.GetType(), this.m_typeB = this.m_joint2.GetType(), this.m_bodyC = this.m_joint1.GetBodyA(), this.m_bodyA = this.m_joint1.GetBodyB();
                            let r = this.m_bodyA.m_xf,
                                o = this.m_bodyA.m_sweep.a,
                                n = this.m_bodyC.m_xf,
                                a = this.m_bodyC.m_sweep.a;
                            if (this.m_typeA === t.b2JointType.e_revoluteJoint) {
                                let t = e.joint1;
                                this.m_localAnchorC.Copy(t.m_localAnchorA), this.m_localAnchorA.Copy(t.m_localAnchorB), this.m_referenceAngleA = t.m_referenceAngle, this.m_localAxisC.SetZero(), i = o - a - this.m_referenceAngleA
                            } else {
                                let t = e.joint1;
                                this.m_localAnchorC.Copy(t.m_localAnchorA), this.m_localAnchorA.Copy(t.m_localAnchorB), this.m_referenceAngleA = t.m_referenceAngle, this.m_localAxisC.Copy(t.m_localXAxisA);
                                let s = this.m_localAnchorC,
                                    o = E.MulTRV(n.q, L.AddVV(E.MulRV(r.q, this.m_localAnchorA, L.s_t0), L.SubVV(r.p, n.p, L.s_t1), L.s_t0), L.s_t0);
                                i = L.DotVV(L.SubVV(o, s, L.s_t0), this.m_localAxisC)
                            }
                            this.m_bodyD = this.m_joint2.GetBodyA(), this.m_bodyB = this.m_joint2.GetBodyB();
                            let l = this.m_bodyB.m_xf,
                                m = this.m_bodyB.m_sweep.a,
                                h = this.m_bodyD.m_xf,
                                _ = this.m_bodyD.m_sweep.a;
                            if (this.m_typeB === t.b2JointType.e_revoluteJoint) {
                                let t = e.joint2;
                                this.m_localAnchorD.Copy(t.m_localAnchorA), this.m_localAnchorB.Copy(t.m_localAnchorB), this.m_referenceAngleB = t.m_referenceAngle, this.m_localAxisD.SetZero(), s = m - _ - this.m_referenceAngleB
                            } else {
                                let t = e.joint2;
                                this.m_localAnchorD.Copy(t.m_localAnchorA), this.m_localAnchorB.Copy(t.m_localAnchorB), this.m_referenceAngleB = t.m_referenceAngle, this.m_localAxisD.Copy(t.m_localXAxisA);
                                let i = this.m_localAnchorD,
                                    r = E.MulTRV(h.q, L.AddVV(E.MulRV(l.q, this.m_localAnchorB, L.s_t0), L.SubVV(l.p, h.p, L.s_t1), L.s_t0), L.s_t0);
                                s = L.DotVV(L.SubVV(r, i, L.s_t0), this.m_localAxisD)
                            }
                            this.m_ratio = d(e.ratio, 1), this.m_constant = i + this.m_ratio * s, this.m_impulse = 0
                        }
                    }
                    e0.InitVelocityConstraints_s_u = new L, e0.InitVelocityConstraints_s_rA = new L, e0.InitVelocityConstraints_s_rB = new L, e0.InitVelocityConstraints_s_rC = new L, e0.InitVelocityConstraints_s_rD = new L, e0.SolvePositionConstraints_s_u = new L, e0.SolvePositionConstraints_s_rA = new L, e0.SolvePositionConstraints_s_rB = new L, e0.SolvePositionConstraints_s_rC = new L, e0.SolvePositionConstraints_s_rD = new L;
                    class e2 extends eH {
                        GetAnchorA(t) {
                            let e = this.m_bodyA.GetPosition();
                            return t.x = e.x, t.y = e.y, t
                        }
                        GetAnchorB(t) {
                            let e = this.m_bodyB.GetPosition();
                            return t.x = e.x, t.y = e.y, t
                        }
                        GetReactionForce(t, e) {
                            return L.MulSV(t, this.m_linearImpulse, e)
                        }
                        GetReactionTorque(t) {
                            return t * this.m_angularImpulse
                        }
                        SetLinearOffset(t) {
                            L.IsEqualToV(t, this.m_linearOffset) || (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_linearOffset.Copy(t))
                        }
                        GetLinearOffset() {
                            return this.m_linearOffset
                        }
                        SetAngularOffset(t) {
                            t !== this.m_angularOffset && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_angularOffset = t)
                        }
                        GetAngularOffset() {
                            return this.m_angularOffset
                        }
                        SetMaxForce(t) {
                            this.m_maxForce = t
                        }
                        GetMaxForce() {
                            return this.m_maxForce
                        }
                        SetMaxTorque(t) {
                            this.m_maxTorque = t
                        }
                        GetMaxTorque() {
                            return this.m_maxTorque
                        }
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.velocities[this.m_indexA].v,
                                r = t.velocities[this.m_indexA].w,
                                o = t.positions[this.m_indexB].c,
                                n = t.positions[this.m_indexB].a,
                                a = t.velocities[this.m_indexB].v,
                                l = t.velocities[this.m_indexB].w,
                                m = this.m_qA.SetAngle(i),
                                h = this.m_qB.SetAngle(n),
                                _ = E.MulRV(m, L.SubVV(this.m_linearOffset, this.m_localCenterA, L.s_t0), this.m_rA),
                                u = E.MulRV(h, L.NegV(this.m_localCenterB, L.s_t0), this.m_rB),
                                c = this.m_invMassA,
                                d = this.m_invMassB,
                                p = this.m_invIA,
                                f = this.m_invIB,
                                y = this.m_K;
                            if (y.ex.x = c + d + p * _.y * _.y + f * u.y * u.y, y.ex.y = -p * _.x * _.y - f * u.x * u.y, y.ey.x = y.ex.y, y.ey.y = c + d + p * _.x * _.x + f * u.x * u.x, y.GetInverse(this.m_linearMass), this.m_angularMass = p + f, this.m_angularMass > 0 && (this.m_angularMass = 1 / this.m_angularMass), L.SubVV(L.AddVV(o, u, L.s_t0), L.AddVV(e, _, L.s_t1), this.m_linearError), this.m_angularError = n - i - this.m_angularOffset, t.step.warmStarting) {
                                this.m_linearImpulse.SelfMul(t.step.dtRatio), this.m_angularImpulse *= t.step.dtRatio;
                                let e = this.m_linearImpulse;
                                s.SelfMulSub(c, e), r -= p * (L.CrossVV(_, e) + this.m_angularImpulse), a.SelfMulAdd(d, e), l += f * (L.CrossVV(u, e) + this.m_angularImpulse)
                            } else this.m_linearImpulse.SetZero(), this.m_angularImpulse = 0;
                            t.velocities[this.m_indexA].w = r, t.velocities[this.m_indexB].w = l
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = this.m_invMassA,
                                n = this.m_invMassB,
                                a = this.m_invIA,
                                l = this.m_invIB,
                                m = t.step.dt,
                                h = t.step.inv_dt; {
                                let t = r - i + h * this.m_correctionFactor * this.m_angularError,
                                    e = -this.m_angularMass * t,
                                    s = this.m_angularImpulse,
                                    o = m * this.m_maxTorque;
                                this.m_angularImpulse = M(this.m_angularImpulse + e, -o, o), i -= a * (e = this.m_angularImpulse - s), r += l * e
                            } {
                                let t = this.m_rA,
                                    _ = this.m_rB,
                                    u = L.AddVV(L.SubVV(L.AddVV(s, L.CrossSV(r, _, L.s_t0), L.s_t0), L.AddVV(e, L.CrossSV(i, t, L.s_t1), L.s_t1), L.s_t2), L.MulSV(h * this.m_correctionFactor, this.m_linearError, L.s_t3), e2.SolveVelocityConstraints_s_Cdot_v2),
                                    c = q.MulMV(this.m_linearMass, u, e2.SolveVelocityConstraints_s_impulse_v2).SelfNeg(),
                                    d = e2.SolveVelocityConstraints_s_oldImpulse_v2.Copy(this.m_linearImpulse);
                                this.m_linearImpulse.SelfAdd(c);
                                let p = m * this.m_maxForce;
                                this.m_linearImpulse.LengthSquared() > p * p && (this.m_linearImpulse.Normalize(), this.m_linearImpulse.SelfMul(p)), L.SubVV(this.m_linearImpulse, d, c), e.SelfMulSub(o, c), i -= a * L.CrossVV(t, c), s.SelfMulAdd(n, c), r += l * L.CrossVV(_, c)
                            }
                            t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            return !0
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2MotorJointDef = new b2MotorJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.linearOffset.Set(%.15f, %.15f);\n", this.m_linearOffset.x, this.m_linearOffset.y), t("  jd.angularOffset = %.15f;\n", this.m_angularOffset), t("  jd.maxForce = %.15f;\n", this.m_maxForce), t("  jd.maxTorque = %.15f;\n", this.m_maxTorque), t("  jd.correctionFactor = %.15f;\n", this.m_correctionFactor), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(t) {
                            super(t), this.m_linearOffset = new L, this.m_angularOffset = 0, this.m_linearImpulse = new L, this.m_angularImpulse = 0, this.m_maxForce = 0, this.m_maxTorque = 0, this.m_correctionFactor = .3, this.m_indexA = 0, this.m_indexB = 0, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_linearError = new L, this.m_angularError = 0, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_linearMass = new q, this.m_angularMass = 0, this.m_qA = new E, this.m_qB = new E, this.m_K = new q, this.m_linearOffset.Copy(d(t.linearOffset, L.ZERO)), this.m_linearImpulse.SetZero(), this.m_maxForce = d(t.maxForce, 0), this.m_maxTorque = d(t.maxTorque, 0), this.m_correctionFactor = d(t.correctionFactor, .3)
                        }
                    }
                    e2.SolveVelocityConstraints_s_Cdot_v2 = new L, e2.SolveVelocityConstraints_s_impulse_v2 = new L, e2.SolveVelocityConstraints_s_oldImpulse_v2 = new L;
                    class e1 extends eH {
                        SetTarget(t) {
                            this.m_bodyB.IsAwake() || this.m_bodyB.SetAwake(!0), this.m_targetA.Copy(t)
                        }
                        GetTarget() {
                            return this.m_targetA
                        }
                        SetMaxForce(t) {
                            this.m_maxForce = t
                        }
                        GetMaxForce() {
                            return this.m_maxForce
                        }
                        SetFrequency(t) {
                            this.m_frequencyHz = t
                        }
                        GetFrequency() {
                            return this.m_frequencyHz
                        }
                        SetDampingRatio(t) {
                            this.m_dampingRatio = t
                        }
                        GetDampingRatio() {
                            return this.m_dampingRatio
                        }
                        InitVelocityConstraints(t) {
                            this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexB].c,
                                i = t.positions[this.m_indexB].a,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = this.m_qB.SetAngle(i),
                                n = this.m_bodyB.GetMass(),
                                a = 6.28318530718 * this.m_frequencyHz,
                                l = 2 * n * this.m_dampingRatio * a,
                                m = a * a * n,
                                h = t.step.dt;
                            this.m_gamma = h * (l + h * m), 0 !== this.m_gamma && (this.m_gamma = 1 / this.m_gamma), this.m_beta = h * m * this.m_gamma, L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(o, this.m_lalcB, this.m_rB);
                            let _ = this.m_K;
                            _.ex.x = this.m_invMassB + this.m_invIB * this.m_rB.y * this.m_rB.y + this.m_gamma, _.ex.y = -this.m_invIB * this.m_rB.x * this.m_rB.y, _.ey.x = _.ex.y, _.ey.y = this.m_invMassB + this.m_invIB * this.m_rB.x * this.m_rB.x + this.m_gamma, _.GetInverse(this.m_mass), this.m_C.x = e.x + this.m_rB.x - this.m_targetA.x, this.m_C.y = e.y + this.m_rB.y - this.m_targetA.y, this.m_C.SelfMul(this.m_beta), r *= .98, t.step.warmStarting ? (this.m_impulse.SelfMul(t.step.dtRatio), s.x += this.m_invMassB * this.m_impulse.x, s.y += this.m_invMassB * this.m_impulse.y, r += this.m_invIB * L.CrossVV(this.m_rB, this.m_impulse)) : this.m_impulse.SetZero(), t.velocities[this.m_indexB].w = r
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexB].v,
                                i = t.velocities[this.m_indexB].w,
                                s = L.AddVCrossSV(e, i, this.m_rB, e1.SolveVelocityConstraints_s_Cdot),
                                r = q.MulMV(this.m_mass, L.AddVV(s, L.AddVV(this.m_C, L.MulSV(this.m_gamma, this.m_impulse, L.s_t0), L.s_t0), L.s_t0).SelfNeg(), e1.SolveVelocityConstraints_s_impulse),
                                o = e1.SolveVelocityConstraints_s_oldImpulse.Copy(this.m_impulse);
                            this.m_impulse.SelfAdd(r);
                            let n = t.step.dt * this.m_maxForce;
                            this.m_impulse.LengthSquared() > n * n && this.m_impulse.SelfMul(n / this.m_impulse.Length()), L.SubVV(this.m_impulse, o, r), e.SelfMulAdd(this.m_invMassB, r), i += this.m_invIB * L.CrossVV(this.m_rB, r), t.velocities[this.m_indexB].w = i
                        }
                        SolvePositionConstraints(t) {
                            return !0
                        }
                        GetAnchorA(t) {
                            return t.x = this.m_targetA.x, t.y = this.m_targetA.y, t
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return L.MulSV(t, this.m_impulse, e)
                        }
                        GetReactionTorque(t) {
                            return 0
                        }
                        Dump(t) {
                            t("Mouse joint dumping is not supported.\n")
                        }
                        ShiftOrigin(t) {
                            this.m_targetA.SelfSub(t)
                        }
                        constructor(t) {
                            super(t), this.m_localAnchorB = new L, this.m_targetA = new L, this.m_frequencyHz = 0, this.m_dampingRatio = 0, this.m_beta = 0, this.m_impulse = new L, this.m_maxForce = 0, this.m_gamma = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_rB = new L, this.m_localCenterB = new L, this.m_invMassB = 0, this.m_invIB = 0, this.m_mass = new q, this.m_C = new L, this.m_qB = new E, this.m_lalcB = new L, this.m_K = new q, this.m_targetA.Copy(d(t.target, L.ZERO)), J.MulTXV(this.m_bodyB.GetTransform(), this.m_targetA, this.m_localAnchorB), this.m_maxForce = d(t.maxForce, 0), this.m_impulse.SetZero(), this.m_frequencyHz = d(t.frequencyHz, 0), this.m_dampingRatio = d(t.dampingRatio, 0), this.m_beta = 0, this.m_gamma = 0
                        }
                    }
                    e1.SolveVelocityConstraints_s_Cdot = new L, e1.SolveVelocityConstraints_s_impulse = new L, e1.SolveVelocityConstraints_s_oldImpulse = new L;
                    class e5 extends eH {
                        InitVelocityConstraints(e) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let i = e.positions[this.m_indexA].c,
                                s = e.positions[this.m_indexA].a,
                                r = e.velocities[this.m_indexA].v,
                                o = e.velocities[this.m_indexA].w,
                                n = e.positions[this.m_indexB].c,
                                a = e.positions[this.m_indexB].a,
                                l = e.velocities[this.m_indexB].v,
                                m = e.velocities[this.m_indexB].w,
                                h = this.m_qA.SetAngle(s),
                                _ = this.m_qB.SetAngle(a);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let u = E.MulRV(h, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let c = E.MulRV(_, this.m_lalcB, this.m_rB),
                                d = L.AddVV(L.SubVV(n, i, L.s_t0), L.SubVV(c, u, L.s_t1), e5.InitVelocityConstraints_s_d),
                                p = this.m_invMassA,
                                f = this.m_invMassB,
                                y = this.m_invIA,
                                x = this.m_invIB;
                            if (E.MulRV(h, this.m_localXAxisA, this.m_axis), this.m_a1 = L.CrossVV(L.AddVV(d, u, L.s_t0), this.m_axis), this.m_a2 = L.CrossVV(c, this.m_axis), this.m_motorMass = p + f + y * this.m_a1 * this.m_a1 + x * this.m_a2 * this.m_a2, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass), E.MulRV(h, this.m_localYAxisA, this.m_perp), this.m_s1 = L.CrossVV(L.AddVV(d, u, L.s_t0), this.m_perp), this.m_s2 = L.CrossVV(c, this.m_perp), this.m_K.ex.x = p + f + y * this.m_s1 * this.m_s1 + x * this.m_s2 * this.m_s2, this.m_K.ex.y = y * this.m_s1 + x * this.m_s2, this.m_K.ex.z = y * this.m_s1 * this.m_a1 + x * this.m_s2 * this.m_a2, this.m_K.ey.x = this.m_K.ex.y, this.m_K.ey.y = y + x, 0 === this.m_K.ey.y && (this.m_K.ey.y = 1), this.m_K.ey.z = y * this.m_a1 + x * this.m_a2, this.m_K.ez.x = this.m_K.ex.z, this.m_K.ez.y = this.m_K.ey.z, this.m_K.ez.z = p + f + y * this.m_a1 * this.m_a1 + x * this.m_a2 * this.m_a2, this.m_enableLimit) {
                                let e = L.DotVV(this.m_axis, d);
                                .016 > v(this.m_upperTranslation - this.m_lowerTranslation) ? this.m_limitState = t.b2LimitState.e_equalLimits : e <= this.m_lowerTranslation ? this.m_limitState !== t.b2LimitState.e_atLowerLimit && (this.m_limitState = t.b2LimitState.e_atLowerLimit, this.m_impulse.z = 0) : e >= this.m_upperTranslation ? this.m_limitState !== t.b2LimitState.e_atUpperLimit && (this.m_limitState = t.b2LimitState.e_atUpperLimit, this.m_impulse.z = 0) : (this.m_limitState = t.b2LimitState.e_inactiveLimit, this.m_impulse.z = 0)
                            } else this.m_limitState = t.b2LimitState.e_inactiveLimit, this.m_impulse.z = 0;
                            if (this.m_enableMotor || (this.m_motorImpulse = 0), e.step.warmStarting) {
                                this.m_impulse.SelfMul(e.step.dtRatio), this.m_motorImpulse *= e.step.dtRatio;
                                let t = L.AddVV(L.MulSV(this.m_impulse.x, this.m_perp, L.s_t0), L.MulSV(this.m_motorImpulse + this.m_impulse.z, this.m_axis, L.s_t1), e5.InitVelocityConstraints_s_P),
                                    i = this.m_impulse.x * this.m_s1 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a1,
                                    s = this.m_impulse.x * this.m_s2 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a2;
                                r.SelfMulSub(p, t), o -= y * i, l.SelfMulAdd(f, t), m += x * s
                            } else this.m_impulse.SetZero(), this.m_motorImpulse = 0;
                            e.velocities[this.m_indexA].w = o, e.velocities[this.m_indexB].w = m
                        }
                        SolveVelocityConstraints(e) {
                            let i = e.velocities[this.m_indexA].v,
                                s = e.velocities[this.m_indexA].w,
                                r = e.velocities[this.m_indexB].v,
                                o = e.velocities[this.m_indexB].w,
                                n = this.m_invMassA,
                                a = this.m_invMassB,
                                l = this.m_invIA,
                                m = this.m_invIB;
                            if (this.m_enableMotor && this.m_limitState !== t.b2LimitState.e_equalLimits) {
                                let t = L.DotVV(this.m_axis, L.SubVV(r, i, L.s_t0)) + this.m_a2 * o - this.m_a1 * s,
                                    h = this.m_motorMass * (this.m_motorSpeed - t),
                                    _ = this.m_motorImpulse,
                                    u = e.step.dt * this.m_maxMotorForce;
                                this.m_motorImpulse = M(this.m_motorImpulse + h, -u, u), h = this.m_motorImpulse - _;
                                let c = L.MulSV(h, this.m_axis, e5.SolveVelocityConstraints_s_P),
                                    d = h * this.m_a1,
                                    p = h * this.m_a2;
                                i.SelfMulSub(n, c), s -= l * d, r.SelfMulAdd(a, c), o += m * p
                            }
                            let h = L.DotVV(this.m_perp, L.SubVV(r, i, L.s_t0)) + this.m_s2 * o - this.m_s1 * s,
                                _ = o - s;
                            if (this.m_enableLimit && this.m_limitState !== t.b2LimitState.e_inactiveLimit) {
                                let e = L.DotVV(this.m_axis, L.SubVV(r, i, L.s_t0)) + this.m_a2 * o - this.m_a1 * s,
                                    u = e5.SolveVelocityConstraints_s_f1.Copy(this.m_impulse),
                                    c = this.m_K.Solve33(-h, -_, -e, e5.SolveVelocityConstraints_s_df3);
                                this.m_impulse.SelfAdd(c), this.m_limitState === t.b2LimitState.e_atLowerLimit ? this.m_impulse.z = w(this.m_impulse.z, 0) : this.m_limitState === t.b2LimitState.e_atUpperLimit && (this.m_impulse.z = V(this.m_impulse.z, 0));
                                let d = -h - (this.m_impulse.z - u.z) * this.m_K.ez.x,
                                    p = -_ - (this.m_impulse.z - u.z) * this.m_K.ez.y,
                                    f = this.m_K.Solve22(d, p, e5.SolveVelocityConstraints_s_f2r);
                                f.x += u.x, f.y += u.y, this.m_impulse.x = f.x, this.m_impulse.y = f.y, c.x = this.m_impulse.x - u.x, c.y = this.m_impulse.y - u.y, c.z = this.m_impulse.z - u.z;
                                let y = L.AddVV(L.MulSV(c.x, this.m_perp, L.s_t0), L.MulSV(c.z, this.m_axis, L.s_t1), e5.SolveVelocityConstraints_s_P),
                                    x = c.x * this.m_s1 + c.y + c.z * this.m_a1,
                                    B = c.x * this.m_s2 + c.y + c.z * this.m_a2;
                                i.SelfMulSub(n, y), s -= l * x, r.SelfMulAdd(a, y), o += m * B
                            } else {
                                let t = this.m_K.Solve22(-h, -_, e5.SolveVelocityConstraints_s_df2);
                                this.m_impulse.x += t.x, this.m_impulse.y += t.y;
                                let e = L.MulSV(t.x, this.m_perp, e5.SolveVelocityConstraints_s_P),
                                    u = t.x * this.m_s1 + t.y,
                                    c = t.x * this.m_s2 + t.y;
                                i.SelfMulSub(n, e), s -= l * u, r.SelfMulAdd(a, e), o += m * c
                            }
                            e.velocities[this.m_indexA].w = s, e.velocities[this.m_indexB].w = o
                        }
                        SolvePositionConstraints(t) {
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.positions[this.m_indexB].c,
                                r = t.positions[this.m_indexB].a,
                                o = this.m_qA.SetAngle(i),
                                n = this.m_qB.SetAngle(r),
                                a = this.m_invMassA,
                                l = this.m_invMassB,
                                m = this.m_invIA,
                                h = this.m_invIB,
                                _ = E.MulRV(o, this.m_lalcA, this.m_rA),
                                u = E.MulRV(n, this.m_lalcB, this.m_rB),
                                c = L.SubVV(L.AddVV(s, u, L.s_t0), L.AddVV(e, _, L.s_t1), e5.SolvePositionConstraints_s_d),
                                d = E.MulRV(o, this.m_localXAxisA, this.m_axis),
                                p = L.CrossVV(L.AddVV(c, _, L.s_t0), d),
                                y = L.CrossVV(u, d),
                                x = E.MulRV(o, this.m_localYAxisA, this.m_perp),
                                B = L.CrossVV(L.AddVV(c, _, L.s_t0), x),
                                S = L.CrossVV(u, x),
                                b = e5.SolvePositionConstraints_s_impulse,
                                A = L.DotVV(x, c),
                                C = r - i - this.m_referenceAngle,
                                g = v(A),
                                V = v(C),
                                P = !1,
                                I = 0;
                            if (this.m_enableLimit) {
                                let t = L.DotVV(d, c);
                                .016 > v(this.m_upperTranslation - this.m_lowerTranslation) ? (I = M(t, -.2, .2), g = w(g, v(t)), P = !0) : t <= this.m_lowerTranslation ? (I = M(t - this.m_lowerTranslation + .008, -.2, 0), g = w(g, this.m_lowerTranslation - t), P = !0) : t >= this.m_upperTranslation && (I = M(t - this.m_upperTranslation - .008, 0, .2), g = w(g, t - this.m_upperTranslation), P = !0)
                            }
                            if (P) {
                                let t = m * B + h * S,
                                    e = m * B * p + h * S * y,
                                    i = m + h;
                                0 === i && (i = 1);
                                let s = m * p + h * y,
                                    r = this.m_K3;
                                r.ex.SetXYZ(a + l + m * B * B + h * S * S, t, e), r.ey.SetXYZ(t, i, s), r.ez.SetXYZ(e, s, a + l + m * p * p + h * y * y), b = r.Solve33(-A, -C, -I, b)
                            } else {
                                let t = m * B + h * S,
                                    e = m + h;
                                0 === e && (e = 1);
                                let i = this.m_K2;
                                i.ex.Set(a + l + m * B * B + h * S * S, t), i.ey.Set(t, e);
                                let s = i.Solve(-A, -C, e5.SolvePositionConstraints_s_impulse1);
                                b.x = s.x, b.y = s.y, b.z = 0
                            }
                            let G = L.AddVV(L.MulSV(b.x, x, L.s_t0), L.MulSV(b.z, d, L.s_t1), e5.SolvePositionConstraints_s_P),
                                D = b.x * B + b.y + b.z * p,
                                F = b.x * S + b.y + b.z * y;
                            return e.SelfMulSub(a, G), i -= m * D, s.SelfMulAdd(l, G), r += h * F, t.positions[this.m_indexA].a = i, t.positions[this.m_indexB].a = r, g <= .008 && V <= f
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x), e.y = t * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y), e
                        }
                        GetReactionTorque(t) {
                            return t * this.m_impulse.y
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        GetLocalAxisA() {
                            return this.m_localXAxisA
                        }
                        GetReferenceAngle() {
                            return this.m_referenceAngle
                        }
                        GetJointTranslation() {
                            let t = this.m_bodyA.GetWorldPoint(this.m_localAnchorA, e5.GetJointTranslation_s_pA),
                                e = this.m_bodyB.GetWorldPoint(this.m_localAnchorB, e5.GetJointTranslation_s_pB),
                                i = L.SubVV(e, t, e5.GetJointTranslation_s_d),
                                s = this.m_bodyA.GetWorldVector(this.m_localXAxisA, e5.GetJointTranslation_s_axis);
                            return L.DotVV(i, s)
                        }
                        GetJointSpeed() {
                            let t = this.m_bodyA,
                                e = this.m_bodyB;
                            L.SubVV(this.m_localAnchorA, t.m_sweep.localCenter, this.m_lalcA);
                            let i = E.MulRV(t.m_xf.q, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, e.m_sweep.localCenter, this.m_lalcB);
                            let s = E.MulRV(e.m_xf.q, this.m_lalcB, this.m_rB),
                                r = L.AddVV(t.m_sweep.c, i, L.s_t0),
                                o = L.AddVV(e.m_sweep.c, s, L.s_t1),
                                n = L.SubVV(o, r, L.s_t2),
                                a = t.GetWorldVector(this.m_localXAxisA, this.m_axis),
                                l = t.m_linearVelocity,
                                m = e.m_linearVelocity,
                                h = t.m_angularVelocity,
                                _ = e.m_angularVelocity;
                            return L.DotVV(n, L.CrossSV(h, a, L.s_t0)) + L.DotVV(a, L.SubVV(L.AddVCrossSV(m, _, s, L.s_t0), L.AddVCrossSV(l, h, i, L.s_t1), L.s_t0))
                        }
                        IsLimitEnabled() {
                            return this.m_enableLimit
                        }
                        EnableLimit(t) {
                            t !== this.m_enableLimit && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_enableLimit = t, this.m_impulse.z = 0)
                        }
                        GetLowerLimit() {
                            return this.m_lowerTranslation
                        }
                        GetUpperLimit() {
                            return this.m_upperTranslation
                        }
                        SetLimits(t, e) {
                            t === this.m_lowerTranslation && e === this.m_upperTranslation || (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_lowerTranslation = t, this.m_upperTranslation = e, this.m_impulse.z = 0)
                        }
                        IsMotorEnabled() {
                            return this.m_enableMotor
                        }
                        EnableMotor(t) {
                            t !== this.m_enableMotor && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_enableMotor = t)
                        }
                        SetMotorSpeed(t) {
                            t !== this.m_motorSpeed && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_motorSpeed = t)
                        }
                        GetMotorSpeed() {
                            return this.m_motorSpeed
                        }
                        SetMaxMotorForce(t) {
                            t !== this.m_maxMotorForce && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_maxMotorForce = t)
                        }
                        GetMaxMotorForce() {
                            return this.m_maxMotorForce
                        }
                        GetMotorForce(t) {
                            return t * this.m_motorImpulse
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2PrismaticJointDef = new b2PrismaticJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.localAxisA.Set(%.15f, %.15f);\n", this.m_localXAxisA.x, this.m_localXAxisA.y), t("  jd.referenceAngle = %.15f;\n", this.m_referenceAngle), t("  jd.enableLimit = %s;\n", this.m_enableLimit ? "true" : "false"), t("  jd.lowerTranslation = %.15f;\n", this.m_lowerTranslation), t("  jd.upperTranslation = %.15f;\n", this.m_upperTranslation), t("  jd.enableMotor = %s;\n", this.m_enableMotor ? "true" : "false"), t("  jd.motorSpeed = %.15f;\n", this.m_motorSpeed), t("  jd.maxMotorForce = %.15f;\n", this.m_maxMotorForce), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(e) {
                            super(e), this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_localXAxisA = new L, this.m_localYAxisA = new L, this.m_referenceAngle = 0, this.m_impulse = new k(0, 0, 0), this.m_motorImpulse = 0, this.m_lowerTranslation = 0, this.m_upperTranslation = 0, this.m_maxMotorForce = 0, this.m_motorSpeed = 0, this.m_enableLimit = !1, this.m_enableMotor = !1, this.m_limitState = t.b2LimitState.e_inactiveLimit, this.m_indexA = 0, this.m_indexB = 0, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_axis = new L(0, 0), this.m_perp = new L(0, 0), this.m_s1 = 0, this.m_s2 = 0, this.m_a1 = 0, this.m_a2 = 0, this.m_K = new z, this.m_K3 = new z, this.m_K2 = new q, this.m_motorMass = 0, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_rA = new L, this.m_rB = new L, this.m_localAnchorA.Copy(d(e.localAnchorA, L.ZERO)), this.m_localAnchorB.Copy(d(e.localAnchorB, L.ZERO)), this.m_localXAxisA.Copy(d(e.localAxisA, new L(1, 0))).SelfNormalize(), L.CrossOneV(this.m_localXAxisA, this.m_localYAxisA), this.m_referenceAngle = d(e.referenceAngle, 0), this.m_lowerTranslation = d(e.lowerTranslation, 0), this.m_upperTranslation = d(e.upperTranslation, 0), this.m_maxMotorForce = d(e.maxMotorForce, 0), this.m_motorSpeed = d(e.motorSpeed, 0), this.m_enableLimit = d(e.enableLimit, !1), this.m_enableMotor = d(e.enableMotor, !1)
                        }
                    }
                    e5.InitVelocityConstraints_s_d = new L, e5.InitVelocityConstraints_s_P = new L, e5.SolveVelocityConstraints_s_P = new L, e5.SolveVelocityConstraints_s_f2r = new L, e5.SolveVelocityConstraints_s_f1 = new k, e5.SolveVelocityConstraints_s_df3 = new k, e5.SolveVelocityConstraints_s_df2 = new L, e5.SolvePositionConstraints_s_d = new L, e5.SolvePositionConstraints_s_impulse = new k, e5.SolvePositionConstraints_s_impulse1 = new L, e5.SolvePositionConstraints_s_P = new L, e5.GetJointTranslation_s_pA = new L, e5.GetJointTranslation_s_pB = new L, e5.GetJointTranslation_s_d = new L, e5.GetJointTranslation_s_axis = new L;
                    class e3 extends eH {
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.velocities[this.m_indexA].v,
                                r = t.velocities[this.m_indexA].w,
                                o = t.positions[this.m_indexB].c,
                                n = t.positions[this.m_indexB].a,
                                a = t.velocities[this.m_indexB].v,
                                l = t.velocities[this.m_indexB].w,
                                m = this.m_qA.SetAngle(i),
                                h = this.m_qB.SetAngle(n);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA), E.MulRV(m, this.m_lalcA, this.m_rA), L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(h, this.m_lalcB, this.m_rB), this.m_uA.Copy(e).SelfAdd(this.m_rA).SelfSub(this.m_groundAnchorA), this.m_uB.Copy(o).SelfAdd(this.m_rB).SelfSub(this.m_groundAnchorB);
                            let _ = this.m_uA.Length(),
                                u = this.m_uB.Length();
                            _ > .08 ? this.m_uA.SelfMul(1 / _) : this.m_uA.SetZero(), u > .08 ? this.m_uB.SelfMul(1 / u) : this.m_uB.SetZero();
                            let c = L.CrossVV(this.m_rA, this.m_uA),
                                d = L.CrossVV(this.m_rB, this.m_uB),
                                p = this.m_invMassA + this.m_invIA * c * c,
                                f = this.m_invMassB + this.m_invIB * d * d;
                            if (this.m_mass = p + this.m_ratio * this.m_ratio * f, this.m_mass > 0 && (this.m_mass = 1 / this.m_mass), t.step.warmStarting) {
                                this.m_impulse *= t.step.dtRatio;
                                let e = L.MulSV(-this.m_impulse, this.m_uA, e3.InitVelocityConstraints_s_PA),
                                    i = L.MulSV(-this.m_ratio * this.m_impulse, this.m_uB, e3.InitVelocityConstraints_s_PB);
                                s.SelfMulAdd(this.m_invMassA, e), r += this.m_invIA * L.CrossVV(this.m_rA, e), a.SelfMulAdd(this.m_invMassB, i), l += this.m_invIB * L.CrossVV(this.m_rB, i)
                            } else this.m_impulse = 0;
                            t.velocities[this.m_indexA].w = r, t.velocities[this.m_indexB].w = l
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = L.AddVCrossSV(e, i, this.m_rA, e3.SolveVelocityConstraints_s_vpA),
                                n = L.AddVCrossSV(s, r, this.m_rB, e3.SolveVelocityConstraints_s_vpB),
                                a = -L.DotVV(this.m_uA, o) - this.m_ratio * L.DotVV(this.m_uB, n),
                                l = -this.m_mass * a;
                            this.m_impulse += l;
                            let m = L.MulSV(-l, this.m_uA, e3.SolveVelocityConstraints_s_PA),
                                h = L.MulSV(-this.m_ratio * l, this.m_uB, e3.SolveVelocityConstraints_s_PB);
                            e.SelfMulAdd(this.m_invMassA, m), i += this.m_invIA * L.CrossVV(this.m_rA, m), s.SelfMulAdd(this.m_invMassB, h), r += this.m_invIB * L.CrossVV(this.m_rB, h), t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.positions[this.m_indexB].c,
                                r = t.positions[this.m_indexB].a,
                                o = this.m_qA.SetAngle(i),
                                n = this.m_qB.SetAngle(r);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let a = E.MulRV(o, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let l = E.MulRV(n, this.m_lalcB, this.m_rB),
                                m = this.m_uA.Copy(e).SelfAdd(a).SelfSub(this.m_groundAnchorA),
                                h = this.m_uB.Copy(s).SelfAdd(l).SelfSub(this.m_groundAnchorB),
                                _ = m.Length(),
                                u = h.Length();
                            _ > .08 ? m.SelfMul(1 / _) : m.SetZero(), u > .08 ? h.SelfMul(1 / u) : h.SetZero();
                            let c = L.CrossVV(a, m),
                                d = L.CrossVV(l, h),
                                p = this.m_invMassA + this.m_invIA * c * c,
                                f = this.m_invMassB + this.m_invIB * d * d,
                                y = p + this.m_ratio * this.m_ratio * f;
                            y > 0 && (y = 1 / y);
                            let x = this.m_constant - _ - this.m_ratio * u,
                                B = v(x),
                                S = -y * x,
                                b = L.MulSV(-S, m, e3.SolvePositionConstraints_s_PA),
                                A = L.MulSV(-this.m_ratio * S, h, e3.SolvePositionConstraints_s_PB);
                            return e.SelfMulAdd(this.m_invMassA, b), i += this.m_invIA * L.CrossVV(a, b), s.SelfMulAdd(this.m_invMassB, A), r += this.m_invIB * L.CrossVV(l, A), t.positions[this.m_indexA].a = i, t.positions[this.m_indexB].a = r, B < .008
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * this.m_impulse * this.m_uB.x, e.y = t * this.m_impulse * this.m_uB.y, e
                        }
                        GetReactionTorque(t) {
                            return 0
                        }
                        GetGroundAnchorA() {
                            return this.m_groundAnchorA
                        }
                        GetGroundAnchorB() {
                            return this.m_groundAnchorB
                        }
                        GetLengthA() {
                            return this.m_lengthA
                        }
                        GetLengthB() {
                            return this.m_lengthB
                        }
                        GetRatio() {
                            return this.m_ratio
                        }
                        GetCurrentLengthA() {
                            let t = this.m_bodyA.GetWorldPoint(this.m_localAnchorA, e3.GetCurrentLengthA_s_p),
                                e = this.m_groundAnchorA;
                            return L.DistanceVV(t, e)
                        }
                        GetCurrentLengthB() {
                            let t = this.m_bodyB.GetWorldPoint(this.m_localAnchorB, e3.GetCurrentLengthB_s_p),
                                e = this.m_groundAnchorB;
                            return L.DistanceVV(t, e)
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2PulleyJointDef = new b2PulleyJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.groundAnchorA.Set(%.15f, %.15f);\n", this.m_groundAnchorA.x, this.m_groundAnchorA.y), t("  jd.groundAnchorB.Set(%.15f, %.15f);\n", this.m_groundAnchorB.x, this.m_groundAnchorB.y), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.lengthA = %.15f;\n", this.m_lengthA), t("  jd.lengthB = %.15f;\n", this.m_lengthB), t("  jd.ratio = %.15f;\n", this.m_ratio), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        ShiftOrigin(t) {
                            this.m_groundAnchorA.SelfSub(t), this.m_groundAnchorB.SelfSub(t)
                        }
                        constructor(t) {
                            super(t), this.m_groundAnchorA = new L, this.m_groundAnchorB = new L, this.m_lengthA = 0, this.m_lengthB = 0, this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_constant = 0, this.m_ratio = 0, this.m_impulse = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_uA = new L, this.m_uB = new L, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_mass = 0, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_groundAnchorA.Copy(d(t.groundAnchorA, new L(-1, 1))), this.m_groundAnchorB.Copy(d(t.groundAnchorB, new L(1, 0))), this.m_localAnchorA.Copy(d(t.localAnchorA, new L(-1, 0))), this.m_localAnchorB.Copy(d(t.localAnchorB, new L(1, 0))), this.m_lengthA = d(t.lengthA, 0), this.m_lengthB = d(t.lengthB, 0), this.m_ratio = d(t.ratio, 1), this.m_constant = d(t.lengthA, 0) + this.m_ratio * d(t.lengthB, 0), this.m_impulse = 0
                        }
                    }
                    e3.InitVelocityConstraints_s_PA = new L, e3.InitVelocityConstraints_s_PB = new L, e3.SolveVelocityConstraints_s_vpA = new L, e3.SolveVelocityConstraints_s_vpB = new L, e3.SolveVelocityConstraints_s_PA = new L, e3.SolveVelocityConstraints_s_PB = new L, e3.SolvePositionConstraints_s_PA = new L, e3.SolvePositionConstraints_s_PB = new L, e3.GetCurrentLengthA_s_p = new L, e3.GetCurrentLengthB_s_p = new L;
                    class e8 extends eH {
                        InitVelocityConstraints(e) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let i = e.positions[this.m_indexA].a,
                                s = e.velocities[this.m_indexA].v,
                                r = e.velocities[this.m_indexA].w,
                                o = e.positions[this.m_indexB].a,
                                n = e.velocities[this.m_indexB].v,
                                a = e.velocities[this.m_indexB].w,
                                l = this.m_qA.SetAngle(i),
                                m = this.m_qB.SetAngle(o);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA), E.MulRV(l, this.m_lalcA, this.m_rA), L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(m, this.m_lalcB, this.m_rB);
                            let h = this.m_invMassA,
                                _ = this.m_invMassB,
                                u = this.m_invIA,
                                c = this.m_invIB,
                                d = u + c === 0;
                            if (this.m_mass.ex.x = h + _ + this.m_rA.y * this.m_rA.y * u + this.m_rB.y * this.m_rB.y * c, this.m_mass.ey.x = -this.m_rA.y * this.m_rA.x * u - this.m_rB.y * this.m_rB.x * c, this.m_mass.ez.x = -this.m_rA.y * u - this.m_rB.y * c, this.m_mass.ex.y = this.m_mass.ey.x, this.m_mass.ey.y = h + _ + this.m_rA.x * this.m_rA.x * u + this.m_rB.x * this.m_rB.x * c, this.m_mass.ez.y = this.m_rA.x * u + this.m_rB.x * c, this.m_mass.ex.z = this.m_mass.ez.x, this.m_mass.ey.z = this.m_mass.ez.y, this.m_mass.ez.z = u + c, this.m_motorMass = u + c, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass), this.m_enableMotor && !d || (this.m_motorImpulse = 0), this.m_enableLimit && !d) {
                                let e = o - i - this.m_referenceAngle;
                                v(this.m_upperAngle - this.m_lowerAngle) < 2 * f ? this.m_limitState = t.b2LimitState.e_equalLimits : e <= this.m_lowerAngle ? (this.m_limitState !== t.b2LimitState.e_atLowerLimit && (this.m_impulse.z = 0), this.m_limitState = t.b2LimitState.e_atLowerLimit) : e >= this.m_upperAngle ? (this.m_limitState !== t.b2LimitState.e_atUpperLimit && (this.m_impulse.z = 0), this.m_limitState = t.b2LimitState.e_atUpperLimit) : (this.m_limitState = t.b2LimitState.e_inactiveLimit, this.m_impulse.z = 0)
                            } else this.m_limitState = t.b2LimitState.e_inactiveLimit;
                            if (e.step.warmStarting) {
                                this.m_impulse.SelfMul(e.step.dtRatio), this.m_motorImpulse *= e.step.dtRatio;
                                let t = e8.InitVelocityConstraints_s_P.Set(this.m_impulse.x, this.m_impulse.y);
                                s.SelfMulSub(h, t), r -= u * (L.CrossVV(this.m_rA, t) + this.m_motorImpulse + this.m_impulse.z), n.SelfMulAdd(_, t), a += c * (L.CrossVV(this.m_rB, t) + this.m_motorImpulse + this.m_impulse.z)
                            } else this.m_impulse.SetZero(), this.m_motorImpulse = 0;
                            e.velocities[this.m_indexA].w = r, e.velocities[this.m_indexB].w = a
                        }
                        SolveVelocityConstraints(e) {
                            let i = e.velocities[this.m_indexA].v,
                                s = e.velocities[this.m_indexA].w,
                                r = e.velocities[this.m_indexB].v,
                                o = e.velocities[this.m_indexB].w,
                                n = this.m_invMassA,
                                a = this.m_invMassB,
                                l = this.m_invIA,
                                m = this.m_invIB,
                                h = l + m === 0;
                            if (this.m_enableMotor && this.m_limitState !== t.b2LimitState.e_equalLimits && !h) {
                                let t = o - s - this.m_motorSpeed,
                                    i = -this.m_motorMass * t,
                                    r = this.m_motorImpulse,
                                    n = e.step.dt * this.m_maxMotorTorque;
                                this.m_motorImpulse = M(this.m_motorImpulse + i, -n, n), s -= l * (i = this.m_motorImpulse - r), o += m * i
                            }
                            if (this.m_enableLimit && this.m_limitState !== t.b2LimitState.e_inactiveLimit && !h) {
                                let e = L.SubVV(L.AddVCrossSV(r, o, this.m_rB, L.s_t0), L.AddVCrossSV(i, s, this.m_rA, L.s_t1), e8.SolveVelocityConstraints_s_Cdot1),
                                    h = o - s,
                                    _ = this.m_mass.Solve33(e.x, e.y, h, e8.SolveVelocityConstraints_s_impulse_v3).SelfNeg();
                                if (this.m_limitState === t.b2LimitState.e_equalLimits) this.m_impulse.SelfAdd(_);
                                else if (this.m_limitState === t.b2LimitState.e_atLowerLimit) {
                                    if (this.m_impulse.z + _.z < 0) {
                                        let t = -e.x + this.m_impulse.z * this.m_mass.ez.x,
                                            i = -e.y + this.m_impulse.z * this.m_mass.ez.y,
                                            s = this.m_mass.Solve22(t, i, e8.SolveVelocityConstraints_s_reduced_v2);
                                        _.x = s.x, _.y = s.y, _.z = -this.m_impulse.z, this.m_impulse.x += s.x, this.m_impulse.y += s.y, this.m_impulse.z = 0
                                    } else this.m_impulse.SelfAdd(_)
                                } else if (this.m_limitState === t.b2LimitState.e_atUpperLimit) {
                                    if (this.m_impulse.z + _.z > 0) {
                                        let t = -e.x + this.m_impulse.z * this.m_mass.ez.x,
                                            i = -e.y + this.m_impulse.z * this.m_mass.ez.y,
                                            s = this.m_mass.Solve22(t, i, e8.SolveVelocityConstraints_s_reduced_v2);
                                        _.x = s.x, _.y = s.y, _.z = -this.m_impulse.z, this.m_impulse.x += s.x, this.m_impulse.y += s.y, this.m_impulse.z = 0
                                    } else this.m_impulse.SelfAdd(_)
                                }
                                let u = e8.SolveVelocityConstraints_s_P.Set(_.x, _.y);
                                i.SelfMulSub(n, u), s -= l * (L.CrossVV(this.m_rA, u) + _.z), r.SelfMulAdd(a, u), o += m * (L.CrossVV(this.m_rB, u) + _.z)
                            } else {
                                let t = L.SubVV(L.AddVCrossSV(r, o, this.m_rB, L.s_t0), L.AddVCrossSV(i, s, this.m_rA, L.s_t1), e8.SolveVelocityConstraints_s_Cdot_v2),
                                    e = this.m_mass.Solve22(-t.x, -t.y, e8.SolveVelocityConstraints_s_impulse_v2);
                                this.m_impulse.x += e.x, this.m_impulse.y += e.y, i.SelfMulSub(n, e), s -= l * L.CrossVV(this.m_rA, e), r.SelfMulAdd(a, e), o += m * L.CrossVV(this.m_rB, e)
                            }
                            e.velocities[this.m_indexA].w = s, e.velocities[this.m_indexB].w = o
                        }
                        SolvePositionConstraints(e) {
                            let i = e.positions[this.m_indexA].c,
                                s = e.positions[this.m_indexA].a,
                                r = e.positions[this.m_indexB].c,
                                o = e.positions[this.m_indexB].a,
                                n = this.m_qA.SetAngle(s),
                                a = this.m_qB.SetAngle(o),
                                l = 0,
                                m = 0,
                                h = this.m_invIA + this.m_invIB === 0;
                            if (this.m_enableLimit && this.m_limitState !== t.b2LimitState.e_inactiveLimit && !h) {
                                let e = o - s - this.m_referenceAngle,
                                    i = 0;
                                if (this.m_limitState === t.b2LimitState.e_equalLimits) {
                                    let t = M(e - this.m_lowerAngle, -y, y);
                                    i = -this.m_motorMass * t, l = v(t)
                                } else if (this.m_limitState === t.b2LimitState.e_atLowerLimit) {
                                    let t = e - this.m_lowerAngle;
                                    l = -t, t = M(t + f, -y, 0), i = -this.m_motorMass * t
                                } else if (this.m_limitState === t.b2LimitState.e_atUpperLimit) {
                                    let t = e - this.m_upperAngle;
                                    l = t, t = M(t - f, 0, y), i = -this.m_motorMass * t
                                }
                                s -= this.m_invIA * i, o += this.m_invIB * i
                            } {
                                n.SetAngle(s), a.SetAngle(o), L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                                let t = E.MulRV(n, this.m_lalcA, this.m_rA);
                                L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                                let e = E.MulRV(a, this.m_lalcB, this.m_rB),
                                    l = L.SubVV(L.AddVV(r, e, L.s_t0), L.AddVV(i, t, L.s_t1), e8.SolvePositionConstraints_s_C_v2);
                                m = l.Length();
                                let h = this.m_invMassA,
                                    _ = this.m_invMassB,
                                    u = this.m_invIA,
                                    c = this.m_invIB,
                                    d = this.m_K;
                                d.ex.x = h + _ + u * t.y * t.y + c * e.y * e.y, d.ex.y = -u * t.x * t.y - c * e.x * e.y, d.ey.x = d.ex.y, d.ey.y = h + _ + u * t.x * t.x + c * e.x * e.x;
                                let p = d.Solve(l.x, l.y, e8.SolvePositionConstraints_s_impulse).SelfNeg();
                                i.SelfMulSub(h, p), s -= u * L.CrossVV(t, p), r.SelfMulAdd(_, p), o += c * L.CrossVV(e, p)
                            }
                            return e.positions[this.m_indexA].a = s, e.positions[this.m_indexB].a = o, m <= .008 && l <= f
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * this.m_impulse.x, e.y = t * this.m_impulse.y, e
                        }
                        GetReactionTorque(t) {
                            return t * this.m_impulse.z
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        GetReferenceAngle() {
                            return this.m_referenceAngle
                        }
                        GetJointAngle() {
                            return this.m_bodyB.m_sweep.a - this.m_bodyA.m_sweep.a - this.m_referenceAngle
                        }
                        GetJointSpeed() {
                            return this.m_bodyB.m_angularVelocity - this.m_bodyA.m_angularVelocity
                        }
                        IsMotorEnabled() {
                            return this.m_enableMotor
                        }
                        EnableMotor(t) {
                            t !== this.m_enableMotor && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_enableMotor = t)
                        }
                        GetMotorTorque(t) {
                            return t * this.m_motorImpulse
                        }
                        GetMotorSpeed() {
                            return this.m_motorSpeed
                        }
                        SetMaxMotorTorque(t) {
                            t !== this.m_maxMotorTorque && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_maxMotorTorque = t)
                        }
                        GetMaxMotorTorque() {
                            return this.m_maxMotorTorque
                        }
                        IsLimitEnabled() {
                            return this.m_enableLimit
                        }
                        EnableLimit(t) {
                            t !== this.m_enableLimit && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_enableLimit = t, this.m_impulse.z = 0)
                        }
                        GetLowerLimit() {
                            return this.m_lowerAngle
                        }
                        GetUpperLimit() {
                            return this.m_upperAngle
                        }
                        SetLimits(t, e) {
                            t === this.m_lowerAngle && e === this.m_upperAngle || (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_impulse.z = 0, this.m_lowerAngle = t, this.m_upperAngle = e)
                        }
                        SetMotorSpeed(t) {
                            t !== this.m_motorSpeed && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_motorSpeed = t)
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2RevoluteJointDef = new b2RevoluteJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.referenceAngle = %.15f;\n", this.m_referenceAngle), t("  jd.enableLimit = %s;\n", this.m_enableLimit ? "true" : "false"), t("  jd.lowerAngle = %.15f;\n", this.m_lowerAngle), t("  jd.upperAngle = %.15f;\n", this.m_upperAngle), t("  jd.enableMotor = %s;\n", this.m_enableMotor ? "true" : "false"), t("  jd.motorSpeed = %.15f;\n", this.m_motorSpeed), t("  jd.maxMotorTorque = %.15f;\n", this.m_maxMotorTorque), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(e) {
                            super(e), this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_impulse = new k, this.m_motorImpulse = 0, this.m_enableMotor = !1, this.m_maxMotorTorque = 0, this.m_motorSpeed = 0, this.m_enableLimit = !1, this.m_referenceAngle = 0, this.m_lowerAngle = 0, this.m_upperAngle = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_mass = new z, this.m_motorMass = 0, this.m_limitState = t.b2LimitState.e_inactiveLimit, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_K = new q, this.m_localAnchorA.Copy(d(e.localAnchorA, L.ZERO)), this.m_localAnchorB.Copy(d(e.localAnchorB, L.ZERO)), this.m_referenceAngle = d(e.referenceAngle, 0), this.m_impulse.SetZero(), this.m_motorImpulse = 0, this.m_lowerAngle = d(e.lowerAngle, 0), this.m_upperAngle = d(e.upperAngle, 0), this.m_maxMotorTorque = d(e.maxMotorTorque, 0), this.m_motorSpeed = d(e.motorSpeed, 0), this.m_enableLimit = d(e.enableLimit, !1), this.m_enableMotor = d(e.enableMotor, !1), this.m_limitState = t.b2LimitState.e_inactiveLimit
                        }
                    }
                    e8.InitVelocityConstraints_s_P = new L, e8.SolveVelocityConstraints_s_P = new L, e8.SolveVelocityConstraints_s_Cdot_v2 = new L, e8.SolveVelocityConstraints_s_Cdot1 = new L, e8.SolveVelocityConstraints_s_impulse_v3 = new k, e8.SolveVelocityConstraints_s_reduced_v2 = new L, e8.SolveVelocityConstraints_s_impulse_v2 = new L, e8.SolvePositionConstraints_s_C_v2 = new L, e8.SolvePositionConstraints_s_impulse = new L;
                    class e7 extends eH {
                        InitVelocityConstraints(e) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let i = e.positions[this.m_indexA].c,
                                s = e.positions[this.m_indexA].a,
                                r = e.velocities[this.m_indexA].v,
                                o = e.velocities[this.m_indexA].w,
                                n = e.positions[this.m_indexB].c,
                                a = e.positions[this.m_indexB].a,
                                l = e.velocities[this.m_indexB].v,
                                m = e.velocities[this.m_indexB].w,
                                h = this.m_qA.SetAngle(s),
                                _ = this.m_qB.SetAngle(a);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA), E.MulRV(h, this.m_lalcA, this.m_rA), L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(_, this.m_lalcB, this.m_rB), this.m_u.Copy(n).SelfAdd(this.m_rB).SelfSub(i).SelfSub(this.m_rA), this.m_length = this.m_u.Length();
                            let u = this.m_length - this.m_maxLength;
                            if (this.m_state = u > 0 ? t.b2LimitState.e_atUpperLimit : t.b2LimitState.e_inactiveLimit, !(this.m_length > .008)) return this.m_u.SetZero(), this.m_mass = 0, void(this.m_impulse = 0);
                            this.m_u.SelfMul(1 / this.m_length);
                            let c = L.CrossVV(this.m_rA, this.m_u),
                                d = L.CrossVV(this.m_rB, this.m_u),
                                p = this.m_invMassA + this.m_invIA * c * c + this.m_invMassB + this.m_invIB * d * d;
                            if (this.m_mass = 0 !== p ? 1 / p : 0, e.step.warmStarting) {
                                this.m_impulse *= e.step.dtRatio;
                                let t = L.MulSV(this.m_impulse, this.m_u, e7.InitVelocityConstraints_s_P);
                                r.SelfMulSub(this.m_invMassA, t), o -= this.m_invIA * L.CrossVV(this.m_rA, t), l.SelfMulAdd(this.m_invMassB, t), m += this.m_invIB * L.CrossVV(this.m_rB, t)
                            } else this.m_impulse = 0;
                            e.velocities[this.m_indexA].w = o, e.velocities[this.m_indexB].w = m
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = L.AddVCrossSV(e, i, this.m_rA, e7.SolveVelocityConstraints_s_vpA),
                                n = L.AddVCrossSV(s, r, this.m_rB, e7.SolveVelocityConstraints_s_vpB),
                                a = this.m_length - this.m_maxLength,
                                l = L.DotVV(this.m_u, L.SubVV(n, o, L.s_t0));
                            a < 0 && (l += t.step.inv_dt * a);
                            let m = -this.m_mass * l,
                                h = this.m_impulse;
                            this.m_impulse = V(0, this.m_impulse + m), m = this.m_impulse - h;
                            let _ = L.MulSV(m, this.m_u, e7.SolveVelocityConstraints_s_P);
                            e.SelfMulSub(this.m_invMassA, _), i -= this.m_invIA * L.CrossVV(this.m_rA, _), s.SelfMulAdd(this.m_invMassB, _), r += this.m_invIB * L.CrossVV(this.m_rB, _), t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            let e = t.positions[this.m_indexA].c,
                                i = t.positions[this.m_indexA].a,
                                s = t.positions[this.m_indexB].c,
                                r = t.positions[this.m_indexB].a,
                                o = this.m_qA.SetAngle(i),
                                n = this.m_qB.SetAngle(r);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let a = E.MulRV(o, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let l = E.MulRV(n, this.m_lalcB, this.m_rB),
                                m = this.m_u.Copy(s).SelfAdd(l).SelfSub(e).SelfSub(a),
                                h = m.Normalize(),
                                _ = h - this.m_maxLength;
                            _ = M(_, 0, .2);
                            let u = -this.m_mass * _,
                                c = L.MulSV(u, m, e7.SolvePositionConstraints_s_P);
                            return e.SelfMulSub(this.m_invMassA, c), i -= this.m_invIA * L.CrossVV(a, c), s.SelfMulAdd(this.m_invMassB, c), r += this.m_invIB * L.CrossVV(l, c), t.positions[this.m_indexA].a = i, t.positions[this.m_indexB].a = r, h - this.m_maxLength < .008
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return L.MulSV(t * this.m_impulse, this.m_u, e)
                        }
                        GetReactionTorque(t) {
                            return 0
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        SetMaxLength(t) {
                            this.m_maxLength = t
                        }
                        GetMaxLength() {
                            return this.m_maxLength
                        }
                        GetLimitState() {
                            return this.m_state
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2RopeJointDef = new b2RopeJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.maxLength = %.15f;\n", this.m_maxLength), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(e) {
                            super(e), this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_maxLength = 0, this.m_length = 0, this.m_impulse = 0, this.m_indexA = 0, this.m_indexB = 0, this.m_u = new L, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_mass = 0, this.m_state = t.b2LimitState.e_inactiveLimit, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_localAnchorA.Copy(d(e.localAnchorA, new L(-1, 0))), this.m_localAnchorB.Copy(d(e.localAnchorB, new L(1, 0))), this.m_maxLength = d(e.maxLength, 0)
                        }
                    }
                    e7.InitVelocityConstraints_s_P = new L, e7.SolveVelocityConstraints_s_vpA = new L, e7.SolveVelocityConstraints_s_vpB = new L, e7.SolveVelocityConstraints_s_P = new L, e7.SolvePositionConstraints_s_P = new L;
                    class e6 extends eH {
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = t.positions[this.m_indexA].a,
                                i = t.velocities[this.m_indexA].v,
                                s = t.velocities[this.m_indexA].w,
                                r = t.positions[this.m_indexB].a,
                                o = t.velocities[this.m_indexB].v,
                                n = t.velocities[this.m_indexB].w,
                                a = this.m_qA.SetAngle(e),
                                l = this.m_qB.SetAngle(r);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA), E.MulRV(a, this.m_lalcA, this.m_rA), L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB), E.MulRV(l, this.m_lalcB, this.m_rB);
                            let m = this.m_invMassA,
                                h = this.m_invMassB,
                                _ = this.m_invIA,
                                u = this.m_invIB,
                                c = this.m_K;
                            if (c.ex.x = m + h + this.m_rA.y * this.m_rA.y * _ + this.m_rB.y * this.m_rB.y * u, c.ey.x = -this.m_rA.y * this.m_rA.x * _ - this.m_rB.y * this.m_rB.x * u, c.ez.x = -this.m_rA.y * _ - this.m_rB.y * u, c.ex.y = c.ey.x, c.ey.y = m + h + this.m_rA.x * this.m_rA.x * _ + this.m_rB.x * this.m_rB.x * u, c.ez.y = this.m_rA.x * _ + this.m_rB.x * u, c.ex.z = c.ez.x, c.ey.z = c.ez.y, c.ez.z = _ + u, this.m_frequencyHz > 0) {
                                c.GetInverse22(this.m_mass);
                                let i = _ + u,
                                    s = i > 0 ? 1 / i : 0,
                                    o = r - e - this.m_referenceAngle,
                                    n = 6.28318530718 * this.m_frequencyHz,
                                    a = 2 * s * this.m_dampingRatio * n,
                                    l = s * n * n,
                                    m = t.step.dt;
                                this.m_gamma = m * (a + m * l), this.m_gamma = 0 !== this.m_gamma ? 1 / this.m_gamma : 0, this.m_bias = o * m * l * this.m_gamma, i += this.m_gamma, this.m_mass.ez.z = 0 !== i ? 1 / i : 0
                            } else c.GetSymInverse33(this.m_mass), this.m_gamma = 0, this.m_bias = 0;
                            if (t.step.warmStarting) {
                                this.m_impulse.SelfMul(t.step.dtRatio);
                                let e = e6.InitVelocityConstraints_s_P.Set(this.m_impulse.x, this.m_impulse.y);
                                i.SelfMulSub(m, e), s -= _ * (L.CrossVV(this.m_rA, e) + this.m_impulse.z), o.SelfMulAdd(h, e), n += u * (L.CrossVV(this.m_rB, e) + this.m_impulse.z)
                            } else this.m_impulse.SetZero();
                            t.velocities[this.m_indexA].w = s, t.velocities[this.m_indexB].w = n
                        }
                        SolveVelocityConstraints(t) {
                            let e = t.velocities[this.m_indexA].v,
                                i = t.velocities[this.m_indexA].w,
                                s = t.velocities[this.m_indexB].v,
                                r = t.velocities[this.m_indexB].w,
                                o = this.m_invMassA,
                                n = this.m_invMassB,
                                a = this.m_invIA,
                                l = this.m_invIB;
                            if (this.m_frequencyHz > 0) {
                                let t = r - i,
                                    m = -this.m_mass.ez.z * (t + this.m_bias + this.m_gamma * this.m_impulse.z);
                                this.m_impulse.z += m, i -= a * m, r += l * m;
                                let h = L.SubVV(L.AddVCrossSV(s, r, this.m_rB, L.s_t0), L.AddVCrossSV(e, i, this.m_rA, L.s_t1), e6.SolveVelocityConstraints_s_Cdot1),
                                    _ = z.MulM33XY(this.m_mass, h.x, h.y, e6.SolveVelocityConstraints_s_impulse1).SelfNeg();
                                this.m_impulse.x += _.x, this.m_impulse.y += _.y, e.SelfMulSub(o, _), i -= a * L.CrossVV(this.m_rA, _), s.SelfMulAdd(n, _), r += l * L.CrossVV(this.m_rB, _)
                            } else {
                                let t = L.SubVV(L.AddVCrossSV(s, r, this.m_rB, L.s_t0), L.AddVCrossSV(e, i, this.m_rA, L.s_t1), e6.SolveVelocityConstraints_s_Cdot1),
                                    m = r - i,
                                    h = z.MulM33XYZ(this.m_mass, t.x, t.y, m, e6.SolveVelocityConstraints_s_impulse).SelfNeg();
                                this.m_impulse.SelfAdd(h);
                                let _ = e6.SolveVelocityConstraints_s_P.Set(h.x, h.y);
                                e.SelfMulSub(o, _), i -= a * (L.CrossVV(this.m_rA, _) + h.z), s.SelfMulAdd(n, _), r += l * (L.CrossVV(this.m_rB, _) + h.z)
                            }
                            t.velocities[this.m_indexA].w = i, t.velocities[this.m_indexB].w = r
                        }
                        SolvePositionConstraints(t) {
                            let e, i;
                            let s = t.positions[this.m_indexA].c,
                                r = t.positions[this.m_indexA].a,
                                o = t.positions[this.m_indexB].c,
                                n = t.positions[this.m_indexB].a,
                                a = this.m_qA.SetAngle(r),
                                l = this.m_qB.SetAngle(n),
                                m = this.m_invMassA,
                                h = this.m_invMassB,
                                _ = this.m_invIA,
                                u = this.m_invIB;
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let c = E.MulRV(a, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let d = E.MulRV(l, this.m_lalcB, this.m_rB),
                                p = this.m_K;
                            if (p.ex.x = m + h + c.y * c.y * _ + d.y * d.y * u, p.ey.x = -c.y * c.x * _ - d.y * d.x * u, p.ez.x = -c.y * _ - d.y * u, p.ex.y = p.ey.x, p.ey.y = m + h + c.x * c.x * _ + d.x * d.x * u, p.ez.y = c.x * _ + d.x * u, p.ex.z = p.ez.x, p.ey.z = p.ez.y, p.ez.z = _ + u, this.m_frequencyHz > 0) {
                                let t = L.SubVV(L.AddVV(o, d, L.s_t0), L.AddVV(s, c, L.s_t1), e6.SolvePositionConstraints_s_C1);
                                e = t.Length(), i = 0;
                                let a = p.Solve22(t.x, t.y, e6.SolvePositionConstraints_s_P).SelfNeg();
                                s.SelfMulSub(m, a), r -= _ * L.CrossVV(c, a), o.SelfMulAdd(h, a), n += u * L.CrossVV(d, a)
                            } else {
                                let t = L.SubVV(L.AddVV(o, d, L.s_t0), L.AddVV(s, c, L.s_t1), e6.SolvePositionConstraints_s_C1),
                                    a = n - r - this.m_referenceAngle;
                                e = t.Length(), i = v(a);
                                let l = p.Solve33(t.x, t.y, a, e6.SolvePositionConstraints_s_impulse).SelfNeg(),
                                    f = e6.SolvePositionConstraints_s_P.Set(l.x, l.y);
                                s.SelfMulSub(m, f), r -= _ * (L.CrossVV(this.m_rA, f) + l.z), o.SelfMulAdd(h, f), n += u * (L.CrossVV(this.m_rB, f) + l.z)
                            }
                            return t.positions[this.m_indexA].a = r, t.positions[this.m_indexB].a = n, e <= .008 && i <= f
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * this.m_impulse.x, e.y = t * this.m_impulse.y, e
                        }
                        GetReactionTorque(t) {
                            return t * this.m_impulse.z
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        GetReferenceAngle() {
                            return this.m_referenceAngle
                        }
                        SetFrequency(t) {
                            this.m_frequencyHz = t
                        }
                        GetFrequency() {
                            return this.m_frequencyHz
                        }
                        SetDampingRatio(t) {
                            this.m_dampingRatio = t
                        }
                        GetDampingRatio() {
                            return this.m_dampingRatio
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2WeldJointDef = new b2WeldJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.referenceAngle = %.15f;\n", this.m_referenceAngle), t("  jd.frequencyHz = %.15f;\n", this.m_frequencyHz), t("  jd.dampingRatio = %.15f;\n", this.m_dampingRatio), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(t) {
                            super(t), this.m_frequencyHz = 0, this.m_dampingRatio = 0, this.m_bias = 0, this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_referenceAngle = 0, this.m_gamma = 0, this.m_impulse = new k(0, 0, 0), this.m_indexA = 0, this.m_indexB = 0, this.m_rA = new L, this.m_rB = new L, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_mass = new z, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_K = new z, this.m_frequencyHz = d(t.frequencyHz, 0), this.m_dampingRatio = d(t.dampingRatio, 0), this.m_localAnchorA.Copy(d(t.localAnchorA, L.ZERO)), this.m_localAnchorB.Copy(d(t.localAnchorB, L.ZERO)), this.m_referenceAngle = d(t.referenceAngle, 0), this.m_impulse.SetZero()
                        }
                    }
                    e6.InitVelocityConstraints_s_P = new L, e6.SolveVelocityConstraints_s_Cdot1 = new L, e6.SolveVelocityConstraints_s_impulse1 = new L, e6.SolveVelocityConstraints_s_impulse = new k, e6.SolveVelocityConstraints_s_P = new L, e6.SolvePositionConstraints_s_C1 = new L, e6.SolvePositionConstraints_s_P = new L, e6.SolvePositionConstraints_s_impulse = new k;
                    class e4 extends eH {
                        GetMotorSpeed() {
                            return this.m_motorSpeed
                        }
                        GetMaxMotorTorque() {
                            return this.m_maxMotorTorque
                        }
                        SetSpringFrequencyHz(t) {
                            this.m_frequencyHz = t
                        }
                        GetSpringFrequencyHz() {
                            return this.m_frequencyHz
                        }
                        SetSpringDampingRatio(t) {
                            this.m_dampingRatio = t
                        }
                        GetSpringDampingRatio() {
                            return this.m_dampingRatio
                        }
                        InitVelocityConstraints(t) {
                            this.m_indexA = this.m_bodyA.m_islandIndex, this.m_indexB = this.m_bodyB.m_islandIndex, this.m_localCenterA.Copy(this.m_bodyA.m_sweep.localCenter), this.m_localCenterB.Copy(this.m_bodyB.m_sweep.localCenter), this.m_invMassA = this.m_bodyA.m_invMass, this.m_invMassB = this.m_bodyB.m_invMass, this.m_invIA = this.m_bodyA.m_invI, this.m_invIB = this.m_bodyB.m_invI;
                            let e = this.m_invMassA,
                                i = this.m_invMassB,
                                s = this.m_invIA,
                                r = this.m_invIB,
                                o = t.positions[this.m_indexA].c,
                                n = t.positions[this.m_indexA].a,
                                a = t.velocities[this.m_indexA].v,
                                l = t.velocities[this.m_indexA].w,
                                m = t.positions[this.m_indexB].c,
                                h = t.positions[this.m_indexB].a,
                                _ = t.velocities[this.m_indexB].v,
                                u = t.velocities[this.m_indexB].w,
                                c = this.m_qA.SetAngle(n),
                                d = this.m_qB.SetAngle(h);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let p = E.MulRV(c, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let f = E.MulRV(d, this.m_lalcB, this.m_rB),
                                y = L.SubVV(L.AddVV(m, f, L.s_t0), L.AddVV(o, p, L.s_t1), e4.InitVelocityConstraints_s_d);
                            if (E.MulRV(c, this.m_localYAxisA, this.m_ay), this.m_sAy = L.CrossVV(L.AddVV(y, p, L.s_t0), this.m_ay), this.m_sBy = L.CrossVV(f, this.m_ay), this.m_mass = e + i + s * this.m_sAy * this.m_sAy + r * this.m_sBy * this.m_sBy, this.m_mass > 0 && (this.m_mass = 1 / this.m_mass), this.m_springMass = 0, this.m_bias = 0, this.m_gamma = 0, this.m_frequencyHz > 0) {
                                E.MulRV(c, this.m_localXAxisA, this.m_ax), this.m_sAx = L.CrossVV(L.AddVV(y, p, L.s_t0), this.m_ax), this.m_sBx = L.CrossVV(f, this.m_ax);
                                let o = e + i + s * this.m_sAx * this.m_sAx + r * this.m_sBx * this.m_sBx;
                                if (o > 0) {
                                    this.m_springMass = 1 / o;
                                    let e = L.DotVV(y, this.m_ax),
                                        i = 6.28318530718 * this.m_frequencyHz,
                                        s = 2 * this.m_springMass * this.m_dampingRatio * i,
                                        r = this.m_springMass * i * i,
                                        n = t.step.dt;
                                    this.m_gamma = n * (s + n * r), this.m_gamma > 0 && (this.m_gamma = 1 / this.m_gamma), this.m_bias = e * n * r * this.m_gamma, this.m_springMass = o + this.m_gamma, this.m_springMass > 0 && (this.m_springMass = 1 / this.m_springMass)
                                }
                            } else this.m_springImpulse = 0;
                            if (this.m_enableMotor ? (this.m_motorMass = s + r, this.m_motorMass > 0 && (this.m_motorMass = 1 / this.m_motorMass)) : (this.m_motorMass = 0, this.m_motorImpulse = 0), t.step.warmStarting) {
                                this.m_impulse *= t.step.dtRatio, this.m_springImpulse *= t.step.dtRatio, this.m_motorImpulse *= t.step.dtRatio;
                                let e = L.AddVV(L.MulSV(this.m_impulse, this.m_ay, L.s_t0), L.MulSV(this.m_springImpulse, this.m_ax, L.s_t1), e4.InitVelocityConstraints_s_P),
                                    i = this.m_impulse * this.m_sAy + this.m_springImpulse * this.m_sAx + this.m_motorImpulse,
                                    s = this.m_impulse * this.m_sBy + this.m_springImpulse * this.m_sBx + this.m_motorImpulse;
                                a.SelfMulSub(this.m_invMassA, e), l -= this.m_invIA * i, _.SelfMulAdd(this.m_invMassB, e), u += this.m_invIB * s
                            } else this.m_impulse = 0, this.m_springImpulse = 0, this.m_motorImpulse = 0;
                            t.velocities[this.m_indexA].w = l, t.velocities[this.m_indexB].w = u
                        }
                        SolveVelocityConstraints(t) {
                            let e = this.m_invMassA,
                                i = this.m_invMassB,
                                s = this.m_invIA,
                                r = this.m_invIB,
                                o = t.velocities[this.m_indexA].v,
                                n = t.velocities[this.m_indexA].w,
                                a = t.velocities[this.m_indexB].v,
                                l = t.velocities[this.m_indexB].w; {
                                let t = L.DotVV(this.m_ax, L.SubVV(a, o, L.s_t0)) + this.m_sBx * l - this.m_sAx * n,
                                    m = -this.m_springMass * (t + this.m_bias + this.m_gamma * this.m_springImpulse);
                                this.m_springImpulse += m;
                                let h = L.MulSV(m, this.m_ax, e4.SolveVelocityConstraints_s_P),
                                    _ = m * this.m_sAx,
                                    u = m * this.m_sBx;
                                o.SelfMulSub(e, h), n -= s * _, a.SelfMulAdd(i, h), l += r * u
                            } {
                                let e = l - n - this.m_motorSpeed,
                                    i = -this.m_motorMass * e,
                                    o = this.m_motorImpulse,
                                    a = t.step.dt * this.m_maxMotorTorque;
                                this.m_motorImpulse = M(this.m_motorImpulse + i, -a, a), n -= s * (i = this.m_motorImpulse - o), l += r * i
                            } {
                                let t = L.DotVV(this.m_ay, L.SubVV(a, o, L.s_t0)) + this.m_sBy * l - this.m_sAy * n,
                                    m = -this.m_mass * t;
                                this.m_impulse += m;
                                let h = L.MulSV(m, this.m_ay, e4.SolveVelocityConstraints_s_P),
                                    _ = m * this.m_sAy,
                                    u = m * this.m_sBy;
                                o.SelfMulSub(e, h), n -= s * _, a.SelfMulAdd(i, h), l += r * u
                            }
                            t.velocities[this.m_indexA].w = n, t.velocities[this.m_indexB].w = l
                        }
                        SolvePositionConstraints(t) {
                            let e;
                            let i = t.positions[this.m_indexA].c,
                                s = t.positions[this.m_indexA].a,
                                r = t.positions[this.m_indexB].c,
                                o = t.positions[this.m_indexB].a,
                                n = this.m_qA.SetAngle(s),
                                a = this.m_qB.SetAngle(o);
                            L.SubVV(this.m_localAnchorA, this.m_localCenterA, this.m_lalcA);
                            let l = E.MulRV(n, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, this.m_localCenterB, this.m_lalcB);
                            let m = E.MulRV(a, this.m_lalcB, this.m_rB),
                                h = L.AddVV(L.SubVV(r, i, L.s_t0), L.SubVV(m, l, L.s_t1), e4.SolvePositionConstraints_s_d),
                                _ = E.MulRV(n, this.m_localYAxisA, this.m_ay),
                                u = L.CrossVV(L.AddVV(h, l, L.s_t0), _),
                                c = L.CrossVV(m, _),
                                d = L.DotVV(h, this.m_ay),
                                p = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_sAy * this.m_sAy + this.m_invIB * this.m_sBy * this.m_sBy;
                            e = 0 !== p ? -d / p : 0;
                            let f = L.MulSV(e, _, e4.SolvePositionConstraints_s_P),
                                y = e * u,
                                x = e * c;
                            return i.SelfMulSub(this.m_invMassA, f), s -= this.m_invIA * y, r.SelfMulAdd(this.m_invMassB, f), o += this.m_invIB * x, t.positions[this.m_indexA].a = s, t.positions[this.m_indexB].a = o, .008 >= v(d)
                        }
                        GetDefinition(t) {
                            return t
                        }
                        GetAnchorA(t) {
                            return this.m_bodyA.GetWorldPoint(this.m_localAnchorA, t)
                        }
                        GetAnchorB(t) {
                            return this.m_bodyB.GetWorldPoint(this.m_localAnchorB, t)
                        }
                        GetReactionForce(t, e) {
                            return e.x = t * (this.m_impulse * this.m_ay.x + this.m_springImpulse * this.m_ax.x), e.y = t * (this.m_impulse * this.m_ay.y + this.m_springImpulse * this.m_ax.y), e
                        }
                        GetReactionTorque(t) {
                            return t * this.m_motorImpulse
                        }
                        GetLocalAnchorA() {
                            return this.m_localAnchorA
                        }
                        GetLocalAnchorB() {
                            return this.m_localAnchorB
                        }
                        GetLocalAxisA() {
                            return this.m_localXAxisA
                        }
                        GetJointTranslation() {
                            return this.GetPrismaticJointTranslation()
                        }
                        GetJointLinearSpeed() {
                            return this.GetPrismaticJointSpeed()
                        }
                        GetJointAngle() {
                            return this.GetRevoluteJointAngle()
                        }
                        GetJointAngularSpeed() {
                            return this.GetRevoluteJointSpeed()
                        }
                        GetPrismaticJointTranslation() {
                            let t = this.m_bodyA,
                                e = this.m_bodyB,
                                i = t.GetWorldPoint(this.m_localAnchorA, new L),
                                s = e.GetWorldPoint(this.m_localAnchorB, new L),
                                r = L.SubVV(s, i, new L),
                                o = t.GetWorldVector(this.m_localXAxisA, new L);
                            return L.DotVV(r, o)
                        }
                        GetPrismaticJointSpeed() {
                            let t = this.m_bodyA,
                                e = this.m_bodyB;
                            L.SubVV(this.m_localAnchorA, t.m_sweep.localCenter, this.m_lalcA);
                            let i = E.MulRV(t.m_xf.q, this.m_lalcA, this.m_rA);
                            L.SubVV(this.m_localAnchorB, e.m_sweep.localCenter, this.m_lalcB);
                            let s = E.MulRV(e.m_xf.q, this.m_lalcB, this.m_rB),
                                r = L.AddVV(t.m_sweep.c, i, L.s_t0),
                                o = L.AddVV(e.m_sweep.c, s, L.s_t1),
                                n = L.SubVV(o, r, L.s_t2),
                                a = t.GetWorldVector(this.m_localXAxisA, new L),
                                l = t.m_linearVelocity,
                                m = e.m_linearVelocity,
                                h = t.m_angularVelocity,
                                _ = e.m_angularVelocity;
                            return L.DotVV(n, L.CrossSV(h, a, L.s_t0)) + L.DotVV(a, L.SubVV(L.AddVCrossSV(m, _, s, L.s_t0), L.AddVCrossSV(l, h, i, L.s_t1), L.s_t0))
                        }
                        GetRevoluteJointAngle() {
                            return this.m_bodyB.m_sweep.a - this.m_bodyA.m_sweep.a
                        }
                        GetRevoluteJointSpeed() {
                            let t = this.m_bodyA.m_angularVelocity;
                            return this.m_bodyB.m_angularVelocity - t
                        }
                        IsMotorEnabled() {
                            return this.m_enableMotor
                        }
                        EnableMotor(t) {
                            t !== this.m_enableMotor && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_enableMotor = t)
                        }
                        SetMotorSpeed(t) {
                            t !== this.m_motorSpeed && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_motorSpeed = t)
                        }
                        SetMaxMotorTorque(t) {
                            t !== this.m_maxMotorTorque && (this.m_bodyA.SetAwake(!0), this.m_bodyB.SetAwake(!0), this.m_maxMotorTorque = t)
                        }
                        GetMotorTorque(t) {
                            return t * this.m_motorImpulse
                        }
                        Dump(t) {
                            let e = this.m_bodyA.m_islandIndex,
                                i = this.m_bodyB.m_islandIndex;
                            t("  const jd: b2WheelJointDef = new b2WheelJointDef();\n"), t("  jd.bodyA = bodies[%d];\n", e), t("  jd.bodyB = bodies[%d];\n", i), t("  jd.collideConnected = %s;\n", this.m_collideConnected ? "true" : "false"), t("  jd.localAnchorA.Set(%.15f, %.15f);\n", this.m_localAnchorA.x, this.m_localAnchorA.y), t("  jd.localAnchorB.Set(%.15f, %.15f);\n", this.m_localAnchorB.x, this.m_localAnchorB.y), t("  jd.localAxisA.Set(%.15f, %.15f);\n", this.m_localXAxisA.x, this.m_localXAxisA.y), t("  jd.enableMotor = %s;\n", this.m_enableMotor ? "true" : "false"), t("  jd.motorSpeed = %.15f;\n", this.m_motorSpeed), t("  jd.maxMotorTorque = %.15f;\n", this.m_maxMotorTorque), t("  jd.frequencyHz = %.15f;\n", this.m_frequencyHz), t("  jd.dampingRatio = %.15f;\n", this.m_dampingRatio), t("  joints[%d] = this.m_world.CreateJoint(jd);\n", this.m_index)
                        }
                        constructor(t) {
                            super(t), this.m_frequencyHz = 0, this.m_dampingRatio = 0, this.m_localAnchorA = new L, this.m_localAnchorB = new L, this.m_localXAxisA = new L, this.m_localYAxisA = new L, this.m_impulse = 0, this.m_motorImpulse = 0, this.m_springImpulse = 0, this.m_maxMotorTorque = 0, this.m_motorSpeed = 0, this.m_enableMotor = !1, this.m_indexA = 0, this.m_indexB = 0, this.m_localCenterA = new L, this.m_localCenterB = new L, this.m_invMassA = 0, this.m_invMassB = 0, this.m_invIA = 0, this.m_invIB = 0, this.m_ax = new L, this.m_ay = new L, this.m_sAx = 0, this.m_sBx = 0, this.m_sAy = 0, this.m_sBy = 0, this.m_mass = 0, this.m_motorMass = 0, this.m_springMass = 0, this.m_bias = 0, this.m_gamma = 0, this.m_qA = new E, this.m_qB = new E, this.m_lalcA = new L, this.m_lalcB = new L, this.m_rA = new L, this.m_rB = new L, this.m_frequencyHz = d(t.frequencyHz, 2), this.m_dampingRatio = d(t.dampingRatio, .7), this.m_localAnchorA.Copy(d(t.localAnchorA, L.ZERO)), this.m_localAnchorB.Copy(d(t.localAnchorB, L.ZERO)), this.m_localXAxisA.Copy(d(t.localAxisA, L.UNITX)), L.CrossOneV(this.m_localXAxisA, this.m_localYAxisA), this.m_maxMotorTorque = d(t.maxMotorTorque, 0), this.m_motorSpeed = d(t.motorSpeed, 0), this.m_enableMotor = d(t.enableMotor, !1), this.m_ax.SetZero(), this.m_ay.SetZero()
                        }
                    }

                    function e9(t, e) {
                        return t > e ? t : e
                    }
                    e4.InitVelocityConstraints_s_d = new L, e4.InitVelocityConstraints_s_P = new L, e4.SolveVelocityConstraints_s_P = new L, e4.SolvePositionConstraints_s_d = new L, e4.SolvePositionConstraints_s_P = new L;
                    class it {
                        constructor(t) {
                            this.prev = null, this.next = null, this.contact = t
                        }
                    }
                    class ie {
                        GetManifold() {
                            return this.m_manifold
                        }
                        GetWorldManifold(t) {
                            let e = this.m_fixtureA.GetBody(),
                                i = this.m_fixtureB.GetBody(),
                                s = this.m_fixtureA.GetShape(),
                                r = this.m_fixtureB.GetShape();
                            t.Initialize(this.m_manifold, e.GetTransform(), s.m_radius, i.GetTransform(), r.m_radius)
                        }
                        IsTouching() {
                            return this.m_touchingFlag
                        }
                        SetEnabled(t) {
                            this.m_enabledFlag = t
                        }
                        IsEnabled() {
                            return this.m_enabledFlag
                        }
                        GetNext() {
                            return this.m_next
                        }
                        GetFixtureA() {
                            return this.m_fixtureA
                        }
                        GetChildIndexA() {
                            return this.m_indexA
                        }
                        GetFixtureB() {
                            return this.m_fixtureB
                        }
                        GetChildIndexB() {
                            return this.m_indexB
                        }
                        FlagForFiltering() {
                            this.m_filterFlag = !0
                        }
                        SetFriction(t) {
                            this.m_friction = t
                        }
                        GetFriction() {
                            return this.m_friction
                        }
                        ResetFriction() {
                            this.m_friction = G(this.m_fixtureA.m_friction * this.m_fixtureB.m_friction)
                        }
                        SetRestitution(t) {
                            this.m_restitution = t
                        }
                        GetRestitution() {
                            return this.m_restitution
                        }
                        ResetRestitution() {
                            this.m_restitution = e9(this.m_fixtureA.m_restitution, this.m_fixtureB.m_restitution)
                        }
                        SetTangentSpeed(t) {
                            this.m_tangentSpeed = t
                        }
                        GetTangentSpeed() {
                            return this.m_tangentSpeed
                        }
                        Reset(t, e, i, s) {
                            this.m_islandFlag = !1, this.m_touchingFlag = !1, this.m_enabledFlag = !0, this.m_filterFlag = !1, this.m_bulletHitFlag = !1, this.m_toiFlag = !1, this.m_fixtureA = t, this.m_fixtureB = i, this.m_indexA = e, this.m_indexB = s, this.m_manifold.pointCount = 0, this.m_prev = null, this.m_next = null, delete this.m_nodeA.contact, this.m_nodeA.prev = null, this.m_nodeA.next = null, delete this.m_nodeA.other, delete this.m_nodeB.contact, this.m_nodeB.prev = null, this.m_nodeB.next = null, delete this.m_nodeB.other, this.m_toiCount = 0, this.m_friction = G(this.m_fixtureA.m_friction * this.m_fixtureB.m_friction), this.m_restitution = e9(this.m_fixtureA.m_restitution, this.m_fixtureB.m_restitution)
                        }
                        Update(t) {
                            let e = this.m_oldManifold;
                            this.m_oldManifold = this.m_manifold, this.m_manifold = e, this.m_enabledFlag = !0;
                            let i = !1,
                                s = this.m_touchingFlag,
                                r = this.m_fixtureA.IsSensor(),
                                o = this.m_fixtureB.IsSensor(),
                                n = r || o,
                                a = this.m_fixtureA.GetBody(),
                                l = this.m_fixtureB.GetBody(),
                                m = a.GetTransform(),
                                h = l.GetTransform();
                            if (n) {
                                let t = this.m_fixtureA.GetShape(),
                                    e = this.m_fixtureB.GetShape();
                                i = tP(t, this.m_indexA, e, this.m_indexB, m, h), this.m_manifold.pointCount = 0
                            } else {
                                this.Evaluate(this.m_manifold, m, h), i = this.m_manifold.pointCount > 0;
                                for (let t = 0; t < this.m_manifold.pointCount; ++t) {
                                    let e = this.m_manifold.points[t];
                                    e.normalImpulse = 0, e.tangentImpulse = 0;
                                    let i = e.id;
                                    for (let t = 0; t < this.m_oldManifold.pointCount; ++t) {
                                        let s = this.m_oldManifold.points[t];
                                        if (s.id.key === i.key) {
                                            e.normalImpulse = s.normalImpulse, e.tangentImpulse = s.tangentImpulse;
                                            break
                                        }
                                    }
                                }
                                i !== s && (a.SetAwake(!0), l.SetAwake(!0))
                            }
                            this.m_touchingFlag = i, !s && i && t && t.BeginContact(this), s && !i && t && t.EndContact(this), !n && i && t && t.PreSolve(this, this.m_oldManifold)
                        }
                        ComputeTOI(t, e) {
                            let i = ie.ComputeTOI_s_input;
                            i.proxyA.SetShape(this.m_fixtureA.GetShape(), this.m_indexA), i.proxyB.SetShape(this.m_fixtureB.GetShape(), this.m_indexB), i.sweepA.Copy(t), i.sweepB.Copy(e), i.tMax = .008;
                            let s = ie.ComputeTOI_s_output;
                            return t2(s, i), s.t
                        }
                        constructor() {
                            this.m_islandFlag = !1, this.m_touchingFlag = !1, this.m_enabledFlag = !1, this.m_filterFlag = !1, this.m_bulletHitFlag = !1, this.m_toiFlag = !1, this.m_prev = null, this.m_next = null, this.m_indexA = 0, this.m_indexB = 0, this.m_manifold = new tx, this.m_toiCount = 0, this.m_toi = 0, this.m_friction = 0, this.m_restitution = 0, this.m_tangentSpeed = 0, this.m_oldManifold = new tx, this.m_nodeA = new it(this), this.m_nodeB = new it(this)
                        }
                    }
                    ie.ComputeTOI_s_input = new tO, ie.ComputeTOI_s_output = new tN;
                    class ii extends ie {
                        static Create(t) {
                            return new ii
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            t3(t, this.m_fixtureA.GetShape(), e, this.m_fixtureB.GetShape(), i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    class is extends ie {
                        static Create(t) {
                            return new is
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            eb(t, this.m_fixtureA.GetShape(), e, this.m_fixtureB.GetShape(), i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    class ir extends ie {
                        static Create(t) {
                            return new ir
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            t4(t, this.m_fixtureA.GetShape(), e, this.m_fixtureB.GetShape(), i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    class io extends ie {
                        static Create(t) {
                            return new io
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            eI(t, this.m_fixtureA.GetShape(), e, this.m_fixtureB.GetShape(), i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    class ia extends ie {
                        static Create(t) {
                            return new ia
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            eL(t, this.m_fixtureA.GetShape(), e, this.m_fixtureB.GetShape(), i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    class il extends ie {
                        static Create(t) {
                            return new il
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            let s = this.m_fixtureA.GetShape(),
                                r = this.m_fixtureB.GetShape(),
                                o = il.Evaluate_s_edge;
                            s.GetChildEdge(o, this.m_indexA), eI(t, o, e, r, i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    il.Evaluate_s_edge = new eE;
                    class im extends ie {
                        static Create(t) {
                            return new im
                        }
                        static Destroy(t, e) {}
                        Reset(t, e, i, s) {
                            super.Reset(t, e, i, s)
                        }
                        Evaluate(t, e, i) {
                            let s = this.m_fixtureA.GetShape(),
                                r = this.m_fixtureB.GetShape(),
                                o = im.Evaluate_s_edge;
                            s.GetChildEdge(o, this.m_indexA), eL(t, o, e, r, i)
                        }
                        constructor() {
                            super()
                        }
                    }
                    im.Evaluate_s_edge = new eE;
                    class ih {
                        constructor() {
                            this.createFcn = null, this.destroyFcn = null, this.primary = !1
                        }
                    }
                    class i_ {
                        AddType(t, e, i, s) {
                            let r = A(256, e => t(this.m_allocator));

                            function o(e) {
                                return r.pop() || t(e)
                            }

                            function n(t, e) {
                                r.push(t)
                            }
                            this.m_registers[i][s].createFcn = o, this.m_registers[i][s].destroyFcn = n, this.m_registers[i][s].primary = !0, i !== s && (this.m_registers[s][i].createFcn = o, this.m_registers[s][i].destroyFcn = n, this.m_registers[s][i].primary = !1)
                        }
                        InitializeRegisters() {
                            this.m_registers = [];
                            for (let e = 0; e < t.b2ShapeType.e_shapeTypeCount; e++) {
                                this.m_registers[e] = [];
                                for (let i = 0; i < t.b2ShapeType.e_shapeTypeCount; i++) this.m_registers[e][i] = new ih
                            }
                            this.AddType(ii.Create, ii.Destroy, t.b2ShapeType.e_circleShape, t.b2ShapeType.e_circleShape), this.AddType(ir.Create, ir.Destroy, t.b2ShapeType.e_polygonShape, t.b2ShapeType.e_circleShape), this.AddType(is.Create, is.Destroy, t.b2ShapeType.e_polygonShape, t.b2ShapeType.e_polygonShape), this.AddType(io.Create, io.Destroy, t.b2ShapeType.e_edgeShape, t.b2ShapeType.e_circleShape), this.AddType(ia.Create, ia.Destroy, t.b2ShapeType.e_edgeShape, t.b2ShapeType.e_polygonShape), this.AddType(il.Create, il.Destroy, t.b2ShapeType.e_chainShape, t.b2ShapeType.e_circleShape), this.AddType(im.Create, im.Destroy, t.b2ShapeType.e_chainShape, t.b2ShapeType.e_polygonShape)
                        }
                        Create(t, e, i, s) {
                            let r = t.GetType(),
                                o = i.GetType(),
                                n = this.m_registers[r][o];
                            if (n.createFcn) {
                                let r = n.createFcn(this.m_allocator);
                                return n.primary ? r.Reset(t, e, i, s) : r.Reset(i, s, t, e), r
                            }
                            return null
                        }
                        Destroy(t) {
                            let e = t.m_fixtureA,
                                i = t.m_fixtureB;
                            !(t.m_manifold.pointCount > 0) || e.IsSensor() || i.IsSensor() || (e.GetBody().SetAwake(!0), i.GetBody().SetAwake(!0));
                            let s = e.GetType(),
                                r = i.GetType(),
                                o = this.m_registers[s][r];
                            o.destroyFcn && o.destroyFcn(t, this.m_allocator)
                        }
                        constructor(t) {
                            this.m_allocator = null, this.m_allocator = t, this.InitializeRegisters()
                        }
                    }
                    class iu {
                        ShouldCollide(e, i) {
                            let s = e.GetBody(),
                                r = i.GetBody();
                            if (r.GetType() === t.b2BodyType.b2_staticBody && s.GetType() === t.b2BodyType.b2_staticBody || !r.ShouldCollideConnected(s)) return !1;
                            let o = e.GetFilterData(),
                                n = i.GetFilterData();
                            return o.groupIndex === n.groupIndex && 0 !== o.groupIndex ? o.groupIndex > 0 : 0 != (o.maskBits & n.categoryBits) && 0 != (o.categoryBits & n.maskBits)
                        }
                        ShouldCollideFixtureParticle(t, e, i) {
                            return !0
                        }
                        ShouldCollideParticleParticle(t, e, i) {
                            return !0
                        }
                    }
                    iu.b2_defaultFilter = new iu;
                    class ic {
                        constructor() {
                            this.normalImpulses = C(2), this.tangentImpulses = C(2), this.count = 0
                        }
                    }
                    class id {
                        BeginContact(t) {}
                        EndContact(t) {}
                        BeginContactFixtureParticle(t, e) {}
                        EndContactFixtureParticle(t, e) {}
                        BeginContactParticleParticle(t, e) {}
                        EndContactParticleParticle(t, e) {}
                        PreSolve(t, e) {}
                        PostSolve(t, e) {}
                    }
                    id.b2_defaultListener = new id;
                    class ip {
                        ReportFixture(t) {
                            return !0
                        }
                        ReportParticle(t, e) {
                            return !1
                        }
                        ShouldQueryParticleSystem(t) {
                            return !0
                        }
                    }
                    class iy {
                        AddPair(t, e) {
                            let i = t.fixture,
                                s = e.fixture,
                                r = t.childIndex,
                                o = e.childIndex,
                                n = i.GetBody(),
                                a = s.GetBody();
                            if (n === a) return;
                            let l = a.GetContactList();
                            for (; l;) {
                                if (l.other === n) {
                                    let t = l.contact.GetFixtureA(),
                                        e = l.contact.GetFixtureB(),
                                        n = l.contact.GetChildIndexA(),
                                        a = l.contact.GetChildIndexB();
                                    if (t === i && e === s && n === r && a === o || t === s && e === i && n === o && a === r) return
                                }
                                l = l.next
                            }
                            if (this.m_contactFilter && !this.m_contactFilter.ShouldCollide(i, s)) return;
                            let m = this.m_contactFactory.Create(i, r, s, o);
                            null !== m && (i = m.GetFixtureA(), s = m.GetFixtureB(), r = m.GetChildIndexA(), o = m.GetChildIndexB(), n = i.m_body, a = s.m_body, m.m_prev = null, m.m_next = this.m_contactList, null !== this.m_contactList && (this.m_contactList.m_prev = m), this.m_contactList = m, m.m_nodeA.contact = m, m.m_nodeA.other = a, m.m_nodeA.prev = null, m.m_nodeA.next = n.m_contactList, null !== n.m_contactList && (n.m_contactList.prev = m.m_nodeA), n.m_contactList = m.m_nodeA, m.m_nodeB.contact = m, m.m_nodeB.other = n, m.m_nodeB.prev = null, m.m_nodeB.next = a.m_contactList, null !== a.m_contactList && (a.m_contactList.prev = m.m_nodeB), a.m_contactList = m.m_nodeB, i.IsSensor() || s.IsSensor() || (n.SetAwake(!0), a.SetAwake(!0)), ++this.m_contactCount)
                        }
                        FindNewContacts() {
                            this.m_broadPhase.UpdatePairs((t, e) => {
                                this.AddPair(t, e)
                            })
                        }
                        Destroy(t) {
                            let e = t.GetFixtureA(),
                                i = t.GetFixtureB(),
                                s = e.GetBody(),
                                r = i.GetBody();
                            this.m_contactListener && t.IsTouching() && this.m_contactListener.EndContact(t), t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t === this.m_contactList && (this.m_contactList = t.m_next), t.m_nodeA.prev && (t.m_nodeA.prev.next = t.m_nodeA.next), t.m_nodeA.next && (t.m_nodeA.next.prev = t.m_nodeA.prev), t.m_nodeA === s.m_contactList && (s.m_contactList = t.m_nodeA.next), t.m_nodeB.prev && (t.m_nodeB.prev.next = t.m_nodeB.next), t.m_nodeB.next && (t.m_nodeB.next.prev = t.m_nodeB.prev), t.m_nodeB === r.m_contactList && (r.m_contactList = t.m_nodeB.next), this.m_contactFactory.Destroy(t), --this.m_contactCount
                        }
                        Collide() {
                            let e = this.m_contactList;
                            for (; e;) {
                                let i = e.GetFixtureA(),
                                    s = e.GetFixtureB(),
                                    r = e.GetChildIndexA(),
                                    o = e.GetChildIndexB(),
                                    n = i.GetBody(),
                                    a = s.GetBody();
                                if (e.m_filterFlag) {
                                    if (this.m_contactFilter && !this.m_contactFilter.ShouldCollide(i, s)) {
                                        let t = e;
                                        e = t.m_next, this.Destroy(t);
                                        continue
                                    }
                                    e.m_filterFlag = !1
                                }
                                let l = n.IsAwake() && n.m_type !== t.b2BodyType.b2_staticBody,
                                    m = a.IsAwake() && a.m_type !== t.b2BodyType.b2_staticBody;
                                if (!l && !m) {
                                    e = e.m_next;
                                    continue
                                }
                                let h = i.m_proxies[r].treeNode,
                                    _ = s.m_proxies[o].treeNode;
                                if (tg(h.aabb, _.aabb)) e.Update(this.m_contactListener), e = e.m_next;
                                else {
                                    let t = e;
                                    e = t.m_next, this.Destroy(t)
                                }
                            }
                        }
                        constructor() {
                            this.m_broadPhase = new tT, this.m_contactList = null, this.m_contactCount = 0, this.m_contactFilter = iu.b2_defaultFilter, this.m_contactListener = id.b2_defaultListener, this.m_allocator = null, this.m_contactFactory = new i_(this.m_allocator)
                        }
                    }
                    class ix {
                        Reset() {
                            return this.step = 0, this.collide = 0, this.solve = 0, this.solveInit = 0, this.solveVelocity = 0, this.solvePosition = 0, this.broadphase = 0, this.solveTOI = 0, this
                        }
                        constructor() {
                            this.step = 0, this.collide = 0, this.solve = 0, this.solveInit = 0, this.solveVelocity = 0, this.solvePosition = 0, this.broadphase = 0, this.solveTOI = 0
                        }
                    }
                    class iB {
                        Copy(t) {
                            return this.dt = t.dt, this.inv_dt = t.inv_dt, this.dtRatio = t.dtRatio, this.positionIterations = t.positionIterations, this.velocityIterations = t.velocityIterations, this.particleIterations = t.particleIterations, this.warmStarting = t.warmStarting, this
                        }
                        constructor() {
                            this.dt = 0, this.inv_dt = 0, this.dtRatio = 0, this.velocityIterations = 0, this.positionIterations = 0, this.particleIterations = 0, this.warmStarting = !1
                        }
                    }
                    class iS {
                        static MakeArray(t) {
                            return A(t, t => new iS)
                        }
                        constructor() {
                            this.c = new L, this.a = 0
                        }
                    }
                    class ib {
                        static MakeArray(t) {
                            return A(t, t => new ib)
                        }
                        constructor() {
                            this.v = new L, this.w = 0
                        }
                    }
                    class iA {
                        constructor() {
                            this.step = new iB
                        }
                    }
                    class iC {
                        static MakeArray(t) {
                            return A(t, t => new iC)
                        }
                        constructor() {
                            this.rA = new L, this.rB = new L, this.normalImpulse = 0, this.tangentImpulse = 0, this.normalMass = 0, this.tangentMass = 0, this.velocityBias = 0
                        }
                    }
                    class ig {
                        static MakeArray(t) {
                            return A(t, t => new ig)
                        }
                        constructor() {
                            this.points = iC.MakeArray(2), this.normal = new L, this.tangent = new L, this.normalMass = new q, this.K = new q, this.indexA = 0, this.indexB = 0, this.invMassA = 0, this.invMassB = 0, this.invIA = 0, this.invIB = 0, this.friction = 0, this.restitution = 0, this.tangentSpeed = 0, this.pointCount = 0, this.contactIndex = 0
                        }
                    }
                    class iv {
                        static MakeArray(t) {
                            return A(t, t => new iv)
                        }
                        constructor() {
                            this.localPoints = L.MakeArray(2), this.localNormal = new L, this.localPoint = new L, this.indexA = 0, this.indexB = 0, this.invMassA = 0, this.invMassB = 0, this.localCenterA = new L, this.localCenterB = new L, this.invIA = 0, this.invIB = 0, this.type = t.b2ManifoldType.e_unknown, this.radiusA = 0, this.radiusB = 0, this.pointCount = 0
                        }
                    }
                    class iV {
                        constructor() {
                            this.step = new iB, this.count = 0, this.allocator = null
                        }
                    }
                    class iw {
                        Initialize(e, i, s, r) {
                            let o = iw.Initialize_s_pointA,
                                n = iw.Initialize_s_pointB,
                                a = iw.Initialize_s_planePoint,
                                l = iw.Initialize_s_clipPoint;
                            switch (e.type) {
                                case t.b2ManifoldType.e_circles:
                                    J.MulXV(i, e.localPoint, o), J.MulXV(s, e.localPoints[0], n), L.SubVV(n, o, this.normal).SelfNormalize(), L.MidVV(o, n, this.point), this.separation = L.DotVV(L.SubVV(n, o, L.s_t0), this.normal) - e.radiusA - e.radiusB;
                                    break;
                                case t.b2ManifoldType.e_faceA:
                                    E.MulRV(i.q, e.localNormal, this.normal), J.MulXV(i, e.localPoint, a), J.MulXV(s, e.localPoints[r], l), this.separation = L.DotVV(L.SubVV(l, a, L.s_t0), this.normal) - e.radiusA - e.radiusB, this.point.Copy(l);
                                    break;
                                case t.b2ManifoldType.e_faceB:
                                    E.MulRV(s.q, e.localNormal, this.normal), J.MulXV(s, e.localPoint, a), J.MulXV(i, e.localPoints[r], l), this.separation = L.DotVV(L.SubVV(l, a, L.s_t0), this.normal) - e.radiusA - e.radiusB, this.point.Copy(l), this.normal.SelfNeg()
                            }
                        }
                        constructor() {
                            this.normal = new L, this.point = new L, this.separation = 0
                        }
                    }
                    iw.Initialize_s_pointA = new L, iw.Initialize_s_pointB = new L, iw.Initialize_s_planePoint = new L, iw.Initialize_s_clipPoint = new L;
                    class iM {
                        Initialize(t) {
                            if (this.m_step.Copy(t.step), this.m_allocator = t.allocator, this.m_count = t.count, this.m_positionConstraints.length < this.m_count) {
                                let t = w(2 * this.m_positionConstraints.length, this.m_count);
                                for (; this.m_positionConstraints.length < t;) this.m_positionConstraints[this.m_positionConstraints.length] = new iv
                            }
                            if (this.m_velocityConstraints.length < this.m_count) {
                                let t = w(2 * this.m_velocityConstraints.length, this.m_count);
                                for (; this.m_velocityConstraints.length < t;) this.m_velocityConstraints[this.m_velocityConstraints.length] = new ig
                            }
                            this.m_positions = t.positions, this.m_velocities = t.velocities, this.m_contacts = t.contacts;
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = this.m_contacts[t],
                                    i = e.m_fixtureA,
                                    s = e.m_fixtureB,
                                    r = i.GetShape(),
                                    o = s.GetShape(),
                                    n = r.m_radius,
                                    a = o.m_radius,
                                    l = i.GetBody(),
                                    m = s.GetBody(),
                                    h = e.GetManifold(),
                                    _ = h.pointCount,
                                    u = this.m_velocityConstraints[t];
                                u.friction = e.m_friction, u.restitution = e.m_restitution, u.tangentSpeed = e.m_tangentSpeed, u.indexA = l.m_islandIndex, u.indexB = m.m_islandIndex, u.invMassA = l.m_invMass, u.invMassB = m.m_invMass, u.invIA = l.m_invI, u.invIB = m.m_invI, u.contactIndex = t, u.pointCount = _, u.K.SetZero(), u.normalMass.SetZero();
                                let c = this.m_positionConstraints[t];
                                c.indexA = l.m_islandIndex, c.indexB = m.m_islandIndex, c.invMassA = l.m_invMass, c.invMassB = m.m_invMass, c.localCenterA.Copy(l.m_sweep.localCenter), c.localCenterB.Copy(m.m_sweep.localCenter), c.invIA = l.m_invI, c.invIB = m.m_invI, c.localNormal.Copy(h.localNormal), c.localPoint.Copy(h.localPoint), c.pointCount = _, c.radiusA = n, c.radiusB = a, c.type = h.type;
                                for (let t = 0; t < _; ++t) {
                                    let e = h.points[t],
                                        i = u.points[t];
                                    this.m_step.warmStarting ? (i.normalImpulse = this.m_step.dtRatio * e.normalImpulse, i.tangentImpulse = this.m_step.dtRatio * e.tangentImpulse) : (i.normalImpulse = 0, i.tangentImpulse = 0), i.rA.SetZero(), i.rB.SetZero(), i.normalMass = 0, i.tangentMass = 0, i.velocityBias = 0, c.localPoints[t].Copy(e.localPoint)
                                }
                            }
                            return this
                        }
                        InitializeVelocityConstraints() {
                            let t = iM.InitializeVelocityConstraints_s_xfA,
                                e = iM.InitializeVelocityConstraints_s_xfB,
                                i = iM.InitializeVelocityConstraints_s_worldManifold;
                            for (let s = 0; s < this.m_count; ++s) {
                                let r = this.m_velocityConstraints[s],
                                    o = this.m_positionConstraints[s],
                                    n = o.radiusA,
                                    a = o.radiusB,
                                    l = this.m_contacts[r.contactIndex].GetManifold(),
                                    m = r.indexA,
                                    h = r.indexB,
                                    _ = r.invMassA,
                                    u = r.invMassB,
                                    c = r.invIA,
                                    d = r.invIB,
                                    p = o.localCenterA,
                                    f = o.localCenterB,
                                    y = this.m_positions[m].c,
                                    x = this.m_positions[m].a,
                                    B = this.m_velocities[m].v,
                                    S = this.m_velocities[m].w,
                                    b = this.m_positions[h].c,
                                    A = this.m_positions[h].a,
                                    C = this.m_velocities[h].v,
                                    g = this.m_velocities[h].w;
                                t.q.SetAngle(x), e.q.SetAngle(A), L.SubVV(y, E.MulRV(t.q, p, L.s_t0), t.p), L.SubVV(b, E.MulRV(e.q, f, L.s_t0), e.p), i.Initialize(l, t, n, e, a), r.normal.Copy(i.normal), L.CrossVOne(r.normal, r.tangent);
                                let v = r.pointCount;
                                for (let t = 0; t < v; ++t) {
                                    let e = r.points[t];
                                    L.SubVV(i.points[t], y, e.rA), L.SubVV(i.points[t], b, e.rB);
                                    let s = L.CrossVV(e.rA, r.normal),
                                        o = L.CrossVV(e.rB, r.normal),
                                        n = _ + u + c * s * s + d * o * o;
                                    e.normalMass = n > 0 ? 1 / n : 0;
                                    let a = r.tangent,
                                        l = L.CrossVV(e.rA, a),
                                        m = L.CrossVV(e.rB, a),
                                        h = _ + u + c * l * l + d * m * m;
                                    e.tangentMass = h > 0 ? 1 / h : 0, e.velocityBias = 0;
                                    let p = L.DotVV(r.normal, L.SubVV(L.AddVCrossSV(C, g, e.rB, L.s_t0), L.AddVCrossSV(B, S, e.rA, L.s_t1), L.s_t0));
                                    p < -1 && (e.velocityBias += -r.restitution * p)
                                }
                                r.pointCount
                            }
                        }
                        WarmStart() {
                            let t = iM.WarmStart_s_P;
                            for (let e = 0; e < this.m_count; ++e) {
                                let i = this.m_velocityConstraints[e],
                                    s = i.indexA,
                                    r = i.indexB,
                                    o = i.invMassA,
                                    n = i.invIA,
                                    a = i.invMassB,
                                    l = i.invIB,
                                    m = i.pointCount,
                                    h = this.m_velocities[s].v,
                                    _ = this.m_velocities[s].w,
                                    u = this.m_velocities[r].v,
                                    c = this.m_velocities[r].w,
                                    d = i.normal,
                                    p = i.tangent;
                                for (let e = 0; e < m; ++e) {
                                    let s = i.points[e];
                                    L.AddVV(L.MulSV(s.normalImpulse, d, L.s_t0), L.MulSV(s.tangentImpulse, p, L.s_t1), t), _ -= n * L.CrossVV(s.rA, t), h.SelfMulSub(o, t), c += l * L.CrossVV(s.rB, t), u.SelfMulAdd(a, t)
                                }
                                this.m_velocities[s].w = _, this.m_velocities[r].w = c
                            }
                        }
                        SolveVelocityConstraints() {
                            let t = iM.SolveVelocityConstraints_s_dv,
                                e = (iM.SolveVelocityConstraints_s_dv1, iM.SolveVelocityConstraints_s_dv2, iM.SolveVelocityConstraints_s_P);
                            iM.SolveVelocityConstraints_s_a, iM.SolveVelocityConstraints_s_b, iM.SolveVelocityConstraints_s_x, iM.SolveVelocityConstraints_s_d, iM.SolveVelocityConstraints_s_P1, iM.SolveVelocityConstraints_s_P2, iM.SolveVelocityConstraints_s_P1P2;
                            for (let i = 0; i < this.m_count; ++i) {
                                let s = this.m_velocityConstraints[i],
                                    r = s.indexA,
                                    o = s.indexB,
                                    n = s.invMassA,
                                    a = s.invIA,
                                    l = s.invMassB,
                                    m = s.invIB,
                                    h = s.pointCount,
                                    _ = this.m_velocities[r].v,
                                    u = this.m_velocities[r].w,
                                    c = this.m_velocities[o].v,
                                    d = this.m_velocities[o].w,
                                    p = s.normal,
                                    f = s.tangent,
                                    y = s.friction;
                                for (let i = 0; i < h; ++i) {
                                    let r = s.points[i];
                                    L.SubVV(L.AddVCrossSV(c, d, r.rB, L.s_t0), L.AddVCrossSV(_, u, r.rA, L.s_t1), t);
                                    let o = L.DotVV(t, f) - s.tangentSpeed,
                                        h = -(r.tangentMass * o),
                                        p = y * r.normalImpulse,
                                        x = M(r.tangentImpulse + h, -p, p);
                                    h = x - r.tangentImpulse, r.tangentImpulse = x, L.MulSV(h, f, e), _.SelfMulSub(n, e), u -= a * L.CrossVV(r.rA, e), c.SelfMulAdd(l, e), d += m * L.CrossVV(r.rB, e)
                                }
                                s.pointCount;
                                for (let i = 0; i < h; ++i) {
                                    let r = s.points[i];
                                    L.SubVV(L.AddVCrossSV(c, d, r.rB, L.s_t0), L.AddVCrossSV(_, u, r.rA, L.s_t1), t);
                                    let o = L.DotVV(t, p),
                                        h = -r.normalMass * (o - r.velocityBias),
                                        f = w(r.normalImpulse + h, 0);
                                    h = f - r.normalImpulse, r.normalImpulse = f, L.MulSV(h, p, e), _.SelfMulSub(n, e), u -= a * L.CrossVV(r.rA, e), c.SelfMulAdd(l, e), d += m * L.CrossVV(r.rB, e)
                                }
                                this.m_velocities[r].w = u, this.m_velocities[o].w = d
                            }
                        }
                        StoreImpulses() {
                            for (let t = 0; t < this.m_count; ++t) {
                                let e = this.m_velocityConstraints[t],
                                    i = this.m_contacts[e.contactIndex].GetManifold();
                                for (let t = 0; t < e.pointCount; ++t) i.points[t].normalImpulse = e.points[t].normalImpulse, i.points[t].tangentImpulse = e.points[t].tangentImpulse
                            }
                        }
                        SolvePositionConstraints() {
                            let t = iM.SolvePositionConstraints_s_xfA,
                                e = iM.SolvePositionConstraints_s_xfB,
                                i = iM.SolvePositionConstraints_s_psm,
                                s = iM.SolvePositionConstraints_s_rA,
                                r = iM.SolvePositionConstraints_s_rB,
                                o = iM.SolvePositionConstraints_s_P,
                                n = 0;
                            for (let a = 0; a < this.m_count; ++a) {
                                let l = this.m_positionConstraints[a],
                                    m = l.indexA,
                                    h = l.indexB,
                                    _ = l.localCenterA,
                                    u = l.invMassA,
                                    c = l.invIA,
                                    d = l.localCenterB,
                                    p = l.invMassB,
                                    f = l.invIB,
                                    y = l.pointCount,
                                    x = this.m_positions[m].c,
                                    B = this.m_positions[m].a,
                                    S = this.m_positions[h].c,
                                    b = this.m_positions[h].a;
                                for (let a = 0; a < y; ++a) {
                                    t.q.SetAngle(B), e.q.SetAngle(b), L.SubVV(x, E.MulRV(t.q, _, L.s_t0), t.p), L.SubVV(S, E.MulRV(e.q, d, L.s_t0), e.p), i.Initialize(l, t, e, a);
                                    let m = i.normal,
                                        h = i.point,
                                        y = i.separation;
                                    L.SubVV(h, x, s), L.SubVV(h, S, r), n = V(n, y);
                                    let A = M(.2 * (y + .008), -.2, 0),
                                        C = L.CrossVV(s, m),
                                        g = L.CrossVV(r, m),
                                        v = u + p + c * C * C + f * g * g,
                                        w = v > 0 ? -A / v : 0;
                                    L.MulSV(w, m, o), x.SelfMulSub(u, o), B -= c * L.CrossVV(s, o), S.SelfMulAdd(p, o), b += f * L.CrossVV(r, o)
                                }
                                this.m_positions[m].a = B, this.m_positions[h].a = b
                            }
                            return n > -.024
                        }
                        SolveTOIPositionConstraints(t, e) {
                            let i = iM.SolveTOIPositionConstraints_s_xfA,
                                s = iM.SolveTOIPositionConstraints_s_xfB,
                                r = iM.SolveTOIPositionConstraints_s_psm,
                                o = iM.SolveTOIPositionConstraints_s_rA,
                                n = iM.SolveTOIPositionConstraints_s_rB,
                                a = iM.SolveTOIPositionConstraints_s_P,
                                l = 0;
                            for (let m = 0; m < this.m_count; ++m) {
                                let h = this.m_positionConstraints[m],
                                    _ = h.indexA,
                                    u = h.indexB,
                                    c = h.localCenterA,
                                    d = h.localCenterB,
                                    p = h.pointCount,
                                    f = 0,
                                    y = 0;
                                _ !== t && _ !== e || (f = h.invMassA, y = h.invIA);
                                let x = 0,
                                    B = 0;
                                u !== t && u !== e || (x = h.invMassB, B = h.invIB);
                                let S = this.m_positions[_].c,
                                    b = this.m_positions[_].a,
                                    A = this.m_positions[u].c,
                                    C = this.m_positions[u].a;
                                for (let t = 0; t < p; ++t) {
                                    i.q.SetAngle(b), s.q.SetAngle(C), L.SubVV(S, E.MulRV(i.q, c, L.s_t0), i.p), L.SubVV(A, E.MulRV(s.q, d, L.s_t0), s.p), r.Initialize(h, i, s, t);
                                    let e = r.normal,
                                        m = r.point,
                                        _ = r.separation;
                                    L.SubVV(m, S, o), L.SubVV(m, A, n), l = V(l, _);
                                    let u = M(.75 * (_ + .008), -.2, 0),
                                        p = L.CrossVV(o, e),
                                        g = L.CrossVV(n, e),
                                        v = f + x + y * p * p + B * g * g,
                                        w = v > 0 ? -u / v : 0;
                                    L.MulSV(w, e, a), S.SelfMulSub(f, a), b -= y * L.CrossVV(o, a), A.SelfMulAdd(x, a), C += B * L.CrossVV(n, a)
                                }
                                this.m_positions[_].a = b, this.m_positions[u].a = C
                            }
                            return l >= -.012
                        }
                        constructor() {
                            this.m_step = new iB, this.m_allocator = null, this.m_positionConstraints = iv.MakeArray(1024), this.m_velocityConstraints = ig.MakeArray(1024), this.m_count = 0
                        }
                    }
                    iM.InitializeVelocityConstraints_s_xfA = new J, iM.InitializeVelocityConstraints_s_xfB = new J, iM.InitializeVelocityConstraints_s_worldManifold = new tB, iM.WarmStart_s_P = new L, iM.SolveVelocityConstraints_s_dv = new L, iM.SolveVelocityConstraints_s_dv1 = new L, iM.SolveVelocityConstraints_s_dv2 = new L, iM.SolveVelocityConstraints_s_P = new L, iM.SolveVelocityConstraints_s_a = new L, iM.SolveVelocityConstraints_s_b = new L, iM.SolveVelocityConstraints_s_x = new L, iM.SolveVelocityConstraints_s_d = new L, iM.SolveVelocityConstraints_s_P1 = new L, iM.SolveVelocityConstraints_s_P2 = new L, iM.SolveVelocityConstraints_s_P1P2 = new L, iM.SolvePositionConstraints_s_xfA = new J, iM.SolvePositionConstraints_s_xfB = new J, iM.SolvePositionConstraints_s_psm = new iw, iM.SolvePositionConstraints_s_rA = new L, iM.SolvePositionConstraints_s_rB = new L, iM.SolvePositionConstraints_s_P = new L, iM.SolveTOIPositionConstraints_s_xfA = new J, iM.SolveTOIPositionConstraints_s_xfB = new J, iM.SolveTOIPositionConstraints_s_psm = new iw, iM.SolveTOIPositionConstraints_s_rA = new L, iM.SolveTOIPositionConstraints_s_rB = new L, iM.SolveTOIPositionConstraints_s_P = new L;
                    class iP {
                        Initialize(t, e, i, s, r) {
                            if (this.m_bodyCapacity = t, this.m_contactCapacity = e, this.m_jointCapacity = i, this.m_bodyCount = 0, this.m_contactCount = 0, this.m_jointCount = 0, this.m_allocator = s, this.m_listener = r, this.m_positions.length < t) {
                                let e = w(2 * this.m_positions.length, t);
                                for (; this.m_positions.length < e;) this.m_positions[this.m_positions.length] = new iS
                            }
                            if (this.m_velocities.length < t) {
                                let e = w(2 * this.m_velocities.length, t);
                                for (; this.m_velocities.length < e;) this.m_velocities[this.m_velocities.length] = new ib
                            }
                        }
                        Clear() {
                            this.m_bodyCount = 0, this.m_contactCount = 0, this.m_jointCount = 0
                        }
                        AddBody(t) {
                            t.m_islandIndex = this.m_bodyCount, this.m_bodies[this.m_bodyCount++] = t
                        }
                        AddContact(t) {
                            this.m_contacts[this.m_contactCount++] = t
                        }
                        AddJoint(t) {
                            this.m_joints[this.m_jointCount++] = t
                        }
                        Solve(e, i, s, r) {
                            let o = iP.s_timer.Reset(),
                                n = i.dt;
                            for (let e = 0; e < this.m_bodyCount; ++e) {
                                let i = this.m_bodies[e];
                                this.m_positions[e].c.Copy(i.m_sweep.c);
                                let r = i.m_sweep.a,
                                    o = this.m_velocities[e].v.Copy(i.m_linearVelocity),
                                    a = i.m_angularVelocity;
                                i.m_sweep.c0.Copy(i.m_sweep.c), i.m_sweep.a0 = i.m_sweep.a, i.m_type === t.b2BodyType.b2_dynamicBody && (o.x += n * (i.m_gravityScale * s.x + i.m_invMass * i.m_force.x), o.y += n * (i.m_gravityScale * s.y + i.m_invMass * i.m_force.y), a += n * i.m_invI * i.m_torque, o.SelfMul(1 / (1 + n * i.m_linearDamping)), a *= 1 / (1 + n * i.m_angularDamping)), this.m_positions[e].a = r, this.m_velocities[e].w = a
                            }
                            o.Reset();
                            let a = iP.s_solverData;
                            a.step.Copy(i), a.positions = this.m_positions, a.velocities = this.m_velocities;
                            let l = iP.s_contactSolverDef;
                            l.step.Copy(i), l.contacts = this.m_contacts, l.count = this.m_contactCount, l.positions = this.m_positions, l.velocities = this.m_velocities, l.allocator = this.m_allocator;
                            let m = iP.s_contactSolver.Initialize(l);
                            m.InitializeVelocityConstraints(), i.warmStarting && m.WarmStart();
                            for (let t = 0; t < this.m_jointCount; ++t) this.m_joints[t].InitVelocityConstraints(a);
                            e.solveInit = o.GetMilliseconds(), o.Reset();
                            for (let t = 0; t < i.velocityIterations; ++t) {
                                for (let t = 0; t < this.m_jointCount; ++t) this.m_joints[t].SolveVelocityConstraints(a);
                                m.SolveVelocityConstraints()
                            }
                            m.StoreImpulses(), e.solveVelocity = o.GetMilliseconds();
                            for (let t = 0; t < this.m_bodyCount; ++t) {
                                let e = this.m_positions[t].c,
                                    i = this.m_positions[t].a,
                                    s = this.m_velocities[t].v,
                                    r = this.m_velocities[t].w,
                                    o = L.MulSV(n, s, iP.s_translation);
                                if (L.DotVV(o, o) > 4) {
                                    let t = 2 / o.Length();
                                    s.SelfMul(t)
                                }
                                let a = n * r;
                                a * a > x && (r *= 1.570796326795 / v(a)), e.x += n * s.x, e.y += n * s.y, i += n * r, this.m_positions[t].a = i, this.m_velocities[t].w = r
                            }
                            o.Reset();
                            let h = !1;
                            for (let t = 0; t < i.positionIterations; ++t) {
                                let t = m.SolvePositionConstraints(),
                                    e = !0;
                                for (let t = 0; t < this.m_jointCount; ++t) {
                                    let i = this.m_joints[t].SolvePositionConstraints(a);
                                    e = e && i
                                }
                                if (t && e) {
                                    h = !0;
                                    break
                                }
                            }
                            for (let t = 0; t < this.m_bodyCount; ++t) {
                                let e = this.m_bodies[t];
                                e.m_sweep.c.Copy(this.m_positions[t].c), e.m_sweep.a = this.m_positions[t].a, e.m_linearVelocity.Copy(this.m_velocities[t].v), e.m_angularVelocity = this.m_velocities[t].w, e.SynchronizeTransform()
                            }
                            if (e.solvePosition = o.GetMilliseconds(), this.Report(m.m_velocityConstraints), r) {
                                let e = 1e37,
                                    i = B * B;
                                for (let s = 0; s < this.m_bodyCount; ++s) {
                                    let r = this.m_bodies[s];
                                    r.GetType() !== t.b2BodyType.b2_staticBody && (!r.m_autoSleepFlag || r.m_angularVelocity * r.m_angularVelocity > i || L.DotVV(r.m_linearVelocity, r.m_linearVelocity) > 1e-4 ? (r.m_sleepTime = 0, e = 0) : (r.m_sleepTime += n, e = V(e, r.m_sleepTime)))
                                }
                                if (e >= .5 && h)
                                    for (let t = 0; t < this.m_bodyCount; ++t) this.m_bodies[t].SetAwake(!1)
                            }
                        }
                        SolveTOI(t, e, i) {
                            for (let t = 0; t < this.m_bodyCount; ++t) {
                                let e = this.m_bodies[t];
                                this.m_positions[t].c.Copy(e.m_sweep.c), this.m_positions[t].a = e.m_sweep.a, this.m_velocities[t].v.Copy(e.m_linearVelocity), this.m_velocities[t].w = e.m_angularVelocity
                            }
                            let s = iP.s_contactSolverDef;
                            s.contacts = this.m_contacts, s.count = this.m_contactCount, s.allocator = this.m_allocator, s.step.Copy(t), s.positions = this.m_positions, s.velocities = this.m_velocities;
                            let r = iP.s_contactSolver.Initialize(s);
                            for (let s = 0; s < t.positionIterations && !r.SolveTOIPositionConstraints(e, i); ++s);
                            this.m_bodies[e].m_sweep.c0.Copy(this.m_positions[e].c), this.m_bodies[e].m_sweep.a0 = this.m_positions[e].a, this.m_bodies[i].m_sweep.c0.Copy(this.m_positions[i].c), this.m_bodies[i].m_sweep.a0 = this.m_positions[i].a, r.InitializeVelocityConstraints();
                            for (let e = 0; e < t.velocityIterations; ++e) r.SolveVelocityConstraints();
                            let o = t.dt;
                            for (let t = 0; t < this.m_bodyCount; ++t) {
                                let e = this.m_positions[t].c,
                                    i = this.m_positions[t].a,
                                    s = this.m_velocities[t].v,
                                    r = this.m_velocities[t].w,
                                    n = L.MulSV(o, s, iP.s_translation);
                                if (L.DotVV(n, n) > 4) {
                                    let t = 2 / n.Length();
                                    s.SelfMul(t)
                                }
                                let a = o * r;
                                a * a > x && (r *= 1.570796326795 / v(a)), e.SelfMulAdd(o, s), i += o * r, this.m_positions[t].a = i, this.m_velocities[t].w = r;
                                let l = this.m_bodies[t];
                                l.m_sweep.c.Copy(e), l.m_sweep.a = i, l.m_linearVelocity.Copy(s), l.m_angularVelocity = r, l.SynchronizeTransform()
                            }
                            this.Report(r.m_velocityConstraints)
                        }
                        Report(t) {
                            if (null !== this.m_listener)
                                for (let e = 0; e < this.m_contactCount; ++e) {
                                    let i = this.m_contacts[e];
                                    if (!i) continue;
                                    let s = t[e],
                                        r = iP.s_impulse;
                                    r.count = s.pointCount;
                                    for (let t = 0; t < s.pointCount; ++t) r.normalImpulses[t] = s.points[t].normalImpulse, r.tangentImpulses[t] = s.points[t].tangentImpulse;
                                    this.m_listener.PostSolve(i, r)
                                }
                        }
                        constructor() {
                            this.m_allocator = null, this.m_bodies = [], this.m_contacts = [], this.m_joints = [], this.m_positions = iS.MakeArray(1024), this.m_velocities = ib.MakeArray(1024), this.m_bodyCount = 0, this.m_jointCount = 0, this.m_contactCount = 0, this.m_bodyCapacity = 0, this.m_contactCapacity = 0, this.m_jointCapacity = 0
                        }
                    }
                    iP.s_timer = new N, iP.s_solverData = new iA, iP.s_contactSolverDef = new iV, iP.s_contactSolver = new iM, iP.s_translation = new L, iP.s_impulse = new ic, (_ = t.b2ParticleFlag || (t.b2ParticleFlag = {}))[_.b2_waterParticle = 0] = "b2_waterParticle", _[_.b2_zombieParticle = 2] = "b2_zombieParticle", _[_.b2_wallParticle = 4] = "b2_wallParticle", _[_.b2_springParticle = 8] = "b2_springParticle", _[_.b2_elasticParticle = 16] = "b2_elasticParticle", _[_.b2_viscousParticle = 32] = "b2_viscousParticle", _[_.b2_powderParticle = 64] = "b2_powderParticle", _[_.b2_tensileParticle = 128] = "b2_tensileParticle", _[_.b2_colorMixingParticle = 256] = "b2_colorMixingParticle", _[_.b2_destructionListenerParticle = 512] = "b2_destructionListenerParticle", _[_.b2_barrierParticle = 1024] = "b2_barrierParticle", _[_.b2_staticPressureParticle = 2048] = "b2_staticPressureParticle", _[_.b2_reactiveParticle = 4096] = "b2_reactiveParticle", _[_.b2_repulsiveParticle = 8192] = "b2_repulsiveParticle", _[_.b2_fixtureContactListenerParticle = 16384] = "b2_fixtureContactListenerParticle", _[_.b2_particleContactListenerParticle = 32768] = "b2_particleContactListenerParticle", _[_.b2_fixtureContactFilterParticle = 65536] = "b2_fixtureContactFilterParticle", _[_.b2_particleContactFilterParticle = 131072] = "b2_particleContactFilterParticle";
                    class iI {
                        constructor() {
                            this.flags = 0, this.position = new L, this.velocity = new L, this.color = new O(0, 0, 0, 0), this.lifetime = 0, this.userData = null, this.group = null
                        }
                    }

                    function iG(t, e, i) {
                        return M(Math.ceil(Math.sqrt(t / (.01 * e)) * i), 1, 8)
                    }
                    class iD {
                        GetIndex() {
                            return this.m_index
                        }
                        SetIndex(t) {
                            this.m_index = t
                        }
                        constructor() {
                            this.m_index = -1
                        }
                    }(u = t.b2ParticleGroupFlag || (t.b2ParticleGroupFlag = {}))[u.b2_solidParticleGroup = 1] = "b2_solidParticleGroup", u[u.b2_rigidParticleGroup = 2] = "b2_rigidParticleGroup", u[u.b2_particleGroupCanBeEmpty = 4] = "b2_particleGroupCanBeEmpty", u[u.b2_particleGroupWillBeDestroyed = 8] = "b2_particleGroupWillBeDestroyed", u[u.b2_particleGroupNeedsUpdateDepth = 16] = "b2_particleGroupNeedsUpdateDepth", u[u.b2_particleGroupInternalMask = 24] = "b2_particleGroupInternalMask";
                    class iF {
                        constructor() {
                            this.flags = 0, this.groupFlags = 0, this.position = new L, this.angle = 0, this.linearVelocity = new L, this.angularVelocity = 0, this.color = new O, this.strength = 1, this.shapeCount = 0, this.stride = 0, this.particleCount = 0, this.lifetime = 0, this.userData = null, this.group = null
                        }
                    }
                    class iT {
                        GetNext() {
                            return this.m_next
                        }
                        GetParticleSystem() {
                            return this.m_system
                        }
                        GetParticleCount() {
                            return this.m_lastIndex - this.m_firstIndex
                        }
                        GetBufferIndex() {
                            return this.m_firstIndex
                        }
                        ContainsParticle(t) {
                            return this.m_firstIndex <= t && t < this.m_lastIndex
                        }
                        GetAllParticleFlags() {
                            if (!this.m_system.m_flagsBuffer.data) throw Error();
                            let t = 0;
                            for (let e = this.m_firstIndex; e < this.m_lastIndex; e++) t |= this.m_system.m_flagsBuffer.data[e];
                            return t
                        }
                        GetGroupFlags() {
                            return this.m_groupFlags
                        }
                        SetGroupFlags(e) {
                            e |= this.m_groupFlags & t.b2ParticleGroupFlag.b2_particleGroupInternalMask, this.m_system.SetGroupFlags(this, e)
                        }
                        GetMass() {
                            return this.UpdateStatistics(), this.m_mass
                        }
                        GetInertia() {
                            return this.UpdateStatistics(), this.m_inertia
                        }
                        GetCenter() {
                            return this.UpdateStatistics(), this.m_center
                        }
                        GetLinearVelocity() {
                            return this.UpdateStatistics(), this.m_linearVelocity
                        }
                        GetAngularVelocity() {
                            return this.UpdateStatistics(), this.m_angularVelocity
                        }
                        GetTransform() {
                            return this.m_transform
                        }
                        GetPosition() {
                            return this.m_transform.p
                        }
                        GetAngle() {
                            return this.m_transform.q.GetAngle()
                        }
                        GetLinearVelocityFromWorldPoint(t, e) {
                            let i = iT.GetLinearVelocityFromWorldPoint_s_t0;
                            return this.UpdateStatistics(), L.AddVCrossSV(this.m_linearVelocity, this.m_angularVelocity, L.SubVV(t, this.m_center, i), e)
                        }
                        GetUserData() {
                            return this.m_userData
                        }
                        SetUserData(t) {
                            this.m_userData = t
                        }
                        ApplyForce(t) {
                            this.m_system.ApplyForce(this.m_firstIndex, this.m_lastIndex, t)
                        }
                        ApplyLinearImpulse(t) {
                            this.m_system.ApplyLinearImpulse(this.m_firstIndex, this.m_lastIndex, t)
                        }
                        DestroyParticles(t) {
                            if (this.m_system.m_world.IsLocked()) throw Error();
                            for (let e = this.m_firstIndex; e < this.m_lastIndex; e++) this.m_system.DestroyParticle(e, t)
                        }
                        UpdateStatistics() {
                            if (!this.m_system.m_positionBuffer.data || !this.m_system.m_velocityBuffer.data) throw Error();
                            let t = new L,
                                e = new L;
                            if (this.m_timestamp !== this.m_system.m_timestamp) {
                                let i = this.m_system.GetParticleMass();
                                this.m_mass = i * (this.m_lastIndex - this.m_firstIndex), this.m_center.SetZero(), this.m_linearVelocity.SetZero();
                                for (let t = this.m_firstIndex; t < this.m_lastIndex; t++) this.m_center.SelfMulAdd(i, this.m_system.m_positionBuffer.data[t]), this.m_linearVelocity.SelfMulAdd(i, this.m_system.m_velocityBuffer.data[t]);
                                if (this.m_mass > 0) {
                                    let t = 1 / this.m_mass;
                                    this.m_center.SelfMul(t), this.m_linearVelocity.SelfMul(t)
                                }
                                this.m_inertia = 0, this.m_angularVelocity = 0;
                                for (let s = this.m_firstIndex; s < this.m_lastIndex; s++) L.SubVV(this.m_system.m_positionBuffer.data[s], this.m_center, t), L.SubVV(this.m_system.m_velocityBuffer.data[s], this.m_linearVelocity, e), this.m_inertia += i * L.DotVV(t, t), this.m_angularVelocity += i * L.CrossVV(t, e);
                                this.m_inertia > 0 && (this.m_angularVelocity *= 1 / this.m_inertia), this.m_timestamp = this.m_system.m_timestamp
                            }
                        }
                        constructor(t) {
                            this.m_firstIndex = 0, this.m_lastIndex = 0, this.m_groupFlags = 0, this.m_strength = 1, this.m_prev = null, this.m_next = null, this.m_timestamp = -1, this.m_mass = 0, this.m_inertia = 0, this.m_center = new L, this.m_linearVelocity = new L, this.m_angularVelocity = 0, this.m_transform = new J, this.m_userData = null, this.m_system = t
                        }
                    }
                    iT.GetLinearVelocityFromWorldPoint_s_t0 = new L;
                    class iL {
                        Push(t) {
                            if (this.m_back >= this.m_capacity) {
                                for (let t = this.m_front; t < this.m_back; t++) this.m_buffer[t - this.m_front] = this.m_buffer[t];
                                this.m_back -= this.m_front, this.m_front = 0, this.m_back >= this.m_capacity && (this.m_capacity > 0 ? (this.m_buffer.concat(A(this.m_capacity, t => null)), this.m_capacity *= 2) : (this.m_buffer.concat(A(1, t => null)), this.m_capacity = 1))
                            }
                            this.m_buffer[this.m_back] = t, this.m_back++
                        }
                        Pop() {
                            this.m_buffer[this.m_front] = null, this.m_front++
                        }
                        Empty() {
                            return this.m_front === this.m_back
                        }
                        Front() {
                            let t = this.m_buffer[this.m_front];
                            if (!t) throw Error();
                            return t
                        }
                        constructor(t) {
                            this.m_front = 0, this.m_back = 0, this.m_capacity = 0, this.m_buffer = A(t, t => null), this.m_capacity = t
                        }
                    }
                    class iR {
                        AddGenerator(t, e, i) {
                            let s = this.m_generatorBuffer[this.m_generatorCount++];
                            s.center.Copy(t), s.tag = e, s.necessary = i
                        }
                        Generate(t, e) {
                            let i = 1 / t,
                                s = new L(1e37, 1e37),
                                r = new L(-1e37, -1e37),
                                o = 0;
                            for (let t = 0; t < this.m_generatorCount; t++) {
                                let e = this.m_generatorBuffer[t];
                                e.necessary && (L.MinV(s, e.center, s), L.MaxV(r, e.center, r), ++o)
                            }
                            if (0 === o) return this.m_countX = 0, void(this.m_countY = 0);
                            s.x -= e, s.y -= e, r.x += e, r.y += e, this.m_countX = 1 + Math.floor(i * (r.x - s.x)), this.m_countY = 1 + Math.floor(i * (r.y - s.y)), this.m_diagram = [];
                            let n = new iL(4 * this.m_countX * this.m_countY);
                            for (let t = 0; t < this.m_generatorCount; t++) {
                                let e = this.m_generatorBuffer[t];
                                e.center.SelfSub(s).SelfMul(i);
                                let r = Math.floor(e.center.x),
                                    o = Math.floor(e.center.y);
                                r >= 0 && o >= 0 && r < this.m_countX && o < this.m_countY && n.Push(new iR.Task(r, o, r + o * this.m_countX, e))
                            }
                            for (; !n.Empty();) {
                                let t = n.Front(),
                                    e = t.m_x,
                                    i = t.m_y,
                                    s = t.m_i,
                                    r = t.m_generator;
                                n.Pop(), this.m_diagram[s] || (this.m_diagram[s] = r, e > 0 && n.Push(new iR.Task(e - 1, i, s - 1, r)), i > 0 && n.Push(new iR.Task(e, i - 1, s - this.m_countX, r)), e < this.m_countX - 1 && n.Push(new iR.Task(e + 1, i, s + 1, r)), i < this.m_countY - 1 && n.Push(new iR.Task(e, i + 1, s + this.m_countX, r)))
                            }
                            for (let t = 0; t < this.m_countY; t++)
                                for (let e = 0; e < this.m_countX - 1; e++) {
                                    let i = e + t * this.m_countX,
                                        s = this.m_diagram[i],
                                        r = this.m_diagram[i + 1];
                                    s !== r && (n.Push(new iR.Task(e, t, i, r)), n.Push(new iR.Task(e + 1, t, i + 1, s)))
                                }
                            for (let t = 0; t < this.m_countY - 1; t++)
                                for (let e = 0; e < this.m_countX; e++) {
                                    let i = e + t * this.m_countX,
                                        s = this.m_diagram[i],
                                        r = this.m_diagram[i + this.m_countX];
                                    s !== r && (n.Push(new iR.Task(e, t, i, r)), n.Push(new iR.Task(e, t + 1, i + this.m_countX, s)))
                                }
                            for (; !n.Empty();) {
                                let t = n.Front(),
                                    e = t.m_x,
                                    i = t.m_y,
                                    s = t.m_i,
                                    r = t.m_generator;
                                n.Pop();
                                let o = this.m_diagram[s];
                                if (o !== r) {
                                    let t = o.center.x - e,
                                        a = o.center.y - i,
                                        l = r.center.x - e,
                                        m = r.center.y - i;
                                    t * t + a * a > l * l + m * m && (this.m_diagram[s] = r, e > 0 && n.Push(new iR.Task(e - 1, i, s - 1, r)), i > 0 && n.Push(new iR.Task(e, i - 1, s - this.m_countX, r)), e < this.m_countX - 1 && n.Push(new iR.Task(e + 1, i, s + 1, r)), i < this.m_countY - 1 && n.Push(new iR.Task(e, i + 1, s + this.m_countX, r)))
                                }
                            }
                        }
                        GetNodes(t) {
                            for (let e = 0; e < this.m_countY - 1; e++)
                                for (let i = 0; i < this.m_countX - 1; i++) {
                                    let s = i + e * this.m_countX,
                                        r = this.m_diagram[s],
                                        o = this.m_diagram[s + 1],
                                        n = this.m_diagram[s + this.m_countX],
                                        a = this.m_diagram[s + 1 + this.m_countX];
                                    o !== n && (r !== o && r !== n && (r.necessary || o.necessary || n.necessary) && t(r.tag, o.tag, n.tag), a !== o && a !== n && (r.necessary || o.necessary || n.necessary) && t(o.tag, a.tag, n.tag))
                                }
                        }
                        constructor(t) {
                            this.m_generatorCapacity = 0, this.m_generatorCount = 0, this.m_countX = 0, this.m_countY = 0, this.m_diagram = [], this.m_generatorBuffer = A(t, t => new iR.Generator), this.m_generatorCapacity = t
                        }
                    }

                    function ik(t, e, i) {
                        let s = t[e];
                        t[e] = t[i], t[i] = s
                    }

                    function iq(t, e) {
                        return t < e
                    }

                    function iz(t) {
                        let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                            i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length - e,
                            s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iq,
                            r = e,
                            o = [],
                            n = 0;
                        for (;;) {
                            for (; r + 1 < i; i++) {
                                let e = t[r + Math.floor(Math.random() * (i - r))];
                                o[n++] = i;
                                for (let o = r - 1;;) {
                                    for (; s(t[++o], e););
                                    for (; s(e, t[--i]););
                                    if (o >= i) break;
                                    ik(t, o, i)
                                }
                            }
                            if (0 === n) break;
                            r = i, i = o[--n]
                        }
                        return t
                    }

                    function iE(t) {
                        let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                            i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length - e,
                            s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iq;
                        return iz(t, e, i, s)
                    }

                    function iJ(t, e) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t.length,
                            s = 0;
                        for (let r = 0; r < i; ++r) e(t[r]) || (r !== s ? ik(t, s++, r) : ++s);
                        return s
                    }

                    function ij(t, e, i, s, r) {
                        let o = i - e;
                        for (; o > 0;) {
                            let i = Math.floor(o / 2),
                                n = e + i;
                            r(t[n], s) ? (e = ++n, o -= i + 1) : o = i
                        }
                        return e
                    }

                    function iO(t, e, i, s, r) {
                        let o = i - e;
                        for (; o > 0;) {
                            let i = Math.floor(o / 2),
                                n = e + i;
                            r(s, t[n]) ? o = i : (e = ++n, o -= i + 1)
                        }
                        return e
                    }

                    function iN(t, e, i, s) {
                        let r = i;
                        for (; e !== r;) ik(t, e++, r++), r === s ? r = i : e === i && (i = r)
                    }(c = iR || (iR = {})).Generator = class {
                        constructor() {
                            this.center = new L, this.tag = 0, this.necessary = !1
                        }
                    }, c.Task = class {
                        constructor(t, e, i, s) {
                            this.m_x = t, this.m_y = e, this.m_i = i, this.m_generator = s
                        }
                    };
                    class iX {
                        Append() {
                            return this.count >= this.capacity && this.Grow(), this.count++
                        }
                        Reserve(t) {
                            if (!(this.capacity >= t)) {
                                for (let e = this.capacity; e < t; ++e) this.data[e] = this.allocator();
                                this.capacity = t
                            }
                        }
                        Grow() {
                            let t = this.capacity ? 2 * this.capacity : 256;
                            this.Reserve(t)
                        }
                        Free() {
                            0 !== this.data.length && (this.data = [], this.capacity = 0, this.count = 0)
                        }
                        Shorten(t) {}
                        Data() {
                            return this.data
                        }
                        GetCount() {
                            return this.count
                        }
                        SetCount(t) {
                            this.count = t
                        }
                        GetCapacity() {
                            return this.capacity
                        }
                        RemoveIf(t) {
                            this.count = iJ(this.data, t, this.count)
                        }
                        Unique(t) {
                            this.count = function(t, e, i, s) {
                                if (e === i) return i;
                                let r = e;
                                for (; ++e !== i;) s(t[r], t[e]) || ik(t, ++r, e);
                                return ++r
                            }(this.data, 0, this.count, t)
                        }
                        constructor(t) {
                            this.data = [], this.count = 0, this.capacity = 0, this.allocator = t
                        }
                    }
                    class iU extends ip {
                        ShouldQueryParticleSystem(t) {
                            return !1
                        }
                        ReportFixture(t) {
                            if (t.IsSensor()) return !0;
                            let e = t.GetShape().GetChildCount();
                            for (let i = 0; i < e; i++) {
                                let e;
                                let s = t.GetAABB(i),
                                    r = this.m_system.GetInsideBoundsEnumerator(s);
                                for (;
                                    (e = r.GetNext()) >= 0;) this.ReportFixtureAndParticle(t, i, e)
                            }
                            return !0
                        }
                        ReportParticle(t, e) {
                            return !1
                        }
                        ReportFixtureAndParticle(t, e, i) {}
                        constructor(t) {
                            super(), this.m_system = t
                        }
                    }
                    class iW {
                        SetIndices(t, e) {
                            this.indexA = t, this.indexB = e
                        }
                        SetWeight(t) {
                            this.weight = t
                        }
                        SetNormal(t) {
                            this.normal.Copy(t)
                        }
                        SetFlags(t) {
                            this.flags = t
                        }
                        GetIndexA() {
                            return this.indexA
                        }
                        GetIndexB() {
                            return this.indexB
                        }
                        GetWeight() {
                            return this.weight
                        }
                        GetNormal() {
                            return this.normal
                        }
                        GetFlags() {
                            return this.flags
                        }
                        IsEqual(t) {
                            return this.indexA === t.indexA && this.indexB === t.indexB && this.flags === t.flags && this.weight === t.weight && this.normal.x === t.normal.x && this.normal.y === t.normal.y
                        }
                        IsNotEqual(t) {
                            return !this.IsEqual(t)
                        }
                        ApproximatelyEqual(t) {
                            return this.indexA === t.indexA && this.indexB === t.indexB && this.flags === t.flags && .01 > v(this.weight - t.weight) && 1e-4 > L.DistanceSquaredVV(this.normal, t.normal)
                        }
                        constructor() {
                            this.indexA = 0, this.indexB = 0, this.weight = 0, this.normal = new L, this.flags = 0
                        }
                    }
                    class iZ {
                        constructor() {
                            this.index = 0, this.weight = 0, this.normal = new L, this.mass = 0
                        }
                    }
                    class iH {
                        constructor() {
                            this.indexA = 0, this.indexB = 0, this.flags = 0, this.strength = 0, this.distance = 0
                        }
                    }
                    class iQ {
                        constructor() {
                            this.indexA = 0, this.indexB = 0, this.indexC = 0, this.flags = 0, this.strength = 0, this.pa = new L(0, 0), this.pb = new L(0, 0), this.pc = new L(0, 0), this.ka = 0, this.kb = 0, this.kc = 0, this.s = 0
                        }
                    }
                    class iY {
                        Copy(t) {
                            return this.strictContactCheck = t.strictContactCheck, this.density = t.density, this.gravityScale = t.gravityScale, this.radius = t.radius, this.maxCount = t.maxCount, this.pressureStrength = t.pressureStrength, this.dampingStrength = t.dampingStrength, this.elasticStrength = t.elasticStrength, this.springStrength = t.springStrength, this.viscousStrength = t.viscousStrength, this.surfaceTensionPressureStrength = t.surfaceTensionPressureStrength, this.surfaceTensionNormalStrength = t.surfaceTensionNormalStrength, this.repulsiveStrength = t.repulsiveStrength, this.powderStrength = t.powderStrength, this.ejectionStrength = t.ejectionStrength, this.staticPressureStrength = t.staticPressureStrength, this.staticPressureRelaxation = t.staticPressureRelaxation, this.staticPressureIterations = t.staticPressureIterations, this.colorMixingStrength = t.colorMixingStrength, this.destroyByAge = t.destroyByAge, this.lifetimeGranularity = t.lifetimeGranularity, this
                        }
                        Clone() {
                            return (new iY).Copy(this)
                        }
                        constructor() {
                            this.strictContactCheck = !1, this.density = 1, this.gravityScale = 1, this.radius = 1, this.maxCount = 0, this.pressureStrength = .005, this.dampingStrength = 1, this.elasticStrength = .25, this.springStrength = .25, this.viscousStrength = .25, this.surfaceTensionPressureStrength = .2, this.surfaceTensionNormalStrength = .2, this.repulsiveStrength = 1, this.powderStrength = .5, this.ejectionStrength = .5, this.staticPressureStrength = .2, this.staticPressureRelaxation = .2, this.staticPressureIterations = 8, this.colorMixingStrength = .5, this.destroyByAge = !0, this.lifetimeGranularity = 1 / 60
                        }
                    }
                    class iK {
                        static computeTag(t, e) {
                            return (e + iK.yOffset >>> 0 << iK.yShift) + (iK.xScale * t + iK.xOffset >>> 0) >>> 0
                        }
                        static computeRelativeTag(t, e, i) {
                            return t + (i << iK.yShift) + (e << iK.xShift) >>> 0
                        }
                        Drop() {
                            for (; this.m_groupList;) this.DestroyParticleGroup(this.m_groupList);
                            this.FreeUserOverridableBuffer(this.m_handleIndexBuffer), this.FreeUserOverridableBuffer(this.m_flagsBuffer), this.FreeUserOverridableBuffer(this.m_lastBodyContactStepBuffer), this.FreeUserOverridableBuffer(this.m_bodyContactCountBuffer), this.FreeUserOverridableBuffer(this.m_consecutiveContactStepsBuffer), this.FreeUserOverridableBuffer(this.m_positionBuffer), this.FreeUserOverridableBuffer(this.m_velocityBuffer), this.FreeUserOverridableBuffer(this.m_colorBuffer), this.FreeUserOverridableBuffer(this.m_userDataBuffer), this.FreeUserOverridableBuffer(this.m_expirationTimeBuffer), this.FreeUserOverridableBuffer(this.m_indexByExpirationTimeBuffer), this.FreeBuffer(this.m_forceBuffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_weightBuffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_staticPressureBuffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_accumulationBuffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_accumulation2Buffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_depthBuffer, this.m_internalAllocatedCapacity), this.FreeBuffer(this.m_groupBuffer, this.m_internalAllocatedCapacity)
                        }
                        CreateParticle(t) {
                            if (this.m_world.IsLocked()) throw Error();
                            if (this.m_count >= this.m_internalAllocatedCapacity) {
                                let t = this.m_count ? 2 * this.m_count : 256;
                                this.ReallocateInternalAllocatedBuffers(t)
                            }
                            if (this.m_count >= this.m_internalAllocatedCapacity) {
                                if (!this.m_def.destroyByAge) return -1;
                                this.DestroyOldestParticle(0, !1), this.SolveZombie()
                            }
                            let e = this.m_count++;
                            if (!this.m_flagsBuffer.data || (this.m_flagsBuffer.data[e] = 0, this.m_lastBodyContactStepBuffer.data && (this.m_lastBodyContactStepBuffer.data[e] = 0), this.m_bodyContactCountBuffer.data && (this.m_bodyContactCountBuffer.data[e] = 0), this.m_consecutiveContactStepsBuffer.data && (this.m_consecutiveContactStepsBuffer.data[e] = 0), !this.m_positionBuffer.data) || !this.m_velocityBuffer.data) throw Error();
                            this.m_positionBuffer.data[e] = (this.m_positionBuffer.data[e] || new L).Copy(d(t.position, L.ZERO)), this.m_velocityBuffer.data[e] = (this.m_velocityBuffer.data[e] || new L).Copy(d(t.velocity, L.ZERO)), this.m_weightBuffer[e] = 0, this.m_forceBuffer[e] = (this.m_forceBuffer[e] || new L).SetZero(), this.m_staticPressureBuffer && (this.m_staticPressureBuffer[e] = 0), this.m_depthBuffer && (this.m_depthBuffer[e] = 0);
                            let i = (new O).Copy(d(t.color, O.ZERO));
                            !this.m_colorBuffer.data && i.IsZero() || (this.m_colorBuffer.data = this.RequestBuffer(this.m_colorBuffer.data), this.m_colorBuffer.data[e] = (this.m_colorBuffer.data[e] || new O).Copy(i)), (this.m_userDataBuffer.data || t.userData) && (this.m_userDataBuffer.data = this.RequestBuffer(this.m_userDataBuffer.data), this.m_userDataBuffer.data[e] = t.userData), this.m_handleIndexBuffer.data && (this.m_handleIndexBuffer.data[e] = null);
                            let s = this.m_proxyBuffer.data[this.m_proxyBuffer.Append()],
                                r = d(t.lifetime, 0),
                                o = r > 0;
                            if (this.m_expirationTimeBuffer.data || o) {
                                if (this.SetParticleLifetime(e, o ? r : this.ExpirationTimeToLifetime(-this.GetQuantizedTimeElapsed())), !this.m_indexByExpirationTimeBuffer.data) throw Error();
                                this.m_indexByExpirationTimeBuffer.data[e] = e
                            }
                            s.index = e;
                            let n = d(t.group, null);
                            return this.m_groupBuffer[e] = n, n && (n.m_firstIndex < n.m_lastIndex ? this.RotateBuffer(n.m_firstIndex, n.m_lastIndex, e) : n.m_firstIndex = e, n.m_lastIndex = e + 1), this.SetParticleFlags(e, d(t.flags, 0)), e
                        }
                        GetParticleHandleFromIndex(t) {
                            this.m_handleIndexBuffer.data = this.RequestBuffer(this.m_handleIndexBuffer.data);
                            let e = this.m_handleIndexBuffer.data[t];
                            return e || ((e = new iD).SetIndex(t), this.m_handleIndexBuffer.data[t] = e, e)
                        }
                        DestroyParticle(e) {
                            let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (!this.m_flagsBuffer.data) throw Error();
                            let s = t.b2ParticleFlag.b2_zombieParticle;
                            i && (s |= t.b2ParticleFlag.b2_destructionListenerParticle), this.SetParticleFlags(e, this.m_flagsBuffer.data[e] | s)
                        }
                        DestroyOldestParticle(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                i = this.GetParticleCount();
                            if (!this.m_indexByExpirationTimeBuffer.data || !this.m_expirationTimeBuffer.data) throw Error();
                            let s = this.m_indexByExpirationTimeBuffer.data[i - (t + 1)],
                                r = this.m_indexByExpirationTimeBuffer.data[t];
                            this.DestroyParticle(this.m_expirationTimeBuffer.data[s] > 0 ? s : r, e)
                        }
                        DestroyParticlesInShape(t, e) {
                            let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                s = iK.DestroyParticlesInShape_s_aabb;
                            if (this.m_world.IsLocked()) throw Error();
                            let r = new iK.DestroyParticlesInShapeCallback(this, t, e, i);
                            return t.ComputeAABB(s, e, 0), this.m_world.QueryAABB(r, s), r.Destroyed()
                        }
                        CreateParticleGroup(t) {
                            let e = iK.CreateParticleGroup_s_transform;
                            if (this.m_world.IsLocked()) throw Error();
                            e.SetPositionAngle(d(t.position, L.ZERO), d(t.angle, 0));
                            let i = this.m_count;
                            if (t.shape && this.CreateParticlesWithShapeForGroup(t.shape, t, e), t.shapes && this.CreateParticlesWithShapesForGroup(t.shapes, d(t.shapeCount, t.shapes.length), t, e), t.positionData) {
                                let i = d(t.particleCount, t.positionData.length);
                                for (let s = 0; s < i; s++) {
                                    let i = t.positionData[s];
                                    this.CreateParticleForGroup(t, e, i)
                                }
                            }
                            let s = this.m_count,
                                r = new iT(this);
                            r.m_firstIndex = i, r.m_lastIndex = s, r.m_strength = d(t.strength, 1), r.m_userData = t.userData, r.m_transform.Copy(e), r.m_prev = null, r.m_next = this.m_groupList, this.m_groupList && (this.m_groupList.m_prev = r), this.m_groupList = r, ++this.m_groupCount;
                            for (let t = i; t < s; t++) this.m_groupBuffer[t] = r;
                            this.SetGroupFlags(r, d(t.groupFlags, 0));
                            let o = new iK.ConnectionFilter;
                            return this.UpdateContacts(!0), this.UpdatePairsAndTriads(i, s, o), t.group && (this.JoinParticleGroups(t.group, r), r = t.group), r
                        }
                        JoinParticleGroups(t, e) {
                            if (this.m_world.IsLocked()) throw Error();
                            this.RotateBuffer(e.m_firstIndex, e.m_lastIndex, this.m_count), this.RotateBuffer(t.m_firstIndex, t.m_lastIndex, e.m_firstIndex);
                            let i = new iK.JoinParticleGroupsFilter(e.m_firstIndex);
                            this.UpdateContacts(!0), this.UpdatePairsAndTriads(t.m_firstIndex, e.m_lastIndex, i);
                            for (let i = e.m_firstIndex; i < e.m_lastIndex; i++) this.m_groupBuffer[i] = t;
                            let s = t.m_groupFlags | e.m_groupFlags;
                            this.SetGroupFlags(t, s), t.m_lastIndex = e.m_lastIndex, e.m_firstIndex = e.m_lastIndex, this.DestroyParticleGroup(e)
                        }
                        SplitParticleGroup(t) {
                            this.UpdateContacts(!0);
                            let e = A(t.GetParticleCount(), t => new iK.ParticleListNode);
                            iK.InitializeParticleLists(t, e), this.MergeParticleListsInContact(t, e);
                            let i = iK.FindLongestParticleList(t, e);
                            this.MergeZombieParticleListNodes(t, e, i), this.CreateParticleGroupsFromParticleList(t, e, i), this.UpdatePairsAndTriadsWithParticleList(t, e)
                        }
                        GetParticleGroupList() {
                            return this.m_groupList
                        }
                        GetParticleGroupCount() {
                            return this.m_groupCount
                        }
                        GetParticleCount() {
                            return this.m_count
                        }
                        GetMaxParticleCount() {
                            return this.m_def.maxCount
                        }
                        SetMaxParticleCount(t) {
                            this.m_def.maxCount = t
                        }
                        GetAllParticleFlags() {
                            return this.m_allParticleFlags
                        }
                        GetAllGroupFlags() {
                            return this.m_allGroupFlags
                        }
                        SetPaused(t) {
                            this.m_paused = t
                        }
                        GetPaused() {
                            return this.m_paused
                        }
                        SetDensity(t) {
                            this.m_def.density = t, this.m_inverseDensity = 1 / this.m_def.density
                        }
                        GetDensity() {
                            return this.m_def.density
                        }
                        SetGravityScale(t) {
                            this.m_def.gravityScale = t
                        }
                        GetGravityScale() {
                            return this.m_def.gravityScale
                        }
                        SetDamping(t) {
                            this.m_def.dampingStrength = t
                        }
                        GetDamping() {
                            return this.m_def.dampingStrength
                        }
                        SetStaticPressureIterations(t) {
                            this.m_def.staticPressureIterations = t
                        }
                        GetStaticPressureIterations() {
                            return this.m_def.staticPressureIterations
                        }
                        SetRadius(t) {
                            this.m_particleDiameter = 2 * t, this.m_squaredDiameter = this.m_particleDiameter * this.m_particleDiameter, this.m_inverseDiameter = 1 / this.m_particleDiameter
                        }
                        GetRadius() {
                            return this.m_particleDiameter / 2
                        }
                        GetPositionBuffer() {
                            if (!this.m_positionBuffer.data) throw Error();
                            return this.m_positionBuffer.data
                        }
                        GetVelocityBuffer() {
                            if (!this.m_velocityBuffer.data) throw Error();
                            return this.m_velocityBuffer.data
                        }
                        GetColorBuffer() {
                            return this.m_colorBuffer.data = this.RequestBuffer(this.m_colorBuffer.data), this.m_colorBuffer.data
                        }
                        GetGroupBuffer() {
                            return this.m_groupBuffer
                        }
                        GetWeightBuffer() {
                            return this.m_weightBuffer
                        }
                        GetUserDataBuffer() {
                            return this.m_userDataBuffer.data = this.RequestBuffer(this.m_userDataBuffer.data), this.m_userDataBuffer.data
                        }
                        GetFlagsBuffer() {
                            if (!this.m_flagsBuffer.data) throw Error();
                            return this.m_flagsBuffer.data
                        }
                        SetParticleFlags(e, i) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            this.m_flagsBuffer.data[e] & ~i && (this.m_needsUpdateAllParticleFlags = !0), ~this.m_allParticleFlags & i && (i & t.b2ParticleFlag.b2_tensileParticle && (this.m_accumulation2Buffer = this.RequestBuffer(this.m_accumulation2Buffer)), i & t.b2ParticleFlag.b2_colorMixingParticle && (this.m_colorBuffer.data = this.RequestBuffer(this.m_colorBuffer.data)), this.m_allParticleFlags |= i), this.m_flagsBuffer.data[e] = i
                        }
                        GetParticleFlags(t) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            return this.m_flagsBuffer.data[t]
                        }
                        SetFlagsBuffer(t, e) {
                            this.SetUserOverridableBuffer(this.m_flagsBuffer, t, e)
                        }
                        SetPositionBuffer(t, e) {
                            this.SetUserOverridableBuffer(this.m_positionBuffer, t, e)
                        }
                        SetVelocityBuffer(t, e) {
                            this.SetUserOverridableBuffer(this.m_velocityBuffer, t, e)
                        }
                        SetColorBuffer(t, e) {
                            this.SetUserOverridableBuffer(this.m_colorBuffer, t, e)
                        }
                        SetUserDataBuffer(t, e) {
                            this.SetUserOverridableBuffer(this.m_userDataBuffer, t, e)
                        }
                        GetContacts() {
                            return this.m_contactBuffer.data
                        }
                        GetContactCount() {
                            return this.m_contactBuffer.count
                        }
                        GetBodyContacts() {
                            return this.m_bodyContactBuffer.data
                        }
                        GetBodyContactCount() {
                            return this.m_bodyContactBuffer.count
                        }
                        GetPairs() {
                            return this.m_pairBuffer.data
                        }
                        GetPairCount() {
                            return this.m_pairBuffer.count
                        }
                        GetTriads() {
                            return this.m_triadBuffer.data
                        }
                        GetTriadCount() {
                            return this.m_triadBuffer.count
                        }
                        SetStuckThreshold(t) {
                            this.m_stuckThreshold = t, t > 0 && (this.m_lastBodyContactStepBuffer.data = this.RequestBuffer(this.m_lastBodyContactStepBuffer.data), this.m_bodyContactCountBuffer.data = this.RequestBuffer(this.m_bodyContactCountBuffer.data), this.m_consecutiveContactStepsBuffer.data = this.RequestBuffer(this.m_consecutiveContactStepsBuffer.data))
                        }
                        GetStuckCandidates() {
                            return this.m_stuckParticleBuffer.Data()
                        }
                        GetStuckCandidateCount() {
                            return this.m_stuckParticleBuffer.GetCount()
                        }
                        ComputeCollisionEnergy() {
                            if (!this.m_velocityBuffer.data) throw Error();
                            let t = iK.ComputeCollisionEnergy_s_v,
                                e = this.m_velocityBuffer.data,
                                i = 0;
                            for (let s = 0; s < this.m_contactBuffer.count; s++) {
                                let r = this.m_contactBuffer.data[s],
                                    o = r.indexA,
                                    n = r.indexB,
                                    a = r.normal,
                                    l = L.SubVV(e[n], e[o], t),
                                    m = L.DotVV(l, a);
                                m < 0 && (i += m * m)
                            }
                            return .5 * this.GetParticleMass() * i
                        }
                        SetStrictContactCheck(t) {
                            this.m_def.strictContactCheck = t
                        }
                        GetStrictContactCheck() {
                            return this.m_def.strictContactCheck
                        }
                        SetParticleLifetime(t, e) {
                            let i = null === this.m_indexByExpirationTimeBuffer.data;
                            if (this.m_expirationTimeBuffer.data = this.RequestBuffer(this.m_expirationTimeBuffer.data), this.m_indexByExpirationTimeBuffer.data = this.RequestBuffer(this.m_indexByExpirationTimeBuffer.data), i) {
                                let t = this.GetParticleCount();
                                for (let e = 0; e < t; ++e) this.m_indexByExpirationTimeBuffer.data[e] = e
                            }
                            let s = e / this.m_def.lifetimeGranularity,
                                r = s > 0 ? this.GetQuantizedTimeElapsed() + s : s;
                            r !== this.m_expirationTimeBuffer.data[t] && (this.m_expirationTimeBuffer.data[t] = r, this.m_expirationTimeBufferRequiresSorting = !0)
                        }
                        GetParticleLifetime(t) {
                            return this.ExpirationTimeToLifetime(this.GetExpirationTimeBuffer()[t])
                        }
                        SetDestructionByAge(t) {
                            t && this.GetExpirationTimeBuffer(), this.m_def.destroyByAge = t
                        }
                        GetDestructionByAge() {
                            return this.m_def.destroyByAge
                        }
                        GetExpirationTimeBuffer() {
                            return this.m_expirationTimeBuffer.data = this.RequestBuffer(this.m_expirationTimeBuffer.data), this.m_expirationTimeBuffer.data
                        }
                        ExpirationTimeToLifetime(t) {
                            return (t > 0 ? t - this.GetQuantizedTimeElapsed() : t) * this.m_def.lifetimeGranularity
                        }
                        GetIndexByExpirationTimeBuffer() {
                            if (this.GetParticleCount() ? this.SetParticleLifetime(0, this.GetParticleLifetime(0)) : this.m_indexByExpirationTimeBuffer.data = this.RequestBuffer(this.m_indexByExpirationTimeBuffer.data), !this.m_indexByExpirationTimeBuffer.data) throw Error();
                            return this.m_indexByExpirationTimeBuffer.data
                        }
                        ParticleApplyLinearImpulse(t, e) {
                            this.ApplyLinearImpulse(t, t + 1, e)
                        }
                        ApplyLinearImpulse(t, e, i) {
                            if (!this.m_velocityBuffer.data) throw Error();
                            let s = this.m_velocityBuffer.data,
                                r = (e - t) * this.GetParticleMass(),
                                o = (new L).Copy(i).SelfMul(1 / r);
                            for (let i = t; i < e; i++) s[i].SelfAdd(o)
                        }
                        static IsSignificantForce(t) {
                            return 0 !== t.x || 0 !== t.y
                        }
                        ParticleApplyForce(t, e) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            iK.IsSignificantForce(e) && this.ForceCanBeApplied(this.m_flagsBuffer.data[t]) && (this.PrepareForceBuffer(), this.m_forceBuffer[t].SelfAdd(e))
                        }
                        ApplyForce(t, e, i) {
                            let s = (new L).Copy(i).SelfMul(1 / (e - t));
                            if (iK.IsSignificantForce(s)) {
                                this.PrepareForceBuffer();
                                for (let i = t; i < e; i++) this.m_forceBuffer[i].SelfAdd(s)
                            }
                        }
                        GetNext() {
                            return this.m_next
                        }
                        QueryAABB(t, e) {
                            if (0 === this.m_proxyBuffer.count) return;
                            let i = this.m_proxyBuffer.count,
                                s = ij(this.m_proxyBuffer.data, 0, i, iK.computeTag(this.m_inverseDiameter * e.lowerBound.x, this.m_inverseDiameter * e.lowerBound.y), iK.Proxy.CompareProxyTag),
                                r = iO(this.m_proxyBuffer.data, s, i, iK.computeTag(this.m_inverseDiameter * e.upperBound.x, this.m_inverseDiameter * e.upperBound.y), iK.Proxy.CompareTagProxy);
                            if (!this.m_positionBuffer.data) throw Error();
                            let o = this.m_positionBuffer.data;
                            for (let i = s; i < r; ++i) {
                                let s = this.m_proxyBuffer.data[i].index,
                                    r = o[s];
                                if (e.lowerBound.x < r.x && r.x < e.upperBound.x && e.lowerBound.y < r.y && r.y < e.upperBound.y && !t.ReportParticle(this, s)) break
                            }
                        }
                        QueryShapeAABB(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                                r = iK.QueryShapeAABB_s_aabb;
                            e.ComputeAABB(r, i, s), this.QueryAABB(t, r)
                        }
                        QueryPointAABB(t, e) {
                            let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .008,
                                s = iK.QueryPointAABB_s_aabb;
                            s.lowerBound.Set(e.x - i, e.y - i), s.upperBound.Set(e.x + i, e.y + i), this.QueryAABB(t, s)
                        }
                        RayCast(t, e, i) {
                            let s;
                            let r = iK.RayCast_s_aabb,
                                o = iK.RayCast_s_p,
                                n = iK.RayCast_s_v,
                                a = iK.RayCast_s_n,
                                l = iK.RayCast_s_point;
                            if (0 === this.m_proxyBuffer.count) return;
                            if (!this.m_positionBuffer.data) throw Error();
                            let m = this.m_positionBuffer.data;
                            L.MinV(e, i, r.lowerBound), L.MaxV(e, i, r.upperBound);
                            let h = 1,
                                _ = L.SubVV(i, e, n),
                                u = L.DotVV(_, _),
                                c = this.GetInsideBoundsEnumerator(r);
                            for (;
                                (s = c.GetNext()) >= 0;) {
                                let i = L.SubVV(e, m[s], o),
                                    r = L.DotVV(i, _),
                                    n = r * r - u * (L.DotVV(i, i) - this.m_squaredDiameter);
                                if (n >= 0) {
                                    let o = G(n),
                                        m = (-r - o) / u;
                                    if (m > h || m < 0 && ((m = (-r + o) / u) < 0 || m > h)) continue;
                                    let c = L.AddVMulSV(i, m, _, a);
                                    if (c.Normalize(), (h = V(h, t.ReportParticle(this, s, L.AddVMulSV(e, m, _, l), c, m))) <= 0) break
                                }
                            }
                        }
                        ComputeAABB(t) {
                            let e = this.GetParticleCount();
                            if (t.lowerBound.x = 1e37, t.lowerBound.y = 1e37, t.upperBound.x = -1e37, t.upperBound.y = -1e37, !this.m_positionBuffer.data) throw Error();
                            let i = this.m_positionBuffer.data;
                            for (let s = 0; s < e; s++) {
                                let e = i[s];
                                L.MinV(t.lowerBound, e, t.lowerBound), L.MaxV(t.upperBound, e, t.upperBound)
                            }
                            t.lowerBound.x -= this.m_particleDiameter, t.lowerBound.y -= this.m_particleDiameter, t.upperBound.x += this.m_particleDiameter, t.upperBound.y += this.m_particleDiameter
                        }
                        FreeBuffer(t, e) {
                            null !== t && (t.length = 0)
                        }
                        FreeUserOverridableBuffer(t) {
                            0 === t.userSuppliedCapacity && this.FreeBuffer(t.data, this.m_internalAllocatedCapacity)
                        }
                        ReallocateBuffer3(t, e, i) {
                            if (i <= e) throw Error();
                            let s = t ? t.slice() : [];
                            return s.length = i, s
                        }
                        ReallocateBuffer5(t, e, i, s, r) {
                            if (s <= i || e && !(s <= e)) throw Error();
                            return r && !t || e || (t = this.ReallocateBuffer3(t, i, s)), t
                        }
                        ReallocateBuffer4(t, e, i, s) {
                            return this.ReallocateBuffer5(t.data, t.userSuppliedCapacity, e, i, s)
                        }
                        RequestBuffer(t) {
                            return t || (0 === this.m_internalAllocatedCapacity && this.ReallocateInternalAllocatedBuffers(256), (t = []).length = this.m_internalAllocatedCapacity), t
                        }
                        ReallocateHandleBuffers(t) {
                            this.m_handleIndexBuffer.data = this.ReallocateBuffer4(this.m_handleIndexBuffer, this.m_internalAllocatedCapacity, t, !0)
                        }
                        ReallocateInternalAllocatedBuffers(t) {
                            function e(t, e) {
                                return e && t > e ? e : t
                            }
                            if (t = e(t, this.m_def.maxCount), t = e(t, this.m_flagsBuffer.userSuppliedCapacity), t = e(t, this.m_positionBuffer.userSuppliedCapacity), t = e(t, this.m_velocityBuffer.userSuppliedCapacity), t = e(t, this.m_colorBuffer.userSuppliedCapacity), t = e(t, this.m_userDataBuffer.userSuppliedCapacity), this.m_internalAllocatedCapacity < t) {
                                this.ReallocateHandleBuffers(t), this.m_flagsBuffer.data = this.ReallocateBuffer4(this.m_flagsBuffer, this.m_internalAllocatedCapacity, t, !1);
                                let e = this.m_stuckThreshold > 0;
                                this.m_lastBodyContactStepBuffer.data = this.ReallocateBuffer4(this.m_lastBodyContactStepBuffer, this.m_internalAllocatedCapacity, t, e), this.m_bodyContactCountBuffer.data = this.ReallocateBuffer4(this.m_bodyContactCountBuffer, this.m_internalAllocatedCapacity, t, e), this.m_consecutiveContactStepsBuffer.data = this.ReallocateBuffer4(this.m_consecutiveContactStepsBuffer, this.m_internalAllocatedCapacity, t, e), this.m_positionBuffer.data = this.ReallocateBuffer4(this.m_positionBuffer, this.m_internalAllocatedCapacity, t, !1), this.m_velocityBuffer.data = this.ReallocateBuffer4(this.m_velocityBuffer, this.m_internalAllocatedCapacity, t, !1), this.m_forceBuffer = this.ReallocateBuffer5(this.m_forceBuffer, 0, this.m_internalAllocatedCapacity, t, !1), this.m_weightBuffer = this.ReallocateBuffer5(this.m_weightBuffer, 0, this.m_internalAllocatedCapacity, t, !1), this.m_staticPressureBuffer = this.ReallocateBuffer5(this.m_staticPressureBuffer, 0, this.m_internalAllocatedCapacity, t, !0), this.m_accumulationBuffer = this.ReallocateBuffer5(this.m_accumulationBuffer, 0, this.m_internalAllocatedCapacity, t, !1), this.m_accumulation2Buffer = this.ReallocateBuffer5(this.m_accumulation2Buffer, 0, this.m_internalAllocatedCapacity, t, !0), this.m_depthBuffer = this.ReallocateBuffer5(this.m_depthBuffer, 0, this.m_internalAllocatedCapacity, t, !0), this.m_colorBuffer.data = this.ReallocateBuffer4(this.m_colorBuffer, this.m_internalAllocatedCapacity, t, !0), this.m_groupBuffer = this.ReallocateBuffer5(this.m_groupBuffer, 0, this.m_internalAllocatedCapacity, t, !1), this.m_userDataBuffer.data = this.ReallocateBuffer4(this.m_userDataBuffer, this.m_internalAllocatedCapacity, t, !0), this.m_expirationTimeBuffer.data = this.ReallocateBuffer4(this.m_expirationTimeBuffer, this.m_internalAllocatedCapacity, t, !0), this.m_indexByExpirationTimeBuffer.data = this.ReallocateBuffer4(this.m_indexByExpirationTimeBuffer, this.m_internalAllocatedCapacity, t, !1), this.m_internalAllocatedCapacity = t
                            }
                        }
                        CreateParticleForGroup(t, e, i) {
                            let s = new iI;
                            s.flags = d(t.flags, 0), J.MulXV(e, i, s.position), L.AddVV(d(t.linearVelocity, L.ZERO), L.CrossSV(d(t.angularVelocity, 0), L.SubVV(s.position, d(t.position, L.ZERO), L.s_t0), L.s_t0), s.velocity), s.color.Copy(d(t.color, O.ZERO)), s.lifetime = d(t.lifetime, 0), s.userData = t.userData, this.CreateParticle(s)
                        }
                        CreateParticlesStrokeShapeForGroup(e, i, s) {
                            let r = iK.CreateParticlesStrokeShapeForGroup_s_edge,
                                o = iK.CreateParticlesStrokeShapeForGroup_s_d,
                                n = iK.CreateParticlesStrokeShapeForGroup_s_p,
                                a = d(i.stride, 0);
                            0 === a && (a = this.GetParticleStride());
                            let l = 0,
                                m = e.GetChildCount();
                            for (let h = 0; h < m; h++) {
                                let m = null;
                                e.GetType() === t.b2ShapeType.e_edgeShape ? m = e : (m = r, e.GetChildEdge(m, h));
                                let _ = L.SubVV(m.m_vertex2, m.m_vertex1, o),
                                    u = _.Length();
                                for (; l < u;) {
                                    let t = L.AddVMulSV(m.m_vertex1, l / u, _, n);
                                    this.CreateParticleForGroup(i, s, t), l += a
                                }
                                l -= u
                            }
                        }
                        CreateParticlesFillShapeForGroup(t, e, i) {
                            let s = iK.CreateParticlesFillShapeForGroup_s_aabb,
                                r = iK.CreateParticlesFillShapeForGroup_s_p,
                                o = d(e.stride, 0);
                            0 === o && (o = this.GetParticleStride());
                            let n = J.IDENTITY;
                            t.ComputeAABB(s, n, 0);
                            for (let a = Math.floor(s.lowerBound.y / o) * o; a < s.upperBound.y; a += o)
                                for (let l = Math.floor(s.lowerBound.x / o) * o; l < s.upperBound.x; l += o) {
                                    let s = r.Set(l, a);
                                    t.TestPoint(n, s) && this.CreateParticleForGroup(e, i, s)
                                }
                        }
                        CreateParticlesWithShapeForGroup(e, i, s) {
                            switch (e.GetType()) {
                                case t.b2ShapeType.e_edgeShape:
                                case t.b2ShapeType.e_chainShape:
                                    this.CreateParticlesStrokeShapeForGroup(e, i, s);
                                    break;
                                case t.b2ShapeType.e_polygonShape:
                                case t.b2ShapeType.e_circleShape:
                                    this.CreateParticlesFillShapeForGroup(e, i, s)
                            }
                        }
                        CreateParticlesWithShapesForGroup(t, e, i, s) {
                            let r = new iK.CompositeShape(t, e);
                            this.CreateParticlesFillShapeForGroup(r, i, s)
                        }
                        CloneParticle(t, e) {
                            let i = new iI;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            i.flags = this.m_flagsBuffer.data[t], i.position.Copy(this.m_positionBuffer.data[t]), i.velocity.Copy(this.m_velocityBuffer.data[t]), this.m_colorBuffer.data && i.color.Copy(this.m_colorBuffer.data[t]), this.m_userDataBuffer.data && (i.userData = this.m_userDataBuffer.data[t]), i.group = e;
                            let s = this.CreateParticle(i);
                            if (this.m_handleIndexBuffer.data) {
                                let e = this.m_handleIndexBuffer.data[t];
                                e && e.SetIndex(s), this.m_handleIndexBuffer.data[s] = e, this.m_handleIndexBuffer.data[t] = null
                            }
                            return this.m_lastBodyContactStepBuffer.data && (this.m_lastBodyContactStepBuffer.data[s] = this.m_lastBodyContactStepBuffer.data[t]), this.m_bodyContactCountBuffer.data && (this.m_bodyContactCountBuffer.data[s] = this.m_bodyContactCountBuffer.data[t]), this.m_consecutiveContactStepsBuffer.data && (this.m_consecutiveContactStepsBuffer.data[s] = this.m_consecutiveContactStepsBuffer.data[t]), this.m_hasForce && this.m_forceBuffer[s].Copy(this.m_forceBuffer[t]), this.m_staticPressureBuffer && (this.m_staticPressureBuffer[s] = this.m_staticPressureBuffer[t]), this.m_depthBuffer && (this.m_depthBuffer[s] = this.m_depthBuffer[t]), this.m_expirationTimeBuffer.data && (this.m_expirationTimeBuffer.data[s] = this.m_expirationTimeBuffer.data[t]), s
                        }
                        DestroyParticlesInGroup(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            for (let i = t.m_firstIndex; i < t.m_lastIndex; i++) this.DestroyParticle(i, e)
                        }
                        DestroyParticleGroup(t) {
                            this.m_world.m_destructionListener && this.m_world.m_destructionListener.SayGoodbyeParticleGroup(t), this.SetGroupFlags(t, 0);
                            for (let e = t.m_firstIndex; e < t.m_lastIndex; e++) this.m_groupBuffer[e] = null;
                            t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t === this.m_groupList && (this.m_groupList = t.m_next), --this.m_groupCount
                        }
                        static ParticleCanBeConnected(e, i) {
                            return 0 != (e & (t.b2ParticleFlag.b2_wallParticle | t.b2ParticleFlag.b2_springParticle | t.b2ParticleFlag.b2_elasticParticle)) || null !== i && 0 != (i.GetGroupFlags() & t.b2ParticleGroupFlag.b2_rigidParticleGroup)
                        }
                        UpdatePairsAndTriads(e, i, s) {
                            let r = iK.UpdatePairsAndTriads_s_dab,
                                o = iK.UpdatePairsAndTriads_s_dbc,
                                n = iK.UpdatePairsAndTriads_s_dca;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let a = this.m_positionBuffer.data,
                                l = 0;
                            for (let t = e; t < i; t++) l |= this.m_flagsBuffer.data[t];
                            if (l & iK.k_pairFlags)
                                for (let r = 0; r < this.m_contactBuffer.count; r++) {
                                    let o = this.m_contactBuffer.data[r],
                                        n = o.indexA,
                                        l = o.indexB,
                                        m = this.m_flagsBuffer.data[n],
                                        h = this.m_flagsBuffer.data[l],
                                        _ = this.m_groupBuffer[n],
                                        u = this.m_groupBuffer[l];
                                    if (n >= e && n < i && l >= e && l < i && !((m | h) & t.b2ParticleFlag.b2_zombieParticle) && (m | h) & iK.k_pairFlags && (s.IsNecessary(n) || s.IsNecessary(l)) && iK.ParticleCanBeConnected(m, _) && iK.ParticleCanBeConnected(h, u) && s.ShouldCreatePair(n, l)) {
                                        let t = this.m_pairBuffer.data[this.m_pairBuffer.Append()];
                                        t.indexA = n, t.indexB = l, t.flags = o.flags, t.strength = V(_ ? _.m_strength : 1, u ? u.m_strength : 1), t.distance = L.DistanceVV(a[n], a[l])
                                    }
                                    iE(this.m_pairBuffer.data, 0, this.m_pairBuffer.count, iK.ComparePairIndices), this.m_pairBuffer.Unique(iK.MatchPairIndices)
                                }
                            if (l & iK.k_triadFlags) {
                                let l = new iR(i - e);
                                for (let r = e; r < i; r++) {
                                    let e = this.m_flagsBuffer.data[r],
                                        i = this.m_groupBuffer[r];
                                    e & t.b2ParticleFlag.b2_zombieParticle || !iK.ParticleCanBeConnected(e, i) || l.AddGenerator(a[r], r, s.IsNecessary(r))
                                }
                                let m = this.GetParticleStride();
                                l.Generate(m / 2, 2 * m);
                                let h = this;
                                l.GetNodes((t, e, i) => {
                                    if (!h.m_flagsBuffer.data) throw Error();
                                    let l = h.m_flagsBuffer.data[t],
                                        m = h.m_flagsBuffer.data[e],
                                        _ = h.m_flagsBuffer.data[i];
                                    if ((l | m | _) & iK.k_triadFlags && s.ShouldCreateTriad(t, e, i)) {
                                        let s = a[t],
                                            u = a[e],
                                            c = a[i],
                                            d = L.SubVV(s, u, r),
                                            p = L.SubVV(u, c, o),
                                            f = L.SubVV(c, s, n),
                                            y = 4 * h.m_squaredDiameter;
                                        if (L.DotVV(d, d) > y || L.DotVV(p, p) > y || L.DotVV(f, f) > y) return;
                                        let x = h.m_groupBuffer[t],
                                            B = h.m_groupBuffer[e],
                                            S = h.m_groupBuffer[i],
                                            b = h.m_triadBuffer.data[h.m_triadBuffer.Append()];
                                        b.indexA = t, b.indexB = e, b.indexC = i, b.flags = l | m | _, b.strength = V(V(x ? x.m_strength : 1, B ? B.m_strength : 1), S ? S.m_strength : 1);
                                        let A = (s.x + u.x + c.x) / 3,
                                            C = (s.y + u.y + c.y) / 3;
                                        b.pa.x = s.x - A, b.pa.y = s.y - C, b.pb.x = u.x - A, b.pb.y = u.y - C, b.pc.x = c.x - A, b.pc.y = c.y - C, b.ka = -L.DotVV(f, d), b.kb = -L.DotVV(d, p), b.kc = -L.DotVV(p, f), b.s = L.CrossVV(s, u) + L.CrossVV(u, c) + L.CrossVV(c, s)
                                    }
                                }), iE(this.m_triadBuffer.data, 0, this.m_triadBuffer.count, iK.CompareTriadIndices), this.m_triadBuffer.Unique(iK.MatchTriadIndices)
                            }
                        }
                        UpdatePairsAndTriadsWithReactiveParticles() {
                            let e = new iK.ReactiveFilter(this.m_flagsBuffer);
                            if (this.UpdatePairsAndTriads(0, this.m_count, e), !this.m_flagsBuffer.data) throw Error();
                            for (let e = 0; e < this.m_count; e++) this.m_flagsBuffer.data[e] &= ~t.b2ParticleFlag.b2_reactiveParticle;
                            this.m_allParticleFlags &= ~t.b2ParticleFlag.b2_reactiveParticle
                        }
                        static ComparePairIndices(t, e) {
                            let i = t.indexA - e.indexA;
                            return 0 !== i ? i < 0 : t.indexB < e.indexB
                        }
                        static MatchPairIndices(t, e) {
                            return t.indexA === e.indexA && t.indexB === e.indexB
                        }
                        static CompareTriadIndices(t, e) {
                            let i = t.indexA - e.indexA;
                            if (0 !== i) return i < 0;
                            let s = t.indexB - e.indexB;
                            return 0 !== s ? s < 0 : t.indexC < e.indexC
                        }
                        static MatchTriadIndices(t, e) {
                            return t.indexA === e.indexA && t.indexB === e.indexB && t.indexC === e.indexC
                        }
                        static InitializeParticleLists(t, e) {
                            let i = t.GetBufferIndex(),
                                s = t.GetParticleCount();
                            for (let t = 0; t < s; t++) {
                                let s = e[t];
                                s.list = s, s.next = null, s.count = 1, s.index = t + i
                            }
                        }
                        MergeParticleListsInContact(t, e) {
                            let i = t.GetBufferIndex();
                            for (let s = 0; s < this.m_contactBuffer.count; s++) {
                                let r = this.m_contactBuffer.data[s],
                                    o = r.indexA,
                                    n = r.indexB;
                                if (!t.ContainsParticle(o) || !t.ContainsParticle(n)) continue;
                                let a = e[o - i].list,
                                    l = e[n - i].list;
                                if (a !== l) {
                                    if (a.count < l.count) {
                                        let t = a;
                                        a = l, l = t
                                    }
                                    iK.MergeParticleLists(a, l)
                                }
                            }
                        }
                        static MergeParticleLists(t, e) {
                            for (let i = e;;) {
                                i.list = t;
                                let e = i.next;
                                if (!e) {
                                    i.next = t.next;
                                    break
                                }
                                i = e
                            }
                            t.next = e, t.count += e.count, e.count = 0
                        }
                        static FindLongestParticleList(t, e) {
                            let i = t.GetParticleCount(),
                                s = e[0];
                            for (let t = 0; t < i; t++) {
                                let i = e[t];
                                s.count < i.count && (s = i)
                            }
                            return s
                        }
                        MergeZombieParticleListNodes(e, i, s) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            let r = e.GetParticleCount();
                            for (let e = 0; e < r; e++) {
                                let r = i[e];
                                r !== s && this.m_flagsBuffer.data[r.index] & t.b2ParticleFlag.b2_zombieParticle && iK.MergeParticleListAndNode(s, r)
                            }
                        }
                        static MergeParticleListAndNode(t, e) {
                            e.list = t, e.next = t.next, t.next = e, t.count++, e.count = 0
                        }
                        CreateParticleGroupsFromParticleList(e, i, s) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            let r = e.GetParticleCount(),
                                o = new iF;
                            o.groupFlags = e.GetGroupFlags(), o.userData = e.GetUserData();
                            for (let e = 0; e < r; e++) {
                                let r = i[e];
                                if (!r.count || r === s) continue;
                                let n = this.CreateParticleGroup(o);
                                for (let e = r; e; e = e.next) {
                                    let i = e.index,
                                        s = this.CloneParticle(i, n);
                                    this.m_flagsBuffer.data[i] |= t.b2ParticleFlag.b2_zombieParticle, e.index = s
                                }
                            }
                        }
                        UpdatePairsAndTriadsWithParticleList(t, e) {
                            let i = t.GetBufferIndex();
                            for (let s = 0; s < this.m_pairBuffer.count; s++) {
                                let r = this.m_pairBuffer.data[s],
                                    o = r.indexA,
                                    n = r.indexB;
                                t.ContainsParticle(o) && (r.indexA = e[o - i].index), t.ContainsParticle(n) && (r.indexB = e[n - i].index)
                            }
                            for (let s = 0; s < this.m_triadBuffer.count; s++) {
                                let r = this.m_triadBuffer.data[s],
                                    o = r.indexA,
                                    n = r.indexB,
                                    a = r.indexC;
                                t.ContainsParticle(o) && (r.indexA = e[o - i].index), t.ContainsParticle(n) && (r.indexB = e[n - i].index), t.ContainsParticle(a) && (r.indexC = e[a - i].index)
                            }
                        }
                        ComputeDepth() {
                            let e = [],
                                i = 0;
                            for (let s = 0; s < this.m_contactBuffer.count; s++) {
                                let r = this.m_contactBuffer.data[s],
                                    o = r.indexA,
                                    n = r.indexB,
                                    a = this.m_groupBuffer[o],
                                    l = this.m_groupBuffer[n];
                                a && a === l && a.m_groupFlags & t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth && (e[i++] = r)
                            }
                            let s = [],
                                r = 0;
                            for (let e = this.m_groupList; e; e = e.GetNext())
                                if (e.m_groupFlags & t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth) {
                                    s[r++] = e, this.SetGroupFlags(e, e.m_groupFlags & ~t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth);
                                    for (let t = e.m_firstIndex; t < e.m_lastIndex; t++) this.m_accumulationBuffer[t] = 0
                                }
                            for (let t = 0; t < i; t++) {
                                let i = e[t],
                                    s = i.indexA,
                                    r = i.indexB,
                                    o = i.weight;
                                this.m_accumulationBuffer[s] += o, this.m_accumulationBuffer[r] += o
                            }
                            for (let t = 0; t < r; t++) {
                                let e = s[t];
                                for (let t = e.m_firstIndex; t < e.m_lastIndex; t++) {
                                    let e = this.m_accumulationBuffer[t];
                                    this.m_depthBuffer[t] = e < .8 ? 0 : 1e37
                                }
                            }
                            let o = G(this.m_count) >> 0;
                            for (let t = 0; t < o; t++) {
                                let t = !1;
                                for (let s = 0; s < i; s++) {
                                    let i = e[s],
                                        r = i.indexA,
                                        o = i.indexB,
                                        n = 1 - i.weight,
                                        a = this.m_depthBuffer[r],
                                        l = this.m_depthBuffer[o],
                                        m = l + n,
                                        h = a + n;
                                    a > m && (this.m_depthBuffer[r] = m, t = !0), l > h && (this.m_depthBuffer[o] = h, t = !0)
                                }
                                if (!t) break
                            }
                            for (let t = 0; t < r; t++) {
                                let e = s[t];
                                for (let t = e.m_firstIndex; t < e.m_lastIndex; t++) this.m_depthBuffer[t] < 1e37 ? this.m_depthBuffer[t] *= this.m_particleDiameter : this.m_depthBuffer[t] = 0
                            }
                        }
                        GetInsideBoundsEnumerator(t) {
                            let e = iK.computeTag(this.m_inverseDiameter * t.lowerBound.x - 1, this.m_inverseDiameter * t.lowerBound.y - 1),
                                i = iK.computeTag(this.m_inverseDiameter * t.upperBound.x + 1, this.m_inverseDiameter * t.upperBound.y + 1),
                                s = this.m_proxyBuffer.count,
                                r = ij(this.m_proxyBuffer.data, 0, s, e, iK.Proxy.CompareProxyTag),
                                o = iO(this.m_proxyBuffer.data, 0, s, i, iK.Proxy.CompareTagProxy);
                            return new iK.InsideBoundsEnumerator(this, e, i, r, o)
                        }
                        UpdateAllParticleFlags() {
                            if (!this.m_flagsBuffer.data) throw Error();
                            this.m_allParticleFlags = 0;
                            for (let t = 0; t < this.m_count; t++) this.m_allParticleFlags |= this.m_flagsBuffer.data[t];
                            this.m_needsUpdateAllParticleFlags = !1
                        }
                        UpdateAllGroupFlags() {
                            this.m_allGroupFlags = 0;
                            for (let t = this.m_groupList; t; t = t.GetNext()) this.m_allGroupFlags |= t.m_groupFlags;
                            this.m_needsUpdateAllGroupFlags = !1
                        }
                        AddContact(t, e, i) {
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data) throw Error();
                            let s = iK.AddContact_s_d,
                                r = this.m_positionBuffer.data,
                                o = L.SubVV(r[e], r[t], s),
                                n = L.DotVV(o, o);
                            if (n < this.m_squaredDiameter) {
                                let i = I(n);
                                isFinite(i) || (i = 198177537e11);
                                let s = this.m_contactBuffer.data[this.m_contactBuffer.Append()];
                                s.indexA = t, s.indexB = e, s.flags = this.m_flagsBuffer.data[t] | this.m_flagsBuffer.data[e], s.weight = 1 - n * i * this.m_inverseDiameter, L.MulSV(i, o, s.normal)
                            }
                        }
                        FindContacts_Reference(t) {
                            let e = this.m_proxyBuffer.count;
                            this.m_contactBuffer.count = 0;
                            for (let t = 0, i = 0; t < e; t++) {
                                let s = iK.computeRelativeTag(this.m_proxyBuffer.data[t].tag, 1, 0);
                                for (let i = t + 1; i < e && !(s < this.m_proxyBuffer.data[i].tag); i++) this.AddContact(this.m_proxyBuffer.data[t].index, this.m_proxyBuffer.data[i].index, this.m_contactBuffer);
                                let r = iK.computeRelativeTag(this.m_proxyBuffer.data[t].tag, -1, 1);
                                for (; i < e && !(r <= this.m_proxyBuffer.data[i].tag); i++);
                                let o = iK.computeRelativeTag(this.m_proxyBuffer.data[t].tag, 1, 1);
                                for (let s = i; s < e && !(o < this.m_proxyBuffer.data[s].tag); s++) this.AddContact(this.m_proxyBuffer.data[t].index, this.m_proxyBuffer.data[s].index, this.m_contactBuffer)
                            }
                        }
                        FindContacts(t) {
                            this.FindContacts_Reference(t)
                        }
                        UpdateProxies_Reference(t) {
                            if (!this.m_positionBuffer.data) throw Error();
                            let e = this.m_positionBuffer.data,
                                i = this.m_inverseDiameter;
                            for (let t = 0; t < this.m_proxyBuffer.count; ++t) {
                                let s = this.m_proxyBuffer.data[t],
                                    r = e[s.index];
                                s.tag = iK.computeTag(i * r.x, i * r.y)
                            }
                        }
                        UpdateProxies(t) {
                            this.UpdateProxies_Reference(t)
                        }
                        SortProxies(t) {
                            iz(this.m_proxyBuffer.data, 0, this.m_proxyBuffer.count, iK.Proxy.CompareProxyProxy)
                        }
                        FilterContacts(e) {
                            let i = this.GetParticleContactFilter();
                            if (null === i) return;
                            let s = this;
                            this.m_contactBuffer.RemoveIf(e => 0 != (e.flags & t.b2ParticleFlag.b2_particleContactFilterParticle) && !i.ShouldCollideParticleParticle(s, e.indexA, e.indexB))
                        }
                        NotifyContactListenerPreContact(t) {
                            if (null !== this.GetParticleContactListener()) throw t.Initialize(this.m_contactBuffer, this.m_flagsBuffer), Error()
                        }
                        NotifyContactListenerPostContact(t) {
                            let e = this.GetParticleContactListener();
                            if (null !== e) {
                                for (let t = 0; t < this.m_contactBuffer.count; ++t) {
                                    let i = this.m_contactBuffer.data[t];
                                    e.BeginContactParticleParticle(this, i)
                                }
                                throw Error()
                            }
                        }
                        static b2ParticleContactIsZombie(e) {
                            return (e.flags & t.b2ParticleFlag.b2_zombieParticle) === t.b2ParticleFlag.b2_zombieParticle
                        }
                        UpdateContacts(t) {
                            this.UpdateProxies(this.m_proxyBuffer), this.SortProxies(this.m_proxyBuffer);
                            let e = new iK.b2ParticlePairSet;
                            this.NotifyContactListenerPreContact(e), this.FindContacts(this.m_contactBuffer), this.FilterContacts(this.m_contactBuffer), this.NotifyContactListenerPostContact(e), t && this.m_contactBuffer.RemoveIf(iK.b2ParticleContactIsZombie)
                        }
                        NotifyBodyContactListenerPreContact(t) {
                            if (null !== this.GetFixtureContactListener()) throw t.Initialize(this.m_bodyContactBuffer, this.m_flagsBuffer), Error()
                        }
                        NotifyBodyContactListenerPostContact(t) {
                            let e = this.GetFixtureContactListener();
                            if (null !== e) {
                                for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                    let i = this.m_bodyContactBuffer.data[t];
                                    e.BeginContactFixtureParticle(this, i)
                                }
                                throw Error()
                            }
                        }
                        UpdateBodyContacts() {
                            let t = iK.UpdateBodyContacts_s_aabb,
                                e = new iK.FixtureParticleSet;
                            if (this.NotifyBodyContactListenerPreContact(e), this.m_stuckThreshold > 0) {
                                if (!this.m_bodyContactCountBuffer.data || !this.m_lastBodyContactStepBuffer.data || !this.m_consecutiveContactStepsBuffer.data) throw Error();
                                let t = this.GetParticleCount();
                                for (let e = 0; e < t; e++) this.m_bodyContactCountBuffer.data[e] = 0, this.m_timestamp > this.m_lastBodyContactStepBuffer.data[e] + 1 && (this.m_consecutiveContactStepsBuffer.data[e] = 0)
                            }
                            this.m_bodyContactBuffer.SetCount(0), this.m_stuckParticleBuffer.SetCount(0), this.ComputeAABB(t);
                            let i = new iK.UpdateBodyContactsCallback(this, this.GetFixtureContactFilter());
                            this.m_world.QueryAABB(i, t), this.m_def.strictContactCheck && this.RemoveSpuriousBodyContacts(), this.NotifyBodyContactListenerPostContact(e)
                        }
                        Solve(e) {
                            let i = iK.Solve_s_subStep;
                            if (0 !== this.m_count && (this.m_expirationTimeBuffer.data && this.SolveLifetimes(e), this.m_allParticleFlags & t.b2ParticleFlag.b2_zombieParticle && this.SolveZombie(), this.m_needsUpdateAllParticleFlags && this.UpdateAllParticleFlags(), this.m_needsUpdateAllGroupFlags && this.UpdateAllGroupFlags(), !this.m_paused))
                                for (this.m_iterationIndex = 0; this.m_iterationIndex < e.particleIterations; this.m_iterationIndex++) {
                                    ++this.m_timestamp;
                                    let s = i.Copy(e);
                                    if (s.dt /= e.particleIterations, s.inv_dt *= e.particleIterations, this.UpdateContacts(!1), this.UpdateBodyContacts(), this.ComputeWeight(), this.m_allGroupFlags & t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth && this.ComputeDepth(), this.m_allParticleFlags & t.b2ParticleFlag.b2_reactiveParticle && this.UpdatePairsAndTriadsWithReactiveParticles(), this.m_hasForce && this.SolveForce(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_viscousParticle && this.SolveViscous(), this.m_allParticleFlags & t.b2ParticleFlag.b2_repulsiveParticle && this.SolveRepulsive(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_powderParticle && this.SolvePowder(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_tensileParticle && this.SolveTensile(s), this.m_allGroupFlags & t.b2ParticleGroupFlag.b2_solidParticleGroup && this.SolveSolid(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_colorMixingParticle && this.SolveColorMixing(), this.SolveGravity(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_staticPressureParticle && this.SolveStaticPressure(s), this.SolvePressure(s), this.SolveDamping(s), this.m_allParticleFlags & iK.k_extraDampingFlags && this.SolveExtraDamping(), this.m_allParticleFlags & t.b2ParticleFlag.b2_elasticParticle && this.SolveElastic(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_springParticle && this.SolveSpring(s), this.LimitVelocity(s), this.m_allGroupFlags & t.b2ParticleGroupFlag.b2_rigidParticleGroup && this.SolveRigidDamping(), this.m_allParticleFlags & t.b2ParticleFlag.b2_barrierParticle && this.SolveBarrier(s), this.SolveCollision(s), this.m_allGroupFlags & t.b2ParticleGroupFlag.b2_rigidParticleGroup && this.SolveRigid(s), this.m_allParticleFlags & t.b2ParticleFlag.b2_wallParticle && this.SolveWall(), !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                                    for (let t = 0; t < this.m_count; t++) this.m_positionBuffer.data[t].SelfMulAdd(s.dt, this.m_velocityBuffer.data[t])
                                }
                        }
                        SolveCollision(t) {
                            let e = iK.SolveCollision_s_aabb;
                            if (!this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let i = this.m_positionBuffer.data,
                                s = this.m_velocityBuffer.data;
                            e.lowerBound.x = 1e37, e.lowerBound.y = 1e37, e.upperBound.x = -1e37, e.upperBound.y = -1e37;
                            for (let r = 0; r < this.m_count; r++) {
                                let o = s[r],
                                    n = i[r],
                                    a = n.x + t.dt * o.x,
                                    l = n.y + t.dt * o.y;
                                e.lowerBound.x = V(e.lowerBound.x, V(n.x, a)), e.lowerBound.y = V(e.lowerBound.y, V(n.y, l)), e.upperBound.x = w(e.upperBound.x, w(n.x, a)), e.upperBound.y = w(e.upperBound.y, w(n.y, l))
                            }
                            let r = new iK.SolveCollisionCallback(this, t);
                            this.m_world.QueryAABB(r, e)
                        }
                        LimitVelocity(t) {
                            if (!this.m_velocityBuffer.data) throw Error();
                            let e = this.m_velocityBuffer.data,
                                i = this.GetCriticalVelocitySquared(t);
                            for (let t = 0; t < this.m_count; t++) {
                                let s = e[t],
                                    r = L.DotVV(s, s);
                                r > i && s.SelfMul(G(i / r))
                            }
                        }
                        SolveGravity(t) {
                            if (!this.m_velocityBuffer.data) throw Error();
                            let e = iK.SolveGravity_s_gravity,
                                i = this.m_velocityBuffer.data,
                                s = L.MulSV(t.dt * this.m_def.gravityScale, this.m_world.GetGravity(), e);
                            for (let t = 0; t < this.m_count; t++) i[t].SelfAdd(s)
                        }
                        SolveBarrier(e) {
                            let i = iK.SolveBarrier_s_aabb,
                                s = iK.SolveBarrier_s_va,
                                r = iK.SolveBarrier_s_vb,
                                o = iK.SolveBarrier_s_pba,
                                n = iK.SolveBarrier_s_vba,
                                a = iK.SolveBarrier_s_vc,
                                l = iK.SolveBarrier_s_pca,
                                m = iK.SolveBarrier_s_vca,
                                h = iK.SolveBarrier_s_qba,
                                _ = iK.SolveBarrier_s_qca,
                                u = iK.SolveBarrier_s_dv,
                                c = iK.SolveBarrier_s_f;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let d = this.m_positionBuffer.data,
                                p = this.m_velocityBuffer.data;
                            for (let t = 0; t < this.m_count; t++) 0 != (this.m_flagsBuffer.data[t] & iK.k_barrierWallFlags) && p[t].SetZero();
                            let f = 2.5 * e.dt,
                                y = this.GetParticleMass();
                            for (let x = 0; x < this.m_pairBuffer.count; x++) {
                                let B = this.m_pairBuffer.data[x];
                                if (B.flags & t.b2ParticleFlag.b2_barrierParticle) {
                                    let t;
                                    let x = B.indexA,
                                        S = B.indexB,
                                        b = d[x],
                                        A = d[S];
                                    L.MinV(b, A, i.lowerBound), L.MaxV(b, A, i.upperBound);
                                    let C = this.m_groupBuffer[x],
                                        g = this.m_groupBuffer[S],
                                        v = this.GetLinearVelocity(C, x, b, s),
                                        V = this.GetLinearVelocity(g, S, A, r),
                                        w = L.SubVV(A, b, o),
                                        M = L.SubVV(V, v, n),
                                        P = this.GetInsideBoundsEnumerator(i);
                                    for (;
                                        (t = P.GetNext()) >= 0;) {
                                        let i = d[t],
                                            s = this.m_groupBuffer[t];
                                        if (C !== s && g !== s) {
                                            let r, o;
                                            let n = this.GetLinearVelocity(s, t, i, a),
                                                d = L.SubVV(i, b, l),
                                                x = L.SubVV(n, v, m),
                                                B = L.CrossVV(M, x),
                                                S = L.CrossVV(w, x) - L.CrossVV(d, M),
                                                A = L.CrossVV(w, d);
                                            if (0 === B) {
                                                if (0 === S || !((o = -A / S) >= 0 && o < f) || (L.AddVMulSV(w, o, M, h), L.AddVMulSV(d, o, x, _), !((r = L.DotVV(h, _) / L.DotVV(h, h)) >= 0 && r <= 1))) continue
                                            } else {
                                                let t = S * S - 4 * A * B;
                                                if (t < 0) continue;
                                                let e = G(t),
                                                    i = (-S - e) / (2 * B),
                                                    s = (-S + e) / (2 * B);
                                                if (i > s) {
                                                    let t = i;
                                                    i = s, s = t
                                                }
                                                if (o = i, L.AddVMulSV(w, o, M, h), L.AddVMulSV(d, o, x, _), r = L.DotVV(h, _) / L.DotVV(h, h), !(o >= 0 && o < f && r >= 0 && r <= 1) && (!((o = s) >= 0 && o < f) || (L.AddVMulSV(w, o, M, h), L.AddVMulSV(d, o, x, _), !((r = L.DotVV(h, _) / L.DotVV(h, h)) >= 0 && r <= 1)))) continue
                                            }
                                            u.x = v.x + r * M.x - n.x, u.y = v.y + r * M.y - n.y;
                                            let C = L.MulSV(y, u, c);
                                            if (s && this.IsRigidGroup(s)) {
                                                let t = s.GetMass(),
                                                    e = s.GetInertia();
                                                t > 0 && s.m_linearVelocity.SelfMulAdd(1 / t, C), e > 0 && (s.m_angularVelocity += L.CrossVV(L.SubVV(i, s.GetCenter(), L.s_t0), C) / e)
                                            } else p[t].SelfAdd(u);
                                            this.ParticleApplyForce(t, C.SelfMul(-e.inv_dt))
                                        }
                                    }
                                }
                            }
                        }
                        SolveStaticPressure(e) {
                            if (!this.m_flagsBuffer.data) throw Error();
                            this.m_staticPressureBuffer = this.RequestBuffer(this.m_staticPressureBuffer);
                            let i = this.GetCriticalPressure(e),
                                s = this.m_def.staticPressureStrength * i,
                                r = .25 * i,
                                o = this.m_def.staticPressureRelaxation;
                            for (let e = 0; e < this.m_def.staticPressureIterations; e++) {
                                for (let t = 0; t < this.m_count; t++) this.m_accumulationBuffer[t] = 0;
                                for (let e = 0; e < this.m_contactBuffer.count; e++) {
                                    let i = this.m_contactBuffer.data[e];
                                    if (i.flags & t.b2ParticleFlag.b2_staticPressureParticle) {
                                        let t = i.indexA,
                                            e = i.indexB,
                                            s = i.weight;
                                        this.m_accumulationBuffer[t] += s * this.m_staticPressureBuffer[e], this.m_accumulationBuffer[e] += s * this.m_staticPressureBuffer[t]
                                    }
                                }
                                for (let e = 0; e < this.m_count; e++) {
                                    let i = this.m_weightBuffer[e];
                                    if (this.m_flagsBuffer.data[e] & t.b2ParticleFlag.b2_staticPressureParticle) {
                                        let t = (this.m_accumulationBuffer[e] + s * (i - 1)) / (i + o);
                                        this.m_staticPressureBuffer[e] = M(t, 0, r)
                                    } else this.m_staticPressureBuffer[e] = 0
                                }
                            }
                        }
                        ComputeWeight() {
                            for (let t = 0; t < this.m_count; t++) this.m_weightBuffer[t] = 0;
                            for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                let e = this.m_bodyContactBuffer.data[t],
                                    i = e.index,
                                    s = e.weight;
                                this.m_weightBuffer[i] += s
                            }
                            for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                let e = this.m_contactBuffer.data[t],
                                    i = e.indexA,
                                    s = e.indexB,
                                    r = e.weight;
                                this.m_weightBuffer[i] += r, this.m_weightBuffer[s] += r
                            }
                        }
                        SolvePressure(e) {
                            let i = iK.SolvePressure_s_f;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let s = this.m_positionBuffer.data,
                                r = this.m_velocityBuffer.data,
                                o = this.GetCriticalPressure(e),
                                n = this.m_def.pressureStrength * o,
                                a = .25 * o;
                            for (let t = 0; t < this.m_count; t++) {
                                let e = n * w(0, this.m_weightBuffer[t] - 1);
                                this.m_accumulationBuffer[t] = V(e, a)
                            }
                            if (this.m_allParticleFlags & iK.k_noPressureFlags)
                                for (let t = 0; t < this.m_count; t++) this.m_flagsBuffer.data[t] & iK.k_noPressureFlags && (this.m_accumulationBuffer[t] = 0);
                            if (this.m_allParticleFlags & t.b2ParticleFlag.b2_staticPressureParticle)
                                for (let e = 0; e < this.m_count; e++) this.m_flagsBuffer.data[e] & t.b2ParticleFlag.b2_staticPressureParticle && (this.m_accumulationBuffer[e] += this.m_staticPressureBuffer[e]);
                            let l = e.dt / (this.m_def.density * this.m_particleDiameter),
                                m = this.GetParticleInvMass();
                            for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                let e = this.m_bodyContactBuffer.data[t],
                                    o = e.index,
                                    a = e.body,
                                    h = e.weight,
                                    _ = e.mass,
                                    u = e.normal,
                                    c = s[o],
                                    d = this.m_accumulationBuffer[o] + n * h,
                                    p = L.MulSV(l * h * _ * d, u, i);
                                r[o].SelfMulSub(m, p), a.ApplyLinearImpulse(p, c, !0)
                            }
                            for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                let e = this.m_contactBuffer.data[t],
                                    s = e.indexA,
                                    o = e.indexB,
                                    n = e.weight,
                                    a = e.normal,
                                    m = this.m_accumulationBuffer[s] + this.m_accumulationBuffer[o],
                                    h = L.MulSV(l * n * m, a, i);
                                r[s].SelfSub(h), r[o].SelfAdd(h)
                            }
                        }
                        SolveDamping(t) {
                            let e = iK.SolveDamping_s_v,
                                i = iK.SolveDamping_s_f;
                            if (!this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let s = this.m_positionBuffer.data,
                                r = this.m_velocityBuffer.data,
                                o = this.m_def.dampingStrength,
                                n = 1 / this.GetCriticalVelocity(t),
                                a = this.GetParticleInvMass();
                            for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                let l = this.m_bodyContactBuffer.data[t],
                                    m = l.index,
                                    h = l.body,
                                    _ = l.weight,
                                    u = l.mass,
                                    c = l.normal,
                                    d = s[m],
                                    p = L.SubVV(h.GetLinearVelocityFromWorldPoint(d, L.s_t0), r[m], e),
                                    f = L.DotVV(p, c);
                                if (f < 0) {
                                    let t = w(o * _, V(-n * f, .5)),
                                        e = L.MulSV(t * u * f, c, i);
                                    r[m].SelfMulAdd(a, e), h.ApplyLinearImpulse(e.SelfNeg(), d, !0)
                                }
                            }
                            for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                let s = this.m_contactBuffer.data[t],
                                    a = s.indexA,
                                    l = s.indexB,
                                    m = s.weight,
                                    h = s.normal,
                                    _ = L.SubVV(r[l], r[a], e),
                                    u = L.DotVV(_, h);
                                if (u < 0) {
                                    let t = w(o * m, V(-n * u, .5)),
                                        e = L.MulSV(t * u, h, i);
                                    r[a].SelfAdd(e), r[l].SelfSub(e)
                                }
                            }
                        }
                        SolveRigidDamping() {
                            let t = iK.SolveRigidDamping_s_t0,
                                e = iK.SolveRigidDamping_s_t1,
                                i = iK.SolveRigidDamping_s_p,
                                s = iK.SolveRigidDamping_s_v,
                                r = [0],
                                o = [0],
                                n = [0],
                                a = [0],
                                l = [0],
                                m = [0];
                            if (!this.m_positionBuffer.data) throw Error();
                            let h = this.m_positionBuffer.data,
                                _ = this.m_def.dampingStrength;
                            for (let i = 0; i < this.m_bodyContactBuffer.count; i++) {
                                let u = this.m_bodyContactBuffer.data[i],
                                    c = u.index,
                                    d = this.m_groupBuffer[c];
                                if (d && this.IsRigidGroup(d)) {
                                    let i = u.body,
                                        p = u.normal,
                                        f = u.weight,
                                        y = h[c],
                                        x = L.SubVV(i.GetLinearVelocityFromWorldPoint(y, t), d.GetLinearVelocityFromWorldPoint(y, e), s),
                                        B = L.DotVV(x, p);
                                    if (B < 0) {
                                        this.InitDampingParameterWithRigidGroupOrParticle(r, o, n, !0, d, c, y, p), this.InitDampingParameter(a, l, m, i.GetMass(), i.GetInertia() - i.GetMass() * i.GetLocalCenter().LengthSquared(), i.GetWorldCenter(), y, p);
                                        let t = _ * V(f, 1) * this.ComputeDampingImpulse(r[0], o[0], n[0], a[0], l[0], m[0], B);
                                        this.ApplyDamping(r[0], o[0], n[0], !0, d, c, t, p), i.ApplyLinearImpulse(L.MulSV(-t, p, L.s_t0), y, !0)
                                    }
                                }
                            }
                            for (let u = 0; u < this.m_contactBuffer.count; u++) {
                                let c = this.m_contactBuffer.data[u],
                                    d = c.indexA,
                                    p = c.indexB,
                                    f = c.normal,
                                    y = c.weight,
                                    x = this.m_groupBuffer[d],
                                    B = this.m_groupBuffer[p],
                                    S = this.IsRigidGroup(x),
                                    b = this.IsRigidGroup(B);
                                if (x !== B && (S || b)) {
                                    let u = L.MidVV(h[d], h[p], i),
                                        c = L.SubVV(this.GetLinearVelocity(B, p, u, t), this.GetLinearVelocity(x, d, u, e), s),
                                        A = L.DotVV(c, f);
                                    if (A < 0) {
                                        this.InitDampingParameterWithRigidGroupOrParticle(r, o, n, S, x, d, u, f), this.InitDampingParameterWithRigidGroupOrParticle(a, l, m, b, B, p, u, f);
                                        let t = _ * y * this.ComputeDampingImpulse(r[0], o[0], n[0], a[0], l[0], m[0], A);
                                        this.ApplyDamping(r[0], o[0], n[0], S, x, d, t, f), this.ApplyDamping(a[0], l[0], m[0], b, B, p, -t, f)
                                    }
                                }
                            }
                        }
                        SolveExtraDamping() {
                            let t = iK.SolveExtraDamping_s_v,
                                e = iK.SolveExtraDamping_s_f;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let i = this.m_velocityBuffer.data,
                                s = this.m_positionBuffer.data,
                                r = this.GetParticleInvMass();
                            for (let o = 0; o < this.m_bodyContactBuffer.count; o++) {
                                let n = this.m_bodyContactBuffer.data[o],
                                    a = n.index;
                                if (this.m_flagsBuffer.data[a] & iK.k_extraDampingFlags) {
                                    let o = n.body,
                                        l = n.mass,
                                        m = n.normal,
                                        h = s[a],
                                        _ = L.SubVV(o.GetLinearVelocityFromWorldPoint(h, L.s_t0), i[a], t),
                                        u = L.DotVV(_, m);
                                    if (u < 0) {
                                        let t = L.MulSV(.5 * l * u, m, e);
                                        i[a].SelfMulAdd(r, t), o.ApplyLinearImpulse(t.SelfNeg(), h, !0)
                                    }
                                }
                            }
                        }
                        SolveWall() {
                            if (!this.m_flagsBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let e = this.m_velocityBuffer.data;
                            for (let i = 0; i < this.m_count; i++) this.m_flagsBuffer.data[i] & t.b2ParticleFlag.b2_wallParticle && e[i].SetZero()
                        }
                        SolveRigid(e) {
                            let i = iK.SolveRigid_s_position,
                                s = iK.SolveRigid_s_rotation,
                                r = iK.SolveRigid_s_transform,
                                o = iK.SolveRigid_s_velocityTransform;
                            if (!this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let n = this.m_positionBuffer.data,
                                a = this.m_velocityBuffer.data;
                            for (let l = this.m_groupList; l; l = l.GetNext())
                                if (l.m_groupFlags & t.b2ParticleGroupFlag.b2_rigidParticleGroup) {
                                    l.UpdateStatistics(), s.SetAngle(e.dt * l.m_angularVelocity);
                                    let t = L.AddVV(l.m_center, L.SubVV(L.MulSV(e.dt, l.m_linearVelocity, L.s_t0), E.MulRV(s, l.m_center, L.s_t1), L.s_t0), i);
                                    r.SetPositionRotation(t, s), J.MulXX(r, l.m_transform, l.m_transform), o.p.x = e.inv_dt * r.p.x, o.p.y = e.inv_dt * r.p.y, o.q.s = e.inv_dt * r.q.s, o.q.c = e.inv_dt * (r.q.c - 1);
                                    for (let t = l.m_firstIndex; t < l.m_lastIndex; t++) J.MulXV(o, n[t], a[t])
                                }
                        }
                        SolveElastic(e) {
                            let i = iK.SolveElastic_s_pa,
                                s = iK.SolveElastic_s_pb,
                                r = iK.SolveElastic_s_pc,
                                o = iK.SolveElastic_s_r,
                                n = iK.SolveElastic_s_t0;
                            if (!this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let a = this.m_positionBuffer.data,
                                l = this.m_velocityBuffer.data,
                                m = e.inv_dt * this.m_def.elasticStrength;
                            for (let h = 0; h < this.m_triadBuffer.count; h++) {
                                let _ = this.m_triadBuffer.data[h];
                                if (_.flags & t.b2ParticleFlag.b2_elasticParticle) {
                                    let t = _.indexA,
                                        h = _.indexB,
                                        u = _.indexC,
                                        c = _.pa,
                                        d = _.pb,
                                        p = _.pc,
                                        f = i.Copy(a[t]),
                                        y = s.Copy(a[h]),
                                        x = r.Copy(a[u]),
                                        B = l[t],
                                        S = l[h],
                                        b = l[u];
                                    f.SelfMulAdd(e.dt, B), y.SelfMulAdd(e.dt, S), x.SelfMulAdd(e.dt, b);
                                    let A = (f.x + y.x + x.x) / 3,
                                        C = (f.y + y.y + x.y) / 3;
                                    f.x -= A, f.y -= C, y.x -= A, y.y -= C, x.x -= A, x.y -= C, o.s = L.CrossVV(c, f) + L.CrossVV(d, y) + L.CrossVV(p, x), o.c = L.DotVV(c, f) + L.DotVV(d, y) + L.DotVV(p, x);
                                    let g = I(o.s * o.s + o.c * o.c);
                                    isFinite(g) || (g = 198177537e11), o.s *= g, o.c *= g;
                                    let v = m * _.strength;
                                    E.MulRV(o, c, n), L.SubVV(n, f, n), L.MulSV(v, n, n), B.SelfAdd(n), E.MulRV(o, d, n), L.SubVV(n, y, n), L.MulSV(v, n, n), S.SelfAdd(n), E.MulRV(o, p, n), L.SubVV(n, x, n), L.MulSV(v, n, n), b.SelfAdd(n)
                                }
                            }
                        }
                        SolveSpring(e) {
                            let i = iK.SolveSpring_s_pa,
                                s = iK.SolveSpring_s_pb,
                                r = iK.SolveSpring_s_d,
                                o = iK.SolveSpring_s_f;
                            if (!this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let n = this.m_positionBuffer.data,
                                a = this.m_velocityBuffer.data,
                                l = e.inv_dt * this.m_def.springStrength;
                            for (let m = 0; m < this.m_pairBuffer.count; m++) {
                                let h = this.m_pairBuffer.data[m];
                                if (h.flags & t.b2ParticleFlag.b2_springParticle) {
                                    let t = h.indexA,
                                        m = h.indexB,
                                        _ = i.Copy(n[t]),
                                        u = s.Copy(n[m]),
                                        c = a[t],
                                        d = a[m];
                                    _.SelfMulAdd(e.dt, c), u.SelfMulAdd(e.dt, d);
                                    let p = L.SubVV(u, _, r),
                                        f = h.distance,
                                        y = p.Length(),
                                        x = l * h.strength,
                                        B = L.MulSV(x * (f - y) / y, p, o);
                                    c.SelfSub(B), d.SelfAdd(B)
                                }
                            }
                        }
                        SolveTensile(e) {
                            let i = iK.SolveTensile_s_weightedNormal,
                                s = iK.SolveTensile_s_s,
                                r = iK.SolveTensile_s_f;
                            if (!this.m_velocityBuffer.data) throw Error();
                            let o = this.m_velocityBuffer.data;
                            for (let t = 0; t < this.m_count; t++) this.m_accumulation2Buffer[t] = new L, this.m_accumulation2Buffer[t].SetZero();
                            for (let e = 0; e < this.m_contactBuffer.count; e++) {
                                let s = this.m_contactBuffer.data[e];
                                if (s.flags & t.b2ParticleFlag.b2_tensileParticle) {
                                    let t = s.indexA,
                                        e = s.indexB,
                                        r = s.weight,
                                        o = s.normal,
                                        n = L.MulSV((1 - r) * r, o, i);
                                    this.m_accumulation2Buffer[t].SelfSub(n), this.m_accumulation2Buffer[e].SelfAdd(n)
                                }
                            }
                            let n = this.GetCriticalVelocity(e),
                                a = this.m_def.surfaceTensionPressureStrength * n,
                                l = this.m_def.surfaceTensionNormalStrength * n,
                                m = .5 * n;
                            for (let e = 0; e < this.m_contactBuffer.count; e++) {
                                let i = this.m_contactBuffer.data[e];
                                if (i.flags & t.b2ParticleFlag.b2_tensileParticle) {
                                    let t = i.indexA,
                                        e = i.indexB,
                                        n = i.weight,
                                        h = i.normal,
                                        _ = this.m_weightBuffer[t] + this.m_weightBuffer[e],
                                        u = L.SubVV(this.m_accumulation2Buffer[e], this.m_accumulation2Buffer[t], s),
                                        c = V(a * (_ - 2) + l * L.DotVV(u, h), m) * n,
                                        d = L.MulSV(c, h, r);
                                    o[t].SelfSub(d), o[e].SelfAdd(d)
                                }
                            }
                        }
                        SolveViscous() {
                            let e = iK.SolveViscous_s_v,
                                i = iK.SolveViscous_s_f;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let s = this.m_positionBuffer.data,
                                r = this.m_velocityBuffer.data,
                                o = this.m_def.viscousStrength,
                                n = this.GetParticleInvMass();
                            for (let a = 0; a < this.m_bodyContactBuffer.count; a++) {
                                let l = this.m_bodyContactBuffer.data[a],
                                    m = l.index;
                                if (this.m_flagsBuffer.data[m] & t.b2ParticleFlag.b2_viscousParticle) {
                                    let t = l.body,
                                        a = l.weight,
                                        h = l.mass,
                                        _ = s[m],
                                        u = L.SubVV(t.GetLinearVelocityFromWorldPoint(_, L.s_t0), r[m], e),
                                        c = L.MulSV(o * h * a, u, i);
                                    r[m].SelfMulAdd(n, c), t.ApplyLinearImpulse(c.SelfNeg(), _, !0)
                                }
                            }
                            for (let s = 0; s < this.m_contactBuffer.count; s++) {
                                let n = this.m_contactBuffer.data[s];
                                if (n.flags & t.b2ParticleFlag.b2_viscousParticle) {
                                    let t = n.indexA,
                                        s = n.indexB,
                                        a = n.weight,
                                        l = L.SubVV(r[s], r[t], e),
                                        m = L.MulSV(o * a, l, i);
                                    r[t].SelfAdd(m), r[s].SelfSub(m)
                                }
                            }
                        }
                        SolveRepulsive(e) {
                            let i = iK.SolveRepulsive_s_f;
                            if (!this.m_velocityBuffer.data) throw Error();
                            let s = this.m_velocityBuffer.data,
                                r = this.m_def.repulsiveStrength * this.GetCriticalVelocity(e);
                            for (let e = 0; e < this.m_contactBuffer.count; e++) {
                                let o = this.m_contactBuffer.data[e];
                                if (o.flags & t.b2ParticleFlag.b2_repulsiveParticle) {
                                    let t = o.indexA,
                                        e = o.indexB;
                                    if (this.m_groupBuffer[t] !== this.m_groupBuffer[e]) {
                                        let n = o.weight,
                                            a = o.normal,
                                            l = L.MulSV(r * n, a, i);
                                        s[t].SelfSub(l), s[e].SelfAdd(l)
                                    }
                                }
                            }
                        }
                        SolvePowder(e) {
                            let i = iK.SolvePowder_s_f;
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let s = this.m_positionBuffer.data,
                                r = this.m_velocityBuffer.data,
                                o = this.m_def.powderStrength * this.GetCriticalVelocity(e),
                                n = this.GetParticleInvMass();
                            for (let e = 0; e < this.m_bodyContactBuffer.count; e++) {
                                let a = this.m_bodyContactBuffer.data[e],
                                    l = a.index;
                                if (this.m_flagsBuffer.data[l] & t.b2ParticleFlag.b2_powderParticle) {
                                    let t = a.weight;
                                    if (t > .25) {
                                        let e = a.body,
                                            m = a.mass,
                                            h = s[l],
                                            _ = a.normal,
                                            u = L.MulSV(o * m * (t - .25), _, i);
                                        r[l].SelfMulSub(n, u), e.ApplyLinearImpulse(u, h, !0)
                                    }
                                }
                            }
                            for (let e = 0; e < this.m_contactBuffer.count; e++) {
                                let s = this.m_contactBuffer.data[e];
                                if (s.flags & t.b2ParticleFlag.b2_powderParticle) {
                                    let t = s.weight;
                                    if (t > .25) {
                                        let e = s.indexA,
                                            n = s.indexB,
                                            a = s.normal,
                                            l = L.MulSV(o * (t - .25), a, i);
                                        r[e].SelfSub(l), r[n].SelfAdd(l)
                                    }
                                }
                            }
                        }
                        SolveSolid(t) {
                            let e = iK.SolveSolid_s_f;
                            if (!this.m_velocityBuffer.data) throw Error();
                            let i = this.m_velocityBuffer.data;
                            this.m_depthBuffer = this.RequestBuffer(this.m_depthBuffer);
                            let s = t.inv_dt * this.m_def.ejectionStrength;
                            for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                let r = this.m_contactBuffer.data[t],
                                    o = r.indexA,
                                    n = r.indexB;
                                if (this.m_groupBuffer[o] !== this.m_groupBuffer[n]) {
                                    let t = r.weight,
                                        a = r.normal,
                                        l = this.m_depthBuffer[o] + this.m_depthBuffer[n],
                                        m = L.MulSV(s * l * t, a, e);
                                    i[o].SelfSub(m), i[n].SelfAdd(m)
                                }
                            }
                        }
                        SolveForce(t) {
                            if (!this.m_velocityBuffer.data) throw Error();
                            let e = this.m_velocityBuffer.data,
                                i = t.dt * this.GetParticleInvMass();
                            for (let t = 0; t < this.m_count; t++) e[t].SelfMulAdd(i, this.m_forceBuffer[t]);
                            this.m_hasForce = !1
                        }
                        SolveColorMixing() {
                            if (!this.m_flagsBuffer.data || !this.m_colorBuffer.data) throw Error();
                            let e = .5 * this.m_def.colorMixingStrength;
                            if (e)
                                for (let i = 0; i < this.m_contactBuffer.count; i++) {
                                    let s = this.m_contactBuffer.data[i],
                                        r = s.indexA,
                                        o = s.indexB;
                                    if (this.m_flagsBuffer.data[r] & this.m_flagsBuffer.data[o] & t.b2ParticleFlag.b2_colorMixingParticle) {
                                        let t = this.m_colorBuffer.data[r],
                                            i = this.m_colorBuffer.data[o];
                                        O.MixColors(t, i, e)
                                    }
                                }
                        }
                        SolveZombie() {
                            if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                            let e = 0,
                                i = [];
                            for (let t = 0; t < this.m_count; t++) i[t] = -1;
                            let s = 0;
                            for (let r = 0; r < this.m_count; r++) {
                                let o = this.m_flagsBuffer.data[r];
                                if (o & t.b2ParticleFlag.b2_zombieParticle) {
                                    let e = this.m_world.m_destructionListener;
                                    if (o & t.b2ParticleFlag.b2_destructionListenerParticle && e && e.SayGoodbyeParticle(this, r), this.m_handleIndexBuffer.data) {
                                        let t = this.m_handleIndexBuffer.data[r];
                                        t && (t.SetIndex(-1), this.m_handleIndexBuffer.data[r] = null)
                                    }
                                    i[r] = -1
                                } else {
                                    if (i[r] = e, r !== e) {
                                        if (this.m_handleIndexBuffer.data) {
                                            let t = this.m_handleIndexBuffer.data[r];
                                            t && t.SetIndex(e), this.m_handleIndexBuffer.data[e] = t
                                        }
                                        this.m_flagsBuffer.data[e] = this.m_flagsBuffer.data[r], this.m_lastBodyContactStepBuffer.data && (this.m_lastBodyContactStepBuffer.data[e] = this.m_lastBodyContactStepBuffer.data[r]), this.m_bodyContactCountBuffer.data && (this.m_bodyContactCountBuffer.data[e] = this.m_bodyContactCountBuffer.data[r]), this.m_consecutiveContactStepsBuffer.data && (this.m_consecutiveContactStepsBuffer.data[e] = this.m_consecutiveContactStepsBuffer.data[r]), this.m_positionBuffer.data[e].Copy(this.m_positionBuffer.data[r]), this.m_velocityBuffer.data[e].Copy(this.m_velocityBuffer.data[r]), this.m_groupBuffer[e] = this.m_groupBuffer[r], this.m_hasForce && this.m_forceBuffer[e].Copy(this.m_forceBuffer[r]), this.m_staticPressureBuffer && (this.m_staticPressureBuffer[e] = this.m_staticPressureBuffer[r]), this.m_depthBuffer && (this.m_depthBuffer[e] = this.m_depthBuffer[r]), this.m_colorBuffer.data && this.m_colorBuffer.data[e].Copy(this.m_colorBuffer.data[r]), this.m_userDataBuffer.data && (this.m_userDataBuffer.data[e] = this.m_userDataBuffer.data[r]), this.m_expirationTimeBuffer.data && (this.m_expirationTimeBuffer.data[e] = this.m_expirationTimeBuffer.data[r])
                                    }
                                    e++, s |= o
                                }
                            }
                            let r = {
                                IsProxyInvalid: t => t.index < 0,
                                IsContactInvalid: t => t.indexA < 0 || t.indexB < 0,
                                IsBodyContactInvalid: t => t.index < 0,
                                IsPairInvalid: t => t.indexA < 0 || t.indexB < 0,
                                IsTriadInvalid: t => t.indexA < 0 || t.indexB < 0 || t.indexC < 0
                            };
                            for (let t = 0; t < this.m_proxyBuffer.count; t++) {
                                let e = this.m_proxyBuffer.data[t];
                                e.index = i[e.index]
                            }
                            this.m_proxyBuffer.RemoveIf(r.IsProxyInvalid);
                            for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                let e = this.m_contactBuffer.data[t];
                                e.indexA = i[e.indexA], e.indexB = i[e.indexB]
                            }
                            this.m_contactBuffer.RemoveIf(r.IsContactInvalid);
                            for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                let e = this.m_bodyContactBuffer.data[t];
                                e.index = i[e.index]
                            }
                            this.m_bodyContactBuffer.RemoveIf(r.IsBodyContactInvalid);
                            for (let t = 0; t < this.m_pairBuffer.count; t++) {
                                let e = this.m_pairBuffer.data[t];
                                e.indexA = i[e.indexA], e.indexB = i[e.indexB]
                            }
                            this.m_pairBuffer.RemoveIf(r.IsPairInvalid);
                            for (let t = 0; t < this.m_triadBuffer.count; t++) {
                                let e = this.m_triadBuffer.data[t];
                                e.indexA = i[e.indexA], e.indexB = i[e.indexB], e.indexC = i[e.indexC]
                            }
                            if (this.m_triadBuffer.RemoveIf(r.IsTriadInvalid), this.m_indexByExpirationTimeBuffer.data) {
                                let t = 0;
                                for (let e = 0; e < this.m_count; e++) {
                                    let s = i[this.m_indexByExpirationTimeBuffer.data[e]]; - 1 !== s && (this.m_indexByExpirationTimeBuffer.data[t++] = s)
                                }
                            }
                            for (let s = this.m_groupList; s; s = s.GetNext()) {
                                let r = e,
                                    o = 0,
                                    n = !1;
                                for (let t = s.m_firstIndex; t < s.m_lastIndex; t++) {
                                    let e = i[t];
                                    e >= 0 ? (r = V(r, e), o = w(o, e + 1)) : n = !0
                                }
                                r < o ? (s.m_firstIndex = r, s.m_lastIndex = o, n && s.m_groupFlags & t.b2ParticleGroupFlag.b2_solidParticleGroup && this.SetGroupFlags(s, s.m_groupFlags | t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth)) : (s.m_firstIndex = 0, s.m_lastIndex = 0, s.m_groupFlags & t.b2ParticleGroupFlag.b2_particleGroupCanBeEmpty || this.SetGroupFlags(s, s.m_groupFlags | t.b2ParticleGroupFlag.b2_particleGroupWillBeDestroyed))
                            }
                            this.m_count = e, this.m_allParticleFlags = s, this.m_needsUpdateAllParticleFlags = !1;
                            for (let e = this.m_groupList; e;) {
                                let i = e.GetNext();
                                e.m_groupFlags & t.b2ParticleGroupFlag.b2_particleGroupWillBeDestroyed && this.DestroyParticleGroup(e), e = i
                            }
                        }
                        SolveLifetimes(t) {
                            if (!this.m_expirationTimeBuffer.data || !this.m_indexByExpirationTimeBuffer.data) throw Error();
                            this.m_timeElapsed = this.LifetimeToExpirationTime(t.dt);
                            let e = this.GetQuantizedTimeElapsed(),
                                i = this.m_expirationTimeBuffer.data,
                                s = this.m_indexByExpirationTimeBuffer.data,
                                r = this.GetParticleCount();
                            this.m_expirationTimeBufferRequiresSorting && (iz(s, 0, r, (t, e) => {
                                let s = i[t],
                                    r = i[e],
                                    o = s <= 0;
                                return o === r <= 0 ? s > r : o
                            }), this.m_expirationTimeBufferRequiresSorting = !1);
                            for (let t = r - 1; t >= 0; --t) {
                                let r = s[t],
                                    o = i[r];
                                if (e < o || o <= 0) break;
                                this.DestroyParticle(r)
                            }
                        }
                        RotateBuffer(t, e, i) {
                            if (t !== e && e !== i) {
                                if (!this.m_flagsBuffer.data || !this.m_positionBuffer.data || !this.m_velocityBuffer.data) throw Error();
                                if (iN(this.m_flagsBuffer.data, t, e, i), this.m_lastBodyContactStepBuffer.data && iN(this.m_lastBodyContactStepBuffer.data, t, e, i), this.m_bodyContactCountBuffer.data && iN(this.m_bodyContactCountBuffer.data, t, e, i), this.m_consecutiveContactStepsBuffer.data && iN(this.m_consecutiveContactStepsBuffer.data, t, e, i), iN(this.m_positionBuffer.data, t, e, i), iN(this.m_velocityBuffer.data, t, e, i), iN(this.m_groupBuffer, t, e, i), this.m_hasForce && iN(this.m_forceBuffer, t, e, i), this.m_staticPressureBuffer && iN(this.m_staticPressureBuffer, t, e, i), this.m_depthBuffer && iN(this.m_depthBuffer, t, e, i), this.m_colorBuffer.data && iN(this.m_colorBuffer.data, t, e, i), this.m_userDataBuffer.data && iN(this.m_userDataBuffer.data, t, e, i), this.m_handleIndexBuffer.data) {
                                    iN(this.m_handleIndexBuffer.data, t, e, i);
                                    for (let e = t; e < i; ++e) {
                                        let t = this.m_handleIndexBuffer.data[e];
                                        t && t.SetIndex(s(t.GetIndex()))
                                    }
                                }
                                if (this.m_expirationTimeBuffer.data) {
                                    iN(this.m_expirationTimeBuffer.data, t, e, i);
                                    let r = this.GetParticleCount();
                                    if (!this.m_indexByExpirationTimeBuffer.data) throw Error();
                                    let o = this.m_indexByExpirationTimeBuffer.data;
                                    for (let t = 0; t < r; ++t) o[t] = s(o[t])
                                }
                                for (let t = 0; t < this.m_proxyBuffer.count; t++) {
                                    let e = this.m_proxyBuffer.data[t];
                                    e.index = s(e.index)
                                }
                                for (let t = 0; t < this.m_contactBuffer.count; t++) {
                                    let e = this.m_contactBuffer.data[t];
                                    e.indexA = s(e.indexA), e.indexB = s(e.indexB)
                                }
                                for (let t = 0; t < this.m_bodyContactBuffer.count; t++) {
                                    let e = this.m_bodyContactBuffer.data[t];
                                    e.index = s(e.index)
                                }
                                for (let t = 0; t < this.m_pairBuffer.count; t++) {
                                    let e = this.m_pairBuffer.data[t];
                                    e.indexA = s(e.indexA), e.indexB = s(e.indexB)
                                }
                                for (let t = 0; t < this.m_triadBuffer.count; t++) {
                                    let e = this.m_triadBuffer.data[t];
                                    e.indexA = s(e.indexA), e.indexB = s(e.indexB), e.indexC = s(e.indexC)
                                }
                                for (let t = this.m_groupList; t; t = t.GetNext()) t.m_firstIndex = s(t.m_firstIndex), t.m_lastIndex = s(t.m_lastIndex - 1) + 1
                            }

                            function s(s) {
                                return s < t ? s : s < e ? s + i - e : s < i ? s + t - e : s
                            }
                        }
                        GetCriticalVelocity(t) {
                            return this.m_particleDiameter * t.inv_dt
                        }
                        GetCriticalVelocitySquared(t) {
                            let e = this.GetCriticalVelocity(t);
                            return e * e
                        }
                        GetCriticalPressure(t) {
                            return this.m_def.density * this.GetCriticalVelocitySquared(t)
                        }
                        GetParticleStride() {
                            return .75 * this.m_particleDiameter
                        }
                        GetParticleMass() {
                            let t = this.GetParticleStride();
                            return this.m_def.density * t * t
                        }
                        GetParticleInvMass() {
                            let t = 1.3333333333333333 * this.m_inverseDiameter;
                            return this.m_inverseDensity * t * t
                        }
                        GetFixtureContactFilter() {
                            return this.m_allParticleFlags & t.b2ParticleFlag.b2_fixtureContactFilterParticle ? this.m_world.m_contactManager.m_contactFilter : null
                        }
                        GetParticleContactFilter() {
                            return this.m_allParticleFlags & t.b2ParticleFlag.b2_particleContactFilterParticle ? this.m_world.m_contactManager.m_contactFilter : null
                        }
                        GetFixtureContactListener() {
                            return this.m_allParticleFlags & t.b2ParticleFlag.b2_fixtureContactListenerParticle ? this.m_world.m_contactManager.m_contactListener : null
                        }
                        GetParticleContactListener() {
                            return this.m_allParticleFlags & t.b2ParticleFlag.b2_particleContactListenerParticle ? this.m_world.m_contactManager.m_contactListener : null
                        }
                        SetUserOverridableBuffer(t, e, i) {
                            t.data = e, t.userSuppliedCapacity = i
                        }
                        SetGroupFlags(e, i) {
                            let s = e.m_groupFlags;
                            (s ^ i) & t.b2ParticleGroupFlag.b2_solidParticleGroup && (i |= t.b2ParticleGroupFlag.b2_particleGroupNeedsUpdateDepth), s & ~i && (this.m_needsUpdateAllGroupFlags = !0), ~this.m_allGroupFlags & i && (i & t.b2ParticleGroupFlag.b2_solidParticleGroup && (this.m_depthBuffer = this.RequestBuffer(this.m_depthBuffer)), this.m_allGroupFlags |= i), e.m_groupFlags = i
                        }
                        static BodyContactCompare(t, e) {
                            return t.index === e.index ? t.weight > e.weight : t.index < e.index
                        }
                        RemoveSpuriousBodyContacts() {
                            iz(this.m_bodyContactBuffer.data, 0, this.m_bodyContactBuffer.count, iK.BodyContactCompare);
                            let t = iK.RemoveSpuriousBodyContacts_s_n,
                                e = iK.RemoveSpuriousBodyContacts_s_pos,
                                i = iK.RemoveSpuriousBodyContacts_s_normal,
                                s = this,
                                r = -1,
                                o = 0;
                            this.m_bodyContactBuffer.count = iJ(this.m_bodyContactBuffer.data, n => {
                                if (n.index !== r && (o = 0, r = n.index), o++ > 3) return !0;
                                let a = t.Copy(n.normal);
                                if (a.SelfMul(s.m_particleDiameter * (1 - n.weight)), !s.m_positionBuffer.data) throw Error();
                                let l = L.AddVV(s.m_positionBuffer.data[n.index], a, e);
                                if (!n.fixture.TestPoint(l)) {
                                    let t = n.fixture.GetShape().GetChildCount();
                                    for (let e = 0; e < t; e++)
                                        if (.008 > n.fixture.ComputeDistance(l, i, e)) return !1;
                                    return !0
                                }
                                return !1
                            }, this.m_bodyContactBuffer.count)
                        }
                        DetectStuckParticle(t) {
                            if (!(this.m_stuckThreshold <= 0)) {
                                if (!this.m_bodyContactCountBuffer.data || !this.m_consecutiveContactStepsBuffer.data || !this.m_lastBodyContactStepBuffer.data) throw Error();
                                ++this.m_bodyContactCountBuffer.data[t], 2 === this.m_bodyContactCountBuffer.data[t] && (++this.m_consecutiveContactStepsBuffer.data[t], this.m_consecutiveContactStepsBuffer.data[t] > this.m_stuckThreshold && (this.m_stuckParticleBuffer.data[this.m_stuckParticleBuffer.Append()] = t)), this.m_lastBodyContactStepBuffer.data[t] = this.m_timestamp
                            }
                        }
                        ValidateParticleIndex(t) {
                            return t >= 0 && t < this.GetParticleCount() && -1 !== t
                        }
                        GetQuantizedTimeElapsed() {
                            return Math.floor(this.m_timeElapsed / 4294967296)
                        }
                        LifetimeToExpirationTime(t) {
                            return this.m_timeElapsed + Math.floor(t / this.m_def.lifetimeGranularity * 4294967296)
                        }
                        ForceCanBeApplied(e) {
                            return !(e & t.b2ParticleFlag.b2_wallParticle)
                        }
                        PrepareForceBuffer() {
                            if (!this.m_hasForce) {
                                for (let t = 0; t < this.m_count; t++) this.m_forceBuffer[t].SetZero();
                                this.m_hasForce = !0
                            }
                        }
                        IsRigidGroup(e) {
                            return null !== e && 0 != (e.m_groupFlags & t.b2ParticleGroupFlag.b2_rigidParticleGroup)
                        }
                        GetLinearVelocity(t, e, i, s) {
                            if (t && this.IsRigidGroup(t)) return t.GetLinearVelocityFromWorldPoint(i, s);
                            if (!this.m_velocityBuffer.data) throw Error();
                            return s.Copy(this.m_velocityBuffer.data[e])
                        }
                        InitDampingParameter(t, e, i, s, r, o, n, a) {
                            t[0] = s > 0 ? 1 / s : 0, e[0] = r > 0 ? 1 / r : 0, i[0] = L.CrossVV(L.SubVV(n, o, L.s_t0), a)
                        }
                        InitDampingParameterWithRigidGroupOrParticle(e, i, s, r, o, n, a, l) {
                            if (o && r) this.InitDampingParameter(e, i, s, o.GetMass(), o.GetInertia(), o.GetCenter(), a, l);
                            else {
                                if (!this.m_flagsBuffer.data) throw Error();
                                let r = this.m_flagsBuffer.data[n];
                                this.InitDampingParameter(e, i, s, r & t.b2ParticleFlag.b2_wallParticle ? 0 : this.GetParticleMass(), 0, a, a, l)
                            }
                        }
                        ComputeDampingImpulse(t, e, i, s, r, o, n) {
                            let a = t + e * i * i + s + r * o * o;
                            return a > 0 ? n / a : 0
                        }
                        ApplyDamping(t, e, i, s, r, o, n, a) {
                            if (r && s) r.m_linearVelocity.SelfMulAdd(n * t, a), r.m_angularVelocity += n * i * e;
                            else {
                                if (!this.m_velocityBuffer.data) throw Error();
                                this.m_velocityBuffer.data[o].SelfMulAdd(n * t, a)
                            }
                        }
                        constructor(t, e) {
                            this.m_paused = !1, this.m_timestamp = 0, this.m_allParticleFlags = 0, this.m_needsUpdateAllParticleFlags = !1, this.m_allGroupFlags = 0, this.m_needsUpdateAllGroupFlags = !1, this.m_hasForce = !1, this.m_iterationIndex = 0, this.m_inverseDensity = 0, this.m_particleDiameter = 0, this.m_inverseDiameter = 0, this.m_squaredDiameter = 0, this.m_count = 0, this.m_internalAllocatedCapacity = 0, this.m_handleIndexBuffer = new iK.UserOverridableBuffer, this.m_flagsBuffer = new iK.UserOverridableBuffer, this.m_positionBuffer = new iK.UserOverridableBuffer, this.m_velocityBuffer = new iK.UserOverridableBuffer, this.m_forceBuffer = [], this.m_weightBuffer = [], this.m_staticPressureBuffer = [], this.m_accumulationBuffer = [], this.m_accumulation2Buffer = [], this.m_depthBuffer = [], this.m_colorBuffer = new iK.UserOverridableBuffer, this.m_groupBuffer = [], this.m_userDataBuffer = new iK.UserOverridableBuffer, this.m_stuckThreshold = 0, this.m_lastBodyContactStepBuffer = new iK.UserOverridableBuffer, this.m_bodyContactCountBuffer = new iK.UserOverridableBuffer, this.m_consecutiveContactStepsBuffer = new iK.UserOverridableBuffer, this.m_stuckParticleBuffer = new iX(() => 0), this.m_proxyBuffer = new iX(() => new iK.Proxy), this.m_contactBuffer = new iX(() => new iW), this.m_bodyContactBuffer = new iX(() => new iZ), this.m_pairBuffer = new iX(() => new iH), this.m_triadBuffer = new iX(() => new iQ), this.m_expirationTimeBuffer = new iK.UserOverridableBuffer, this.m_indexByExpirationTimeBuffer = new iK.UserOverridableBuffer, this.m_timeElapsed = 0, this.m_expirationTimeBufferRequiresSorting = !1, this.m_groupCount = 0, this.m_groupList = null, this.m_def = new iY, this.m_prev = null, this.m_next = null, this.SetStrictContactCheck(t.strictContactCheck), this.SetDensity(t.density), this.SetGravityScale(t.gravityScale), this.SetRadius(t.radius), this.SetMaxParticleCount(t.maxCount), this.m_def = t.Clone(), this.m_world = e, this.SetDestructionByAge(this.m_def.destroyByAge)
                        }
                    }
                    iK.xTruncBits = 12, iK.yTruncBits = 12, iK.tagBits = 32, iK.yOffset = 1 << iK.yTruncBits - 1, iK.yShift = iK.tagBits - iK.yTruncBits, iK.xShift = iK.tagBits - iK.yTruncBits - iK.xTruncBits, iK.xScale = 1 << iK.xShift, iK.xOffset = iK.xScale * (1 << iK.xTruncBits - 1), iK.yMask = (1 << iK.yTruncBits) - 1 << iK.yShift, iK.xMask = ~iK.yMask, iK.DestroyParticlesInShape_s_aabb = new tC, iK.CreateParticleGroup_s_transform = new J, iK.ComputeCollisionEnergy_s_v = new L, iK.QueryShapeAABB_s_aabb = new tC, iK.QueryPointAABB_s_aabb = new tC, iK.RayCast_s_aabb = new tC, iK.RayCast_s_p = new L, iK.RayCast_s_v = new L, iK.RayCast_s_n = new L, iK.RayCast_s_point = new L, iK.k_pairFlags = t.b2ParticleFlag.b2_springParticle, iK.k_triadFlags = t.b2ParticleFlag.b2_elasticParticle, iK.k_noPressureFlags = t.b2ParticleFlag.b2_powderParticle | t.b2ParticleFlag.b2_tensileParticle, iK.k_extraDampingFlags = t.b2ParticleFlag.b2_staticPressureParticle, iK.k_barrierWallFlags = t.b2ParticleFlag.b2_barrierParticle | t.b2ParticleFlag.b2_wallParticle, iK.CreateParticlesStrokeShapeForGroup_s_edge = new eE, iK.CreateParticlesStrokeShapeForGroup_s_d = new L, iK.CreateParticlesStrokeShapeForGroup_s_p = new L, iK.CreateParticlesFillShapeForGroup_s_aabb = new tC, iK.CreateParticlesFillShapeForGroup_s_p = new L, iK.UpdatePairsAndTriads_s_dab = new L, iK.UpdatePairsAndTriads_s_dbc = new L, iK.UpdatePairsAndTriads_s_dca = new L, iK.AddContact_s_d = new L, iK.UpdateBodyContacts_s_aabb = new tC, iK.Solve_s_subStep = new iB, iK.SolveCollision_s_aabb = new tC, iK.SolveGravity_s_gravity = new L, iK.SolveBarrier_s_aabb = new tC, iK.SolveBarrier_s_va = new L, iK.SolveBarrier_s_vb = new L, iK.SolveBarrier_s_pba = new L, iK.SolveBarrier_s_vba = new L, iK.SolveBarrier_s_vc = new L, iK.SolveBarrier_s_pca = new L, iK.SolveBarrier_s_vca = new L, iK.SolveBarrier_s_qba = new L, iK.SolveBarrier_s_qca = new L, iK.SolveBarrier_s_dv = new L, iK.SolveBarrier_s_f = new L, iK.SolvePressure_s_f = new L, iK.SolveDamping_s_v = new L, iK.SolveDamping_s_f = new L, iK.SolveRigidDamping_s_t0 = new L, iK.SolveRigidDamping_s_t1 = new L, iK.SolveRigidDamping_s_p = new L, iK.SolveRigidDamping_s_v = new L, iK.SolveExtraDamping_s_v = new L, iK.SolveExtraDamping_s_f = new L, iK.SolveRigid_s_position = new L, iK.SolveRigid_s_rotation = new E, iK.SolveRigid_s_transform = new J, iK.SolveRigid_s_velocityTransform = new J, iK.SolveElastic_s_pa = new L, iK.SolveElastic_s_pb = new L, iK.SolveElastic_s_pc = new L, iK.SolveElastic_s_r = new E, iK.SolveElastic_s_t0 = new L, iK.SolveSpring_s_pa = new L, iK.SolveSpring_s_pb = new L, iK.SolveSpring_s_d = new L, iK.SolveSpring_s_f = new L, iK.SolveTensile_s_weightedNormal = new L, iK.SolveTensile_s_s = new L, iK.SolveTensile_s_f = new L, iK.SolveViscous_s_v = new L, iK.SolveViscous_s_f = new L, iK.SolveRepulsive_s_f = new L, iK.SolvePowder_s_f = new L, iK.SolveSolid_s_f = new L, iK.RemoveSpuriousBodyContacts_s_n = new L, iK.RemoveSpuriousBodyContacts_s_pos = new L, iK.RemoveSpuriousBodyContacts_s_normal = new L,
                        function(e) {
                            e.UserOverridableBuffer = class {
                                constructor() {
                                    this.data = null, this.userSuppliedCapacity = 0
                                }
                            }, e.Proxy = class {
                                static CompareProxyProxy(t, e) {
                                    return t.tag < e.tag
                                }
                                static CompareTagProxy(t, e) {
                                    return t < e.tag
                                }
                                static CompareProxyTag(t, e) {
                                    return t.tag < e
                                }
                                constructor() {
                                    this.index = -1, this.tag = 0
                                }
                            }, e.InsideBoundsEnumerator = class {
                                GetNext() {
                                    for (; this.m_first < this.m_last;) {
                                        let t = (this.m_system.m_proxyBuffer.data[this.m_first].tag & e.xMask) >>> 0;
                                        if (t >= this.m_xLower && t <= this.m_xUpper) return this.m_system.m_proxyBuffer.data[this.m_first++].index;
                                        this.m_first++
                                    }
                                    return -1
                                }
                                constructor(t, i, s, r, o) {
                                    this.m_system = t, this.m_xLower = (i & e.xMask) >>> 0, this.m_xUpper = (s & e.xMask) >>> 0, this.m_yLower = (i & e.yMask) >>> 0, this.m_yUpper = (s & e.yMask) >>> 0, this.m_first = r, this.m_last = o
                                }
                            }, e.ParticleListNode = class {
                                constructor() {
                                    this.next = null, this.count = 0, this.index = 0
                                }
                            }, e.FixedSetAllocator = class {
                                Allocate(t, e) {
                                    return e
                                }
                                Clear() {}
                                GetCount() {
                                    return 0
                                }
                                Invalidate(t) {}
                                GetValidBuffer() {
                                    return []
                                }
                                GetBuffer() {
                                    return []
                                }
                                SetCount(t) {}
                            }, e.FixtureParticle = class {
                                constructor(t, e) {
                                    this.second = -1, this.first = t, this.second = e
                                }
                            }, e.FixtureParticleSet = class extends e.FixedSetAllocator {
                                Initialize(t, e) {}
                                Find(t) {
                                    return -1
                                }
                            }, e.ParticlePair = class {
                                constructor(t, e) {
                                    this.first = -1, this.second = -1, this.first = t, this.second = e
                                }
                            }, e.b2ParticlePairSet = class extends e.FixedSetAllocator {
                                Initialize(t, e) {}
                                Find(t) {
                                    return -1
                                }
                            }, e.ConnectionFilter = class {
                                IsNecessary(t) {
                                    return !0
                                }
                                ShouldCreatePair(t, e) {
                                    return !0
                                }
                                ShouldCreateTriad(t, e, i) {
                                    return !0
                                }
                            }, e.DestroyParticlesInShapeCallback = class extends ip {
                                ReportFixture(t) {
                                    return !1
                                }
                                ReportParticle(t, e) {
                                    if (t !== this.m_system) return !1;
                                    if (!this.m_system.m_positionBuffer.data) throw Error();
                                    return this.m_shape.TestPoint(this.m_xf, this.m_system.m_positionBuffer.data[e]) && (this.m_system.DestroyParticle(e, this.m_callDestructionListener), this.m_destroyed++), !0
                                }
                                Destroyed() {
                                    return this.m_destroyed
                                }
                                constructor(t, e, i, s) {
                                    super(), this.m_callDestructionListener = !1, this.m_destroyed = 0, this.m_system = t, this.m_shape = e, this.m_xf = i, this.m_callDestructionListener = s, this.m_destroyed = 0
                                }
                            }, e.JoinParticleGroupsFilter = class extends e.ConnectionFilter {
                                ShouldCreatePair(t, e) {
                                    return t < this.m_threshold && this.m_threshold <= e || e < this.m_threshold && this.m_threshold <= t
                                }
                                ShouldCreateTriad(t, e, i) {
                                    return (t < this.m_threshold || e < this.m_threshold || i < this.m_threshold) && (this.m_threshold <= t || this.m_threshold <= e || this.m_threshold <= i)
                                }
                                constructor(t) {
                                    super(), this.m_threshold = 0, this.m_threshold = t
                                }
                            }, e.CompositeShape = class extends ek {
                                Clone() {
                                    throw Error()
                                }
                                GetChildCount() {
                                    return 1
                                }
                                TestPoint(t, e) {
                                    for (let i = 0; i < this.m_shapeCount; i++)
                                        if (this.m_shapes[i].TestPoint(t, e)) return !0;
                                    return !1
                                }
                                ComputeDistance(t, e, i, s) {
                                    return 0
                                }
                                RayCast(t, e, i, s) {
                                    return !1
                                }
                                ComputeAABB(t, e, i) {
                                    let s = new tC;
                                    t.lowerBound.x = 1e37, t.lowerBound.y = 1e37, t.upperBound.x = -1e37, t.upperBound.y = -1e37;
                                    for (let i = 0; i < this.m_shapeCount; i++) {
                                        let r = this.m_shapes[i].GetChildCount();
                                        for (let o = 0; o < r; o++) this.m_shapes[i].ComputeAABB(s, e, o), t.Combine1(s)
                                    }
                                }
                                ComputeMass(t, e) {}
                                SetupDistanceProxy(t, e) {}
                                ComputeSubmergedArea(t, e, i, s) {
                                    return 0
                                }
                                Dump(t) {}
                                constructor(e, i = e.length) {
                                    super(t.b2ShapeType.e_unknown, 0), this.m_shapeCount = 0, this.m_shapes = e, this.m_shapeCount = i
                                }
                            }, e.ReactiveFilter = class extends e.ConnectionFilter {
                                IsNecessary(e) {
                                    if (!this.m_flagsBuffer.data) throw Error();
                                    return 0 != (this.m_flagsBuffer.data[e] & t.b2ParticleFlag.b2_reactiveParticle)
                                }
                                constructor(t) {
                                    super(), this.m_flagsBuffer = t
                                }
                            };
                            class i extends iU {
                                ShouldCollideFixtureParticle(e, i, s) {
                                    return !this.m_contactFilter || !(this.m_system.GetFlagsBuffer()[s] & t.b2ParticleFlag.b2_fixtureContactFilterParticle) || this.m_contactFilter.ShouldCollideFixtureParticle(e, this.m_system, s)
                                }
                                ReportFixtureAndParticle(i, s, r) {
                                    let o = e.UpdateBodyContactsCallback.ReportFixtureAndParticle_s_n,
                                        n = e.UpdateBodyContactsCallback.ReportFixtureAndParticle_s_rp;
                                    if (!this.m_system.m_flagsBuffer.data || !this.m_system.m_positionBuffer.data) throw Error();
                                    let a = this.m_system.m_positionBuffer.data[r],
                                        l = i.ComputeDistance(a, o, s);
                                    if (l < this.m_system.m_particleDiameter && this.ShouldCollideFixtureParticle(i, this.m_system, r)) {
                                        let e = i.GetBody(),
                                            s = e.GetWorldCenter(),
                                            m = e.GetMass(),
                                            h = e.GetInertia() - m * e.GetLocalCenter().LengthSquared(),
                                            _ = this.m_system.m_flagsBuffer.data[r] & t.b2ParticleFlag.b2_wallParticle ? 0 : this.m_system.GetParticleInvMass(),
                                            u = L.SubVV(a, s, n),
                                            c = L.CrossVV(u, o),
                                            d = _ + (m > 0 ? 1 / m : 0) + (h > 0 ? 1 / h : 0) * c * c,
                                            p = this.m_system.m_bodyContactBuffer.data[this.m_system.m_bodyContactBuffer.Append()];
                                        p.index = r, p.body = e, p.fixture = i, p.weight = 1 - l * this.m_system.m_inverseDiameter, p.normal.Copy(o.SelfNeg()), p.mass = d > 0 ? 1 / d : 0, this.m_system.DetectStuckParticle(r)
                                    }
                                }
                                constructor(t, e) {
                                    super(t), this.m_contactFilter = e
                                }
                            }
                            i.ReportFixtureAndParticle_s_n = new L, i.ReportFixtureAndParticle_s_rp = new L, e.UpdateBodyContactsCallback = i;
                            class s extends iU {
                                ReportFixtureAndParticle(i, s, r) {
                                    let o = e.SolveCollisionCallback.ReportFixtureAndParticle_s_p1,
                                        n = e.SolveCollisionCallback.ReportFixtureAndParticle_s_output,
                                        a = e.SolveCollisionCallback.ReportFixtureAndParticle_s_input,
                                        l = e.SolveCollisionCallback.ReportFixtureAndParticle_s_p,
                                        m = e.SolveCollisionCallback.ReportFixtureAndParticle_s_v,
                                        h = e.SolveCollisionCallback.ReportFixtureAndParticle_s_f,
                                        _ = i.GetBody();
                                    if (!this.m_system.m_positionBuffer.data || !this.m_system.m_velocityBuffer.data) throw Error();
                                    let u = this.m_system.m_positionBuffer.data[r],
                                        c = this.m_system.m_velocityBuffer.data[r];
                                    if (0 === this.m_system.m_iterationIndex) {
                                        let e = J.MulTXV(_.m_xf0, u, o);
                                        i.GetShape().GetType() === t.b2ShapeType.e_circleShape && (e.SelfSub(_.GetLocalCenter()), E.MulRV(_.m_xf0.q, e, e), E.MulTRV(_.m_xf.q, e, e), e.SelfAdd(_.GetLocalCenter())), J.MulXV(_.m_xf, e, a.p1)
                                    } else a.p1.Copy(u);
                                    if (L.AddVMulSV(u, this.m_step.dt, c, a.p2), a.maxFraction = 1, i.RayCast(n, a, s)) {
                                        let t = n.normal;
                                        l.x = (1 - n.fraction) * a.p1.x + n.fraction * a.p2.x + .008 * t.x, l.y = (1 - n.fraction) * a.p1.y + n.fraction * a.p2.y + .008 * t.y, m.x = this.m_step.inv_dt * (l.x - u.x), m.y = this.m_step.inv_dt * (l.y - u.y), this.m_system.m_velocityBuffer.data[r].Copy(m), h.x = this.m_step.inv_dt * this.m_system.GetParticleMass() * (c.x - m.x), h.y = this.m_step.inv_dt * this.m_system.GetParticleMass() * (c.y - m.y), this.m_system.ParticleApplyForce(r, h)
                                    }
                                }
                                ReportParticle(t, e) {
                                    return !1
                                }
                                constructor(t, e) {
                                    super(t), this.m_step = e
                                }
                            }
                            s.ReportFixtureAndParticle_s_p1 = new L, s.ReportFixtureAndParticle_s_output = new tA, s.ReportFixtureAndParticle_s_input = new tb, s.ReportFixtureAndParticle_s_p = new L, s.ReportFixtureAndParticle_s_v = new L, s.ReportFixtureAndParticle_s_f = new L, e.SolveCollisionCallback = s
                        }(iK || (iK = {}));
                    class i$ {
                        SetDestructionListener(t) {
                            this.m_destructionListener = t
                        }
                        SetContactFilter(t) {
                            this.m_contactManager.m_contactFilter = t
                        }
                        SetContactListener(t) {
                            this.m_contactManager.m_contactListener = t
                        }
                        SetDebugDraw(t) {
                            this.m_debugDraw = t
                        }
                        CreateBody() {
                            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            if (this.IsLocked()) throw Error();
                            let e = new eU(t, this);
                            return e.m_prev = null, e.m_next = this.m_bodyList, this.m_bodyList && (this.m_bodyList.m_prev = e), this.m_bodyList = e, ++this.m_bodyCount, e
                        }
                        DestroyBody(t) {
                            if (this.IsLocked()) throw Error();
                            let e = t.m_jointList;
                            for (; e;) {
                                let i = e;
                                e = e.next, this.m_destructionListener && this.m_destructionListener.SayGoodbyeJoint(i.joint), this.DestroyJoint(i.joint), t.m_jointList = e
                            }
                            t.m_jointList = null;
                            let i = t.m_controllerList;
                            for (; i;) {
                                let e = i;
                                i = i.nextController, e.controller.RemoveBody(t)
                            }
                            let s = t.m_contactList;
                            for (; s;) {
                                let t = s;
                                s = s.next, this.m_contactManager.Destroy(t.contact)
                            }
                            t.m_contactList = null;
                            let r = t.m_fixtureList;
                            for (; r;) {
                                let e = r;
                                r = r.m_next, this.m_destructionListener && this.m_destructionListener.SayGoodbyeFixture(e), e.DestroyProxies(), e.Destroy(), t.m_fixtureList = r, t.m_fixtureCount -= 1
                            }
                            t.m_fixtureList = null, t.m_fixtureCount = 0, t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t === this.m_bodyList && (this.m_bodyList = t.m_next), --this.m_bodyCount
                        }
                        static _Joint_Create(e, i) {
                            switch (e.type) {
                                case t.b2JointType.e_distanceJoint:
                                    return new eY(e);
                                case t.b2JointType.e_mouseJoint:
                                    return new e1(e);
                                case t.b2JointType.e_prismaticJoint:
                                    return new e5(e);
                                case t.b2JointType.e_revoluteJoint:
                                    return new e8(e);
                                case t.b2JointType.e_pulleyJoint:
                                    return new e3(e);
                                case t.b2JointType.e_gearJoint:
                                    return new e0(e);
                                case t.b2JointType.e_wheelJoint:
                                    return new e4(e);
                                case t.b2JointType.e_weldJoint:
                                    return new e6(e);
                                case t.b2JointType.e_frictionJoint:
                                    return new e$(e);
                                case t.b2JointType.e_ropeJoint:
                                    return new e7(e);
                                case t.b2JointType.e_motorJoint:
                                    return new e2(e);
                                case t.b2JointType.e_areaJoint:
                                    return new eK(e)
                            }
                            throw Error()
                        }
                        static _Joint_Destroy(t, e) {}
                        CreateJoint(t) {
                            if (this.IsLocked()) throw Error();
                            let e = i$._Joint_Create(t, null);
                            e.m_prev = null, e.m_next = this.m_jointList, this.m_jointList && (this.m_jointList.m_prev = e), this.m_jointList = e, ++this.m_jointCount, e.m_edgeA.prev = null, e.m_edgeA.next = e.m_bodyA.m_jointList, e.m_bodyA.m_jointList && (e.m_bodyA.m_jointList.prev = e.m_edgeA), e.m_bodyA.m_jointList = e.m_edgeA, e.m_edgeB.prev = null, e.m_edgeB.next = e.m_bodyB.m_jointList, e.m_bodyB.m_jointList && (e.m_bodyB.m_jointList.prev = e.m_edgeB), e.m_bodyB.m_jointList = e.m_edgeB;
                            let i = t.bodyA,
                                s = t.bodyB;
                            if (!t.collideConnected) {
                                let t = s.GetContactList();
                                for (; t;) t.other === i && t.contact.FlagForFiltering(), t = t.next
                            }
                            return e
                        }
                        DestroyJoint(t) {
                            if (this.IsLocked()) throw Error();
                            let e = t.m_collideConnected;
                            t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t === this.m_jointList && (this.m_jointList = t.m_next);
                            let i = t.m_bodyA,
                                s = t.m_bodyB;
                            if (i.SetAwake(!0), s.SetAwake(!0), t.m_edgeA.prev && (t.m_edgeA.prev.next = t.m_edgeA.next), t.m_edgeA.next && (t.m_edgeA.next.prev = t.m_edgeA.prev), t.m_edgeA === i.m_jointList && (i.m_jointList = t.m_edgeA.next), t.m_edgeA.prev = null, t.m_edgeA.next = null, t.m_edgeB.prev && (t.m_edgeB.prev.next = t.m_edgeB.next), t.m_edgeB.next && (t.m_edgeB.next.prev = t.m_edgeB.prev), t.m_edgeB === s.m_jointList && (s.m_jointList = t.m_edgeB.next), t.m_edgeB.prev = null, t.m_edgeB.next = null, i$._Joint_Destroy(t, null), --this.m_jointCount, !e) {
                                let t = s.GetContactList();
                                for (; t;) t.other === i && t.contact.FlagForFiltering(), t = t.next
                            }
                        }
                        CreateParticleSystem(t) {
                            if (this.IsLocked()) throw Error();
                            let e = new iK(t, this);
                            return e.m_prev = null, e.m_next = this.m_particleSystemList, this.m_particleSystemList && (this.m_particleSystemList.m_prev = e), this.m_particleSystemList = e, e
                        }
                        DestroyParticleSystem(t) {
                            if (this.IsLocked()) throw Error();
                            t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), t === this.m_particleSystemList && (this.m_particleSystemList = t.m_next)
                        }
                        CalculateReasonableParticleIterations(t) {
                            return null === this.m_particleSystemList ? 1 : iG(this.m_gravity.Length(), function(t) {
                                let e = 1e37;
                                for (let i = t.GetParticleSystemList(); null !== i; i = i.m_next) e = V(e, i.GetRadius());
                                return e
                            }(this), t)
                        }
                        Step(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.CalculateReasonableParticleIterations(t),
                                r = i$.Step_s_stepTimer.Reset();
                            this.m_newFixture && (this.m_contactManager.FindNewContacts(), this.m_newFixture = !1), this.m_locked = !0;
                            let o = i$.Step_s_step;
                            o.dt = t, o.velocityIterations = e, o.positionIterations = i, o.particleIterations = s, o.inv_dt = t > 0 ? 1 / t : 0, o.dtRatio = this.m_inv_dt0 * t, o.warmStarting = this.m_warmStarting;
                            let n = i$.Step_s_timer.Reset();
                            if (this.m_contactManager.Collide(), this.m_profile.collide = n.GetMilliseconds(), this.m_stepComplete && o.dt > 0) {
                                let t = i$.Step_s_timer.Reset();
                                for (let t = this.m_particleSystemList; t; t = t.m_next) t.Solve(o);
                                this.Solve(o), this.m_profile.solve = t.GetMilliseconds()
                            }
                            if (this.m_continuousPhysics && o.dt > 0) {
                                let t = i$.Step_s_timer.Reset();
                                this.SolveTOI(o), this.m_profile.solveTOI = t.GetMilliseconds()
                            }
                            o.dt > 0 && (this.m_inv_dt0 = o.inv_dt), this.m_clearForces && this.ClearForces(), this.m_locked = !1, this.m_profile.step = r.GetMilliseconds()
                        }
                        ClearForces() {
                            for (let t = this.m_bodyList; t; t = t.m_next) t.m_force.SetZero(), t.m_torque = 0
                        }
                        DrawParticleSystem(t) {
                            if (null === this.m_debugDraw) return;
                            let e = t.GetParticleCount();
                            if (e) {
                                let i = t.GetRadius(),
                                    s = t.GetPositionBuffer();
                                if (t.m_colorBuffer.data) {
                                    let r = t.GetColorBuffer();
                                    this.m_debugDraw.DrawParticles(s, i, r, e)
                                } else this.m_debugDraw.DrawParticles(s, i, null, e)
                            }
                        }
                        DrawDebugData() {
                            if (null === this.m_debugDraw) return;
                            let e = this.m_debugDraw.GetFlags(),
                                i = i$.DrawDebugData_s_color.SetRGB(0, 0, 0);
                            if (e & t.b2DrawFlags.e_shapeBit)
                                for (let e = this.m_bodyList; e; e = e.m_next) {
                                    let s = e.m_xf;
                                    this.m_debugDraw.PushTransform(s);
                                    for (let s = e.GetFixtureList(); s; s = s.m_next) e.IsActive() ? e.GetType() === t.b2BodyType.b2_staticBody ? i.SetRGB(.5, .9, .5) : e.GetType() === t.b2BodyType.b2_kinematicBody ? i.SetRGB(.5, .5, .9) : e.IsAwake() ? i.SetRGB(.9, .7, .7) : i.SetRGB(.6, .6, .6) : i.SetRGB(.5, .5, .3), this.DrawShape(s, i);
                                    this.m_debugDraw.PopTransform(s)
                                }
                            if (e & t.b2DrawFlags.e_particleBit)
                                for (let t = this.m_particleSystemList; t; t = t.m_next) this.DrawParticleSystem(t);
                            if (e & t.b2DrawFlags.e_jointBit)
                                for (let t = this.m_jointList; t; t = t.m_next) this.DrawJoint(t);
                            if (e & t.b2DrawFlags.e_aabbBit) {
                                i.SetRGB(.9, .3, .9);
                                let t = i$.DrawDebugData_s_vs;
                                for (let e = this.m_bodyList; e; e = e.m_next)
                                    if (e.IsActive())
                                        for (let s = e.GetFixtureList(); s; s = s.m_next)
                                            for (let e = 0; e < s.m_proxyCount; ++e) {
                                                let r = s.m_proxies[e].treeNode.aabb;
                                                t[0].Set(r.lowerBound.x, r.lowerBound.y), t[1].Set(r.upperBound.x, r.lowerBound.y), t[2].Set(r.upperBound.x, r.upperBound.y), t[3].Set(r.lowerBound.x, r.upperBound.y), this.m_debugDraw.DrawPolygon(t, 4, i)
                                            }
                            }
                            if (e & t.b2DrawFlags.e_centerOfMassBit)
                                for (let t = this.m_bodyList; t; t = t.m_next) {
                                    let e = i$.DrawDebugData_s_xf;
                                    e.q.Copy(t.m_xf.q), e.p.Copy(t.GetWorldCenter()), this.m_debugDraw.DrawTransform(e)
                                }
                            if (e & t.b2DrawFlags.e_controllerBit)
                                for (let t = this.m_controllerList; t; t = t.m_next) t.Draw(this.m_debugDraw)
                        }
                        QueryAABB(t, e, i) {
                            if (this.m_contactManager.m_broadPhase.Query(e, e => {
                                    let s = e.userData.fixture;
                                    return t ? t.ReportFixture(s) : !i || i(s)
                                }), t instanceof ip)
                                for (let i = this.m_particleSystemList; i; i = i.m_next) t.ShouldQueryParticleSystem(i) && i.QueryAABB(t, e)
                        }
                        QueryAllAABB(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                            return this.QueryAABB(null, t, t => (e.push(t), !0)), e
                        }
                        QueryPointAABB(t, e, i) {
                            if (this.m_contactManager.m_broadPhase.QueryPoint(e, e => {
                                    let s = e.userData.fixture;
                                    return t ? t.ReportFixture(s) : !i || i(s)
                                }), t instanceof ip)
                                for (let i = this.m_particleSystemList; i; i = i.m_next) t.ShouldQueryParticleSystem(i) && i.QueryPointAABB(t, e)
                        }
                        QueryAllPointAABB(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                            return this.QueryPointAABB(null, t, t => (e.push(t), !0)), e
                        }
                        QueryFixtureShape(t, e, i, s, r) {
                            let o = i$.QueryFixtureShape_s_aabb;
                            if (e.ComputeAABB(o, s, i), this.m_contactManager.m_broadPhase.Query(o, o => {
                                    let n = o.userData,
                                        a = n.fixture;
                                    if (tP(e, i, a.GetShape(), n.childIndex, s, a.GetBody().GetTransform())) {
                                        if (t) return t.ReportFixture(a);
                                        if (r) return r(a)
                                    }
                                    return !0
                                }), t instanceof ip)
                                for (let e = this.m_particleSystemList; e; e = e.m_next) t.ShouldQueryParticleSystem(e) && e.QueryAABB(t, o)
                        }
                        QueryAllFixtureShape(t, e, i) {
                            let s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
                            return this.QueryFixtureShape(null, t, e, i, t => (s.push(t), !0)), s
                        }
                        QueryFixturePoint(t, e, i) {
                            if (this.m_contactManager.m_broadPhase.QueryPoint(e, s => {
                                    let r = s.userData.fixture;
                                    if (r.TestPoint(e)) {
                                        if (t) return t.ReportFixture(r);
                                        if (i) return i(r)
                                    }
                                    return !0
                                }), t)
                                for (let i = this.m_particleSystemList; i; i = i.m_next) t.ShouldQueryParticleSystem(i) && i.QueryPointAABB(t, e)
                        }
                        QueryAllFixturePoint(t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                            return this.QueryFixturePoint(null, t, t => (e.push(t), !0)), e
                        }
                        RayCast(t, e, i, s) {
                            let r = i$.RayCast_s_input;
                            if (r.maxFraction = 1, r.p1.Copy(e), r.p2.Copy(i), this.m_contactManager.m_broadPhase.RayCast(r, (r, o) => {
                                    let n = o.userData,
                                        a = n.fixture,
                                        l = n.childIndex,
                                        m = i$.RayCast_s_output;
                                    if (a.RayCast(m, r, l)) {
                                        let r = m.fraction,
                                            o = i$.RayCast_s_point;
                                        if (o.Set((1 - r) * e.x + r * i.x, (1 - r) * e.y + r * i.y), t) return t.ReportFixture(a, o, m.normal, r);
                                        if (s) return s(a, o, m.normal, r)
                                    }
                                    return r.maxFraction
                                }), t)
                                for (let s = this.m_particleSystemList; s; s = s.m_next) t.ShouldQueryParticleSystem(s) && s.RayCast(t, e, i)
                        }
                        RayCastOne(t, e) {
                            let i = null,
                                s = 1;
                            return this.RayCast(null, t, e, (t, e, r, o) => (o < s && (s = o, i = t), s)), i
                        }
                        RayCastAll(t, e) {
                            let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                            return this.RayCast(null, t, e, (t, e, s, r) => (i.push(t), 1)), i
                        }
                        GetBodyList() {
                            return this.m_bodyList
                        }
                        GetJointList() {
                            return this.m_jointList
                        }
                        GetParticleSystemList() {
                            return this.m_particleSystemList
                        }
                        GetContactList() {
                            return this.m_contactManager.m_contactList
                        }
                        SetAllowSleeping(t) {
                            if (t !== this.m_allowSleep && (this.m_allowSleep = t, !this.m_allowSleep))
                                for (let t = this.m_bodyList; t; t = t.m_next) t.SetAwake(!0)
                        }
                        GetAllowSleeping() {
                            return this.m_allowSleep
                        }
                        SetWarmStarting(t) {
                            this.m_warmStarting = t
                        }
                        GetWarmStarting() {
                            return this.m_warmStarting
                        }
                        SetContinuousPhysics(t) {
                            this.m_continuousPhysics = t
                        }
                        GetContinuousPhysics() {
                            return this.m_continuousPhysics
                        }
                        SetSubStepping(t) {
                            this.m_subStepping = t
                        }
                        GetSubStepping() {
                            return this.m_subStepping
                        }
                        GetProxyCount() {
                            return this.m_contactManager.m_broadPhase.GetProxyCount()
                        }
                        GetBodyCount() {
                            return this.m_bodyCount
                        }
                        GetJointCount() {
                            return this.m_jointCount
                        }
                        GetContactCount() {
                            return this.m_contactManager.m_contactCount
                        }
                        GetTreeHeight() {
                            return this.m_contactManager.m_broadPhase.GetTreeHeight()
                        }
                        GetTreeBalance() {
                            return this.m_contactManager.m_broadPhase.GetTreeBalance()
                        }
                        GetTreeQuality() {
                            return this.m_contactManager.m_broadPhase.GetTreeQuality()
                        }
                        SetGravity(t) {
                            let e = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                            if (!L.IsEqualToV(this.m_gravity, t) && (this.m_gravity.Copy(t), e))
                                for (let t = this.m_bodyList; t; t = t.m_next) t.SetAwake(!0)
                        }
                        GetGravity() {
                            return this.m_gravity
                        }
                        IsLocked() {
                            return this.m_locked
                        }
                        SetAutoClearForces(t) {
                            this.m_clearForces = t
                        }
                        GetAutoClearForces() {
                            return this.m_clearForces
                        }
                        ShiftOrigin(t) {
                            if (this.IsLocked()) throw Error();
                            for (let e = this.m_bodyList; e; e = e.m_next) e.m_xf.p.SelfSub(t), e.m_sweep.c0.SelfSub(t), e.m_sweep.c.SelfSub(t);
                            for (let e = this.m_jointList; e; e = e.m_next) e.ShiftOrigin(t);
                            this.m_contactManager.m_broadPhase.ShiftOrigin(t)
                        }
                        GetContactManager() {
                            return this.m_contactManager
                        }
                        GetProfile() {
                            return this.m_profile
                        }
                        Dump(e) {
                            if (this.m_locked) return;
                            e("const g: b2Vec2 = new b2Vec2(%.15f, %.15f);\n", this.m_gravity.x, this.m_gravity.y), e("this.m_world.SetGravity(g);\n"), e("const bodies: b2Body[] = [];\n"), e("const joints: b2Joint[] = [];\n");
                            let i = 0;
                            for (let t = this.m_bodyList; t; t = t.m_next) t.m_islandIndex = i, t.Dump(e), ++i;
                            i = 0;
                            for (let t = this.m_jointList; t; t = t.m_next) t.m_index = i, ++i;
                            for (let i = this.m_jointList; i; i = i.m_next) i.m_type !== t.b2JointType.e_gearJoint && (e("{\n"), i.Dump(e), e("}\n"));
                            for (let i = this.m_jointList; i; i = i.m_next) i.m_type === t.b2JointType.e_gearJoint && (e("{\n"), i.Dump(e), e("}\n"))
                        }
                        DrawJoint(e) {
                            if (null === this.m_debugDraw) return;
                            let i = e.GetBodyA(),
                                s = e.GetBodyB(),
                                r = i.m_xf,
                                o = s.m_xf,
                                n = r.p,
                                a = o.p,
                                l = e.GetAnchorA(i$.DrawJoint_s_p1),
                                m = e.GetAnchorB(i$.DrawJoint_s_p2),
                                h = i$.DrawJoint_s_color.SetRGB(.5, .8, .8);
                            switch (e.m_type) {
                                case t.b2JointType.e_distanceJoint:
                                    this.m_debugDraw.DrawSegment(l, m, h);
                                    break;
                                case t.b2JointType.e_pulleyJoint:
                                    {
                                        let t = e.GetGroundAnchorA(),
                                            i = e.GetGroundAnchorB();this.m_debugDraw.DrawSegment(t, l, h),
                                        this.m_debugDraw.DrawSegment(i, m, h),
                                        this.m_debugDraw.DrawSegment(t, i, h);
                                        break
                                    }
                                case t.b2JointType.e_mouseJoint:
                                    {
                                        let t = i$.DrawJoint_s_c;t.Set(0, 1, 0),
                                        this.m_debugDraw.DrawPoint(l, 4, t),
                                        this.m_debugDraw.DrawPoint(m, 4, t),
                                        t.Set(.8, .8, .8),
                                        this.m_debugDraw.DrawSegment(l, m, t);
                                        break
                                    }
                                default:
                                    this.m_debugDraw.DrawSegment(n, l, h), this.m_debugDraw.DrawSegment(l, m, h), this.m_debugDraw.DrawSegment(a, m, h)
                            }
                        }
                        DrawShape(e, i) {
                            if (null === this.m_debugDraw) return;
                            let s = e.GetShape();
                            switch (s.m_type) {
                                case t.b2ShapeType.e_circleShape:
                                    {
                                        let t = s.m_p,
                                            e = s.m_radius,
                                            r = L.UNITX;this.m_debugDraw.DrawSolidCircle(t, e, r, i);
                                        break
                                    }
                                case t.b2ShapeType.e_edgeShape:
                                    {
                                        let t = s.m_vertex1,
                                            e = s.m_vertex2;this.m_debugDraw.DrawSegment(t, e, i);
                                        break
                                    }
                                case t.b2ShapeType.e_chainShape:
                                    {
                                        let t = s.m_count,
                                            e = s.m_vertices,
                                            r = i$.DrawShape_s_ghostColor.SetRGBA(.75 * i.r, .75 * i.g, .75 * i.b, i.a),
                                            o = e[0];
                                        if (this.m_debugDraw.DrawPoint(o, 4, i), s.m_hasPrevVertex) {
                                            let t = s.m_prevVertex;
                                            this.m_debugDraw.DrawSegment(t, o, r), this.m_debugDraw.DrawCircle(t, .1, r)
                                        }
                                        for (let s = 1; s < t; ++s) {
                                            let t = e[s];
                                            this.m_debugDraw.DrawSegment(o, t, i), this.m_debugDraw.DrawPoint(t, 4, i), o = t
                                        }
                                        if (s.m_hasNextVertex) {
                                            let t = s.m_nextVertex;
                                            this.m_debugDraw.DrawSegment(t, o, r), this.m_debugDraw.DrawCircle(t, .1, r)
                                        }
                                        break
                                    }
                                case t.b2ShapeType.e_polygonShape:
                                    {
                                        let t = s.m_count,
                                            e = s.m_vertices;this.m_debugDraw.DrawSolidPolygon(e, t, i)
                                    }
                            }
                        }
                        Solve(e) {
                            for (let t = this.m_bodyList; t; t = t.m_next) t.m_xf0.Copy(t.m_xf);
                            for (let t = this.m_controllerList; t; t = t.m_next) t.Step(e);
                            this.m_profile.solveInit = 0, this.m_profile.solveVelocity = 0, this.m_profile.solvePosition = 0;
                            let i = this.m_island;
                            i.Initialize(this.m_bodyCount, this.m_contactManager.m_contactCount, this.m_jointCount, null, this.m_contactManager.m_contactListener);
                            for (let t = this.m_bodyList; t; t = t.m_next) t.m_islandFlag = !1;
                            for (let t = this.m_contactManager.m_contactList; t; t = t.m_next) t.m_islandFlag = !1;
                            for (let t = this.m_jointList; t; t = t.m_next) t.m_islandFlag = !1;
                            let s = this.s_stack;
                            for (let r = this.m_bodyList; r; r = r.m_next) {
                                if (r.m_islandFlag || !r.IsAwake() || !r.IsActive() || r.GetType() === t.b2BodyType.b2_staticBody) continue;
                                i.Clear();
                                let o = 0;
                                for (s[o++] = r, r.m_islandFlag = !0; o > 0;) {
                                    let e = s[--o];
                                    if (!e) throw Error();
                                    if (i.AddBody(e), e.m_awakeFlag = !0, e.GetType() !== t.b2BodyType.b2_staticBody) {
                                        for (let t = e.m_contactList; t; t = t.next) {
                                            let e = t.contact;
                                            if (e.m_islandFlag || !e.IsEnabled() || !e.IsTouching()) continue;
                                            let r = e.m_fixtureA.m_isSensor,
                                                n = e.m_fixtureB.m_isSensor;
                                            if (r || n) continue;
                                            i.AddContact(e), e.m_islandFlag = !0;
                                            let a = t.other;
                                            if (!a) throw Error();
                                            a.m_islandFlag || (s[o++] = a, a.m_islandFlag = !0)
                                        }
                                        for (let t = e.m_jointList; t; t = t.next) {
                                            if (t.joint.m_islandFlag) continue;
                                            let e = t.other;
                                            e.IsActive() && (i.AddJoint(t.joint), t.joint.m_islandFlag = !0, e.m_islandFlag || (s[o++] = e, e.m_islandFlag = !0))
                                        }
                                    }
                                }
                                let n = new ix;
                                i.Solve(n, e, this.m_gravity, this.m_allowSleep), this.m_profile.solveInit += n.solveInit, this.m_profile.solveVelocity += n.solveVelocity, this.m_profile.solvePosition += n.solvePosition;
                                for (let e = 0; e < i.m_bodyCount; ++e) {
                                    let s = i.m_bodies[e];
                                    s.GetType() === t.b2BodyType.b2_staticBody && (s.m_islandFlag = !1)
                                }
                            }
                            for (let t = 0; t < s.length && s[t]; ++t) s[t] = null;
                            let r = new N;
                            for (let e = this.m_bodyList; e; e = e.m_next) e.m_islandFlag && e.GetType() !== t.b2BodyType.b2_staticBody && e.SynchronizeFixtures();
                            this.m_contactManager.FindNewContacts(), this.m_profile.broadphase = r.GetMilliseconds()
                        }
                        SolveTOI(e) {
                            let i = this.m_island;
                            if (i.Initialize(64, 32, 0, null, this.m_contactManager.m_contactListener), this.m_stepComplete) {
                                for (let t = this.m_bodyList; t; t = t.m_next) t.m_islandFlag = !1, t.m_sweep.alpha0 = 0;
                                for (let t = this.m_contactManager.m_contactList; t; t = t.m_next) t.m_toiFlag = !1, t.m_islandFlag = !1, t.m_toiCount = 0, t.m_toi = 1
                            }
                            for (;;) {
                                let s = null,
                                    r = 1;
                                for (let e = this.m_contactManager.m_contactList; e; e = e.m_next) {
                                    if (!e.IsEnabled() || e.m_toiCount > 8) continue;
                                    let i = 1;
                                    if (e.m_toiFlag) i = e.m_toi;
                                    else {
                                        let s = e.GetFixtureA(),
                                            r = e.GetFixtureB();
                                        if (s.IsSensor() || r.IsSensor()) continue;
                                        let o = s.GetBody(),
                                            n = r.GetBody(),
                                            a = o.m_type,
                                            l = n.m_type,
                                            m = o.IsAwake() && a !== t.b2BodyType.b2_staticBody,
                                            h = n.IsAwake() && l !== t.b2BodyType.b2_staticBody;
                                        if (!m && !h) continue;
                                        let _ = o.IsBullet() || a !== t.b2BodyType.b2_dynamicBody,
                                            u = n.IsBullet() || l !== t.b2BodyType.b2_dynamicBody;
                                        if (!_ && !u) continue;
                                        let c = o.m_sweep.alpha0;
                                        o.m_sweep.alpha0 < n.m_sweep.alpha0 ? (c = n.m_sweep.alpha0, o.m_sweep.Advance(c)) : n.m_sweep.alpha0 < o.m_sweep.alpha0 && (c = o.m_sweep.alpha0, n.m_sweep.Advance(c));
                                        let d = e.GetChildIndexA(),
                                            p = e.GetChildIndexB(),
                                            f = i$.SolveTOI_s_toi_input;
                                        f.proxyA.SetShape(s.GetShape(), d), f.proxyB.SetShape(r.GetShape(), p), f.sweepA.Copy(o.m_sweep), f.sweepB.Copy(n.m_sweep), f.tMax = 1;
                                        let y = i$.SolveTOI_s_toi_output;
                                        t2(y, f);
                                        let x = y.t;
                                        i = y.state === t.b2TOIOutputState.e_touching ? V(c + (1 - c) * x, 1) : 1, e.m_toi = i, e.m_toiFlag = !0
                                    }
                                    i < r && (s = e, r = i)
                                }
                                if (null === s || .9999 < r) {
                                    this.m_stepComplete = !0;
                                    break
                                }
                                let o = s.GetFixtureA(),
                                    n = s.GetFixtureB(),
                                    a = o.GetBody(),
                                    l = n.GetBody(),
                                    m = i$.SolveTOI_s_backup1.Copy(a.m_sweep),
                                    h = i$.SolveTOI_s_backup2.Copy(l.m_sweep);
                                if (a.Advance(r), l.Advance(r), s.Update(this.m_contactManager.m_contactListener), s.m_toiFlag = !1, ++s.m_toiCount, !s.IsEnabled() || !s.IsTouching()) {
                                    s.SetEnabled(!1), a.m_sweep.Copy(m), l.m_sweep.Copy(h), a.SynchronizeTransform(), l.SynchronizeTransform();
                                    continue
                                }
                                a.SetAwake(!0), l.SetAwake(!0), i.Clear(), i.AddBody(a), i.AddBody(l), i.AddContact(s), a.m_islandFlag = !0, l.m_islandFlag = !0, s.m_islandFlag = !0;
                                for (let e = 0; e < 2; ++e) {
                                    let s = 0 === e ? a : l;
                                    if (s.m_type === t.b2BodyType.b2_dynamicBody)
                                        for (let e = s.m_contactList; e && i.m_bodyCount !== i.m_bodyCapacity && i.m_contactCount !== i.m_contactCapacity; e = e.next) {
                                            let o = e.contact;
                                            if (o.m_islandFlag) continue;
                                            let n = e.other;
                                            if (n.m_type === t.b2BodyType.b2_dynamicBody && !s.IsBullet() && !n.IsBullet()) continue;
                                            let a = o.m_fixtureA.m_isSensor,
                                                l = o.m_fixtureB.m_isSensor;
                                            if (a || l) continue;
                                            let m = i$.SolveTOI_s_backup.Copy(n.m_sweep);
                                            n.m_islandFlag || n.Advance(r), o.Update(this.m_contactManager.m_contactListener), o.IsEnabled() && o.IsTouching() ? (o.m_islandFlag = !0, i.AddContact(o), n.m_islandFlag || (n.m_islandFlag = !0, n.m_type !== t.b2BodyType.b2_staticBody && n.SetAwake(!0), i.AddBody(n))) : (n.m_sweep.Copy(m), n.SynchronizeTransform())
                                        }
                                }
                                let _ = i$.SolveTOI_s_subStep;
                                _.dt = (1 - r) * e.dt, _.inv_dt = 1 / _.dt, _.dtRatio = 1, _.positionIterations = 20, _.velocityIterations = e.velocityIterations, _.particleIterations = e.particleIterations, _.warmStarting = !1, i.SolveTOI(_, a.m_islandIndex, l.m_islandIndex);
                                for (let e = 0; e < i.m_bodyCount; ++e) {
                                    let s = i.m_bodies[e];
                                    if (s.m_islandFlag = !1, s.m_type === t.b2BodyType.b2_dynamicBody) {
                                        s.SynchronizeFixtures();
                                        for (let t = s.m_contactList; t; t = t.next) t.contact.m_toiFlag = !1, t.contact.m_islandFlag = !1
                                    }
                                }
                                if (this.m_contactManager.FindNewContacts(), this.m_subStepping) {
                                    this.m_stepComplete = !1;
                                    break
                                }
                            }
                        }
                        AddController(t) {
                            return t.m_next = this.m_controllerList, t.m_prev = null, this.m_controllerList && (this.m_controllerList.m_prev = t), this.m_controllerList = t, ++this.m_controllerCount, t
                        }
                        RemoveController(t) {
                            return t.m_prev && (t.m_prev.m_next = t.m_next), t.m_next && (t.m_next.m_prev = t.m_prev), this.m_controllerList === t && (this.m_controllerList = t.m_next), --this.m_controllerCount, t.m_prev = null, t.m_next = null, t
                        }
                        constructor(t) {
                            this.m_newFixture = !1, this.m_locked = !1, this.m_clearForces = !0, this.m_contactManager = new iy, this.m_bodyList = null, this.m_jointList = null, this.m_particleSystemList = null, this.m_bodyCount = 0, this.m_jointCount = 0, this.m_gravity = new L, this.m_allowSleep = !0, this.m_destructionListener = null, this.m_debugDraw = null, this.m_inv_dt0 = 0, this.m_warmStarting = !0, this.m_continuousPhysics = !0, this.m_subStepping = !1, this.m_stepComplete = !0, this.m_profile = new ix, this.m_island = new iP, this.s_stack = [], this.m_controllerList = null, this.m_controllerCount = 0, this.m_gravity.Copy(t)
                        }
                    }
                    i$.Step_s_step = new iB, i$.Step_s_stepTimer = new N, i$.Step_s_timer = new N, i$.DrawDebugData_s_color = new O(0, 0, 0), i$.DrawDebugData_s_vs = L.MakeArray(4), i$.DrawDebugData_s_xf = new J, i$.QueryFixtureShape_s_aabb = new tC, i$.RayCast_s_input = new tb, i$.RayCast_s_output = new tA, i$.RayCast_s_point = new L, i$.DrawJoint_s_p1 = new L, i$.DrawJoint_s_p2 = new L, i$.DrawJoint_s_color = new O(.5, .8, .8), i$.DrawJoint_s_c = new O, i$.DrawShape_s_ghostColor = new O, i$.SolveTOI_s_subStep = new iB, i$.SolveTOI_s_backup = new j, i$.SolveTOI_s_backup1 = new j, i$.SolveTOI_s_backup2 = new j, i$.SolveTOI_s_toi_input = new tO, i$.SolveTOI_s_toi_output = new tN;
                    class i0 {
                        constructor(t, e) {
                            this.prevBody = null, this.nextBody = null, this.prevController = null, this.nextController = null, this.controller = t, this.body = e
                        }
                    }
                    class i2 {
                        GetNext() {
                            return this.m_next
                        }
                        GetPrev() {
                            return this.m_prev
                        }
                        GetBodyList() {
                            return this.m_bodyList
                        }
                        AddBody(t) {
                            let e = new i0(this, t);
                            e.nextBody = this.m_bodyList, e.prevBody = null, this.m_bodyList && (this.m_bodyList.prevBody = e), this.m_bodyList = e, ++this.m_bodyCount, e.nextController = t.m_controllerList, e.prevController = null, t.m_controllerList && (t.m_controllerList.prevController = e), t.m_controllerList = e, ++t.m_controllerCount
                        }
                        RemoveBody(t) {
                            if (this.m_bodyCount <= 0) throw Error();
                            let e = this.m_bodyList;
                            for (; e && e.body !== t;) e = e.nextBody;
                            if (null === e) throw Error();
                            e.prevBody && (e.prevBody.nextBody = e.nextBody), e.nextBody && (e.nextBody.prevBody = e.prevBody), this.m_bodyList === e && (this.m_bodyList = e.nextBody), --this.m_bodyCount, e.nextController && (e.nextController.prevController = e.prevController), e.prevController && (e.prevController.nextController = e.nextController), t.m_controllerList === e && (t.m_controllerList = e.nextController), --t.m_controllerCount
                        }
                        Clear() {
                            for (; this.m_bodyList;) this.RemoveBody(this.m_bodyList.body);
                            this.m_bodyCount = 0
                        }
                        constructor() {
                            this.m_bodyList = null, this.m_bodyCount = 0, this.m_prev = null, this.m_next = null
                        }
                    }
                    class i1 extends i2 {
                        Step(t) {
                            let e = L.MulSV(t.dt, this.A, i1.Step_s_dtA);
                            for (let t = this.m_bodyList; t; t = t.nextBody) {
                                let i = t.body;
                                i.IsAwake() && i.SetLinearVelocity(L.AddVV(i.GetLinearVelocity(), e, L.s_t0))
                            }
                        }
                        Draw(t) {}
                        constructor() {
                            super(...arguments), this.A = new L(0, 0)
                        }
                    }
                    i1.Step_s_dtA = new L;
                    class i5 extends i2 {
                        Step(t) {
                            if (this.invSqr)
                                for (let t = this.m_bodyList; t; t = t.nextBody) {
                                    let e = t.body,
                                        i = e.GetWorldCenter(),
                                        s = e.GetMass();
                                    for (let r = this.m_bodyList; r && r !== t; r = r.nextBody) {
                                        let t = r.body,
                                            o = t.GetWorldCenter(),
                                            n = t.GetMass(),
                                            a = o.x - i.x,
                                            l = o.y - i.y,
                                            m = a * a + l * l;
                                        if (m < 1e-5) continue;
                                        let h = i5.Step_s_f.Set(a, l);
                                        h.SelfMul(this.G / m / G(m) * s * n), e.IsAwake() && e.ApplyForce(h, i), t.IsAwake() && t.ApplyForce(h.SelfMul(-1), o)
                                    }
                                } else
                                    for (let t = this.m_bodyList; t; t = t.nextBody) {
                                        let e = t.body,
                                            i = e.GetWorldCenter(),
                                            s = e.GetMass();
                                        for (let r = this.m_bodyList; r && r !== t; r = r.nextBody) {
                                            let t = r.body,
                                                o = t.GetWorldCenter(),
                                                n = t.GetMass(),
                                                a = o.x - i.x,
                                                l = o.y - i.y,
                                                m = a * a + l * l;
                                            if (m < 1e-5) continue;
                                            let h = i5.Step_s_f.Set(a, l);
                                            h.SelfMul(this.G / m * s * n), e.IsAwake() && e.ApplyForce(h, i), t.IsAwake() && t.ApplyForce(h.SelfMul(-1), o)
                                        }
                                    }
                        }
                        Draw(t) {}
                        constructor() {
                            super(...arguments), this.G = 1, this.invSqr = !0
                        }
                    }
                    i5.Step_s_f = new L;
                    class i3 extends i2 {
                        Step(t) {
                            let e = t.dt;
                            if (!(e <= 1e-5)) {
                                e > this.maxTimestep && this.maxTimestep > 0 && (e = this.maxTimestep);
                                for (let t = this.m_bodyList; t; t = t.nextBody) {
                                    let i = t.body;
                                    if (!i.IsAwake()) continue;
                                    let s = i.GetWorldVector(q.MulMV(this.T, i.GetLocalVector(i.GetLinearVelocity(), L.s_t0), L.s_t1), i3.Step_s_damping);
                                    i.SetLinearVelocity(L.AddVV(i.GetLinearVelocity(), L.MulSV(e, s, L.s_t0), L.s_t1))
                                }
                            }
                        }
                        Draw(t) {}
                        SetAxisAligned(t, e) {
                            this.T.ex.x = -t, this.T.ex.y = 0, this.T.ey.x = 0, this.T.ey.y = -e, this.maxTimestep = t > 0 || e > 0 ? 1 / w(t, e) : 0
                        }
                        constructor() {
                            super(...arguments), this.T = new q, this.maxTimestep = 0
                        }
                    }
                    i3.Step_s_damping = new L;
                    class i8 {
                        GetVertexCount() {
                            return this.m_count
                        }
                        GetVertices() {
                            return this.m_ps
                        }
                        Initialize(t) {
                            this.m_count = t.count, this.m_ps = L.MakeArray(this.m_count), this.m_p0s = L.MakeArray(this.m_count), this.m_vs = L.MakeArray(this.m_count), this.m_ims = C(this.m_count);
                            for (let e = 0; e < this.m_count; ++e) {
                                this.m_ps[e].Copy(t.vertices[e]), this.m_p0s[e].Copy(t.vertices[e]), this.m_vs[e].SetZero();
                                let i = t.masses[e];
                                this.m_ims[e] = i > 0 ? 1 / i : 0
                            }
                            let e = this.m_count - 1,
                                i = this.m_count - 2;
                            this.m_Ls = C(e), this.m_as = C(i);
                            for (let t = 0; t < e; ++t) {
                                let e = this.m_ps[t],
                                    i = this.m_ps[t + 1];
                                this.m_Ls[t] = L.DistanceVV(e, i)
                            }
                            for (let t = 0; t < i; ++t) {
                                let e = this.m_ps[t],
                                    i = this.m_ps[t + 1],
                                    s = this.m_ps[t + 2],
                                    r = L.SubVV(i, e, L.s_t0),
                                    o = L.SubVV(s, i, L.s_t1),
                                    n = L.CrossVV(r, o),
                                    a = L.DotVV(r, o);
                                this.m_as[t] = T(n, a)
                            }
                            this.m_gravity.Copy(t.gravity), this.m_damping = t.damping, this.m_k2 = t.k2, this.m_k3 = t.k3
                        }
                        Step(t, e) {
                            if (0 === t) return;
                            let i = Math.exp(-t * this.m_damping);
                            for (let e = 0; e < this.m_count; ++e) this.m_p0s[e].Copy(this.m_ps[e]), this.m_ims[e] > 0 && this.m_vs[e].SelfMulAdd(t, this.m_gravity), this.m_vs[e].SelfMul(i), this.m_ps[e].SelfMulAdd(t, this.m_vs[e]);
                            for (let t = 0; t < e; ++t) this.SolveC2(), this.SolveC3(), this.SolveC2();
                            let s = 1 / t;
                            for (let t = 0; t < this.m_count; ++t) L.MulSV(s, L.SubVV(this.m_ps[t], this.m_p0s[t], L.s_t0), this.m_vs[t])
                        }
                        SolveC2() {
                            let t = this.m_count - 1;
                            for (let e = 0; e < t; ++e) {
                                let t = this.m_ps[e],
                                    i = this.m_ps[e + 1],
                                    s = L.SubVV(i, t, i8.s_d),
                                    r = s.Normalize(),
                                    o = this.m_ims[e],
                                    n = this.m_ims[e + 1];
                                if (o + n === 0) continue;
                                let a = o / (o + n),
                                    l = n / (o + n);
                                t.SelfMulSub(this.m_k2 * a * (this.m_Ls[e] - r), s), i.SelfMulAdd(this.m_k2 * l * (this.m_Ls[e] - r), s)
                            }
                        }
                        SetAngle(t) {
                            let e = this.m_count - 2;
                            for (let i = 0; i < e; ++i) this.m_as[i] = t
                        }
                        SolveC3() {
                            let t = this.m_count - 2;
                            for (let e = 0; e < t; ++e) {
                                let t = this.m_ps[e],
                                    i = this.m_ps[e + 1],
                                    s = this.m_ps[e + 2],
                                    r = this.m_ims[e],
                                    o = this.m_ims[e + 1],
                                    n = this.m_ims[e + 2],
                                    a = L.SubVV(i, t, i8.s_d1),
                                    l = L.SubVV(s, i, i8.s_d2),
                                    m = a.LengthSquared(),
                                    h = l.LengthSquared();
                                if (m * h == 0) continue;
                                let _ = T(L.CrossVV(a, l), L.DotVV(a, l)),
                                    u = L.MulSV(-1 / m, a.SelfSkew(), i8.s_Jd1),
                                    c = L.MulSV(1 / h, l.SelfSkew(), i8.s_Jd2),
                                    d = L.NegV(u, i8.s_J1),
                                    p = L.SubVV(u, c, i8.s_J2),
                                    f = r * L.DotVV(d, d) + o * L.DotVV(p, p) + n * L.DotVV(c, c);
                                if (0 === f) continue;
                                f = 1 / f;
                                let y = _ - this.m_as[e];
                                for (; y > 3.14159265359;) y = (_ -= 6.28318530718) - this.m_as[e];
                                for (; y < -3.14159265359;) y = (_ += 6.28318530718) - this.m_as[e];
                                let x = -this.m_k3 * f * y;
                                t.SelfMulAdd(r * x, d), i.SelfMulAdd(o * x, p), s.SelfMulAdd(n * x, c)
                            }
                        }
                        Draw(t) {
                            let e = new O(.4, .5, .7);
                            for (let i = 0; i < this.m_count - 1; ++i) t.DrawSegment(this.m_ps[i], this.m_ps[i + 1], e)
                        }
                        constructor() {
                            this.m_count = 0, this.m_ps = [], this.m_p0s = [], this.m_vs = [], this.m_ims = [], this.m_Ls = [], this.m_as = [], this.m_gravity = new L, this.m_damping = 0, this.m_k2 = 1, this.m_k3 = .1
                        }
                    }
                    i8.s_d = new L, i8.s_d1 = new L, i8.s_d2 = new L, i8.s_Jd1 = new L, i8.s_Jd2 = new L, i8.s_J1 = new L, i8.s_J2 = new L, t.b2Assert = function(t) {
                        for (var e = arguments.length, i = Array(e > 1 ? e - 1 : 0), s = 1; s < e; s++) i[s - 1] = arguments[s];
                        if (!t) throw Error(...i)
                    }, t.b2Maybe = d, t.b2_maxFloat = 1e37, t.b2_epsilon = 1e-5, t.b2_epsilon_sq = p, t.b2_pi = 3.14159265359, t.b2_maxManifoldPoints = 2, t.b2_maxPolygonVertices = 8, t.b2_aabbExtension = .1, t.b2_aabbMultiplier = 2, t.b2_linearSlop = .008, t.b2_angularSlop = f, t.b2_polygonRadius = .016, t.b2_maxSubSteps = 8, t.b2_maxTOIContacts = 32, t.b2_velocityThreshold = 1, t.b2_maxLinearCorrection = .2, t.b2_maxAngularCorrection = y, t.b2_maxTranslation = 2, t.b2_maxTranslationSquared = 4, t.b2_maxRotation = 1.570796326795, t.b2_maxRotationSquared = x, t.b2_baumgarte = .2, t.b2_toiBaumgarte = .75, t.b2_invalidParticleIndex = -1, t.b2_maxParticleIndex = 2147483647, t.b2_particleStride = .75, t.b2_minParticleWeight = 1, t.b2_maxParticlePressure = .25, t.b2_maxParticleForce = .5, t.b2_maxTriadDistance = 2, t.b2_maxTriadDistanceSquared = 4, t.b2_minParticleSystemBufferCapacity = 256, t.b2_barrierCollisionTime = 2.5, t.b2_timeToSleep = .5, t.b2_linearSleepTolerance = .01, t.b2_angularSleepTolerance = B, t.b2Alloc = function(t) {
                        return null
                    }, t.b2Free = function(t) {}, t.b2Log = function(t) {
                        for (var e = arguments.length, i = Array(e > 1 ? e - 1 : 0), s = 1; s < e; s++) i[s - 1] = arguments[s]
                    }, t.b2Version = S, t.b2_version = b, t.b2_branch = "master", t.b2_commit = "fbf51801d80fc389d43dc46524520e89043b6faf", t.b2ParseInt = function(t) {
                        return parseInt(t, 10)
                    }, t.b2ParseUInt = function(t) {
                        return Math.abs(parseInt(t, 10))
                    }, t.b2MakeArray = A, t.b2MakeNullArray = function(t) {
                        let e = [];
                        for (let i = 0; i < t; ++i) e.push(null);
                        return e
                    }, t.b2MakeNumberArray = C, t.b2_pi_over_180 = g, t.b2_180_over_pi = 57.29577951307855, t.b2_two_pi = 6.28318530718, t.b2Abs = v, t.b2Min = V, t.b2Max = w, t.b2Clamp = M, t.b2Swap = function(t, e) {
                        let i = t[0];
                        t[0] = e[0], e[0] = i
                    }, t.b2IsValid = P, t.b2Sq = function(t) {
                        return t * t
                    }, t.b2InvSqrt = I, t.b2Sqrt = G, t.b2Pow = D, t.b2DegToRad = function(t) {
                        return t * g
                    }, t.b2RadToDeg = function(t) {
                        return 57.29577951307855 * t
                    }, t.b2Cos = Math.cos, t.b2Sin = Math.sin, t.b2Acos = Math.acos, t.b2Asin = F, t.b2Atan2 = T, t.b2NextPowerOfTwo = function(t) {
                        return t |= t >> 1 & 2147483647, t |= t >> 2 & 1073741823, t |= t >> 4 & 268435455, t |= t >> 8 & 16777215, 1 + (t |= t >> 16 & 65535)
                    }, t.b2IsPowerOfTwo = function(t) {
                        return t > 0 && 0 == (t & t - 1)
                    }, t.b2Random = function() {
                        return 2 * Math.random() - 1
                    }, t.b2RandomRange = function(t, e) {
                        return (e - t) * Math.random() + t
                    }, t.b2Vec2 = L, t.b2Vec2_zero = R, t.b2Vec3 = k, t.b2Mat22 = q, t.b2Mat33 = z, t.b2Rot = E, t.b2Transform = J, t.b2Sweep = j, t.b2Color = O, t.b2Draw = class {
                        SetFlags(t) {
                            this.m_drawFlags = t
                        }
                        GetFlags() {
                            return this.m_drawFlags
                        }
                        AppendFlags(t) {
                            this.m_drawFlags |= t
                        }
                        ClearFlags(t) {
                            this.m_drawFlags &= ~t
                        }
                        constructor() {
                            this.m_drawFlags = 0
                        }
                    }, t.b2Timer = N, t.b2Counter = class {
                        GetCount() {
                            return this.m_count
                        }
                        GetMinCount() {
                            return this.m_min_count
                        }
                        GetMaxCount() {
                            return this.m_max_count
                        }
                        ResetCount() {
                            let t = this.m_count;
                            return this.m_count = 0, t
                        }
                        ResetMinCount() {
                            this.m_min_count = 0
                        }
                        ResetMaxCount() {
                            this.m_max_count = 0
                        }
                        Increment() {
                            this.m_count++, this.m_max_count < this.m_count && (this.m_max_count = this.m_count)
                        }
                        Decrement() {
                            this.m_count--, this.m_min_count > this.m_count && (this.m_min_count = this.m_count)
                        }
                        constructor() {
                            this.m_count = 0, this.m_min_count = 0, this.m_max_count = 0
                        }
                    }, t.b2GrowableStack = X, t.b2BlockAllocator = class {}, t.b2StackAllocator = class {}, t.b2ContactFeature = tp, t.b2ContactID = tf, t.b2ManifoldPoint = ty, t.b2Manifold = tx, t.b2WorldManifold = tB, t.b2GetPointStates = function(e, i, s, r) {
                        let o;
                        for (o = 0; o < s.pointCount; ++o) {
                            let i = s.points[o].id.key;
                            e[o] = t.b2PointState.b2_removeState;
                            for (let s = 0, n = r.pointCount; s < n; ++s)
                                if (r.points[s].id.key === i) {
                                    e[o] = t.b2PointState.b2_persistState;
                                    break
                                }
                        }
                        for (; o < 2; ++o) e[o] = t.b2PointState.b2_nullState;
                        for (o = 0; o < r.pointCount; ++o) {
                            let e = r.points[o].id.key;
                            i[o] = t.b2PointState.b2_addState;
                            for (let r = 0, n = s.pointCount; r < n; ++r)
                                if (s.points[r].id.key === e) {
                                    i[o] = t.b2PointState.b2_persistState;
                                    break
                                }
                        }
                        for (; o < 2; ++o) i[o] = t.b2PointState.b2_nullState
                    }, t.b2ClipVertex = tS, t.b2RayCastInput = tb, t.b2RayCastOutput = tA, t.b2AABB = tC, t.b2TestOverlapAABB = tg, t.b2ClipSegmentToLine = tv, t.b2TestOverlapShape = tP, t.b2DistanceProxy = U, t.b2SimplexCache = W, t.b2DistanceInput = Z, t.b2DistanceOutput = H, t.b2ShapeCastInput = class {
                        constructor() {
                            this.proxyA = new U, this.proxyB = new U, this.transformA = new J, this.transformB = new J, this.translationB = new L
                        }
                    }, t.b2ShapeCastOutput = class {
                        constructor() {
                            this.point = new L, this.normal = new L, this.lambda = 0, this.iterations = 0
                        }
                    }, t.b2_gjk_reset = function() {
                        t.b2_gjkCalls = 0, t.b2_gjkIters = 0, t.b2_gjkMaxIters = 0
                    }, t.b2SimplexVertex = Q, t.b2Simplex = Y, t.b2Distance = tn, t.b2ShapeCast = function(t, e) {
                        t.iterations = 0, t.lambda = 1, t.normal.SetZero(), t.point.SetZero();
                        let i = e.proxyA,
                            s = e.proxyB,
                            r = w(i.m_radius, .016),
                            o = w(s.m_radius, .016),
                            n = e.transformA,
                            a = e.transformB,
                            l = e.translationB,
                            m = ta.Set(0, 0),
                            h = 0;
                        tl.m_count = 0;
                        let _ = tl.m_vertices,
                            u = i.GetSupport(E.MulTRV(n.q, L.NegV(l, L.s_t1), L.s_t0)),
                            c = J.MulXV(n, i.GetVertex(u), tm),
                            d = s.GetSupport(E.MulTRV(a.q, l, L.s_t0)),
                            p = J.MulXV(a, s.GetVertex(d), th),
                            f = L.SubVV(c, p, t_),
                            y = w(.016, r + o - .016),
                            x = 0;
                        for (; x < 20 && v(f.Length() - y) > .004;) {
                            t.iterations += 1, u = i.GetSupport(E.MulTRV(n.q, L.NegV(f, L.s_t1), L.s_t0)), c = J.MulXV(n, i.GetVertex(u), tm), d = s.GetSupport(E.MulTRV(a.q, f, L.s_t0)), p = J.MulXV(a, s.GetVertex(d), th);
                            let e = L.SubVV(c, p, tu);
                            f.Normalize();
                            let r = L.DotVV(f, e),
                                o = L.DotVV(f, l);
                            if (r - y > h * o) {
                                if (o <= 0 || (h = (r - y) / o) > 1) return !1;
                                m.Copy(f).SelfNeg(), tl.m_count = 0
                            }
                            let B = _[tl.m_count];
                            switch (B.indexA = d, B.wA.Copy(p).SelfMulAdd(h, l), B.indexB = u, B.wB.Copy(c), B.w.Copy(B.wB).SelfSub(B.wA), B.a = 1, tl.m_count += 1, tl.m_count) {
                                case 1:
                                    break;
                                case 2:
                                    tl.Solve2();
                                    break;
                                case 3:
                                    tl.Solve3()
                            }
                            if (3 === tl.m_count) return !1;
                            tl.GetClosestPoint(f), ++x
                        }
                        return tl.GetWitnessPoints(tc, td), f.LengthSquared() > 0 && (m.Copy(f).SelfNeg(), m.Normalize()), t.normal.Copy(m), t.lambda = h, t.iterations = x, !0
                    }, t.b2Pair = tF, t.b2BroadPhase = tT, t.b2PairLessThan = tL, t.b2TreeNode = tG, t.b2DynamicTree = tD, t.b2_toi_reset = function() {
                        t.b2_toiTime = 0, t.b2_toiMaxTime = 0, t.b2_toiCalls = 0, t.b2_toiIters = 0, t.b2_toiMaxIters = 0, t.b2_toiRootIters = 0, t.b2_toiMaxRootIters = 0
                    }, t.b2TOIInput = tO, t.b2TOIOutput = tN, t.b2SeparationFunction = tX, t.b2TimeOfImpact = t2, t.b2CollideCircles = t3, t.b2CollidePolygonAndCircle = t4, t.b2CollidePolygons = eb, t.b2CollideEdgeAndCircle = eI, t.b2CollideEdgeAndPolygon = eL, t.b2MassData = eR, t.b2Shape = ek, t.b2CircleShape = eq, t.b2PolygonShape = ez, t.b2EdgeShape = eE, t.b2ChainShape = eJ, t.b2Filter = ej, t.b2FixtureDef = eO, t.b2FixtureProxy = eN, t.b2Fixture = eX, t.b2BodyDef = class {
                        constructor() {
                            this.type = t.b2BodyType.b2_staticBody, this.position = new L(0, 0), this.angle = 0, this.linearVelocity = new L(0, 0), this.angularVelocity = 0, this.linearDamping = 0, this.angularDamping = 0, this.allowSleep = !0, this.awake = !0, this.fixedRotation = !1, this.bullet = !1, this.active = !0, this.userData = null, this.gravityScale = 1
                        }
                    }, t.b2Body = eU, t.b2World = i$, t.b2DestructionListener = class {
                        SayGoodbyeJoint(t) {}
                        SayGoodbyeFixture(t) {}
                        SayGoodbyeParticleGroup(t) {}
                        SayGoodbyeParticle(t, e) {}
                    }, t.b2ContactFilter = iu, t.b2ContactImpulse = ic, t.b2ContactListener = id, t.b2QueryCallback = ip, t.b2RayCastCallback = class {
                        ReportFixture(t, e, i, s) {
                            return s
                        }
                        ReportParticle(t, e, i, s, r) {
                            return 0
                        }
                        ShouldQueryParticleSystem(t) {
                            return !0
                        }
                    }, t.b2Island = iP, t.b2Profile = ix, t.b2TimeStep = iB, t.b2Position = iS, t.b2Velocity = ib, t.b2SolverData = iA, t.b2ContactManager = iy, t.b2MixFriction = function(t, e) {
                        return G(t * e)
                    }, t.b2MixRestitution = e9, t.b2ContactEdge = it, t.b2Contact = ie, t.b2ContactRegister = ih, t.b2ContactFactory = i_, t.g_blockSolve = !1, t.b2VelocityConstraintPoint = iC, t.b2ContactVelocityConstraint = ig, t.b2ContactPositionConstraint = iv, t.b2ContactSolverDef = iV, t.b2PositionSolverManifold = iw, t.b2ContactSolver = iM, t.b2CircleContact = ii, t.b2PolygonContact = is, t.b2PolygonAndCircleContact = ir, t.b2EdgeAndCircleContact = io, t.b2EdgeAndPolygonContact = ia, t.b2ChainAndCircleContact = il, t.b2ChainAndPolygonContact = im, t.b2Jacobian = class {
                        SetZero() {
                            return this.linear.SetZero(), this.angularA = 0, this.angularB = 0, this
                        }
                        Set(t, e, i) {
                            return this.linear.Copy(t), this.angularA = e, this.angularB = i, this
                        }
                        constructor() {
                            this.linear = new L, this.angularA = 0, this.angularB = 0
                        }
                    }, t.b2JointEdge = eW, t.b2JointDef = eZ, t.b2Joint = eH, t.b2AreaJointDef = class extends eZ {
                        AddBody(t) {
                            this.bodies.push(t), 1 === this.bodies.length ? this.bodyA = t : 2 === this.bodies.length && (this.bodyB = t)
                        }
                        constructor() {
                            super(t.b2JointType.e_areaJoint), this.bodies = [], this.frequencyHz = 0, this.dampingRatio = 0
                        }
                    }, t.b2AreaJoint = eK, t.b2DistanceJointDef = eQ, t.b2DistanceJoint = eY, t.b2FrictionJointDef = class extends eZ {
                        Initialize(t, e, i) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(i, this.localAnchorB)
                        }
                        constructor() {
                            super(t.b2JointType.e_frictionJoint), this.localAnchorA = new L, this.localAnchorB = new L, this.maxForce = 0, this.maxTorque = 0
                        }
                    }, t.b2FrictionJoint = e$, t.b2GearJointDef = class extends eZ {
                        constructor() {
                            super(t.b2JointType.e_gearJoint), this.ratio = 1
                        }
                    }, t.b2GearJoint = e0, t.b2MotorJointDef = class extends eZ {
                        Initialize(t, e) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(this.bodyB.GetPosition(), this.linearOffset);
                            let i = this.bodyA.GetAngle(),
                                s = this.bodyB.GetAngle();
                            this.angularOffset = s - i
                        }
                        constructor() {
                            super(t.b2JointType.e_motorJoint), this.linearOffset = new L(0, 0), this.angularOffset = 0, this.maxForce = 1, this.maxTorque = 1, this.correctionFactor = .3
                        }
                    }, t.b2MotorJoint = e2, t.b2MouseJointDef = class extends eZ {
                        constructor() {
                            super(t.b2JointType.e_mouseJoint), this.target = new L, this.maxForce = 0, this.frequencyHz = 5, this.dampingRatio = .7
                        }
                    }, t.b2MouseJoint = e1, t.b2PrismaticJointDef = class extends eZ {
                        Initialize(t, e, i, s) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(i, this.localAnchorB), this.bodyA.GetLocalVector(s, this.localAxisA), this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle()
                        }
                        constructor() {
                            super(t.b2JointType.e_prismaticJoint), this.localAnchorA = new L, this.localAnchorB = new L, this.localAxisA = new L(1, 0), this.referenceAngle = 0, this.enableLimit = !1, this.lowerTranslation = 0, this.upperTranslation = 0, this.enableMotor = !1, this.maxMotorForce = 0, this.motorSpeed = 0
                        }
                    }, t.b2PrismaticJoint = e5, t.b2_minPulleyLength = 2, t.b2PulleyJointDef = class extends eZ {
                        Initialize(t, e, i, s, r, o, n) {
                            this.bodyA = t, this.bodyB = e, this.groundAnchorA.Copy(i), this.groundAnchorB.Copy(s), this.bodyA.GetLocalPoint(r, this.localAnchorA), this.bodyB.GetLocalPoint(o, this.localAnchorB), this.lengthA = L.DistanceVV(r, i), this.lengthB = L.DistanceVV(o, s), this.ratio = n
                        }
                        constructor() {
                            super(t.b2JointType.e_pulleyJoint), this.groundAnchorA = new L(-1, 1), this.groundAnchorB = new L(1, 1), this.localAnchorA = new L(-1, 0), this.localAnchorB = new L(1, 0), this.lengthA = 0, this.lengthB = 0, this.ratio = 1, this.collideConnected = !0
                        }
                    }, t.b2PulleyJoint = e3, t.b2RevoluteJointDef = class extends eZ {
                        Initialize(t, e, i) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(i, this.localAnchorB), this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle()
                        }
                        constructor() {
                            super(t.b2JointType.e_revoluteJoint), this.localAnchorA = new L(0, 0), this.localAnchorB = new L(0, 0), this.referenceAngle = 0, this.enableLimit = !1, this.lowerAngle = 0, this.upperAngle = 0, this.enableMotor = !1, this.motorSpeed = 0, this.maxMotorTorque = 0
                        }
                    }, t.b2RevoluteJoint = e8, t.b2RopeJointDef = class extends eZ {
                        constructor() {
                            super(t.b2JointType.e_ropeJoint), this.localAnchorA = new L(-1, 0), this.localAnchorB = new L(1, 0), this.maxLength = 0
                        }
                    }, t.b2RopeJoint = e7, t.b2WeldJointDef = class extends eZ {
                        Initialize(t, e, i) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(i, this.localAnchorB), this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle()
                        }
                        constructor() {
                            super(t.b2JointType.e_weldJoint), this.localAnchorA = new L, this.localAnchorB = new L, this.referenceAngle = 0, this.frequencyHz = 0, this.dampingRatio = 0
                        }
                    }, t.b2WeldJoint = e6, t.b2WheelJointDef = class extends eZ {
                        Initialize(t, e, i, s) {
                            this.bodyA = t, this.bodyB = e, this.bodyA.GetLocalPoint(i, this.localAnchorA), this.bodyB.GetLocalPoint(i, this.localAnchorB), this.bodyA.GetLocalVector(s, this.localAxisA)
                        }
                        constructor() {
                            super(t.b2JointType.e_wheelJoint), this.localAnchorA = new L(0, 0), this.localAnchorB = new L(0, 0), this.localAxisA = new L(1, 0), this.enableMotor = !1, this.maxMotorTorque = 0, this.motorSpeed = 0, this.frequencyHz = 2, this.dampingRatio = .7
                        }
                    }, t.b2WheelJoint = e4, t.b2ControllerEdge = i0, t.b2Controller = i2, t.b2BuoyancyController = class extends i2 {
                        Step(t) {
                            if (this.m_bodyList) {
                                this.useWorldGravity && this.gravity.Copy(this.m_bodyList.body.GetWorld().GetGravity());
                                for (let t = this.m_bodyList; t; t = t.nextBody) {
                                    let e = t.body;
                                    if (!e.IsAwake()) continue;
                                    let i = new L,
                                        s = new L,
                                        r = 0,
                                        o = 0;
                                    for (let t = e.GetFixtureList(); t; t = t.m_next) {
                                        let n = new L,
                                            a = t.GetShape().ComputeSubmergedArea(this.normal, this.offset, e.GetTransform(), n);
                                        r += a, i.x += a * n.x, i.y += a * n.y;
                                        let l = 0;
                                        o += a * (l = this.useDensity ? t.GetDensity() : 1), s.x += a * n.x * l, s.y += a * n.y * l
                                    }
                                    if (i.x /= r, i.y /= r, s.x /= o, s.y /= o, r < 1e-5) continue;
                                    let n = this.gravity.Clone().SelfNeg();
                                    n.SelfMul(this.density * r), e.ApplyForce(n, s);
                                    let a = e.GetLinearVelocityFromWorldPoint(i, new L);
                                    a.SelfSub(this.velocity), a.SelfMul(-this.linearDrag * r), e.ApplyForce(a, i), e.ApplyTorque(-e.GetInertia() / e.GetMass() * r * e.GetAngularVelocity() * this.angularDrag)
                                }
                            }
                        }
                        Draw(t) {
                            let e = new L,
                                i = new L;
                            e.x = this.normal.x * this.offset + 100 * this.normal.y, e.y = this.normal.y * this.offset - 100 * this.normal.x, i.x = this.normal.x * this.offset - 100 * this.normal.y, i.y = this.normal.y * this.offset + 100 * this.normal.x;
                            let s = new O(0, 0, .8);
                            t.DrawSegment(e, i, s)
                        }
                        constructor() {
                            super(...arguments), this.normal = new L(0, 1), this.offset = 0, this.density = 0, this.velocity = new L(0, 0), this.linearDrag = 0, this.angularDrag = 0, this.useDensity = !1, this.useWorldGravity = !0, this.gravity = new L(0, 0)
                        }
                    }, t.b2ConstantAccelController = i1, t.b2ConstantForceController = class extends i2 {
                        Step(t) {
                            for (let t = this.m_bodyList; t; t = t.nextBody) {
                                let e = t.body;
                                e.IsAwake() && e.ApplyForce(this.F, e.GetWorldCenter())
                            }
                        }
                        Draw(t) {}
                        constructor() {
                            super(...arguments), this.F = new L(0, 0)
                        }
                    }, t.b2GravityController = i5, t.b2TensorDampingController = i3, t.b2ParticleDef = iI, t.b2CalculateParticleIterations = iG, t.b2ParticleHandle = iD, t.b2ParticleGroupDef = iF, t.b2ParticleGroup = iT, t.b2GrowableBuffer = iX, t.b2FixtureParticleQueryCallback = iU, t.b2ParticleContact = iW, t.b2ParticleBodyContact = iZ, t.b2ParticlePair = iH, t.b2ParticleTriad = iQ, t.b2ParticleSystemDef = iY, t.b2ParticleSystem = iK, t.b2RopeDef = class {
                        constructor() {
                            this.vertices = [], this.count = 0, this.masses = [], this.gravity = new L(0, 0), this.damping = .1, this.k2 = .9, this.k3 = .1
                        }
                    }, t.b2Rope = i8, Object.defineProperty(t, "__esModule", {
                        value: !0
                    })
                }(e)
            }, function(t, e) {
                t.exports = i(81770)
            }, function(t, e, i) {
                var s = i(4);

                function r() {}
                t.exports = function() {
                    function t(t, e, i, r, o, n) {
                        if (n !== s) {
                            var a = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                            throw a.name = "Invariant Violation", a
                        }
                    }

                    function e() {
                        return t
                    }
                    t.isRequired = t;
                    var i = {
                        array: t,
                        bool: t,
                        func: t,
                        number: t,
                        object: t,
                        string: t,
                        symbol: t,
                        any: t,
                        arrayOf: e,
                        element: t,
                        instanceOf: e,
                        node: t,
                        objectOf: e,
                        oneOf: e,
                        oneOfType: e,
                        shape: e,
                        exact: e
                    };
                    return i.checkPropTypes = r, i.PropTypes = i, i
                }
            }, function(t, e, i) {
                t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
            }, function(t, e, i) {
                i.r(e);
                var s = i(2),
                    r = i.n(s),
                    o = i(0),
                    n = i.n(o),
                    a = i(1),
                    l = function(t, e) {
                        return t * e
                    },
                    m = function(t, e) {
                        return t / e
                    },
                    h = function(t, e, i, s, r, o, n) {
                        var a = {
                                left: l(s, n) - e / 2,
                                top: l(r, n) - i / 2
                            },
                            m = a.left,
                            h = a.top,
                            _ = "translate(".concat(m, "px,").concat(h, "px) rotate(").concat(o, "rad)");
                        t.style.transform = _
                    },
                    _ = function(t, e, i, s, r) {
                        var o = new a.b2BodyDef;
                        o.type = a.b2BodyType.b2_staticBody;
                        var n = new a.b2FixtureDef;
                        n.shape = new a.b2PolygonShape, n.density = 1, n.friction = .5, n.restitution = 0, n.shape.SetAsBox(m(i / 2, r), m(e / 2, r)), o.position.x = m(i / 2, r), o.position.y = m(e / 2, r);
                        var l = s.CreateBody(o).CreateFixture(n);
                        l.m_body.SetUserData({
                            category: "_LEFT_WALL_"
                        }), n.shape.SetAsBox(m(t / 2, r), m(i / 2, r)), o.position.x = m(t / 2, r), o.position.y = m(e, r), (l = s.CreateBody(o).CreateFixture(n)).m_body.SetUserData({
                            category: "_BOTTOM_WALL_"
                        }), n.shape.SetAsBox(m(t / 2, r), m(i / 2, r)), o.position.x = m(t / 2, r), o.position.y = m(i / 2, r), (l = s.CreateBody(o).CreateFixture(n)).m_body.SetUserData({
                            category: "_TOP_WALL_"
                        }), n.shape.SetAsBox(m(i / 2, r), m(e / 2, r)), o.position.x = m(t, r), o.position.y = m(e / 2, r), (l = s.CreateBody(o).CreateFixture(n)).m_body.SetUserData({
                            category: "_RIGHT_WALL_"
                        })
                    },
                    u = function(t, e, i) {
                        return t.TWO_NUMBERS_OPTIONAL ? Array.isArray(t[e]) && 2 == t[e].length && t[e].every(Number.isFinite) ? null : Error("".concat(e, " needs to be an array of two numbers")) : null
                    };

                function c() {
                    return this.contact.GetFixtureA().m_body.GetUserData().category
                }

                function d() {
                    return this.contact.GetFixtureB().m_body.GetUserData().category
                }

                function p(t) {
                    return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }

                function f() {
                    return (f = Object.assign || function(t) {
                        for (var e = 1; e < arguments.length; e++) {
                            var i = arguments[e];
                            for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s])
                        }
                        return t
                    }).apply(this, arguments)
                }

                function y(t, e) {
                    for (var i = 0; i < e.length; i++) {
                        var s = e[i];
                        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s)
                    }
                }

                function x(t) {
                    return (x = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
                        return t.__proto__ || Object.getPrototypeOf(t)
                    })(t)
                }

                function B(t, e) {
                    return (B = Object.setPrototypeOf || function(t, e) {
                        return t.__proto__ = e, t
                    })(t, e)
                }

                function S(t) {
                    if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }

                function b(t, e, i) {
                    return e in t ? Object.defineProperty(t, e, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[e] = i, t
                }
                var A = r.a.createContext(),
                    C = A.Provider,
                    g = (A.Consumer, function(t) {
                        var e, i;

                        function o(t) {
                            (function(t, e) {
                                if (!(t instanceof e)) throw TypeError("Cannot call a class as a function")
                            })(this, o), e = (i = x(o).call(this, t)) && ("object" === p(i) || "function" == typeof i) ? i : S(this), b(S(S(e)), "renderPhysics", function() {
                                for (var t = e.world.m_bodyList; t; t = t.m_next)
                                    if (t.IsAwake()) {
                                        var i = t.GetUserData();
                                        if (i && i.dom) {
                                            if (i.removed) e.world.DestroyBody(t);
                                            else {
                                                var s = t.GetPosition(),
                                                    r = s.x,
                                                    o = s.y,
                                                    n = t.GetAngle();
                                                i.rc && h(i.dom, i.rc.width, i.rc.height, r, o, n, e.SCALE)
                                            }
                                        }
                                    }
                            }), b(S(S(e)), "physLoop", function() {
                                e.rafId = void 0, e.world.Step(1 / 60, 10, 10), e.world.ClearForces(), e.renderPhysics(), e.physLoopStart()
                            }), b(S(S(e)), "physLoopStart", function() {
                                e.rafId || (e.rafId = window.requestAnimationFrame(e.physLoop))
                            });
                            var e, i, s = t.width,
                                r = t.height,
                                n = t.gravity,
                                l = void 0 === n ? [0, 10] : n,
                                m = t.allowSleep,
                                u = t.scaleFactor,
                                f = t.enclosed,
                                y = t.enclosureThickness,
                                B = void 0 === y ? 3 : y,
                                A = (t.children, t.style),
                                C = function(t, e) {
                                    if (null == t) return {};
                                    var i, s, r = function(t, e) {
                                        if (null == t) return {};
                                        var i, s, r = {},
                                            o = Object.keys(t);
                                        for (s = 0; s < o.length; s++) i = o[s], e.indexOf(i) >= 0 || (r[i] = t[i]);
                                        return r
                                    }(t, e);
                                    if (Object.getOwnPropertySymbols) {
                                        var o = Object.getOwnPropertySymbols(t);
                                        for (s = 0; s < o.length; s++) i = o[s], e.indexOf(i) >= 0 || Object.prototype.propertyIsEnumerable.call(t, i) && (r[i] = t[i])
                                    }
                                    return r
                                }(t, ["width", "height", "gravity", "allowSleep", "scaleFactor", "enclosed", "enclosureThickness", "children", "style"]);
                            return e.restProps = C, e.SCALE = void 0 === u ? 60 : u, e.world = new a.b2World(new a.b2Vec2(l[0], l[1]), void 0 === m || m), window.world = e.world, (void 0 === f || f) && _(s, r, B, e.world, e.SCALE), e.worldChangeStatus = 0, e._contactCbProcess = function(t, i) {
                                var s = e.SCALE,
                                    r = t.GetFixtureA().m_body.GetUserData();
                                r && (r[i] = !0);
                                var o = {
                                    SCALE: s,
                                    contact: t
                                };
                                r && r.rc && r.rc.props[i] && (o.getOthersCategory = d, r.rc.props[i](o));
                                var n = t.GetFixtureB().m_body.GetUserData();
                                n && (n[i] = !0), n && n.rc && n.rc.props[i] && (o.getOthersCategory = c, n.rc.props[i](o))
                            }, e._contactListener = {
                                BeginContact: function(t) {
                                    e._contactCbProcess(t, "onBeginContact")
                                },
                                EndContact: function(t) {
                                    e._contactCbProcess(t, "onEndContact")
                                },
                                PreSolve: function(t, e) {},
                                PostSolve: function(t, e) {}
                            }, e.world.SetContactListener(e._contactListener), e.worldStyle = function(t) {
                                for (var e = 1; e < arguments.length; e++) {
                                    var i = null != arguments[e] ? arguments[e] : {},
                                        s = Object.keys(i);
                                    "function" == typeof Object.getOwnPropertySymbols && (s = s.concat(Object.getOwnPropertySymbols(i).filter(function(t) {
                                        return Object.getOwnPropertyDescriptor(i, t).enumerable
                                    }))), s.forEach(function(e) {
                                        b(t, e, i[e])
                                    })
                                }
                                return t
                            }({}, {
                                width: s,
                                height: r,
                                position: "relative",
                                overlow: "hidden",
                                boxSizing: "border-box",
                                padding: B
                            }, void 0 === A ? {} : A), e
                        }
                        return function(t, e) {
                            if ("function" != typeof e && null !== e) throw TypeError("Super expression must either be null or a function");
                            t.prototype = Object.create(e && e.prototype, {
                                constructor: {
                                    value: t,
                                    writable: !0,
                                    configurable: !0
                                }
                            }), e && B(t, e)
                        }(o, s.Component), e = [{
                            key: "componentDidMount",
                            value: function() {
                                this.physLoopStart()
                            }
                        }, {
                            key: "componentWillUnmount",
                            value: function() {
                                this.rafId && (window.cancelAnimationFrame(this.rafId), this.rafId = void 0)
                            }
                        }, {
                            key: "render",
                            value: function() {
                                var t = this.props,
                                    e = t.className,
                                    i = t.children;
                                return r.a.createElement("div", f({
                                    className: void 0 === e ? "Box2dWorld" : e
                                }, this.restProps, {
                                    style: this.worldStyle
                                }), r.a.createElement(C, {
                                    value: this
                                }, i))
                            }
                        }], y(o.prototype, e), i && y(o, i), o
                    }());

                function v(t) {
                    return (v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                        return typeof t
                    } : function(t) {
                        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                    })(t)
                }

                function V(t, e) {
                    return function(t) {
                        if (Array.isArray(t)) return t
                    }(t) || function(t, e) {
                        var i = [],
                            s = !0,
                            r = !1,
                            o = void 0;
                        try {
                            for (var n, a = t[Symbol.iterator](); !(s = (n = a.next()).done) && (i.push(n.value), !e || i.length !== e); s = !0);
                        } catch (t) {
                            r = !0, o = t
                        } finally {
                            try {
                                s || null == a.return || a.return()
                            } finally {
                                if (r) throw o
                            }
                        }
                        return i
                    }(t, e) || function() {
                        throw TypeError("Invalid attempt to destructure non-iterable instance")
                    }()
                }

                function w(t, e, i, s, r, o, n) {
                    try {
                        var a = t[o](n),
                            l = a.value
                    } catch (t) {
                        return void i(t)
                    }
                    a.done ? e(l) : Promise.resolve(l).then(s, r)
                }

                function M(t, e) {
                    for (var i = 0; i < e.length; i++) {
                        var s = e[i];
                        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s)
                    }
                }

                function P(t) {
                    return (P = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
                        return t.__proto__ || Object.getPrototypeOf(t)
                    })(t)
                }

                function I(t, e) {
                    return (I = Object.setPrototypeOf || function(t, e) {
                        return t.__proto__ = e, t
                    })(t, e)
                }

                function G(t) {
                    if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }

                function D(t, e, i) {
                    return e in t ? Object.defineProperty(t, e, {
                        value: i,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : t[e] = i, t
                }
                g.propTypes = {
                    width: n.a.number.isRequired,
                    height: n.a.number.isRequired,
                    gravity: u,
                    enclosed: n.a.bool,
                    allowSleep: n.a.bool,
                    scaleFactor: n.a.number,
                    enclosureThickness: n.a.number
                };
                var F = function(t) {
                    var e, i;

                    function o(t) {
                        var e, i, s;
                        return function(t, e) {
                            if (!(t instanceof e)) throw TypeError("Cannot call a class as a function")
                        }(this, o), e = (i = P(o).call(this, t)) && ("object" === v(i) || "function" == typeof i) ? i : G(this), D(G(G(e)), "createFixturesForInline", function(t, i, s) {
                            for (var r = e.context, o = e.el.getBoundingClientRect(), n = e.el.offsetWidth / 2, l = o.height / 2, h = r.SCALE, _ = Array.from(s).filter(function(t) {
                                    return t.width > 0 && t.height > 0
                                }), u = o.left, c = (o.top, _[0]), d = 0; d < _.length; d++) {
                                var p = _[d],
                                    f = (p.left - u + (p.right - u)) / 2 - n,
                                    y = p.top - c.top + p.height / 2 - l;
                                t.shape = new a.b2PolygonShape, t.shape.SetAsBox(m(p.width / 2, h), m(p.height / 2, h), new a.b2Vec2(m(f, h), m(y, h))), i.CreateFixture(t)
                            }
                        }), D(G(G(e)), "physicsInit", (s = regeneratorRuntime.mark(function t() {
                            var i, s, r, o, n, l, h, _, u, c, d, p, f, y, x, B, S, b, A, C, g, v, V, w, M, P, I, D, F, T, L, R, k, q, z;
                            return regeneratorRuntime.wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (r = void 0 !== (s = (i = e.props).fixed) && s, n = void 0 === (o = i.restitution) ? .1 : o, h = void 0 === (l = i.friction) ? .5 : l, u = void 0 === (_ = i.density) ? 1 : _, d = void 0 === (c = i.shape) ? "box" : c, f = void 0 === (p = i.category) ? null : p, y = i.data, x = i.width, B = i.height, S = i.left, b = i.top, A = i.initialForce, C = i.initialImpulse, g = i.bullet, v = e.context, (V = new a.b2BodyDef).type = r ? a.b2BodyType.b2_staticBody : a.b2BodyType.b2_dynamicBody, (w = new a.b2FixtureDef).shape = new a.b2PolygonShape, w.density = u, w.friction = h, w.restitution = n, M = v.SCALE, e.el.style.overflow = "visible", P = x || e.el.offsetWidth, I = B || e.el.offsetHeight, D = "left" in e.props ? S : e.el.offsetLeft, F = "top" in e.props ? b : e.el.offsetTop, e.width = P, e.height = I, L = (T = {
                                                x: D + P / 2,
                                                y: F + I / 2
                                            }).x, R = T.y, V.position.x = m(L, v.SCALE), V.position.y = m(R, v.SCALE), k = v.world.CreateBody(V), "box" !== d) {
                                            t.next = 23;
                                            break
                                        }(q = e.el.getClientRects()).length > 1 ? (console.log("inline element detected", q), e.createFixturesForInline(w, k, q)) : (w.shape = new a.b2PolygonShape, w.shape.SetAsBox(m(P / 2, M), m(I / 2, M)), k.CreateFixture(w)), t.next = 32;
                                        break;
                                    case 23:
                                        if ("circle" !== d) {
                                            t.next = 31;
                                            break
                                        }
                                        if (I == P) {
                                            t.next = 26;
                                            break
                                        }
                                        throw Error("For shape circle, height and width should be same");
                                    case 26:
                                        w.shape = new a.b2CircleShape(m(I / 2, M)), k.CreateFixture(w), e.setState({
                                            circleRadius: I / 2
                                        }), t.next = 32;
                                        break;
                                    case 31:
                                        throw Error("Unknown shape ".concat(d, ", only box and circle supported for now"));
                                    case 32:
                                        z = {
                                            category: f,
                                            dom: e.el,
                                            rc: G(G(e))
                                        }, y && (z.data = y), k.SetUserData(z), e.body = k, g && e.body.SetBullet(g), A && e.applyForce(A), C && e.applyImpulse(C), e.setState({
                                            domHeight: I,
                                            domWidth: P,
                                            physicsInited: !0
                                        });
                                    case 40:
                                    case "end":
                                        return t.stop()
                                }
                            }, t, this)
                        }), function() {
                            var t = this,
                                e = arguments;
                            return new Promise(function(i, r) {
                                var o = s.apply(t, e);

                                function n(t) {
                                    w(o, i, r, n, a, "next", t)
                                }

                                function a(t) {
                                    w(o, i, r, n, a, "throw", t)
                                }
                                n(void 0)
                            })
                        })), D(G(G(e)), "applyForce", function(t) {
                            var i = V(t, 2),
                                s = i[0],
                                r = i[1];
                            e.body && e.body.ApplyForce(new a.b2Vec2(s, r), e.body.GetWorldCenter())
                        }), D(G(G(e)), "applyImpulse", function(t) {
                            var i = V(t, 2),
                                s = i[0],
                                r = i[1];
                            e.body && e.body.ApplyLinearImpulse(new a.b2Vec2(s, r), e.body.GetWorldCenter())
                        }), e.state = {
                            physicsInited: !1,
                            domWidth: null,
                            domHeight: null,
                            circleRadius: null
                        }, e.width = null, e.height = null, e
                    }
                    return function(t, e) {
                        if ("function" != typeof e && null !== e) throw TypeError("Super expression must either be null or a function");
                        t.prototype = Object.create(e && e.prototype, {
                            constructor: {
                                value: t,
                                writable: !0,
                                configurable: !0
                            }
                        }), e && I(t, e)
                    }(o, s.Component), e = [{
                        key: "componentWillUnmount",
                        value: function() {
                            if (this.body) {
                                var t = this.body.GetUserData();
                                t.removed = !0, this.body.SetUserData(t), this.body.SetAwake(!0)
                            }
                        }
                    }, {
                        key: "componentDidMount",
                        value: function() {
                            "waitFor" in this.props ? this.props.waitFor && this.physicsInit() : this.physicsInit()
                        }
                    }, {
                        key: "componentDidUpdate",
                        value: function(t, e) {
                            "waitFor" in this.props && (this.state.physicsInited || this.props.waitFor && this.physicsInit())
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var t = this,
                                e = this.state,
                                i = e.physicsInited,
                                s = e.domHeight,
                                o = e.domWidth,
                                n = e.circleRadius,
                                a = this.props.hideUntil,
                                l = this.props.children.props.style,
                                m = i ? {
                                    position: "absolute",
                                    display: "block",
                                    left: 0,
                                    top: 0,
                                    height: s,
                                    width: o,
                                    willChange: "transform"
                                } : void 0 === a || a ? {
                                    visibility: "hidden"
                                } : {};
                            return i && n && (m.borderRadius = n), r.a.cloneElement(this.props.children, {
                                ref: function(e) {
                                    t.el = e
                                },
                                style: function(t) {
                                    for (var e = 1; e < arguments.length; e++) {
                                        var i = null != arguments[e] ? arguments[e] : {},
                                            s = Object.keys(i);
                                        "function" == typeof Object.getOwnPropertySymbols && (s = s.concat(Object.getOwnPropertySymbols(i).filter(function(t) {
                                            return Object.getOwnPropertyDescriptor(i, t).enumerable
                                        }))), s.forEach(function(e) {
                                            D(t, e, i[e])
                                        })
                                    }
                                    return t
                                }({}, void 0 === l ? {} : l, m)
                            })
                        }
                    }], M(o.prototype, e), i && M(o, i), o
                }();
                D(F, "_internalType", "Box2dObject"), F.propTypes = {
                    children: n.a.element.isRequired,
                    height: n.a.number,
                    width: n.a.number,
                    left: n.a.number,
                    top: n.a.number,
                    density: n.a.number,
                    friction: n.a.number,
                    restitution: n.a.number,
                    bullet: n.a.bool,
                    onBeginContact: n.a.func,
                    onEndContact: n.a.func,
                    shape: n.a.oneOf(["circle", "box"]),
                    initialForce: u,
                    initialImpulse: u,
                    category: n.a.string
                }, F.contextType = A, i.d(e, "World", function() {
                    return T
                }), i.d(e, "WorldConsumer", function() {
                    return L
                }), i.d(e, "Item", function() {
                    return R
                });
                var T = g,
                    L = void 0,
                    R = F;
                e.default = {
                    World: T,
                    WorldConsumer: L,
                    Item: R
                }
            }])
        }
    }
]);