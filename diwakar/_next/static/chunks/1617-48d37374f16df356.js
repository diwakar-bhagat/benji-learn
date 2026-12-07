(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1617], {
        91617: function(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                Stageshow: function() {
                    return S
                },
                StageshowCritique: function() {
                    return z
                },
                StageshowPair: function() {
                    return I
                },
                StageshowSteps: function() {
                    return M
                },
                StageshowSwitch: function() {
                    return N
                }
            });
            var n = i(27618);
            let l = {
                "home-hero": [.8124, .4453],
                "site/home-parts": [1.6467, .7185],
                "blog/first-steps": [1.8333, 1.1916],
                "site/home-anatomy": [1.5988, .9421],
                "site/motion-parts-camera": [1.6369, 1.1916],
                "blog/looks-wipe": [1.8333, 1.2809],
                "site/blog/window-kinds": [1.4323, .5361],
                "site/blog/window-glass": [1.5988, 1.0395],
                "site/blog/window-quiet": [1.7188, 1.1176],
                "site/blog/window-tahoe": [1.6176, 1.0857],
                "blog/cursor-pick": [2.75, 1.7906],
                "blog/cursor-scene": [2.2541, 1.379],
                "site/home-workflow": [1.5988, 1.0395],
                "site/home-checks": [1.9231, .8241],
                subscriptions: [1.25, .8143],
                signup: [1.2168, .8529],
                "deal-story": [1.3095, .9421],
                calendar: [1.5278, .9421],
                story: [1.2168, .6393],
                snooze: [1.7188, 1.0857],
                "chat-diff": [1.7188, 1.1916],
                "phone-touch": [1.25, .8143],
                telegram: [1.2791, .8321],
                payments: [1.375, .8953],
                "dynamic-island": [1.375, 1.0523],
                bento: [.5248, .1981],
                linear: [1.6176, 1.0523],
                "google-docs": [1.1603, .6628],
                slack: [1.1506, .7339],
                figma: [1.5278, .8529],
                raycast: [1.5278, .9421],
                "site/home-iterate": [2.0522, .958],
                "chart-scrub": [1.375, .8953],
                "table-edit": [1.375, .8953],
                presence: [1.3095, .8529],
                "freeform-drag": [1.6176, 1.0523],
                swipe: [1.1458, .7451],
                "panel-annotation": [1.25, .5969],
                "ruled-bento": [.4348, .2198],
                "staggered-bento": [.485, .1629],
                spotify: [1.375, .7685],
                notion: [1.4474, .8104],
                "google-calendar": [1.1957, 1.0523],
                "finder-glass": [1.25, 1.1753],
                excel: [1.1458, 1.0491],
                "blog/annotation-collect": [1.1853, .5377],
                "blog/annotation-chart": [1.4474, .8143],
                "blog/annotation-webhook": [1.5625, .5856],
                "blog/annotation-measure": [1.4785, .8465]
            };
            var s = i(81770);
            i(2853);
            var a = i(89629),
                o = i(73255),
                r = i(98423),
                d = i.n(r);
            let c = {
                    "ai-chat": () => Promise.all([i.e(6001), i.e(4973), i.e(1506)]).then(i.bind(i, 79900)),
                    "ai-rewrite": () => Promise.all([i.e(6001), i.e(4973), i.e(2287)]).then(i.bind(i, 10819)),
                    "base-calendar": () => i.e(8871).then(i.bind(i, 68871)),
                    "base-chat-card": () => i.e(182).then(i.bind(i, 90182)),
                    "base-command-palette": () => i.e(8337).then(i.bind(i, 68337)),
                    "base-deploy": () => i.e(6017).then(i.bind(i, 76017)),
                    "base-imessage": () => i.e(4900).then(i.bind(i, 14900)),
                    "base-payments-static": () => i.e(5897).then(i.bind(i, 25897)),
                    bento: () => Promise.all([i.e(6001), i.e(4973), i.e(2634), i.e(9746)]).then(i.bind(i, 40421)),
                    "bento-grid": () => Promise.all([i.e(6001), i.e(4973), i.e(8806)]).then(i.bind(i, 55123)),
                    "home-hero": () => Promise.all([i.e(6001), i.e(4973), i.e(1228)]).then(i.bind(i, 25472)),
                    "dynamic-island": () => Promise.all([i.e(6001), i.e(4973), i.e(1872)]).then(i.bind(i, 41465)),
                    "finder-glass": () => Promise.all([i.e(6001), i.e(4973), i.e(3655)]).then(i.bind(i, 76979)),
                    annotations: () => Promise.all([i.e(6001), i.e(4973), i.e(1726)]).then(i.bind(i, 1370)),
                    "panel-annotation": () => Promise.all([i.e(6001), i.e(4973), i.e(5826)]).then(i.bind(i, 32741)),
                    "chart-scrub": () => Promise.all([i.e(6001), i.e(4973), i.e(355)]).then(i.bind(i, 19699)),
                    "table-edit": () => Promise.all([i.e(6001), i.e(4973), i.e(8429)]).then(i.bind(i, 29229)),
                    presence: () => Promise.all([i.e(6001), i.e(4973), i.e(8588)]).then(i.bind(i, 72397)),
                    "freeform-drag": () => Promise.all([i.e(6001), i.e(4973), i.e(7622)]).then(i.bind(i, 89711)),
                    swipe: () => Promise.all([i.e(6001), i.e(4973), i.e(7556)]).then(i.bind(i, 83458)),
                    "ruled-bento": () => Promise.all([i.e(6001), i.e(4973), i.e(9037)]).then(i.bind(i, 24724)),
                    "staggered-bento": () => Promise.all([i.e(6001), i.e(4973), i.e(1642)]).then(i.bind(i, 99123)),
                    calendar: () => Promise.all([i.e(6001), i.e(4973), i.e(736)]).then(i.bind(i, 6072)),
                    "chat-diff": () => Promise.all([i.e(6001), i.e(4973), i.e(5132)]).then(i.bind(i, 82891)),
                    checklist: () => Promise.all([i.e(6001), i.e(4973), i.e(3133)]).then(i.bind(i, 60843)),
                    chrome: () => Promise.all([i.e(6001), i.e(4973), i.e(1196)]).then(i.bind(i, 71259)),
                    "command-palette": () => Promise.all([i.e(6001), i.e(4973), i.e(4315)]).then(i.bind(i, 85010)),
                    cursors: () => Promise.all([i.e(6001), i.e(4973), i.e(8747)]).then(i.bind(i, 80108)),
                    "dark-bento": () => Promise.all([i.e(6001), i.e(4973), i.e(4944)]).then(i.bind(i, 84534)),
                    "dark-bento-grid": () => Promise.all([i.e(6001), i.e(4973), i.e(3150)]).then(i.bind(i, 97529)),
                    "deal-story": () => Promise.all([i.e(6001), i.e(4973), i.e(2634), i.e(4985)]).then(i.bind(i, 13635)),
                    deploy: () => Promise.all([i.e(6001), i.e(4973), i.e(1141)]).then(i.bind(i, 35932)),
                    "eval-ai-chat": () => Promise.all([i.e(6001), i.e(4973), i.e(3187)]).then(i.bind(i, 77468)),
                    "eval-excel": () => Promise.all([i.e(6001), i.e(4973), i.e(8892)]).then(i.bind(i, 57311)),
                    "eval-figma": () => Promise.all([i.e(6001), i.e(4973), i.e(7020)]).then(i.bind(i, 89155)),
                    "eval-finder": () => Promise.all([i.e(6001), i.e(4973), i.e(5200)]).then(i.bind(i, 70063)),
                    "eval-gmail": () => Promise.all([i.e(6001), i.e(4973), i.e(1099)]).then(i.bind(i, 50440)),
                    "eval-google-calendar": () => Promise.all([i.e(6001), i.e(4973), i.e(2077)]).then(i.bind(i, 60834)),
                    "eval-google-docs": () => Promise.all([i.e(6001), i.e(4973), i.e(7424)]).then(i.bind(i, 83924)),
                    "eval-imessage": () => Promise.all([i.e(6001), i.e(4973), i.e(2773)]).then(i.bind(i, 92252)),
                    "eval-linear": () => Promise.all([i.e(6001), i.e(4973), i.e(6364)]).then(i.bind(i, 27065)),
                    "eval-notion": () => Promise.all([i.e(6001), i.e(4973), i.e(827)]).then(i.bind(i, 46282)),
                    "eval-powerpoint": () => Promise.all([i.e(6001), i.e(4973), i.e(1650)]).then(i.bind(i, 49102)),
                    "eval-raycast": () => Promise.all([i.e(6001), i.e(4973), i.e(4463)]).then(i.bind(i, 98916)),
                    "eval-slack": () => Promise.all([i.e(6001), i.e(4973), i.e(2355)]).then(i.bind(i, 60631)),
                    "eval-spotify": () => Promise.all([i.e(6001), i.e(4973), i.e(237)]).then(i.bind(i, 13383)),
                    "eval-wikipedia": () => Promise.all([i.e(6001), i.e(4973), i.e(1822)]).then(i.bind(i, 28536)),
                    excel: () => Promise.all([i.e(6001), i.e(4973), i.e(5814)]).then(i.bind(i, 89754)),
                    figma: () => Promise.all([i.e(6001), i.e(4973), i.e(1539)]).then(i.bind(i, 80511)),
                    finder: () => Promise.all([i.e(6001), i.e(4973), i.e(2185)]).then(i.bind(i, 99690)),
                    glass: () => Promise.all([i.e(6001), i.e(4973), i.e(9087)]).then(i.bind(i, 80281)),
                    gmail: () => Promise.all([i.e(6001), i.e(4973), i.e(4022)]).then(i.bind(i, 75300)),
                    "google-calendar": () => Promise.all([i.e(6001), i.e(4973), i.e(3163)]).then(i.bind(i, 36049)),
                    "google-docs": () => Promise.all([i.e(6001), i.e(4973), i.e(4429)]).then(i.bind(i, 88580)),
                    "hero-demo": () => Promise.all([i.e(6001), i.e(4973), i.e(986)]).then(i.bind(i, 63192)),
                    imessage: () => Promise.all([i.e(6001), i.e(4973), i.e(3382)]).then(i.bind(i, 53174)),
                    linear: () => Promise.all([i.e(6001), i.e(4973), i.e(2115)]).then(i.bind(i, 47234)),
                    messages: () => Promise.all([i.e(6001), i.e(4973), i.e(5283)]).then(i.bind(i, 8916)),
                    notion: () => Promise.all([i.e(6001), i.e(4973), i.e(5672)]).then(i.bind(i, 62423)),
                    "offline-notes": () => Promise.all([i.e(6001), i.e(4973), i.e(5484)]).then(i.bind(i, 99972)),
                    parts: () => Promise.all([i.e(6001), i.e(4973), i.e(5073)]).then(i.bind(i, 95056)),
                    payments: () => Promise.all([i.e(6001), i.e(4973), i.e(4745)]).then(i.bind(i, 31318)),
                    "phone-touch": () => Promise.all([i.e(6001), i.e(4973), i.e(5591)]).then(i.bind(i, 60719)),
                    phones: () => Promise.all([i.e(6001), i.e(4973), i.e(3294)]).then(i.bind(i, 85941)),
                    powerpoint: () => Promise.all([i.e(6001), i.e(4973), i.e(6086)]).then(i.bind(i, 28275)),
                    "r1-calendar": () => Promise.all([i.e(6001), i.e(4973), i.e(3759)]).then(i.bind(i, 46203)),
                    "r1-chat-card": () => Promise.all([i.e(6001), i.e(4973), i.e(4772)]).then(i.bind(i, 54109)),
                    "r1-command-palette": () => Promise.all([i.e(6001), i.e(4973), i.e(3170)]).then(i.bind(i, 87119)),
                    "r1-deploy": () => Promise.all([i.e(6001), i.e(4973), i.e(2200)]).then(i.bind(i, 13804)),
                    "r1-payments-static": () => Promise.all([i.e(6001), i.e(4973), i.e(1715)]).then(i.bind(i, 11738)),
                    "r6-calendar": () => Promise.all([i.e(6001), i.e(4973), i.e(544)]).then(i.bind(i, 42075)),
                    "r6-chat-card": () => Promise.all([i.e(6001), i.e(4973), i.e(7275)]).then(i.bind(i, 9547)),
                    "r6-command-palette": () => Promise.all([i.e(6001), i.e(4973), i.e(5825)]).then(i.bind(i, 35049)),
                    "r6-deploy": () => Promise.all([i.e(6001), i.e(4973), i.e(4298)]).then(i.bind(i, 10890)),
                    "r6-payments-static": () => Promise.all([i.e(6001), i.e(4973), i.e(4492)]).then(i.bind(i, 55375)),
                    raycast: () => Promise.all([i.e(6001), i.e(4973), i.e(3016)]).then(i.bind(i, 71037)),
                    signup: () => Promise.all([i.e(6001), i.e(4973), i.e(4390)]).then(i.bind(i, 93058)),
                    slack: () => Promise.all([i.e(6001), i.e(4973), i.e(5741)]).then(i.bind(i, 10867)),
                    snooze: () => Promise.all([i.e(6001), i.e(4973), i.e(3061)]).then(i.bind(i, 60122)),
                    spotify: () => Promise.all([i.e(6001), i.e(4973), i.e(722)]).then(i.bind(i, 53006)),
                    "static-card": () => Promise.all([i.e(6001), i.e(4973), i.e(3861)]).then(i.bind(i, 15346)),
                    story: () => Promise.all([i.e(6001), i.e(4973), i.e(67)]).then(i.bind(i, 28073)),
                    "slow-pace": () => Promise.all([i.e(6001), i.e(4973), i.e(1547)]).then(i.bind(i, 81095)),
                    subscriptions: () => Promise.all([i.e(6001), i.e(4973), i.e(5313)]).then(i.bind(i, 22650)),
                    "table-filter": () => Promise.all([i.e(6001), i.e(4973), i.e(278)]).then(i.bind(i, 4040)),
                    telegram: () => Promise.all([i.e(6001), i.e(4973), i.e(8441)]).then(i.bind(i, 27863)),
                    upload: () => Promise.all([i.e(6001), i.e(4973), i.e(4006)]).then(i.bind(i, 74710)),
                    webhook: () => Promise.all([i.e(6001), i.e(4973), i.e(3078)]).then(i.bind(i, 3392)),
                    wikipedia: () => Promise.all([i.e(6001), i.e(4973), i.e(9438)]).then(i.bind(i, 15459)),
                    "site/badge": () => Promise.all([i.e(6001), i.e(4973), i.e(7431)]).then(i.bind(i, 70370)),
                    "site/code-diff": () => Promise.all([i.e(6001), i.e(4973), i.e(7067)]).then(i.bind(i, 28485)),
                    "site/code-overflow": () => Promise.all([i.e(6001), i.e(4973), i.e(1153)]).then(i.bind(i, 99300)),
                    "site/code-stream": () => Promise.all([i.e(6001), i.e(4973), i.e(5453)]).then(i.bind(i, 42179)),
                    "site/craft-colour": () => Promise.all([i.e(6001), i.e(4973), i.e(6315)]).then(i.bind(i, 81857)),
                    "site/craft-emphasis": () => Promise.all([i.e(6001), i.e(4973), i.e(2781)]).then(i.bind(i, 24374)),
                    "site/craft-squashed": () => Promise.all([i.e(6001), i.e(4973), i.e(7192)]).then(i.bind(i, 54445)),
                    "site/craft-widths": () => Promise.all([i.e(6001), i.e(4973), i.e(8922)]).then(i.bind(i, 3048)),
                    "site/cursor-kinds": () => Promise.all([i.e(6001), i.e(4973), i.e(2498)]).then(i.bind(i, 69150)),
                    "site/cursor-styles": () => Promise.all([i.e(6001), i.e(4973), i.e(4172)]).then(i.bind(i, 34548)),
                    "site/cursor-touch": () => Promise.all([i.e(6001), i.e(4973), i.e(6414)]).then(i.bind(i, 93291)),
                    "site/field": () => Promise.all([i.e(6001), i.e(4973), i.e(2656)]).then(i.bind(i, 15819)),
                    "site/first-demo-1": () => Promise.all([i.e(6001), i.e(4973), i.e(7759)]).then(i.bind(i, 53830)),
                    "site/first-demo-2": () => Promise.all([i.e(6001), i.e(4973), i.e(4247)]).then(i.bind(i, 12474)),
                    "site/first-demo-3": () => Promise.all([i.e(6001), i.e(4973), i.e(5211)]).then(i.bind(i, 17276)),
                    "site/first-demo-4": () => Promise.all([i.e(6001), i.e(4973), i.e(890)]).then(i.bind(i, 46503)),
                    "site/first-demo-5": () => Promise.all([i.e(6001), i.e(4973), i.e(3769)]).then(i.bind(i, 84652)),
                    "site/framing-corner": () => Promise.all([i.e(6001), i.e(4973), i.e(8685)]).then(i.bind(i, 92891)),
                    "site/framing-device": () => Promise.all([i.e(6001), i.e(4973), i.e(2958)]).then(i.bind(i, 97601)),
                    "site/framing-gutter": () => Promise.all([i.e(6001), i.e(4973), i.e(960)]).then(i.bind(i, 27987)),
                    "site/framing-gutters": () => Promise.all([i.e(6001), i.e(4973), i.e(4777)]).then(i.bind(i, 22521)),
                    "site/framing-pinned": () => Promise.all([i.e(6001), i.e(4973), i.e(1685)]).then(i.bind(i, 31447)),
                    "site/framing-satellite": () => Promise.all([i.e(6001), i.e(4973), i.e(162)]).then(i.bind(i, 65911)),
                    "site/home-parts": () => Promise.all([i.e(6001), i.e(4973), i.e(8126), i.e(2702)]).then(i.bind(i, 82702)),
                    "site/home-anatomy": () => Promise.all([i.e(6001), i.e(4973), i.e(8126), i.e(6450)]).then(i.bind(i, 76450)),
                    "site/home-workflow": () => Promise.all([i.e(6001), i.e(4973), i.e(8126), i.e(2153)]).then(i.bind(i, 2153)),
                    "site/home-checks": () => Promise.all([i.e(6001), i.e(4973), i.e(8126), i.e(684)]).then(i.bind(i, 684)),
                    "site/home-iterate": () => Promise.all([i.e(6001), i.e(4973), i.e(8126), i.e(1227)]).then(i.bind(i, 1227)),
                    "site/introduction-boxed": () => Promise.all([i.e(6001), i.e(4973), i.e(2638)]).then(i.bind(i, 18223)),
                    "site/introduction-framed": () => Promise.all([i.e(6001), i.e(4973), i.e(6025)]).then(i.bind(i, 62338)),
                    "site/introduction-too-much": () => Promise.all([i.e(6001), i.e(4973), i.e(493)]).then(i.bind(i, 27096)),
                    "site/introduction-wireframe": () => Promise.all([i.e(6001), i.e(4973), i.e(8567)]).then(i.bind(i, 11018)),
                    "site/looks-accent": () => Promise.all([i.e(6001), i.e(4973), i.e(7980)]).then(i.bind(i, 80002)),
                    "site/looks-depth": () => Promise.all([i.e(6001), i.e(4973), i.e(7114)]).then(i.bind(i, 79834)),
                    "site/looks-fidelity": () => Promise.all([i.e(6001), i.e(4973), i.e(2851)]).then(i.bind(i, 24589)),
                    "site/looks-palette": () => Promise.all([i.e(6001), i.e(4973), i.e(9350)]).then(i.bind(i, 57416)),
                    "site/looks-themes": () => Promise.all([i.e(6001), i.e(4973), i.e(1423)]).then(i.bind(i, 95376)),
                    "site/looks-tokens": () => Promise.all([i.e(6001), i.e(4973), i.e(7474)]).then(i.bind(i, 25034)),
                    "site/marks-avatar": () => Promise.all([i.e(6001), i.e(4973), i.e(7611)]).then(i.bind(i, 96691)),
                    "site/marks-brand": () => Promise.all([i.e(6001), i.e(4973), i.e(281)]).then(i.bind(i, 26636)),
                    "site/marks-check": () => Promise.all([i.e(6001), i.e(4973), i.e(8433)]).then(i.bind(i, 30524)),
                    "site/marks-chip": () => Promise.all([i.e(6001), i.e(4973), i.e(8108)]).then(i.bind(i, 99719)),
                    "site/marks-facepile": () => Promise.all([i.e(6001), i.e(4973), i.e(9564)]).then(i.bind(i, 11224)),
                    "site/marks-icons": () => Promise.all([i.e(6001), i.e(4973), i.e(4381)]).then(i.bind(i, 56467)),
                    "site/marks-spinner": () => Promise.all([i.e(6001), i.e(4973), i.e(8216)]).then(i.bind(i, 21621)),
                    "site/motion-arrive": () => Promise.all([i.e(6001), i.e(4973), i.e(61)]).then(i.bind(i, 7942)),
                    "site/motion-curves": () => Promise.all([i.e(6001), i.e(4973), i.e(2332)]).then(i.bind(i, 34324)),
                    "site/motion-parts-camera": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(2215)]).then(i.bind(i, 72215)),
                    "site/motion-parts-collapse": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(8673)]).then(i.bind(i, 48673)),
                    "site/motion-parts-expand": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(5249)]).then(i.bind(i, 15249)),
                    "site/motion-parts-fly": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(4293)]).then(i.bind(i, 94293)),
                    "site/motion-parts-follow": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(7537)]).then(i.bind(i, 27537)),
                    "site/motion-parts-scroll": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(6357)]).then(i.bind(i, 96357)),
                    "site/motion-parts-slot": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(9952)]).then(i.bind(i, 9952)),
                    "site/motion-parts-swap": () => Promise.all([i.e(6001), i.e(4973), i.e(8827), i.e(5891)]).then(i.bind(i, 95891)),
                    "site/motion-pop": () => Promise.all([i.e(6001), i.e(4973), i.e(527)]).then(i.bind(i, 97144)),
                    "site/motion-roll": () => Promise.all([i.e(6001), i.e(4973), i.e(423)]).then(i.bind(i, 45123)),
                    "site/motion-stagger": () => Promise.all([i.e(6001), i.e(4973), i.e(6286)]).then(i.bind(i, 44928)),
                    "site/overlays-menu": () => Promise.all([i.e(6001), i.e(4973), i.e(354)]).then(i.bind(i, 8179)),
                    "site/overlays-popover": () => Promise.all([i.e(6001), i.e(4973), i.e(8784)]).then(i.bind(i, 78162)),
                    "site/overlays-states": () => Promise.all([i.e(6001), i.e(4973), i.e(2471)]).then(i.bind(i, 60386)),
                    "site/overlays-stream": () => Promise.all([i.e(6001), i.e(4973), i.e(1213)]).then(i.bind(i, 84970)),
                    "site/overlays-toast": () => Promise.all([i.e(6001), i.e(4973), i.e(7364)]).then(i.bind(i, 57941)),
                    "site/phone-frames": () => Promise.all([i.e(6001), i.e(4973), i.e(5551)]).then(i.bind(i, 16230)),
                    "site/phone-lock": () => Promise.all([i.e(6001), i.e(4973), i.e(8316)]).then(i.bind(i, 8274)),
                    "site/phone-satellite": () => Promise.all([i.e(6001), i.e(4973), i.e(6637)]).then(i.bind(i, 49810)),
                    "site/placeholders-fidelity": () => Promise.all([i.e(6001), i.e(4973), i.e(4484)]).then(i.bind(i, 75528)),
                    "site/placeholders-restrained": () => Promise.all([i.e(6001), i.e(4973), i.e(6460)]).then(i.bind(i, 20322)),
                    "site/placeholders-tones": () => Promise.all([i.e(6001), i.e(4973), i.e(3820)]).then(i.bind(i, 46808)),
                    "site/placeholders-too-much": () => Promise.all([i.e(6001), i.e(4973), i.e(8168)]).then(i.bind(i, 45257)),
                    "site/scripts-drag": () => Promise.all([i.e(6001), i.e(4973), i.e(8283)]).then(i.bind(i, 21921)),
                    "site/scripts-palette": () => Promise.all([i.e(6001), i.e(4973), i.e(6367)]).then(i.bind(i, 62241)),
                    "site/scripts-scroll": () => Promise.all([i.e(6001), i.e(4973), i.e(9388)]).then(i.bind(i, 2050)),
                    "site/scripts-stagger": () => Promise.all([i.e(6001), i.e(4973), i.e(1980)]).then(i.bind(i, 87621)),
                    "site/segmented": () => Promise.all([i.e(6001), i.e(4973), i.e(4628)]).then(i.bind(i, 13516)),
                    "site/stage-basic": () => Promise.all([i.e(6001), i.e(4973), i.e(6792)]).then(i.bind(i, 24536)),
                    "site/stage-compact": () => Promise.all([i.e(6001), i.e(4973), i.e(7985)]).then(i.bind(i, 19639)),
                    "site/stage-play": () => Promise.all([i.e(6001), i.e(4973), i.e(1279)]).then(i.bind(i, 56704)),
                    "site/stage-rect": () => Promise.all([i.e(6001), i.e(4973), i.e(9533)]).then(i.bind(i, 63028)),
                    "site/story-parts-chart": () => Promise.all([i.e(6001), i.e(4973), i.e(2166)]).then(i.bind(i, 17267)),
                    "site/story-parts-connector": () => Promise.all([i.e(6001), i.e(4973), i.e(983)]).then(i.bind(i, 13247)),
                    "site/story-parts-connector-api": () => Promise.all([i.e(6001), i.e(4973), i.e(2194)]).then(i.bind(i, 67422)),
                    "site/story-parts-count": () => Promise.all([i.e(6001), i.e(4973), i.e(1569)]).then(i.bind(i, 69229)),
                    "site/story-parts-meter": () => Promise.all([i.e(6001), i.e(4973), i.e(4410)]).then(i.bind(i, 42083)),
                    "site/story-parts-roll": () => Promise.all([i.e(6001), i.e(4973), i.e(6640)]).then(i.bind(i, 45591)),
                    "site/tabs": () => Promise.all([i.e(6001), i.e(4973), i.e(3079)]).then(i.bind(i, 141)),
                    "site/toggle": () => Promise.all([i.e(6001), i.e(4973), i.e(1335)]).then(i.bind(i, 36211)),
                    "site/window-browser": () => Promise.all([i.e(6001), i.e(4973), i.e(1254)]).then(i.bind(i, 24809)),
                    "site/window-kinds": () => Promise.all([i.e(6001), i.e(4973), i.e(3984)]).then(i.bind(i, 30081)),
                    "site/window-receded": () => Promise.all([i.e(6001), i.e(4973), i.e(3035)]).then(i.bind(i, 44446)),
                    "site/window-sidebar": () => Promise.all([i.e(6001), i.e(4973), i.e(8932)]).then(i.bind(i, 70136)),
                    "site/blog/window-kinds": () => Promise.all([i.e(6001), i.e(4973), i.e(2344), i.e(1255)]).then(i.bind(i, 31255)),
                    "site/blog/window-glass": () => Promise.all([i.e(6001), i.e(4973), i.e(2344), i.e(5655)]).then(i.bind(i, 65655)),
                    "site/blog/window-quiet": () => Promise.all([i.e(6001), i.e(4973), i.e(2344), i.e(8648)]).then(i.bind(i, 28648)),
                    "site/blog/window-tahoe": () => Promise.all([i.e(6001), i.e(4973), i.e(2344), i.e(8502)]).then(i.bind(i, 88808)),
                    "site/blog/window-browser": () => Promise.all([i.e(6001), i.e(4973), i.e(2344), i.e(9637)]).then(i.bind(i, 89637)),
                    "site/blog/cursor-kinds": () => Promise.all([i.e(6001), i.e(4973), i.e(3556)]).then(i.bind(i, 19514)),
                    "site/blog/field": () => Promise.all([i.e(6001), i.e(4973), i.e(604)]).then(i.bind(i, 45504)),
                    "site/blog/segmented": () => Promise.all([i.e(6001), i.e(4973), i.e(2487)]).then(i.bind(i, 40169)),
                    "site/blog/toggle": () => Promise.all([i.e(6001), i.e(4973), i.e(9789)]).then(i.bind(i, 87486)),
                    "site/blog/overlays-states": () => Promise.all([i.e(6001), i.e(4973), i.e(6254)]).then(i.bind(i, 99670)),
                    "blog/cursor-styles": () => Promise.all([i.e(6001), i.e(4973), i.e(7178)]).then(i.bind(i, 32789)),
                    "blog/looks-themes": () => Promise.all([i.e(6001), i.e(4973), i.e(4979)]).then(i.bind(i, 92020)),
                    "blog/cursor-one": () => Promise.all([i.e(6001), i.e(4973), i.e(5733)]).then(i.bind(i, 17047)),
                    "blog/cursor-scene": () => Promise.all([i.e(6001), i.e(4973), i.e(7316)]).then(i.bind(i, 43702)),
                    "blog/cursor-pick": () => Promise.all([i.e(6001), i.e(4973), i.e(590)]).then(i.bind(i, 26212)),
                    "blog/annotation-collect": () => Promise.all([i.e(6001), i.e(4973), i.e(1726), i.e(349)]).then(i.bind(i, 20349)),
                    "blog/annotation-chart": () => Promise.all([i.e(6001), i.e(4973), i.e(1726), i.e(8552)]).then(i.bind(i, 38552)),
                    "blog/annotation-webhook": () => Promise.all([i.e(6001), i.e(4973), i.e(307)]).then(i.bind(i, 61083)),
                    "blog/annotation-measure": () => Promise.all([i.e(6001), i.e(4973), i.e(1799)]).then(i.bind(i, 53880)),
                    "blog/contrast-story-crop": () => Promise.all([i.e(6001), i.e(4973), i.e(6478)]).then(i.bind(i, 48603)).then(e => ({
                        default: e.contrast("story-crop")
                    })),
                    "blog/contrast-result-weight": () => Promise.all([i.e(6001), i.e(4973), i.e(6478)]).then(i.bind(i, 48603)).then(e => ({
                        default: e.contrast("result-weight")
                    })),
                    "blog/contrast-style-purple": () => Promise.all([i.e(6001), i.e(4973), i.e(6478)]).then(i.bind(i, 48603)).then(e => ({
                        default: e.contrast("style-purple")
                    })),
                    "blog/first-steps": () => Promise.all([i.e(6001), i.e(4973), i.e(2342)]).then(i.bind(i, 58512)),
                    "blog/looks-wipe": () => Promise.all([i.e(6001), i.e(4973), i.e(233)]).then(i.bind(i, 21726))
                },
                h = {};

            function m(e) {
                var t, i;
                let {
                    demo: l,
                    children: a
                } = e, o = (0, s.useRef)(null), [r, c] = (0, s.useState)(null), [m, u] = (0, s.useState)(!1), [b, f] = (0, s.useState)(null);
                (0, s.useLayoutEffect)(() => {
                    let e = o.current;
                    if (!e) return;
                    let t = () => {
                            e.clientWidth && f(e.clientWidth < 500)
                        },
                        i = new ResizeObserver(t);
                    return i.observe(e), t(), () => i.disconnect()
                }, []), (0, s.useEffect)(() => {
                    let e = o.current;
                    if (!e || null === b) return;
                    let t = 0,
                        i = new Set,
                        n = () => {
                            t || (t = requestAnimationFrame(s))
                        },
                        l = new ResizeObserver(n),
                        s = () => {
                            t = 0;
                            let n = Array.from(e.querySelectorAll(".ss-stage"));
                            for (let e of Array.from(i)) n.includes(e) || (l.unobserve(e), i.delete(e));
                            for (let e of n) i.has(e) || (i.add(e), l.observe(e));
                            let s = n.length > 1;
                            if (u(s), s || b || !n.length) return c(null);
                            let a = n[0].offsetWidth;
                            a && c(e => e === a ? e : a)
                        },
                        a = new MutationObserver(n);
                    return a.observe(e, {
                        childList: !0,
                        subtree: !0
                    }), s(), () => {
                        a.disconnect(), l.disconnect(), cancelAnimationFrame(t)
                    }
                }, [b, l]);
                let p = null !== (t = h[l]) && void 0 !== t ? t : {},
                    g = !1 !== b || m ? null : r;
                return (0, n.jsx)("div", {
                    ref: o,
                    className: d().oneToOne,
                    style: p.h ? {
                        height: p.h
                    } : void 0,
                    children: (0, n.jsx)("div", {
                        "data-ss-wide": !1 !== b || m ? void 0 : "",
                        style: g ? {
                            width: g,
                            flex: "none",
                            marginLeft: -(null !== (i = p.x) && void 0 !== i ? i : 0)
                        } : {
                            width: "100%"
                        },
                        children: null !== b && a
                    })
                })
            }
            let u = new Set;

            function b(e) {
                let {
                    children: t,
                    runOff: i
                } = e, l = (0, s.useRef)(null), [a, o] = (0, s.useState)(null);
                return (0, s.useEffect)(() => {
                    let e = l.current;
                    if (!e) return;
                    let t = 0,
                        n = null,
                        s = 0,
                        a = -1,
                        r = -1,
                        d = e => o(t => t && e ? .25 > Math.abs(t.width - e.width) && .25 > Math.abs(t.offset - e.offset) ? t : e : t === e ? t : e),
                        c = () => {
                            t || (t = requestAnimationFrame(h))
                        },
                        h = () => {
                            t = 0;
                            let l = e.clientWidth;
                            if (!n || 1 !== s || l < 500 || "compact" === n.dataset.layout) return d(null);
                            let a = n.offsetWidth,
                                o = n.getBoundingClientRect(),
                                r = o.width / a;
                            if (!a || !r) return d(null);
                            let c = 1 / 0,
                                h = -1 / 0;
                            if (n.querySelectorAll("*").forEach(e => {
                                    if (e.closest(".ss-keys, .ss-cursor, .ss-ripple")) return;
                                    let t = e.getBoundingClientRect();
                                    t.width < 2 || t.height < 2 || t.width / r >= .97 * a || (c = Math.min(c, (t.left - o.left) / r), h = Math.max(h, (t.right - o.left) / r))
                                }), !isFinite(c) || c < -1) return d(null);
                            if (h > a + 1 || i && h - c + 48 > l) {
                                let e = n.querySelector(".ss-window, .ss-phone"),
                                    t = null == e ? void 0 : e.getBoundingClientRect();
                                return d({
                                    width: a,
                                    offset: Math.max(0, Math.min(a - l, (t ? (t.left - o.left) / r : c) - (t ? Math.max(16, (t.top - o.top) / r) : 24)))
                                })
                            }
                            let m = h - c + 48;
                            if (m >= a) return d(null);
                            let u = Math.min(1, l / m),
                                b = a * u;
                            d({
                                width: b,
                                offset: Math.max(0, Math.min(b - l, (c + h) / 2 * u - l / 2))
                            })
                        },
                        m = new ResizeObserver(() => {
                            var t;
                            let i = e.clientWidth,
                                l = null !== (t = null == n ? void 0 : n.offsetWidth) && void 0 !== t ? t : 0;
                            (i !== a || l !== r) && (a = i, r = l, c())
                        }),
                        u = new MutationObserver(c),
                        b = () => {
                            var t;
                            let i = e.querySelectorAll(".ss-stage"),
                                l = null !== (t = i[0]) && void 0 !== t ? t : null;
                            (l !== n || i.length !== s) && (n && m.unobserve(n), u.disconnect(), n = l, s = i.length, r = -1, n && (m.observe(n), u.observe(n, {
                                attributes: !0,
                                attributeFilter: ["data-layout"]
                            })), c())
                        },
                        f = new MutationObserver(b);
                    return f.observe(e, {
                        childList: !0,
                        subtree: !0
                    }), m.observe(e), b(), () => {
                        f.disconnect(), u.disconnect(), m.disconnect(), cancelAnimationFrame(t)
                    }
                }, [i]), (0, n.jsx)("div", {
                    ref: l,
                    className: d().trim,
                    children: (0, n.jsx)("div", {
                        style: a ? {
                            width: a.width,
                            marginLeft: -a.offset
                        } : {
                            width: "100%"
                        },
                        children: t
                    })
                })
            }

            function f(e) {
                let {
                    children: t
                } = e, i = (0, s.useRef)(null), l = (0, s.useRef)(null), [a, o] = (0, s.useState)({
                    scale: 1,
                    height: 0
                });
                return (0, s.useEffect)(() => {
                    let e = i.current,
                        t = l.current;
                    if (!e || !t) return;
                    let n = new ResizeObserver(() => {
                        let i = t.scrollWidth,
                            n = t.scrollHeight;
                        if (!i || !n) return;
                        let l = Math.min(1, e.clientWidth / i);
                        o({
                            scale: l,
                            height: n * l
                        })
                    });
                    return n.observe(e), n.observe(t), () => n.disconnect()
                }, []), (0, n.jsx)("div", {
                    ref: i,
                    className: d().fit,
                    style: {
                        height: a.height || void 0
                    },
                    children: (0, n.jsx)("div", {
                        ref: l,
                        className: d().fitInner,
                        style: {
                            transform: "translateX(-50%) scale(".concat(a.scale, ")")
                        },
                        children: t
                    })
                })
            }
            let p = new Set,
                g = null,
                P = !1,
                v = 0,
                w = 0,
                y = () => w = performance.now(),
                x = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return window.setTimeout(() => {
                        "requestIdleCallback" in window ? window.requestIdleCallback(e, {
                            timeout: 1500
                        }) : e()
                    }, t)
                },
                _ = function() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 16;
                    P || g || !p.size || (P = !0, x(() => {
                        if (P = !1, g || !p.size) return;
                        if (performance.now() - w < 200) return _(120);
                        let e = window.innerHeight / 2,
                            t = null,
                            i = 1 / 0;
                        if (p.forEach(n => {
                                let l = n.el.getBoundingClientRect(),
                                    s = Math.abs((l.top + l.bottom) / 2 - e);
                                s < i && ([t, i] = [n, s])
                            }), !t) return;
                        let n = t;
                        p.delete(n), g = n, v = window.setTimeout(() => j(n), 3e3), n.go()
                    }, e))
                },
                j = e => {
                    p.delete(e), p.size || window.removeEventListener("scroll", y), g === e && (g = null, window.clearTimeout(v), _())
                };

            function k(e) {
                var t, i;
                let {
                    demo: a,
                    grow: o = !1,
                    bare: r = !1,
                    paper: h = !1,
                    props: g
                } = e, P = (0, s.useRef)(null);
                t = !o && !r, (0, s.useEffect)(() => {
                    let e = P.current;
                    if (!t || !e) return;
                    let i = new MutationObserver(() => n()),
                        n = () => {
                            var t, n;
                            let l = e.querySelector(".ss-stage");
                            if (!l) return;
                            i.disconnect();
                            let s = getComputedStyle(l),
                                a = s.backgroundImage,
                                o = null !== (n = null === (t = s.backgroundColor.match(/[\d.]+/g)) || void 0 === t ? void 0 : t.map(Number)) && void 0 !== n ? n : [255, 255, 255, 0],
                                r = (o.length > 3 ? o[3] : 1) > .5 && .2126 * o[0] + .7152 * o[1] + .0722 * o[2] < 110;
                            ("none" !== a || r) && (e.style.background = "none" !== a ? "".concat(a, ", ").concat(s.backgroundColor) : s.backgroundColor, r && (e.dataset.dark = "")), l.style.background = "transparent"
                        };
                    return i.observe(e, {
                        childList: !0,
                        subtree: !0
                    }), n(), () => i.disconnect()
                }, [P, t]), (0, s.useEffect)(() => {
                    let e = P.current;
                    if (!e) return;
                    let t = new IntersectionObserver(t => {
                        var i;
                        let [n] = t;
                        if (!n.isIntersecting) return void(e.dataset.offscreen = "");
                        if (void 0 === e.dataset.offscreen) return;
                        delete e.dataset.offscreen;
                        let l = n.boundingClientRect;
                        l.bottom > 0 && l.top < window.innerHeight && e.hasAttribute("data-arrived") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && (null === (i = e.firstElementChild) || void 0 === i || i.animate([{
                            opacity: 0
                        }, {
                            opacity: 1
                        }], {
                            duration: 300,
                            easing: "ease"
                        }))
                    }, {
                        rootMargin: "100% 0px"
                    });
                    return t.observe(e), () => t.disconnect()
                }, [P]);
                let [v, w] = function(e, t) {
                    let [i, n] = (0, s.useState)(null), l = (0, s.useRef)(null);
                    return (0, s.useEffect)(() => {
                        let i = e.current,
                            s = c[t];
                        if (!i || !s) return;
                        let a = !0,
                            o = {
                                el: i,
                                go: () => s().then(e => a && n(() => e.default), () => j(o))
                            };
                        l.current = o, p.size || window.addEventListener("scroll", y, {
                            passive: !0
                        }), p.add(o), _(500);
                        let r = new IntersectionObserver(e => {
                            e.some(e => e.isIntersecting) && (r.disconnect(), p.delete(o) && o.go())
                        }, {
                            rootMargin: "100% 0px"
                        });
                        return r.observe(i), () => {
                            a = !1, r.disconnect(), j(o)
                        }
                    }, [e, t]), [i, (0, s.useCallback)(() => {
                        l.current && j(l.current)
                    }, [])]
                }(P, a);
                return i = null !== v, (0, s.useEffect)(() => {
                    let e = P.current;
                    if (!e || !i) return;
                    let t = 0,
                        n = !1,
                        l = 0,
                        s = "",
                        a = 0,
                        o = () => document.fonts.ready.then(() => {
                            n || (t = requestAnimationFrame(() => {
                                e.dataset.arrived = "", w()
                            }))
                        }),
                        r = () => {
                            let i = e.querySelector(".ss-stage"),
                                n = null != i ? i : e.querySelector(".".concat(d().fitInner, " > *"));
                            if (n) {
                                let t = performance.now();
                                l || w(), l || (l = t);
                                let i = e.getBoundingClientRect(),
                                    r = n.getBoundingClientRect(),
                                    d = [i.width, r.left - i.left, r.top - i.top, r.width, r.height].map(e => Math.round(4 * e)).join();
                                if (a = d === s ? a + 1 : 0, s = d, r.height > 0 && a >= 3 || t - l > 2e3) return void o()
                            }
                            t = requestAnimationFrame(r)
                        };
                    return t = requestAnimationFrame(r), () => {
                        n = !0, cancelAnimationFrame(t), w()
                    }
                }, [P, i, w]), (0, n.jsx)("div", {
                    ref: P,
                    className: r ? d().bare : h ? "".concat(d().stage, " ").concat(d().paper) : d().stage,
                    "data-stageshow": a,
                    "data-demo": a,
                    "data-ss-fill": o ? "" : void 0,
                    style: l[a] ? {
                        "--shape-wide": l[a][0],
                        "--shape-narrow": l[a][1]
                    } : void 0,
                    children: c[a] ? v ? a.startsWith("site/") ? (0, n.jsx)(b, {
                        runOff: u.has(a),
                        children: (0, n.jsx)(v, { ...g
                        })
                    }) : a.startsWith("base-") ? (0, n.jsx)(f, {
                        children: (0, n.jsx)(v, { ...g
                        })
                    }) : r ? (0, n.jsx)(v, { ...g
                    }) : (0, n.jsx)(m, {
                        demo: a,
                        children: (0, n.jsx)(v, { ...g
                        })
                    }) : null : (0, n.jsxs)("p", {
                        className: d().missing,
                        children: ["Missing demo: ", a]
                    })
                })
            }

            function S(e) {
                let {
                    demo: t,
                    caption: i,
                    grow: l,
                    bare: s,
                    paper: o,
                    note: r
                } = e, c = (0, n.jsx)(k, {
                    demo: t,
                    grow: l,
                    bare: s,
                    paper: o
                });
                return (0, n.jsxs)("figure", {
                    className: d().figure,
                    children: [r ? (0, n.jsx)("div", {
                        className: d().noted,
                        children: (0, n.jsx)(a.Annotation, {
                            comment: r,
                            children: c
                        })
                    }) : c, i && (0, n.jsx)("figcaption", {
                        className: d().caption,
                        children: i
                    })]
                })
            }

            function M(e) {
                let {
                    demo: t,
                    steps: i
                } = e, [l, a] = (0, s.useState)(0), [o, r] = (0, s.useState)(!1), [c, h] = (0, s.useState)(0), m = (0, s.useCallback)((e, t) => {
                    a(e - 1), r(t)
                }, []);
                return (0, n.jsxs)("figure", {
                    className: d().figure,
                    children: [(0, n.jsx)(k, {
                        demo: t,
                        paper: !0,
                        props: {
                            onStep: m,
                            replay: c
                        }
                    }), (0, n.jsxs)("div", {
                        className: "".concat(d().switch, " ").concat(d().steps),
                        children: [i.map((e, t) => (0, n.jsxs)("span", {
                            "data-on": t === l || void 0,
                            "aria-current": t === l ? "step" : void 0,
                            children: [(0, n.jsx)("span", {
                                className: d().stepNum,
                                children: t + 1
                            }), e.label]
                        }, e.label)), (0, n.jsx)("button", {
                            type: "button",
                            className: d().replay,
                            "data-on": o || void 0,
                            tabIndex: o ? 0 : -1,
                            "aria-hidden": !o || void 0,
                            onClick: () => h(e => e + 1),
                            children: "Replay"
                        })]
                    }), (0, n.jsx)("div", {
                        className: d().stepCaptions,
                        children: i.map((e, t) => (0, n.jsx)("figcaption", {
                            className: d().caption,
                            "data-on": t === l || void 0,
                            "aria-hidden": t !== l || void 0,
                            children: e.caption
                        }, e.label))
                    })]
                })
            }

            function N(e) {
                let {
                    options: t
                } = e, [i, l] = (0, s.useState)(0), [a, o] = (0, s.useState)(null), [r, c] = (0, s.useState)(null), h = (0, s.useRef)(null);
                (0, s.useEffect)(() => {
                    let e = h.current;
                    if (!e) return;
                    let t = new ResizeObserver(() => c(e.offsetHeight));
                    return t.observe(e), () => t.disconnect()
                }, [i]);
                let m = e => {
                    e !== i && (o(i), l(e))
                };
                (0, s.useEffect)(() => {
                    if (null === a) return;
                    let e = setTimeout(() => o(null), 450);
                    return () => clearTimeout(e)
                }, [a, i]);
                let u = t[i];
                return (0, n.jsxs)("figure", {
                    className: d().figure,
                    children: [(0, n.jsx)("div", {
                        className: d().switchStage,
                        style: r ? {
                            height: r
                        } : void 0,
                        children: t.map((e, t) => t === i || t === a ? (0, n.jsx)("div", {
                            ref: t === i ? h : void 0,
                            className: t === i ? d().switchIn : d().switchOut,
                            "aria-hidden": t !== i || void 0,
                            children: (0, n.jsx)(k, {
                                demo: e.demo,
                                paper: !0,
                                props: e.props
                            })
                        }, t) : null)
                    }), (0, n.jsx)("div", {
                        className: d().switch,
                        role: "tablist",
                        children: t.map((e, t) => (0, n.jsx)("button", {
                            type: "button",
                            role: "tab",
                            "aria-selected": t === i,
                            "data-on": t === i || void 0,
                            onClick: () => m(t),
                            children: e.label
                        }, e.label))
                    }), u.caption && (0, n.jsx)("figcaption", {
                        className: "".concat(d().caption, " ").concat(d().switchCaption),
                        children: u.caption
                    }, i)]
                })
            }

            function C(e) {
                return t => .9 * Math.sin(9 * t + e) + .5 * Math.sin(23 * t + 2.3 * e)
            }

            function q(e) {
                let t = "M".concat(e[0][0].toFixed(1), ",").concat(e[0][1].toFixed(1));
                for (let i = 1; i < e.length - 1; i++) {
                    let [n, l] = e[i], [s, a] = e[i + 1];
                    t += " Q".concat(n.toFixed(1), ",").concat(l.toFixed(1), " ").concat(((n + s) / 2).toFixed(1), ",").concat(((l + a) / 2).toFixed(1))
                }
                let [i, n] = e[e.length - 1];
                return t + " L".concat(i.toFixed(1), ",").concat(n.toFixed(1))
            }
            let R = e => {
                    let t = t => {
                        let i = 43758.5453 * Math.sin(12.9898 * e + 78.233 * t);
                        return i - Math.floor(i)
                    };
                    return {
                        dx: Math.round(14 * t(1)),
                        dy: Math.round(7 * t(2)),
                        tilt: +((t(3) - .5) * 2.4).toFixed(2)
                    }
                },
                E = 0,
                O = [760, 480];

            function F(e) {
                var t;
                let {
                    frame: i,
                    marks: l = []
                } = e, a = (0, s.useRef)(null), r = (0, s.useRef)(null), [c] = (0, s.useState)(() => ++E), h = (0, o.Y)(a, {
                    once: !0,
                    margin: "-20% 0px"
                }), m = (0, o.Y)(a, {
                    margin: "300px 0px"
                }), [u, b] = (0, s.useState)(!1), [f, p] = (0, s.useState)(null !== (t = i.box) && void 0 !== t ? t : O), g = i.natural ? f : O, [P, v] = (0, s.useState)(0), [w, y] = (0, s.useState)(null), [x, _] = (0, s.useState)({}), j = e => {
                    var t, i;
                    return !!(null === (t = l[e]) || void 0 === t ? void 0 : t.follow) && !(null === (i = x[e]) || void 0 === i ? void 0 : i.on)
                };
                (0, s.useEffect)(() => {
                    let e = a.current;
                    if (!e) return;
                    let t = new ResizeObserver(() => v(e.offsetWidth));
                    return t.observe(e), () => t.disconnect()
                }, []);
                let k = l.map(e => {
                    var t;
                    return null !== (t = e.target) && void 0 !== t ? t : ""
                });
                (0, s.useEffect)(() => {
                    let e = () => {
                            var e, t;
                            return null === (t = r.current) || void 0 === t ? void 0 : null === (e = t.contentWindow) || void 0 === e ? void 0 : e.postMessage({
                                source: "stageshow-page",
                                type: "boxes",
                                id: c,
                                selectors: k,
                                follow: l.map(e => !!e.follow)
                            }, "*")
                        },
                        t = t => {
                            var i, n;
                            t.source === (null === (i = r.current) || void 0 === i ? void 0 : i.contentWindow) && (null === (n = t.data) || void 0 === n ? void 0 : n.source) === "stageshow-pair" && ("size" === t.data.type && t.data.width && p([t.data.width, t.data.height]), "ready" === t.data.type && b(!0), "ready" === t.data.type && k.some(Boolean) && e(), "boxes" === t.data.type && t.data.id === c && y(t.data.boxes), "follow" === t.data.type && t.data.id === c && _(e => {
                                var i, n, l;
                                return { ...e,
                                    [t.data.i]: {
                                        on: t.data.on,
                                        box: null !== (l = null !== (n = t.data.box) && void 0 !== n ? n : null === (i = e[t.data.i]) || void 0 === i ? void 0 : i.box) && void 0 !== l ? l : null
                                    }
                                }
                            }))
                        };
                    addEventListener("message", t);
                    let i = 0;
                    return m && k.some(Boolean) && (e(), i = window.setTimeout(e, 400)), () => {
                        removeEventListener("message", t), clearTimeout(i)
                    }
                }, [c, k.join("|"), m]);
                let S = P / g[0],
                    M = g[1] * S,
                    N = l.map((e, t) => {
                        var i, n, l;
                        let s = e.target ? e.follow && null !== (n = null === (i = x[t]) || void 0 === i ? void 0 : i.box) && void 0 !== n ? n : null == w ? void 0 : w[t] : null;
                        if (s) {
                            let t = null !== (l = e.pad) && void 0 !== l ? l : 6;
                            return {
                                cx: (s[0] + s[2] / 2) * S,
                                cy: (s[1] + s[3] / 2) * S,
                                rx: (.55 * s[2] + t) * S,
                                ry: (.57 * s[3] + t) * S
                            }
                        }
                        return e.at && e.r ? {
                            cx: e.at[0] / 100 * P,
                            cy: e.at[1] / 100 * M,
                            rx: e.r[0] / 100 * P,
                            ry: e.r[1] / 100 * M
                        } : null
                    });
                for (let e of N) {
                    if (!e) continue;
                    let t = (P + 6 - e.cx) / 1.13,
                        i = (e.cx + 6) / 1.13;
                    e.rx = Math.min(e.rx, t, i)
                }
                let F = P > 0 && (!l.some(e => e.target) || null !== w),
                    z = (0, s.useRef)({}),
                    [I, L] = (0, s.useState)({});
                (0, s.useLayoutEffect)(() => {
                    if (!F) return;
                    let e = {};
                    for (let [t, i] of Object.entries(z.current)) i && (e[+t] = i.offsetHeight);
                    JSON.stringify(e) !== JSON.stringify(I) && L(e)
                });
                let W = [];
                l.forEach((e, t) => {
                    var i;
                    let n = N[t];
                    e.label && W.push({
                        i: t,
                        y: void 0 !== e.note ? e.note / 100 * M : null !== (i = null == n ? void 0 : n.cy) && void 0 !== i ? i : 0,
                        top: 0,
                        label: e.label,
                        lost: !n
                    })
                });
                let A = W.filter(e => !e.lost).sort((e, t) => e.y - t.y);
                A.forEach((e, t) => {
                    if (e.top = e.y - 12, t) {
                        var i;
                        let n = A[t - 1];
                        e.top = Math.max(e.top, n.top + (null !== (i = I[n.i]) && void 0 !== i ? i : 24) + 4 + R(e.i).dy)
                    }
                    e.y = e.top + 12
                });
                let T = e => W.find(t => t.i === e),
                    B = new URLSearchParams;
                void 0 !== i.t && B.set("t", String(i.t)), i.w && B.set("w", String(i.w)), i.m && B.set("m", String(i.m)), i.natural || B.set("h", String(O[1]));
                let H = "".concat(i.src).concat(B.size ? "?".concat(B) : "");
                return (0, n.jsxs)("div", {
                    ref: a,
                    className: d().critique,
                    "data-on": h && F && l.length || void 0,
                    children: [(0, n.jsxs)("div", {
                        className: d().frameBox,
                        style: {
                            height: M || void 0,
                            aspectRatio: M ? void 0 : "".concat(g[0], " / ").concat(g[1])
                        },
                        children: [(0, n.jsx)("div", {
                            className: d().frameClip,
                            children: (0, n.jsx)("iframe", {
                                ref: r,
                                src: H,
                                title: i.title,
                                loading: "lazy",
                                tabIndex: -1,
                                style: {
                                    width: g[0],
                                    height: g[1],
                                    transform: "scale(".concat(S || 0, ")"),
                                    display: m || !u ? void 0 : "none",
                                    pointerEvents: i.hover ? "auto" : void 0
                                }
                            })
                        }), F && N.some(Boolean) && (0, n.jsxs)("svg", {
                            viewBox: "0 0 ".concat(P, " ").concat(M),
                            "aria-hidden": !0,
                            children: [(0, n.jsxs)("filter", {
                                id: "pen-".concat(c),
                                x: "-5%",
                                y: "-5%",
                                width: "110%",
                                height: "110%",
                                children: [(0, n.jsx)("feTurbulence", {
                                    type: "fractalNoise",
                                    baseFrequency: "0.9",
                                    numOctaves: "1",
                                    seed: "3"
                                }), (0, n.jsx)("feDisplacementMap", { in: "SourceGraphic",
                                    scale: "1.3"
                                })]
                            }), N.map((e, t) => {
                                var i;
                                if (!e) return null;
                                let s = T(t);
                                return (0, n.jsxs)("g", {
                                    style: {
                                        "--i": t
                                    },
                                    filter: "url(#pen-".concat(c, ")"),
                                    "data-follow": (null === (i = l[t]) || void 0 === i ? void 0 : i.follow) || void 0,
                                    "data-hide": j(t) || void 0,
                                    children: [(0, n.jsx)("path", {
                                        d: function(e, t, i, n, l) {
                                            let s = C(l),
                                                a = [];
                                            for (let o = 0; o <= 64; o++) {
                                                let r = o / 64,
                                                    d = r * Math.PI * 2.18 + l,
                                                    c = 1 + .07 * r + .025 * (1 + Math.sin(7 * r + 3 * l)),
                                                    h = Math.cos(d),
                                                    m = Math.sin(d),
                                                    u = e + Math.sign(h) * Math.abs(h) ** .6 * (i * c + Math.abs(s(r))),
                                                    b = t + Math.sign(m) * Math.abs(m) ** .6 * (n * c + Math.abs(s(r + .5)));
                                                a.push([u, b])
                                            }
                                            return q(a)
                                        }(e.cx, e.cy, e.rx, e.ry, 1.7 * t + .4),
                                        pathLength: 1
                                    }), s && (0, n.jsx)("path", {
                                        d: function(e, t, i, n, l, s, a) {
                                            let o = Math.atan2((t - n) / s, (e - i) / l),
                                                r = i + Math.cos(o) * l * 1.12,
                                                d = n + Math.sin(o) * s * 1.12,
                                                c = r - e,
                                                h = d - t,
                                                m = Math.hypot(c, h) || 1,
                                                u = Math.min(.2 * m, 26) * (h > 0 ? 1 : -1),
                                                b = e + c / 2 - h / m * u,
                                                f = t + h / 2 + c / m * u,
                                                p = C(a),
                                                g = [],
                                                P = Math.max(8, Math.round(m / 12));
                                            for (let i = 0; i <= P; i++) {
                                                let n = i / P,
                                                    l = (1 - n) * (1 - n) * e + 2 * (1 - n) * n * b + n * n * r,
                                                    s = (1 - n) * (1 - n) * t + 2 * (1 - n) * n * f + n * n * d,
                                                    a = p(n) * Math.sin(Math.PI * n) * .8;
                                                g.push([l + -h / m * a, s + c / m * a])
                                            }
                                            let [v, w] = g[g.length - 1], [y, x] = g[g.length - 2], _ = v - y, j = w - x, k = Math.hypot(_, j) || 1;
                                            return g.push([v + _ / k * 5 - j / k * 2.5, w + j / k * 5 + _ / k * 2.5]), q(g)
                                        }(P + 22 - 5 + R(t).dx, s.y, e.cx, e.cy, e.rx, e.ry, 2.9 * t + 1),
                                        pathLength: 1,
                                        "data-lead": !0
                                    })]
                                }, t)
                            })]
                        })]
                    }), W.map(e => {
                        var t;
                        return (0, n.jsx)("span", {
                            ref: t => {
                                z.current[e.i] = t
                            },
                            className: d().note,
                            "data-follow": (null === (t = l[e.i]) || void 0 === t ? void 0 : t.follow) || void 0,
                            "data-hide": j(e.i) || e.lost || void 0,
                            style: {
                                top: e.top,
                                "--i": e.i,
                                "--dx": "".concat(R(e.i).dx, "px"),
                                "--tilt": "".concat(R(e.i).tilt, "deg")
                            },
                            children: e.label
                        }, e.i)
                    })]
                })
            }

            function z(e) {
                let {
                    rows: t
                } = e;
                return (0, n.jsx)(n.Fragment, {
                    children: t.map(e => (0, n.jsxs)("figure", {
                        className: "".concat(d().figure, " ").concat(d().critiqueFigure),
                        children: [e.brief && (0, n.jsxs)("div", {
                            className: d().brief,
                            children: [e.title && (0, n.jsx)("span", {
                                className: d().briefTitle,
                                children: e.title
                            }), (0, n.jsxs)("p", {
                                children: ["“", e.brief, "”"]
                            })]
                        }), (0, n.jsxs)("div", {
                            className: d().critiqueStack,
                            children: [(0, n.jsx)("span", {
                                className: d().label,
                                children: "Without Stageshow"
                            }), (0, n.jsx)(F, {
                                frame: e.without,
                                marks: e.marks
                            }), (0, n.jsx)("span", {
                                className: d().label,
                                children: "With Stageshow"
                            }), (0, n.jsx)(F, {
                                frame: e.with
                            })]
                        }), e.caption && (0, n.jsx)("figcaption", {
                            className: d().caption,
                            children: e.caption
                        })]
                    }, e.with.src))
                })
            }

            function I(e) {
                let {
                    a: t,
                    b: i,
                    aLabel: l,
                    bLabel: s,
                    caption: a,
                    grow: o
                } = e;
                return (0, n.jsxs)("figure", {
                    className: d().figure,
                    children: [(0, n.jsx)("div", {
                        className: d().pair,
                        children: [
                            [t, l],
                            [i, s]
                        ].map(e => {
                            let [t, i] = e;
                            return (0, n.jsxs)("div", {
                                className: d().side,
                                children: [(0, n.jsx)("div", {
                                    className: d().sideStage,
                                    children: (0, n.jsx)(k, {
                                        demo: t,
                                        grow: o
                                    })
                                }), (0, n.jsx)("span", {
                                    className: d().label,
                                    children: i
                                })]
                            }, t)
                        })
                    }), a && (0, n.jsx)("figcaption", {
                        className: d().caption,
                        children: a
                    })]
                })
            }
        },
        2853: function() {},
        98423: function(e) {
            e.exports = {
                figure: "styles_figure__csju9",
                stage: "styles_stage__1HgdH",
                switchStage: "styles_switchStage__5LgHt",
                switchIn: "styles_switchIn__XAt2i",
                "switch-in": "styles_switch-in__HK1VW",
                switchOut: "styles_switchOut__tJkzN",
                "switch-out": "styles_switch-out__ZSx2y",
                switch: "styles_switch__0R_mc",
                caption: "styles_caption__RFPZV",
                switchCaption: "styles_switchCaption__MxkvP",
                bare: "styles_bare__D2gDH",
                pair: "styles_pair__pnQRq",
                critiqueFigure: "styles_critiqueFigure__PTKSW",
                brief: "styles_brief__NRSxZ",
                briefTitle: "styles_briefTitle__pd9uO",
                critiqueStack: "styles_critiqueStack__LDgtx",
                label: "styles_label__jX0Fz",
                critique: "styles_critique__JHE5O",
                frameBox: "styles_frameBox__kILA6",
                frameClip: "styles_frameClip__Xkzcz",
                note: "styles_note__EPtsO",
                side: "styles_side__xUrUi",
                missing: "styles_missing__pCAaq",
                fit: "styles_fit__uz5_6",
                fitInner: "styles_fitInner__84CeZ",
                trim: "styles_trim__LyG7I",
                oneToOne: "styles_oneToOne__4bhZQ",
                sideStage: "styles_sideStage__w00OK",
                noted: "styles_noted__1Ug7z",
                steps: "styles_steps__jiW16",
                replay: "styles_replay__Q3Yrp",
                stepCaptions: "styles_stepCaptions__PaN5m",
                stepNum: "styles_stepNum____6Lr"
            }
        }
    }
]);