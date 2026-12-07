(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3851], {
        99041: function(e) {
            "use strict";
            var t = function(e) {
                    var t;
                    return !!e && "object" == typeof e && "[object RegExp]" !== (t = Object.prototype.toString.call(e)) && "[object Date]" !== t && e.$$typeof !== n
                },
                n = "function" == typeof Symbol && Symbol.for ? Symbol.for("react.element") : 60103;

            function r(e, t) {
                return !1 !== t.clone && t.isMergeableObject(e) ? l(Array.isArray(e) ? [] : {}, e, t) : e
            }

            function o(e, t, n) {
                return e.concat(t).map(function(e) {
                    return r(e, n)
                })
            }

            function i(e) {
                return Object.keys(e).concat(Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(e).filter(function(t) {
                    return Object.propertyIsEnumerable.call(e, t)
                }) : [])
            }

            function a(e, t) {
                try {
                    return t in e
                } catch (e) {
                    return !1
                }
            }

            function l(e, n, s) {
                (s = s || {}).arrayMerge = s.arrayMerge || o, s.isMergeableObject = s.isMergeableObject || t, s.cloneUnlessOtherwiseSpecified = r;
                var u, c, f = Array.isArray(n);
                return f !== Array.isArray(e) ? r(n, s) : f ? s.arrayMerge(e, n, s) : (c = {}, (u = s).isMergeableObject(e) && i(e).forEach(function(t) {
                    c[t] = r(e[t], u)
                }), i(n).forEach(function(t) {
                    (!a(e, t) || Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t)) && (a(e, t) && u.isMergeableObject(n[t]) ? c[t] = (function(e, t) {
                        if (!t.customMerge) return l;
                        var n = t.customMerge(e);
                        return "function" == typeof n ? n : l
                    })(t, u)(e[t], n[t], u) : c[t] = r(n[t], u))
                }), c)
            }
            l.all = function(e, t) {
                if (!Array.isArray(e)) throw Error("first argument should be an array");
                return e.reduce(function(e, n) {
                    return l(e, n, t)
                }, {})
            }, e.exports = l
        },
        69907: function(e) {
            "use strict";

            function t(e, t) {
                e.onload = function() {
                    this.onerror = this.onload = null, t(null, e)
                }, e.onerror = function() {
                    this.onerror = this.onload = null, t(Error("Failed to load " + this.src), e)
                }
            }
            e.exports = function(e, n, r) {
                var o = document.head || document.getElementsByTagName("head")[0],
                    i = document.createElement("script");
                "function" == typeof n && (r = n, n = {}), n = n || {}, r = r || function() {}, i.type = n.type || "text/javascript", i.charset = n.charset || "utf8", i.async = !("async" in n) || !!n.async, i.src = e, n.attrs && function(e, t) {
                    for (var n in t) e.setAttribute(n, t[n])
                }(i, n.attrs), n.text && (i.text = "" + n.text), ("onload" in i ? t : function(e, t) {
                    e.onreadystatechange = function() {
                        ("complete" == this.readyState || "loaded" == this.readyState) && (this.onreadystatechange = null, t(null, e))
                    }
                })(i, r), i.onload || t(i, r), o.appendChild(i)
            }
        },
        67120: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = Number.isNaN || function(e) {
                return "number" == typeof e && e != e
            };

            function o(e, t) {
                if (e.length !== t.length) return !1;
                for (var n, o, i = 0; i < e.length; i++)
                    if (!((n = e[i]) === (o = t[i]) || r(n) && r(o))) return !1;
                return !0
            }
            t.default = function(e, t) {
                void 0 === t && (t = o);
                var n, r, i = [],
                    a = !1;
                return function() {
                    for (var o = [], l = 0; l < arguments.length; l++) o[l] = arguments[l];
                    return a && n === this && t(o, i) || (r = e.apply(this, o), a = !0, n = this, i = o), r
                }
            }
        },
        24380: function(e, t, n) {
            "use strict";
            n.d(t, {
                default: function() {
                    return o.a
                }
            });
            var r = n(67918),
                o = n.n(r)
        },
        69535: function(e, t, n) {
            "use strict";
            var r = n(30197);

            function o() {}

            function i() {}
            i.resetWarningCache = o, e.exports = function() {
                function e(e, t, n, o, i, a) {
                    if (a !== r) {
                        var l = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw l.name = "Invariant Violation", l
                    }
                }

                function t() {
                    return e
                }
                e.isRequired = e;
                var n = {
                    array: e,
                    bigint: e,
                    bool: e,
                    func: e,
                    number: e,
                    object: e,
                    string: e,
                    symbol: e,
                    any: e,
                    arrayOf: t,
                    element: e,
                    elementType: e,
                    instanceOf: t,
                    node: e,
                    objectOf: t,
                    oneOf: t,
                    oneOfType: t,
                    shape: t,
                    exact: t,
                    checkPropTypes: i,
                    resetWarningCache: o
                };
                return n.PropTypes = n, n
            }
        },
        66489: function(e, t, n) {
            "use strict";
            e.exports = n(69535)()
        },
        30197: function(e) {
            "use strict";
            e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        53660: function(e) {
            "use strict";
            var t = "undefined" != typeof Element,
                n = "function" == typeof Map,
                r = "function" == typeof Set,
                o = "function" == typeof ArrayBuffer && !!ArrayBuffer.isView;
            e.exports = function(e, i) {
                try {
                    return function e(i, a) {
                        if (i === a) return !0;
                        if (i && a && "object" == typeof i && "object" == typeof a) {
                            var l, s, u, c;
                            if (i.constructor !== a.constructor) return !1;
                            if (Array.isArray(i)) {
                                if ((l = i.length) != a.length) return !1;
                                for (s = l; 0 != s--;)
                                    if (!e(i[s], a[s])) return !1;
                                return !0
                            }
                            if (n && i instanceof Map && a instanceof Map) {
                                if (i.size !== a.size) return !1;
                                for (c = i.entries(); !(s = c.next()).done;)
                                    if (!a.has(s.value[0])) return !1;
                                for (c = i.entries(); !(s = c.next()).done;)
                                    if (!e(s.value[1], a.get(s.value[0]))) return !1;
                                return !0
                            }
                            if (r && i instanceof Set && a instanceof Set) {
                                if (i.size !== a.size) return !1;
                                for (c = i.entries(); !(s = c.next()).done;)
                                    if (!a.has(s.value[0])) return !1;
                                return !0
                            }
                            if (o && ArrayBuffer.isView(i) && ArrayBuffer.isView(a)) {
                                if ((l = i.length) != a.length) return !1;
                                for (s = l; 0 != s--;)
                                    if (i[s] !== a[s]) return !1;
                                return !0
                            }
                            if (i.constructor === RegExp) return i.source === a.source && i.flags === a.flags;
                            if (i.valueOf !== Object.prototype.valueOf && "function" == typeof i.valueOf && "function" == typeof a.valueOf) return i.valueOf() === a.valueOf();
                            if (i.toString !== Object.prototype.toString && "function" == typeof i.toString && "function" == typeof a.toString) return i.toString() === a.toString();
                            if ((l = (u = Object.keys(i)).length) !== Object.keys(a).length) return !1;
                            for (s = l; 0 != s--;)
                                if (!Object.prototype.hasOwnProperty.call(a, u[s])) return !1;
                            if (t && i instanceof Element) return !1;
                            for (s = l; 0 != s--;)
                                if (("_owner" !== u[s] && "__v" !== u[s] && "__o" !== u[s] || !i.$$typeof) && !e(i[u[s]], a[u[s]])) return !1;
                            return !0
                        }
                        return i != i && a != a
                    }(e, i)
                } catch (e) {
                    if ((e.message || "").match(/stack|recursion/i)) return console.warn("react-fast-compare cannot handle circular refs"), !1;
                    throw e
                }
            }
        },
        38925: function(e, t, n) {
            "use strict";
            var r = Object.create,
                o = Object.defineProperty,
                i = Object.getOwnPropertyDescriptor,
                a = Object.getOwnPropertyNames,
                l = Object.getPrototypeOf,
                s = Object.prototype.hasOwnProperty,
                u = (e, t, n) => t in e ? o(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: n
                }) : e[t] = n,
                c = (e, t, n, r) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let l of a(t)) s.call(e, l) || l === n || o(e, l, {
                            get: () => t[l],
                            enumerable: !(r = i(t, l)) || r.enumerable
                        });
                    return e
                },
                f = (e, t, n) => (n = null != e ? r(l(e)) : {}, c(!t && e && e.__esModule ? n : o(n, "default", {
                    value: e,
                    enumerable: !0
                }), e)),
                d = (e, t, n) => (u(e, "symbol" != typeof t ? t + "" : t, n), n),
                p = {};
            ((e, t) => {
                for (var n in t) o(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(p, {
                default: () => v
            }), e.exports = c(o({}, "__esModule", {
                value: !0
            }), p);
            var h = f(n(81770)),
                y = f(n(53660)),
                m = n(63161),
                g = n(80180);
            class v extends h.Component {
                componentDidMount() {
                    this.mounted = !0
                }
                componentWillUnmount() {
                    clearTimeout(this.progressTimeout), clearTimeout(this.durationCheckTimeout), this.isReady && this.props.stopOnUnmount && (this.player.stop(), this.player.disablePIP && this.player.disablePIP()), this.mounted = !1
                }
                componentDidUpdate(e) {
                    if (!this.player) return;
                    let {
                        url: t,
                        playing: n,
                        volume: r,
                        muted: o,
                        playbackRate: i,
                        pip: a,
                        loop: l,
                        activePlayer: s,
                        disableDeferredLoading: u
                    } = this.props;
                    if (!(0, y.default)(e.url, t)) {
                        if (this.isLoading && !s.forceLoad && !u && !(0, g.isMediaStream)(t)) {
                            console.warn("ReactPlayer: the attempt to load ".concat(t, " is being deferred until the player has loaded")), this.loadOnReady = t;
                            return
                        }
                        this.isLoading = !0, this.startOnPlay = !0, this.onDurationCalled = !1, this.player.load(t, this.isReady)
                    }
                    e.playing || !n || this.isPlaying || this.player.play(), e.playing && !n && this.isPlaying && this.player.pause(), !e.pip && a && this.player.enablePIP && this.player.enablePIP(), e.pip && !a && this.player.disablePIP && this.player.disablePIP(), e.volume !== r && null !== r && this.player.setVolume(r), e.muted !== o && (o ? this.player.mute() : (this.player.unmute(), null !== r && setTimeout(() => this.player.setVolume(r)))), e.playbackRate !== i && this.player.setPlaybackRate && this.player.setPlaybackRate(i), e.loop !== l && this.player.setLoop && this.player.setLoop(l)
                }
                getDuration() {
                    return this.isReady ? this.player.getDuration() : null
                }
                getCurrentTime() {
                    return this.isReady ? this.player.getCurrentTime() : null
                }
                getSecondsLoaded() {
                    return this.isReady ? this.player.getSecondsLoaded() : null
                }
                seekTo(e, t, n) {
                    if (!this.isReady) {
                        0 !== e && (this.seekOnPlay = e, setTimeout(() => {
                            this.seekOnPlay = null
                        }, 5e3));
                        return
                    }
                    if (t ? "fraction" === t : e > 0 && e < 1) {
                        let t = this.player.getDuration();
                        if (!t) {
                            console.warn("ReactPlayer: could not seek using fraction –\xa0duration not yet available");
                            return
                        }
                        this.player.seekTo(t * e, n);
                        return
                    }
                    this.player.seekTo(e, n)
                }
                render() {
                    let e = this.props.activePlayer;
                    return e ? h.default.createElement(e, { ...this.props,
                        onMount: this.handlePlayerMount,
                        onReady: this.handleReady,
                        onPlay: this.handlePlay,
                        onPause: this.handlePause,
                        onEnded: this.handleEnded,
                        onLoaded: this.handleLoaded,
                        onError: this.handleError
                    }) : null
                }
                constructor() {
                    var e;
                    super(...arguments), e = this, d(this, "mounted", !1), d(this, "isReady", !1), d(this, "isPlaying", !1), d(this, "isLoading", !0), d(this, "loadOnReady", null), d(this, "startOnPlay", !0), d(this, "seekOnPlay", null), d(this, "onDurationCalled", !1), d(this, "handlePlayerMount", e => {
                        if (this.player) {
                            this.progress();
                            return
                        }
                        this.player = e, this.player.load(this.props.url), this.progress()
                    }), d(this, "getInternalPlayer", e => this.player ? this.player[e] : null), d(this, "progress", () => {
                        if (this.props.url && this.player && this.isReady) {
                            let e = this.getCurrentTime() || 0,
                                t = this.getSecondsLoaded(),
                                n = this.getDuration();
                            if (n) {
                                let r = {
                                    playedSeconds: e,
                                    played: e / n
                                };
                                null !== t && (r.loadedSeconds = t, r.loaded = t / n), (r.playedSeconds !== this.prevPlayed || r.loadedSeconds !== this.prevLoaded) && this.props.onProgress(r), this.prevPlayed = r.playedSeconds, this.prevLoaded = r.loadedSeconds
                            }
                        }
                        this.progressTimeout = setTimeout(this.progress, this.props.progressFrequency || this.props.progressInterval)
                    }), d(this, "handleReady", () => {
                        if (!this.mounted) return;
                        this.isReady = !0, this.isLoading = !1;
                        let {
                            onReady: e,
                            playing: t,
                            volume: n,
                            muted: r
                        } = this.props;
                        e(), r || null === n || this.player.setVolume(n), this.loadOnReady ? (this.player.load(this.loadOnReady, !0), this.loadOnReady = null) : t && this.player.play(), this.handleDurationCheck()
                    }), d(this, "handlePlay", () => {
                        this.isPlaying = !0, this.isLoading = !1;
                        let {
                            onStart: e,
                            onPlay: t,
                            playbackRate: n
                        } = this.props;
                        this.startOnPlay && (this.player.setPlaybackRate && 1 !== n && this.player.setPlaybackRate(n), e(), this.startOnPlay = !1), t(), this.seekOnPlay && (this.seekTo(this.seekOnPlay), this.seekOnPlay = null), this.handleDurationCheck()
                    }), d(this, "handlePause", e => {
                        this.isPlaying = !1, this.isLoading || this.props.onPause(e)
                    }), d(this, "handleEnded", () => {
                        let {
                            activePlayer: e,
                            loop: t,
                            onEnded: n
                        } = this.props;
                        e.loopOnEnded && t && this.seekTo(0), t || (this.isPlaying = !1, n())
                    }), d(this, "handleError", function() {
                        for (var t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
                        e.isLoading = !1, e.props.onError(...n)
                    }), d(this, "handleDurationCheck", () => {
                        clearTimeout(this.durationCheckTimeout);
                        let e = this.getDuration();
                        e ? this.onDurationCalled || (this.props.onDuration(e), this.onDurationCalled = !0) : this.durationCheckTimeout = setTimeout(this.handleDurationCheck, 100)
                    }), d(this, "handleLoaded", () => {
                        this.isLoading = !1
                    })
                }
            }
            d(v, "displayName", "Player"), d(v, "propTypes", m.propTypes), d(v, "defaultProps", m.defaultProps)
        },
        11673: function(e, t, n) {
            "use strict";
            var r = Object.create,
                o = Object.defineProperty,
                i = Object.getOwnPropertyDescriptor,
                a = Object.getOwnPropertyNames,
                l = Object.getPrototypeOf,
                s = Object.prototype.hasOwnProperty,
                u = (e, t, n) => t in e ? o(e, t, {
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                    value: n
                }) : e[t] = n,
                c = (e, t, n, r) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let l of a(t)) s.call(e, l) || l === n || o(e, l, {
                            get: () => t[l],
                            enumerable: !(r = i(t, l)) || r.enumerable
                        });
                    return e
                },
                f = (e, t, n) => (n = null != e ? r(l(e)) : {}, c(!t && e && e.__esModule ? n : o(n, "default", {
                    value: e,
                    enumerable: !0
                }), e)),
                d = (e, t, n) => (u(e, "symbol" != typeof t ? t + "" : t, n), n),
                p = {};
            ((e, t) => {
                for (var n in t) o(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(p, {
                createReactPlayer: () => k
            }), e.exports = c(o({}, "__esModule", {
                value: !0
            }), p);
            var h = f(n(81770)),
                y = f(n(99041)),
                m = f(n(67120)),
                g = f(n(53660)),
                v = n(63161),
                b = n(80180),
                w = f(n(38925));
            let P = (0, b.lazy)(() => n.e(7664).then(n.t.bind(n, 57315, 23))),
                x = window.document && "undefined" != typeof document,
                E = void 0 !== n.g && n.g.window && n.g.window.document,
                O = Object.keys(v.propTypes),
                T = x || E ? h.Suspense : () => null,
                C = [],
                k = (e, t) => {
                    var n;
                    return n = class extends h.Component {
                        shouldComponentUpdate(e, t) {
                            return !(0, g.default)(this.props, e) || !(0, g.default)(this.state, t)
                        }
                        componentDidUpdate(e) {
                            let {
                                light: t
                            } = this.props;
                            !e.light && t && this.setState({
                                showPreview: !0
                            }), e.light && !t && this.setState({
                                showPreview: !1
                            })
                        }
                        renderPreview(e) {
                            if (!e) return null;
                            let {
                                light: t,
                                playIcon: n,
                                previewTabIndex: r,
                                oEmbedUrl: o,
                                previewAriaLabel: i
                            } = this.props;
                            return h.default.createElement(P, {
                                url: e,
                                light: t,
                                playIcon: n,
                                previewTabIndex: r,
                                previewAriaLabel: i,
                                oEmbedUrl: o,
                                onClick: this.handleClickPreview
                            })
                        }
                        render() {
                            let {
                                url: e,
                                style: t,
                                width: n,
                                height: r,
                                fallback: o,
                                wrapper: i
                            } = this.props, {
                                showPreview: a
                            } = this.state, l = this.getAttributes(e), s = "string" == typeof i ? this.references.wrapper : void 0;
                            return h.default.createElement(i, {
                                ref: s,
                                style: { ...t,
                                    width: n,
                                    height: r
                                },
                                ...l
                            }, h.default.createElement(T, {
                                fallback: o
                            }, a ? this.renderPreview(e) : this.renderActivePlayer(e)))
                        }
                        constructor() {
                            var n;
                            super(...arguments), n = this, d(this, "state", {
                                showPreview: !!this.props.light
                            }), d(this, "references", {
                                wrapper: e => {
                                    this.wrapper = e
                                },
                                player: e => {
                                    this.player = e
                                }
                            }), d(this, "handleClickPreview", e => {
                                this.setState({
                                    showPreview: !1
                                }), this.props.onClickPreview(e)
                            }), d(this, "showPreview", () => {
                                this.setState({
                                    showPreview: !0
                                })
                            }), d(this, "getDuration", () => this.player ? this.player.getDuration() : null), d(this, "getCurrentTime", () => this.player ? this.player.getCurrentTime() : null), d(this, "getSecondsLoaded", () => this.player ? this.player.getSecondsLoaded() : null), d(this, "getInternalPlayer", function() {
                                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "player";
                                return n.player ? n.player.getInternalPlayer(e) : null
                            }), d(this, "seekTo", (e, t, n) => {
                                if (!this.player) return null;
                                this.player.seekTo(e, t, n)
                            }), d(this, "handleReady", () => {
                                this.props.onReady(this)
                            }), d(this, "getActivePlayer", (0, m.default)(n => {
                                for (let t of [...C, ...e])
                                    if (t.canPlay(n)) return t;
                                return t || null
                            })), d(this, "getConfig", (0, m.default)((e, t) => {
                                let {
                                    config: n
                                } = this.props;
                                return y.default.all([v.defaultProps.config, v.defaultProps.config[t] || {}, n, n[t] || {}])
                            })), d(this, "getAttributes", (0, m.default)(e => (0, b.omit)(this.props, O))), d(this, "renderActivePlayer", e => {
                                if (!e) return null;
                                let t = this.getActivePlayer(e);
                                if (!t) return null;
                                let n = this.getConfig(e, t.key);
                                return h.default.createElement(w.default, { ...this.props,
                                    key: t.key,
                                    ref: this.references.player,
                                    config: n,
                                    activePlayer: t.lazyPlayer || t,
                                    onReady: this.handleReady
                                })
                            })
                        }
                    }, d(n, "displayName", "ReactPlayer"), d(n, "propTypes", v.propTypes), d(n, "defaultProps", v.defaultProps), d(n, "addCustomPlayer", e => {
                        C.push(e)
                    }), d(n, "removeCustomPlayers", () => {
                        C.length = 0
                    }), d(n, "canPlay", t => {
                        for (let n of [...C, ...e])
                            if (n.canPlay(t)) return !0;
                        return !1
                    }), d(n, "canEnablePIP", t => {
                        for (let n of [...C, ...e])
                            if (n.canEnablePIP && n.canEnablePIP(t)) return !0;
                        return !1
                    }), n
                }
        },
        10210: function(e, t, n) {
            "use strict";
            var r, o, i = Object.create,
                a = Object.defineProperty,
                l = Object.getOwnPropertyDescriptor,
                s = Object.getOwnPropertyNames,
                u = Object.getPrototypeOf,
                c = Object.prototype.hasOwnProperty,
                f = (e, t, n, r) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let o of s(t)) c.call(e, o) || o === n || a(e, o, {
                            get: () => t[o],
                            enumerable: !(r = l(t, o)) || r.enumerable
                        });
                    return e
                },
                d = {};
            ((e, t) => {
                for (var n in t) a(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(d, {
                default: () => m
            }), e.exports = f(a({}, "__esModule", {
                value: !0
            }), d);
            var p = (o = null != (r = n(6931)) ? i(u(r)) : {}, f(r && r.__esModule ? o : a(o, "default", {
                    value: r,
                    enumerable: !0
                }), r)),
                h = n(11673);
            let y = p.default[p.default.length - 1];
            var m = (0, h.createReactPlayer)(p.default, y)
        },
        16316: function(e, t, n) {
            "use strict";
            var r = Object.defineProperty,
                o = Object.getOwnPropertyDescriptor,
                i = Object.getOwnPropertyNames,
                a = Object.prototype.hasOwnProperty,
                l = {};
            ((e, t) => {
                for (var n in t) r(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(l, {
                AUDIO_EXTENSIONS: () => E,
                DASH_EXTENSIONS: () => C,
                FLV_EXTENSIONS: () => k,
                HLS_EXTENSIONS: () => T,
                MATCH_URL_DAILYMOTION: () => b,
                MATCH_URL_FACEBOOK: () => p,
                MATCH_URL_FACEBOOK_WATCH: () => h,
                MATCH_URL_KALTURA: () => x,
                MATCH_URL_MIXCLOUD: () => w,
                MATCH_URL_MUX: () => d,
                MATCH_URL_SOUNDCLOUD: () => c,
                MATCH_URL_STREAMABLE: () => y,
                MATCH_URL_TWITCH_CHANNEL: () => v,
                MATCH_URL_TWITCH_VIDEO: () => g,
                MATCH_URL_VIDYARD: () => P,
                MATCH_URL_VIMEO: () => f,
                MATCH_URL_WISTIA: () => m,
                MATCH_URL_YOUTUBE: () => u,
                VIDEO_EXTENSIONS: () => O,
                canPlay: () => R
            }), e.exports = ((e, t, n, l) => {
                if (t && "object" == typeof t || "function" == typeof t)
                    for (let n of i(t)) a.call(e, n) || void 0 === n || r(e, n, {
                        get: () => t[n],
                        enumerable: !(l = o(t, n)) || l.enumerable
                    });
                return e
            })(r({}, "__esModule", {
                value: !0
            }), l);
            var s = n(80180);
            let u = /(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))((\w|-){11})|youtube\.com\/playlist\?list=|youtube\.com\/user\//,
                c = /(?:soundcloud\.com|snd\.sc)\/[^.]+$/,
                f = /vimeo\.com\/(?!progressive_redirect).+/,
                d = /stream\.mux\.com\/(\w+)/,
                p = /^https?:\/\/(www\.)?facebook\.com.*\/(video(s)?|watch|story)(\.php?|\/).+$/,
                h = /^https?:\/\/fb\.watch\/.+$/,
                y = /streamable\.com\/([a-z0-9]+)$/,
                m = /(?:wistia\.(?:com|net)|wi\.st)\/(?:medias|embed)\/(?:iframe\/)?([^?]+)/,
                g = /(?:www\.|go\.)?twitch\.tv\/videos\/(\d+)($|\?)/,
                v = /(?:www\.|go\.)?twitch\.tv\/([a-zA-Z0-9_]+)($|\?)/,
                b = /^(?:(?:https?):)?(?:\/\/)?(?:www\.)?(?:(?:dailymotion\.com(?:\/embed)?\/video)|dai\.ly)\/([a-zA-Z0-9]+)(?:_[\w_-]+)?(?:[\w.#_-]+)?/,
                w = /mixcloud\.com\/([^/]+\/[^/]+)/,
                P = /vidyard.com\/(?:watch\/)?([a-zA-Z0-9-_]+)/,
                x = /^https?:\/\/[a-zA-Z]+\.kaltura.(com|org)\/p\/([0-9]+)\/sp\/([0-9]+)00\/embedIframeJs\/uiconf_id\/([0-9]+)\/partner_id\/([0-9]+)(.*)entry_id.([a-zA-Z0-9-_].*)$/,
                E = /\.(m4a|m4b|mp4a|mpga|mp2|mp2a|mp3|m2a|m3a|wav|weba|aac|oga|spx)($|\?)/i,
                O = /\.(mp4|og[gv]|webm|mov|m4v)(#t=[,\d+]+)?($|\?)/i,
                T = /\.(m3u8)($|\?)/i,
                C = /\.(mpd)($|\?)/i,
                k = /\.(flv)($|\?)/i,
                A = e => {
                    if (e instanceof Array) {
                        for (let t of e)
                            if ("string" == typeof t && A(t) || A(t.src)) return !0;
                        return !1
                    }
                    return !!((0, s.isMediaStream)(e) || (0, s.isBlobUrl)(e)) || E.test(e) || O.test(e) || T.test(e) || C.test(e) || k.test(e)
                },
                R = {
                    youtube: e => e instanceof Array ? e.every(e => u.test(e)) : u.test(e),
                    soundcloud: e => c.test(e) && !E.test(e),
                    vimeo: e => f.test(e) && !O.test(e) && !T.test(e),
                    mux: e => d.test(e),
                    facebook: e => p.test(e) || h.test(e),
                    streamable: e => y.test(e),
                    wistia: e => m.test(e),
                    twitch: e => g.test(e) || v.test(e),
                    dailymotion: e => b.test(e),
                    mixcloud: e => w.test(e),
                    vidyard: e => P.test(e),
                    kaltura: e => x.test(e),
                    file: A
                }
        },
        6931: function(e, t, n) {
            "use strict";
            var r = Object.defineProperty,
                o = Object.getOwnPropertyDescriptor,
                i = Object.getOwnPropertyNames,
                a = Object.prototype.hasOwnProperty,
                l = {};
            ((e, t) => {
                for (var n in t) r(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(l, {
                default: () => c
            }), e.exports = ((e, t, n, l) => {
                if (t && "object" == typeof t || "function" == typeof t)
                    for (let n of i(t)) a.call(e, n) || void 0 === n || r(e, n, {
                        get: () => t[n],
                        enumerable: !(l = o(t, n)) || l.enumerable
                    });
                return e
            })(r({}, "__esModule", {
                value: !0
            }), l);
            var s = n(80180),
                u = n(16316),
                c = [{
                    key: "youtube",
                    name: "YouTube",
                    canPlay: u.canPlay.youtube,
                    lazyPlayer: (0, s.lazy)(() => n.e(4439).then(n.t.bind(n, 73352, 23)))
                }, {
                    key: "soundcloud",
                    name: "SoundCloud",
                    canPlay: u.canPlay.soundcloud,
                    lazyPlayer: (0, s.lazy)(() => n.e(6125).then(n.t.bind(n, 66617, 23)))
                }, {
                    key: "vimeo",
                    name: "Vimeo",
                    canPlay: u.canPlay.vimeo,
                    lazyPlayer: (0, s.lazy)(() => n.e(3743).then(n.t.bind(n, 79228, 23)))
                }, {
                    key: "mux",
                    name: "Mux",
                    canPlay: u.canPlay.mux,
                    lazyPlayer: (0, s.lazy)(() => n.e(4258).then(n.t.bind(n, 10999, 23)))
                }, {
                    key: "facebook",
                    name: "Facebook",
                    canPlay: u.canPlay.facebook,
                    lazyPlayer: (0, s.lazy)(() => n.e(2121).then(n.t.bind(n, 41215, 23)))
                }, {
                    key: "streamable",
                    name: "Streamable",
                    canPlay: u.canPlay.streamable,
                    lazyPlayer: (0, s.lazy)(() => n.e(2546).then(n.t.bind(n, 54967, 23)))
                }, {
                    key: "wistia",
                    name: "Wistia",
                    canPlay: u.canPlay.wistia,
                    lazyPlayer: (0, s.lazy)(() => n.e(8055).then(n.t.bind(n, 76149, 23)))
                }, {
                    key: "twitch",
                    name: "Twitch",
                    canPlay: u.canPlay.twitch,
                    lazyPlayer: (0, s.lazy)(() => n.e(6216).then(n.t.bind(n, 68649, 23)))
                }, {
                    key: "dailymotion",
                    name: "DailyMotion",
                    canPlay: u.canPlay.dailymotion,
                    lazyPlayer: (0, s.lazy)(() => n.e(7596).then(n.t.bind(n, 88607, 23)))
                }, {
                    key: "mixcloud",
                    name: "Mixcloud",
                    canPlay: u.canPlay.mixcloud,
                    lazyPlayer: (0, s.lazy)(() => n.e(4667).then(n.t.bind(n, 85331, 23)))
                }, {
                    key: "vidyard",
                    name: "Vidyard",
                    canPlay: u.canPlay.vidyard,
                    lazyPlayer: (0, s.lazy)(() => n.e(8888).then(n.t.bind(n, 3865, 23)))
                }, {
                    key: "kaltura",
                    name: "Kaltura",
                    canPlay: u.canPlay.kaltura,
                    lazyPlayer: (0, s.lazy)(() => n.e(261).then(n.t.bind(n, 62196, 23)))
                }, {
                    key: "file",
                    name: "FilePlayer",
                    canPlay: u.canPlay.file,
                    canEnablePIP: e => u.canPlay.file(e) && (document.pictureInPictureEnabled || (0, s.supportsWebKitPresentationMode)()) && !u.AUDIO_EXTENSIONS.test(e),
                    lazyPlayer: (0, s.lazy)(() => n.e(6011).then(n.t.bind(n, 94466, 23)))
                }]
        },
        63161: function(e, t, n) {
            "use strict";
            var r, o, i = Object.create,
                a = Object.defineProperty,
                l = Object.getOwnPropertyDescriptor,
                s = Object.getOwnPropertyNames,
                u = Object.getPrototypeOf,
                c = Object.prototype.hasOwnProperty,
                f = (e, t, n, r) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let o of s(t)) c.call(e, o) || o === n || a(e, o, {
                            get: () => t[o],
                            enumerable: !(r = l(t, o)) || r.enumerable
                        });
                    return e
                },
                d = {};
            ((e, t) => {
                for (var n in t) a(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(d, {
                defaultProps: () => O,
                propTypes: () => x
            }), e.exports = f(a({}, "__esModule", {
                value: !0
            }), d);
            let {
                string: p,
                bool: h,
                number: y,
                array: m,
                oneOfType: g,
                shape: v,
                object: b,
                func: w,
                node: P
            } = (o = null != (r = n(66489)) ? i(u(r)) : {}, f(r && r.__esModule ? o : a(o, "default", {
                value: r,
                enumerable: !0
            }), r)).default, x = {
                url: g([p, m, b]),
                playing: h,
                loop: h,
                controls: h,
                volume: y,
                muted: h,
                playbackRate: y,
                width: g([p, y]),
                height: g([p, y]),
                style: b,
                progressInterval: y,
                playsinline: h,
                pip: h,
                stopOnUnmount: h,
                light: g([h, p, b]),
                playIcon: P,
                previewTabIndex: y,
                previewAriaLabel: p,
                fallback: P,
                oEmbedUrl: p,
                wrapper: g([p, w, v({
                    render: w.isRequired
                })]),
                config: v({
                    soundcloud: v({
                        options: b
                    }),
                    youtube: v({
                        playerVars: b,
                        embedOptions: b,
                        onUnstarted: w
                    }),
                    facebook: v({
                        appId: p,
                        version: p,
                        playerId: p,
                        attributes: b
                    }),
                    dailymotion: v({
                        params: b
                    }),
                    vimeo: v({
                        playerOptions: b,
                        title: p
                    }),
                    mux: v({
                        attributes: b,
                        version: p
                    }),
                    file: v({
                        attributes: b,
                        tracks: m,
                        forceVideo: h,
                        forceAudio: h,
                        forceHLS: h,
                        forceSafariHLS: h,
                        forceDisableHls: h,
                        forceDASH: h,
                        forceFLV: h,
                        hlsOptions: b,
                        hlsVersion: p,
                        dashVersion: p,
                        flvVersion: p
                    }),
                    wistia: v({
                        options: b,
                        playerId: p,
                        customControls: m
                    }),
                    mixcloud: v({
                        options: b
                    }),
                    twitch: v({
                        options: b,
                        playerId: p
                    }),
                    vidyard: v({
                        options: b
                    })
                }),
                onReady: w,
                onStart: w,
                onPlay: w,
                onPause: w,
                onBuffer: w,
                onBufferEnd: w,
                onEnded: w,
                onError: w,
                onDuration: w,
                onSeek: w,
                onPlaybackRateChange: w,
                onPlaybackQualityChange: w,
                onProgress: w,
                onClickPreview: w,
                onEnablePIP: w,
                onDisablePIP: w
            }, E = () => {}, O = {
                playing: !1,
                loop: !1,
                controls: !1,
                volume: null,
                muted: !1,
                playbackRate: 1,
                width: "640px",
                height: "360px",
                style: {},
                progressInterval: 1e3,
                playsinline: !1,
                pip: !1,
                stopOnUnmount: !0,
                light: !1,
                fallback: null,
                wrapper: "div",
                previewTabIndex: 0,
                previewAriaLabel: "",
                oEmbedUrl: "https://noembed.com/embed?url={url}",
                config: {
                    soundcloud: {
                        options: {
                            visual: !0,
                            buying: !1,
                            liking: !1,
                            download: !1,
                            sharing: !1,
                            show_comments: !1,
                            show_playcount: !1
                        }
                    },
                    youtube: {
                        playerVars: {
                            playsinline: 1,
                            showinfo: 0,
                            rel: 0,
                            iv_load_policy: 3,
                            modestbranding: 1
                        },
                        embedOptions: {},
                        onUnstarted: E
                    },
                    facebook: {
                        appId: "1309697205772819",
                        version: "v3.3",
                        playerId: null,
                        attributes: {}
                    },
                    dailymotion: {
                        params: {
                            api: 1,
                            "endscreen-enable": !1
                        }
                    },
                    vimeo: {
                        playerOptions: {
                            autopause: !1,
                            byline: !1,
                            portrait: !1,
                            title: !1
                        },
                        title: null
                    },
                    mux: {
                        attributes: {},
                        version: "2"
                    },
                    file: {
                        attributes: {},
                        tracks: [],
                        forceVideo: !1,
                        forceAudio: !1,
                        forceHLS: !1,
                        forceDASH: !1,
                        forceFLV: !1,
                        hlsOptions: {},
                        hlsVersion: "1.1.4",
                        dashVersion: "3.1.3",
                        flvVersion: "1.5.0",
                        forceDisableHls: !1
                    },
                    wistia: {
                        options: {},
                        playerId: null,
                        customControls: null
                    },
                    mixcloud: {
                        options: {
                            hide_cover: 1
                        }
                    },
                    twitch: {
                        options: {},
                        playerId: null
                    },
                    vidyard: {
                        options: {}
                    }
                },
                onReady: E,
                onStart: E,
                onPlay: E,
                onPause: E,
                onBuffer: E,
                onBufferEnd: E,
                onEnded: E,
                onError: E,
                onDuration: E,
                onSeek: E,
                onPlaybackRateChange: E,
                onPlaybackQualityChange: E,
                onProgress: E,
                onClickPreview: E,
                onEnablePIP: E,
                onDisablePIP: E
            }
        },
        80180: function(e, t, n) {
            "use strict";
            var r = Object.create,
                o = Object.defineProperty,
                i = Object.getOwnPropertyDescriptor,
                a = Object.getOwnPropertyNames,
                l = Object.getPrototypeOf,
                s = Object.prototype.hasOwnProperty,
                u = (e, t, n, r) => {
                    if (t && "object" == typeof t || "function" == typeof t)
                        for (let l of a(t)) s.call(e, l) || l === n || o(e, l, {
                            get: () => t[l],
                            enumerable: !(r = i(t, l)) || r.enumerable
                        });
                    return e
                },
                c = (e, t, n) => (n = null != e ? r(l(e)) : {}, u(!t && e && e.__esModule ? n : o(n, "default", {
                    value: e,
                    enumerable: !0
                }), e)),
                f = {};
            ((e, t) => {
                for (var n in t) o(e, n, {
                    get: t[n],
                    enumerable: !0
                })
            })(f, {
                callPlayer: () => S,
                getConfig: () => A,
                getSDK: () => k,
                isBlobUrl: () => L,
                isMediaStream: () => _,
                lazy: () => y,
                omit: () => R,
                parseEndTime: () => x,
                parseStartTime: () => P,
                queryString: () => O,
                randomString: () => E,
                supportsWebKitPresentationMode: () => M
            }), e.exports = u(o({}, "__esModule", {
                value: !0
            }), f);
            var d = c(n(81770)),
                p = c(n(69907)),
                h = c(n(99041));
            let y = e => d.default.lazy(async () => {
                    let t = await e();
                    return "function" == typeof t.default ? t : t.default
                }),
                m = /[?&#](?:start|t)=([0-9hms]+)/,
                g = /[?&#]end=([0-9hms]+)/,
                v = /(\d+)(h|m|s)/g,
                b = /^\d+$/;

            function w(e, t) {
                if (e instanceof Array) return;
                let n = e.match(t);
                if (n) {
                    let e = n[1];
                    if (e.match(v)) return function(e) {
                        let t = 0,
                            n = v.exec(e);
                        for (; null !== n;) {
                            let [, r, o] = n;
                            "h" === o && (t += 3600 * parseInt(r, 10)), "m" === o && (t += 60 * parseInt(r, 10)), "s" === o && (t += parseInt(r, 10)), n = v.exec(e)
                        }
                        return t
                    }(e);
                    if (b.test(e)) return parseInt(e)
                }
            }

            function P(e) {
                return w(e, m)
            }

            function x(e) {
                return w(e, g)
            }

            function E() {
                return Math.random().toString(36).substr(2, 5)
            }

            function O(e) {
                return Object.keys(e).map(t => "".concat(t, "=").concat(e[t])).join("&")
            }

            function T(e) {
                return window[e] ? window[e] : window.exports && window.exports[e] ? window.exports[e] : window.module && window.module.exports && window.module.exports[e] ? window.module.exports[e] : null
            }
            let C = {},
                k = function(e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
                        o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : p.default,
                        i = T(t);
                    return i && r(i) ? Promise.resolve(i) : new Promise((r, i) => {
                        if (C[e]) {
                            C[e].push({
                                resolve: r,
                                reject: i
                            });
                            return
                        }
                        C[e] = [{
                            resolve: r,
                            reject: i
                        }];
                        let a = t => {
                            C[e].forEach(e => e.resolve(t))
                        };
                        if (n) {
                            let e = window[n];
                            window[n] = function() {
                                e && e(), a(T(t))
                            }
                        }
                        o(e, r => {
                            r ? (C[e].forEach(e => e.reject(r)), C[e] = null) : n || a(T(t))
                        })
                    })
                };

            function A(e, t) {
                return (0, h.default)(t.config, e.config)
            }

            function R(e) {
                for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                let o = [].concat(...n),
                    i = {};
                for (let t of Object.keys(e)) - 1 === o.indexOf(t) && (i[t] = e[t]);
                return i
            }

            function S(e) {
                for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
                if (!this.player || !this.player[e]) {
                    let t = "ReactPlayer: ".concat(this.constructor.displayName, " player could not call %c").concat(e, "%c – ");
                    return this.player ? this.player[e] || (t += "The method was not available") : t += "The player was not available", console.warn(t, "font-weight: bold", ""), null
                }
                return this.player[e](...n)
            }

            function _(e) {
                return void 0 !== window.MediaStream && e instanceof window.MediaStream
            }

            function L(e) {
                return /^blob:/.test(e)
            }

            function M() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.createElement("video"),
                    t = !1 === /iPhone|iPod/.test(navigator.userAgent);
                return e.webkitSupportsPresentationMode && "function" == typeof e.webkitSetPresentationMode && t
            }
        },
        64213: function(e, t, n) {
            "use strict";
            n.d(t, {
                Y: function() {
                    return f
                }
            });
            var r = n(81770);
            let o = ["preEnter", "entering", "entered", "preExit", "exiting", "exited", "unmounted"],
                i = e => ({
                    _s: e,
                    status: o[e],
                    isEnter: e < 3,
                    isMounted: 6 !== e,
                    isResolved: 2 === e || e > 4
                }),
                a = e => e ? 6 : 5,
                l = (e, t) => {
                    switch (e) {
                        case 1:
                        case 0:
                            return 2;
                        case 4:
                        case 3:
                            return a(t)
                    }
                },
                s = e => "object" == typeof e ? [e.enter, e.exit] : [e, e],
                u = (e, t) => setTimeout(() => {
                    isNaN(document.body.offsetTop) || e(t + 1)
                }, 0),
                c = (e, t, n, r, o) => {
                    clearTimeout(r.current);
                    let a = i(e);
                    t(a), n.current = a, o && o({
                        current: a
                    })
                },
                f = function() {
                    let {
                        enter: e = !0,
                        exit: t = !0,
                        preEnter: n,
                        preExit: o,
                        timeout: f,
                        initialEntered: d,
                        mountOnEnter: p,
                        unmountOnExit: h,
                        onStateChange: y
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, [m, g] = (0, r.useState)(() => i(d ? 2 : a(p))), v = (0, r.useRef)(m), b = (0, r.useRef)(), [w, P] = s(f), x = (0, r.useCallback)(() => {
                        let e = l(v.current._s, h);
                        e && c(e, g, v, b, y)
                    }, [y, h]), E = (0, r.useCallback)(r => {
                        let i = e => {
                                switch (c(e, g, v, b, y), e) {
                                    case 1:
                                        w >= 0 && (b.current = setTimeout(x, w));
                                        break;
                                    case 4:
                                        P >= 0 && (b.current = setTimeout(x, P));
                                        break;
                                    case 0:
                                    case 3:
                                        b.current = u(i, e)
                                }
                            },
                            l = v.current.isEnter;
                        "boolean" != typeof r && (r = !l), r ? l || i(e ? n ? 0 : 1 : 2) : l && i(t ? o ? 3 : 4 : a(h))
                    }, [x, y, e, t, n, o, w, P, h]);
                    return (0, r.useEffect)(() => () => clearTimeout(b.current), []), [m, E, x]
                }
        },
        5958: function(e) {
            var t = function(e) {
                "use strict";
                var t, n = Object.prototype,
                    r = n.hasOwnProperty,
                    o = Object.defineProperty || function(e, t, n) {
                        e[t] = n.value
                    },
                    i = "function" == typeof Symbol ? Symbol : {},
                    a = i.iterator || "@@iterator",
                    l = i.asyncIterator || "@@asyncIterator",
                    s = i.toStringTag || "@@toStringTag";

                function u(e, t, n) {
                    return Object.defineProperty(e, t, {
                        value: n,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }), e[t]
                }
                try {
                    u({}, "")
                } catch (e) {
                    u = function(e, t, n) {
                        return e[t] = n
                    }
                }

                function c(e, n, r, i) {
                    var a, l, s = Object.create((n && n.prototype instanceof m ? n : m).prototype);
                    return o(s, "_invoke", {
                        value: (a = new k(i || []), l = d, function(n, o) {
                            if (l === p) throw Error("Generator is already running");
                            if (l === h) {
                                if ("throw" === n) throw o;
                                return {
                                    value: t,
                                    done: !0
                                }
                            }
                            for (a.method = n, a.arg = o;;) {
                                var i = a.delegate;
                                if (i) {
                                    var s = function e(n, r) {
                                        var o = r.method,
                                            i = n.iterator[o];
                                        if (t === i) return r.delegate = null, "throw" === o && n.iterator.return && (r.method = "return", r.arg = t, e(n, r), "throw" === r.method) || "return" !== o && (r.method = "throw", r.arg = TypeError("The iterator does not provide a '" + o + "' method")), y;
                                        var a = f(i, n.iterator, r.arg);
                                        if ("throw" === a.type) return r.method = "throw", r.arg = a.arg, r.delegate = null, y;
                                        var l = a.arg;
                                        return l ? l.done ? (r[n.resultName] = l.value, r.next = n.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : l : (r.method = "throw", r.arg = TypeError("iterator result is not an object"), r.delegate = null, y)
                                    }(i, a);
                                    if (s) {
                                        if (s === y) continue;
                                        return s
                                    }
                                }
                                if ("next" === a.method) a.sent = a._sent = a.arg;
                                else if ("throw" === a.method) {
                                    if (l === d) throw l = h, a.arg;
                                    a.dispatchException(a.arg)
                                } else "return" === a.method && a.abrupt("return", a.arg);
                                l = p;
                                var u = f(e, r, a);
                                if ("normal" === u.type) {
                                    if (l = a.done ? h : "suspendedYield", u.arg === y) continue;
                                    return {
                                        value: u.arg,
                                        done: a.done
                                    }
                                }
                                "throw" === u.type && (l = h, a.method = "throw", a.arg = u.arg)
                            }
                        })
                    }), s
                }

                function f(e, t, n) {
                    try {
                        return {
                            type: "normal",
                            arg: e.call(t, n)
                        }
                    } catch (e) {
                        return {
                            type: "throw",
                            arg: e
                        }
                    }
                }
                e.wrap = c;
                var d = "suspendedStart",
                    p = "executing",
                    h = "completed",
                    y = {};

                function m() {}

                function g() {}

                function v() {}
                var b = {};
                u(b, a, function() {
                    return this
                });
                var w = Object.getPrototypeOf,
                    P = w && w(w(A([])));
                P && P !== n && r.call(P, a) && (b = P);
                var x = v.prototype = m.prototype = Object.create(b);

                function E(e) {
                    ["next", "throw", "return"].forEach(function(t) {
                        u(e, t, function(e) {
                            return this._invoke(t, e)
                        })
                    })
                }

                function O(e, t) {
                    var n;
                    o(this, "_invoke", {
                        value: function(o, i) {
                            function a() {
                                return new t(function(n, a) {
                                    ! function n(o, i, a, l) {
                                        var s = f(e[o], e, i);
                                        if ("throw" === s.type) l(s.arg);
                                        else {
                                            var u = s.arg,
                                                c = u.value;
                                            return c && "object" == typeof c && r.call(c, "__await") ? t.resolve(c.__await).then(function(e) {
                                                n("next", e, a, l)
                                            }, function(e) {
                                                n("throw", e, a, l)
                                            }) : t.resolve(c).then(function(e) {
                                                u.value = e, a(u)
                                            }, function(e) {
                                                return n("throw", e, a, l)
                                            })
                                        }
                                    }(o, i, n, a)
                                })
                            }
                            return n = n ? n.then(a, a) : a()
                        }
                    })
                }

                function T(e) {
                    var t = {
                        tryLoc: e[0]
                    };
                    1 in e && (t.catchLoc = e[1]), 2 in e && (t.finallyLoc = e[2], t.afterLoc = e[3]), this.tryEntries.push(t)
                }

                function C(e) {
                    var t = e.completion || {};
                    t.type = "normal", delete t.arg, e.completion = t
                }

                function k(e) {
                    this.tryEntries = [{
                        tryLoc: "root"
                    }], e.forEach(T, this), this.reset(!0)
                }

                function A(e) {
                    if (null != e) {
                        var n = e[a];
                        if (n) return n.call(e);
                        if ("function" == typeof e.next) return e;
                        if (!isNaN(e.length)) {
                            var o = -1,
                                i = function n() {
                                    for (; ++o < e.length;)
                                        if (r.call(e, o)) return n.value = e[o], n.done = !1, n;
                                    return n.value = t, n.done = !0, n
                                };
                            return i.next = i
                        }
                    }
                    throw TypeError(typeof e + " is not iterable")
                }
                return g.prototype = v, o(x, "constructor", {
                    value: v,
                    configurable: !0
                }), o(v, "constructor", {
                    value: g,
                    configurable: !0
                }), g.displayName = u(v, s, "GeneratorFunction"), e.isGeneratorFunction = function(e) {
                    var t = "function" == typeof e && e.constructor;
                    return !!t && (t === g || "GeneratorFunction" === (t.displayName || t.name))
                }, e.mark = function(e) {
                    return Object.setPrototypeOf ? Object.setPrototypeOf(e, v) : (e.__proto__ = v, u(e, s, "GeneratorFunction")), e.prototype = Object.create(x), e
                }, e.awrap = function(e) {
                    return {
                        __await: e
                    }
                }, E(O.prototype), u(O.prototype, l, function() {
                    return this
                }), e.AsyncIterator = O, e.async = function(t, n, r, o, i) {
                    void 0 === i && (i = Promise);
                    var a = new O(c(t, n, r, o), i);
                    return e.isGeneratorFunction(n) ? a : a.next().then(function(e) {
                        return e.done ? e.value : a.next()
                    })
                }, E(x), u(x, s, "Generator"), u(x, a, function() {
                    return this
                }), u(x, "toString", function() {
                    return "[object Generator]"
                }), e.keys = function(e) {
                    var t = Object(e),
                        n = [];
                    for (var r in t) n.push(r);
                    return n.reverse(),
                        function e() {
                            for (; n.length;) {
                                var r = n.pop();
                                if (r in t) return e.value = r, e.done = !1, e
                            }
                            return e.done = !0, e
                        }
                }, e.values = A, k.prototype = {
                    constructor: k,
                    reset: function(e) {
                        if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(C), !e)
                            for (var n in this) "t" === n.charAt(0) && r.call(this, n) && !isNaN(+n.slice(1)) && (this[n] = t)
                    },
                    stop: function() {
                        this.done = !0;
                        var e = this.tryEntries[0].completion;
                        if ("throw" === e.type) throw e.arg;
                        return this.rval
                    },
                    dispatchException: function(e) {
                        if (this.done) throw e;
                        var n = this;

                        function o(r, o) {
                            return l.type = "throw", l.arg = e, n.next = r, o && (n.method = "next", n.arg = t), !!o
                        }
                        for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                            var a = this.tryEntries[i],
                                l = a.completion;
                            if ("root" === a.tryLoc) return o("end");
                            if (a.tryLoc <= this.prev) {
                                var s = r.call(a, "catchLoc"),
                                    u = r.call(a, "finallyLoc");
                                if (s && u) {
                                    if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                                    if (this.prev < a.finallyLoc) return o(a.finallyLoc)
                                } else if (s) {
                                    if (this.prev < a.catchLoc) return o(a.catchLoc, !0)
                                } else if (u) {
                                    if (this.prev < a.finallyLoc) return o(a.finallyLoc)
                                } else throw Error("try statement without catch or finally")
                            }
                        }
                    },
                    abrupt: function(e, t) {
                        for (var n = this.tryEntries.length - 1; n >= 0; --n) {
                            var o = this.tryEntries[n];
                            if (o.tryLoc <= this.prev && r.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
                                var i = o;
                                break
                            }
                        }
                        i && ("break" === e || "continue" === e) && i.tryLoc <= t && t <= i.finallyLoc && (i = null);
                        var a = i ? i.completion : {};
                        return (a.type = e, a.arg = t, i) ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a)
                    },
                    complete: function(e, t) {
                        if ("throw" === e.type) throw e.arg;
                        return "break" === e.type || "continue" === e.type ? this.next = e.arg : "return" === e.type ? (this.rval = this.arg = e.arg, this.method = "return", this.next = "end") : "normal" === e.type && t && (this.next = t), y
                    },
                    finish: function(e) {
                        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                            var n = this.tryEntries[t];
                            if (n.finallyLoc === e) return this.complete(n.completion, n.afterLoc), C(n), y
                        }
                    },
                    catch: function(e) {
                        for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                            var n = this.tryEntries[t];
                            if (n.tryLoc === e) {
                                var r = n.completion;
                                if ("throw" === r.type) {
                                    var o = r.arg;
                                    C(n)
                                }
                                return o
                            }
                        }
                        throw Error("illegal catch attempt")
                    },
                    delegateYield: function(e, n, r) {
                        return this.delegate = {
                            iterator: A(e),
                            resultName: n,
                            nextLoc: r
                        }, "next" === this.method && (this.arg = t), y
                    }
                }, e
            }(e.exports);
            try {
                regeneratorRuntime = t
            } catch (e) {
                "object" == typeof globalThis ? globalThis.regeneratorRuntime = t : Function("r", "regeneratorRuntime = r")(t)
            }
        },
        82049: function(e, t, n) {
            "use strict";
            var r = n(81770);

            function o() {
                return (o = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }
            var i = ["id", "volume", "playbackRate", "soundEnabled", "interrupt", "onload"];
            t.Z = function(e, t) {
                var a = void 0 === t ? {} : t,
                    l = a.volume,
                    s = void 0 === l ? 1 : l,
                    u = a.playbackRate,
                    c = void 0 === u ? 1 : u,
                    f = a.soundEnabled,
                    d = void 0 === f || f,
                    p = a.interrupt,
                    h = void 0 !== p && p,
                    y = a.onload,
                    m = function(e, t) {
                        if (null == e) return {};
                        var n = {};
                        for (var r in e)
                            if (({}).hasOwnProperty.call(e, r)) {
                                if (t.indexOf(r) >= 0) continue;
                                n[r] = e[r]
                            }
                        return n
                    }(a, i),
                    g = r.useRef(null),
                    v = r.useRef(!1),
                    b = r.useState(null),
                    w = b[0],
                    P = b[1],
                    x = r.useState(null),
                    E = x[0],
                    O = x[1],
                    T = function() {
                        "function" == typeof y && y.call(this), v.current && P(1e3 * this.duration()), O(this)
                    };
                (0, r.useEffect)(function() {
                    return n.e(8394).then(n.t.bind(n, 68394, 23)).then(function(t) {
                            if (!v.current) {
                                var n;
                                g.current = null !== (n = t.Howl) && void 0 !== n ? n : t.default.Howl, v.current = !0, new g.current(o({
                                    src: Array.isArray(e) ? e : [e],
                                    volume: s,
                                    rate: c,
                                    onload: T
                                }, m))
                            }
                        }),
                        function() {
                            v.current = !1
                        }
                }, []), r.useEffect(function() {
                    g.current && E && O(new g.current(o({
                        src: Array.isArray(e) ? e : [e],
                        volume: s,
                        onload: T
                    }, m)))
                }, [JSON.stringify(e)]), r.useEffect(function() {
                    E && (E.volume(s), E.rate(c))
                }, [s, c]);
                var C = r.useCallback(function(e) {
                        void 0 === e && (e = {}), E && (d || e.forceSoundEnabled) && (h && E.stop(), e.playbackRate && E.rate(e.playbackRate), E.play(e.id))
                    }, [E, d, h]),
                    k = r.useCallback(function(e) {
                        E && E.stop(e)
                    }, [E]),
                    A = r.useCallback(function(e) {
                        E && E.pause(e)
                    }, [E]);
                return [C, {
                    sound: E,
                    stop: k,
                    pause: A,
                    duration: w
                }]
            }
        },
        40265: function(e, t, n) {
            "use strict";
            let r;

            function o() {
                return (o = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(this, arguments)
            }
            n.d(t, {
                Eh: function() {
                    return th
                },
                VY: function() {
                    return tp
                },
                h_: function() {
                    return td
                },
                zt: function() {
                    return tu
                },
                fC: function() {
                    return tc
                },
                xz: function() {
                    return tf
                }
            });
            var i = n(81770),
                a = n.t(i, 2);

            function l(e, t) {
                let {
                    checkForDefaultPrevented: n = !0
                } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return function(r) {
                    if (null == e || e(r), !1 === n || !r.defaultPrevented) return null == t ? void 0 : t(r)
                }
            }

            function s() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return e => t.forEach(t => {
                    "function" == typeof t ? t(e) : null != t && (t.current = e)
                })
            }

            function u() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return (0, i.useCallback)(s(...t), t)
            }

            function c(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                    n = [],
                    r = () => {
                        let t = n.map(e => (0, i.createContext)(e));
                        return function(n) {
                            let r = (null == n ? void 0 : n[e]) || t;
                            return (0, i.useMemo)(() => ({
                                ["__scope".concat(e)]: { ...n,
                                    [e]: r
                                }
                            }), [n, r])
                        }
                    };
                return r.scopeName = e, [function(t, r) {
                    let o = (0, i.createContext)(r),
                        a = n.length;

                    function l(t) {
                        let {
                            scope: n,
                            children: r,
                            ...l
                        } = t, s = (null == n ? void 0 : n[e][a]) || o, u = (0, i.useMemo)(() => l, Object.values(l));
                        return (0, i.createElement)(s.Provider, {
                            value: u
                        }, r)
                    }
                    return n = [...n, r], l.displayName = t + "Provider", [l, function(n, l) {
                        let s = (null == l ? void 0 : l[e][a]) || o,
                            u = (0, i.useContext)(s);
                        if (u) return u;
                        if (void 0 !== r) return r;
                        throw Error("`".concat(n, "` must be used within `").concat(t, "`"))
                    }]
                }, function() {
                    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                    let r = t[0];
                    if (1 === t.length) return r;
                    let o = () => {
                        let e = t.map(e => ({
                            useScope: e(),
                            scopeName: e.scopeName
                        }));
                        return function(t) {
                            let n = e.reduce((e, n) => {
                                let {
                                    useScope: r,
                                    scopeName: o
                                } = n, i = r(t)["__scope".concat(o)];
                                return { ...e,
                                    ...i
                                }
                            }, {});
                            return (0, i.useMemo)(() => ({
                                ["__scope".concat(r.scopeName)]: n
                            }), [n])
                        }
                    };
                    return o.scopeName = r.scopeName, o
                }(r, ...t)]
            }
            var f = n(15183);
            let d = (0, i.forwardRef)((e, t) => {
                let {
                    children: n,
                    ...r
                } = e, a = i.Children.toArray(n), l = a.find(y);
                if (l) {
                    let e = l.props.children,
                        n = a.map(t => t !== l ? t : i.Children.count(e) > 1 ? i.Children.only(null) : (0, i.isValidElement)(e) ? e.props.children : null);
                    return (0, i.createElement)(p, o({}, r, {
                        ref: t
                    }), (0, i.isValidElement)(e) ? (0, i.cloneElement)(e, void 0, n) : null)
                }
                return (0, i.createElement)(p, o({}, r, {
                    ref: t
                }), n)
            });
            d.displayName = "Slot";
            let p = (0, i.forwardRef)((e, t) => {
                let {
                    children: n,
                    ...r
                } = e;
                return (0, i.isValidElement)(n) ? (0, i.cloneElement)(n, { ... function(e, t) {
                        let n = { ...t
                        };
                        for (let r in t) {
                            let o = e[r],
                                i = t[r];
                            /^on[A-Z]/.test(r) ? o && i ? n[r] = function() {
                                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                                i(...t), o(...t)
                            } : o && (n[r] = o) : "style" === r ? n[r] = { ...o,
                                ...i
                            } : "className" === r && (n[r] = [o, i].filter(Boolean).join(" "))
                        }
                        return { ...e,
                            ...n
                        }
                    }(r, n.props),
                    ref: t ? s(t, n.ref) : n.ref
                }) : i.Children.count(n) > 1 ? i.Children.only(null) : null
            });
            p.displayName = "SlotClone";
            let h = e => {
                let {
                    children: t
                } = e;
                return (0, i.createElement)(i.Fragment, null, t)
            };

            function y(e) {
                return (0, i.isValidElement)(e) && e.type === h
            }
            let m = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "span", "svg", "ul"].reduce((e, t) => {
                let n = (0, i.forwardRef)((e, n) => {
                    let {
                        asChild: r,
                        ...a
                    } = e, l = r ? d : t;
                    return (0, i.useEffect)(() => {
                        window[Symbol.for("radix-ui")] = !0
                    }, []), (0, i.createElement)(l, o({}, a, {
                        ref: n
                    }))
                });
                return n.displayName = "Primitive.".concat(t), { ...e,
                    [t]: n
                }
            }, {});

            function g(e) {
                let t = (0, i.useRef)(e);
                return (0, i.useEffect)(() => {
                    t.current = e
                }), (0, i.useMemo)(() => function() {
                    for (var e, n = arguments.length, r = Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                    return null === (e = t.current) || void 0 === e ? void 0 : e.call(t, ...r)
                }, [])
            }
            let v = "dismissableLayer.update",
                b = (0, i.createContext)({
                    layers: new Set,
                    layersWithOutsidePointerEventsDisabled: new Set,
                    branches: new Set
                }),
                w = (0, i.forwardRef)((e, t) => {
                    var n;
                    let {
                        disableOutsidePointerEvents: a = !1,
                        onEscapeKeyDown: s,
                        onPointerDownOutside: c,
                        onFocusOutside: f,
                        onInteractOutside: d,
                        onDismiss: p,
                        ...h
                    } = e, y = (0, i.useContext)(b), [w, E] = (0, i.useState)(null), O = null !== (n = null == w ? void 0 : w.ownerDocument) && void 0 !== n ? n : null == globalThis ? void 0 : globalThis.document, [, T] = (0, i.useState)({}), C = u(t, e => E(e)), k = Array.from(y.layers), [A] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), R = k.indexOf(A), S = w ? k.indexOf(w) : -1, _ = y.layersWithOutsidePointerEventsDisabled.size > 0, L = S >= R, M = function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null == globalThis ? void 0 : globalThis.document,
                            n = g(e),
                            r = (0, i.useRef)(!1),
                            o = (0, i.useRef)(() => {});
                        return (0, i.useEffect)(() => {
                            let e = e => {
                                    if (e.target && !r.current) {
                                        let r = {
                                            originalEvent: e
                                        };

                                        function i() {
                                            x("dismissableLayer.pointerDownOutside", n, r, {
                                                discrete: !0
                                            })
                                        }
                                        "touch" === e.pointerType ? (t.removeEventListener("click", o.current), o.current = i, t.addEventListener("click", o.current, {
                                            once: !0
                                        })) : i()
                                    } else t.removeEventListener("click", o.current);
                                    r.current = !1
                                },
                                i = window.setTimeout(() => {
                                    t.addEventListener("pointerdown", e)
                                }, 0);
                            return () => {
                                window.clearTimeout(i), t.removeEventListener("pointerdown", e), t.removeEventListener("click", o.current)
                            }
                        }, [t, n]), {
                            onPointerDownCapture: () => r.current = !0
                        }
                    }(e => {
                        let t = e.target,
                            n = [...y.branches].some(e => e.contains(t));
                        !L || n || (null == c || c(e), null == d || d(e), e.defaultPrevented || null == p || p())
                    }, O), D = function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null == globalThis ? void 0 : globalThis.document,
                            n = g(e),
                            r = (0, i.useRef)(!1);
                        return (0, i.useEffect)(() => {
                            let e = e => {
                                e.target && !r.current && x("dismissableLayer.focusOutside", n, {
                                    originalEvent: e
                                }, {
                                    discrete: !1
                                })
                            };
                            return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                        }, [t, n]), {
                            onFocusCapture: () => r.current = !0,
                            onBlurCapture: () => r.current = !1
                        }
                    }(e => {
                        let t = e.target;
                        [...y.branches].some(e => e.contains(t)) || (null == f || f(e), null == d || d(e), e.defaultPrevented || null == p || p())
                    }, O);
                    return ! function(e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null == globalThis ? void 0 : globalThis.document,
                            n = g(e);
                        (0, i.useEffect)(() => {
                            let e = e => {
                                "Escape" === e.key && n(e)
                            };
                            return t.addEventListener("keydown", e), () => t.removeEventListener("keydown", e)
                        }, [n, t])
                    }(e => {
                        S !== y.layers.size - 1 || (null == s || s(e), !e.defaultPrevented && p && (e.preventDefault(), p()))
                    }, O), (0, i.useEffect)(() => {
                        if (w) return a && (0 === y.layersWithOutsidePointerEventsDisabled.size && (r = O.body.style.pointerEvents, O.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(w)), y.layers.add(w), P(), () => {
                            a && 1 === y.layersWithOutsidePointerEventsDisabled.size && (O.body.style.pointerEvents = r)
                        }
                    }, [w, O, a, y]), (0, i.useEffect)(() => () => {
                        w && (y.layers.delete(w), y.layersWithOutsidePointerEventsDisabled.delete(w), P())
                    }, [w, y]), (0, i.useEffect)(() => {
                        let e = () => T({});
                        return document.addEventListener(v, e), () => document.removeEventListener(v, e)
                    }, []), (0, i.createElement)(m.div, o({}, h, {
                        ref: C,
                        style: {
                            pointerEvents: _ ? L ? "auto" : "none" : void 0,
                            ...e.style
                        },
                        onFocusCapture: l(e.onFocusCapture, D.onFocusCapture),
                        onBlurCapture: l(e.onBlurCapture, D.onBlurCapture),
                        onPointerDownCapture: l(e.onPointerDownCapture, M.onPointerDownCapture)
                    }))
                });

            function P() {
                let e = new CustomEvent(v);
                document.dispatchEvent(e)
            }

            function x(e, t, n, r) {
                let {
                    discrete: o
                } = r, i = n.originalEvent.target, a = new CustomEvent(e, {
                    bubbles: !1,
                    cancelable: !0,
                    detail: n
                });
                (t && i.addEventListener(e, t, {
                    once: !0
                }), o) ? i && (0, f.flushSync)(() => i.dispatchEvent(a)): i.dispatchEvent(a)
            }
            let E = (null == globalThis ? void 0 : globalThis.document) ? i.useLayoutEffect : () => {},
                O = a["useId".toString()] || (() => void 0),
                T = 0,
                C = ["top", "right", "bottom", "left"],
                k = Math.min,
                A = Math.max,
                R = Math.round,
                S = Math.floor,
                _ = e => ({
                    x: e,
                    y: e
                }),
                L = {
                    left: "right",
                    right: "left",
                    bottom: "top",
                    top: "bottom"
                },
                M = {
                    start: "end",
                    end: "start"
                };

            function D(e, t) {
                return "function" == typeof e ? e(t) : e
            }

            function j(e) {
                return e.split("-")[0]
            }

            function I(e) {
                return e.split("-")[1]
            }

            function N(e) {
                return "x" === e ? "y" : "x"
            }

            function H(e) {
                return "y" === e ? "height" : "width"
            }

            function z(e) {
                return ["top", "bottom"].includes(j(e)) ? "y" : "x"
            }

            function U(e) {
                return e.replace(/start|end/g, e => M[e])
            }

            function F(e) {
                return e.replace(/left|right|bottom|top/g, e => L[e])
            }

            function V(e) {
                return "number" != typeof e ? {
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    ...e
                } : {
                    top: e,
                    right: e,
                    bottom: e,
                    left: e
                }
            }

            function W(e) {
                return { ...e,
                    top: e.y,
                    left: e.x,
                    right: e.x + e.width,
                    bottom: e.y + e.height
                }
            }

            function B(e, t, n) {
                let r, {
                        reference: o,
                        floating: i
                    } = e,
                    a = z(t),
                    l = N(z(t)),
                    s = H(l),
                    u = j(t),
                    c = "y" === a,
                    f = o.x + o.width / 2 - i.width / 2,
                    d = o.y + o.height / 2 - i.height / 2,
                    p = o[s] / 2 - i[s] / 2;
                switch (u) {
                    case "top":
                        r = {
                            x: f,
                            y: o.y - i.height
                        };
                        break;
                    case "bottom":
                        r = {
                            x: f,
                            y: o.y + o.height
                        };
                        break;
                    case "right":
                        r = {
                            x: o.x + o.width,
                            y: d
                        };
                        break;
                    case "left":
                        r = {
                            x: o.x - i.width,
                            y: d
                        };
                        break;
                    default:
                        r = {
                            x: o.x,
                            y: o.y
                        }
                }
                switch (I(t)) {
                    case "start":
                        r[l] -= p * (n && c ? -1 : 1);
                        break;
                    case "end":
                        r[l] += p * (n && c ? -1 : 1)
                }
                return r
            }
            let $ = async (e, t, n) => {
                let {
                    placement: r = "bottom",
                    strategy: o = "absolute",
                    middleware: i = [],
                    platform: a
                } = n, l = i.filter(Boolean), s = await (null == a.isRTL ? void 0 : a.isRTL(t)), u = await a.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o
                }), {
                    x: c,
                    y: f
                } = B(u, r, s), d = r, p = {}, h = 0;
                for (let n = 0; n < l.length; n++) {
                    let {
                        name: i,
                        fn: y
                    } = l[n], {
                        x: m,
                        y: g,
                        data: v,
                        reset: b
                    } = await y({
                        x: c,
                        y: f,
                        initialPlacement: r,
                        placement: d,
                        strategy: o,
                        middlewareData: p,
                        rects: u,
                        platform: a,
                        elements: {
                            reference: e,
                            floating: t
                        }
                    });
                    if (c = null != m ? m : c, f = null != g ? g : f, p = { ...p,
                            [i]: { ...p[i],
                                ...v
                            }
                        }, b && h <= 50) {
                        h++, "object" == typeof b && (b.placement && (d = b.placement), b.rects && (u = !0 === b.rects ? await a.getElementRects({
                            reference: e,
                            floating: t,
                            strategy: o
                        }) : b.rects), {
                            x: c,
                            y: f
                        } = B(u, d, s)), n = -1;
                        continue
                    }
                }
                return {
                    x: c,
                    y: f,
                    placement: d,
                    strategy: o,
                    middlewareData: p
                }
            };
            async function Y(e, t) {
                var n;
                void 0 === t && (t = {});
                let {
                    x: r,
                    y: o,
                    platform: i,
                    rects: a,
                    elements: l,
                    strategy: s
                } = e, {
                    boundary: u = "clippingAncestors",
                    rootBoundary: c = "viewport",
                    elementContext: f = "floating",
                    altBoundary: d = !1,
                    padding: p = 0
                } = D(t, e), h = V(p), y = l[d ? "floating" === f ? "reference" : "floating" : f], m = W(await i.getClippingRect({
                    element: null == (n = await (null == i.isElement ? void 0 : i.isElement(y))) || n ? y : y.contextElement || await (null == i.getDocumentElement ? void 0 : i.getDocumentElement(l.floating)),
                    boundary: u,
                    rootBoundary: c,
                    strategy: s
                })), g = "floating" === f ? { ...a.floating,
                    x: r,
                    y: o
                } : a.reference, v = await (null == i.getOffsetParent ? void 0 : i.getOffsetParent(l.floating)), b = await (null == i.isElement ? void 0 : i.isElement(v)) && await (null == i.getScale ? void 0 : i.getScale(v)) || {
                    x: 1,
                    y: 1
                }, w = W(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
                    rect: g,
                    offsetParent: v,
                    strategy: s
                }) : g);
                return {
                    top: (m.top - w.top + h.top) / b.y,
                    bottom: (w.bottom - m.bottom + h.bottom) / b.y,
                    left: (m.left - w.left + h.left) / b.x,
                    right: (w.right - m.right + h.right) / b.x
                }
            }

            function X(e, t) {
                return {
                    top: e.top - t.height,
                    right: e.right - t.width,
                    bottom: e.bottom - t.height,
                    left: e.left - t.width
                }
            }

            function K(e) {
                return C.some(t => e[t] >= 0)
            }
            async function G(e, t) {
                let {
                    placement: n,
                    platform: r,
                    elements: o
                } = e, i = await (null == r.isRTL ? void 0 : r.isRTL(o.floating)), a = j(n), l = I(n), s = "y" === z(n), u = ["left", "top"].includes(a) ? -1 : 1, c = i && s ? -1 : 1, f = D(t, e), {
                    mainAxis: d,
                    crossAxis: p,
                    alignmentAxis: h
                } = "number" == typeof f ? {
                    mainAxis: f,
                    crossAxis: 0,
                    alignmentAxis: null
                } : {
                    mainAxis: 0,
                    crossAxis: 0,
                    alignmentAxis: null,
                    ...f
                };
                return l && "number" == typeof h && (p = "end" === l ? -1 * h : h), s ? {
                    x: p * c,
                    y: d * u
                } : {
                    x: d * u,
                    y: p * c
                }
            }

            function Z(e) {
                return Q(e) ? (e.nodeName || "").toLowerCase() : "#document"
            }

            function q(e) {
                var t;
                return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
            }

            function J(e) {
                var t;
                return null == (t = (Q(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
            }

            function Q(e) {
                return e instanceof Node || e instanceof q(e).Node
            }

            function ee(e) {
                return e instanceof Element || e instanceof q(e).Element
            }

            function et(e) {
                return e instanceof HTMLElement || e instanceof q(e).HTMLElement
            }

            function en(e) {
                return "undefined" != typeof ShadowRoot && (e instanceof ShadowRoot || e instanceof q(e).ShadowRoot)
            }

            function er(e) {
                let {
                    overflow: t,
                    overflowX: n,
                    overflowY: r,
                    display: o
                } = el(e);
                return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !["inline", "contents"].includes(o)
            }

            function eo(e) {
                let t = ei(),
                    n = el(e);
                return "none" !== n.transform || "none" !== n.perspective || !!n.containerType && "normal" !== n.containerType || !t && !!n.backdropFilter && "none" !== n.backdropFilter || !t && !!n.filter && "none" !== n.filter || ["transform", "perspective", "filter"].some(e => (n.willChange || "").includes(e)) || ["paint", "layout", "strict", "content"].some(e => (n.contain || "").includes(e))
            }

            function ei() {
                return "undefined" != typeof CSS && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
            }

            function ea(e) {
                return ["html", "body", "#document"].includes(Z(e))
            }

            function el(e) {
                return q(e).getComputedStyle(e)
            }

            function es(e) {
                return ee(e) ? {
                    scrollLeft: e.scrollLeft,
                    scrollTop: e.scrollTop
                } : {
                    scrollLeft: e.pageXOffset,
                    scrollTop: e.pageYOffset
                }
            }

            function eu(e) {
                if ("html" === Z(e)) return e;
                let t = e.assignedSlot || e.parentNode || en(e) && e.host || J(e);
                return en(t) ? t.host : t
            }

            function ec(e, t, n) {
                var r;
                void 0 === t && (t = []), void 0 === n && (n = !0);
                let o = function e(t) {
                        let n = eu(t);
                        return ea(n) ? t.ownerDocument ? t.ownerDocument.body : t.body : et(n) && er(n) ? n : e(n)
                    }(e),
                    i = o === (null == (r = e.ownerDocument) ? void 0 : r.body),
                    a = q(o);
                return i ? t.concat(a, a.visualViewport || [], er(o) ? o : [], a.frameElement && n ? ec(a.frameElement) : []) : t.concat(o, ec(o, [], n))
            }

            function ef(e) {
                let t = el(e),
                    n = parseFloat(t.width) || 0,
                    r = parseFloat(t.height) || 0,
                    o = et(e),
                    i = o ? e.offsetWidth : n,
                    a = o ? e.offsetHeight : r,
                    l = R(n) !== i || R(r) !== a;
                return l && (n = i, r = a), {
                    width: n,
                    height: r,
                    $: l
                }
            }

            function ed(e) {
                return ee(e) ? e : e.contextElement
            }

            function ep(e) {
                let t = ed(e);
                if (!et(t)) return _(1);
                let n = t.getBoundingClientRect(),
                    {
                        width: r,
                        height: o,
                        $: i
                    } = ef(t),
                    a = (i ? R(n.width) : n.width) / r,
                    l = (i ? R(n.height) : n.height) / o;
                return a && Number.isFinite(a) || (a = 1), l && Number.isFinite(l) || (l = 1), {
                    x: a,
                    y: l
                }
            }
            let eh = _(0);

            function ey(e) {
                let t = q(e);
                return ei() && t.visualViewport ? {
                    x: t.visualViewport.offsetLeft,
                    y: t.visualViewport.offsetTop
                } : eh
            }

            function em(e, t, n, r) {
                var o;
                void 0 === t && (t = !1), void 0 === n && (n = !1);
                let i = e.getBoundingClientRect(),
                    a = ed(e),
                    l = _(1);
                t && (r ? ee(r) && (l = ep(r)) : l = ep(e));
                let s = (void 0 === (o = n) && (o = !1), r && (!o || r === q(a)) && o) ? ey(a) : _(0),
                    u = (i.left + s.x) / l.x,
                    c = (i.top + s.y) / l.y,
                    f = i.width / l.x,
                    d = i.height / l.y;
                if (a) {
                    let e = q(a),
                        t = r && ee(r) ? q(r) : r,
                        n = e.frameElement;
                    for (; n && r && t !== e;) {
                        let e = ep(n),
                            t = n.getBoundingClientRect(),
                            r = el(n),
                            o = t.left + (n.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                            i = t.top + (n.clientTop + parseFloat(r.paddingTop)) * e.y;
                        u *= e.x, c *= e.y, f *= e.x, d *= e.y, u += o, c += i, n = q(n).frameElement
                    }
                }
                return W({
                    width: f,
                    height: d,
                    x: u,
                    y: c
                })
            }

            function eg(e) {
                return em(J(e)).left + es(e).scrollLeft
            }

            function ev(e, t, n) {
                let r;
                if ("viewport" === t) r = function(e, t) {
                    let n = q(e),
                        r = J(e),
                        o = n.visualViewport,
                        i = r.clientWidth,
                        a = r.clientHeight,
                        l = 0,
                        s = 0;
                    if (o) {
                        i = o.width, a = o.height;
                        let e = ei();
                        (!e || e && "fixed" === t) && (l = o.offsetLeft, s = o.offsetTop)
                    }
                    return {
                        width: i,
                        height: a,
                        x: l,
                        y: s
                    }
                }(e, n);
                else if ("document" === t) r = function(e) {
                    let t = J(e),
                        n = es(e),
                        r = e.ownerDocument.body,
                        o = A(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
                        i = A(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight),
                        a = -n.scrollLeft + eg(e),
                        l = -n.scrollTop;
                    return "rtl" === el(r).direction && (a += A(t.clientWidth, r.clientWidth) - o), {
                        width: o,
                        height: i,
                        x: a,
                        y: l
                    }
                }(J(e));
                else if (ee(t)) r = function(e, t) {
                    let n = em(e, !0, "fixed" === t),
                        r = n.top + e.clientTop,
                        o = n.left + e.clientLeft,
                        i = et(e) ? ep(e) : _(1),
                        a = e.clientWidth * i.x;
                    return {
                        width: a,
                        height: e.clientHeight * i.y,
                        x: o * i.x,
                        y: r * i.y
                    }
                }(t, n);
                else {
                    let n = ey(e);
                    r = { ...t,
                        x: t.x - n.x,
                        y: t.y - n.y
                    }
                }
                return W(r)
            }

            function eb(e, t) {
                return et(e) && "fixed" !== el(e).position ? t ? t(e) : e.offsetParent : null
            }

            function ew(e, t) {
                let n = q(e);
                if (!et(e)) return n;
                let r = eb(e, t);
                for (; r && ["table", "td", "th"].includes(Z(r)) && "static" === el(r).position;) r = eb(r, t);
                return r && ("html" === Z(r) || "body" === Z(r) && "static" === el(r).position && !eo(r)) ? n : r || function(e) {
                    let t = eu(e);
                    for (; et(t) && !ea(t);) {
                        if (eo(t)) return t;
                        t = eu(t)
                    }
                    return null
                }(e) || n
            }
            let eP = async function(e) {
                    let {
                        reference: t,
                        floating: n,
                        strategy: r
                    } = e, o = this.getOffsetParent || ew, i = this.getDimensions;
                    return {
                        reference: function(e, t, n) {
                            let r = et(t),
                                o = J(t),
                                i = "fixed" === n,
                                a = em(e, !0, i, t),
                                l = {
                                    scrollLeft: 0,
                                    scrollTop: 0
                                },
                                s = _(0);
                            if (r || !r && !i) {
                                if (("body" !== Z(t) || er(o)) && (l = es(t)), r) {
                                    let e = em(t, !0, i, t);
                                    s.x = e.x + t.clientLeft, s.y = e.y + t.clientTop
                                } else o && (s.x = eg(o))
                            }
                            return {
                                x: a.left + l.scrollLeft - s.x,
                                y: a.top + l.scrollTop - s.y,
                                width: a.width,
                                height: a.height
                            }
                        }(t, await o(n), r),
                        floating: {
                            x: 0,
                            y: 0,
                            ...await i(n)
                        }
                    }
                },
                ex = {
                    convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
                        let {
                            rect: t,
                            offsetParent: n,
                            strategy: r
                        } = e, o = et(n), i = J(n);
                        if (n === i) return t;
                        let a = {
                                scrollLeft: 0,
                                scrollTop: 0
                            },
                            l = _(1),
                            s = _(0);
                        if ((o || !o && "fixed" !== r) && (("body" !== Z(n) || er(i)) && (a = es(n)), et(n))) {
                            let e = em(n);
                            l = ep(n), s.x = e.x + n.clientLeft, s.y = e.y + n.clientTop
                        }
                        return {
                            width: t.width * l.x,
                            height: t.height * l.y,
                            x: t.x * l.x - a.scrollLeft * l.x + s.x,
                            y: t.y * l.y - a.scrollTop * l.y + s.y
                        }
                    },
                    getDocumentElement: J,
                    getClippingRect: function(e) {
                        let {
                            element: t,
                            boundary: n,
                            rootBoundary: r,
                            strategy: o
                        } = e, i = [..."clippingAncestors" === n ? function(e, t) {
                            let n = t.get(e);
                            if (n) return n;
                            let r = ec(e, [], !1).filter(e => ee(e) && "body" !== Z(e)),
                                o = null,
                                i = "fixed" === el(e).position,
                                a = i ? eu(e) : e;
                            for (; ee(a) && !ea(a);) {
                                let t = el(a),
                                    n = eo(a);
                                n || "fixed" !== t.position || (o = null), (i ? !n && !o : !n && "static" === t.position && !!o && ["absolute", "fixed"].includes(o.position) || er(a) && !n && function e(t, n) {
                                    let r = eu(t);
                                    return !(r === n || !ee(r) || ea(r)) && ("fixed" === el(r).position || e(r, n))
                                }(e, a)) ? r = r.filter(e => e !== a) : o = t, a = eu(a)
                            }
                            return t.set(e, r), r
                        }(t, this._c) : [].concat(n), r], a = i[0], l = i.reduce((e, n) => {
                            let r = ev(t, n, o);
                            return e.top = A(r.top, e.top), e.right = k(r.right, e.right), e.bottom = k(r.bottom, e.bottom), e.left = A(r.left, e.left), e
                        }, ev(t, a, o));
                        return {
                            width: l.right - l.left,
                            height: l.bottom - l.top,
                            x: l.left,
                            y: l.top
                        }
                    },
                    getOffsetParent: ew,
                    getElementRects: eP,
                    getClientRects: function(e) {
                        return Array.from(e.getClientRects())
                    },
                    getDimensions: function(e) {
                        let {
                            width: t,
                            height: n
                        } = ef(e);
                        return {
                            width: t,
                            height: n
                        }
                    },
                    getScale: ep,
                    isElement: ee,
                    isRTL: function(e) {
                        return "rtl" === el(e).direction
                    }
                },
                eE = e => ({
                    name: "arrow",
                    options: e,
                    async fn(t) {
                        let {
                            x: n,
                            y: r,
                            placement: o,
                            rects: i,
                            platform: a,
                            elements: l,
                            middlewareData: s
                        } = t, {
                            element: u,
                            padding: c = 0
                        } = D(e, t) || {};
                        if (null == u) return {};
                        let f = V(c),
                            d = {
                                x: n,
                                y: r
                            },
                            p = N(z(o)),
                            h = H(p),
                            y = await a.getDimensions(u),
                            m = "y" === p,
                            g = m ? "clientHeight" : "clientWidth",
                            v = i.reference[h] + i.reference[p] - d[p] - i.floating[h],
                            b = d[p] - i.reference[p],
                            w = await (null == a.getOffsetParent ? void 0 : a.getOffsetParent(u)),
                            P = w ? w[g] : 0;
                        P && await (null == a.isElement ? void 0 : a.isElement(w)) || (P = l.floating[g] || i.floating[h]);
                        let x = P / 2 - y[h] / 2 - 1,
                            E = k(f[m ? "top" : "left"], x),
                            O = k(f[m ? "bottom" : "right"], x),
                            T = P - y[h] - O,
                            C = P / 2 - y[h] / 2 + (v / 2 - b / 2),
                            R = A(E, k(C, T)),
                            S = !s.arrow && null != I(o) && C != R && i.reference[h] / 2 - (C < E ? E : O) - y[h] / 2 < 0,
                            _ = S ? C < E ? C - E : C - T : 0;
                        return {
                            [p]: d[p] + _,
                            data: {
                                [p]: R,
                                centerOffset: C - R - _,
                                ...S && {
                                    alignmentOffset: _
                                }
                            },
                            reset: S
                        }
                    }
                }),
                eO = (e, t, n) => {
                    let r = new Map,
                        o = {
                            platform: ex,
                            ...n
                        },
                        i = { ...o.platform,
                            _c: r
                        };
                    return $(e, t, { ...o,
                        platform: i
                    })
                },
                eT = e => ({
                    name: "arrow",
                    options: e,
                    fn(t) {
                        let {
                            element: n,
                            padding: r
                        } = "function" == typeof e ? e(t) : e;
                        return n && ({}).hasOwnProperty.call(n, "current") ? null != n.current ? eE({
                            element: n.current,
                            padding: r
                        }).fn(t) : {} : n ? eE({
                            element: n,
                            padding: r
                        }).fn(t) : {}
                    }
                });
            var eC = "undefined" != typeof document ? i.useLayoutEffect : i.useEffect;

            function ek(e, t) {
                let n, r, o;
                if (e === t) return !0;
                if (typeof e != typeof t) return !1;
                if ("function" == typeof e && e.toString() === t.toString()) return !0;
                if (e && t && "object" == typeof e) {
                    if (Array.isArray(e)) {
                        if ((n = e.length) !== t.length) return !1;
                        for (r = n; 0 != r--;)
                            if (!ek(e[r], t[r])) return !1;
                        return !0
                    }
                    if ((n = (o = Object.keys(e)).length) !== Object.keys(t).length) return !1;
                    for (r = n; 0 != r--;)
                        if (!({}).hasOwnProperty.call(t, o[r])) return !1;
                    for (r = n; 0 != r--;) {
                        let n = o[r];
                        if (("_owner" !== n || !e.$$typeof) && !ek(e[n], t[n])) return !1
                    }
                    return !0
                }
                return e != e && t != t
            }

            function eA(e) {
                return (e.ownerDocument.defaultView || window).devicePixelRatio || 1
            }

            function eR(e, t) {
                let n = eA(e);
                return Math.round(t * n) / n
            }

            function eS(e) {
                let t = i.useRef(e);
                return eC(() => {
                    t.current = e
                }), t
            }
            let e_ = (0, i.forwardRef)((e, t) => {
                    let {
                        children: n,
                        width: r = 10,
                        height: a = 5,
                        ...l
                    } = e;
                    return (0, i.createElement)(m.svg, o({}, l, {
                        ref: t,
                        width: r,
                        height: a,
                        viewBox: "0 0 30 10",
                        preserveAspectRatio: "none"
                    }), e.asChild ? n : (0, i.createElement)("polygon", {
                        points: "0,0 30,0 15,10"
                    }))
                }),
                eL = "Popper",
                [eM, eD] = c(eL),
                [ej, eI] = eM(eL),
                eN = (0, i.forwardRef)((e, t) => {
                    let {
                        __scopePopper: n,
                        virtualRef: r,
                        ...a
                    } = e, l = eI("PopperAnchor", n), s = (0, i.useRef)(null), c = u(t, s);
                    return (0, i.useEffect)(() => {
                        l.onAnchorChange((null == r ? void 0 : r.current) || s.current)
                    }), r ? null : (0, i.createElement)(m.div, o({}, a, {
                        ref: c
                    }))
                }),
                eH = "PopperContent",
                [ez, eU] = eM(eH),
                eF = (0, i.forwardRef)((e, t) => {
                    var n, r, a, l, s, c, d, p, h, y, v, b, w, P;
                    let {
                        __scopePopper: x,
                        side: O = "bottom",
                        sideOffset: T = 0,
                        align: C = "center",
                        alignOffset: R = 0,
                        arrowPadding: _ = 0,
                        avoidCollisions: L = !0,
                        collisionBoundary: M = [],
                        collisionPadding: V = 0,
                        sticky: W = "partial",
                        hideWhenDetached: B = !1,
                        updatePositionStrategy: $ = "optimized",
                        onPlaced: Z,
                        ...q
                    } = e, Q = eI(eH, x), [ee, et] = (0, i.useState)(null), en = u(t, e => et(e)), [er, eo] = (0, i.useState)(null), ei = function(e) {
                        let [t, n] = (0, i.useState)(void 0);
                        return E(() => {
                            if (e) {
                                n({
                                    width: e.offsetWidth,
                                    height: e.offsetHeight
                                });
                                let t = new ResizeObserver(t => {
                                    let r, o;
                                    if (!Array.isArray(t) || !t.length) return;
                                    let i = t[0];
                                    if ("borderBoxSize" in i) {
                                        let e = i.borderBoxSize,
                                            t = Array.isArray(e) ? e[0] : e;
                                        r = t.inlineSize, o = t.blockSize
                                    } else r = e.offsetWidth, o = e.offsetHeight;
                                    n({
                                        width: r,
                                        height: o
                                    })
                                });
                                return t.observe(e, {
                                    box: "border-box"
                                }), () => t.unobserve(e)
                            }
                            n(void 0)
                        }, [e]), t
                    }(er), ea = null !== (n = null == ei ? void 0 : ei.width) && void 0 !== n ? n : 0, el = null !== (r = null == ei ? void 0 : ei.height) && void 0 !== r ? r : 0, es = "number" == typeof V ? V : {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        ...V
                    }, eu = Array.isArray(M) ? M : [M], ef = eu.length > 0, ep = {
                        padding: es,
                        boundary: eu.filter(eB),
                        altBoundary: ef
                    }, {
                        refs: eh,
                        floatingStyles: ey,
                        placement: eg,
                        isPositioned: ev,
                        middlewareData: eb
                    } = function(e) {
                        void 0 === e && (e = {});
                        let {
                            placement: t = "bottom",
                            strategy: n = "absolute",
                            middleware: r = [],
                            platform: o,
                            elements: {
                                reference: a,
                                floating: l
                            } = {},
                            transform: s = !0,
                            whileElementsMounted: u,
                            open: c
                        } = e, [d, p] = i.useState({
                            x: 0,
                            y: 0,
                            strategy: n,
                            placement: t,
                            middlewareData: {},
                            isPositioned: !1
                        }), [h, y] = i.useState(r);
                        ek(h, r) || y(r);
                        let [m, g] = i.useState(null), [v, b] = i.useState(null), w = i.useCallback(e => {
                            e !== O.current && (O.current = e, g(e))
                        }, []), P = i.useCallback(e => {
                            e !== T.current && (T.current = e, b(e))
                        }, []), x = a || m, E = l || v, O = i.useRef(null), T = i.useRef(null), C = i.useRef(d), k = null != u, A = eS(u), R = eS(o), S = i.useCallback(() => {
                            if (!O.current || !T.current) return;
                            let e = {
                                placement: t,
                                strategy: n,
                                middleware: h
                            };
                            R.current && (e.platform = R.current), eO(O.current, T.current, e).then(e => {
                                let t = { ...e,
                                    isPositioned: !0
                                };
                                _.current && !ek(C.current, t) && (C.current = t, f.flushSync(() => {
                                    p(t)
                                }))
                            })
                        }, [h, t, n, R]);
                        eC(() => {
                            !1 === c && C.current.isPositioned && (C.current.isPositioned = !1, p(e => ({ ...e,
                                isPositioned: !1
                            })))
                        }, [c]);
                        let _ = i.useRef(!1);
                        eC(() => (_.current = !0, () => {
                            _.current = !1
                        }), []), eC(() => {
                            if (x && (O.current = x), E && (T.current = E), x && E) {
                                if (A.current) return A.current(x, E, S);
                                S()
                            }
                        }, [x, E, S, A, k]);
                        let L = i.useMemo(() => ({
                                reference: O,
                                floating: T,
                                setReference: w,
                                setFloating: P
                            }), [w, P]),
                            M = i.useMemo(() => ({
                                reference: x,
                                floating: E
                            }), [x, E]),
                            D = i.useMemo(() => {
                                let e = {
                                    position: n,
                                    left: 0,
                                    top: 0
                                };
                                if (!M.floating) return e;
                                let t = eR(M.floating, d.x),
                                    r = eR(M.floating, d.y);
                                return s ? { ...e,
                                    transform: "translate(" + t + "px, " + r + "px)",
                                    ...eA(M.floating) >= 1.5 && {
                                        willChange: "transform"
                                    }
                                } : {
                                    position: n,
                                    left: t,
                                    top: r
                                }
                            }, [n, s, M.floating, d.x, d.y]);
                        return i.useMemo(() => ({ ...d,
                            update: S,
                            refs: L,
                            elements: M,
                            floatingStyles: D
                        }), [d, S, L, M, D])
                    }({
                        strategy: "fixed",
                        placement: O + ("center" !== C ? "-" + C : ""),
                        whileElementsMounted: function() {
                            for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                            return function(e, t, n, r) {
                                let o;
                                void 0 === r && (r = {});
                                let {
                                    ancestorScroll: i = !0,
                                    ancestorResize: a = !0,
                                    elementResize: l = "function" == typeof ResizeObserver,
                                    layoutShift: s = "function" == typeof IntersectionObserver,
                                    animationFrame: u = !1
                                } = r, c = ed(e), f = i || a ? [...c ? ec(c) : [], ...ec(t)] : [];
                                f.forEach(e => {
                                    i && e.addEventListener("scroll", n, {
                                        passive: !0
                                    }), a && e.addEventListener("resize", n)
                                });
                                let d = c && s ? function(e, t) {
                                        let n, r = null,
                                            o = J(e);

                                        function i() {
                                            clearTimeout(n), r && r.disconnect(), r = null
                                        }
                                        return ! function a(l, s) {
                                            void 0 === l && (l = !1), void 0 === s && (s = 1), i();
                                            let {
                                                left: u,
                                                top: c,
                                                width: f,
                                                height: d
                                            } = e.getBoundingClientRect();
                                            if (l || t(), !f || !d) return;
                                            let p = S(c),
                                                h = S(o.clientWidth - (u + f)),
                                                y = {
                                                    rootMargin: -p + "px " + -h + "px " + -S(o.clientHeight - (c + d)) + "px " + -S(u) + "px",
                                                    threshold: A(0, k(1, s)) || 1
                                                },
                                                m = !0;

                                            function g(e) {
                                                let t = e[0].intersectionRatio;
                                                if (t !== s) {
                                                    if (!m) return a();
                                                    t ? a(!1, t) : n = setTimeout(() => {
                                                        a(!1, 1e-7)
                                                    }, 100)
                                                }
                                                m = !1
                                            }
                                            try {
                                                r = new IntersectionObserver(g, { ...y,
                                                    root: o.ownerDocument
                                                })
                                            } catch (e) {
                                                r = new IntersectionObserver(g, y)
                                            }
                                            r.observe(e)
                                        }(!0), i
                                    }(c, n) : null,
                                    p = -1,
                                    h = null;
                                l && (h = new ResizeObserver(e => {
                                    let [r] = e;
                                    r && r.target === c && h && (h.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
                                        h && h.observe(t)
                                    })), n()
                                }), c && !u && h.observe(c), h.observe(t));
                                let y = u ? em(e) : null;
                                return u && function t() {
                                    let r = em(e);
                                    y && (r.x !== y.x || r.y !== y.y || r.width !== y.width || r.height !== y.height) && n(), y = r, o = requestAnimationFrame(t)
                                }(), n(), () => {
                                    f.forEach(e => {
                                        i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n)
                                    }), d && d(), h && h.disconnect(), h = null, u && cancelAnimationFrame(o)
                                }
                            }(...t, {
                                animationFrame: "always" === $
                            })
                        },
                        elements: {
                            reference: Q.anchor
                        },
                        middleware: [{
                            name: "offset",
                            options: h = {
                                mainAxis: T + el,
                                alignmentAxis: R
                            },
                            async fn(e) {
                                var t, n;
                                let {
                                    x: r,
                                    y: o,
                                    placement: i,
                                    middlewareData: a
                                } = e, l = await G(e, h);
                                return i === (null == (t = a.offset) ? void 0 : t.placement) && null != (n = a.arrow) && n.alignmentOffset ? {} : {
                                    x: r + l.x,
                                    y: o + l.y,
                                    data: { ...l,
                                        placement: i
                                    }
                                }
                            }
                        }, L && {
                            name: "shift",
                            options: v = {
                                mainAxis: !0,
                                crossAxis: !1,
                                limiter: "partial" === W ? (void 0 === y && (y = {}), {
                                    options: y,
                                    fn(e) {
                                        let {
                                            x: t,
                                            y: n,
                                            placement: r,
                                            rects: o,
                                            middlewareData: i
                                        } = e, {
                                            offset: a = 0,
                                            mainAxis: l = !0,
                                            crossAxis: s = !0
                                        } = D(y, e), u = {
                                            x: t,
                                            y: n
                                        }, c = z(r), f = N(c), d = u[f], p = u[c], h = D(a, e), m = "number" == typeof h ? {
                                            mainAxis: h,
                                            crossAxis: 0
                                        } : {
                                            mainAxis: 0,
                                            crossAxis: 0,
                                            ...h
                                        };
                                        if (l) {
                                            let e = "y" === f ? "height" : "width",
                                                t = o.reference[f] - o.floating[e] + m.mainAxis,
                                                n = o.reference[f] + o.reference[e] - m.mainAxis;
                                            d < t ? d = t : d > n && (d = n)
                                        }
                                        if (s) {
                                            var g, v;
                                            let e = "y" === f ? "width" : "height",
                                                t = ["top", "left"].includes(j(r)),
                                                n = o.reference[c] - o.floating[e] + (t && (null == (g = i.offset) ? void 0 : g[c]) || 0) + (t ? 0 : m.crossAxis),
                                                a = o.reference[c] + o.reference[e] + (t ? 0 : (null == (v = i.offset) ? void 0 : v[c]) || 0) - (t ? m.crossAxis : 0);
                                            p < n ? p = n : p > a && (p = a)
                                        }
                                        return {
                                            [f]: d,
                                            [c]: p
                                        }
                                    }
                                }) : void 0,
                                ...ep
                            },
                            async fn(e) {
                                let {
                                    x: t,
                                    y: n,
                                    placement: r
                                } = e, {
                                    mainAxis: o = !0,
                                    crossAxis: i = !1,
                                    limiter: a = {
                                        fn: e => {
                                            let {
                                                x: t,
                                                y: n
                                            } = e;
                                            return {
                                                x: t,
                                                y: n
                                            }
                                        }
                                    },
                                    ...l
                                } = D(v, e), s = {
                                    x: t,
                                    y: n
                                }, u = await Y(e, l), c = z(j(r)), f = N(c), d = s[f], p = s[c];
                                if (o) {
                                    let e = "y" === f ? "top" : "left",
                                        t = "y" === f ? "bottom" : "right",
                                        n = d + u[e],
                                        r = d - u[t];
                                    d = A(n, k(d, r))
                                }
                                if (i) {
                                    let e = "y" === c ? "top" : "left",
                                        t = "y" === c ? "bottom" : "right",
                                        n = p + u[e],
                                        r = p - u[t];
                                    p = A(n, k(p, r))
                                }
                                let h = a.fn({ ...e,
                                    [f]: d,
                                    [c]: p
                                });
                                return { ...h,
                                    data: {
                                        x: h.x - t,
                                        y: h.y - n
                                    }
                                }
                            }
                        }, L && {
                            name: "flip",
                            options: b = { ...ep
                            },
                            async fn(e) {
                                var t, n, r, o, i;
                                let {
                                    placement: a,
                                    middlewareData: l,
                                    rects: s,
                                    initialPlacement: u,
                                    platform: c,
                                    elements: f
                                } = e, {
                                    mainAxis: d = !0,
                                    crossAxis: p = !0,
                                    fallbackPlacements: h,
                                    fallbackStrategy: y = "bestFit",
                                    fallbackAxisSideDirection: m = "none",
                                    flipAlignment: g = !0,
                                    ...v
                                } = D(b, e);
                                if (null != (t = l.arrow) && t.alignmentOffset) return {};
                                let w = j(a),
                                    P = j(u) === u,
                                    x = await (null == c.isRTL ? void 0 : c.isRTL(f.floating)),
                                    E = h || (P || !g ? [F(u)] : function(e) {
                                        let t = F(e);
                                        return [U(e), t, U(t)]
                                    }(u));
                                h || "none" === m || E.push(... function(e, t, n, r) {
                                    let o = I(e),
                                        i = function(e, t, n) {
                                            let r = ["left", "right"],
                                                o = ["right", "left"];
                                            switch (e) {
                                                case "top":
                                                case "bottom":
                                                    if (n) return t ? o : r;
                                                    return t ? r : o;
                                                case "left":
                                                case "right":
                                                    return t ? ["top", "bottom"] : ["bottom", "top"];
                                                default:
                                                    return []
                                            }
                                        }(j(e), "start" === n, r);
                                    return o && (i = i.map(e => e + "-" + o), t && (i = i.concat(i.map(U)))), i
                                }(u, g, m, x));
                                let O = [u, ...E],
                                    T = await Y(e, v),
                                    C = [],
                                    k = (null == (n = l.flip) ? void 0 : n.overflows) || [];
                                if (d && C.push(T[w]), p) {
                                    let e = function(e, t, n) {
                                        void 0 === n && (n = !1);
                                        let r = I(e),
                                            o = N(z(e)),
                                            i = H(o),
                                            a = "x" === o ? r === (n ? "end" : "start") ? "right" : "left" : "start" === r ? "bottom" : "top";
                                        return t.reference[i] > t.floating[i] && (a = F(a)), [a, F(a)]
                                    }(a, s, x);
                                    C.push(T[e[0]], T[e[1]])
                                }
                                if (k = [...k, {
                                        placement: a,
                                        overflows: C
                                    }], !C.every(e => e <= 0)) {
                                    let e = ((null == (r = l.flip) ? void 0 : r.index) || 0) + 1,
                                        t = O[e];
                                    if (t) return {
                                        data: {
                                            index: e,
                                            overflows: k
                                        },
                                        reset: {
                                            placement: t
                                        }
                                    };
                                    let n = null == (o = k.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : o.placement;
                                    if (!n) switch (y) {
                                        case "bestFit":
                                            {
                                                let e = null == (i = k.map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : i[0];e && (n = e);
                                                break
                                            }
                                        case "initialPlacement":
                                            n = u
                                    }
                                    if (a !== n) return {
                                        reset: {
                                            placement: n
                                        }
                                    }
                                }
                                return {}
                            }
                        }, {
                            name: "size",
                            options: w = { ...ep,
                                apply: e => {
                                    let {
                                        elements: t,
                                        rects: n,
                                        availableWidth: r,
                                        availableHeight: o
                                    } = e, {
                                        width: i,
                                        height: a
                                    } = n.reference, l = t.floating.style;
                                    l.setProperty("--radix-popper-available-width", "".concat(r, "px")), l.setProperty("--radix-popper-available-height", "".concat(o, "px")), l.setProperty("--radix-popper-anchor-width", "".concat(i, "px")), l.setProperty("--radix-popper-anchor-height", "".concat(a, "px"))
                                }
                            },
                            async fn(e) {
                                let t, n;
                                let {
                                    placement: r,
                                    rects: o,
                                    platform: i,
                                    elements: a
                                } = e, {
                                    apply: l = () => {},
                                    ...s
                                } = D(w, e), u = await Y(e, s), c = j(r), f = I(r), d = "y" === z(r), {
                                    width: p,
                                    height: h
                                } = o.floating;
                                "top" === c || "bottom" === c ? (t = c, n = f === (await (null == i.isRTL ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (n = c, t = "end" === f ? "top" : "bottom");
                                let y = h - u[t],
                                    m = p - u[n],
                                    g = !e.middlewareData.shift,
                                    v = y,
                                    b = m;
                                if (d) {
                                    let e = p - u.left - u.right;
                                    b = f || g ? k(m, e) : e
                                } else {
                                    let e = h - u.top - u.bottom;
                                    v = f || g ? k(y, e) : e
                                }
                                if (g && !f) {
                                    let e = A(u.left, 0),
                                        t = A(u.right, 0),
                                        n = A(u.top, 0),
                                        r = A(u.bottom, 0);
                                    d ? b = p - 2 * (0 !== e || 0 !== t ? e + t : A(u.left, u.right)) : v = h - 2 * (0 !== n || 0 !== r ? n + r : A(u.top, u.bottom))
                                }
                                await l({ ...e,
                                    availableWidth: b,
                                    availableHeight: v
                                });
                                let P = await i.getDimensions(a.floating);
                                return p !== P.width || h !== P.height ? {
                                    reset: {
                                        rects: !0
                                    }
                                } : {}
                            }
                        }, er && eT({
                            element: er,
                            padding: _
                        }), e$({
                            arrowWidth: ea,
                            arrowHeight: el
                        }), B && {
                            name: "hide",
                            options: P = {
                                strategy: "referenceHidden",
                                ...ep
                            },
                            async fn(e) {
                                let {
                                    rects: t
                                } = e, {
                                    strategy: n = "referenceHidden",
                                    ...r
                                } = D(P, e);
                                switch (n) {
                                    case "referenceHidden":
                                        {
                                            let n = X(await Y(e, { ...r,
                                                elementContext: "reference"
                                            }), t.reference);
                                            return {
                                                data: {
                                                    referenceHiddenOffsets: n,
                                                    referenceHidden: K(n)
                                                }
                                            }
                                        }
                                    case "escaped":
                                        {
                                            let n = X(await Y(e, { ...r,
                                                altBoundary: !0
                                            }), t.floating);
                                            return {
                                                data: {
                                                    escapedOffsets: n,
                                                    escaped: K(n)
                                                }
                                            }
                                        }
                                    default:
                                        return {}
                                }
                            }
                        }]
                    }), [ew, eP] = eY(eg), ex = g(Z);
                    E(() => {
                        ev && (null == ex || ex())
                    }, [ev, ex]);
                    let eE = null === (a = eb.arrow) || void 0 === a ? void 0 : a.x,
                        e_ = null === (l = eb.arrow) || void 0 === l ? void 0 : l.y,
                        eL = (null === (s = eb.arrow) || void 0 === s ? void 0 : s.centerOffset) !== 0,
                        [eM, eD] = (0, i.useState)();
                    return E(() => {
                        ee && eD(window.getComputedStyle(ee).zIndex)
                    }, [ee]), (0, i.createElement)("div", {
                        ref: eh.setFloating,
                        "data-radix-popper-content-wrapper": "",
                        style: { ...ey,
                            transform: ev ? ey.transform : "translate(0, -200%)",
                            minWidth: "max-content",
                            zIndex: eM,
                            "--radix-popper-transform-origin": [null === (c = eb.transformOrigin) || void 0 === c ? void 0 : c.x, null === (d = eb.transformOrigin) || void 0 === d ? void 0 : d.y].join(" ")
                        },
                        dir: e.dir
                    }, (0, i.createElement)(ez, {
                        scope: x,
                        placedSide: ew,
                        onArrowChange: eo,
                        arrowX: eE,
                        arrowY: e_,
                        shouldHideArrow: eL
                    }, (0, i.createElement)(m.div, o({
                        "data-side": ew,
                        "data-align": eP
                    }, q, {
                        ref: en,
                        style: { ...q.style,
                            animation: ev ? void 0 : "none",
                            opacity: null !== (p = eb.hide) && void 0 !== p && p.referenceHidden ? 0 : void 0
                        }
                    }))))
                }),
                eV = {
                    top: "bottom",
                    right: "left",
                    bottom: "top",
                    left: "right"
                },
                eW = (0, i.forwardRef)(function(e, t) {
                    let {
                        __scopePopper: n,
                        ...r
                    } = e, a = eU("PopperArrow", n), l = eV[a.placedSide];
                    return (0, i.createElement)("span", {
                        ref: a.onArrowChange,
                        style: {
                            position: "absolute",
                            left: a.arrowX,
                            top: a.arrowY,
                            [l]: 0,
                            transformOrigin: {
                                top: "",
                                right: "0 0",
                                bottom: "center 0",
                                left: "100% 0"
                            }[a.placedSide],
                            transform: {
                                top: "translateY(100%)",
                                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                                bottom: "rotate(180deg)",
                                left: "translateY(50%) rotate(-90deg) translateX(50%)"
                            }[a.placedSide],
                            visibility: a.shouldHideArrow ? "hidden" : void 0
                        }
                    }, (0, i.createElement)(e_, o({}, r, {
                        ref: t,
                        style: { ...r.style,
                            display: "block"
                        }
                    })))
                });

            function eB(e) {
                return null !== e
            }
            let e$ = e => ({
                name: "transformOrigin",
                options: e,
                fn(t) {
                    var n, r, o, i, a;
                    let {
                        placement: l,
                        rects: s,
                        middlewareData: u
                    } = t, c = (null === (n = u.arrow) || void 0 === n ? void 0 : n.centerOffset) !== 0, f = c ? 0 : e.arrowWidth, d = c ? 0 : e.arrowHeight, [p, h] = eY(l), y = {
                        start: "0%",
                        center: "50%",
                        end: "100%"
                    }[h], m = (null !== (r = null === (o = u.arrow) || void 0 === o ? void 0 : o.x) && void 0 !== r ? r : 0) + f / 2, g = (null !== (i = null === (a = u.arrow) || void 0 === a ? void 0 : a.y) && void 0 !== i ? i : 0) + d / 2, v = "", b = "";
                    return "bottom" === p ? (v = c ? y : "".concat(m, "px"), b = "".concat(-d, "px")) : "top" === p ? (v = c ? y : "".concat(m, "px"), b = "".concat(s.floating.height + d, "px")) : "right" === p ? (v = "".concat(-d, "px"), b = c ? y : "".concat(g, "px")) : "left" === p && (v = "".concat(s.floating.width + d, "px"), b = c ? y : "".concat(g, "px")), {
                        data: {
                            x: v,
                            y: b
                        }
                    }
                }
            });

            function eY(e) {
                let [t, n = "center"] = e.split("-");
                return [t, n]
            }
            let eX = e => {
                    let {
                        __scopePopper: t,
                        children: n
                    } = e, [r, o] = (0, i.useState)(null);
                    return (0, i.createElement)(ej, {
                        scope: t,
                        anchor: r,
                        onAnchorChange: o
                    }, n)
                },
                eK = (0, i.forwardRef)((e, t) => {
                    var n;
                    let {
                        container: r = null == globalThis ? void 0 : null === (n = globalThis.document) || void 0 === n ? void 0 : n.body,
                        ...a
                    } = e;
                    return r ? f.createPortal((0, i.createElement)(m.div, o({}, a, {
                        ref: t
                    })), r) : null
                }),
                eG = e => {
                    let {
                        present: t,
                        children: n
                    } = e, r = function(e) {
                        var t, n;
                        let [r, o] = (0, i.useState)(), a = (0, i.useRef)({}), l = (0, i.useRef)(e), s = (0, i.useRef)("none"), [u, c] = (t = e ? "mounted" : "unmounted", n = {
                            mounted: {
                                UNMOUNT: "unmounted",
                                ANIMATION_OUT: "unmountSuspended"
                            },
                            unmountSuspended: {
                                MOUNT: "mounted",
                                ANIMATION_END: "unmounted"
                            },
                            unmounted: {
                                MOUNT: "mounted"
                            }
                        }, (0, i.useReducer)((e, t) => {
                            let r = n[e][t];
                            return null != r ? r : e
                        }, t));
                        return (0, i.useEffect)(() => {
                            let e = eZ(a.current);
                            s.current = "mounted" === u ? e : "none"
                        }, [u]), E(() => {
                            let t = a.current,
                                n = l.current;
                            if (n !== e) {
                                let r = s.current,
                                    o = eZ(t);
                                e ? c("MOUNT") : "none" === o || (null == t ? void 0 : t.display) === "none" ? c("UNMOUNT") : n && r !== o ? c("ANIMATION_OUT") : c("UNMOUNT"), l.current = e
                            }
                        }, [e, c]), E(() => {
                            if (r) {
                                let e = e => {
                                        let t = eZ(a.current).includes(e.animationName);
                                        e.target === r && t && (0, f.flushSync)(() => c("ANIMATION_END"))
                                    },
                                    t = e => {
                                        e.target === r && (s.current = eZ(a.current))
                                    };
                                return r.addEventListener("animationstart", t), r.addEventListener("animationcancel", e), r.addEventListener("animationend", e), () => {
                                    r.removeEventListener("animationstart", t), r.removeEventListener("animationcancel", e), r.removeEventListener("animationend", e)
                                }
                            }
                            c("ANIMATION_END")
                        }, [r, c]), {
                            isPresent: ["mounted", "unmountSuspended"].includes(u),
                            ref: (0, i.useCallback)(e => {
                                e && (a.current = getComputedStyle(e)), o(e)
                            }, [])
                        }
                    }(t), o = "function" == typeof n ? n({
                        present: r.isPresent
                    }) : i.Children.only(n), a = u(r.ref, o.ref);
                    return "function" == typeof n || r.isPresent ? (0, i.cloneElement)(o, {
                        ref: a
                    }) : null
                };

            function eZ(e) {
                return (null == e ? void 0 : e.animationName) || "none"
            }
            eG.displayName = "Presence";
            let eq = (0, i.forwardRef)((e, t) => (0, i.createElement)(m.span, o({}, e, {
                    ref: t,
                    style: {
                        position: "absolute",
                        border: 0,
                        width: 1,
                        height: 1,
                        padding: 0,
                        margin: -1,
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        wordWrap: "normal",
                        ...e.style
                    }
                }))),
                [eJ, eQ] = c("Tooltip", [eD]),
                e0 = eD(),
                e1 = "tooltip.open",
                [e2, e3] = eJ("TooltipProvider"),
                e6 = "Tooltip",
                [e8, e9] = eJ(e6),
                e5 = "TooltipTrigger",
                e4 = (0, i.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: n,
                        ...r
                    } = e, a = e9(e5, n), s = e3(e5, n), c = e0(n), f = u(t, (0, i.useRef)(null), a.onTriggerChange), d = (0, i.useRef)(!1), p = (0, i.useRef)(!1), h = (0, i.useCallback)(() => d.current = !1, []);
                    return (0, i.useEffect)(() => () => document.removeEventListener("pointerup", h), [h]), (0, i.createElement)(eN, o({
                        asChild: !0
                    }, c), (0, i.createElement)(m.button, o({
                        "aria-describedby": a.open ? a.contentId : void 0,
                        "data-state": a.stateAttribute
                    }, r, {
                        ref: f,
                        onPointerMove: l(e.onPointerMove, e => {
                            "touch" === e.pointerType || p.current || s.isPointerInTransitRef.current || (a.onTriggerEnter(), p.current = !0)
                        }),
                        onPointerLeave: l(e.onPointerLeave, () => {
                            a.onTriggerLeave(), p.current = !1
                        }),
                        onPointerDown: l(e.onPointerDown, () => {
                            d.current = !0, document.addEventListener("pointerup", h, {
                                once: !0
                            })
                        }),
                        onFocus: l(e.onFocus, () => {
                            d.current || a.onOpen()
                        }),
                        onBlur: l(e.onBlur, a.onClose),
                        onClick: l(e.onClick, a.onClose)
                    })))
                }),
                e7 = "TooltipPortal",
                [te, tt] = eJ(e7, {
                    forceMount: void 0
                }),
                tn = "TooltipContent",
                tr = (0, i.forwardRef)((e, t) => {
                    let n = tt(tn, e.__scopeTooltip),
                        {
                            forceMount: r = n.forceMount,
                            side: a = "top",
                            ...l
                        } = e,
                        s = e9(tn, e.__scopeTooltip);
                    return (0, i.createElement)(eG, {
                        present: r || s.open
                    }, s.disableHoverableContent ? (0, i.createElement)(tl, o({
                        side: a
                    }, l, {
                        ref: t
                    })) : (0, i.createElement)(to, o({
                        side: a
                    }, l, {
                        ref: t
                    })))
                }),
                to = (0, i.forwardRef)((e, t) => {
                    let n = e9(tn, e.__scopeTooltip),
                        r = e3(tn, e.__scopeTooltip),
                        a = (0, i.useRef)(null),
                        l = u(t, a),
                        [s, c] = (0, i.useState)(null),
                        {
                            trigger: f,
                            onClose: d
                        } = n,
                        p = a.current,
                        {
                            onPointerInTransitChange: h
                        } = r,
                        y = (0, i.useCallback)(() => {
                            c(null), h(!1)
                        }, [h]),
                        m = (0, i.useCallback)((e, t) => {
                            let n = e.currentTarget,
                                r = {
                                    x: e.clientX,
                                    y: e.clientY
                                },
                                o = function(e, t) {
                                    let n = Math.abs(t.top - e.y),
                                        r = Math.abs(t.bottom - e.y),
                                        o = Math.abs(t.right - e.x),
                                        i = Math.abs(t.left - e.x);
                                    switch (Math.min(n, r, o, i)) {
                                        case i:
                                            return "left";
                                        case o:
                                            return "right";
                                        case n:
                                            return "top";
                                        case r:
                                            return "bottom";
                                        default:
                                            throw Error("unreachable")
                                    }
                                }(r, n.getBoundingClientRect());
                            c(function(e) {
                                let t = e.slice();
                                return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : e.y > t.y ? 1 : 0),
                                    function(e) {
                                        if (e.length <= 1) return e.slice();
                                        let t = [];
                                        for (let n = 0; n < e.length; n++) {
                                            let r = e[n];
                                            for (; t.length >= 2;) {
                                                let e = t[t.length - 1],
                                                    n = t[t.length - 2];
                                                if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
                                                else break
                                            }
                                            t.push(r)
                                        }
                                        t.pop();
                                        let n = [];
                                        for (let t = e.length - 1; t >= 0; t--) {
                                            let r = e[t];
                                            for (; n.length >= 2;) {
                                                let e = n[n.length - 1],
                                                    t = n[n.length - 2];
                                                if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
                                                else break
                                            }
                                            n.push(r)
                                        }
                                        return (n.pop(), 1 === t.length && 1 === n.length && t[0].x === n[0].x && t[0].y === n[0].y) ? t : t.concat(n)
                                    }(t)
                            }([... function(e, t) {
                                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5,
                                    r = [];
                                switch (t) {
                                    case "top":
                                        r.push({
                                            x: e.x - n,
                                            y: e.y + n
                                        }, {
                                            x: e.x + n,
                                            y: e.y + n
                                        });
                                        break;
                                    case "bottom":
                                        r.push({
                                            x: e.x - n,
                                            y: e.y - n
                                        }, {
                                            x: e.x + n,
                                            y: e.y - n
                                        });
                                        break;
                                    case "left":
                                        r.push({
                                            x: e.x + n,
                                            y: e.y - n
                                        }, {
                                            x: e.x + n,
                                            y: e.y + n
                                        });
                                        break;
                                    case "right":
                                        r.push({
                                            x: e.x - n,
                                            y: e.y - n
                                        }, {
                                            x: e.x - n,
                                            y: e.y + n
                                        })
                                }
                                return r
                            }(r, o), ... function(e) {
                                let {
                                    top: t,
                                    right: n,
                                    bottom: r,
                                    left: o
                                } = e;
                                return [{
                                    x: o,
                                    y: t
                                }, {
                                    x: n,
                                    y: t
                                }, {
                                    x: n,
                                    y: r
                                }, {
                                    x: o,
                                    y: r
                                }]
                            }(t.getBoundingClientRect())])), h(!0)
                        }, [h]);
                    return (0, i.useEffect)(() => () => y(), [y]), (0, i.useEffect)(() => {
                        if (f && p) {
                            let e = e => m(e, p),
                                t = e => m(e, f);
                            return f.addEventListener("pointerleave", e), p.addEventListener("pointerleave", t), () => {
                                f.removeEventListener("pointerleave", e), p.removeEventListener("pointerleave", t)
                            }
                        }
                    }, [f, p, m, y]), (0, i.useEffect)(() => {
                        if (s) {
                            let e = e => {
                                let t = e.target,
                                    n = {
                                        x: e.clientX,
                                        y: e.clientY
                                    },
                                    r = (null == f ? void 0 : f.contains(t)) || (null == p ? void 0 : p.contains(t)),
                                    o = ! function(e, t) {
                                        let {
                                            x: n,
                                            y: r
                                        } = e, o = !1;
                                        for (let e = 0, i = t.length - 1; e < t.length; i = e++) {
                                            let a = t[e].x,
                                                l = t[e].y,
                                                s = t[i].x,
                                                u = t[i].y;
                                            l > r != u > r && n < (s - a) * (r - l) / (u - l) + a && (o = !o)
                                        }
                                        return o
                                    }(n, s);
                                r ? y() : o && (y(), d())
                            };
                            return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e)
                        }
                    }, [f, p, s, d, y]), (0, i.createElement)(tl, o({}, e, {
                        ref: l
                    }))
                }),
                [ti, ta] = eJ(e6, {
                    isInside: !1
                }),
                tl = (0, i.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: n,
                        children: r,
                        "aria-label": a,
                        onEscapeKeyDown: l,
                        onPointerDownOutside: s,
                        ...u
                    } = e, c = e9(tn, n), f = e0(n), {
                        onClose: d
                    } = c;
                    return (0, i.useEffect)(() => (document.addEventListener(e1, d), () => document.removeEventListener(e1, d)), [d]), (0, i.useEffect)(() => {
                        if (c.trigger) {
                            let e = e => {
                                let t = e.target;
                                null != t && t.contains(c.trigger) && d()
                            };
                            return window.addEventListener("scroll", e, {
                                capture: !0
                            }), () => window.removeEventListener("scroll", e, {
                                capture: !0
                            })
                        }
                    }, [c.trigger, d]), (0, i.createElement)(w, {
                        asChild: !0,
                        disableOutsidePointerEvents: !1,
                        onEscapeKeyDown: l,
                        onPointerDownOutside: s,
                        onFocusOutside: e => e.preventDefault(),
                        onDismiss: d
                    }, (0, i.createElement)(eF, o({
                        "data-state": c.stateAttribute
                    }, f, u, {
                        ref: t,
                        style: { ...u.style,
                            "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                            "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                            "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                            "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                        }
                    }), (0, i.createElement)(h, null, r), (0, i.createElement)(ti, {
                        scope: n,
                        isInside: !0
                    }, (0, i.createElement)(eq, {
                        id: c.contentId,
                        role: "tooltip"
                    }, a || r))))
                }),
                ts = (0, i.forwardRef)((e, t) => {
                    let {
                        __scopeTooltip: n,
                        ...r
                    } = e, a = e0(n);
                    return ta("TooltipArrow", n).isInside ? null : (0, i.createElement)(eW, o({}, a, r, {
                        ref: t
                    }))
                }),
                tu = e => {
                    let {
                        __scopeTooltip: t,
                        delayDuration: n = 700,
                        skipDelayDuration: r = 300,
                        disableHoverableContent: o = !1,
                        children: a
                    } = e, [l, s] = (0, i.useState)(!0), u = (0, i.useRef)(!1), c = (0, i.useRef)(0);
                    return (0, i.useEffect)(() => {
                        let e = c.current;
                        return () => window.clearTimeout(e)
                    }, []), (0, i.createElement)(e2, {
                        scope: t,
                        isOpenDelayed: l,
                        delayDuration: n,
                        onOpen: (0, i.useCallback)(() => {
                            window.clearTimeout(c.current), s(!1)
                        }, []),
                        onClose: (0, i.useCallback)(() => {
                            window.clearTimeout(c.current), c.current = window.setTimeout(() => s(!0), r)
                        }, [r]),
                        isPointerInTransitRef: u,
                        onPointerInTransitChange: (0, i.useCallback)(e => {
                            u.current = e
                        }, []),
                        disableHoverableContent: o
                    }, a)
                },
                tc = e => {
                    let {
                        __scopeTooltip: t,
                        children: n,
                        open: r,
                        defaultOpen: o = !1,
                        onOpenChange: a,
                        disableHoverableContent: l,
                        delayDuration: s
                    } = e, u = e3(e6, e.__scopeTooltip), c = e0(t), [f, d] = (0, i.useState)(null), p = function(e) {
                        let [t, n] = i.useState(O());
                        return E(() => {
                            e || n(e => null != e ? e : String(T++))
                        }, [e]), e || (t ? "radix-".concat(t) : "")
                    }(), h = (0, i.useRef)(0), y = null != l ? l : u.disableHoverableContent, m = null != s ? s : u.delayDuration, v = (0, i.useRef)(!1), [b = !1, w] = function(e) {
                        let {
                            prop: t,
                            defaultProp: n,
                            onChange: r = () => {}
                        } = e, [o, a] = function(e) {
                            let {
                                defaultProp: t,
                                onChange: n
                            } = e, r = (0, i.useState)(t), [o] = r, a = (0, i.useRef)(o), l = g(n);
                            return (0, i.useEffect)(() => {
                                a.current !== o && (l(o), a.current = o)
                            }, [o, a, l]), r
                        }({
                            defaultProp: n,
                            onChange: r
                        }), l = void 0 !== t, s = l ? t : o, u = g(r);
                        return [s, (0, i.useCallback)(e => {
                            if (l) {
                                let n = "function" == typeof e ? e(t) : e;
                                n !== t && u(n)
                            } else a(e)
                        }, [l, t, a, u])]
                    }({
                        prop: r,
                        defaultProp: o,
                        onChange: e => {
                            e ? (u.onOpen(), document.dispatchEvent(new CustomEvent(e1))) : u.onClose(), null == a || a(e)
                        }
                    }), P = (0, i.useMemo)(() => b ? v.current ? "delayed-open" : "instant-open" : "closed", [b]), x = (0, i.useCallback)(() => {
                        window.clearTimeout(h.current), v.current = !1, w(!0)
                    }, [w]), C = (0, i.useCallback)(() => {
                        window.clearTimeout(h.current), w(!1)
                    }, [w]), k = (0, i.useCallback)(() => {
                        window.clearTimeout(h.current), h.current = window.setTimeout(() => {
                            v.current = !0, w(!0)
                        }, m)
                    }, [m, w]);
                    return (0, i.useEffect)(() => () => window.clearTimeout(h.current), []), (0, i.createElement)(eX, c, (0, i.createElement)(e8, {
                        scope: t,
                        contentId: p,
                        open: b,
                        stateAttribute: P,
                        trigger: f,
                        onTriggerChange: d,
                        onTriggerEnter: (0, i.useCallback)(() => {
                            u.isOpenDelayed ? k() : x()
                        }, [u.isOpenDelayed, k, x]),
                        onTriggerLeave: (0, i.useCallback)(() => {
                            y ? C() : window.clearTimeout(h.current)
                        }, [C, y]),
                        onOpen: x,
                        onClose: C,
                        disableHoverableContent: y
                    }, n))
                },
                tf = e4,
                td = e => {
                    let {
                        __scopeTooltip: t,
                        forceMount: n,
                        children: r,
                        container: o
                    } = e, a = e9(e7, t);
                    return (0, i.createElement)(te, {
                        scope: t,
                        forceMount: n
                    }, (0, i.createElement)(eG, {
                        present: n || a.open
                    }, (0, i.createElement)(eK, {
                        asChild: !0,
                        container: o
                    }, r)))
                },
                tp = tr,
                th = ts
        },
        45880: function(e, t, n) {
            "use strict";
            n.d(t, {
                j: function() {
                    return D
                }
            });
            var r, o = n(87810),
                i = n(35596),
                a = n(56718),
                l = n(31678);
            let s = (0, n(5377).X)(() => void 0 !== window.ScrollTimeline);
            class u {
                then(e, t) {
                    return Promise.all(this.animations).then(e).catch(t)
                }
                getAll(e) {
                    return this.animations[0][e]
                }
                setAll(e, t) {
                    for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t
                }
                attachTimeline(e) {
                    let t = this.animations.map(t => {
                        if (!s() || !t.attachTimeline) return t.pause(),
                            function(e, t) {
                                let n;
                                let r = () => {
                                    let {
                                        currentTime: r
                                    } = t, o = (null === r ? 0 : r.value) / 100;
                                    n !== o && e(o), n = o
                                };
                                return l.Wi.update(r, !0), () => (0, l.Pn)(r)
                            }(e => {
                                t.time = t.duration * e
                            }, e);
                        t.attachTimeline(e)
                    });
                    return () => {
                        t.forEach((e, t) => {
                            e && e(), this.animations[t].stop()
                        })
                    }
                }
                get time() {
                    return this.getAll("time")
                }
                set time(e) {
                    this.setAll("time", e)
                }
                get speed() {
                    return this.getAll("speed")
                }
                set speed(e) {
                    this.setAll("speed", e)
                }
                get duration() {
                    let e = 0;
                    for (let t = 0; t < this.animations.length; t++) e = Math.max(e, this.animations[t].duration);
                    return e
                }
                runAll(e) {
                    this.animations.forEach(t => t[e]())
                }
                play() {
                    this.runAll("play")
                }
                pause() {
                    this.runAll("pause")
                }
                stop() {
                    this.runAll("stop")
                }
                cancel() {
                    this.runAll("cancel")
                }
                complete() {
                    this.runAll("complete")
                }
                constructor(e) {
                    this.animations = e.filter(Boolean)
                }
            }
            var c = n(21222),
                f = n(82251),
                d = n(19930),
                p = n(18288),
                h = n(98744),
                y = n(86615),
                m = n(90747),
                g = n(8900),
                v = n(97044),
                b = n(41055),
                w = n(20741),
                P = n(63229);

            function x(e, t, n, r) {
                var o;
                return "number" == typeof t ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : "<" === t ? n : null !== (o = r.get(t)) && void 0 !== o ? o : e
            }
            let E = (e, t, n) => {
                let r = t - e;
                return ((n - e) % r + r) % r + e
            };
            var O = n(68824),
                T = n(79716),
                C = n(17140);

            function k(e, t) {
                return e.at !== t.at ? e.at - t.at : null === e.value ? 1 : null === t.value ? -1 : 0
            }

            function A(e, t) {
                return t.has(e) || t.set(e, {}), t.get(e)
            }

            function R(e, t) {
                return t[e] || (t[e] = []), t[e]
            }
            let S = e => "number" == typeof e,
                _ = e => e.every(S);

            function L(e, t, n, r) {
                let l = (0, o.I)(e, r),
                    s = l.length;
                (0, a.k)(!!s, "No valid element provided.");
                let h = [];
                for (let e = 0; e < s; e++) {
                    let r = l[e];
                    i.R.has(r) || function(e) {
                        let t = {
                                presenceContext: null,
                                props: {},
                                visualState: {
                                    renderState: {
                                        transform: {},
                                        transformOrigin: {},
                                        style: {},
                                        vars: {},
                                        attrs: {}
                                    },
                                    latestValues: {}
                                }
                            },
                            n = (0, f.v)(e) ? new d.e(t, {
                                enableHardwareAcceleration: !1
                            }) : new p.W(t, {
                                enableHardwareAcceleration: !0
                            });
                        n.mount(e), i.R.set(e, n)
                    }(r);
                    let o = i.R.get(r),
                        a = { ...n
                        };
                    "function" == typeof a.delay && (a.delay = a.delay(e, s)), h.push(...(0, c.w)(o, { ...t,
                        transition: a
                    }, {}))
                }
                return new u(h)
            }
            let M = e => Array.isArray(e) && Array.isArray(e[0]),
                D = function(e, t, n) {
                    let i;
                    return i = M(e) ? function(e, t, n) {
                        let r = [];
                        return (function(e) {
                            let {
                                defaultTransition: t = {},
                                ...n
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r = arguments.length > 2 ? arguments[2] : void 0, i = t.duration || .3, a = new Map, l = new Map, s = {}, u = new Map, c = 0, f = 0, d = 0;
                            for (let n = 0; n < e.length; n++) {
                                let a = e[n];
                                if ("string" == typeof a) {
                                    u.set(a, f);
                                    continue
                                }
                                if (!Array.isArray(a)) {
                                    u.set(a.name, x(f, a.at, c, u));
                                    continue
                                }
                                let [p, h, w = {}] = a;
                                void 0 !== w.at && (f = x(f, w.at, c, u));
                                let k = 0,
                                    S = function(e, n, r) {
                                        let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                                            a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                                            l = Array.isArray(e) ? e : [e],
                                            {
                                                delay: s = 0,
                                                times: u = (0, v.Y)(l),
                                                type: c = "keyframes",
                                                ...p
                                            } = n,
                                            {
                                                ease: h = t.ease || "easeOut",
                                                duration: w
                                            } = n,
                                            P = "function" == typeof s ? s(o, a) : s,
                                            x = l.length;
                                        if (x <= 2 && "spring" === c) {
                                            let e = 100;
                                            2 === x && _(l) && (e = Math.abs(l[1] - l[0]));
                                            let t = { ...p
                                            };
                                            void 0 !== w && (t.duration = (0, g.w)(w));
                                            let n = function(e) {
                                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
                                                    n = (0, y.S)({
                                                        keyframes: [0, t],
                                                        ...e
                                                    }),
                                                    r = Math.min((0, m.i)(n), m.E);
                                                return {
                                                    type: "keyframes",
                                                    ease: e => n.next(r * e).value / t,
                                                    duration: (0, g.X)(r)
                                                }
                                            }(t, e);
                                            h = n.ease, w = n.duration
                                        }
                                        null != w || (w = i);
                                        let A = f + P,
                                            R = A + w;
                                        1 === u.length && 0 === u[0] && (u[1] = 1);
                                        let S = u.length - l.length;
                                        S > 0 && (0, b.c)(u, S), 1 === l.length && l.unshift(null),
                                            function(e, t, n, r, o, i) {
                                                ! function(e, t, n) {
                                                    for (let r = 0; r < e.length; r++) {
                                                        let o = e[r];
                                                        o.at > t && o.at < n && ((0, T.cl)(e, o), r--)
                                                    }
                                                }(e, o, i);
                                                for (let l = 0; l < t.length; l++) {
                                                    var a;
                                                    e.push({
                                                        value: t[l],
                                                        at: (0, C.t)(o, i, r[l]),
                                                        easing: (a = l, (0, O.N)(n) ? n[E(0, n.length, a)] : n)
                                                    })
                                                }
                                            }(r, l, h, u, A, R), k = Math.max(P + w, k), d = Math.max(R, d)
                                    };
                                if ((0, P.i)(p)) S(h, w, R("default", A(p, l)));
                                else {
                                    let e = (0, o.I)(p, r, s),
                                        t = e.length;
                                    for (let n = 0; n < t; n++) {
                                        let r = A(e[n], l);
                                        for (let e in h) S(h[e], w[e] ? { ...w,
                                            ...w[e]
                                        } : { ...w
                                        }, R(e, r), n, t)
                                    }
                                }
                                c = f, f += k
                            }
                            return l.forEach((e, r) => {
                                for (let o in e) {
                                    let i = e[o];
                                    i.sort(k);
                                    let l = [],
                                        s = [],
                                        u = [];
                                    for (let e = 0; e < i.length; e++) {
                                        let {
                                            at: t,
                                            value: n,
                                            easing: r
                                        } = i[e];
                                        l.push(n), s.push((0, w.Y)(0, d, t)), u.push(r || "easeOut")
                                    }
                                    0 !== s[0] && (s.unshift(0), l.unshift(l[0]), u.unshift("easeInOut")), 1 !== s[s.length - 1] && (s.push(1), l.push(null)), a.has(r) || a.set(r, {
                                        keyframes: {},
                                        transition: {}
                                    });
                                    let c = a.get(r);
                                    c.keyframes[o] = l, c.transition[o] = { ...t,
                                        duration: d,
                                        ease: u,
                                        times: s,
                                        ...n
                                    }
                                }
                            }), a
                        })(e, t, n).forEach((e, t) => {
                            let n, {
                                keyframes: o,
                                transition: i
                            } = e;
                            n = (0, P.i)(t) ? (0, h.D)(t, o.default, i.default) : L(t, o, i), r.push(n)
                        }), new u(r)
                    }(e, t, r) : "object" != typeof t || Array.isArray(t) ? (0, h.D)(e, t, n) : L(e, t, n, r), r && r.animations.push(i), i
                }
        },
        27085: function(e, t, n) {
            "use strict";
            n.d(t, {
                E: function() {
                    return u
                }
            });
            var r = n(56718),
                o = n(12489),
                i = n(35465);

            function a() {
                let e = !1,
                    t = new Set,
                    n = {
                        subscribe: e => (t.add(e), () => void t.delete(e)),
                        start(n, o) {
                            (0, r.k)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            let a = [];
                            return t.forEach(e => {
                                a.push((0, i.d)(e, n, {
                                    transitionOverride: o
                                }))
                            }), Promise.all(a)
                        },
                        set: n => ((0, r.k)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), t.forEach(e => {
                            (0, o.gg)(e, n)
                        })),
                        stop() {
                            t.forEach(e => {
                                ! function(e) {
                                    e.values.forEach(e => e.stop())
                                }(e)
                            })
                        },
                        mount: () => (e = !0, () => {
                            e = !1, n.stop()
                        })
                    };
                return n
            }
            var l = n(60058),
                s = n(94822);

            function u() {
                let e = (0, l.h)(a);
                return (0, s.L)(e.mount, []), e
            }
        }
    }
]);