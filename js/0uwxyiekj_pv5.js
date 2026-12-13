(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  278530,
  (e) => {
    "use strict";
    let t = new Map(),
      s = new Map(),
      i = (e) => {
        let i = t.get(e);
        if (i) return Promise.resolve(i);
        let n = s.get(e);
        if (n) return n;
        let r = fetch(e)
          .then((t) => {
            if (!t.ok) throw Error(`Failed to load Rive file: ${e}`);
            return t.arrayBuffer();
          })
          .then((i) => (t.set(e, i), s.delete(e), i))
          .catch((t) => {
            throw (s.delete(e), t);
          });
        return (s.set(e, r), r);
      },
      n = async (e) => {
        await Promise.allSettled(e.map((e) => i(e)));
      };
    e.s([
      "RIVE_ANIMATIONS",
      0,
      {
        GENERAL_LOADING: "/api/rive?file=generalloading.riv",
        RECOMMENDATIONS: [
          "/api/rive?file=generateSite.riv",
          "/api/rive?file=customize.riv",
          "/api/rive?file=generateImage.riv",
          "/api/rive?file=bobSuggestions.riv",
          "/api/rive?file=publish.riv",
        ],
      },
      "getCachedRiveBuffer",
      0,
      (e) => t.get(e) ?? null,
      "loadRiveBuffer",
      0,
      i,
      "preloadRiveFiles",
      0,
      n,
    ]);
  },
  846661,
  (e) => {
    "use strict";
    var t = e.i(500932),
      s = e.i(271645),
      i = e.i(618566),
      n = e.i(486098),
      r = e.i(640846);
    e.s([
      "useGlobalDomainSuccessScreen",
      0,
      () => {
        let e,
          c,
          a,
          o,
          l,
          h,
          d = (0, t.c)(21),
          u = (0, i.useSearchParams)(),
          { setSettingsModalOpen: m, setSettingsModalTab: p } = (0,
          n.useUIStore)(),
          { setIsProcessingStripePurchase: v } = (0, r.useDomainStore)();
        e: {
          let t, s, i, n;
          if (!u) {
            e = !1;
            break e;
          }
          d[0] !== u
            ? ((t = u.get("session_id")), (d[0] = u), (d[1] = t))
            : (t = d[1]);
          let r = t;
          d[2] !== u
            ? ((s = u.get("domain_registration")), (d[2] = u), (d[3] = s))
            : (s = d[3]);
          let c = s;
          d[4] !== u
            ? ((i = u.get("is_global_domain")), (d[4] = u), (d[5] = i))
            : (i = d[5]);
          let a = "true" === i;
          d[6] !== u
            ? ((n = u.get("domain_name")), (d[6] = u), (d[7] = n))
            : (n = d[7]);
          let o = null !== n;
          e = null !== r && o && null !== c && a;
        }
        let g = e;
        d[8] !== u
          ? ((c = u?.get("settings")), (d[8] = u), (d[9] = c))
          : (c = d[9]);
        let b = "domains" === c;
        (d[10] !== b || d[11] !== m || d[12] !== p
          ? ((a = () => {
              if (!b) return;
              (p("general-domains"), m(!0));
              let e = new URL(window.location.href);
              (e.searchParams.delete("settings"),
                window.history.replaceState(
                  window.history.state,
                  "",
                  e.toString(),
                ));
            }),
            (o = [b, m, p]),
            (d[10] = b),
            (d[11] = m),
            (d[12] = p),
            (d[13] = a),
            (d[14] = o))
          : ((a = d[13]), (o = d[14])),
          (0, s.useEffect)(a, o),
          d[15] !== g || d[16] !== v || d[17] !== m || d[18] !== p
            ? ((l = () => {
                g && (v(!0), p("general-domains"), m(!0));
              }),
              (h = [g, m, p, v]),
              (d[15] = g),
              (d[16] = v),
              (d[17] = m),
              (d[18] = p),
              (d[19] = l),
              (d[20] = h))
            : ((l = d[19]), (h = d[20])),
          (0, s.useEffect)(l, h));
      },
    ]);
  },
  920151,
  (e) => {
    "use strict";
    class t {
      worker = null;
      port = null;
      listeners = new Set();
      owners = new Set();
      isSupported;
      constructor() {
        this.isSupported = "u" > typeof SharedWorker;
      }
      init() {
        !this.port &&
          this.isSupported &&
          ((this.worker = new SharedWorker("/workers/sse-worker.js", {
            name: "webild-sse",
          })),
          (this.port = this.worker.port),
          (this.port.onmessage = (e) =>
            this.listeners.forEach((t) => t(e.data))),
          this.port.start());
      }
      connect(e, t, s) {
        (this.init(),
          this.owners.add(s),
          this.port?.postMessage({ type: "connect", token: e, apiBaseUrl: t }));
      }
      refreshToken(e) {
        this.port?.postMessage({ type: "refresh-token", token: e });
      }
      forceReconnect(e) {
        this.port?.postMessage({ type: "force-reconnect", token: e });
      }
      disconnect(e) {
        (this.owners.delete(e),
          this.owners.size > 0 ||
            this.port?.postMessage({ type: "disconnect" }));
      }
      addListener(e) {
        this.listeners.add(e);
      }
      removeListener(e) {
        this.listeners.delete(e);
      }
    }
    let s = new t();
    e.s(["sseWorkerBridge", 0, s]);
  },
  257693,
  (e) => {
    "use strict";
    var t = e.i(920151);
    let s = new (class {
      connected = !1;
      reconnectAttempts = 0;
      maxReconnectAttempts = 20;
      hasReachedMaxAttempts = !1;
      getTokenFn = null;
      visibilityHandler = null;
      listener;
      constructor() {
        this.listener = (e) => this.handleWorkerMessage(e);
      }
      connect(e, s) {
        (s && (this.getTokenFn = s),
          (this.hasReachedMaxAttempts = !1),
          (this.reconnectAttempts = 0),
          t.sseWorkerBridge.addListener(this.listener),
          t.sseWorkerBridge.connect(e, "https://api.webild.io", "messages"),
          this.setupVisibilityHandler());
      }
      handleWorkerMessage(e) {
        if ("messages" === e.channel)
          switch (e.type) {
            case "status":
              ((this.connected = e.connected ?? !1),
                (this.reconnectAttempts = 0),
                this.connected &&
                  window.dispatchEvent(new CustomEvent("sse-connected")));
              break;
            case "event":
              ((this.connected = !0),
                (this.reconnectAttempts = 0),
                window.dispatchEvent(
                  new CustomEvent("sse-message", { detail: e.data }),
                ));
              break;
            case "max-reconnects":
              ((this.hasReachedMaxAttempts = !0),
                (this.reconnectAttempts = this.maxReconnectAttempts),
                window.dispatchEvent(
                  new CustomEvent("sse-max-reconnects-reached", {
                    detail: { attempts: this.reconnectAttempts },
                  }),
                ));
          }
      }
      setupVisibilityHandler() {
        this.visibilityHandler ||
          ((this.visibilityHandler = () => {
            "visible" === document.visibilityState &&
              (window.dispatchEvent(new CustomEvent("sse-tab-visible")),
              this.getTokenFn?.()
                .then((e) => {
                  e && t.sseWorkerBridge.refreshToken(e);
                })
                .catch(() => {}));
          }),
          document.addEventListener(
            "visibilitychange",
            this.visibilityHandler,
          ));
      }
      disconnect() {
        (t.sseWorkerBridge.removeListener(this.listener),
          t.sseWorkerBridge.disconnect("messages"),
          (this.connected = !1),
          this.visibilityHandler &&
            (document.removeEventListener(
              "visibilitychange",
              this.visibilityHandler,
            ),
            (this.visibilityHandler = null)));
      }
      forceReconnect(e, s) {
        (s && (this.getTokenFn = s),
          (this.hasReachedMaxAttempts = !1),
          (this.reconnectAttempts = 0),
          t.sseWorkerBridge.forceReconnect(e));
      }
      resetConnection() {
        this.disconnect();
      }
      isConnected() {
        return this.connected;
      }
      getConnectionStatus() {
        return {
          isConnected: this.connected,
          reconnectAttempts: this.reconnectAttempts,
          maxReconnectAttempts: this.maxReconnectAttempts,
          hasReachedMaxAttempts: this.hasReachedMaxAttempts,
        };
      }
    })();
    e.s(["sseService", 0, s]);
  },
  119370,
  (e) => {
    "use strict";
    var t = e.i(818279),
      s = e.i(726288),
      i = e.i(920151);
    let n = new (class {
      connected = !1;
      reconnectAttempts = 0;
      maxReconnectAttempts = 20;
      hasReachedMaxAttempts = !1;
      getTokenFn = null;
      lastToken = null;
      visibilityHandler = null;
      fallbackPollingTimerId = null;
      fallbackPollingInterval = 3e4;
      listener;
      constructor() {
        this.listener = (e) => this.handleWorkerMessage(e);
      }
      connect(e, t) {
        ((this.lastToken = e),
          t && (this.getTokenFn = t),
          (this.hasReachedMaxAttempts = !1),
          (this.reconnectAttempts = 0),
          i.sseWorkerBridge.addListener(this.listener),
          i.sseWorkerBridge.connect(e, "https://api.webild.io", "limits"),
          this.setupVisibilityHandler());
      }
      handleWorkerMessage(e) {
        if ("limits" === e.channel)
          switch (e.type) {
            case "status":
              ((this.connected = e.connected ?? !1),
                (this.reconnectAttempts = 0),
                this.stopFallbackPolling());
              break;
            case "event": {
              let t = e.data;
              ((this.connected = !0),
                (this.reconnectAttempts = 0),
                s.sessionStorageUtils.setLimits(t),
                window.dispatchEvent(
                  new CustomEvent("user-limits-updated", { detail: t }),
                ));
              break;
            }
            case "max-reconnects":
              ((this.hasReachedMaxAttempts = !0),
                (this.reconnectAttempts = this.maxReconnectAttempts),
                this.startFallbackPolling(),
                window.dispatchEvent(
                  new CustomEvent("user-limits-sse-max-reconnects-reached", {
                    detail: { attempts: this.reconnectAttempts },
                  }),
                ));
          }
      }
      setupVisibilityHandler() {
        this.visibilityHandler ||
          ((this.visibilityHandler = () => {
            "visible" === document.visibilityState &&
              (window.dispatchEvent(new CustomEvent("user-limits-tab-visible")),
              this.getTokenFn?.()
                .then((e) => {
                  e && i.sseWorkerBridge.refreshToken(e);
                })
                .catch(() => {}));
          }),
          document.addEventListener(
            "visibilitychange",
            this.visibilityHandler,
          ));
      }
      async refreshLimits() {
        let e = this.getTokenFn
          ? await this.getTokenFn().catch(() => this.lastToken)
          : this.lastToken;
        if (e)
          try {
            let i = await (0, t.getUserLimitsAPI)(e);
            i.data &&
              (s.sessionStorageUtils.setLimits(i.data),
              window.dispatchEvent(
                new CustomEvent("user-limits-updated", { detail: i.data }),
              ));
          } catch {}
      }
      startFallbackPolling() {
        this.fallbackPollingTimerId ||
          (this.refreshLimits(),
          (this.fallbackPollingTimerId = setInterval(() => {
            this.connected ? this.stopFallbackPolling() : this.refreshLimits();
          }, this.fallbackPollingInterval)));
      }
      stopFallbackPolling() {
        this.fallbackPollingTimerId &&
          (clearInterval(this.fallbackPollingTimerId),
          (this.fallbackPollingTimerId = null));
      }
      disconnect() {
        (i.sseWorkerBridge.removeListener(this.listener),
          i.sseWorkerBridge.disconnect("limits"),
          this.stopFallbackPolling(),
          (this.connected = !1),
          this.visibilityHandler &&
            (document.removeEventListener(
              "visibilitychange",
              this.visibilityHandler,
            ),
            (this.visibilityHandler = null)));
      }
      forceReconnect(e, t) {
        ((this.lastToken = e),
          t && (this.getTokenFn = t),
          (this.hasReachedMaxAttempts = !1),
          (this.reconnectAttempts = 0),
          this.stopFallbackPolling(),
          i.sseWorkerBridge.forceReconnect(e));
      }
      resetConnection() {
        this.disconnect();
      }
      isConnected() {
        return this.connected;
      }
      getConnectionStatus() {
        return {
          isConnected: this.connected,
          reconnectAttempts: this.reconnectAttempts,
          maxReconnectAttempts: this.maxReconnectAttempts,
          hasReachedMaxAttempts: this.hasReachedMaxAttempts,
        };
      }
    })();
    e.s(["userLimitsSSEService", 0, n]);
  },
  940376,
  (e) => {
    "use strict";
    var t = e.i(843476),
      s = e.i(500932),
      i = e.i(271645),
      n = e.i(846661),
      r = e.i(278530),
      c = e.i(338703),
      a = e.i(257693),
      o = e.i(119370);
    let l = () => ((0, n.useGlobalDomainSuccessScreen)(), null);
    function h() {
      (0, r.preloadRiveFiles)([r.RIVE_ANIMATIONS.GENERAL_LOADING]);
    }
    e.s(
      [
        "default",
        0,
        function (e) {
          let n,
            r,
            d,
            u = (0, s.c)(4),
            { children: m } = e;
          return (
            !(function () {
              let { getToken: e } = (0, c.useAuth)(),
                t = (0, i.useRef)(!1),
                [s, n] = (0, i.useState)(a.sseService.getConnectionStatus()),
                r = (0, i.useCallback)(() => {
                  n(a.sseService.getConnectionStatus());
                }, []),
                o = (0, i.useCallback)(() => {
                  r();
                }, [r]);
              ((0, i.useCallback)(async () => {
                try {
                  let s = await e();
                  s &&
                    (a.sseService.forceReconnect(s, e), (t.current = !0), r());
                } catch {}
              }, [e, r]),
                (0, i.useEffect)(() => {
                  let s = async () => {
                    try {
                      let s = await e();
                      s &&
                        !t.current &&
                        (a.sseService.connect(s, e), (t.current = !0), r());
                    } catch {}
                  };
                  return (
                    window.addEventListener("sse-max-reconnects-reached", o),
                    s(),
                    () => {
                      (window.removeEventListener(
                        "sse-max-reconnects-reached",
                        o,
                      ),
                        t.current &&
                          (a.sseService.disconnect(), (t.current = !1)));
                    }
                  );
                }, [e, o, r]),
                a.sseService.isConnected());
            })(),
            !(function () {
              let { getToken: e, isSignedIn: t, userId: s } = (0, c.useAuth)(),
                n = (0, i.useRef)(!1),
                [r, a] = (0, i.useState)(
                  o.userLimitsSSEService.getConnectionStatus(),
                ),
                l = (0, i.useCallback)(() => {
                  a(o.userLimitsSSEService.getConnectionStatus());
                }, []),
                h = (0, i.useCallback)(() => {
                  l();
                }, [l]);
              ((0, i.useCallback)(async () => {
                try {
                  let t = await e();
                  t &&
                    (o.userLimitsSSEService.forceReconnect(t, e),
                    (n.current = !0),
                    l());
                } catch (e) {}
              }, [e, l]),
                (0, i.useEffect)(() => {
                  if (!t) {
                    n.current &&
                      (o.userLimitsSSEService.disconnect(), (n.current = !1));
                    return;
                  }
                  let s = async () => {
                    try {
                      let t = await e();
                      t &&
                        !n.current &&
                        (o.userLimitsSSEService.connect(t, e),
                        (n.current = !0),
                        l());
                    } catch (e) {}
                  };
                  return (
                    window.addEventListener(
                      "user-limits-sse-max-reconnects-reached",
                      h,
                    ),
                    s(),
                    () => {
                      (window.removeEventListener(
                        "user-limits-sse-max-reconnects-reached",
                        h,
                      ),
                        n.current &&
                          (o.userLimitsSSEService.disconnect(),
                          (n.current = !1)));
                    }
                  );
                }, [t, s, e, h, l]),
                o.userLimitsSSEService.isConnected());
            })(),
            u[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = []), (u[0] = n))
              : (n = u[0]),
            (0, i.useEffect)(h, n),
            u[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, t.jsx)(i.Suspense, {
                  fallback: null,
                  children: (0, t.jsx)(l, {}),
                })),
                (u[1] = r))
              : (r = u[1]),
            u[2] !== m
              ? ((d = (0, t.jsxs)(t.Fragment, { children: [r, m] })),
                (u[2] = m),
                (u[3] = d))
              : (d = u[3]),
            d
          );
        },
      ],
      940376,
    );
  },
]);
